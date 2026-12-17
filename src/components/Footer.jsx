import { Logo } from './Header.jsx'
import { LIBROS } from '../data/libros/index.js'
import { CONTACTO, MEDIOS_DE_PAGO, whatsappPago } from '../data/contacto.js'
import { IconoWhatsApp } from './WhatsApp.jsx'

const IconoInstagram = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.2" cy="6.8" r="1.2" fill="currentColor" /></svg>
)
const IconoFacebook = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M13.2 20.5v-7h2.3l.4-2.7h-2.7V9.2c0-.8.3-1.3 1.4-1.3h1.4V5.5a17 17 0 0 0-2-.1c-2 0-3.3 1.2-3.3 3.4v2H8.5v2.7h2.2v7" fill="currentColor" /></svg>
)
const IconoTikTok = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3.5v11.2a3.3 3.3 0 1 1-3.3-3.3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><path d="M14 3.5c.4 2.6 2.2 4.3 4.8 4.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
)
const IconoCorreo = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5.5" width="18" height="13" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2" /><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>
)

export default function Footer() {
  const { whatsapp, instagram, facebook, tiktok, correo } = CONTACTO
  const externo = { target: '_blank', rel: 'noopener noreferrer' }

  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <div className="footer-marca">
          <Logo />
          <p>Ebooks en PDF que explican cada tema con un dibujo.</p>
          <p className="footer-lema">Primero lo ves, luego lo practicas.</p>
        </div>

        <div>
          <h3>Ebooks</h3>
          <ul>
            {LIBROS.map((l) => <li key={l.id}><a href={`#/${l.id}`}>{l.t1} {l.t2}</a>{l.provisional && <small> · muy pronto</small>}</li>)}
          </ul>
        </div>

        <div>
          <h3>Contáctanos</h3>
          <ul className="footer-contacto">
            <li><a href={whatsapp.url} {...externo}><IconoWhatsApp /><span>WhatsApp<small>{whatsapp.texto}</small></span></a></li>
            <li><a href={instagram.url} {...externo}><IconoInstagram /><span>Instagram<small>{instagram.texto}</small></span></a></li>
            <li><a href={facebook.url} {...externo}><IconoFacebook /><span>Facebook<small>{facebook.texto}</small></span></a></li>
            <li><a href={tiktok.url} {...externo}><IconoTikTok /><span>TikTok<small>{tiktok.texto}</small></span></a></li>
            {correo && <li><a href={`mailto:${correo}`}><IconoCorreo /><span>Correo<small>{correo}</small></span></a></li>}
          </ul>
        </div>

        <div>
          <h3>Medios de pago</h3>
          <ul className="footer-pagos">
            {MEDIOS_DE_PAGO.map((m) => (
              <li key={m.nombre}>
                <a href={whatsappPago(m)} {...externo} aria-label={`Pagar con ${m.nombre}: escríbenos por WhatsApp`}>{m.nombre}</a>
              </li>
            ))}
          </ul>
          <p className="footer-nota">Toca cómo quieres pagar y te atendemos por WhatsApp.</p>
        </div>

        <p className="copy">© 2026 Aprende a la vista. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}
