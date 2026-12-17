// Datos de contacto y redes de Aprende a la vista (fuente: marca.md). Se muestran en el pie de página.
import { WHATSAPP_CONTACTO } from './ventas.js'

const NUMERO_WHATSAPP = '573124003879'

export const CONTACTO = {
  whatsapp: { texto: '+57 312 400 3879', url: WHATSAPP_CONTACTO },
  instagram: { texto: '@aprendealavista', url: 'https://www.instagram.com/aprendealavista/' },
  facebook: { texto: 'Aprende a la vista', url: 'https://www.facebook.com/profile.php?id=61596874000117' },
  tiktok: { texto: '@aprende.alavista', url: 'https://www.tiktok.com/@aprende.alavista' }, // creado el 2026-12-17
  correo: 'aprendealavista@gmail.com', // confirmado por John el 2026-12-06
}

// Cada medio de pago del pie abre WhatsApp con un mensaje que dice cómo quiere pagar la persona.
// "nombre" es como se ve en la web; "en" es como va dentro del mensaje.
export const MEDIOS_DE_PAGO = [
  { nombre: 'Tarjeta débito o crédito', en: 'tarjeta débito o crédito' },
  { nombre: 'PSE', en: 'PSE' },
  { nombre: 'Nequi', en: 'Nequi' },
  { nombre: 'Daviplata', en: 'Daviplata' },
  { nombre: 'Llave Bre-b', en: 'Llave Bre-b' },
]

export const whatsappPago = (medio) => {
  const mensaje = `Hola, me interesa uno de sus ebooks y me gustaría pagarlo por ${medio.en}. ¿Me pueden enviar los datos para hacer el pago, por favor?`
  return `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensaje)}`
}
