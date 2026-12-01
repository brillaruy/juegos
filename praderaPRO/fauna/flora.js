/* =====================================================================
   LA PRADERA · Flora
   ---------------------------------------------------------------------
   Plantas que se muestran en la página «Flora». Se pueden corregir,
   agregar o quitar plantas libremente.

   Campos:
     id          → nombre corto, sin espacios ni tildes. La foto se busca en
                   fotos/flora/ID.jpg (por ejemplo fotos/flora/marcela.jpg).
     nombre      → nombre que se muestra.
     cientifico  → nombre científico (si se deja "", no se muestra).
     tipo        → etiqueta corta (por ejemplo «Gramínea nativa»).
     texto       → descripción.
     sabias      → dato curioso (opcional).
     investigar  → consigna para investigar (opcional).
     credito     → autor o fuente de la foto (opcional).
   Cuidado con las comillas: si un texto lleva comillas, usá « ».
   ===================================================================== */

window.FLORA = [
  {
    id: "horqueta",
    nombre: "Pasto horqueta",
    cientifico: "Paspalum notatum",
    tipo: "Gramínea nativa",
    texto: "Es una gramínea nativa que forma una cubierta de hojas bajas y resistentes. Se extiende mediante tallos subterráneos y ayuda a mantener el suelo cubierto, incluso cuando es aprovechada por animales que pastan.",
    sabias: "Su nombre viene de la forma de sus espigas: se abren en dos, como una horqueta.",
    investigar: "¿Por qué es importante que el suelo esté cubierto de plantas?"
  },
  {
    id: "espartillo",
    nombre: "Espartillo",
    cientifico: "",
    tipo: "Gramínea nativa",
    texto: "Es un pasto perenne que produce tallos delgados y semillas con prolongaciones semejantes a pequeñas agujas. Forma parte de la diversidad de gramíneas que crecen naturalmente en nuestros campos.",
    sabias: "Crece formando matas, que sirven de refugio a insectos y pequeños animales.",
    investigar: "¿Qué significa que una planta sea perenne?"
  },
  {
    id: "marcela",
    nombre: "Marcela",
    cientifico: "Achyrocline satureioides",
    tipo: "Planta aromática",
    texto: "Tiene hojas estrechas y pequeñas flores amarillentas agrupadas en las puntas de sus tallos. Es una planta aromática, muy conocida en Uruguay por su uso tradicional en infusiones.",
    sabias: "En Uruguay existe la tradición de juntar marcela en Semana de Turismo.",
    investigar: "Preguntá en tu casa: ¿alguien toma té de marcela? ¿Para qué se usa?"
  },
  {
    id: "carqueja",
    nombre: "Carqueja",
    cientifico: "Baccharis trimera",
    tipo: "Arbusto pequeño",
    texto: "Tiene tallos verdes con tres prolongaciones parecidas a alas. Aunque sus hojas son muy pequeñas, los tallos verdes pueden realizar la fotosíntesis. Es característica de distintos pastizales y matorrales.",
    sabias: "También se usa en infusiones, que tienen un sabor muy amargo.",
    investigar: "¿Qué es la fotosíntesis? ¿Por qué las plantas la necesitan?"
  },
  {
    id: "trebol",
    nombre: "Trébol de campo",
    cientifico: "Trifolium polymorphum",
    tipo: "Leguminosa nativa",
    texto: "Tiene hojas divididas en tres pequeños folíolos. Como otras leguminosas, puede establecer una asociación con bacterias del suelo que le permiten aprovechar el nitrógeno del aire.",
    sabias: "Sus flores rosadas reciben la visita de abejas y otros insectos.",
    investigar: "¿Qué otras plantas leguminosas conocés? Pista: algunas las comemos."
  },
  {
    id: "macachin",
    nombre: "Macachín",
    cientifico: "Oxalis",
    tipo: "Hierba con flores",
    texto: "Sus flores rosadas destacan entre los pastos y sus hojas tienen tres partes con forma de corazón. Posee estructuras subterráneas que le permiten sobrevivir y volver a brotar.",
    sabias: "Sus flores se cierran de noche y cuando el día está nublado.",
    investigar: "Si encontrás macachines cerca de tu casa, observalos de mañana y de tarde. ¿Qué cambia?"
  },
  {
    id: "verbena",
    nombre: "Verbena roja",
    cientifico: "Glandularia peruviana",
    tipo: "Hierba con flores",
    texto: "Sus pequeñas flores rojas aparecen agrupadas y aportan color al campo natural. Al florecer, puede recibir visitas de insectos y otros animales que transportan polen entre las flores.",
    sabias: "Crece al ras del suelo, extendiéndose como una alfombra entre los pastos.",
    investigar: "¿Qué es la polinización? ¿Qué animales la realizan?"
  },
  {
    id: "caraguata",
    nombre: "Caraguatá",
    cientifico: "Eryngium horridum",
    tipo: "Planta espinosa",
    texto: "Sus hojas son largas, rígidas y tienen bordes espinosos. Forma una roseta cerca del suelo y, al florecer, desarrolla tallos que sobresalen de las hojas.",
    sabias: "Como el ganado no lo come por sus espinas, puede crecer mucho en los campos donde hay pastoreo.",
    investigar: "¿Por qué algunas plantas tienen espinas? ¿Cómo las ayuda?"
  }
];
