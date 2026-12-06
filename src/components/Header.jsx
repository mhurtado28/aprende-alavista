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
          <a href="#/" className={`ir-inicio ${actual ? '' : 'activa'}`} style={{ '--c': 'var(--tinta)' }} aria-current={actual ? undefined : 'page'}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h5v-5.5h3V20h5V9.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
            Inicio
          </a>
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
