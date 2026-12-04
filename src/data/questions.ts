import { Question, SavedExam } from '../types';

export const CHEMISTRY_QUESTIONS: Question[] = [
  {
    id: 'q1',
    type: 'opcion_multiple',
    topic: 'Enlaces Químicos',
    question: '¿Qué tipo de enlace químico se forma fundamentalmente entre un metal y un no metal debido a una gran diferencia de electronegatividad, resultando en la transferencia completa de electrones?',
    imageUrl: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&auto=format&fit=crop&q=80',
    formula: 'Na⁺ + Cl⁻ → NaCl',
    options: [
      'Enlace Covalente Polar',
      'Enlace Iónico (o electrovalente)',
      'Enlace Metálico',
      'Enlace Covalente No Polar'
    ],
    correctAnswer: 1,
    explanation: 'El enlace iónico se produce cuando existe una gran diferencia de electronegatividad (típicamente > 1.7), donde el metal cede electrones formándose cationes y el no metal los capta formando aniones electrostáticamente unidos.',
    points: 25
  },
  {
    id: 'q2',
    type: 'opcion_multiple',
    topic: 'Clasificación de Sustancias y Enlaces',
    question: '¿Cuál de las siguientes sustancias corresponde a un ácido oxácido fuerte diprótico muy utilizado en la industria química?',
    imageUrl: 'https://images.unsplash.com/photo-1603126857599-f6e157fa2fe6?w=800&auto=format&fit=crop&q=80',
    formula: 'H₂SO₄(ac) → 2H⁺ + SO₄²⁻',
    options: [
      'NaCl (Cloruro de sodio)',
      'H₂SO₄ (Ácido sulfúrico)',
      'He (Gas helio monoatómico)',
      'NaOH (Hidróxido de sodio)'
    ],
    correctAnswer: 1,
    explanation: 'El H₂SO₄ es un oxácido fuerte con azufre en estado de oxidación +6. NaCl es una sal neutra, He es un gas noble inerte y NaOH es una base fuerte.',
    points: 25
  },
  {
    id: 'q3',
    type: 'opcion_multiple',
    topic: 'Leyes Ponderales y Estequiometría',
    question: 'Según la Ley de Conservación de la Materia postulada por Antoine Lavoisier, ¿qué condición fundamental debe cumplirse en una reacción química ordinaria?',
    imageUrl: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=800&auto=format&fit=crop&q=80',
    formula: 'Σ Masa(Reactivos) = Σ Masa(Productos)',
    options: [
      'El volumen de los productos siempre debe duplicar el de los reactivos',
      'La masa total de los reactivos debe ser idéntica a la masa total de los productos obtenidos',
      'La materia se destruye parcialmente para generar energía calorífica',
      'El número de moléculas finales siempre debe ser menor al inicial'
    ],
    correctAnswer: 1,
    explanation: 'La materia no se crea ni se destruye, solo se transforma: el número y tipo de átomos en los reactivos debe ser idéntico al de los productos, por lo que la masa se conserva.',
    points: 25
  },
  {
    id: 'q4',
    type: 'opcion_multiple',
    topic: 'Ácidos y Bases (pH)',
    question: 'Si una solución acuosa a 25°C tiene una concentración de iones hidronio [H₃O⁺] = 1 × 10⁻³ M, ¿cuál es su valor de pH y cómo se clasifica la solución?',
    imageUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&auto=format&fit=crop&q=80',
    formula: 'pH = -log[H₃O⁺]',
    options: [
      'pH = 11, solución fuertemente básica',
      'pH = 3, solución ácida',
      'pH = 7, solución neutra',
      'pH = -3, solución anfótera'
    ],
    correctAnswer: 1,
    explanation: 'pH = -log(10⁻³) = 3. En la escala a 25°C, cualquier valor de pH inferior a 7 corresponde a una solución ácida ([H⁺] > 10⁻⁷ M).',
    points: 25
  }
];

export const PREDEFINED_SAVED_EXAMS: SavedExam[] = [
  {
    id: 'exam_normatividad_aguas',
    title: 'Extraordinario de Normatividad de Aguas',
    description: 'Evaluación integral (100 pts): 16 preguntas teóricas de normatividad y calidad del agua (61 pts) + 3 ejercicios de balance hídrico NOM-011-CONAGUA-2015 (39 pts).',
    questions: [
      {
        id: 'agua_1',
        type: 'opcion_multiple',
        topic: 'Normatividad de Aguas',
        question: 'Norma Oficial Mexicana que establece los límites permisibles de contaminantes en las descargas de aguas residuales en aguas y bienes nacionales (ríos, lagos, embalses y zonas marinas):',
        options: ['NOM-002', 'NOM-001', 'NOM-003', 'NOM-127'],
        correctAnswer: 1,
        explanation: 'La NOM-001-SEMARNAT regula las descargas de aguas residuales en cuerpos receptores propiedad de la Nación.',
        points: 4
      },
      {
        id: 'agua_2',
        type: 'opcion_multiple',
        topic: 'Agua Potable',
        question: 'Norma Oficial Mexicana que establece los límites permisibles de calidad y tratamientos que debe cumplir el agua para uso y consumo humano (agua potable):',
        options: ['NOM-001', 'NOM-003', 'NOM-127', 'NOM-002'],
        correctAnswer: 2,
        explanation: 'La NOM-127-SSA1 fija los estándares físicos, químicos y microbiológicos del agua para uso y consumo humano.',
        points: 4
      },
      {
        id: 'agua_3',
        type: 'opcion_multiple',
        topic: 'Reúso de Aguas',
        question: 'Norma Oficial Mexicana que establece los límites máximos permisibles de contaminantes para las aguas residuales tratadas que se reúsen en servicios al público:',
        options: ['NOM-001', 'NOM-002', 'NOM-003', 'NOM-127'],
        correctAnswer: 2,
        explanation: 'La NOM-003-SEMARNAT regula la calidad de las aguas residuales tratadas destinadas al reúso en servicios al público.',
        points: 4
      },
      {
        id: 'agua_4',
        type: 'opcion_multiple',
        topic: 'Alcantarillado',
        question: 'Norma Oficial Mexicana que establece los límites máximos permisibles de contaminantes en las descargas de aguas residuales a los sistemas de alcantarillado urbano o municipal:',
        options: ['NOM-002', 'NOM-001', 'NOM-003', 'NOM-127'],
        correctAnswer: 0,
        explanation: 'La NOM-002-SEMARNAT protege la infraestructura de alcantarillado y las plantas de tratamiento municipales.',
        points: 4
      },
      {
        id: 'agua_5',
        type: 'opcion_multiple',
        topic: 'Autoridad del Agua',
        question: 'Organismo administrativo desconcentrado de la SEMARNAT encargado de administrar, regular, controlar y proteger las aguas nacionales y sus bienes públicos inherentes en México:',
        options: ['PROFEPA', 'CONAGUA', 'COFEPRIS', 'INECC'],
        correctAnswer: 1,
        explanation: 'La Comisión Nacional del Agua (CONAGUA) es la autoridad federal rectora en materia de aguas nacionales.',
        points: 4
      },
      {
        id: 'agua_6',
        type: 'opcion_multiple',
        topic: 'Clasificación Hidrológica',
        question: '¿Cómo se clasifican respectivamente los cuerpos de agua superficiales según su dinámica: aguas corrientes en movimiento continuo (ríos, arroyos) frente a aguas estancadas o de flujo muy lento (lagos, presas, lagunas)?',
        options: ['Lótico y Léntico', 'Freático y Confinado', 'Salobre y Dulce', 'Superficial y Subterráneo'],
        correctAnswer: 0,
        explanation: 'Los ecosistemas lóticos corresponden a aguas en movimiento (ríos) y los lénticos a aguas estancadas o quietas (lagos y presas).',
        points: 4
      },
      {
        id: 'agua_7',
        type: 'opcion_multiple',
        topic: 'Normatividad CONAGUA',
        question: 'Norma Oficial Mexicana que establece los requisitos mínimos de construcción para pozos de extracción de agua con el fin de prevenir la contaminación de acuíferos:',
        options: ['NOM-004-CONAGUA', 'NOM-003-CONAGUA', 'NOM-011-CONAGUA', 'NOM-001-CONAGUA'],
        correctAnswer: 1,
        explanation: 'La NOM-003-CONAGUA regula las especificaciones sanitarias y constructivas durante la perforación de pozos de extracción.',
        points: 4
      },
      {
        id: 'agua_8',
        type: 'opcion_multiple',
        topic: 'Normatividad CONAGUA',
        question: 'Norma Oficial Mexicana que establece los requisitos para la protección de acuíferos durante el mantenimiento y rehabilitación de pozos de extracción de agua y para el cierre de pozos en general:',
        options: ['NOM-003-CONAGUA', 'NOM-004-CONAGUA', 'NOM-011-CONAGUA', 'NOM-001-CONAGUA'],
        correctAnswer: 1,
        explanation: 'La NOM-004-CONAGUA protege los acuíferos durante la rehabilitación, mantenimiento y clausura definitiva de pozos.',
        points: 4
      },
      {
        id: 'agua_9',
        type: 'opcion_multiple',
        topic: 'Disponibilidad Hídrica',
        question: 'Norma Oficial Mexicana que establece el método oficial para determinar la disponibilidad media anual de las aguas nacionales (tanto superficiales como subterráneas):',
        options: ['NOM-003-CONAGUA', 'NOM-004-CONAGUA', 'NOM-011-CONAGUA', 'NOM-001-CONAGUA'],
        correctAnswer: 2,
        explanation: 'La NOM-011-CONAGUA-2015 define las ecuaciones de balance hídrico para dictaminar superávit o déficit en cuencas y acuíferos.',
        points: 4
      },
      {
        id: 'agua_10',
        type: 'opcion_multiple',
        topic: 'Parámetros de Calidad',
        question: 'Parámetro analítico que mide la cantidad total de oxígeno equivalente requerido para oxidar químicamente la materia orgánica (biodegradable y no biodegradable) mediante un agente oxidante fuerte como el dicromato:',
        options: ['DBO5', 'DQO', 'Temperatura', 'Metales pesados'],
        correctAnswer: 1,
        explanation: 'La Demanda Química de Oxígeno (DQO) cuantifica toda la materia orgánica oxidable por vía química en pocas horas.',
        points: 4
      },
      {
        id: 'agua_11',
        type: 'opcion_multiple',
        topic: 'Marco Legal',
        question: 'Precepto constitucional mexicano que reconoce que toda persona tiene derecho al acceso, disposición y saneamiento de agua para consumo personal y doméstico en forma suficiente, salubre, aceptable y asequible:',
        options: ['Artículo 27 Constitucional', 'Artículo 4° Constitucional', 'Artículo 73 Constitucional', 'Artículo 115 Constitucional'],
        correctAnswer: 1,
        explanation: 'El Artículo 4° de la Constitución Política de los Estados Unidos Mexicanos consagra el derecho humano al agua y al saneamiento.',
        points: 4
      },
      {
        id: 'agua_12',
        type: 'opcion_multiple',
        topic: 'Parámetros Físicos',
        question: 'Parámetro físico regulado en las descargas de aguas residuales cuya elevación reduce drásticamente la solubilidad del oxígeno disuelto y provoca contaminación térmica en el cuerpo receptor:',
        options: ['DQO', 'Temperatura', 'DBO5', 'Metales pesados'],
        correctAnswer: 1,
        explanation: 'La temperatura condiciona la solubilidad del oxígeno y el equilibrio biológico de los ecosistemas acuáticos.',
        points: 4
      },
      {
        id: 'agua_13',
        type: 'opcion_multiple',
        topic: 'Parámetros Biológicos',
        question: 'Parámetro que cuantifica el oxígeno consumido por los microorganismos aeróbicos para degradar biológicamente la materia orgánica presente en una muestra de agua durante un periodo estándar de incubación de cinco días a 20 °C:',
        options: ['DQO', 'DBO5', 'Temperatura', 'Contacto directo'],
        correctAnswer: 1,
        explanation: 'La Demanda Bioquímica de Oxígeno a cinco días (DBO5) evalúa la fracción de materia orgánica biodegradable.',
        points: 4
      },
      {
        id: 'agua_14',
        type: 'opcion_multiple',
        topic: 'Reúso (NOM-003-SEMARNAT)',
        question: 'Tipo de reúso en servicios al público contemplado en la NOM-003-SEMARNAT donde la población puede tener exposición o roce físico frecuente con el agua tratada (ej. riego de parques públicos, fuentes ornamentales, lavado de vehículos):',
        options: ['Contacto indirecto', 'Contacto directo', 'Cuerpo lótico', 'Descarga municipal'],
        correctAnswer: 1,
        explanation: 'El reúso con contacto directo exige límites microbiológicos más estrictos por la exposición física directa de las personas.',
        points: 3
      },
      {
        id: 'agua_15',
        type: 'opcion_multiple',
        topic: 'Reúso (NOM-003-SEMARNAT)',
        question: 'Tipo de reúso en servicios al público en el que no existe exposición física directa y habitual de la población con el agua tratada (ej. riego de camellones cerrados, áreas industriales restringidas o barreras hidráulicas):',
        options: ['Contacto directo', 'Contacto indirecto', 'Cuerpo léntico', 'Agua potable'],
        correctAnswer: 1,
        explanation: 'El reúso con contacto indirecto u ocasional aplica cuando el público no entra en contacto directo con el agua tratada.',
        points: 3
      },
      {
        id: 'agua_16',
        type: 'opcion_multiple',
        topic: 'Contaminantes Tóxicos',
        question: 'Grupo de contaminantes inorgánicos persistentes, no biodegradables y bioacumulables (como plomo, mercurio, cadmio, arsénico y cromo) estrictamente regulados tanto en descargas residuales como en agua potable:',
        options: ['Coliformes fecales', 'Metales pesados', 'Sólidos sedimentables', 'Grasas y aceites'],
        correctAnswer: 1,
        explanation: 'Los metales pesados y metaloides tóxicos se acumulan en tejidos vivos y representan alto riesgo sanitario y ecológico.',
        points: 3
      },
      {
        id: 'agua_17',
        type: 'abierta',
        topic: 'Balance Superficial (NOM-011-CONAGUA-2015)',
        question: 'Ejercicio 1 (Superficial): En un tramo de una cuenca superficial, las estaciones hidrométricas registran un escurrimiento natural medio propio (A) de 240 hm³/año. Los títulos de concesión inscritos en el REPDA (C) suman 175 hm³/año y la reserva ambiental obligatoria (R) es de 45 hm³/año. Calcula la disponibilidad media anual (D) en hm³/año. (Escribe únicamente el número entero, sin unidades).',
        formula: 'D = A - (C + R)',
        referenceAnswer: '20',
        explanation: 'D = 240 - (175 + 45) = 240 - 220 = 20 hm³/año (superávit).',
        points: 13
      },
      {
        id: 'agua_18',
        type: 'abierta',
        topic: 'Balance Subterráneo (NOM-011-CONAGUA-2015)',
        question: 'Ejercicio 2 (Subterráneo): Un acuífero tiene una recarga total media anual (Rt) de 85 hm³/año. La descarga natural hacia manantiales y cuerpos superficiales (Dn) es de 18 hm³/año, mientras que los pozos censados en el REPDA extraen un total anual (E) de 79 hm³/año. Calcula la disponibilidad media anual (D) en hm³/año (incluye signo negativo si hay déficit). (Escribe únicamente el número entero, sin unidades).',
        formula: 'D = Rt - (Dn + E)',
        referenceAnswer: '-12',
        explanation: 'D = 85 - (18 + 79) = 85 - 97 = -12 hm³/año (déficit / acuífero sobreexplotado).',
        points: 13
      },
      {
        id: 'agua_19',
        type: 'abierta',
        topic: 'Dictamen de Disponibilidad (NOM-011-CONAGUA-2015)',
        question: 'Ejercicio 3 (Balance con nueva solicitud): Una cuenca presenta un escurrimiento natural medio (A) de 315 hm³/año, concesiones vigentes (C) por 215 hm³/año y una reserva ecológica (R) de 60 hm³/año. Si un parque industrial solicita una nueva concesión por 15 hm³/año, ¿cuántos hm³/año quedarían aún disponibles después de autorizar dicha concesión? (Escribe únicamente el número entero, sin unidades).',
        formula: 'D_restante = A - (C + R) - C_nueva',
        referenceAnswer: '25',
        explanation: 'Disponibilidad inicial: 315 - (215 + 60) = 40 hm³/año. Tras restar la solicitud de 15 hm³/año quedan 25 hm³/año.',
        points: 13
      }
    ],
    durationMinutes: 60,
    createdAt: Date.now(),
    updatedAt: Date.now()
  },
  {
    id: 'exam_extraordinario_toxicologia_alimentos',
    title: 'Extraordinario de Toxicología de Alimentos',
    description: 'Evaluación Integral (30 reactivos · 100 pts): 23 reactivos teóricos basados en la guía (72 pts) + 7 ejercicios numéricos enteros (28 pts).',
    questions: [
      {
        id: 'tox_1',
        type: 'opcion_multiple',
        topic: 'Conceptos Básicos',
        question: '¿Cómo se define un xenobiótico dentro de la toxicología alimentaria?',
        options: [
          'Nutriente esencial que aporta energía inmediata al metabolismo celular.',
          'Sustancia química extraña al organismo (natural o sintética) que ingresa por dieta o ambiente sin función nutricional.',
          'Enzima digestiva producida por el intestino delgado para absorber vitaminas.',
          'Microorganismo probiótico utilizado en la fermentación de lácteos.'
        ],
        correctAnswer: 1,
        explanation: 'Un xenobiótico es cualquier compuesto químico extraño al organismo humano que ingresa por alimentos, agua o ambiente y no aporta nutrientes ni energía.',
        points: 3
      },
      {
        id: 'tox_2',
        type: 'opcion_multiple',
        topic: 'Órgano Diana',
        question: 'En toxicología, el tejido u órgano específico donde una sustancia se concentra o ejerce su efecto adverso principal (por ejemplo, el sistema nervioso para la tetrodotoxina) se denomina:',
        options: [
          'Sitio de excreción',
          'Órgano diana (u órgano blanco)',
          'Barrera enzimática',
          'Factor antinutricional'
        ],
        correctAnswer: 1,
        explanation: 'El órgano diana u órgano blanco es aquel tejido donde el tóxico tiene mayor afinidad y causa su daño principal.',
        points: 3
      },
      {
        id: 'tox_3',
        type: 'opcion_multiple',
        topic: 'Ruta ADME: Absorción',
        question: 'Durante la etapa de absorción en la ruta ADME, ¿qué tipo de sustancias atraviesan con mayor facilidad las membranas celulares de las vellosidades del intestino delgado?',
        options: [
          'Las sustancias insolubles de muy alto peso molecular.',
          'Las sustancias liposolubles (afines a las grasas).',
          'Únicamente los minerales inorgánicos ionizados.',
          'Las proteínas intactas sin digestión enzimática.'
        ],
        correctAnswer: 1,
        explanation: 'Debido a la naturaleza lipídica de las membranas celulares, las sustancias liposolubles se absorben con mayor facilidad.',
        points: 3
      },
      {
        id: 'tox_4',
        type: 'opcion_multiple',
        topic: 'Ruta ADME: Distribución',
        question: '¿Qué etapa de la ruta ADME corresponde al transporte del xenobiótico a través del torrente sanguíneo hacia distintos tejidos, dependiendo de su afinidad química y unión a proteínas plasmáticas?',
        options: [
          'Absorción',
          'Distribución',
          'Biotransformación',
          'Excreción'
        ],
        correctAnswer: 1,
        explanation: 'La distribución es el traslado del compuesto por la sangre hacia los órganos y tejidos del cuerpo.',
        points: 3
      },
      {
        id: 'tox_5',
        type: 'opcion_multiple',
        topic: 'Ruta ADME: Metabolismo',
        question: '¿Cuál es el propósito principal del metabolismo o biotransformación hepática frente a un xenobiótico?',
        options: [
          'Almacenarlo de forma permanente en el tejido adiposo.',
          'Modificar su estructura química para volverlo más polar e hidrosoluble y facilitar su eliminación.',
          'Convertirlo en un nutriente esencial para el crecimiento celular.',
          'Impedir su llegada a los riñones y a la vía biliar.'
        ],
        correctAnswer: 1,
        explanation: 'Las enzimas hepáticas transforman el xenobiótico en metabolitos más hidrosolubles para poder excretarlo, aunque a veces generen metabolitos más reactivos.',
        points: 3
      },
      {
        id: 'tox_6',
        type: 'opcion_multiple',
        topic: 'Ruta ADME: Excreción',
        question: '¿Cuáles son las dos vías principales mediante las cuales el organismo realiza la excreción definitiva de un tóxico o sus metabolitos?',
        options: [
          'Vía pulmonar y vía cutánea exclusivamente.',
          'Vía renal (orina) y vía biliar/fecal (heces).',
          'Vía linfática y secreción salival.',
          'Vía gástrica y absorción intestinal.'
        ],
        correctAnswer: 1,
        explanation: 'La eliminación ocurre principalmente a través de la orina (vía renal) y las heces (vía biliar/fecal).',
        points: 3
      },
      {
        id: 'tox_7',
        type: 'opcion_multiple',
        topic: 'Tóxicos vs Antinutrientes',
        question: 'Los fitatos y oxalatos presentes en cereales y semillas atrapan minerales como hierro, calcio y zinc impidiendo su absorción intestinal, sin destruir directamente células u órganos. Por ello se clasifican como:',
        options: [
          'Micotoxinas hepatotóxicas',
          'Factores antinutricionales (antinutrientes)',
          'Compuestos neurotóxicos agudos',
          'Contaminantes de Maillard'
        ],
        correctAnswer: 1,
        explanation: 'Los antinutrientes interfieren con la digestión o absorción de nutrientes esenciales sin causar daño celular directo.',
        points: 3
      },
      {
        id: 'tox_8',
        type: 'opcion_multiple',
        topic: 'Estabilidad Térmica',
        question: 'Los inhibidores de tripsina presentes en frijoles y soya crudos pierden su actividad tras una cocción húmeda completa. Esto demuestra que son agentes:',
        options: [
          'Termoestables',
          'Termolábiles',
          'Bioacumulables',
          'Carcinogénicos'
        ],
        correctAnswer: 1,
        explanation: 'Los agentes termolábiles se desnaturalizan o destruyen por acción del calor durante la cocción.',
        points: 3
      },
      {
        id: 'tox_9',
        type: 'verdadero_falso',
        topic: 'Estabilidad Térmica',
        question: 'La toxina botulínica producida por Clostridium botulinum es un agente termolábil que se destruye si el alimento se somete a ebullición durante al menos 10 minutos.',
        options: ['Verdadero', 'Falso'],
        correctAnswer: 0,
        explanation: 'Verdadero: A diferencia de las esporas, la toxina botulínica es termolábil y se inactiva con ebullición sostenida.',
        points: 3
      },
      {
        id: 'tox_10',
        type: 'opcion_multiple',
        topic: 'Estabilidad Térmica',
        question: '¿Cuál de los siguientes grupos contiene ÚNICAMENTE agentes termoestables que NO se eliminan con la cocción doméstica habitual?',
        options: [
          'Inhibidores de tripsina y toxina botulínica.',
          'Aflatoxinas, patulina, ciguatoxina y tetrodotoxina.',
          'Vitamina C e inhibidores de tripsina.',
          'Enzimas pancreáticas y toxina botulínica.'
        ],
        correctAnswer: 1,
        explanation: 'Las micotoxinas (aflatoxinas, patulina) y las toxinas marinas (ciguatoxina, tetrodotoxina) resisten la cocción convencional.',
        points: 3
      },
      {
        id: 'tox_11',
        type: 'opcion_multiple',
        topic: 'Ecotoxicología',
        question: 'Cuando un pez que vive varios años en aguas con metilmercurio acumula cada vez más metal en su músculo porque lo absorbe más rápido de lo que lo excreta, ocurre el fenómeno de:',
        options: [
          'Biotransformación hepática',
          'Bioacumulación',
          'Reacción de Maillard',
          'Desnaturalización térmica'
        ],
        correctAnswer: 1,
        explanation: 'La bioacumulación es el incremento progresivo de un tóxico dentro de un mismo individuo a lo largo de su vida.',
        points: 3
      },
      {
        id: 'tox_12',
        type: 'opcion_multiple',
        topic: 'Ecotoxicología',
        question: '¿Por qué los depredadores situados en la cima de la red trófica (tiburones, peces espada o barracudas) presentan concentraciones miles de veces mayores de toxinas que el agua o las microalgas?',
        options: [
          'Por el fenómeno de biomagnificación (magnificación trófica) al consumir cientos de presas contaminadas.',
          'Porque sintetizan metales pesados en su hígado de forma natural.',
          'Porque las toxinas se vuelven hidrosolubles al subir en la cadena alimentaria.',
          'Porque la cocción del pescado concentra los nutrientes en el músculo.'
        ],
        correctAnswer: 0,
        explanation: 'La biomagnificación incrementa la concentración del tóxico conforme se asciende en los niveles de la cadena alimentaria.',
        points: 3
      },
      {
        id: 'tox_13',
        type: 'opcion_multiple',
        topic: 'Tóxicos Vegetales',
        question: '¿Qué condición favorece la síntesis de solanina en las papas (Solanum tuberosum) y cuál es su comportamiento frente al calor?',
        options: [
          'Refrigeración a 4 °C; se destruye por completo al hervirlas 5 minutos.',
          'Almacenamiento iluminado o prolongado (zonas verdes y brotes); es resistente al calor.',
          'Falta de humedad en bodega; se elimina pelando superficialmente la cáscara cocida.',
          'Fermentación láctica; actúa únicamente como factor antinutricional termolábil.'
        ],
        correctAnswer: 1,
        explanation: 'La luz y el envejecimiento disparan la solanina (zonas verdes/brotes), un glicoalcaloide termoestable que irrita la mucosa e inhibe enzimas nerviosas.',
        points: 3
      },
      {
        id: 'tox_14',
        type: 'opcion_multiple',
        topic: 'Micotoxinas',
        question: 'Micotoxina termoestable producida por Penicillium expansum en manzanas golpeadas o parcialmente podridas que suele contaminar jugos y purés artesanales, afectando el sistema gastrointestinal y renal:',
        options: [
          'Solanina',
          'Patulina',
          'Acrilamida',
          'Ciguatoxina'
        ],
        correctAnswer: 1,
        explanation: 'La patulina es sintetizada por Penicillium expansum en manzanas dañadas y resiste la pasteurización.',
        points: 3
      },
      {
        id: 'tox_15',
        type: 'opcion_multiple',
        topic: 'Micotoxinas',
        question: '¿Por qué limpiar superficialmente el moho o tostar maíz y cacahuates contaminados por Aspergillus flavus NO elimina el riesgo para el consumidor?',
        options: [
          'Porque el hongo convierte las proteínas en inhibidores de tripsina.',
          'Porque las aflatoxinas son termoestables, difunden al interior y tienen potente efecto hepatotóxico y carcinogénico.',
          'Porque al tostarlos las aflatoxinas se transforman en nitrosaminas volátiles.',
          'Porque los mohos son termolábiles pero producen acrilamida en frío.'
        ],
        correctAnswer: 1,
        explanation: 'Las aflatoxinas resisten el tostado y tienen al hígado como órgano diana principal.',
        points: 3
      },
      {
        id: 'tox_16',
        type: 'opcion_multiple',
        topic: 'Toxinas Marinas',
        question: 'Además de dolor abdominal y debilidad muscular, ¿qué síntoma neurológico peculiar caracteriza a la intoxicación por ciguatoxina (ciguatera)?',
        options: [
          'Pérdida inmediata de la visión nocturna.',
          'Inversión térmica (sentir ardor o quemazón al tocar objetos fríos).',
          'Coloración azulada de las uñas sin afectación nerviosa.',
          'Aumento brusco de la temperatura corporal mayor a 42 °C.'
        ],
        correctAnswer: 1,
        explanation: 'La ciguatera produce parestesias e inversión térmica característica al contacto con objetos o líquidos fríos.',
        points: 3
      },
      {
        id: 'tox_17',
        type: 'opcion_multiple',
        topic: 'Toxinas Marinas',
        question: '¿Cuál es el mecanismo de acción de la tetrodotoxina del pez globo (fugu) que puede provocar la muerte por paro respiratorio?',
        options: [
          'Destruye los glóbulos rojos impidiendo el transporte de oxígeno.',
          'Bloquea selectivamente los canales de sodio dependientes de voltaje en neuronas motoras.',
          'Inhibe la enzima tripsina en el páncreas evitando la absorción de aminoácidos.',
          'Reacciona con la mioglobina formando compuestos carcinogénicos.'
        ],
        correctAnswer: 1,
        explanation: 'La tetrodotoxina bloquea los canales de Na+ en neuronas motoras, interrumpiendo el impulso nervioso y causando parálisis ascendente.',
        points: 3
      },
      {
        id: 'tox_18',
        type: 'opcion_multiple',
        topic: 'Procesamiento Térmico',
        question: 'Durante la fritura u horneado a más de 120 °C de alimentos ricos en almidón (papas fritas, pan, galletas), la Reacción de Maillard forma acrilamida a partir de azúcares reductores y el aminoácido:',
        options: [
          'Glicina',
          'Asparagina',
          'Lisina',
          'Metionina'
        ],
        correctAnswer: 1,
        explanation: 'La acrilamida se origina a > 120 °C por reacción entre azúcares reductores y asparagina libre.',
        points: 3
      },
      {
        id: 'tox_19',
        type: 'opcion_multiple',
        topic: 'Aditivos Alimentarios',
        question: '¿Cuáles son los tres objetivos tecnológicos y sanitarios de añadir nitritos de sodio/potasio en embutidos curados (jamón, salchicha, tocino)?',
        options: [
          'Endulzar el producto, eliminar grasas saturadas y aportar fibra dietética.',
          'Fijar el color rosado (con mioglobina), dar sabor típico de curado e inhibir esporas de Clostridium botulinum.',
          'Acelerar la Reacción de Maillard, blanquear la carne y evitar la congelación.',
          'Neutralizar aflatoxinas, reducir el pH y aumentar la vida útil sin empaque.'
        ],
        correctAnswer: 1,
        explanation: 'Los nitritos fijan el color curado, desarrollan el sabor característico y previenen el botulismo.',
        points: 3
      },
      {
        id: 'tox_20',
        type: 'opcion_multiple',
        topic: 'Aditivos Alimentarios',
        question: 'Si en una planta procesadora se agrega exceso de nitritos al tocino y luego el consumidor lo fríe a temperatura muy alta hasta dorarlo en exceso, ¿qué compuestos carcinogénicos se forman?',
        options: [
          'Fitatos',
          'Nitrosaminas',
          'Ciguatoxinas',
          'Glicoalcaloides'
        ],
        correctAnswer: 1,
        explanation: 'El exceso de nitritos reacciona con aminas secundarias de las proteínas a alta temperatura formando nitrosaminas carcinogénicas.',
        points: 3
      },
      {
        id: 'tox_21',
        type: 'relacionar',
        topic: 'Cuadro Comparativo (Actividad 2)',
        question: 'Relaciona cada agente tóxico con el alimento en el que se presenta típicamente según las lecturas técnicas:',
        pairs: [
          { id: 'r1_a', left: 'Aflatoxina B1 (Aspergillus)', right: 'Maíz y cacahuates en bodega húmeda' },
          { id: 'r1_b', left: 'Tetrodotoxina', right: 'Hígado, gónadas y piel de pez globo' },
          { id: 'r1_c', left: 'Patulina (Penicillium)', right: 'Jugo artesanal de manzana golpeada' },
          { id: 'r1_d', left: 'Acrilamida', right: 'Papas fritas y pan muy tostado (>120 °C)' }
        ],
        explanation: 'Cada toxina se asocia con un sustrato o proceso específico: aflatoxinas en granos húmedos, tetrodotoxina en pez globo, patulina en manzana dañada y acrilamida en frituras/horneados.',
        points: 4
      },
      {
        id: 'tox_22',
        type: 'relacionar',
        topic: 'Parámetros Dosis-Respuesta',
        question: 'Relaciona cada parámetro toxicológico con su definición correcta:',
        pairs: [
          { id: 'r2_a', left: 'NOAEL', right: 'Dosis máxima evaluada sin efectos dañinos' },
          { id: 'r2_b', left: 'LOAEL', right: 'Dosis más baja con primeros síntomas leves' },
          { id: 'r2_c', left: 'DL50', right: 'Dosis única que mata al 50% de la población' },
          { id: 'r2_d', left: 'IDA', right: 'Ingesta diaria segura para toda la vida' }
        ],
        explanation: 'NOAEL = sin efecto adverso; LOAEL = mínimo efecto adverso; DL50 = dosis letal media; IDA = ingesta diaria admisible.',
        points: 4
      },
      {
        id: 'tox_23',
        type: 'relacionar',
        topic: 'Ordenamiento por DL50 (Actividad 4)',
        question: 'Ordena las cinco sustancias de MENOR a MAYOR toxicidad aguda según su DL50 oral (1 = Menos tóxica, 5 = Más tóxica):',
        pairs: [
          { id: 'r3_a', left: 'Cloruro de sodio (DL50 = 3000 mg/kg)', right: '1 (Menos tóxica)' },
          { id: 'r3_b', left: 'Solanina (DL50 = 590 mg/kg)', right: '2' },
          { id: 'r3_c', left: 'Ocratoxina A (DL50 = 20 mg/kg)', right: '3' },
          { id: 'r3_d', left: 'Aflatoxina B1 (DL50 = 0.5 mg/kg)', right: '4' },
          { id: 'r3_e', left: 'Tetrodotoxina (DL50 = 0.01 mg/kg)', right: '5 (Más tóxica)' }
        ],
        explanation: 'A menor valor numérico de DL50, mayor potencia tóxica aguda: NaCl (1) < Solanina (2) < Ocratoxina A (3) < Aflatoxina B1 (4) < Tetrodotoxina (5).',
        points: 4
      },

      // 7 EJERCICIOS DE CÁLCULO (4 pts c/u = 28 pts; respuestas enteras sin unidades)
      {
        id: 'tox_24',
        type: 'abierta',
        topic: 'Cálculo 1: Curva Dosis-Respuesta (IDA)',
        question: 'Cálculo 1: En un ensayo toxicológico de un antioxidante para aceites, las ratas no presentaron efectos a 300 mg/kg/día (dosis máxima sin alteraciones), mostraron enzimas hepáticas elevadas a 600 mg/kg/día y murió el 50% a 1800 mg/kg/día. Calcula la Ingesta Diaria Admisible (IDA) en mg/kg/día aplicando el factor de seguridad de 100. (Escribe solo el número entero, sin unidades).',
        formula: 'IDA = NOAEL / 100',
        referenceAnswer: '3',
        explanation: 'El NOAEL es 300 mg/kg/día; dividiendo entre el factor de seguridad 100: IDA = 300 / 100 = 3 mg/kg/día.',
        points: 4
      },
      {
        id: 'tox_25',
        type: 'abierta',
        topic: 'Cálculo 2: Límite Diario por Peso',
        question: 'Cálculo 2: Si un aditivo alimentario tiene una IDA de 4 mg/kg/día, ¿cuántos miligramos máximos al día puede consumir un adulto de 70 kg sin rebasar su IDA? (Escribe solo el número entero, sin unidades).',
        formula: 'Consumo máximo (mg/día) = IDA × Peso (kg)',
        referenceAnswer: '280',
        explanation: '4 mg/kg/día × 70 kg = 280 mg/día.',
        points: 4
      },
      {
        id: 'tox_26',
        type: 'abierta',
        topic: 'Cálculo 3: Solanina Total',
        question: 'Cálculo 3: Un joven de 60 kg prepara un platillo con 300 g (0.3 kg) de papas verdes cuyo análisis indica 400 mg de solanina por kilogramo (400 mg/kg). ¿Cuántos miligramos totales de solanina ingirió? (Escribe solo el número entero, sin unidades).',
        formula: 'Tóxico ingerido (mg) = Concentración (mg/kg) × Cantidad consumida (kg)',
        referenceAnswer: '120',
        explanation: '400 mg/kg × 0.3 kg = 120 mg de solanina.',
        points: 4
      },
      {
        id: 'tox_27',
        type: 'abierta',
        topic: 'Cálculo 4: Dosis de Solanina por Peso',
        question: 'Cálculo 4: Con los datos del problema anterior (el joven pesa 60 kg e ingirió 120 mg de solanina), ¿cuál fue la dosis recibida por kilogramo de peso corporal en mg/kg? (Escribe solo el número entero, sin unidades).',
        formula: 'Dosis recibida (mg/kg) = Cantidad total ingerida (mg) / Peso (kg)',
        referenceAnswer: '2',
        explanation: '120 mg / 60 kg = 2 mg/kg (igualando el LOAEL de la solanina).',
        points: 4
      },
      {
        id: 'tox_28',
        type: 'abierta',
        topic: 'Cálculo 5: Patulina en Jugo Artesanal',
        question: 'Cálculo 5: Una niña de 20 kg bebe 500 mL (0.5 L) de jugo de manzana artesanal contaminado con 120 µg/L de patulina. ¿Cuántos microgramos (µg) totales de patulina consumió? (Escribe solo el número entero, sin unidades).',
        formula: 'Tóxico ingerido (µg) = Concentración (µg/L) × Volumen consumido (L)',
        referenceAnswer: '60',
        explanation: '120 µg/L × 0.5 L = 60 µg de patulina.',
        points: 4
      },
      {
        id: 'tox_29',
        type: 'abierta',
        topic: 'Cálculo 6: Cafeína en Bebidas Energéticas',
        question: 'Cálculo 6: Una estudiante de 50 kg consume 2 latas de bebida energética durante la noche; cada lata aporta 200 mg de cafeína. ¿Qué dosis total por kilogramo de peso corporal recibió en mg/kg? (Escribe solo el número entero, sin unidades).',
        formula: 'Dosis (mg/kg) = (Latas × mg/lata) / Peso (kg)',
        referenceAnswer: '8',
        explanation: '(2 × 200 mg) / 50 kg = 400 mg / 50 kg = 8 mg/kg (superando el LOAEL de 6 mg/kg).',
        points: 4
      },
      {
        id: 'tox_30',
        type: 'abierta',
        topic: 'Cálculo 7: Metilmercurio en Tiburón',
        question: 'Cálculo 7: Un deportista de 75 kg consume 250 g (0.25 kg) de filete de tiburón que contiene 1,200 µg/kg de metilmercurio (1.2 mg/kg). ¿Cuál es la dosis recibida por kilogramo de peso en µg/kg? (Escribe solo el número entero, sin unidades).',
        formula: 'Dosis (µg/kg) = (Concentración (µg/kg) × Cantidad (kg)) / Peso (kg)',
        referenceAnswer: '4',
        explanation: '(1,200 µg/kg × 0.25 kg) / 75 kg = 300 µg / 75 kg = 4 µg/kg (0.004 mg/kg).',
        points: 4
      }
    ],
    durationMinutes: 60,
    createdAt: Date.now(),
    updatedAt: Date.now()
  },
  {
    id: 'exam_extraordinario_analisis_alimentos',
    title: 'Extraordinario Análisis de Alimentos',
    description: '15 preguntas teóricas de opción múltiple (45 pts) + 3 ejercicios prácticos numéricos abiertos (60 pts). Total: 105 pts.',
    questions: [
      {
        id: 'eaa_1',
        type: 'opcion_multiple',
        topic: 'Fundamentos de Análisis',
        question: 'Tipo de análisis cuyo objetivo principal es identificar la presencia o ausencia de componentes, sustancias o grupos funcionales en una muestra alimentaria, sin determinar su cantidad exacta:',
        options: ['Análisis cuantitativo', 'Análisis cualitativo', 'Gravimetría', 'Volumetría'],
        correctAnswer: 1,
        explanation: 'El análisis cualitativo determina qué sustancias están presentes en la muestra, sin cuantificar su proporción.',
        points: 3
      },
      {
        id: 'eaa_2',
        type: 'opcion_multiple',
        topic: 'Fundamentos de Análisis',
        question: 'Tipo de análisis enfocado en determinar la concentración, proporción o cantidad exacta de un analito o nutriente presente en un alimento:',
        options: ['Análisis cualitativo', 'Análisis cuantitativo', 'Butirómetro', 'pH'],
        correctAnswer: 1,
        explanation: 'El análisis cuantitativo mide con precisión la cantidad o concentración de los componentes presentes.',
        points: 3
      },
      {
        id: 'eaa_3',
        type: 'opcion_multiple',
        topic: 'Macromoléculas',
        question: 'Macromoléculas formadas por cadenas de aminoácidos esenciales y no esenciales, fundamentales para la estructura, función enzimática y valor nutricional de los alimentos:',
        options: ['Carbohidratos', 'Azúcares reductores', 'Proteínas', 'Acidez en bebidas'],
        correctAnswer: 2,
        explanation: 'Las proteínas son polímeros de aminoácidos unidos por enlaces peptídicos.',
        points: 3
      },
      {
        id: 'eaa_4',
        type: 'opcion_multiple',
        topic: 'Macromoléculas',
        question: 'Biomoléculas compuestas principalmente por carbono, hidrógeno y oxígeno, que constituyen la principal fuente de energía en la dieta (incluyendo monosacáridos, disacáridos y polisacáridos):',
        options: ['Proteínas', 'Carbohidratos', 'Métodos instrumentales', 'Gravimetría'],
        correctAnswer: 1,
        explanation: 'Los carbohidratos aportan energía inmediata y de reserva en la alimentación.',
        points: 3
      },
      {
        id: 'eaa_5',
        type: 'opcion_multiple',
        topic: 'Carbohidratos',
        question: 'Monosacáridos y algunos disacáridos (como glucosa, fructosa, lactosa o maltosa) que poseen un grupo carbonilo libre capaz de reducir agentes oxidantes en medio alcalino:',
        options: ['Proteínas', 'Carbohidratos', 'Azúcares reductores', 'pH'],
        correctAnswer: 2,
        explanation: 'Los azúcares reductores tienen un grupo aldehído o cetona libre capaz de ceder electrones a reactivos oxidantes.',
        points: 3
      },
      {
        id: 'eaa_6',
        type: 'opcion_multiple',
        topic: 'Proteínas',
        question: 'Procedimiento clásico de referencia utilizado para determinar el contenido de nitrógeno total (y estimar el porcentaje de proteína cruda) mediante digestión con ácido sulfúrico, destilación y titulación:',
        options: ['Método Sorensen', 'Método Kjeldahl', 'Butirómetro', 'Método de Fehling'],
        correctAnswer: 1,
        explanation: 'El método Kjeldahl convierte el nitrógeno orgánico en sulfato de amonio para cuantificar proteínas totales.',
        points: 3
      },
      {
        id: 'eaa_7',
        type: 'opcion_multiple',
        topic: 'Control de Calidad',
        question: 'Parámetro fisicoquímico que mide la concentración total de ácidos orgánicos titulables presentes en jugos, refrescos, vinos o lácteos fermentados, influyendo en su sabor y conservación:',
        options: ['pH', 'Acidez en bebidas', 'Azúcares reductores', 'Butirómetro'],
        correctAnswer: 1,
        explanation: 'La acidez titulable cuantifica el total de ácidos orgánicos presentes mediante neutralización con una base.',
        points: 3
      },
      {
        id: 'eaa_8',
        type: 'opcion_multiple',
        topic: 'Lípidos',
        question: 'Instrumento de vidrio graduado especialmente diseñado para determinar el porcentaje de grasa (lípidos) en leche y productos lácteos mediante el método Gerber:',
        options: ['pH', 'Método Kjeldahl', 'Butirómetro', 'Volumetría'],
        correctAnswer: 2,
        explanation: 'El butirómetro permite leer directamente el porcentaje de grasa separada por centrifugación en el método Gerber.',
        points: 3
      },
      {
        id: 'eaa_9',
        type: 'opcion_multiple',
        topic: 'Proteínas y Aminoácidos',
        question: 'Técnica volumétrica (titulación con formol) que bloquea los grupos amino de los aminoácidos para permitir la cuantificación rápida de grupos carboxilo y estimar proteínas o aminoácidos libres:',
        options: ['Método Kjeldahl', 'Método Sorensen', 'Gravimetría', 'Métodos instrumentales'],
        correctAnswer: 1,
        explanation: 'El método de Sorensen (titulación con formol) bloquea el grupo amino para titular el grupo carboxilo con NaOH.',
        points: 3
      },
      {
        id: 'eaa_10',
        type: 'opcion_multiple',
        topic: 'Fisicoquímica',
        question: 'Escala logarítmica que expresa el grado de acidez o alcalinidad real (actividad de iones hidrógeno H⁺) de un alimento o solución acuosa:',
        options: ['Acidez en bebidas', 'Volumetría', 'pH', 'Análisis cualitativo'],
        correctAnswer: 2,
        explanation: 'El pH se define como -log[H⁺] e indica la acidez activa del medio.',
        points: 3
      },
      {
        id: 'eaa_11',
        type: 'opcion_multiple',
        topic: 'Métodos Clásicos',
        question: 'Técnica de análisis cuantitativo que consiste en medir con precisión el volumen de una solución patrón de concentración conocida necesario para reaccionar completamente con el analito (titulación):',
        options: ['Gravimetría', 'Volumetría', 'Análisis cualitativo', 'Métodos instrumentales'],
        correctAnswer: 1,
        explanation: 'La volumetría determina la concentración de un analito midiendo el volumen gastado de titulante valorado.',
        points: 3
      },
      {
        id: 'eaa_12',
        type: 'opcion_multiple',
        topic: 'Métodos Clásicos',
        question: 'Técnica clásica de análisis cuantitativo basada en la separación del analito (por precipitación, volatilización o secado) y la medición exacta de su masa en balanza analítica (ej. determinación de humedad o cenizas):',
        options: ['Volumetría', 'Butirómetro', 'Gravimetría', 'Método Sorensen'],
        correctAnswer: 2,
        explanation: 'La gravimetría cuantifica el componente de interés a partir de la diferencia o medición directa de masa.',
        points: 3
      },
      {
        id: 'eaa_13',
        type: 'opcion_multiple',
        topic: 'Análisis Avanzado',
        question: 'Conjunto de técnicas analíticas modernas que emplean equipos electrónicos u ópticos (como espectrofotometría, cromatografía HPLC/GC o potenciometría) para analizar componentes alimentarios con alta sensibilidad:',
        options: ['Análisis cualitativo', 'Gravimetría', 'Volumetría', 'Métodos instrumentales'],
        correctAnswer: 3,
        explanation: 'Los métodos instrumentales utilizan señales físicas o fisicoquímicas medidas por instrumentos especializados.',
        points: 3
      },
      {
        id: 'eaa_14',
        type: 'opcion_multiple',
        topic: 'Carbohidratos',
        question: 'Ensayo clásico basado en la reducción de iones cúpricos (Cu²⁺, color azul) a óxido cuproso (Cu₂O, precipitado rojo ladrillo) en medio alcalino caliente para identificar o cuantificar azúcares reductores:',
        options: ['Método Kjeldahl', 'Método Sorensen', 'Método de Fehling', 'Gravimetría'],
        correctAnswer: 2,
        explanation: 'El reactivo de Fehling oxida al azúcar reductor formando un precipitado característico de óxido cuproso rojo ladrillo.',
        points: 3
      },
      {
        id: 'eaa_15',
        type: 'opcion_multiple',
        topic: 'Análisis Instrumental',
        question: 'Gráfico y modelo matemático obtenido al medir la respuesta de un equipo o método frente a soluciones estándar de concentración conocida, utilizado para interpolar y calcular la concentración de una muestra problema:',
        options: ['Butirómetro', 'Volumetría', 'Análisis cualitativo', 'Curva de calibración'],
        correctAnswer: 3,
        explanation: 'La curva de calibración relaciona la señal instrumental con concentraciones patrón conocidas mediante regresión.',
        points: 3
      },
      {
        id: 'eaa_16',
        type: 'abierta',
        topic: 'Titulación Ácido-Base 1:1',
        question: 'Se titulan 25 mL de una solución de ácido clorhídrico (HCl) de concentración desconocida con hidróxido de sodio (NaOH) 2 N (relación estequiométrica 1:1), consumiéndose 50 mL de NaOH para alcanzar el punto de equivalencia. ¿Cuál es la normalidad (N) de la solución de HCl? (Escribe únicamente el número entero, sin unidades).',
        formula: 'HCl + NaOH → NaCl + H₂O   |   N₁ · V₁ = N₂ · V₂',
        referenceAnswer: '4',
        explanation: 'Aplicando N₁·V₁ = N₂·V₂: N₁ = (2 N × 50 mL) / 25 mL = 4.',
        points: 20
      },
      {
        id: 'eaa_17',
        type: 'abierta',
        topic: 'Preparación de Soluciones con Pureza',
        question: 'Se desea preparar 500 mL de una solución 2 M de hidróxido de sodio (NaOH, PM = 40 g/mol). Si en el laboratorio se dispone de NaOH sólido con una pureza del 80%, ¿cuántos gramos de este reactivo impuro se deben pesar? (Escribe únicamente el número entero, sin unidades).',
        formula: 'm_puro = M · V(L) · PM   |   m_impuro = m_puro / (%pureza / 100)',
        referenceAnswer: '50',
        explanation: 'Se requieren 2 mol/L × 0.5 L × 40 g/mol = 40 g de NaOH puro. Al 80% de pureza: 40 / 0.80 = 50 g.',
        points: 20
      },
      {
        id: 'eaa_18',
        type: 'abierta',
        topic: 'Titulación 3:1 y Porcentaje de Acidez',
        question: 'En el laboratorio de control de calidad se analiza una muestra de jugo de limón comercial para determinar su acidez titulable expresada como ácido cítrico (C₆H₈O₇, PM = 192 g/mol). Para ello, se pesan exactamente 16 g de jugo en un matraz Erlenmeyer, se diluyen con agua destilada libre de CO₂ y se agregan 3 gotas de fenolftaleína como indicador. Al titular con una solución valorada de NaOH 0.5 N desde la bureta hasta obtener un viraje rosa tenue persistente durante 30 segundos, se observa un gasto de 25 mL de NaOH. Con base en la ecuación balanceada, ¿cuál es el porcentaje de acidez de la muestra? (Escribe únicamente el número entero, sin unidades).',
        formula: 'C₆H₈O₇ + 3 NaOH → Na₃C₆H₅O₇ + 3 H₂O   |   % Acidez = [ (V_NaOH · N_NaOH · meq_ácido) / m_muestra ] × 100   (meq_ácido = PM / (n_eq · 1000))',
        referenceAnswer: '5',
        explanation: 'Con relación 3:1, PEq = 192/3 = 64 g/eq (0.064 g/meq). % Acidez = [(25 mL × 0.5 N × 0.064) / 16 g] × 100 = (0.8 / 16) × 100 = 5%.',
        points: 20
      }
    ],
    durationMinutes: 45,
    createdAt: Date.now() - 86400000 * 4,
    updatedAt: Date.now() - 86400000 * 4
  },
  {
    id: 'exam_quimica_multi_reactivo',
    title: 'Examen Multi-Reactivo: Enlaces, V/F, Relacionar y Desarrollo',
    description: 'Evaluación integral combinada: Opción Múltiple, Verdadero/Falso, Relacionar Columnas y Pregunta Abierta.',
    questions: [
      {
        id: 'multi_1',
        type: 'opcion_multiple',
        topic: 'Enlaces Químicos',
        question: '¿Qué tipo de enlace químico se forma entre un metal y un no metal debido a una gran diferencia de electronegatividad?',
        imageUrl: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&auto=format&fit=crop&q=80',
        formula: 'Na⁺ + Cl⁻ → NaCl',
        options: [
          'Enlace Covalente Polar',
          'Enlace Iónico (Electrovalente)',
          'Enlace Metálico',
          'Enlace Covalente No Polar'
        ],
        correctAnswer: 1,
        explanation: 'El enlace iónico resulta de la transferencia completa de electrones del metal al no metal, formándose iones unidos electrostáticamente.',
        points: 25
      },
      {
        id: 'multi_2',
        type: 'verdadero_falso',
        topic: 'Geometría Molecular',
        question: 'El agua (H₂O) es una molécula polar debido a la diferencia de electronegatividad entre el oxígeno y el hidrógeno, y a su geometría molecular angular.',
        formula: 'μ_neto ≠ 0 D (θ ≈ 104.5°)',
        options: ['Verdadero', 'Falso'],
        correctAnswer: 0,
        explanation: 'Verdadero: La geometría angular evita que los momentos dipolares de los enlaces O-H se cancelen, generando un momento dipolar neto permanente.',
        points: 25
      },
      {
        id: 'multi_3',
        type: 'relacionar',
        topic: 'Nomenclatura y Funciones Inorgánicas',
        question: 'Relaciona cada fórmula química con su función inorgánica correspondiente:',
        pairs: [
          { id: 'p1', left: 'HCl', right: 'Ácido Hidrácido' },
          { id: 'p2', left: 'NaOH', right: 'Base o Hidróxido' },
          { id: 'p3', left: 'NaCl', right: 'Sal Haloidea Binaria' },
          { id: 'p4', left: 'H₂SO₄', right: 'Ácido Oxácido' }
        ],
        explanation: 'Cada sustancia se clasifica por su grupo funcional: H con no metal (hidrácido), OH (hidróxido), metal con no metal (sal haloidea) y H con no metal y O (oxácido).',
        points: 25
      },
      {
        id: 'multi_4',
        type: 'abierta',
        topic: 'Equilibrio Químico',
        question: 'Explica el Principio de Le Chatelier y cómo responde un sistema en equilibrio químico gaseoso cuando se incrementa la presión externa.',
        referenceAnswer: 'El Principio de Le Chatelier postula que si un sistema en equilibrio es perturbado, reaccionará desplazándose en el sentido que contrarreste la perturbación. Al aumentar la presión, el equilibrio se desplazará hacia el lado con menor número de moles gaseosos para reducir el volumen.',
        explanation: 'Se califica la comprensión del desplazamiento hacia menor volumen molar y la respuesta compensatoria del equilibrio dinámico.',
        points: 25
      }
    ],
    durationMinutes: 20,
    createdAt: Date.now() - 86400000 * 3,
    updatedAt: Date.now() - 86400000 * 3
  },
  {
    id: 'exam_quimica_general',
    title: 'Examen de Química General (Enlaces y Reacciones)',
    description: 'Evaluación de enlaces químicos, clasificación de compuestos, estequiometría y pH.',
    questions: CHEMISTRY_QUESTIONS,
    durationMinutes: 20,
    createdAt: Date.now() - 86400000 * 2,
    updatedAt: Date.now() - 86400000 * 2
  },
  {
    id: 'exam_estequiometria',
    title: 'Examen Parcial: Estequiometría y Balanceo',
    description: 'Preguntas de opción múltiple sobre moles, número de Avogadro y masa molar.',
    questions: [
      {
        id: 'esteq_1',
        type: 'opcion_multiple',
        topic: 'Concepto de Mol',
        question: '¿Cuántas partículas elementales (átomos o moléculas) contiene exactamente 1 mol de cualquier sustancia según el número de Avogadro?',
        formula: 'N_A ≈ 6.022 × 10²³ partículas/mol',
        options: [
          '6.022 × 10²³ partículas',
          '3.00 × 10⁸ partículas',
          '1.602 × 10⁻¹⁹ partículas',
          '9.81 × 10¹² partículas'
        ],
        correctAnswer: 0,
        explanation: 'El número de Avogadro (6.022 × 10²³) define el número de entidades en un mol de sustancia.',
        points: 25
      },
      {
        id: 'esteq_2',
        type: 'opcion_multiple',
        topic: 'Masa Molar',
        question: '¿Cuál es la masa molar del agua (H₂O) considerando las masas atómicas aproximadas H = 1 g/mol y O = 16 g/mol?',
        formula: 'M(H₂O) = 2(1) + 16',
        options: [
          '17 g/mol',
          '18 g/mol',
          '20 g/mol',
          '34 g/mol'
        ],
        correctAnswer: 1,
        explanation: '2 × 1 g/mol (Hidrógeno) + 16 g/mol (Oxígeno) = 18 g/mol.',
        points: 25
      },
      {
        id: 'esteq_3',
        type: 'opcion_multiple',
        topic: 'Reactivo Limitante',
        question: '¿Cómo se define el reactivo limitante en una reacción estequiométrica?',
        options: [
          'El reactivo que se encuentra en mayor cantidad de masa en la mezcla',
          'El reactivo que se consume primero por completo y determina la cantidad máxima de producto formado',
          'El reactivo más costoso del proceso químico',
          'El reactivo que sobra al finalizar la reacción'
        ],
        correctAnswer: 1,
        explanation: 'El reactivo limitante se agota primero, limitando la cantidad teórica de producto que se puede obtener.',
        points: 25
      },
      {
        id: 'esteq_4',
        type: 'opcion_multiple',
        topic: 'Rendimiento Porcentual',
        question: 'Si el rendimiento teórico de una síntesis es 50 g pero en el laboratorio se obtienen 40 g reales, ¿cuál es el porcentaje de rendimiento?',
        formula: '% Rendimiento = (Rendimiento Real / Rendimiento Teórico) × 100',
        options: [
          '90%',
          '80%',
          '75%',
          '65%'
        ],
        correctAnswer: 1,
        explanation: '(40 g / 50 g) × 100 = 80% de rendimiento porcentual.',
        points: 25
      }
    ],
    durationMinutes: 25,
    createdAt: Date.now() - 86400000,
    updatedAt: Date.now() - 86400000
  },
  {
    id: 'exam_termoquimica',
    title: 'Examen Rápido: Termoquímica y Cinética Química',
    description: 'Reactivos de opción múltiple sobre entalpía, energía de activación y catalizadores.',
    questions: [
      {
        id: 'termo_1',
        type: 'opcion_multiple',
        topic: 'Termodinámica Química',
        question: '¿Cómo se clasifica un proceso químico en el cual el sistema absorbe calor de sus alrededores (ΔH > 0)?',
        options: [
          'Reacción Exotérmica',
          'Reacción Endotérmica',
          'Reacción Isobárica espontánea',
          'Reacción Adiabática'
        ],
        correctAnswer: 1,
        explanation: 'En las reacciones endotérmicas se absorbe calor del entorno, por lo que la entalpía de los productos es mayor que la de los reactivos (ΔH > 0).',
        points: 25
      },
      {
        id: 'termo_2',
        type: 'opcion_multiple',
        topic: 'Cinética Química',
        question: '¿Cuál es la función principal de un catalizador en una reacción química?',
        options: [
          'Aumentar la masa final de los productos',
          'Disminuir la energía de activación, aumentando la velocidad de reacción sin consumirse',
          'Detener totalmente la reacción para evitar explosiones',
          'Modificar el estado de equilibrio termodinámico permanente'
        ],
        correctAnswer: 1,
        explanation: 'Un catalizador proporciona un camino alternativo con menor energía de activación, acelerando la velocidad tanto directa como inversa.',
        points: 25
      },
      {
        id: 'termo_3',
        type: 'opcion_multiple',
        topic: 'Factores de Velocidad',
        question: '¿Por qué aumentar la temperatura generalmente incrementa la velocidad de una reacción química?',
        options: [
          'Porque destruye las moléculas reactantes inmediatamente',
          'Porque incrementa la energía cinética de las moléculas y la frecuencia de choques eficaces',
          'Porque disminuye la presión osmótica de los reactivos',
          'Porque cambia la identidad de los elementos'
        ],
        correctAnswer: 1,
        explanation: 'Mayor temperatura incrementa la energía cinética promedio de las partículas, aumentando la fracción de choques con energía superior a la de activación.',
        points: 25
      },
      {
        id: 'termo_4',
        type: 'opcion_multiple',
        topic: 'Equilibrio Químico',
        question: 'De acuerdo con el Principio de Le Châtelier, si se incrementa la presión en un sistema gaseoso en equilibrio, ¿hacia dónde se desplazará el equilibrio?',
        options: [
          'Hacia el lado que contenga el menor número de moles de gas',
          'Hacia el lado con mayor número de moles de gas',
          'El equilibrio nunca se perturba ante cambios de presión',
          'Hacia la descomposición total de los productos'
        ],
        correctAnswer: 0,
        explanation: 'El sistema contrarresta el aumento de presión desplazándose en el sentido que ocupe menor volumen gaseoso (menor número de moles de gas).',
        points: 25
      }
    ],
    durationMinutes: 15,
    createdAt: Date.now() - 3600000 * 5,
    updatedAt: Date.now() - 3600000 * 5
  }
];

export const TOTAL_EXAM_POINTS = CHEMISTRY_QUESTIONS.reduce((acc, q) => acc + q.points, 0);

