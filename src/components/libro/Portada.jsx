const CLAROS = ['#ffffff', '#7fd49b', '#6fd6d2', '#c2b0f2', '#a9b0f2', '#ffaaa4']

// Portada del libro en 3D con el precio pegado.
export default function Portada({ libro }) {
  return (
    <div className="book-stage" aria-hidden="true">
      <div className="book">
        <div className="book-shadow" />
        <div className="book-pages" />
        <div className="book-front">
          <div className="t1">{libro.t1}</div>
          <div className="t2">{libro.t2}</div>
          <div className="bb"><span>{libro.saludo[0]}</span><i>→</i><span className="y">{libro.saludo[1]}</span></div>
          <ol className={libro.modulos.length > 6 ? 'muchos' : ''}>
            {libro.modulos.map((m, i) => (
              <li key={m.nombre}><i style={{ background: CLAROS[i % CLAROS.length] }} />{m.nombre}</li>
            ))}
          </ol>
          <div className="au">{libro.autor}</div>
        </div>
        {libro.provisional
          ? <div className="sticker pronto"><b>Muy</b><b>pronto</b></div>
          : <div className="sticker"><b>{libro.precio}</b><small>COP</small></div>}
      </div>
    </div>
  )
}
