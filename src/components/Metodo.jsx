// "Nuestro método": por qué aprender con estos ebooks es sencillo y no cansa.
// Solo dice lo que traen los ebooks (ver marca.md): dibujo, dos páginas por tema, ejercicios con respuestas.
const PUNTOS = [
  ['Lo entiendes de un vistazo', 'Cada regla viene en un dibujo: una tabla, una pirámide, un semáforo o un esquema. Ves la idea completa antes de leer una explicación larga.'],
  ['Temas cortos, uno al día', 'Cada tema ocupa solo dos páginas. Con unos 15 a 20 minutos al día terminas uno, sin maratones ni sesiones eternas.'],
  ['Practicas enseguida', 'Después del dibujo vienen un truco para recordarlo, los errores típicos, un diálogo y ejercicios con las respuestas al pie. Sabes al momento si vas bien.'],
  ['A tu ritmo', 'Sin horarios, clases ni apps. Lo lees en el celular, la tablet o el computador, o lo imprimes, y retomas justo donde lo dejaste.'],
]

export default function Metodo() {
  return (
    <section className="metodo">
      <div className="wrap">
        <div className="metodo-head">
          <span className="metodo-tag">Nuestro método</span>
          <h2>Aprender no tiene que <span>agotarte</span></h2>
          <p>
            Es fácil cansarse cuando aprender es leer páginas y páginas de teoría. Nuestros ebooks están hechos al revés:
            primero ves la idea en un dibujo y enseguida la practicas. Temas cortos y claros, uno a la vez, para que avances
            un poco cada día sin aburrirte.
          </p>
        </div>
        <ol className="metodo-pasos">
          {PUNTOS.map(([t, p], i) => (
            <li key={t}>
              <span className="metodo-num" aria-hidden="true">{i + 1}</span>
              <h3>{t}</h3>
              <p>{p}</p>
            </li>
          ))}
        </ol>
        <p className="metodo-lema">Primero lo <b>ves</b>, luego lo <b>practicas</b>.</p>
      </div>
    </section>
  )
}
