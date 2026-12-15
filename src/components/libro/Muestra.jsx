import { useState } from 'react'

function Dibujo({ d }) {
  if (d.tipo === 'tabla') {
    return (
      <table className="dib-tabla">
        <thead><tr>{d.cabeza.map((c) => <th key={c}>{c}</th>)}</tr></thead>
        <tbody>{d.filas.map((f) => <tr key={f.join()}>{f.map((x, j) => <td key={j}>{x}</td>)}</tr>)}</tbody>
      </table>
    )
  }
  if (d.tipo === 'formula') {
    return (
      <div className="dib-formula">
        <div className="fx">{d.formula}</div>
        <dl>{d.partes.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    )
  }
  if (d.tipo === 'flujo') {
    return (
      <div className="dib-flujo">
        {d.pasos.map((p, i) => (
          <div key={p} className="paso-wrap">
            <span className="paso">{p}</span>
            {d.flechas[i] && <span className="flecha">{d.flechas[i]}</span>}
          </div>
        ))}
      </div>
    )
  }
  if (d.tipo === 'semaforo') {
    return (
      <ul className="dib-semaforo">
        {d.niveles.map(([color, nombre, rango]) => (
          <li key={nombre} style={{ '--l': color }}><b>{nombre}</b><span>{rango}</span></li>
        ))}
      </ul>
    )
  }
  return null
}

// Pestaña "Muestra": las dos páginas reales de un tema, tal como salen en el libro.
export default function Muestra({ libro }) {
  const [i, setI] = useState(0)
  const m = libro.muestras[i]

  return (
    <>
      <div className="sec-head">
        <h2>Así es un tema por dentro.</h2>
        <p>{libro.muestraTexto ?? `Estas son las dos páginas ${libro.muestras.length > 1 ? 'de un par de temas' : 'de un tema'} del ebook: a la izquierda lo miras, a la derecha lo practicas.`}</p>
      </div>

      {libro.muestras.length > 1 && (
        <div className="muestra-sel" role="tablist" aria-label="Temas de muestra">
          {libro.muestras.map((x, j) => (
            <button key={x.tema} role="tab" aria-selected={i === j} className={i === j ? 'on' : ''} onClick={() => setI(j)}>
              Tema {x.tema}: {x.titulo}
            </button>
          ))}
        </div>
      )}

      <div className="spread" key={m.tema}>
        <article className="pg l" style={{ '--c': m.color }}>
          <span className="tab">{m.tabs?.[0] ?? 'Míralo'}</span>
          <p className="num">Tema {m.tema}</p>
          <h3>{m.titulo}</h3>
          <p className="idea">{m.idea}</p>
          <Dibujo d={m.dibujo} />
          {m.ejemplos && (
            <ul className="ejemplos">
              {m.ejemplos.map(([a, b]) => <li key={a}><b>{a}</b><span>{b}</span></li>)}
            </ul>
          )}
        </article>

        <article className="pg r" style={{ '--c': '#ff5a4e' }}>
          <span className="tab">{m.tabs?.[1] ?? 'Practícalo'}</span>
          <p className="truco">{m.truco}</p>

          <h4>Errores típicos</h4>
          <ul className="errores">
            {m.errores.map((e) => (
              <li key={e.mal}><s>{e.mal}</s><b>{e.bien}</b><small>{e.porque}</small></li>
            ))}
          </ul>

          {m.dialogo && (
            <>
              <h4>Diálogo: {m.dialogo.titulo}</h4>
              <div className="dialogo">
                {m.dialogo.lineas.map(([a, b], j) => (
                  <p key={a} className={j % 2 ? 'b' : 'a'}>{a}{b && <small>{b}</small>}</p>
                ))}
              </div>
            </>
          )}

          {m.paso && (
            <>
              <h4>Paso a paso: {m.paso.titulo}</h4>
              <p className="paso-prob">{m.paso.problema}</p>
              <dl className="paso-pasos">{m.paso.pasos.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            </>
          )}

          {m.ejercicios && (
            <>
              <h4>Ejercicios</h4>
              <ol className="ejercicios">{m.ejercicios.map((x) => <li key={x}>{x}</li>)}</ol>
              <p className="answers"><b>Respuestas:</b> {m.respuestas}</p>
            </>
          )}
        </article>
      </div>
    </>
  )
}
