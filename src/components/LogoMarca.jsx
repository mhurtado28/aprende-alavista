// El logo de Aprende a la vista (versión en círculo), tal como viene en public/logo/logo-aprende-a-la-vista-circulo.svg.
// Con `animado`, al abrir la página hace el pop y el parpadeo del cierre de video
// (ver "1. Identidad/cierre-video/instrucciones-animacion-ojo.md"). Los tiempos están en index.css.
export default function LogoMarca({ className = '', animado = false }) {
  return (
    <svg className={`${className} ${animado ? 'lm-animado' : ''}`.trim()} viewBox="0 0 1080 1080" aria-hidden="true">
      <circle className="lm-fondo" cx="540" cy="540" r="540" fill="#1d2330" />
      <path className="lm-ceja" d="M150 528 Q540 160 930 528" fill="none" stroke="#ffffff" strokeWidth="62" strokeLinecap="round" />
      <g className="lm-iris">
        <circle cx="540" cy="540" r="162" fill="#ffbf2e" />
        <circle cx="540" cy="540" r="70" fill="#1d2330" />
        <circle cx="583" cy="496" r="27" fill="#ffffff" />
      </g>
      <path d="M183 604 C300 586 450 608 540 680 L540 805 C440 740 300 722 183 734 Z" fill="#ffffff" />
      <path d="M897 604 C780 586 630 608 540 680 L540 805 C640 740 780 722 897 734 Z" fill="#ffffff" />
      <rect x="529" y="680" width="22" height="130" fill="#1d2330" />
    </svg>
  )
}
