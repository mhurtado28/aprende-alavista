import ingles from './ingles.js'
import frances from './frances.js'
import fisica from './fisica.js'
import quimica from './quimica.js'
import medicina from './medicina.js'

// Los libros de Aprende a la vista, en el orden en que salen en el menú y en el estante.
export const LIBROS = [ingles, frances, fisica, quimica, medicina]

export const libroPorId = (id) => LIBROS.find((l) => l.id === id)
