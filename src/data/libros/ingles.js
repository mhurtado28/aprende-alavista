// "Inglés a la vista": contenido real, tomado del documento de contexto del producto
// (contexto-ebook-ingles-a-la-vista.md) y del libro (índice y tema 1).

const ingles = {
  id: 'ingles',
  nombre: 'Inglés',
  t1: 'Inglés',
  t2: 'a la vista',
  color: '#2f8fd0',
  hero: '#2f8fd0',
  hondo: '#1a5f99',
  autor: 'John Mario Avendaño Robles',
  saludo: ['Hello!', '¡Hola!'],
  pitch: 'Un ebook en PDF que funciona como un curso completo de gramática, escrito para hispanohablantes. Cada regla con un dibujo, ejemplos de la vida real y ejercicios con respuestas. De cero (A0) a avanzado (C1).',
  precio: '$10.000',
  paginas: 155,
  alcance: 'de cero (A0) a avanzado (C1)',
  tres: [
    ['Para hispanohablantes', 'Cada tema ataca los errores que cometemos al traducir del español, en español neutro y con tuteo.'],
    ['Inglés de la vida real', 'Ejemplos y diálogos del trabajo, los viajes, el médico o las compras.'],
    ['Donde quieras', 'Lo lees en el celular, la tablet o el computador, y también lo puedes imprimir.'],
  ],
  ojo: 'Es un ebook en PDF. No trae audios, videos ni clases con profesor, y no reemplaza la práctica de conversación.',
  ruta: { titulo: 'Seis módulos, de leer letras grandes a leer la letra pequeña.', etiqueta: 'Tu ruta de A0 a C1', pie: 'Si lees esta última línea sin esfuerzo, ya llegaste a C1.' },

  correcciones: [
    { es: '«Tengo 25 años»', mal: 'I have 25 years', bien: 'I am 25 years old', porque: 'En inglés, la edad va con TO BE.' },
    { es: '«¿Fuiste?»', mal: 'Did you went?', bien: 'Did you go?', porque: 'Con DID, el verbo vuelve a su forma base.' },
    { es: '«Estoy de acuerdo»', mal: 'I am agree', bien: 'I agree', porque: 'AGREE ya es un verbo: no lleva TO BE.' },
    { es: '«Trabajo aquí hace cinco años»', mal: 'since five years', bien: 'for five years', porque: 'FOR para la duración, SINCE para el punto de inicio.' },
    { es: '«Es lo bastante grande»', mal: "It's enough big", bien: "It's big enough", porque: 'ENOUGH va después del adjetivo.' },
  ],

  modulos: [
    { nombre: 'Los cimientos', nivel: 'A0–A1', color: '#2f8fd0', desde: 1,
      temas: ['Pronombres', 'El verbo TO BE', 'There is / There are', 'This, that, these, those', 'Artículos: a, an, the', 'Plurales', "Posesión con 's", 'Contables e incontables', 'Orden de la oración', 'IN, ON, AT', 'Preposiciones de lugar', 'Preposiciones de movimiento'] },
    { nombre: 'Moverse en el tiempo', nivel: 'A1–A2', color: '#3a9a5b', desde: 13,
      temas: ['Mapa de los tiempos verbales', 'Presente simple', 'Preguntas', 'Respuestas cortas', 'Presente continuo vs. simple', 'Adverbios de frecuencia', 'Pasado simple', 'La -ed del pasado', 'Pasado continuo vs. simple', 'Used to', 'El futuro', 'Comparativos y superlativos', 'Can, could y la cortesía'] },
    { nombre: 'Pulir los detalles', nivel: 'A2–B1', color: '#1f9e9a', desde: 26,
      temas: ['Too y enough', 'So y such', 'Both, either, neither', 'Some, any, no, every', 'Reflexivos y each other', 'Adjetivos -ed y -ing', 'Orden de los adjetivos', 'Preposiciones que acompañan', 'Since, for, ago, during, while', 'Preferencias'] },
    { nombre: 'Conectar ideas', nivel: 'A2–B1', color: '#7b5cc4', desde: 36,
      temas: ['Presente perfecto', 'Pasado simple vs. presente perfecto', 'Already, yet, just, still', 'Presente perfecto continuo', 'Pasado perfecto', 'Obligación', 'Dar consejos', 'Probabilidad', 'Gerundio o infinitivo', 'Make o do · say o tell', 'Phrasal verbs', 'Conectores'] },
    { nombre: 'Ir más allá', nivel: 'B1–B2', color: '#4a55b8', desde: 48,
      temas: ['Have / get something done', 'Make, let, help + verbo', 'Be used to / get used to', 'Was going to', 'Propósito: to, in order to, so that', 'Contraste: although, despite, however', 'Be supposed to', "Don't need to, needn't, didn't need to", 'The more…, the more…', 'Whatever, whoever, wherever…'] },
    { nombre: 'Sonar natural', nivel: 'B1–C1', color: '#ff5a4e', desde: 58,
      temas: ['Condicionales 0 y 1', 'Condicionales 2 y 3', 'Condicionales mixtos, unless, even if, what if', 'Wish e if only', 'Voz pasiva', 'Estilo indirecto', 'Pronombres relativos', 'Modales en pasado', 'Futuro continuo y futuro perfecto', 'Question tags', 'Énfasis: inversión y cleft', 'Bonus: inglés conectado'] },
  ],

  muestras: [
    {
      tema: 1, titulo: 'Pronombres', color: '#2f8fd0',
      idea: 'Cada persona tiene tres formas: la que hace la acción, la que la recibe y la que posee.',
      dibujo: { tipo: 'tabla', cabeza: ['Sujeto', 'Objeto', 'Posesivo'],
        filas: [['I', 'me', 'my'], ['you', 'you', 'your'], ['he', 'him', 'his'], ['she', 'her', 'her'], ['it', 'it', 'its'], ['we', 'us', 'our'], ['they', 'them', 'their']] },
      ejemplos: [
        ['I love you.', 'Te amo.'],
        ['She calls him every day.', 'Ella lo llama todos los días.'],
        ['This is our house.', 'Esta es nuestra casa.'],
        ['It is cold today.', 'Hace frío hoy.'],
        ['They know us.', 'Ellos nos conocen.'],
        ["My boss gave me a laptop, but it doesn't work.", 'Mi jefe me dio un portátil, pero no funciona.'],
        ['Can you send them the invoice before Friday?', '¿Puedes enviarles la factura antes del viernes?'],
        ['Their flight was cancelled, so we picked them up.', 'Su vuelo fue cancelado, así que los recogimos.'],
      ],
      truco: 'Sujeto antes del verbo, objeto después. Piensa en una flecha: She → loves → him. Quien está a la izquierda "hace", quien está a la derecha "recibe".',
      errores: [
        { mal: 'Is raining.', bien: 'It is raining.', porque: 'El clima y la hora necesitan it.' },
        { mal: 'Me and Tom are friends.', bien: 'Tom and I are friends.', porque: 'Como sujeto va I, y por cortesía al final.' },
        { mal: 'He name is Leo.', bien: 'His name is Leo.', porque: 'El posesivo es his.' },
      ],
      dialogo: { titulo: 'En la oficina, primer día', lineas: [
        ["Hi, I'm Sofía. I work in sales.", 'Hola, soy Sofía. Trabajo en ventas.'],
        ['Nice to meet you. Our team is next door.', 'Mucho gusto. Nuestro equipo está al lado.'],
        ['Is Marco your manager?', '¿Marco es tu jefe?'],
        ["Yes, he is. Ask him anything — he's very helpful.", 'Sí. Pregúntale lo que sea, ayuda mucho.'],
      ] },
      ejercicios: ['___ am a teacher. (yo)', 'Call ___ tomorrow. (a mí)', 'This is ___ car. (de ella)', "___ is 5 o'clock.", 'I see ___ every day. (a ellos)', 'We love ___ dog. (nuestro)', 'The dog wagged ___ tail. (su)', 'Tell ___ the truth. (a nosotros)', 'Is this ___ phone? (tuyo)', 'Laura and ___ went to Cartagena. (yo)'],
      respuestas: 'I · me · her · It · them · our · its · us · your · I',
    },
  ],

  extra: {
    id: 'phrasal-verbs', pestana: 'Phrasal verbs', titulo: 'Phrasal verbs a la vista', etiqueta: '+$8.900',
    lead: 'Un PDF aparte de 71 páginas que puedes sumar al comprar el ebook.',
    chips: ['UP', 'DOWN', 'OUT', 'IN', 'ON', 'OFF', 'OVER', 'AWAY'],
    puntos: [['12', 'lecciones dibujadas, por partícula y por situación: trabajo, relaciones, viajes'], ['134', 'phrasal verbs más en un diccionario de la A a la Z, una tarjeta por verbo'], ['230', 'phrasal verbs en total, más o menos']],
    boton: 'Ver el precio de los dos',
    tarjeta: { pregunta: '¿Qué significa…?', frente: ['get rid ', 'of'], atras: 'get rid of =', respuesta: ['deshacerse de'] },
  },

  planes: [
    { id: 'curso', titulo: 'Ebook · curso completo', precio: '$10.000', boton: 'Comprar el ebook',
      incluye: ['1 PDF de 155 páginas', '6 módulos, de A0 a C1', 'Ejercicios con respuestas en cada tema', 'Diálogos de la vida real'] },
    { id: 'combo', titulo: 'Ebook + Phrasal verbs', precio: '$18.900', boton: 'Comprar los dos', destacado: 'Los dos ebooks',
      incluye: ['Todo el ebook (curso completo)', '12 lecciones de phrasal verbs', 'Diccionario de 134 verbos', 'Más ejercicios con respuestas', 'En el pago, toca «Añadir a la compra» en Phrasal verbs'] },
  ],
}

export default ingles
