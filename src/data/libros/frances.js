// "Francés a la vista": contenido real, tomado del libro (índice, temas 4 y 41)
// y de los archivos de Instagram (00-LEEME.txt).

const frances = {
  id: 'frances',
  nombre: 'Francés',
  t1: 'Francés',
  t2: 'a la vista',
  color: '#2f8fd0',
  hero: '#2f8fd0',
  hondo: '#1a5f99',
  autor: 'John Mario Avendaño Robles',
  saludo: ['Bonjour !', '¡Hola!'],
  pitch: 'Gramática visual para hispanohablantes: entiende en segundos, recuerda para siempre. Cada regla con un dibujo, ejemplos reales y ejercicios con respuestas. De cero (A0) a avanzado (C1).',
  precio: '$10.000',
  paginas: 155,
  alcance: 'de cero (A0) a avanzado (C1)',
  tres: [
    ['Pensado desde el español', 'Cada tema señala dónde nos confundimos al pasar del español al francés: géneros, negación, pronombres.'],
    ['Francés de la vida real', 'Ejemplos y diálogos en el supermercado, de viaje, en la panadería o en el trabajo.'],
    ['Con regalo', 'Trae Conjugación a la vista: 90 verbos conjugados en 6 tiempos, para consultar cuando dudes.'],
  ],
  ojo: 'Es un ebook en PDF. No incluye audios, clases ni certificado.',
  ruta: { titulo: 'Seis módulos, de las primeras palabras al francés que suena natural.', etiqueta: 'Tu ruta de A0 a C1', pie: 'Si lees esta última línea sin esfuerzo, ya llegaste a C1.' },

  correcciones: [
    { es: '«No entiendo»', mal: 'Je ne comprends', bien: 'Je ne comprends pas', porque: 'La negación es un sándwich: ne + verbo + pas.' },
    { es: '«Quisiera un croissant»', mal: 'Je veux un croissant', bien: 'Je voudrais un croissant', porque: 'Para pedir con cortesía, je voudrais.' },
    { es: '«Necesito un taxi»', mal: "J'ai besoin un taxi", bien: "J'ai besoin d'un taxi", porque: 'Avoir besoin siempre lleva de.' },
    { es: '«La leche»', mal: 'La lait', bien: 'Le lait', porque: 'Lait es masculino en francés.' },
    { es: '«No tengo hambre»', mal: 'Je ne ai pas faim', bien: "Je n'ai pas faim", porque: "Antes de vocal, ne se vuelve n'." },
  ],

  modulos: [
    { nombre: 'Los cimientos', nivel: 'A0–A1', color: '#2f8fd0', desde: 1,
      ruta: 'presentarte, describir personas y lugares, decir qué hay y dónde están las cosas.',
      temas: ['Pronombres personales', 'El verbo ÊTRE', 'El verbo AVOIR', 'Masculino y femenino', 'Artículos: le, la, les, un, une, des', 'El plural', 'Adjetivos: concordancia y posición', "C'est, il est, il y a", 'La negación: ne… pas', 'Los posesivos', 'Ce, cet, cette, ces', 'Preposiciones de lugar'] },
    { nombre: 'Moverse en el tiempo', nivel: 'A1–A2', color: '#3a9a5b', desde: 13,
      ruta: 'contar tu rutina, lo que hiciste ayer y tus planes; hacer preguntas y pedir con cortesía.',
      temas: ['Mapa de los tiempos verbales', 'Presente de los verbos en -ER', 'Verbos irregulares esenciales', 'Hacer preguntas', 'Verbos pronominales', 'Los partitivos: du, de la, des', 'Futuro próximo y pasado reciente', 'Passé composé con AVOIR', 'Passé composé con ÊTRE', 'El imparfait', 'Passé composé o imparfait', 'El futuro simple', 'Pouvoir, vouloir, devoir y la cortesía'] },
    { nombre: 'Pulir los detalles', nivel: 'A2–B1', color: '#1f8a8a', desde: 26,
      ruta: 'comparar, evitar repeticiones con pronombres, negar con matices y hablar del tiempo con precisión.',
      temas: ['Comparativos y superlativos', 'Pronombres de objeto directo', 'Pronombres de objeto indirecto', 'El pronombre Y', 'El pronombre EN', 'Dos pronombres juntos', 'Otras negaciones', 'Los adverbios en -MENT', 'Depuis, il y a, pendant, dans', 'Tout, chaque, aucun, quelques'] },
    { nombre: 'Conectar ideas', nivel: 'A2–B1', color: '#7b5cd6', desde: 36,
      ruta: 'describir con relativos, dar órdenes y consejos, imaginar situaciones y unir ideas con conectores.',
      temas: ['Relativos: qui, que, où, dont', 'Pronombres tónicos', 'El imperativo', 'El plus-que-parfait', 'La concordancia del participio', 'Obligación y necesidad', 'El condicional presente', 'Dar consejos', 'Condicionales con SI', 'Verbos + à / de + infinitivo', 'Quel y lequel', 'Los conectores'] },
    { nombre: 'Ir más allá', nivel: 'B1–B2', color: '#3b4fb8', desde: 48,
      ruta: 'expresar deseos, emociones y dudas, decir para qué haces algo, contrastar ideas y mandar a hacer cosas.',
      temas: ['El subjuntivo: cómo se forma', 'El subjuntivo: cuándo se usa', 'Subjuntivo con conjunciones', 'El gerundio: en + -ant', 'Faire + infinitivo', 'Expresar propósito', 'Contraste y concesión', 'Causa y consecuencia', 'El futuro anterior', 'Celui, celle… · le mien, le tien…'] },
    { nombre: 'Sonar natural', nivel: 'B1–C1', color: '#ff5a4e', desde: 58,
      temas: ['Condicional pasado y si + plus-que-parfait', 'La voz pasiva', 'Estilo indirecto (presente)', 'Estilo indirecto en pasado', 'Relativos compuestos', 'El subjuntivo pasado', 'Poner en relieve', 'Probabilidad e hipótesis', 'El passé simple', 'Los registros', "N'importe qui, quoi, où…", 'Bonus: el francés hablado'] },
  ],

  muestras: [
    {
      tema: 41, titulo: 'Obligación y necesidad', color: '#7b5cd6',
      idea: 'Tres maneras de decir que algo hace falta: una general, una personal y una para lo que necesitas.',
      dibujo: { tipo: 'tabla', cabeza: ['En francés', 'Significa'],
        filas: [['Il faut + infinitivo / sustantivo', 'hay que · hace falta'], ['devoir + infinitivo', 'tener que'], ['avoir besoin de', 'necesitar'], ['il ne faut pas', 'no se debe'], ["pas besoin de · ce n'est pas la peine de", 'no hace falta']] },
      ejemplos: [
        ["Il faut réserver à l'avance.", 'Hay que reservar con anticipación.'],
        ['Je dois rentrer avant minuit.', 'Tengo que volver antes de medianoche.'],
        ["J'ai besoin d'un médecin.", 'Necesito un médico.'],
        ["Il ne faut pas nager ici, c'est dangereux.", 'No se debe nadar aquí, es peligroso.'],
        ['Il faut deux heures pour y aller.', 'Hacen falta dos horas para llegar.'],
        ["Tu n'as pas besoin de venir.", 'No hace falta que vengas.'],
        ['Nous devons payer avant vendredi.', 'Tenemos que pagar antes del viernes.'],
        ["Ce n'est pas la peine d'apporter du vin.", 'No hace falta traer vino.'],
      ],
      truco: "¡Ojo! Il ne faut pas no es \"no hace falta\", es \"no se debe\". Para \"no hace falta\" usa pas besoin de o ce n'est pas la peine.",
      errores: [
        { mal: 'Il ne faut pas venir. (= no hace falta)', bien: "Tu n'as pas besoin de venir.", porque: 'Il ne faut pas es una prohibición.' },
        { mal: "J'ai besoin un taxi.", bien: "J'ai besoin d'un taxi.", porque: 'La preposición es obligatoria.' },
        { mal: 'Je faut partir.', bien: 'Il faut partir.', porque: 'Il faut solo existe con il.' },
      ],
      dialogo: { titulo: 'Preparando el viaje', lineas: [
        ['Il faut un visa pour le Canada ?', '¿Hace falta visa para Canadá?'],
        ['Non, mais tu dois faire une AVE en ligne.', 'No, pero tienes que hacer una autorización electrónica en línea.'],
        ["J'ai besoin de quels documents ?", '¿Qué documentos necesito?'],
        ["Juste ton passeport. Pas besoin d'imprimer quoi que ce soit.", 'Solo tu pasaporte. No hace falta imprimir nada.'],
      ] },
      ejercicios: ['___ manger pour vivre. (hay que)', 'Je ___ partir. (tengo que)', "J'ai besoin ___ dormir.", 'Ils ___ étudier. (tienen que)', 'Il ___ pas fumer ici. (prohibido)', 'Tu as besoin ___ argent ?', 'Nous ___ attendre. (tenemos que)', 'Il ___ trois œufs pour ce gâteau.', "Ce n'est pas la ___ de crier.", 'Vous ___ signer ici. (tiene que)'],
      respuestas: 'Il faut · dois · de · doivent · ne faut · d\' · devons · faut · peine · devez',
    },
    {
      tema: 4, titulo: 'Masculino y femenino', color: '#2f8fd0',
      idea: 'En francés todo sustantivo es masculino o femenino, y no siempre coincide con el español. La terminación da la pista.',
      dibujo: { tipo: 'tabla', cabeza: ['Suelen ser masculinas', 'Suelen ser femeninas'],
        filas: [['-age', '-tion'], ['-ment', '-té'], ['-eau', '-ette'], ['-isme', '-ure']] },
      truco: 'Aprende cada palabra con su artículo: no "voiture", sino la voiture.',
      errores: [
        { mal: 'La lait', bien: 'Le lait', porque: 'Lait es masculino.' },
        { mal: 'Le voiture', bien: 'La voiture', porque: 'Voiture es femenino.' },
        { mal: 'Une problème', bien: 'Un problème', porque: 'Problème es masculino, aunque termine en -e.' },
      ],
      dialogo: { titulo: 'En el supermercado', lineas: [
        ['Tu as pris le lait ?', '¿Cogiste la leche?'],
        ['Oui, et la baguette aussi.', 'Sí, y la baguette también.'],
        ['Et le fromage pour ce soir ?', '¿Y el queso para esta noche?'],
        ['Zut ! La liste est restée dans la voiture.', '¡Rayos! La lista se quedó en el carro.'],
      ] },
    },
  ],

  extra: {
    id: 'regalo', pestana: 'El regalo', color: '#3a9a5b', titulo: 'Conjugación a la vista', etiqueta: 'Gratis',
    lead: 'Viene de regalo con el ebook: otro ebook aparte para consultar cómo se conjuga un verbo cuando dudes.',
    puntos: [['90', 'verbos conjugados, los que más vas a usar'], ['6', 'tiempos verbales para cada verbo']],
    boton: 'Ver el precio',
    tarjeta: { pregunta: '¿Cómo se conjuga…?', frente: ['ê', 'tre'], atras: 'être, en presente', respuesta: ['je suis', 'tu es', 'il est', 'nous sommes', 'vous êtes', 'ils sont'] },
  },

  planes: [
    { id: 'curso', titulo: 'Ebook · curso completo + regalo', precio: '$10.000', boton: 'Comprar el ebook', destacado: 'Regalo incluido',
      incluye: ['1 PDF de 155 páginas', '6 módulos, de A0 a C1', 'Ejemplos de la vida real', 'Ejercicios con respuestas en cada tema', 'Diálogos de la vida real', 'De regalo: Conjugación a la vista, 90 verbos en 6 tiempos'] },
  ],
}

export default frances
