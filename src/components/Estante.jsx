import { LIBROS } from '../data/libros/index.js'

// Un estante con un lomo por libro. El lomo sale del estante al pasar el cursor.
export default function Estante() {
  return (
    <div className="estante">
      <div className="lomos">
        {LIBROS.map((l, i) => (
          <a key={l.id} href={`#/${l.id}`} style={{ '--c': l.hero, '--h': `${92 - (i % 3) * 6}%` }} className={`lomo ${l.provisional ? 'pronto' : ''}`}>
            <span className="lomo-titulo">{l.t1} {l.t2}</span>
            {l.provisional && <span className="lomo-estado">Muy pronto</span>}
          </a>
        ))}
      </div>
      <div className="tabla" aria-hidden="true" />
    </div>
  )
}
