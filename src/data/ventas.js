// Enlaces a las páginas de venta (Hotmart: pago con tarjeta o PSE).
// Fuente: marca.md de Aprende a la vista.
const WHATSAPP = 'https://wa.me/573124003879'

export const VENTA = {
  ingles: {
    curso: 'https://pay.hotmart.com/F108733844G?checkoutMode=10', // Inglés a la vista ($10.000 COP)
    // POR CONFIRMAR: el combo con Phrasal verbs todavía no tiene enlace propio en Hotmart.
    // Mientras tanto va a WhatsApp con un mensaje listo, para no cobrar un precio equivocado.
    combo: `${WHATSAPP}?text=${encodeURIComponent('Hola, quiero Inglés a la vista + Phrasal verbs a la vista')}`,
  },
  frances: { curso: 'https://pay.hotmart.com/C108801995Y' }, // Francés a la vista + regalo ($10.000 COP)
  fisica: { curso: '' }, // Aún no está a la venta
  quimica: { curso: '' },
  medicina: { curso: '' },
}
