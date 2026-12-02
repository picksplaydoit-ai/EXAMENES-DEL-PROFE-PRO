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

