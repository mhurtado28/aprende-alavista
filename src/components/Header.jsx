import LogoMarca from './LogoMarca.jsx'
import { LIBROS } from '../data/libros/index.js'

export function Logo() {
  return (
    <a href="#/" className="logo" aria-label="Aprende a la vista, inicio">
      <LogoMarca />
      <span>Aprende <b>a la vista</b></span>
    </a>
  )
}

export default function Header({ actual }) {
  return (
    <header className="header">
      <div className="wrap header-in">
        <Logo />
        <nav className="materias" aria-label="Libros">
          {LIBROS.map((l) => (
            <a key={l.id} href={`#/${l.id}`} style={{ '--c': l.color }} className={`${actual === l.id ? 'activa' : ''} ${l.provisional ? 'pronto' : ''}`}
               aria-current={actual === l.id ? 'page' : undefined}>
              {l.nombre}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
