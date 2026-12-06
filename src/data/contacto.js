// Datos de contacto y redes de Aprende a la vista (fuente: marca.md). Se muestran en el pie de página.
import { WHATSAPP_CONTACTO } from './ventas.js'

export const CONTACTO = {
  whatsapp: { texto: '+57 312 400 3879', url: WHATSAPP_CONTACTO },
  instagram: { texto: '@aprendealavista', url: 'https://www.instagram.com/aprendealavista/' },
  facebook: { texto: 'Aprende a la vista', url: 'https://www.facebook.com/profile.php?id=61596874000117' },
  // POR CONFIRMAR: el correo de la marca. Mientras esté vacío, no se muestra.
  correo: '',
}

export const MEDIOS_DE_PAGO = ['Tarjeta débito o crédito', 'PSE', 'Nequi', 'Daviplata', 'Llave Bre-b']
