import { useEffect, useMemo, useRef, useState } from 'react'
import * as THREE from 'three'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Bloom, EffectComposer } from '@react-three/postprocessing'

/* ─────────────────────────────────────────────────────────────
   Shaders — esfera de cristal com ruído simplex + fresnel neon
   ───────────────────────────────────────────────────────────── */
const simNoise = /* glsl */ `
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);

  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);

  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);

  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;

  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));

  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);

  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);

  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;

  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);

  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;

  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`

const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uHover;

varying vec3 vNormal;
varying vec3 vPos;
varying float vDisp;

${simNoise}

void main() {
  vec3 pos = position;

  float n1 = snoise(normal * 1.7 + vec3(0.0, uTime * 0.22, 0.0));
  float n2 = snoise(normal * 4.2 - vec3(uTime * 0.16, 0.0, uTime * 0.1));

  float disp = n1 * 0.13 + n2 * 0.045;
  pos += normal * disp * (1.0 + uHover * 0.85);

  vDisp = disp;
  vNormal = normalize(normalMatrix * normal);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  vPos = mv.xyz;
  gl_Position = projectionMatrix * mv;
}
`

const fragmentShader = /* glsl */ `
uniform float uTime;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform vec3 uColorC;

varying vec3 vNormal;
varying vec3 vPos;
varying float vDisp;

void main() {
  vec3 viewDir = normalize(-vPos);
  vec3 n = normalize(vNormal);
  float ndv = clamp(dot(n, viewDir), 0.0, 1.0);

  float fres = pow(1.0 - ndv, 3.0);

  float bands = 0.5 + 0.5 * sin(vDisp * 34.0 - uTime * 1.6);
  bands = pow(bands, 3.0);

  vec3 base = mix(vec3(0.004, 0.005, 0.022), uColorC * 0.24, bands * 0.38);
  vec3 col = base;

  /* rim neon: azul → lilás → rosa */
  col += uColorA * fres * 1.15;
  col += uColorC * pow(fres, 2.2) * 0.38;
  col += uColorB * pow(fres, 5.5) * 2.1;
  col += mix(uColorA, uColorB, bands) * bands * 0.1;

  /* reflexo de vidro */
  vec3 lightDir = normalize(vec3(0.55, 0.75, 0.5));
  vec3 halfVec = normalize(lightDir + viewDir);
  float spec = pow(max(dot(n, halfVec), 0.0), 90.0);
  col += vec3(0.85, 0.9, 1.0) * spec * 0.6;

  /* scanline sutil */
  float scan = smoothstep(0.97, 1.0, sin(vPos.y * 18.0 - uTime * 2.4) * 0.5 + 0.5);
  col += uColorA * scan * 0.14;

  gl_FragColor = vec4(col, 1.0);
}
`

/* ─────────────────────────────────────────────────────────────
   Objetos da cena
   ───────────────────────────────────────────────────────────── */
function Crystal({ reduced }) {
  const meshRef = useRef()
  const [hovered, setHovered] = useState(false)

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uHover: { value: 0 },
      uColorA: { value: new THREE.Color('#8fb8ff') },
      uColorB: { value: new THREE.Color('#ff8fb8') },
      uColorC: { value: new THREE.Color('#c9a7ff') },
    }),
    [],
  )

  useFrame((state, delta) => {
    const d = reduced ? 0 : delta
    uniforms.uTime.value = state.clock.elapsedTime * (reduced ? 0.25 : 1)
    uniforms.uHover.value = THREE.MathUtils.lerp(uniforms.uHover.value, hovered ? 1 : 0, 0.07)

    if (meshRef.current) {
      meshRef.current.rotation.y += d * 0.16
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.14
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.6) * 0.03
    }
  })

  return (
    <mesh
      ref={meshRef}
      onPointerOver={() => setHovered(true)}
      onPointerOut={() => setHovered(false)}
    >
      <sphereGeometry args={[1.3, 160, 160]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  )
}

function Glow() {
  const texture = useMemo(() => {
    const size = 256
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d')
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
    gradient.addColorStop(0, 'rgba(255, 143, 184, 0.5)')
    gradient.addColorStop(0.28, 'rgba(201, 167, 255, 0.24)')
    gradient.addColorStop(0.6, 'rgba(143, 184, 255, 0.12)')
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)')
    ctx.fillStyle = gradient
    ctx.fillRect(0, 0, size, size)
    const tex = new THREE.CanvasTexture(canvas)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [])

  return (
    <sprite position={[0, 0, -1.4]} scale={[6.4, 6.4, 1]}>
      <spriteMaterial
        map={texture}
        transparent
        opacity={0.45}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </sprite>
  )
}

function Shell({ reduced }) {
  const ref = useRef()
  useFrame((_, delta) => {
    if (!ref.current || reduced) return
    ref.current.rotation.y -= delta * 0.055
    ref.current.rotation.z += delta * 0.02
  })
  return (
    <mesh ref={ref} scale={1.45}>
      <icosahedronGeometry args={[1.3, 1]} />
      <meshBasicMaterial
        color="#c9a7ff"
        wireframe
        transparent
        opacity={0.13}
        depthWrite={false}
      />
    </mesh>
  )
}

function Rings({ reduced }) {
  const a = useRef()
  const b = useRef()

  useFrame((state, delta) => {
    const d = reduced ? 0 : delta
    if (a.current) {
      a.current.rotation.y += d * 0.12
      a.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.3) * 0.12
    }
    if (b.current) {
      b.current.rotation.y -= d * 0.07
      b.current.rotation.x = Math.PI * 0.5 + Math.sin(state.clock.elapsedTime * 0.22) * 0.16
    }
  })

  return (
    <group>
      <group ref={a} rotation={[Math.PI * 0.32, 0, 0.35]}>
        <mesh>
          <torusGeometry args={[2.05, 0.006, 6, 220]} />
          <meshBasicMaterial
            color="#8fb8ff"
            transparent
            opacity={0.5}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>
      <group ref={b} rotation={[Math.PI * 0.56, 0.2, -0.3]}>
        <mesh>
          <torusGeometry args={[2.22, 0.004, 6, 200]} />
          <meshBasicMaterial
            color="#ff8fb8"
            transparent
            opacity={0.4}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      </group>
    </group>
  )
}

function seededRandom(seed) {
  let t = seed
  return () => {
    t += 0x6d2b79f5
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

function Particles({ count = 1500, reduced }) {
  const ref = useRef()

  const positions = useMemo(() => {
    const random = seededRandom(count * 97 + 11)
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i += 1) {
      const radius = 2.5 + random() * 3.6
      const theta = random() * Math.PI * 2
      const phi = Math.acos(2 * random() - 1)
      arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.72
      arr[i * 3 + 2] = radius * Math.cos(phi)
    }
    return arr
  }, [count])

  useFrame((state, delta) => {
    if (!ref.current || reduced) return
    ref.current.rotation.y += delta * 0.02
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.12
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.024}
        color="#ffe0ef"
        transparent
        opacity={0.75}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

/* Câmera com parallax suave seguindo o mouse */
function Rig({ reduced }) {
  useFrame((state) => {
    const { camera, pointer } = state
    const amount = reduced ? 0 : 1
    camera.position.x += (pointer.x * 0.38 * amount - camera.position.x) * 0.035
    camera.position.y += (pointer.y * 0.26 * amount - camera.position.y) * 0.035
    camera.lookAt(0, 0, 0)
  })
  return null
}

function SceneContent({ reduced }) {
  const { size } = useThree()
  const compact = size.width < 900
  const narrow = size.width < 560
  const large = size.width >= 1200

  const position = compact ? [0, narrow ? 1.45 : 1.55, 0] : [large ? 1.45 : 1.75, 0, 0]
  const scale = compact ? (narrow ? 0.38 : 0.52) : large ? 0.9 : 0.82

  return (
    <group position={position} scale={scale}>
      <Glow />
      <Crystal reduced={reduced} />
      <Shell reduced={reduced} />
      <Rings reduced={reduced} />
      <Particles count={compact ? 700 : 1500} reduced={reduced} />
    </group>
  )
}

/* ─────────────────────────────────────────────────────────────
   Canvas
   ───────────────────────────────────────────────────────────── */
export default function Scene3D() {
  const wrapRef = useRef(null)
  const [visible, setVisible] = useState(true)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener?.('change', update)
    return () => media.removeEventListener?.('change', update)
  }, [])

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      threshold: 0.02,
    })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={wrapRef} className="scene3d">
      <Canvas
        dpr={[1, 1.8]}
        frameloop={visible ? 'always' : 'never'}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        camera={{ position: [0, 0, 6], fov: 42 }}
      >
        <SceneContent reduced={reduced} />
        <Rig reduced={reduced} />
        <EffectComposer multisampling={0}>
          <Bloom
            luminanceThreshold={0.3}
            intensity={0.95}
            radius={0.7}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>
    </div>
  )
}
