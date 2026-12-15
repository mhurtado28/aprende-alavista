// Física a la vista: datos del ebook real (PDF de 587 páginas, 10 módulos, 113 temas), 2026-12-15.
// Los temas salen de Fisica a la Vista/1. Producto/libro/modulos/. La muestra es el tema 25 del ebook.

const fisica = {
  id: 'fisica',
  nombre: 'Física',
  t1: 'Física',
  t2: 'a la vista',
  color: '#4a55b8',
  hero: '#4a55b8',
  hondo: '#2e3680',
  autor: 'John Mario Avendaño Robles',
  saludo: ['F = ma', '¡Empuja!'],
  pitch: 'La física explicada con dibujos, del Saber 11 a la universidad: cada ley con su dibujo, ejemplos con números reales y problemas resueltos paso a paso.',
  precio: '$10.000',
  paginas: 587,
  alcance: 'del Saber 11 a la universidad',
  cifras: 'Un solo PDF de <strong>587 páginas</strong> con <strong>113 temas</strong>, <strong>272 problemas</strong> resueltos y <strong>97 preguntas</strong> para pensar.',
  tres: [
    ['Primero la idea', 'Antes de la fórmula entiendes qué pasa: por qué cae, por qué frena, por qué flota.'],
    ['Números de verdad', 'Problemas con autos, ascensores, piscinas y celulares, no con bloques abstractos.'],
    ['De lo básico al cálculo', 'Cada módulo empieza con lo del Saber 11 y llega a Física I, II y III. Las derivadas e integrales se explican justo antes de usarlas.'],
  ],
  anatomia: {
    titulo: 'Cada tema, explicado a fondo',
    paginas: [
      { tab: 'Entiéndelo', color: '#4a55b8', items: [['El contexto', 'y lo que necesitas saber antes'], ['Secciones numeradas', 'con dibujos y fórmulas en recuadros'], ['¿Sabías que…?', 'historia y curiosidades de la física']] },
      { tab: 'Practícalo', color: '#ff5a4e', items: [['Ejemplos resueltos', 'en tres pasos: Piénsalo, Resuélvelo y Compruébalo'], ['Errores típicos', 'y el truco para no caer en ellos'], ['Al final del módulo:', 'problemas fáciles, medios y difíciles con sus soluciones']] },
    ],
  },
  ritmo: '<b>A tu ritmo:</b> un tema por sesión. Si te preparas para el Saber 11, puedes saltar los temas con cálculo y volver a ellos cuando los necesites.',
  muestraTexto: 'Lo esencial del tema 25 del ebook, Segunda ley de Newton. En el PDF, cada tema ocupa entre 4 y 8 páginas.',
  ojo: 'Es un ebook en PDF. No incluye videos, clases ni certificado.',
  ruta: { titulo: 'Diez módulos, de medir el mundo a la física moderna.', etiqueta: 'Tu ruta por la física', pie: 'Si esta última línea ya te parece fácil, dominas la física de los primeros semestres.' },

  correcciones: [
    { es: '«El peso de una persona de 70 kg»', mal: 'Pesa 70 kg', bien: 'Pesa 686 N', porque: 'El peso es una fuerza: masa × gravedad.' },
    { es: '«La segunda ley de Newton»', mal: 'F = m · v', bien: 'F = m · a', porque: 'La fuerza cambia la velocidad, no la mantiene.' },
    { es: '«¿Qué cae primero en el vacío?»', mal: 'El martillo', bien: 'Caen juntos', porque: 'Sin aire, todo cae con la misma aceleración.' },
    { es: '«Una nave sin motor en el espacio»', mal: 'Se detiene', bien: 'Sigue igual', porque: 'Sin fuerza neta, el movimiento no cambia.' },
  ],

  modulos: [
    {"nombre":"Medir el mundo","nivel":"8 temas","color":"#2f8fd0","desde":1,"ruta":"usar unidades, convertirlas sin perderte y trabajar con vectores y gráficas.","temas":["Magnitudes y unidades","Notación científica","Conversión de unidades","Cifras significativas","Análisis dimensional","Vectores","Componentes y suma de vectores","Gráficas y pendientes"]},
    {"nombre":"El movimiento","nivel":"15 temas","color":"#3a9a5b","desde":9,"ruta":"describir cualquier movimiento, de las caídas a los lanzamientos, y usar derivadas e integrales para hacerlo.","temas":["Posición, distancia y desplazamiento","Movimiento rectilíneo uniforme","Movimiento rectilíneo uniformemente acelerado","Caída libre","Lanzamiento vertical","Tiro parabólico","Movimiento circular uniforme","Velocidad relativa","Funciones y sus gráficas","La derivada: rapidez de cambio","La integral: sumar pedacitos","Derivadas e integrales que más usarás","Ecuaciones diferenciales sencillas","Cinemática con derivadas","Movimiento en dos y tres dimensiones"]},
    {"nombre":"Las fuerzas","nivel":"11 temas","color":"#1f9e9a","desde":24,"ruta":"explicar por qué algo se mueve o se queda quieto con las leyes de Newton y los diagramas de cuerpo libre.","temas":["Primera ley de Newton: la inercia","Segunda ley de Newton","Tercera ley de Newton","Peso y fuerza normal","Rozamiento","Plano inclinado","Tensión y poleas","Fuerza centrípeta","Gravitación universal","Diagramas de cuerpo libre","Fuerzas variables y ley de Hooke"]},
    {"nombre":"Energía y momento","nivel":"12 temas","color":"#7b5cc4","desde":35,"ruta":"resolver problemas con energía y cantidad de movimiento, y entender los choques.","temas":["Trabajo","Energía cinética","Energía potencial","Conservación de la energía","Potencia","Cantidad de movimiento e impulso","Choques","Producto punto y producto cruz","Trabajo con integrales","Fuerzas conservativas y energía potencial","Centro de masa","Impulso y choques en dos dimensiones"]},
    {"nombre":"Rotación, equilibrio y gravitación","nivel":"8 temas","color":"#4a55b8","desde":47,"ruta":"analizar lo que gira, lo que está en equilibrio y las órbitas de los planetas.","temas":["Torque y equilibrio","Cinemática rotacional","Momento de inercia","Dinámica rotacional","Rodadura","Momento angular","Equilibrio estático","Gravitación y órbitas"]},
    {"nombre":"Fluidos y calor","nivel":"13 temas","color":"#ff5a4e","desde":55,"ruta":"saber por qué flota un barco, cómo viaja el calor y cómo funciona un motor.","temas":["Densidad y presión","Presión en los líquidos","Principio de Pascal","Principio de Arquímedes","Fluidos en movimiento y Bernoulli","Temperatura y escalas","Calor y calor específico","Cambios de fase","Gas ideal y teoría cinética","Primera ley de la termodinámica","Procesos termodinámicos","Máquinas térmicas y ciclo de Carnot","Entropía y segunda ley"]},
    {"nombre":"Oscilaciones y ondas","nivel":"8 temas","color":"#2f8fd0","desde":68,"ruta":"entender resortes, péndulos, el sonido y las ondas.","temas":["Ondas: qué son y cómo se miden","El sonido","Movimiento armónico simple","Péndulos y oscilaciones amortiguadas","La ecuación de onda","Superposición y ondas estacionarias","Sonido, intensidad y decibeles","Efecto Doppler"]},
    {"nombre":"Electricidad y magnetismo","nivel":"23 temas","color":"#3a9a5b","desde":76,"ruta":"resolver circuitos y entender cómo se produce la electricidad, hasta las ecuaciones de Maxwell.","temas":["Carga eléctrica y ley de Coulomb","Campo eléctrico","Potencial y voltaje","Corriente y ley de Ohm","Circuitos en serie y en paralelo","Potencia eléctrica y consumo","Imanes y campo magnético","Inducción electromagnética","Distribuciones de carga","Flujo eléctrico y ley de Gauss","Potencial eléctrico con cálculo","Capacitores y dieléctricos","Corriente, resistencia y fem","Leyes de Kirchhoff","Circuitos RC","Fuerza magnética y fuerza de Lorentz","Ley de Biot-Savart","Ley de Ampère","Ley de Faraday y ley de Lenz","Inductancia y circuitos RL","Circuitos LC y RLC","Corriente alterna","Ecuaciones de Maxwell"]},
    {"nombre":"La luz","nivel":"6 temas","color":"#1f9e9a","desde":99,"ruta":"formar imágenes con espejos y lentes, y explicar la interferencia y la difracción.","temas":["La luz: reflexión y refracción","Espejos y lentes","Ondas electromagnéticas","Interferencia: el experimento de Young","Difracción y redes","Polarización"]},
    {"nombre":"Física moderna","nivel":"9 temas","color":"#7b5cc4","desde":105,"ruta":"entender la relatividad, los fotones, el átomo y el núcleo.","temas":["Relatividad: el tiempo se estira","Relatividad: E = mc²","Efecto fotoeléctrico","El átomo de Bohr y los espectros","Ondas de materia (de Broglie)","Principio de incertidumbre","La ecuación de Schrödinger (la idea)","El núcleo y la radiactividad","Fisión y fusión"]},
  ],

  muestras: [
    {
      tema: 25, titulo: 'Segunda ley de Newton', color: '#1f9e9a', tabs: ['Entiéndelo', 'Practícalo'],
      idea: 'La aceleración de un objeto es proporcional a la fuerza neta que actúa sobre él e inversamente proporcional a su masa.',
      dibujo: { tipo: 'formula', formula: 'ΣF = m · a',
        partes: [['ΣF', 'fuerza neta: la suma de todas las fuerzas, en newtons (N)'], ['m', 'masa, en kilogramos (kg)'], ['a', 'aceleración, en m/s²']] },
      ejemplos: [
        ['Empujas un carrito de 20 kg con una fuerza neta de 30 N.', 'a = 1,5 m/s²'],
        ['El mismo carrito con 40 kg de compras y la misma fuerza.', 'a = 0,5 m/s²'],
        ['Un auto de 1200 kg frena de 20 m/s a 0 en 4,0 s.', 'ΣF = 6000 N, hacia atrás'],
        ['Una maleta de 15 kg: tiras con 50 N a 37°, sin rozamiento.', 'a = 2,7 m/s²'],
        ['Un montacargas de 500 kg sube acelerando a 0,8 m/s².', 'T = 5300 N'],
      ],
      truco: 'Para cada fuerza del diagrama pregúntate: ¿quién la hace? Si no puedes nombrar al objeto que la ejerce (la Tierra, el piso, la cuerda, tu mano), esa fuerza no existe.',
      errores: [
        { mal: 'Uso una sola fuerza en ΣF.', bien: 'Uso la suma de todas.', porque: 'Por eso hace falta el diagrama de cuerpo libre.' },
        { mal: 'Dibujo una «fuerza del movimiento».', bien: 'Solo dibujo fuerzas con un causante.', porque: 'Cada fuerza la hace algo: el piso, una cuerda, la Tierra…' },
        { mal: 'La normal siempre es igual al peso.', bien: 'Se calcula con ΣFy = m · ay.', porque: 'Cambia si hay fuerzas inclinadas o aceleración vertical.' },
      ],
      paso: {
        titulo: 'La caja empujada',
        problema: 'Empujas una caja de 25 kg sobre el piso con una fuerza horizontal de 120 N. El piso ejerce sobre ella un rozamiento de 70 N. Halla la aceleración de la caja y la fuerza normal.',
        pasos: [
          ['Piénsalo', 'Fuerzas: 120 N hacia adelante, 70 N de rozamiento hacia atrás, el peso hacia abajo y la normal hacia arriba. En el eje vertical no hay aceleración.'],
          ['Resuélvelo', 'Eje x: 120 − 70 = 25 · a → a = 2,0 m/s². Eje y: N − 25 × 9,8 = 0 → N = 245 N.'],
          ['Compruébalo', 'Solo la fuerza neta (50 N) produce aceleración; el resto del empuje se gasta en vencer el rozamiento.'],
        ],
      },
    },
  ],

  planes: [
    { id: 'curso', titulo: 'Física a la vista', precio: '$10.000', boton: 'Comprar el ebook', destacado: 'Ebook completo',
      incluye: ['1 PDF de 587 páginas', '10 módulos y 113 temas', '272 problemas con sus soluciones', 'Del Saber 11 a Física I, II y III'] },
  ],
}

export default fisica
