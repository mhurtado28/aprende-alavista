import { useEffect, useState } from 'react'

// Hoja de cuaderno donde un marcador tacha un error típico y lo corrige a mano.
export default function Cuaderno({ correcciones }) {
  const [i, setI] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setI((n) => (n + 1) % correcciones.length), 4800)
    return () => clearInterval(t)
  }, [correcciones])

  const c = correcciones[i % correcciones.length]
  return (
    <div className="cuaderno go" key={c.mal} aria-live="polite">
      <div className="cu-es">{c.es}</div>
      <div className="cu-linea">
        <span className="cu-bien">{c.bien}</span>
        <span className="cu-mal">{c.mal}
          <svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M2 12 C40 4 70 16 100 9 S160 4 198 11" /></svg>
        </span>
      </div>
      <div className="cu-porque">{c.porque}</div>
    </div>
  )
}
