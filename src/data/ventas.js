// Enlaces a las páginas de venta (Hotmart: pago con tarjeta o PSE).
// Fuente: marca.md de Aprende a la vista.
const INGLES = 'https://pay.hotmart.com/F108733844G?checkoutMode=10'

export const VENTA = {
  ingles: {
    curso: INGLES, // Inglés a la vista ($10.000 COP)
    // El pago de Inglés trae un Order Bump: "Phrasal verbs a la vista, agrégalo por $8.900".
    // Quien quiere los dos entra al mismo pago y marca "Añadir a la compra".
    combo: INGLES,
  },
  frances: { curso: 'https://pay.hotmart.com/C108801995Y' }, // Francés a la vista + regalo ($10.000 COP)
  fisica: { curso: '' }, // Aún no está a la venta
  quimica: { curso: '' },
  medicina: { curso: '' },
}
