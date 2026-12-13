import { profile } from '../data/profile'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {year} {profile.name}
        </p>
        <p className="footer__mid">
          Desenhado &amp; codado com React + Three.js
        </p>
        <a className="footer__top" href="#top">
          Voltar ao topo <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}
