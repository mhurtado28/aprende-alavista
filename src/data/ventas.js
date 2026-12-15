// Enlaces a las páginas de venta (Hotmart: pago con tarjeta o PSE).
// Fuente: marca.md de Aprende a la vista.
const INGLES = 'https://pay.hotmart.com/F108733844G?checkoutMode=10'

// WhatsApp Business de Aprende a la vista, con un mensaje listo para preguntar.
export const WHATSAPP_CONTACTO = `https://wa.me/573124003879?text=${encodeURIComponent('Hola, tengo una pregunta sobre los ebooks de Aprende a la vista')}`

export const VENTA = {
  ingles: {
    curso: INGLES, // Inglés a la vista ($10.000 COP)
    // El pago de Inglés trae un Order Bump: "Phrasal verbs a la vista, agrégalo por $8.900".
    // Quien quiere los dos entra al mismo pago y marca "Añadir a la compra".
    combo: INGLES,
  },
  frances: { curso: 'https://pay.hotmart.com/C108801995Y' }, // Francés a la vista + regalo ($10.000 COP)
  fisica: { curso: 'https://pay.hotmart.com/P108987673V' }, // Física a la vista ($10.000 COP)
  quimica: { curso: '' },
  medicina: { curso: '' },
}
