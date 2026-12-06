// PROVISIONAL: Mauricio pidió suponer que este libro existe (6 dic 2026).
// Todo el contenido es una propuesta para mostrarlo en la página; cámbialo por el del libro real.

const quimica = {
  id: 'quimica',
  nombre: 'Química',
  t1: 'Química',
  t2: 'a la vista',
  color: '#3a9a5b',
  hero: '#2f8a4e',
  hondo: '#1d5c33',
  autor: 'Aprende a la vista',
  saludo: ['H₂O', '¡agua!'],
  pitch: 'La química del colegio explicada con dibujos: del átomo a las reacciones, con la tabla periódica a la vista y ejercicios resueltos de estequiometría.',
  precio: '$10.000',
  paginas: 140,
  alcance: 'del colegio al preuniversitario',
  provisional: true,
  tres: [
    ['Lo invisible, dibujado', 'Átomos, enlaces y moléculas en imágenes que se entienden de un vistazo.'],
    ['Química de la cocina', 'Ejemplos con sal, vinagre, bicarbonato, gaseosa y el gas de la estufa.'],
    ['Paso a paso', 'Balanceo, moles y concentraciones con un método que siempre funciona.'],
  ],
  ojo: 'Es un libro en PDF. No trae videos, laboratorios ni clases con profesor.',
  ruta: { titulo: 'Seis módulos, del átomo a las reacciones que pasan en tu cocina.', etiqueta: 'Tu ruta por la química', pie: 'Si esta línea ya te parece fácil, estás listo para la universidad.' },

  correcciones: [
    { es: '«Una solución con pH 7»', mal: 'Es ácida', bien: 'Es neutra', porque: 'Ácido por debajo de 7, básico por encima.' },
    { es: '«La masa molar del O₂»', mal: '16 g/mol', bien: '32 g/mol', porque: 'La molécula tiene dos átomos de oxígeno.' },
    { es: '«La sal en el agua…»', mal: 'se derrite', bien: 'se disuelve', porque: 'Derretir es fundir con calor; disolver es mezclarse.' },
    { es: '«El agua oxigenada»', mal: 'H₂O', bien: 'H₂O₂', porque: 'Tiene un oxígeno más que el agua.' },
  ],

  modulos: [
    { nombre: 'La materia', nivel: 'Básico', color: '#2f8fd0', desde: 1,
      ruta: 'distinguir mezclas de sustancias y entender de qué está hecho un átomo.',
      temas: ['Estados de la materia', 'Mezclas y sustancias puras', 'Separación de mezclas', 'Propiedades físicas y químicas', 'El átomo', 'Número atómico y número de masa', 'Isótopos', 'Configuración electrónica'] },
    { nombre: 'La tabla periódica', nivel: 'Básico', color: '#3a9a5b', desde: 9,
      ruta: 'leer la tabla periódica y predecir cómo se comporta un elemento.',
      temas: ['Cómo se lee la tabla', 'Grupos y periodos', 'Metales, no metales y metaloides', 'Tamaño atómico', 'Electronegatividad', 'Iones'] },
    { nombre: 'Los enlaces', nivel: 'Medio', color: '#1f9e9a', desde: 15,
      ruta: 'saber por qué se unen los átomos y qué forma tienen las moléculas.',
      temas: ['La regla del octeto', 'Enlace iónico', 'Enlace covalente', 'Estructuras de Lewis', 'Geometría molecular', 'Polaridad', 'Fuerzas intermoleculares', 'Enlace metálico'] },
    { nombre: 'Nombrar compuestos', nivel: 'Medio', color: '#7b5cc4', desde: 23,
      ruta: 'nombrar y escribir óxidos, ácidos, bases y sales sin memorizar listas.',
      temas: ['Números de oxidación', 'Óxidos', 'Hidróxidos', 'Ácidos', 'Sales', 'Nomenclatura IUPAC'] },
    { nombre: 'Las reacciones', nivel: 'Avanzado', color: '#4a55b8', desde: 29,
      ruta: 'balancear ecuaciones y calcular cuánto se gasta y cuánto se produce.',
      temas: ['Ecuaciones químicas', 'Balanceo por tanteo', 'Tipos de reacciones', 'El mol', 'Masa molar', 'Estequiometría', 'Reactivo límite', 'Rendimiento', 'Óxido-reducción'] },
    { nombre: 'Soluciones y más', nivel: 'Avanzado', color: '#ff5a4e', desde: 38,
      temas: ['Soluciones y solubilidad', 'Concentración: porcentaje y molaridad', 'Diluciones', 'Ácidos y bases', 'El pH', 'Neutralización', 'Gases ideales', 'Velocidad de reacción', 'Equilibrio químico', 'El carbono y la química orgánica', 'Grupos funcionales'] },
  ],

  muestras: [
    {
      tema: 32, titulo: 'El mol', color: '#4a55b8',
      idea: 'Un mol es una "docena gigante": siempre son 6,022 × 10²³ partículas, sean átomos, moléculas o iones.',
      dibujo: { tipo: 'flujo', pasos: ['gramos', 'moles', 'partículas'], flechas: ['÷ masa molar', '× 6,022 × 10²³'] },
      ejemplos: [
        ['1 mol de carbono (C)', '12 g'],
        ['1 mol de agua (H₂O): 2 · 1 + 16', '18 g'],
        ['36 g de agua', '2 mol'],
        ['1 mol de lo que sea', '6,022 × 10²³ partículas'],
        ['0,5 mol de oxígeno (O₂)', '16 g'],
        ['1 mol de sal (NaCl): 23 + 35,5', '58,5 g'],
        ['44 g de dióxido de carbono (CO₂)', '1 mol'],
        ['2 mol de helio (He)', '8 g'],
      ],
      truco: 'Mol es a partículas lo que docena es a huevos: un nombre para una cantidad fija. Una docena de huevos pesa más que una de uvas; un mol de sal pesa más que uno de helio.',
      errores: [
        { mal: 'Un mol pesa siempre lo mismo.', bien: 'Cada sustancia tiene su masa molar.', porque: 'Lo fijo es el número de partículas, no la masa.' },
        { mal: '1 mol de O₂ = 16 g', bien: '1 mol de O₂ = 32 g', porque: 'La molécula tiene dos átomos.' },
        { mal: 'moles = masa × masa molar', bien: 'moles = masa ÷ masa molar', porque: 'De gramos a moles se divide.' },
      ],
      dialogo: { titulo: 'En el laboratorio', lineas: [
        ['Necesito 2 moles de sal. ¿Cuánto peso?', ''],
        ['2 × 58,5: son 117 gramos.', ''],
        ['¿Y cuántas partículas hay ahí?', ''],
        ['Unos 1,2 × 10²⁴ pares de iones. Muchísimos.', ''],
      ] },
      ejercicios: ['Masa molar del H₂O.', 'Moles en 36 g de H₂O.', 'Masa de 3 mol de C.', 'Masa molar del CO₂.', 'Moles en 88 g de CO₂.', 'Partículas en 1 mol.', 'Masa de 0,5 mol de NaCl.', 'Masa molar del O₂.', 'Moles en 8 g de O₂.', 'Masa de 2 mol de He.'],
      respuestas: '18 g/mol · 2 mol · 36 g · 44 g/mol · 2 mol · 6,022 × 10²³ · 29,25 g · 32 g/mol · 0,25 mol · 8 g',
    },
  ],

  planes: [
    { id: 'curso', titulo: 'Química a la vista', precio: '$10.000', boton: 'Comprar el libro', destacado: 'Libro completo',
      incluye: ['1 PDF de 140 páginas', '6 módulos, del átomo a las reacciones', 'Ejercicios con respuestas en cada tema', 'La tabla periódica dibujada'] },
  ],
}

export default quimica
