// PROVISIONAL: Mauricio pidió suponer que este libro existe (6 dic 2026).
// Todo el contenido es una propuesta para mostrarlo en la página; cámbialo por el del libro real.

const fisica = {
  id: 'fisica',
  nombre: 'Física',
  t1: 'Física',
  t2: 'a la vista',
  color: '#4a55b8',
  hero: '#4a55b8',
  hondo: '#2e3680',
  autor: 'Aprende a la vista',
  saludo: ['F = m · a', '¡Empuja!'],
  pitch: 'La física del colegio y del preuniversitario explicada con dibujos: cada ley en una imagen, ejemplos con números reales y problemas resueltos paso a paso.',
  precio: '$10.000',
  paginas: 140,
  alcance: 'del colegio al preuniversitario',
  provisional: true,
  tres: [
    ['Primero la idea', 'Antes de la fórmula entiendes qué pasa: por qué cae, por qué frena, por qué flota.'],
    ['Números de verdad', 'Problemas con carros, ascensores, piscinas y celulares, no con bloques abstractos.'],
    ['Para el examen', 'Cada tema cierra con ejercicios y sus respuestas, al estilo de las pruebas de ingreso.'],
  ],
  ojo: 'Es un ebook en PDF. No trae videos ni clases con profesor.',
  ruta: { titulo: 'Seis módulos, de medir el mundo a entender la electricidad.', etiqueta: 'Tu ruta por la física', pie: 'Si esta línea ya te parece fácil, estás listo para la universidad.' },

  correcciones: [
    { es: '«El peso de una persona de 70 kg»', mal: 'Pesa 70 kg', bien: 'Pesa 686 N', porque: 'El peso es una fuerza: masa × gravedad.' },
    { es: '«La segunda ley de Newton»', mal: 'F = m · v', bien: 'F = m · a', porque: 'La fuerza cambia la velocidad, no la mantiene.' },
    { es: '«¿Qué cae primero en el vacío?»', mal: 'El martillo', bien: 'Caen juntos', porque: 'Sin aire, todo cae con la misma aceleración.' },
    { es: '«Una nave sin motor en el espacio»', mal: 'Se detiene', bien: 'Sigue igual', porque: 'Sin fuerza neta, el movimiento no cambia.' },
  ],

  modulos: [
    { nombre: 'Medir el mundo', nivel: 'Básico', color: '#2f8fd0', desde: 1,
      ruta: 'usar unidades, convertirlas sin perderte y trabajar con vectores y gráficas.',
      temas: ['Magnitudes y unidades', 'Notación científica', 'Conversión de unidades', 'Cifras significativas', 'Análisis dimensional', 'Vectores', 'Suma de vectores', 'Gráficas y pendientes'] },
    { nombre: 'El movimiento', nivel: 'Básico', color: '#3a9a5b', desde: 9,
      ruta: 'describir cualquier movimiento: rectas, caídas, lanzamientos y giros.',
      temas: ['Movimiento rectilíneo uniforme', 'Movimiento uniformemente acelerado', 'Caída libre', 'Tiro parabólico', 'Movimiento circular', 'Velocidad relativa'] },
    { nombre: 'Las fuerzas', nivel: 'Medio', color: '#1f9e9a', desde: 15,
      ruta: 'explicar por qué algo se mueve o se queda quieto, con las tres leyes de Newton.',
      temas: ['Primera ley: la inercia', 'Segunda ley de Newton', 'Tercera ley: acción y reacción', 'Peso y fuerza normal', 'Rozamiento', 'Plano inclinado', 'Tensión y poleas', 'Fuerza centrípeta', 'Gravitación universal'] },
    { nombre: 'Energía y momento', nivel: 'Medio', color: '#7b5cc4', desde: 24,
      ruta: 'resolver problemas con energía en vez de fuerzas, y entender choques y palancas.',
      temas: ['Trabajo', 'Energía cinética', 'Energía potencial', 'Conservación de la energía', 'Potencia', 'Cantidad de movimiento', 'Choques', 'Torque y equilibrio'] },
    { nombre: 'Fluidos, calor y ondas', nivel: 'Avanzado', color: '#4a55b8', desde: 32,
      ruta: 'saber por qué flota un barco, cómo viaja el calor y qué tienen en común el sonido y la luz.',
      temas: ['Densidad y presión', 'Principio de Pascal', 'Principio de Arquímedes', 'Temperatura y calor', 'Calor específico', 'Cambios de fase', 'Leyes de la termodinámica', 'Ondas', 'El sonido', 'Luz y reflexión', 'Refracción y lentes'] },
    { nombre: 'Electricidad y magnetismo', nivel: 'Avanzado', color: '#ff5a4e', desde: 43,
      temas: ['Carga y ley de Coulomb', 'Campo eléctrico', 'Potencial y voltaje', 'Corriente y ley de Ohm', 'Circuitos en serie y en paralelo', 'Potencia eléctrica', 'Magnetismo', 'Inducción electromagnética', 'Bonus: el fotón'] },
  ],

  muestras: [
    {
      tema: 16, titulo: 'Segunda ley de Newton', color: '#1f9e9a',
      idea: 'La fuerza neta cambia la velocidad: más fuerza, más aceleración; más masa, menos aceleración.',
      dibujo: { tipo: 'formula', formula: 'F = m · a',
        partes: [['F', 'fuerza neta, en newtons (N)'], ['m', 'masa, en kilogramos (kg)'], ['a', 'aceleración, en m/s²']] },
      ejemplos: [
        ['Empujas un carrito de 10 kg con 20 N.', 'a = 2 m/s²'],
        ['El mismo empujón a un carrito de 20 kg.', 'a = 1 m/s²'],
        ['Un carro de 1.000 kg acelera a 3 m/s².', 'F = 3.000 N'],
        ['Pateas un balón de 0,4 kg con 8 N.', 'a = 20 m/s²'],
        ['Dos personas tiran con 10 N hacia lados opuestos.', 'F neta = 0, a = 0'],
        ['Una persona de 70 kg en la Tierra.', 'Peso = 686 N'],
        ['Un ascensor de 500 kg sube acelerando a 1 m/s².', 'F neta = 500 N'],
        ['Un bus de 8.000 kg frena a 2 m/s².', 'F = 16.000 N'],
      ],
      truco: 'Piensa en el carrito del mercado: lleno cuesta más moverlo (más masa) y, si empujas más fuerte, arranca más rápido (más fuerza).',
      errores: [
        { mal: 'F = m · v', bien: 'F = m · a', porque: 'La fuerza cambia la velocidad, no la mantiene.' },
        { mal: 'Si se mueve, algo lo empuja.', bien: 'A velocidad constante, la fuerza neta es 0.', porque: 'La fuerza solo hace falta para cambiar el movimiento.' },
        { mal: 'Peso = masa', bien: 'Peso = masa × g', porque: 'El peso es una fuerza y se mide en newtons.' },
      ],
      dialogo: { titulo: 'El carro varado', lineas: [
        ['¿Por qué no arranca si lo empujamos los dos?', ''],
        ['Porque el barro frena casi con la misma fuerza que hacemos.', ''],
        ['¿Y si llamamos a Juan?', ''],
        ['Más fuerza neta, más aceleración: entre tres sí sale.', ''],
      ] },
      ejercicios: ['m = 5 kg, F = 10 N. ¿a?', 'm = 2 kg, a = 3 m/s². ¿F?', 'F = 50 N, a = 10 m/s². ¿m?', 'Doble fuerza, misma masa: la aceleración se…', 'Doble masa, misma fuerza: la aceleración se…', 'Peso de 10 kg (g = 9,8 m/s²).', '30 N a la derecha y 10 N a la izquierda sobre 4 kg. ¿a?', 'A velocidad constante, la fuerza neta es…', 'Un carro de 800 kg frena a 5 m/s². ¿F?', '1 N = 1 kg · ___'],
      respuestas: '2 m/s² · 6 N · 5 kg · duplica · reduce a la mitad · 98 N · 5 m/s² · 0 N · 4.000 N · m/s²',
    },
  ],

  planes: [
    { id: 'curso', titulo: 'Física a la vista', precio: '$10.000', boton: 'Comprar el ebook', destacado: 'Ebook completo',
      incluye: ['1 PDF de 140 páginas', '6 módulos, del colegio al preuniversitario', 'Ejercicios con respuestas en cada tema', 'Cada ley explicada con un dibujo'] },
  ],
}

export default fisica
