import LogoMarca from './LogoMarca.jsx'
import { LIBROS } from '../data/libros/index.js'

export function Logo({ animado = false }) {
  return (
    <a href="#/" className="logo" aria-label="Aprende a la vista, inicio">
      <LogoMarca animado={animado} />
      <span>Aprende <b>a la vista</b></span>
    </a>
  )
}

export default function Header({ actual }) {
  return (
    <header className="header">
      <div className="wrap header-in">
        <Logo animado />
        <nav className="materias" aria-label="Ebooks">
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
