import { VENTA } from '../../data/ventas.js'

export default function Precios({ libro }) {
  const enlaces = VENTA[libro.id] ?? {}
  return (
    <>
      <div className="sec-head">
        <h2>Lo pagas una vez y el PDF es tuyo.</h2>
        <p>Sin mensualidades. Lo lees en el celular, la tablet o el computador, y lo puedes imprimir.</p>
      </div>
      <div className={`offers ${libro.planes.length === 1 ? 'solo' : ''}`}>
        {libro.planes.map((p) => (
          <div key={p.id} className={`offer ${p.destacado ? 'hot' : ''}`}>
            {p.destacado && <span className="stamp">{p.destacado}</span>}
            <h3>{p.titulo}</h3>
            <div className="amt">{p.precio}<small>COP</small></div>
            <div className="once">Pago único</div>
            <ul>{p.incluye.map((x) => <li key={x}>{x}</li>)}</ul>
            <a className="btn" href={enlaces[p.id] || undefined} role="link">{p.boton}</a>
          </div>
        ))}
      </div>
    </>
  )
}
