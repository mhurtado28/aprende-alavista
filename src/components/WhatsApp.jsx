import { WHATSAPP_CONTACTO } from '../data/ventas.js'

// Ícono de WhatsApp: globo de diálogo con un teléfono.
export function IconoWhatsApp() {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 3.5A12.5 12.5 0 0 0 5.2 22.3L3.6 28.4l6.3-1.6A12.5 12.5 0 1 0 16 3.5z" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M11.6 9.6c.4-.4 1-.3 1.3.1l1.4 2.2c.3.4.2 1-.2 1.3l-.9.7c.7 1.6 2 2.9 3.6 3.6l.7-.9c.3-.4.9-.5 1.3-.2l2.2 1.4c.5.3.5.9.1 1.3l-1 1c-.8.8-2 1-3 .5-3-1.4-5.4-3.8-6.8-6.8-.5-1-.3-2.2.5-3z" fill="currentColor" />
    </svg>
  )
}

// Botón fijo abajo a la derecha, en todas las páginas, para escribirnos por WhatsApp.
export default function BotonWhatsApp() {
  return (
    <a className="wa-flotante" href={WHATSAPP_CONTACTO} target="_blank" rel="noopener noreferrer"
       aria-label="Escríbenos por WhatsApp si tienes alguna duda">
      <IconoWhatsApp />
      <span>¿Dudas? <b>Escríbenos</b></span>
    </a>
  )
}
