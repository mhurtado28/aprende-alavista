import { LIBROS } from '../data/libros/index.js'
import Estante from './Estante.jsx'
import Metodo from './Metodo.jsx'

// Portada de la empresa: una cartilla de examen de la vista con el nombre y los libros.
export default function Inicio() {
  return (
    <>
      <section className="home-hero">
        <div className="wrap">
          <div className="cartilla-hero">
            <div className="ch-row ch-1">Aprende</div>
            <div className="ch-row ch-2">a la vista</div>
            <nav className="ch-row ch-3" aria-label="Ebooks">
              {LIBROS.map((l) => (
                <a key={l.id} href={`#/${l.id}`} style={{ '--c': l.hero }} className={l.provisional ? 'pronto' : ''}>
                  {l.nombre}{l.provisional && <small>Muy pronto</small>}
                </a>
              ))}
            </nav>
          </div>
          <p className="home-lema">Ebooks en PDF que funcionan como un curso completo: cada tema con un dibujo, para entenderlo de un vistazo y practicarlo enseguida.</p>
        </div>
      </section>

      <Metodo />

      <section className="biblioteca">
        <div className="wrap">
          <div className="bib-head">
            <h2>La biblioteca</h2>
            <p>Inglés y francés ya están disponibles; física, química y medicina llegan muy pronto. Todos con el mismo método: cada tema en dos páginas, una para mirar la regla dibujada y otra para practicarla con errores típicos, un diálogo y ejercicios con respuestas. Elige uno para ver sus módulos y una muestra.</p>
          </div>
          <Estante />
        </div>
      </section>
    </>
  )
}
