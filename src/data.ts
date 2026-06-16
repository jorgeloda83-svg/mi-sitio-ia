import { IFESection, FormattingRule, InterlineadoRule } from './types';

export const IFE_SECTIONS_DATA: IFESection[] = [
  {
    id: 'portada',
    title: 'PORTADA',
    category: 'Partes preliminares',
    requiredStatus: 'obligatorio',
    suggestedLength: 'La extensión que se requiera',
    verbalTense: 'No aplica',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado',
    shortDescription: 'Primera página formal del informe final con datos oficiales.',
    longDescription: 'Es el apartado inicial del informe que presenta los datos de identificación generales del alumno, carrera y proyecto.',
    keyInstructions: [
      'Verificar que el formato de portada esté debidamente actualizado y sea el correspondiente a tu carrera.',
      'La redacción en este apartado debe ser enteramente en mayúsculas sostenidas.',
      'Los nombres deben registrarse siguiendo estrictamente el orden: Nombre, Apellido Paterno y Apellido Materno.',
      'Descargar la plantilla oficial del sitio de la UTL siguiendo la ruta: "Soy estudiante" / "Servicios integrales para el alumnado" / "estadías" / "descarga de formatos" / "portada del informe final".',
      'Consultar la portada de ejemplo para tu carrera técnica o de licenciatura/ingeniería en el apartado oficial en línea.'
    ]
  },
  {
    id: 'resumen',
    title: 'RESUMEN',
    category: 'Partes preliminares',
    requiredStatus: 'obligatorio',
    suggestedLength: 'Menor a 150 palabras',
    verbalTense: 'Pasado',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado',
    shortDescription: 'Síntesis breve pero completa que describe todo tu proyecto en un solo vistazo.',
    longDescription: 'Es un resumen clave de todo el trabajo de estadía, estructurado adecuadamente para informar rápidamente sobre el propósito, desarrollo y logros del proyecto.',
    keyInstructions: [
      'Debe incluir de manera indispensable el nombre de la empresa donde realizas la estadía.',
      'Debe indicar el tema central sobre el cual gira tu proyecto.',
      'Definir de manera resumida el objetivo general planteado.',
      'Exponer brevemente los métodos aplicados y los resultados que lograste obtener.',
      'La redacción debe realizarse con un interlineado sencillo de 1.0 puntos.'
    ]
  },
  {
    id: 'agradecimientos',
    title: 'AGRADECIMIENTOS',
    category: 'Partes preliminares',
    requiredStatus: 'opcional',
    suggestedLength: 'La extensión que se requiera',
    verbalTense: 'No aplica',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado',
    shortDescription: 'Espacio para reconocer el apoyo recibido de personas e instituciones.',
    longDescription: 'Apartado de carácter opcional en el que el alumno puede dar crédito intelectual o logístico a personas y entidades que facilitaron el proyecto.',
    keyInstructions: [
      'Debe incluir únicamente a las entidades y personas que te proveyeron de algún apoyo o facilidad para llevar a cabo el proyecto.',
      'La redacción debe mantener un tono formal.',
      'Se deben considerar solo aquellas colaboraciones directamente vinculadas o relacionadas con la realización de la estadía.'
    ]
  },
  {
    id: 'indice',
    title: 'ÍNDICE',
    category: 'Partes preliminares',
    requiredStatus: 'obligatorio',
    suggestedLength: 'La extensión que se requiera',
    verbalTense: 'No aplica',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado',
    shortDescription: 'Lista ordenada de capítulos, apartados y subapartados.',
    longDescription: 'Esquema jerárquico que estructura formalmente las secciones y paginación del documento, facilitando la navegación rápida del lector.',
    keyInstructions: [
      'Deben aparecer detalladas todas las subdivisiones del informe, incluyendo temas hasta un tercer orden de jerarquía.',
      'Excepción de numeración obligatoria: No se deben desglosar individualmente los títulos específicos de tus objetivos metodológicos (numerados típicamente como 4.2.1, 4.2.2, 4.2.3, 4.2.4, etc.). En su lugar, solo figura la sección de objetivos metodológicos madre.',
      'Solo debe presentarse un índice textual de los apartados de contenido.',
      'No se deben armar índices adicionales separados para figuras, tablas, imágenes, gráficas u otros recursos gráficos.',
      'El índice debe terminar indicando el título de ANEXOS y su número de página correspondiente, sin enumerar los anexos uno por uno.'
    ]
  },
  {
    id: 'introduccion',
    title: 'INTRODUCCIÓN',
    category: 'Cuerpo del trabajo',
    requiredStatus: 'obligatorio',
    suggestedLength: 'Una cuartilla',
    verbalTense: 'Presente',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado',
    shortDescription: 'Presentación inicial del proyecto: objetivos, metodologías y organización.',
    longDescription: 'Es el primer apartado formal del cuerpo del trabajo que introduce al lector en la temática general y la relevancia del proyecto.',
    keyInstructions: [
      'Se redacta obligatoriamente al finalizar la totalidad del informe para asegurar congruencia de detalles.',
      'Presenta de forma escrita el contenido correspondiente al objetivo general planteado.',
      'Incluye una síntesis personal que vincule los antecedentes básicos, la metodología implementada y los resultados clave logrados.',
      'Fijar al final de la sección un párrafo expreso que indique detalladamente la organización del informe, señalando qué contenido global se incluye y espera en cada capítulo.',
      'La numeración física de las páginas en números arábigos (comenzando por el 1) inicia exactamente en la hoja de la INTRODUCCIÓN.'
    ]
  },
  {
    id: 'antecedentes',
    title: '1. ANTECEDENTES',
    category: 'Cuerpo del trabajo',
    requiredStatus: 'obligatorio',
    suggestedLength: 'Mínimo una cuartilla',
    verbalTense: 'Tiempo pasado o presente',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado',
    shortDescription: 'Contexto previo de la organización y el área de intervención.',
    longDescription: 'Establece de manera clara la línea de partida, situación original o aspectos previos que definen el escenario de trabajo o la base técnica del proyecto.',
    keyInstructions: [
      'Revisar los componentes del Marco Referencial recomendados en la Guía para la Elaboración del Informe Final de Estadía.',
      'Asegurar el cumplimiento de la extensión mínima solicitada de una cuartilla.',
      'Redactar de forma objetiva, conectando los parámetros del sector y de la empresa o sistema objeto de mejora.'
    ]
  },
  {
    id: 'problematica',
    title: '2. PROBLEMÁTICA',
    category: 'Cuerpo del trabajo',
    requiredStatus: 'obligatorio',
    suggestedLength: 'La extensión que se requiera',
    verbalTense: 'Tiempo pasado o presente',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado',
    shortDescription: 'Planteamiento de la necesidad, inconveniente o área de mejora.',
    longDescription: 'Es la descripción formal de la desviación, necesidad técnica u oportunidad de desarrollo que dio pie a la formulación del proyecto de estadía.',
    keyInstructions: [
      'Con este nombre se identifica explícitamente el área de oportunidad o necesidad que motiva el abordaje del proyecto.',
      'Un correcto planteamiento de problemática debe sustentarse en 5 elementos estrechamente integrados: objetivos perseguidos, preguntas clave de investigación, justificación, viabilidad y la forma de evaluar los resultados.',
      'Importante: Esta sección no debe incluir subdivisiones ni subtítulos de segundo orden.'
    ]
  },
  {
    id: 'justificacion',
    title: '3. JUSTIFICACIÓN',
    category: 'Cuerpo del trabajo',
    requiredStatus: 'obligatorio',
    suggestedLength: 'La extensión que se requiera',
    verbalTense: 'Tiempo pasado o presente',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado',
    shortDescription: 'Fundamentos de por qué es importante ejecutar la intervención.',
    longDescription: 'En este apartado se argumentan las razones que motivan o justifican la viabilidad y los alcances prácticos de la propuesta técnica.',
    keyInstructions: [
      'Explicar minuciosamente por qué es importante llevar a cabo el proyecto planteado.',
      'Resalta los beneficios reales, cualitativos o cuantitativos que obtendrán de manera directa tanto la empresa u organización como los integrantes de su plantilla laborable.',
      'Especificar quiénes son los beneficiarios directos e indirectos tras el establecimiento de la mejora.',
      'Importante: Esta sección no permite el uso de divisiones o títulos de segundo orden.'
    ]
  },
  {
    id: 'objetivos',
    title: '4. OBJETIVOS',
    category: 'Cuerpo del trabajo',
    requiredStatus: 'obligatorio',
    suggestedLength: 'Un objetivo general, mínimo tres de tipo metodológicos, y media cuartilla para el alcance.',
    verbalTense: 'Objetivos en Infinitivo, Alcance en Presente.',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado (Para título de sección madre)',
    shortDescription: 'Ruta de metas a conseguir: qué, para qué, cómo y hasta dónde.',
    longDescription: 'Es el eje direccional del reporte de estadía que define las metas centrales del estudiante. Comprende tres elementos vinculados e inamovibles.',
    keyInstructions: [
      'Debe agruparse formalmente en una hoja independiente con su propio título de primer orden.',
      'Se subdivide estrictamente en tres apartados técnicos: 4.1 Objetivo General, 4.2 Objetivos Metodológicos y 4.3 Alcance.',
      'Para una correcta formulación y un nivel sintáctico óptimo, se recomienda apoyarse en la Taxonomía de Bloom.',
      '**4.1 Objetivo General**: Se escribe empleando un único verbo en infinitivo (terminación ar, er, ir), indicando de manera clara lo que se pretende alcanzar.',
      '**4.2 Objetivos Metodológicos**: Definen las acciones concretas orientadas a respaldar el logro del objetivo general. Deben formularse mínimo tres y numerarse en escalada (4.2.1., 4.2.2., 4.2.3., etc.). El tiempo verbal obligatorio de redacción es el Modo Infinitivo.',
      '**4.3 Alcance**: Puntualiza de forma concreta en qué límites de operaciones se involucrará el trabajo del alumno, delimitando qué cosas sí se realizarán y qué cosas no se abordarán en el proyecto. Se sugiere no exceder de media cuartilla y escribir en tiempo presente.'
    ],
    subdivisions: ['4.1 OBJETIVO GENERAL', '4.2 OBJETIVOS METODOLÓGICOS', '4.3 ALCANCE']
  },
  {
    id: 'marcoteorico',
    title: '5. MARCO TEÓRICO',
    category: 'Cuerpo del trabajo',
    requiredStatus: 'condicional',
    suggestedLength: 'La extensión que se requiera',
    verbalTense: 'El tiempo verbal que se requiera',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado',
    shortDescription: 'Sustento doctrinal, conceptual o de ingeniería que fundamenta el desarrollo.',
    longDescription: 'Es el compendio organizado de teorías, marcos conceptuales y especificaciones técnicas que dan rigor científico al reporte.',
    keyInstructions: [
      'Es un apartado opcional para alumnos de nivel Técnico Superior Universitario (TSU) - supeditado a indicación del asesor - y es estrictamente obligatorio para ingenierías y licenciaturas.',
      'Al redactar la estructura interna de temas del marco teórico, debes estructurarla en un mínimo de dos apartados temáticos.',
      'Debe incluir de manera rigurosa referencias y citas, apegadas estrictamente al formato APA en su séptima edición.',
      'No debe limitarse a una simple lista ordenada de conceptos vacíos, ya que esta función la cumple el glosario.'
    ]
  },
  {
    id: 'metodologia',
    title: '6. METODOLOGÍA',
    category: 'Cuerpo del trabajo',
    requiredStatus: 'obligatorio',
    suggestedLength: 'La extensión requerida para desglosar todas las actividades',
    verbalTense: 'Pasado',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado',
    shortDescription: 'Secuencia ordenada, lógica y cronológica para materializar la solución.',
    longDescription: 'Es el apartado explicativo donde se describe el camino metodológico utilizado para diseñar, construir o implementar la mejora propuesta.',
    keyInstructions: [
      'Consiste en presentar la descripción de los métodos que vas a emplear para materializar el proyecto.',
      'Debe corresponder secuencialmente a una lógica ordenada y un cronograma detallado de cada paso y de las actividades.',
      '**Regla de alineación estricta**: Los pasos metodológicos descritos deben listarse y ordenarse de manera exacta respetando el orden secuencial en el que declaraste tus objetivos metodológicos.'
    ]
  },
  {
    id: 'resultados',
    title: '7. RESULTADOS',
    category: 'Cuerpo del trabajo',
    requiredStatus: 'obligatorio',
    suggestedLength: 'La extensión requerida por cada entregable o resultado',
    verbalTense: 'Pasado',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado',
    shortDescription: 'Verificación empírica de logros basados en objetivos metodológicos.',
    longDescription: 'Es la descripción del producto o condición final tras realizar la intervención, justificando técnicamente la efectividad de la estadía.',
    keyInstructions: [
      '**Regla de alineación estricta**: La cantidad total de temas descritos en el apartado de resultados debe coincidir numéricamente y en fondo con la cantidad de objetivos metodológicos formulados en el capítulo 4.',
      'Si el entregable obtenido tras la estadía es un documento robusto o independiente (manual de procedimientos, manual de usuario, plan preventivo de seguridad, informe final complementario, etc.), este no se escribe en el cuerpo de resultados. Se coloca formalmente como un anexo, y en resultados se muestra su síntesis indicando que el archivo completo está anexado.'
    ]
  },
  {
    id: 'conclusiones',
    title: 'CONCLUSIONES',
    category: 'Cuerpo del trabajo',
    requiredStatus: 'obligatorio',
    suggestedLength: 'La extensión que se requiera para evaluar el cumplimiento de objetivos',
    verbalTense: 'Tiempo pasado o presente',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado',
    shortDescription: 'Reflexión integradora del reporte, alcances logrados y aprendizaje.',
    longDescription: 'Cierre del reporte que analiza críticamente el cumplimiento de las metas trazadas y el valor del proyecto para el estudiante y la empresa.',
    keyInstructions: [
      'Representa una síntesis completa y madura de los resultados reales que pudiste alcanzar en tu estadía.',
      'Sintetiza la relación entre los objetivos metodológicos iniciales, el grado de cobertura del alcance y el cumplimiento del objetivo general.',
      'La redacción se puede plantear ya sea bajo un enfoque global e integrado, o por medio de un balance puntual e independiente por cada objetivo metodológico formulado.'
    ]
  },
  {
    id: 'referencias',
    title: 'REFERENCIAS',
    category: 'Partes complementarias',
    requiredStatus: 'obligatorio',
    suggestedLength: 'Son necesarias más de seis fuentes',
    verbalTense: 'No aplica',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado',
    shortDescription: 'Catálogo formal de fuentes que sustentaron la investigación.',
    longDescription: 'Es el listado de todos los textos, libros, artículos científicos y documentos técnicos consultados y que fueron previamente citados en el informe.',
    keyInstructions: [
      'Debe incluir exclusivamente las fuentes de información que fueron efectivamente citadas a lo largo de tu reporte de estadía.',
      'Es obligatorio ordenar y estructurar los datos del listado rigiéndote por las especificaciones de las Normas APA en su séptima edición.',
      'Se exige un volumen superior a las seis fuentes registradas para validar metodológicamente el documento.',
      'Priorizar siempre recursos y fuentes de confianza comprobada: queda prohibido incluir blogs no certificados, portales de edición anónima, páginas sin fechas u opiniones informales.',
      'Nota de exclusión: Las guías de apoyo (sea la de forma, contenido o la guía compacta) no se consideran fuentes conceptuales válidas y no pueden agregarse en este inventario.'
    ]
  },
  {
    id: 'glosario',
    title: 'GLOSARIO',
    category: 'Partes complementarias',
    requiredStatus: 'opcional',
    suggestedLength: 'Mínimo una cuartilla (de lo contrario se usa pie de página)',
    verbalTense: 'No aplica',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado',
    shortDescription: 'Definiciones breves de términos técnicos avanzados.',
    longDescription: 'Consiste en la delimitación gramatical de vocablos poco comunes o de alta especialización científica usados a lo largo del documento.',
    keyInstructions: [
      'Es un apartado opcional diseñado para facilitar el entendimiento conceptual del informe técnico.',
      '**Regla de extensión**: Para considerarse un capítulo propio que figure en una hoja independiente con su propio título de primer orden, el catálogo de términos formulados debe abarcar como mínimo una cuartilla.',
      'En caso de no cumplir con la extensión mínima requerida de una cuartilla, el glosario no se incluye como hoja; en su lugar, debes especificar las definiciones de los conceptos al pie de página, de manera inmediata conforme se utilicen.'
    ]
  },
  {
    id: 'anexos',
    title: 'ANEXOS',
    category: 'Partes complementarias',
    requiredStatus: 'obligatorio',
    suggestedLength: 'La extensión requerida según la naturaleza del proyecto',
    verbalTense: 'No aplica',
    titleFormat: 'Arial 14, negritas, mayúsculas sostenidas y centrado',
    shortDescription: 'Soportes técnicos detallados, manuales, código, diagramas.',
    longDescription: 'Es el contenedor final para colocar gráficos auxiliares, cuestionarios extensos, planos de diseño, códigos o manuales que por su tamaño harían tedioso leer los capítulos centrales.',
    keyInstructions: [
      'El título de la sección de anexos debe ir en mayúsculas sostenidas, negrita, tamaño Arial 14 y centrado.',
      'En el contenido del apartado, cada anexo individual se identifica y detalla usando una numeración correlativa (Anexo 1, Anexo 2, Anexo 3...).',
      'Puedes elegir si mantienes o no en esta sección el consecutivo general de paginación que arrastra el informe de estadía.',
      'Cada entregable individual de anexo se encabeza obligatoriamente con el título (ejemplo: ANEXO 1. TÍTULO) usando los criterios requeridos del proyecto.',
      '**Prohibición de acceso**: Está estrictamente prohibido incluir hipervínculos, códigos QR, redirecciones de red o accesos a portales externos o carpetas compartidas en la nube (ejemplo Google Drive o OneDrive). El contenido de los entregables debe integrarse de manera íntegra, completa e impresa directamente allí.'
    ]
  }
];

export const FORM_RULES: FormattingRule[] = [
  {
    id: 'extension',
    category: 'Geral',
    concept: 'Extensión Promedio del IFE',
    specification: 'Se sugiere como promedio una longitud de cuarenta cuartillas (hojas) para el documento final de estadía.'
  },
  {
    id: 'parrafo',
    category: 'Estructura',
    concept: 'Estructura de Párrafos',
    specification: 'Redactar párrafos cortos y precisos que se sitúen en promedio entre un rango de cinco a siete líneas de longitud total.'
  },
  {
    id: 'margenes',
    category: 'Estructura',
    concept: 'Márgenes de la Hoja',
    specification: 'Los márgenes fijos para la maquetación son: Superior e izquierdo a 4.0 cm; inferior y derecho a 2.5 cm.'
  },
  {
    id: 'sangria',
    category: 'Estructura',
    concept: 'Sangría y Tabulaciones',
    specification: 'Aplicar sangría de 1.25 cm únicamente sobre la primera línea con la que da inicio cada párrafo. Se prohíbe aplicar sangría en listados.'
  },
  {
    id: 'justificado',
    category: 'Estructura',
    concept: 'Alineación y Justificado',
    specification: 'Alinear y emparejar el texto de manera simétrica tanto en el margen derecho como en el izquierdo, aplicando formato justificado (Ver excepciones de centrado/izquierda).'
  },
  {
    id: 'verbal',
    category: 'Geral',
    concept: 'Tiempo Verbal del Informe',
    specification: 'La redacción primordial debe elaborarse en tiempo pasado, manteniendo en todo momento un enfoque impersonal (elipsis formal).'
  },
  {
    id: 'negritas',
    category: 'Títulos',
    concept: 'Uso de Negritas',
    specification: 'Utilizar negritas en los títulos de primer, segundo y tercer orden, así como en nombres y títulos de tablas u objetos gráficos, limitando su uso en texto general.'
  },
  {
    id: 'paginacion',
    category: 'Estructura',
    concept: 'Paginación Correlativa',
    specification: 'La numeración oficial inicia con números arábigos a nivel de la INTRODUCCIÓN y continúa de forma correlativa. Se ubica en la parte inferior derecha empleando tipografía Arial a 10 puntos.'
  }
];

export const INTERLINEADO_RULES: InterlineadoRule[] = [
  {
    type: 'Interlineado general del informe',
    specification: 'Se debe aplicar una medida de 1.5 puntos. Excepción única: el apartado de RESUMEN se escribe con interlineado sencillo de 1.0 puntos.'
  },
  {
    type: 'Separación entre diferentes párrafos',
    specification: 'Entre cada párrafo inmediato debe existir exactamente un espacio libre, el cual se maqueta con un interlineado de 1.5 puntos.'
  },
  {
    type: 'Separación en viñetas o listas',
    specification: 'No se debe de aplicar ningún tipo de espacio interlineal vacío cuando se presenta un desglose de elementos o puntos correlacionados.'
  },
  {
    type: 'Espaciado posterior de títulos de primer orden',
    specification: 'Debe respetarse rigurosamente la separación de un espacio entre el título principal de primer nivel y el primer párrafo de su contenido.'
  },
  {
    type: 'Relación espacial de títulos de segundo orden y contenido',
    specification: 'No dejes ningún renglón de separación entre los títulos de segundo nivel de subtemas y sus párrafos adyacentes, a menos que el contenido inmediato sea un desglose directo de puntos.'
  },
  {
    type: 'Espacio de separación en elementos complejos',
    specification: 'Dejar un espacio en blanco de separación antes de colocar una imagen, tabla o gráfica dentro del flujo textual, y también un espacio tras concluir el objeto.'
  }
];

export const VERBAL_TENSE_DATA = [
  { section: 'ÍNDICE', tense: 'No aplica / No lleva' },
  { section: 'RESUMEN', tense: 'Pasado' },
  { section: 'INTRODUCCIÓN', tense: 'Presente' },
  { section: '1. ANTECEDENTES', tense: 'Tiempo pasado o presente' },
  { section: '2. PROBLEMÁTICA', tense: 'Tiempo pasado o presente' },
  { section: '3. JUSTIFICACIÓN', tense: 'Tiempo pasado o presente' },
  { section: '4. OBJETIVOS', tense: 'No aplica / Solo estructura' },
  { section: '  - 4.1 OBJETIVO GENERAL', tense: 'Infinitivo (ej. Elaborar, Crear, Construir)' },
  { section: '  - 4.2 OBJETIVOS METODOLÓGICOS', tense: 'Infinitivo' },
  { section: '  - 4.3 ALCANCE', tense: 'Presente' },
  { section: '5. MARCO TEÓRICO', tense: 'El tiempo verbal que requiera la fundamentación' },
  { section: '6. METODOLOGÍA', tense: 'Pasado' },
  { section: '7. RESULTADOS', tense: 'Pasado' },
  { section: 'CONCLUSIONES', tense: 'Tiempo pasado o presente' }
];

export const TITLE_SPEC_DATA = [
  {
    level: 'Primer orden (ej: INTRODUCCIÓN, METODOLOGÍA)',
    specs: 'Arial 14, mayúsculas sostenidas, negritas y centrado. No llevan punto final.'
  },
  {
    level: 'Segundo orden (ej: 4.1 OBJETIVO GENERAL, 4.3 ALCANCE)',
    specs: 'Arial 12, mayúsculas sostenidas, negritas y alineación a la izquierda. Se recomienda no exceder de diez palabras. Sin punto final.'
  },
  {
    level: 'Tercer orden (ej: 4.2.1 Primer Subobjetivo)',
    specs: 'Arial 12, Mayúscula inicial en primera letra, negritas y alineación a la izquierda. Se recomienda no exceder de diez palabras. Sin punto final.'
  }
];

export const OBJECTS_SPEC_DATA = [
  {
    object: 'Gráficas',
    format: 'Arial 10, numeradas de manera consecutiva en la parte inferior (Gráfica 1. Título). El texto interior usa el tipo de letra y tamaño que convenga.',
    notes: 'No deben superar los márgenes. Fuera de la gráfica se coloca el nombre, número de orden y la respectiva referencia si fue tomada de una fuente.'
  },
  {
    object: 'Imágenes',
    format: 'Arial 10, centrado, numeradas consecutivamente en la parte inferior (Imagen 1. Título). Se colocan con el fin de ilustrar o apoyar el texto y deben ser legibles.',
    notes: 'Deben respetar los márgenes. Permiten rotar u orientar horizontalmente la hoja si se requiere. Consultar con la empresa sobre la publicación de material fotográfico.'
  },
  {
    object: 'Tablas',
    format: 'Arial 10, negritas, numeradas consecutivamente en la parte superior (Tabla 1. Título). Se componen de filas, columnas, encabezado y contenidos.',
    notes: 'Se recomienda que quepan completas en una sola página. En caso de cortarse, debe repetirse el encabezado en la siguiente página.'
  }
];
