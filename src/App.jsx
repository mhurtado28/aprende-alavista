import { useEffect, useRef, useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Inicio from './components/Inicio.jsx'
import BotonWhatsApp from './components/WhatsApp.jsx'
import Libro from './components/libro/Libro.jsx'
import { libroPorId } from './data/libros/index.js'

// Rutas con hash: #/  ·  #/ingles  ·  #/ingles/modulos  ·  #/fisica/muestra
const leerRuta = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean)

export default function App() {
  const [ruta, setRuta] = useState(leerRuta)
  const seccionActual = useRef(ruta[0])

  useEffect(() => {
    const alCambiar = () => {
      const nueva = leerRuta()
      // Al cambiar de libro se vuelve arriba; al cambiar de pestaña dentro de un libro, no.
      if (nueva[0] !== seccionActual.current) window.scrollTo({ top: 0, behavior: 'instant' })
      seccionActual.current = nueva[0]
      setRuta(nueva)
    }
    window.addEventListener('hashchange', alCambiar)
    return () => window.removeEventListener('hashchange', alCambiar)
  }, [])

  const [seccion, sub] = ruta
  const libro = libroPorId(seccion)

  useEffect(() => {
    document.title = libro ? `${libro.t1} ${libro.t2} · Aprende a la vista` : 'Aprende a la vista'
  }, [libro])

  return (
    <>
      <Header actual={libro?.id} />
      <main>{libro ? <Libro key={libro.id} libro={libro} pestana={sub} /> : <Inicio />}</main>
      <Footer />
      <BotonWhatsApp />
    </>
  )
}
