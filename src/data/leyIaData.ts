export type RiskLevel = "prohibited" | "high" | "acceptable";

export interface Principle {
  id: string;
  code: string;
  title: string;
  summary: string;
  example: string;
}

export interface RiskTier {
  level: RiskLevel;
  label: string;
  badgeClass: string;
  definition: string;
  examples: string[];
  obligations: string[];
}

export interface ComplianceControl {
  id: string;
  domain: "Gobernanza" | "Riesgos y Datos" | "Transparencia y Supervisión" | "Seguridad y Trazabilidad";
  title: string;
  reference: string;
  weight: number;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  reference: string;
}

export interface TimelineEvent {
  date: string;
  title: string;
  detail: string;
}

export interface SectorTimeline {
  sector: string;
  years: number;
  priority: "Alta" | "Media" | "Gradual";
}

export const KEY_METRICS = [
  { label: "Norma marco", value: "Ley 31814", note: "Promulgada en 2023 para promover IA responsable." },
  { label: "Reglamento", value: "D.S. 115-2025", note: "6 Títulos, 36 artículos y 6 disp. complementarias." },
  { label: "Clasificación", value: "3 niveles", note: "Indebidos (prohibidos), alto riesgo y aceptables." },
  { label: "Vigencia general", value: "90 días hábiles", note: "Desde publicación del reglamento (sep. 2025)." },
];

export const REGULATORY_TIMELINE: TimelineEvent[] = [
  {
    date: "Jul 2023",
    title: "Promulgación de la Ley N.° 31814",
    detail: "Establece el marco para promover el uso de la IA en favor del desarrollo económico y social bajo rectoría de la PCM.",
  },
  {
    date: "9 Sep 2025",
    title: "Publicación del D.S. N.° 115-2025-PCM",
    detail: "Aprueba el Reglamento (6 títulos, 36 artículos) con enfoque basado en riesgos y principios éticos.",
  },
  {
    date: "Ene 2026",
    title: "Entrada en vigor general",
    detail: "Se cumple el plazo de 90 días hábiles; la SGTD de la PCM dispone de 180 días hábiles para guías éticas.",
  },
  {
    date: "2026–2029",
    title: "Adecuación sectorial escalonada",
    detail: "Ventanas progresivas de 1 a 4 años según criticidad sectorial, con facilidades para MIPYMES y sandboxes (PRODUCE).",
  },
];

export const PRINCIPLES: Principle[] = [
  {
    id: "no-discriminacion",
    code: "P01",
    title: "No discriminación",
    summary: "Obliga a prevenir, mitigar y corregir sesgos o resultados discriminatorios en cualquier fase del sistema de IA (Art. 7, lit. a).",
    example: "Auditar un modelo de evaluación crediticia o de selección de personal para evitar penalizaciones injustas por zona geográfica o género.",
  },
  {
    id: "privacidad-datos",
    code: "P02",
    title: "Privacidad de los datos personales",
    summary: "Exige el cumplimiento estricto de la Ley N.° 29733 al entrenar, validar o consultar sistemas de IA (Art. 7, lit. b).",
    example: "Anonimizar datos de clientes antes de procesarlos con modelos externos y contar con consentimiento válido.",
  },
  {
    id: "derechos-fundamentales",
    code: "P03",
    title: "Protección de derechos fundamentales",
    summary: "Prioriza la dignidad humana, la libertad y los derechos constitucionales frente al despliegue tecnológico (Art. 7, lit. c).",
    example: "Evaluar antes del lanzamiento si una automatización puede vulnerar el debido proceso, la intimidad o el acceso a servicios básicos.",
  },
  {
    id: "propiedad-intelectual",
    code: "P04",
    title: "Respeto del derecho de autor y derechos conexos",
    summary: "Salvaguarda los derechos morales y patrimoniales durante el entrenamiento, diseño y uso de IA (Art. 7, lit. d).",
    example: "Verificar licencias de datasets y evitar reproducir obras protegidas sin autorización.",
  },
  {
    id: "seguridad-proporcionalidad",
    code: "P05",
    title: "Seguridad, proporcionalidad y fiabilidad",
    summary: "Busca sistemas robustos, seguros y proporcionales a su impacto potencial (Art. 7, lit. e).",
    example: "Aplicar pruebas de seguridad contra manipulación de prompts, fugas de datos y fallos operativos.",
  },
  {
    id: "sensibilizacion-educacion",
    code: "P06",
    title: "Sensibilización y educación en IA",
    summary: "Promueve alfabetización digital y comprensión ciudadana sobre beneficios y riesgos de la IA (Art. 7, lit. f).",
    example: "Capacitar al equipo interno sobre límites de los modelos generativos antes de habilitarlos en atención al público.",
  },
  {
    id: "sostenibilidad",
    code: "P07",
    title: "Sostenibilidad",
    summary: "Impulsa soluciones de IA responsables con el medio ambiente y el desarrollo sostenible (Art. 7, lit. g).",
    example: "Elegir modelos proporcionados a la tarea para reducir consumo energético innecesario en inferencia y entrenamiento.",
  },
  {
    id: "supervision-humana",
    code: "P08",
    title: "Supervisión humana",
    summary: "Garantiza mecanismos efectivos de intervención y control humano en decisiones críticas (Art. 7, lit. h).",
    example: "Permitir que un analista revise y revoque un rechazo automático de crédito o una evaluación laboral.",
  },
  {
    id: "transparencia",
    code: "P09",
    title: "Transparencia",
    summary: "Exige informar de manera clara cuándo se interactúa con IA y hacer comprensible la lógica general (Art. 7, lit. i).",
    example: "Etiquetar de forma visible un asistente virtual de atención o un reporte generado con IA.",
  },
  {
    id: "rendicion-cuentas",
    code: "P10",
    title: "Rendición de cuentas",
    summary: "Asigna responsabilidades claras sobre los impactos derivados del diseño, despliegue y uso de IA (Art. 7, lit. j).",
    example: "Designar responsables por sistema y conservar documentación técnica por al menos 3 años en alto riesgo.",
  },
  {
    id: "desarrollo-etico",
    code: "P11",
    title: "Desarrollo ético para una IA responsable",
    summary: "Orienta el diseño tecnológico hacia valores éticos, integridad y beneficio social (Art. 7, lit. k).",
    example: "Documentar criterios éticos y no-objetivos desde la especificación antes de escribir código.",
  },
  {
    id: "estandares-riesgo",
    code: "P12",
    title: "Estándares de seguridad basados en riesgos",
    summary: "Gradúa controles técnicos y de gobernanza según el nivel de riesgo del sistema (Art. 7, lit. l).",
    example: "Exigir evaluación de impacto algorítmico y auditoría reforzada en sistemas de alto riesgo.",
  },
];

export const RISK_TIERS: RiskTier[] = [
  {
    level: "prohibited",
    label: "Uso indebido (Prohibido)",
    badgeClass: "badge-prohibited",
    definition: "Genera un impacto negativo, grave e irreversible en derechos fundamentales o bienestar social. Su uso está prohibido.",
    examples: [
      "Manipulación engañosa o subliminal de personas vulnerables.",
      "Puntuación o perfilado social masivo.",
      "Vigilancia biométrica remota en tiempo real sin excepción legal tasada.",
      "Inferencia discriminatoria de origen racial u otros datos sensibles sin base cualificada.",
    ],
    obligations: [
      "No desarrollar ni desplegar el sistema.",
      "Suspender inmediatamente si se detecta en operación.",
      "Documentar el análisis legal de prohibición.",
    ],
  },
  {
    level: "high",
    label: "Alto riesgo",
    badgeClass: "badge-high",
    definition: "Puede comprometer significativamente la vida, salud, seguridad, derechos laborales, acceso al crédito o dignidad humana.",
    examples: [
      "Evaluación crediticia y scoring financiero automatizado.",
      "Selección de personal, evaluación o despido automatizado.",
      "Sistemas críticos en salud, justicia, educación o infraestructura esencial.",
    ],
    obligations: [
      "Evaluación de impacto algorítmico y gestión continua de riesgos.",
      "Transparencia algorítmica y supervisión humana permanente.",
      "Conservar documentación técnica al menos por 3 años (sector privado).",
      "Controles de ciberseguridad y trazabilidad de decisiones.",
    ],
  },
  {
    level: "acceptable",
    label: "Riesgo aceptable (Mínimo)",
    badgeClass: "badge-acceptable",
    definition: "Aplicaciones cotidianas de bajo impacto sobre derechos fundamentales.",
    examples: [
      "Chatbots informativos de atención al cliente.",
      "Filtros básicos de spam o clasificación de correo.",
      "Herramientas internas de productividad o resúmenes.",
    ],
    obligations: [
      "Aplicar principios éticos generales y respeto a datos personales.",
      "Informar al usuario cuando interactúa directamente con IA.",
      "Mantener buenas prácticas básicas de seguridad.",
    ],
  },
];

export const COMPLIANCE_CONTROLS: ComplianceControl[] = [
  { id: "gov-1", domain: "Gobernanza", title: "Inventario actualizado de sistemas y proveedores de IA en uso.", reference: "D.S. 115-2025", weight: 10 },
  { id: "gov-2", domain: "Gobernanza", title: "Política interna de uso responsable de IA aprobada por dirección.", reference: "Accountability", weight: 8 },
  { id: "gov-3", domain: "Gobernanza", title: "Responsable designado para supervisión ética y regulatoria de IA.", reference: "Gobernanza", weight: 8 },
  { id: "risk-1", domain: "Riesgos y Datos", title: "Clasificación de cada sistema por nivel de riesgo (prohibido / alto / aceptable).", reference: "Enfoque de riesgos", weight: 10 },
  { id: "risk-2", domain: "Riesgos y Datos", title: "Evaluación de impacto algorítmico para casos de alto riesgo.", reference: "Alto riesgo", weight: 10 },
  { id: "risk-3", domain: "Riesgos y Datos", title: "Cumplimiento de la Ley N.° 29733 (datos personales y minimización).", reference: "Ley 29733", weight: 10 },
  { id: "trans-1", domain: "Transparencia y Supervisión", title: "Aviso o etiquetado visible cuando el usuario interactúa con IA.", reference: "Transparencia", weight: 8 },
  { id: "trans-2", domain: "Transparencia y Supervisión", title: "Supervisión humana efectiva en decisiones de crédito, RR. HH. o salud.", reference: "Supervisión humana", weight: 10 },
  { id: "trans-3", domain: "Transparencia y Supervisión", title: "Canal de reclamo o impugnación para usuarios afectados.", reference: "Derechos", weight: 6 },
  { id: "sec-1", domain: "Seguridad y Trazabilidad", title: "Pruebas de ciberseguridad y mitigación de sesgos antes de producción.", reference: "Robustez", weight: 8 },
  { id: "sec-2", domain: "Seguridad y Trazabilidad", title: "Conservación de documentación técnica por mínimo 3 años (alto riesgo).", reference: "Trazabilidad", weight: 6 },
  { id: "sec-3", domain: "Seguridad y Trazabilidad", title: "Verificación de licencias y propiedad intelectual en datasets/modelos.", reference: "Propiedad intelectual", weight: 6 },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: "q1",
    question: "¿Qué entidad ejerce la rectoría general de la implementación de la Ley de IA en el Perú?",
    options: [
      "El Banco Central de Reserva del Perú (BCRP)",
      "La Presidencia del Consejo de Ministros (PCM) a través de la SGTD",
      "El Ministerio del Interior exclusivamente",
      "Indecopi como único regulador",
    ],
    correctIndex: 1,
    explanation: "La rectoría y supervisión general recae en la PCM, mediante la Secretaría de Gobierno y Transformación Digital (SGTD) y el Sistema Nacional de Transformación Digital.",
    reference: "Ley N.° 31814 / D.S. N.° 115-2025-PCM",
  },
  {
    id: "q2",
    question: "¿Cómo clasifica el D.S. N.° 115-2025-PCM los sistemas de IA según su riesgo?",
    options: [
      "Sin riesgo, medio y extremo",
      "Usos indebidos (prohibidos), alto riesgo y riesgo aceptable",
      "Públicos, privados y mixtos",
      "Solo bajo y crítico",
    ],
    correctIndex: 1,
    explanation: "El reglamento adopta tres categorías: usos indebidos/prohibidos, sistemas de alto riesgo y sistemas de riesgo aceptable (mínimo).",
    reference: "D.S. N.° 115-2025-PCM",
  },
  {
    id: "q3",
    question: "¿Por qué la evaluación crediticia automatizada es un caso emblemático de 'alto riesgo' en el Perú?",
    options: [
      "Porque siempre usa modelos de visión por computadora",
      "Porque puede generar exclusiones injustas agravadas por la informalidad y brechas de datos",
      "Porque está prohibida en todo el país",
      "Porque no requiere datos personales",
    ],
    correctIndex: 1,
    explanation: "El scoring crediticio automatizado afecta derechos económicos y acceso financiero, exigiendo controles de equidad, explicabilidad y supervisión humana.",
    reference: "D.S. N.° 115-2025-PCM · Alto riesgo",
  },
  {
    id: "q4",
    question: "¿Por cuántos años como mínimo debe el sector privado conservar la documentación de sistemas de alto riesgo?",
    options: ["6 meses", "1 año", "3 años", "10 años"],
    correctIndex: 2,
    explanation: "El reglamento establece un periodo mínimo de conservación documental de 3 años para sistemas de alto riesgo en el sector privado.",
    reference: "D.S. N.° 115-2025-PCM · Trazabilidad",
  },
  {
    id: "q5",
    question: "¿Cuál es el plazo general de entrada en vigor del D.S. N.° 115-2025-PCM tras su publicación?",
    options: ["30 días calendario", "90 días hábiles", "180 días hábiles", "2 años"],
    correctIndex: 1,
    explanation: "El reglamento entra en vigor a los 90 días hábiles de su publicación (9 de septiembre de 2025), hacia finales de enero de 2026.",
    reference: "D.S. N.° 115-2025-PCM · Vigencia",
  },
  {
    id: "q6",
    question: "¿Qué instrumento promueve el reglamento junto a PRODUCE para apoyar la innovación segura en startups y MIPYMES?",
    options: [
      "Impuestos adicionales a APIs",
      "Sandboxes regulatorios (entornos controlados de prueba)",
      "Prohibición de usar IA en empresas pequeñas",
      "Licencia obligatoria de código abierto",
    ],
    correctIndex: 1,
    explanation: "Los sandboxes regulatorios permiten probar soluciones innovadoras de IA en entornos controlados y supervisados.",
    reference: "D.S. N.° 115-2025-PCM · Innovación",
  },
  {
    id: "q7",
    question: "Si un chatbot de atención al cliente solo responde preguntas frecuentes comerciales, ¿qué nivel de riesgo tiene?",
    options: ["Prohibido", "Alto riesgo", "Riesgo aceptable (mínimo)", "Requiere autorización judicial"],
    correctIndex: 2,
    explanation: "Un chatbot informativo estándar cae en riesgo aceptable, manteniendo pautas de transparencia y protección de datos personales.",
    reference: "D.S. N.° 115-2025-PCM · Riesgo aceptable",
  },
  {
    id: "q8",
    question: "¿Qué norma peruana debe respetarse obligatoriamente al entrenar IA con datos de personas?",
    options: ["Ley N.° 29733 de Protección de Datos Personales", "Reglamento de Tránsito", "Código Aduanero", "Ninguna si la IA es extranjera"],
    correctIndex: 0,
    explanation: "El tratamiento de datos personales para entrenar o consultar IA debe cumplir la Ley N.° 29733.",
    reference: "Principio de Protección de Datos",
  },
  {
    id: "q9",
    question: "¿Cuál es el objetivo del principio de supervisión humana en sistemas de IA de alto riesgo?",
    options: [
      "Eliminar cualquier uso de software en empresas",
      "Garantizar intervención y validación humana efectiva en decisiones críticas",
      "Reemplazar al equipo legal por un chatbot",
      "Evitar documentar los modelos",
    ],
    correctIndex: 1,
    explanation: "El principio de supervisión humana asegura que una persona pueda revisar, entender y revertir decisiones críticas asistidas o automatizadas por IA.",
    reference: "D.S. N.° 115-2025-PCM · Supervisión humana",
  },
  {
    id: "q10",
    question: "¿Qué deben asegurar las organizaciones respecto a la transparencia cuando un usuario interactúa con un sistema de IA?",
    options: [
      "Ocultar que se trata de IA para mejorar la experiencia",
      "Informar de manera clara y visible que la interacción o contenido involucra IA",
      "Compartir el código fuente completo con cualquier usuario",
      "Solo avisar si el usuario lo solicita por carta notarial",
    ],
    correctIndex: 1,
    explanation: "La transparencia y explicabilidad exigen informar de forma clara cuando una persona interactúa con un sistema de IA o consume contenido generado por ella.",
    reference: "D.S. N.° 115-2025-PCM · Transparencia",
  },
];

export const SECTOR_TIMELINE: SectorTimeline[] = [
  { sector: "Sector público crítico", years: 1, priority: "Alta" },
  { sector: "Banca y crédito", years: 2, priority: "Alta" },
  { sector: "Salud y educación", years: 2, priority: "Alta" },
  { sector: "RR. HH. y servicios", years: 3, priority: "Media" },
  { sector: "MIPYMES / general", years: 4, priority: "Gradual" },
];
