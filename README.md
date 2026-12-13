# Portfólio Cyberpunk — React + Three.js

Portfólio full-stack com estética cyberpunk/futurista: esfera de cristal animada com shader GLSL customizado, campo de partículas, anéis orbitais, bloom e interface estilo HUD.

**Demo ao vivo:** https://domingas-quissanga.vercel.app
**Repositório:** https://github.com/dquissanga639-star/portfolio

## Stack

- **React 19** + **Vite 8**
- **Three.js** / `@react-three/fiber` para a cena 3D
- **GLSL** customizado (ruído simplex + fresnel neon)
- **@react-three/postprocessing** (bloom)
- CSS puro (sem framework) com animações de scroll e responsividade
- Fontes: Chakra Petch, Space Grotesk e JetBrains Mono

## Rodando o projeto

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # gera /dist
npm run preview   # testa o build
```

## Personalização

Quase todo o conteúdo vem de um único arquivo: **`src/data/profile.js`**.

Edite:

- `profile.name` — seu nome (aparece no hero, navbar, about e footer)
- `profile.initials` — iniciais do logo
- `profile.role`, `profile.tagline`, `profile.location`
- `profile.email` e `profile.socials`
- `stats` — números do hero
- `skills` — categorias, tecnologias e níveis
- `projects` — título, descrição, tags, cores (`accent`) e link

O título e a descrição da página ficam em `index.html` (meta tags, `<title>`), e o favicon em `public/favicon.svg`.

### Cores

A paleta está em `src/styles/global.css` dentro de `:root`:

```css
--blue: #5b8cff;
--lilac: #b98cff;
--pink: #ff5fa2;
--ok: #d9f1ff;
```

Tema dark com rosa, lilás, azul e branco como base.

As cores do cristal ficam nos `uniforms` em `src/components/Scene3D.jsx` (`uColorA`, `uColorB`, `uColorC`).

### Cena 3D

Tudo em `src/components/Scene3D.jsx`:

- `Crystal` — esfera com shader de ruído/fresnel; reage ao hover
- `Rings` — anéis orbitais
- `Shell` — wireframe externo
- `Particles` — starfield
- `Rig` — parallax de câmera seguindo o mouse
- `EffectComposer` / `Bloom` — glow neon

A cena pausa quando sai da viewport (economia de bateria) e respeita `prefers-reduced-motion`.

## Estrutura

```
src/
  components/
    Scene3D.jsx      # cena WebGL + shaders
    Hero.jsx         # seção inicial
    Navbar.jsx       # navegação + menu mobile
    About.jsx        # sobre + terminal
    Skills.jsx       # stack + marquee
    Projects.jsx     # cards com tilt 3D
    Contact.jsx      # contato + copiar e-mail
    ...
  data/profile.js    # ← edite seus dados aqui
  hooks/useReveal.js # animações de entrada
  styles/global.css  # todo o estilo
```

## Deploy

O projeto está publicado na **Vercel** em https://domingas-quissanga.vercel.app, com deploy automático a cada push na branch `main`.

O build é estático. Opções:

- **Vercel**: importe o repositório e use o preset Vite (`npm run build`, saída `dist`)
- **Netlify**: build `npm run build`, publish `dist`
- **GitHub Pages**: ajuste `base` no `vite.config.js` para `/nome-do-repo/` e publique `dist`

## Dicas de performance

- O canvas usa `dpr` limitado a 1.8
- A cena pausa fora da tela
- Partículas reduzidas no mobile
- `prefers-reduced-motion` desliga as animações de entrada e atenua a cena

Feito para impressionar. Substitua os dados de exemplo e publique. 🚀
