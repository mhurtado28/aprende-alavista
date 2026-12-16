// Píxel de Meta (Facebook / Instagram) de Aprende a la vista.
//
// Qué mide en la web:
//  - PageView        cada vez que se abre una página (también al cambiar de #/ruta).
//  - ViewContent     al entrar a la página de un ebook (#/ingles, #/frances, #/fisica…),
//                    con el id del ebook, para armar públicos por producto.
//  - VerMuestra      (personalizado) al abrir la muestra de un ebook.
//  - ClicComprar     (personalizado) al tocar un botón que lleva al pago de Hotmart.
//                    No se usa "InitiateCheckout" aquí porque ese evento y "Purchase"
//                    los manda Hotmart con su propio píxel; así no se cuentan dos veces.
//  - Contact         al tocar cualquier botón de WhatsApp.
//
// Además, si alguien llega desde un anuncio con utm_* en el enlace, esos datos se pasan
// al pago de Hotmart (y "src"), para ver en Hotmart de qué campaña salió cada venta.
//
// Si PIXEL_ID está vacío, no se carga nada.
import { LIBROS, libroPorId } from './data/libros/index.js'

export const PIXEL_ID = '585926355277264' // "Píxel de ventas hotmart", cuenta publicitaria 309360613104516 (Administrador de eventos de Meta)

const precioNumero = (libro) => Number(String(libro?.precio ?? '').replace(/\D/g, '')) || undefined

const datosLibro = (libro) => ({
  content_ids: [libro.id],
  content_name: `${libro.t1} ${libro.t2}`,
  content_type: 'product',
  content_category: libro.provisional ? 'muy pronto' : 'a la venta',
  value: libro.provisional ? undefined : precioNumero(libro),
  currency: 'COP',
})

const fbq = (...args) => window.fbq?.(...args)

// ---- UTMs: se guardan al llegar y se pegan a los enlaces de Hotmart ----
const CLAVES_UTM = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid']

function guardarUtms() {
  // Los parámetros pueden venir antes del # (lo normal) o dentro del # (…#/fisica?utm_source=…).
  const antes = new URLSearchParams(window.location.search)
  const dentro = new URLSearchParams(window.location.hash.split('?')[1] ?? '')
  const utms = {}
  for (const k of CLAVES_UTM) {
    const v = antes.get(k) ?? dentro.get(k)
    if (v) utms[k] = v
  }
  if (Object.keys(utms).length) sessionStorage.setItem('aalv_utms', JSON.stringify(utms))
}

function leerUtms() {
  try { return JSON.parse(sessionStorage.getItem('aalv_utms') ?? '{}') } catch { return {} }
}

function enlaceHotmartConUtms(href) {
  const utms = leerUtms()
  const url = new URL(href)
  for (const [k, v] of Object.entries(utms)) if (k !== 'fbclid' && !url.searchParams.has(k)) url.searchParams.set(k, v)
  // "src" aparece en los reportes de ventas de Hotmart.
  if (!url.searchParams.has('src')) url.searchParams.set('src', [utms.utm_source || 'web', utms.utm_campaign].filter(Boolean).join('_'))
  return url.toString()
}

// ---- Rutas ----
const libroDeLaRuta = () => {
  const [seccion, sub] = window.location.hash.replace(/^#\/?/, '').split('?')[0].split('/').filter(Boolean)
  return { libro: libroPorId(seccion), sub }
}

let ultimoLibro
let ultimaMuestra

function alCambiarRuta(primera = false) {
  if (!primera) fbq('track', 'PageView')
  const { libro, sub } = libroDeLaRuta()
  if (libro && libro.id !== ultimoLibro) fbq('track', 'ViewContent', datosLibro(libro))
  ultimoLibro = libro?.id
  if (libro && sub === 'muestra' && ultimaMuestra !== libro.id) fbq('trackCustom', 'VerMuestra', datosLibro(libro))
  ultimaMuestra = sub === 'muestra' ? libro?.id : undefined
}

// ¿A qué ebook pertenece un enlace de Hotmart? Se busca en la página actual o en el enlace.
function libroDelEnlace(href) {
  const { libro } = libroDeLaRuta()
  if (libro) return libro
  return LIBROS.find((l) => href.includes(l.id))
}

function alHacerClic(e) {
  const a = e.target.closest?.('a[href]')
  if (!a) return
  const href = a.href
  if (href.includes('pay.hotmart.com') || href.includes('go.hotmart.com')) {
    const libro = libroDelEnlace(href)
    fbq('trackCustom', 'ClicComprar', libro ? datosLibro(libro) : {})
    a.href = enlaceHotmartConUtms(href)
  } else if (href.includes('wa.me/')) {
    const { libro } = libroDeLaRuta()
    fbq('track', 'Contact', libro ? { content_name: `${libro.t1} ${libro.t2}` } : {})
  }
}

export function iniciarPixel() {
  guardarUtms()
  // Los UTMs se pasan a Hotmart aunque el píxel no esté puesto todavía.
  // Fase de captura: corre antes de que el navegador siga el enlace.
  document.addEventListener('click', alHacerClic, true)
  if (!PIXEL_ID || window.fbq) return

  // Código base del píxel de Meta (el mismo que da el Administrador de eventos).
  /* eslint-disable */
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
  document,'script','https://connect.facebook.net/en_US/fbevents.js');
  /* eslint-enable */

  fbq('init', PIXEL_ID)
  fbq('track', 'PageView')
  alCambiarRuta(true)
  window.addEventListener('hashchange', () => alCambiarRuta())
}
