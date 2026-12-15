import { useState } from 'react'

// Los 6 módulos como una cartilla de examen de la vista: de letras grandes a letra pequeña.
// En los libros que ya existen (inglés y francés) debajo va el temario completo;
// en los provisionales, cada línea se abre y muestra solo lo que lograrás.
export default function Modulos({ libro }) {
  const temario = !libro.provisional
  const [abierto, setAbierto] = useState(0)
  const { ruta } = libro

  const irA = (i) => document.getElementById(`modulo-${i + 1}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  return (
    <>
      <div className="sec-head">
        <h2>{ruta.titulo}</h2>
        <p>{temario
          ? 'Los temas van de menor a mayor nivel. Toca una línea de la cartilla para saltar a su módulo en el temario.'
          : 'Los módulos van de menor a mayor nivel. Toca cada línea para ver qué vas a lograr.'}</p>
      </div>

      <div className="cartilla">
        <span className="cartilla-tag">{ruta.etiqueta}</span>
        {libro.modulos.map((m, i) => {
          const on = !temario && abierto === i
          return (
            <div key={m.nombre} className={`fila ${on ? 'open' : ''}`} style={{ '--c': m.color, '--s': libro.modulos.length > 6 ? +(i * 5 / (libro.modulos.length - 1)).toFixed(2) : i }}>
              <button aria-expanded={temario ? undefined : on} onClick={() => (temario ? irA(i) : setAbierto(on ? -1 : i))}>
                <span className="lv">{m.nivel}</span>
                <span className="name">{m.nombre}</span>
                <span className="tm">Módulo {i + 1}</span>
              </button>
              {!temario && m.ruta && (
                <div className="more"><div><div className="mod-in"><p className="mod-ruta"><b>Al terminarlo podrás</b> {m.ruta}</p></div></div></div>
              )}
            </div>
          )
        })}
        <div className="hint">{ruta.pie}</div>
      </div>

      {temario && (
        <div className="temario">
          <h2>El temario</h2>
          <div className="temario-grid">
            {libro.modulos.map((m, i) => (
              <section key={m.nombre} id={`modulo-${i + 1}`} className="tm-bloque" style={{ '--c': m.color }}>
                <header>
                  <span>Módulo {i + 1} · {m.nivel}</span>
                  <h3>{m.nombre}</h3>
                </header>
                {m.ruta && <p className="tm-ruta"><b>Al terminarlo podrás</b> {m.ruta}</p>}
                <ol start={m.desde}>{m.temas.map((t) => <li key={t}>{t}</li>)}</ol>
              </section>
            ))}
          </div>
        </div>
      )}
    </>
  )
}
