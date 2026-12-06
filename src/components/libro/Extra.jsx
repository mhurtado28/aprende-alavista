import { useState } from 'react'

// El libro complementario (phrasal verbs en inglés, conjugación en francés) con una tarjeta que se voltea.
export default function Extra({ libro }) {
  const [volteada, setVolteada] = useState(false)
  const x = libro.extra
  const t = x.tarjeta

  return (
    <div className="pv-grid">
      <div>
        {x.chips && <div className="particles" aria-hidden="true">{x.chips.map((p) => <span key={p}>{p}</span>)}</div>}
        <h2>{x.titulo} <span className="plus">{x.etiqueta}</span></h2>
        <p className="lead">{x.lead}</p>
        <ul>{x.puntos.map(([n, d]) => <li key={d}><b>{n}</b>{d}</li>)}</ul>
        <a className="btn" href={`#/${libro.id}/precio`}>{x.boton}</a>
      </div>
      <button className={`flip ${volteada ? 'on' : ''}`} onClick={() => setVolteada((v) => !v)}
              aria-label={volteada ? `${t.atras} ${t.respuesta.join(', ')}. Toca para voltear` : `Voltear la tarjeta: ${t.pregunta} ${t.frente.join('')}`}>
        <div className="flip-in">
          <div className="face f">
            <div className="q">{t.pregunta}</div>
            <div className="v">{t.frente[0]}<em>{t.frente[1]}</em></div>
            <div className="tap">Toca la tarjeta</div>
          </div>
          <div className="face b">
            <div className="q">{t.atras}</div>
            <div className={`a ${t.respuesta.length > 1 ? 'lista' : ''}`}>
              {t.respuesta.map((r) => <span key={r}>{r}</span>)}
            </div>
          </div>
        </div>
      </button>
    </div>
  )
}
