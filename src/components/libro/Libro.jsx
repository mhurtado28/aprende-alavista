import { useEffect } from 'react'
import Cuaderno from './Cuaderno.jsx'
import Portada from './Portada.jsx'
import ElLibro from './ElLibro.jsx'
import Modulos from './Modulos.jsx'
import Muestra from './Muestra.jsx'
import Extra from './Extra.jsx'
import Precios from './Precios.jsx'
import { VENTA } from '../../data/ventas.js'

// La página de un libro: portada arriba y todas las secciones una debajo de otra.
// Las rutas #/ingles/temario, #/ingles/precio… bajan hasta la sección.
export default function Libro({ libro, pestana }) {
  const secciones = [
    { id: 'libro', clase: 'claro', contenido: <ElLibro libro={libro} /> },
    { id: 'modulos', clase: 'blanco', contenido: <Modulos libro={libro} /> },
    { id: 'muestra', clase: 'muestra', contenido: <Muestra libro={libro} /> },
    ...(libro.extra ? [{ id: libro.extra.id, clase: 'extra', contenido: <Extra libro={libro} /> }] : []),
    ...(libro.provisional ? [] : [{ id: 'precio', clase: 'claro', contenido: <Precios libro={libro} /> }]),
  ]

  useEffect(() => {
    if (!pestana) return
    document.getElementById(`sec-${pestana}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [pestana])

  return (
    <div style={{ '--hero': libro.hero, '--hondo': libro.hondo, '--extra': libro.extra?.color ?? 'var(--violeta)' }}>
      <section className="ing-hero">
        <div className="wrap ing-grid">
          <div>
            <p className="serie">Aprende a la vista presenta</p>
            <h1>{libro.t1} <span>{libro.t2}</span></h1>
            <p className="pitch">{libro.pitch}</p>
            {libro.provisional ? (
              <div className="buyrow">
                <span className="sello-pronto">Muy pronto</span>
                <div><small>Estamos terminando este ebook. Mientras tanto, mira cómo va a ser.</small></div>
              </div>
            ) : (
              <div className="buyrow">
                <a className="btn" href={VENTA[libro.id]?.curso || `#/${libro.id}/precio`}>Quiero el ebook</a>
                <div><b>{libro.precio} COP</b><small>Pago único, sin suscripciones ni apps</small></div>
              </div>
            )}
            <Cuaderno correcciones={libro.correcciones} />
          </div>
          <Portada libro={libro} />
        </div>
      </section>

      {secciones.map((x) => (
        <section key={x.id} id={`sec-${x.id}`} className={`bloque bloque-${x.clase}`}>
          <div className="wrap">{x.contenido}</div>
        </section>
      ))}

      <p className="wrap autor">{libro.t1} {libro.t2} · © 2026 {libro.autor}. Todos los derechos reservados.</p>
    </div>
  )
}
