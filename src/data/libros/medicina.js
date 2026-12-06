// PROVISIONAL: Mauricio pidió suponer que este libro existe (6 dic 2026).
// Todo el contenido es una propuesta para mostrarlo en la página; cámbialo por el del libro real.
// La clasificación de la presión arterial sigue la guía AHA/ACC de 2017.

const medicina = {
  id: 'medicina',
  nombre: 'Medicina',
  t1: 'Medicina',
  t2: 'a la vista',
  color: '#1f9e9a',
  hero: '#178480',
  hondo: '#0d5552',
  autor: 'Aprende a la vista',
  saludo: ['120/80', '¡normal!'],
  pitch: 'Las bases de la medicina explicadas con dibujos: anatomía, fisiología y clínica para estudiantes de primeros semestres y del área de la salud.',
  precio: '$10.000',
  paginas: 140,
  alcance: 'para los primeros semestres',
  provisional: true,
  tres: [
    ['El cuerpo, dibujado', 'Cada órgano y cada proceso en una imagen limpia, sin láminas que asusten.'],
    ['De la teoría a la consulta', 'Cada tema cierra con un caso: lo que dice el paciente y lo que responde el médico.'],
    ['Para repasar rápido', 'Ideal antes de un parcial: la idea, el dibujo, los errores típicos y 10 preguntas.'],
  ],
  ojo: 'Es un ebook de estudio en PDF. No reemplaza la consulta médica ni la formación clínica supervisada.',
  ruta: { titulo: 'Seis módulos, de la célula a la consulta.', etiqueta: 'Tu ruta por el cuerpo humano', pie: 'Si esta línea ya te parece fácil, estás listo para las rotaciones.' },

  correcciones: [
    { es: '«El número de arriba en 120/80»', mal: 'Diastólica', bien: 'Sistólica', porque: 'Arriba, cuando el corazón se contrae.' },
    { es: '«Las venas pulmonares llevan…»', mal: 'sangre sin oxígeno', bien: 'sangre oxigenada', porque: 'Vienen del pulmón y van al corazón.' },
    { es: '«El hueso más largo del cuerpo»', mal: 'La tibia', bien: 'El fémur', porque: 'Va de la cadera a la rodilla.' },
    { es: '«¿Antibiótico para la gripe?»', mal: 'Sí, ayuda', bien: 'No sirve', porque: 'La gripe es un virus; los antibióticos atacan bacterias.' },
  ],

  modulos: [
    { nombre: 'El cuerpo en orden', nivel: 'Bases', color: '#2f8fd0', desde: 1,
      ruta: 'ubicarte en el cuerpo, usar los términos correctos y entender cómo se mantiene en equilibrio.',
      temas: ['Niveles de organización', 'La célula', 'Los tejidos', 'Planos y posiciones anatómicas', 'Regiones del cuerpo', 'Homeostasis', 'Terminología médica'] },
    { nombre: 'Huesos y músculos', nivel: 'Bases', color: '#3a9a5b', desde: 8,
      ruta: 'nombrar huesos, articulaciones y músculos, y explicar cómo nos movemos.',
      temas: ['El esqueleto', 'Tipos de huesos', 'Articulaciones', 'Músculos y contracción', 'La columna vertebral', 'Miembro superior', 'Miembro inferior'] },
    { nombre: 'Corazón y circulación', nivel: 'Sistemas', color: '#1f9e9a', desde: 15,
      ruta: 'seguir el camino de la sangre y leer una presión arterial o un pulso.',
      temas: ['Anatomía del corazón', 'El ciclo cardíaco', 'Circulación mayor y menor', 'Arterias, venas y capilares', 'La presión arterial', 'El electrocardiograma básico', 'La sangre'] },
    { nombre: 'Respirar y digerir', nivel: 'Sistemas', color: '#7b5cc4', desde: 22,
      ruta: 'explicar cómo entra el oxígeno y cómo se aprovecha lo que comemos.',
      temas: ['Vías respiratorias', 'Mecánica de la respiración', 'Intercambio de gases', 'El tubo digestivo', 'Hígado y páncreas', 'Absorción de nutrientes'] },
    { nombre: 'Control del cuerpo', nivel: 'Sistemas', color: '#4a55b8', desde: 28,
      ruta: 'entender cómo los nervios, las hormonas y el riñón mantienen todo bajo control.',
      temas: ['Neurona y sinapsis', 'Sistema nervioso central', 'Nervios periféricos', 'Sistema nervioso autónomo', 'Los sentidos', 'Las hormonas', 'Riñón y orina', 'Equilibrio de líquidos'] },
    { nombre: 'Defensa y clínica', nivel: 'Clínica', color: '#ff5a4e', desde: 36,
      temas: ['Sistema inmune', 'La inflamación', 'Microorganismos', 'Signos vitales', 'La historia clínica', 'Farmacología básica', 'Leer un cuadro hemático', 'Primeros auxilios y RCP'] },
  ],

  muestras: [
    {
      tema: 19, titulo: 'La presión arterial', color: '#1f9e9a',
      idea: 'Es la fuerza con la que la sangre empuja las paredes de las arterias. Se dan dos números: sistólica / diastólica, en mmHg.',
      dibujo: { tipo: 'semaforo', niveles: [
        ['#3a9a5b', 'Normal', 'menos de 120 y menos de 80'],
        ['#ffbf2e', 'Elevada', '120 a 129 y menos de 80'],
        ['#ff8a3d', 'Hipertensión grado 1', '130 a 139 u 80 a 89'],
        ['#ff5a4e', 'Hipertensión grado 2', '140 o más, o 90 o más'],
      ] },
      ejemplos: [
        ['115/75 mmHg', 'normal'],
        ['125/78 mmHg', 'elevada'],
        ['135/85 mmHg', 'hipertensión grado 1'],
        ['150/95 mmHg', 'hipertensión grado 2'],
        ['Sistólica', 'cuando el corazón se contrae'],
        ['Diastólica', 'cuando el corazón se relaja y se llena'],
        ['mmHg', 'milímetros de mercurio'],
        ['Presión de pulso de 120/80', '120 − 80 = 40 mmHg'],
      ],
      truco: 'Sístole suena a "subir": es el número de arriba, cuando el corazón aprieta. Diástole, a "descanso": el de abajo, cuando se relaja.',
      errores: [
        { mal: 'La diastólica es cuando el corazón se detiene.', bien: 'Es cuando se relaja y se llena.', porque: 'El corazón nunca se detiene entre latidos.' },
        { mal: 'Una toma alta ya es hipertensión.', bien: 'Hacen falta varias tomas en días distintos.', porque: 'La presión cambia con el estrés, el café o el ejercicio.' },
        { mal: 'Medirla recién llegado y con el brazo colgando.', bien: 'Sentado, tras 5 minutos de reposo, brazo a la altura del corazón.', porque: 'La postura y el esfuerzo cambian el resultado.' },
      ],
      dialogo: { titulo: 'En la consulta', lineas: [
        ['Me salió 138/86 en la farmacia. ¿Tengo hipertensión?', ''],
        ['Con una sola toma no podemos decirlo. Vamos a medirla varias veces.', ''],
        ['¿Y cómo me la tomo en la casa?', ''],
        ['Sentado, tras cinco minutos de reposo y con el brazo apoyado a la altura del corazón.', ''],
      ] },
      ejercicios: ['118/76 es…', '128/79 es…', '134/82 es…', '145/88 es…', '122/84 es…', 'Presión de pulso de 130/85.', 'El número de arriba se llama…', 'La unidad de medida es…', 'Minutos de reposo antes de medir.', '160/100 es…'],
      respuestas: 'normal · elevada · grado 1 · grado 2 · grado 1 · 45 mmHg · sistólica · mmHg · 5 · grado 2',
    },
  ],

  planes: [
    { id: 'curso', titulo: 'Medicina a la vista', precio: '$10.000', boton: 'Comprar el ebook', destacado: 'Ebook completo',
      incluye: ['1 PDF de 140 páginas', '6 módulos, de la célula a la consulta', 'Preguntas con respuestas en cada tema', 'Un caso clínico en cada tema'] },
  ],
}

export default medicina
