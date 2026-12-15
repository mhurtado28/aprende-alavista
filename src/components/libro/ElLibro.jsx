// Pestaña "El libro": qué trae, para quién es y cómo está hecho cada tema.
export default function ElLibro({ libro }) {
  return (
    <>
      {libro.cifras
        ? <p className="cifras" dangerouslySetInnerHTML={{ __html: libro.cifras }} />
        : (
          <p className="cifras">
            Un solo PDF de <strong>{libro.paginas} páginas</strong>, {libro.alcance}, con <strong>ejemplos</strong>, <strong>diálogos</strong> y <strong>ejercicios</strong> con sus respuestas.
          </p>
        )}
      <div className="tres">
        {libro.tres.map(([t, p]) => <div key={t}><h3>{t}</h3><p>{p}</p></div>)}
      </div>

      <div className="anatomia">
        <h2>{libro.anatomia?.titulo ?? 'Cada tema ocupa dos páginas'}</h2>
        {libro.anatomia ? (
          <div className="ana-pgs">
            {libro.anatomia.paginas.map((p) => (
              <div key={p.tab} className="ana-pg" style={{ '--c': p.color }}>
                <span className="tab">{p.tab}</span>
                <ol>{p.items.map(([b, t]) => <li key={b}><b>{b}</b> {t}</li>)}</ol>
              </div>
            ))}
          </div>
        ) : (
        <div className="ana-pgs">
          <div className="ana-pg" style={{ '--c': '#2f8fd0' }}>
            <span className="tab">Míralo</span>
            <ol>
              <li><b>La idea</b> en una frase</li>
              <li><b>El dibujo:</b> una tabla, una pirámide, un semáforo o un esquema</li>
              <li><b>Ejemplos</b> reales, con su traducción o su resultado</li>
            </ol>
          </div>
          <div className="ana-pg" style={{ '--c': '#ff5a4e' }}>
            <span className="tab">Practícalo</span>
            <ol>
              <li><b>El truco</b> para memorizarlo</li>
              <li><b>Los errores típicos</b> y cómo se corrigen</li>
              <li><b>Un diálogo</b> de la vida real</li>
              <li><b>Ejercicios</b> con las respuestas al pie, impresas al revés</li>
            </ol>
          </div>
        </div>
        )}
        {!libro.provisional && (
          <p className="ritmo" dangerouslySetInnerHTML={{ __html: libro.ritmo ?? '<b>Sin agotarte:</b> un tema al día, en unos 15 a 20 minutos. Avanzas poco a poco y siempre sabes qué sigue.' }} />
        )}
        <a className="btn" href={`#/${libro.id}/muestra`}>Ver una muestra</a>
      </div>

      <p className="ojo"><b>Ojo:</b> {libro.ojo}</p>
    </>
  )
}
