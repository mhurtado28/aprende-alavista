import { Logo } from './Header.jsx'
import { LIBROS } from '../data/libros/index.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div>
          <Logo />
          <p>Ebooks en PDF que explican cada tema con un dibujo.</p>
        </div>
        <ul>
          {LIBROS.map((l) => <li key={l.id}><a href={`#/${l.id}`}>{l.t1} {l.t2}</a>{l.provisional && <small> · muy pronto</small>}</li>)}
        </ul>
        <p className="copy">© 2026 Aprende a la vista. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
