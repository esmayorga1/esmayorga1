import type { ImageMetadata } from 'astro';
import profileImage from '../assets/edison-profile.png';
import ruidoImg from '../assets/proyecto-ruido-fusagasuga.png';
import hiperespectralImg from '../assets/proyecto-hiperespectral.png';
import igacOrtofotoImg from '../assets/proyecto-igac-ortofoto.png';
import vichadaPrediosImg from '../assets/proyecto-vichada-predios.png';
import cartografiaBaseImg from '../assets/proyecto-cartografia-base.png';

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  department?: string;
  period: string;
  exactDates: string;
  location: string;
  summary: string;
  highlights: string[];
  tags: string[];
  featured?: boolean;
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  location: string;
  status: 'Pendiente de título' | 'Graduado';
  area: 'Software' | 'Geoespacial' | 'Media Técnica';
  note?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  shortLabel: string;
  description: string;
  skills: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  category: 'Imágenes & Sensores' | 'Cartografía' | 'Automatización & IGAC' | 'Catastro';
  summary: string;
  details: string;
  deliverables: string[];
  technologies: string[];
  image: ImageMetadata;
  imageAlt: string;
  externalUrl?: string;
  externalLabel?: string;
  badge?: string;
}

export const profile = {
  fullName: 'Edison Sebastián Mayorga Cifuentes',
  shortName: 'Edison Mayorga',
  headline: 'Cartógrafo · Desarrollador de Aplicaciones Web y Móviles',
  tagline:
    'Combino más de 7 años de trayectoria en cartografía y validación de imágenes de dron, avión y satélite (IGAC y sector aéreo) con desarrollo de aplicaciones web/móviles. Desde 2026 hago parte del Grupo de Desarrollo e Innovación.',
  eyebrow: 'Cartografía · Desarrollo e Innovación · Ingeniería de Software',
  availability: 'Disponible para proyectos y oportunidades en Cartografía y Desarrollo de Software',
  location: 'Bogotá D.C., Colombia',
  coordinates: "4°36'35\"N · 74°04'54\"W",
  nationality: 'Colombiana',
  email: 'mayorga.sebas100@hotmail.com',
  phoneDisplay: '+57 311 584 3858',
  phoneRaw: '+573115843858',
  whatsappUrl: 'https://wa.me/573115843858?text=Hola%20Edison%2C%20vi%20tu%20hoja%20de%20vida%20y%20me%20gustar%C3%ADa%20conversar%20contigo.',
  githubUrl: 'https://github.com/esmayorga1',
  githubHandle: 'github.com/esmayorga1',
  avatar: profileImage,
  aboutParagraphs: [
    'Tecnólogo en Cartografía de la Universidad de Cundinamarca, Tecnólogo en Desarrollo de Aplicaciones Web y Móviles y egresado de Ingeniería de Software en la Fundación Universitaria Ucompensar (materias y proyecto de grado culminados, pendiente de titulación).',
    'Cuento con experiencia en producción, visualización, análisis y evaluación de calidad de imágenes adquiridas mediante dron, avión y satélite, participando en validaciones técnicas bajo especificaciones y rendimientos del Instituto Geográfico Agustín Codazzi (IGAC).',
    'Desde 2026 hago parte del Grupo de Desarrollo e Innovación, integrando mi experiencia cartográfica con programación de scripts, mapas interactivos, desarrollo web/móvil (Python, JavaScript, PHP), bases de datos relacionales (PostgreSQL, MySQL y Oracle) y el uso de herramientas de inteligencia artificial y creación de agentes propios para optimizar flujos de trabajo.',
  ],
  metrics: [
    { value: '+8 años', label: 'Experiencia profesional', detail: 'IGAC & sector aéreo (2018–2026)' },
    { value: '2026', label: 'Desarrollo e Innovación', detail: 'Integrante actual del grupo en IGAC' },
    { value: '3 títulos', label: 'Formación multidisciplinar', detail: 'Cartografía + Desarrollo de Software' },
    { value: 'Geo + Dev', label: 'Perfil híbrido integral', detail: 'Cartografía, Datos y Desarrollo Web' },
  ],
};

export const experiences: ExperienceItem[] = [
  {
    id: 'igac-2026',
    role: 'Integrante - Grupo de Desarrollo e Innovación',
    company: 'Instituto Geográfico Agustín Codazzi (IGAC)',
    department: 'Grupo de Desarrollo e Innovación',
    period: 'Ene 2026 - Actualidad',
    exactDates: '27/01/2026 - Actualidad',
    location: 'Bogotá D.C., Colombia',
    summary:
      'Miembro del Grupo de Desarrollo e Innovación desde el 27/01/2026, contribuyendo al desarrollo de soluciones tecnológicas, automatización de procesos y herramientas de software aplicadas a los flujos técnicos del instituto.',
    highlights: [
      'Participación en proyectos de desarrollo de software e innovación tecnológica para optimizar procesos técnicos y operativos.',
      'Desarrollo de scripts, automatizaciones y soluciones web integrando bases de datos y datos geográficos.',
      'Aplicación de herramientas de inteligencia artificial y creación de agentes personalizados para agilizar el desarrollo y los flujos de trabajo.',
      'Aporte transversal uniendo la experiencia operativa en cartografía e imágenes con prácticas de ingeniería de software.',
    ],
    tags: ['Desarrollo e Innovación', 'Agentes de IA', 'Python', 'Desarrollo Web', 'Automatización', 'Bases de Datos', 'IGAC'],
    featured: true,
  },
  {
    id: 'igac-2025',
    role: 'Contratista - Evaluación y Procesamiento de Imágenes Geoespaciales',
    company: 'Instituto Geográfico Agustín Codazzi (IGAC)',
    department: 'Subdirección Cartográfica y Geodésica',
    period: 'Ene 2025 – Nov 2025',
    exactDates: '31/01/2025 – 30/11/2025',
    location: 'Bogotá D.C., Colombia',
    summary:
      'Apoyo técnico y a la gestión para la evaluación y procesamiento de insumos e imágenes adquiridas y gestionadas por el instituto para los proyectos estratégicos de la Subdirección Cartográfica y Geodésica.',
    highlights: [
      'Evaluación técnica rigurosa de insumos e imágenes de dron, avión y satélite conforme a especificaciones técnicas nacionales.',
      'Procesamiento de imágenes geoespaciales asegurando cumplimiento de métricas de calidad y rendimientos operativos.',
      'Articulación con equipos técnicos multidisciplinarios para garantizar entregables cartográficos confiables.',
    ],
    tags: ['Imágenes Dron/Avión/Satélite', 'Control de Calidad', 'ArcGIS / QGIS', 'ERDAS / Inpho', 'IGAC'],
  },
  {
    id: 'igac-2024',
    role: 'Contratista - Evaluación y Procesamiento de Insumos e Imágenes',
    company: 'Instituto Geográfico Agustín Codazzi (IGAC)',
    department: 'Subdirección Cartográfica y Geodésica',
    period: 'Ene 2024 – Dic 2024',
    exactDates: '26/01/2024 – 25/12/2024',
    location: 'Bogotá D.C., Colombia',
    summary:
      'Prestación de servicios para la evaluación de calidad y procesamiento de imágenes aéreas y satelitales adquiridas o gestionadas por el IGAC.',
    highlights: [
      'Verificación radiométrica, geométrica y temática de productos de sensores remotos (aéreos, satelitales y dron).',
      'Ejecución de flujos de procesamiento técnico cumpliendo estándares de precisión y rendimientos de la subdirección.',
      'Uso de modelos y scripts de automatización para agilizar validaciones espaciales repetitivas.',
    ],
    tags: ['Sensores Remotos', 'Validación Cartográfica', 'Python', 'ENVI / ERDAS', 'PostgreSQL'],
  },
  {
    id: 'igac-2023',
    role: 'Contratista - Producción Cartográfica y Geodésica',
    company: 'Instituto Geográfico Agustín Codazzi (IGAC)',
    department: 'Subdirección Cartográfica y Geodésica',
    period: 'Abr 2023 – Dic 2023',
    exactDates: '04/04/2023 – 03/08/2023 y 11/08/2023 – 29/12/2023',
    location: 'Bogotá D.C., Colombia',
    summary:
      'Ejecución de actividades de producción cartográfica y geodésica bajo especificaciones técnicas oficiales, apoyando la generación y validación de productos espaciales.',
    highlights: [
      'Producción y validación de capas cartográficas base y productos geodésicos conforme a normativa técnica del IGAC.',
      'Desarrollo de modelos de geoprocesamiento y scripts para automatización de controles de calidad espaciales.',
      'Mantenimiento y consulta de bases de datos espaciales y estructuración topológica de insumos.',
    ],
    tags: ['Cartografía Base', 'Geodesia', 'Modelos Geográficos', 'Python', 'Bases de Datos Espaciales'],
  },
  {
    id: 'igac-2021-2022',
    role: 'Contratista - Escaneo Fotogramétrico y Procesamiento de Aerofotografías',
    company: 'Instituto Geográfico Agustín Codazzi (IGAC)',
    department: 'Subdirección Cartográfica y Geodésica',
    period: 'May 2021 – Dic 2022',
    exactDates: '27/05/2021 – 30/12/2021 y 01/02/2022 – 20/12/2022',
    location: 'Bogotá D.C., Colombia',
    summary:
      'Apoyo técnico al proceso de escaneo fotogramétrico de rollos de aerofotografías análogas, compresión de imágenes y generación de cartografía base a partir de fotografías aéreas.',
    highlights: [
      'Digitalización fotogramétrica de alta precisión de archivos históricos de aerofotografía análoga.',
      'Compresión optimizada, catalogación y aseguramiento de calidad de grandes volúmenes de imágenes aéreas.',
      'Digitalización de fotografías aéreas para cartografía base a diferentes escalas.',
    ],
    tags: ['Fotogrametría', 'Fotografías Aéreas', 'Escaneo Análogo', 'Compresión de Imágenes', 'QGIS / ArcGIS'],
  },
  {
    id: 'quimbaya-2018-2021',
    role: 'Cartógrafo & Operador de Sensores Aerotransportados',
    company: 'Quimbaya Aerial Services S.A.S.',
    department: 'Operaciones Aéreas y Sensores',
    period: 'Abr 2018 – May 2021',
    exactDates: '02/04/2018 – 14/05/2021',
    location: 'Colombia',
    summary:
      'Responsable de la captura en vuelo con cámaras y sensores hiperespectrales aerotransportados, planificación de misiones y preprocesamiento/análisis de imágenes multiespectrales.',
    highlights: [
      'Operación directa en aeronave de cámaras y sensores de alta precisión: Hasselblad H4D-50, VNIR 1600 y SWIR 320.',
      'Preprocesamiento, procesamiento radiométrico/geométrico y análisis de imágenes hiperespectrales y multiespectrales.',
      'Elaboración de planes de vuelo y gestión formal de permisos ante la Fuerza Aérea Colombiana (FAC) y la Aeronáutica Civil para misiones de aerofotografía.',
      'Generación de cartografía temática de salida y operación de plotter cartográfico de gran formato.',
    ],
    tags: ['Imágenes Hiperespectrales', 'Hasselblad H4D-50', 'VNIR 1600', 'SWIR 320', 'Planes de Vuelo', 'FAC / Aerocivil'],
  },
];

export const education: EducationItem[] = [
  {
    period: 'Pendiente de título',
    degree: 'Ingeniería de Software',
    institution: 'Fundación Universitaria Ucompensar',
    location: 'Bogotá D.C., Colombia',
    status: 'Pendiente de título',
    area: 'Software',
    note: 'Materias y proyecto de grado culminados; en espera de titulación.',
  },
  {
    period: '2025',
    degree: 'Tecnólogo en Desarrollo de Aplicaciones Web y Móviles',
    institution: 'Fundación Universitaria Ucompensar',
    location: 'Bogotá D.C., Colombia',
    status: 'Graduado',
    area: 'Software',
  },
  {
    period: '2024',
    degree: 'Técnico Profesional en Programación de Aplicaciones de Software',
    institution: 'Fundación Universitaria Ucompensar',
    location: 'Bogotá D.C., Colombia',
    status: 'Graduado',
    area: 'Software',
  },
  {
    period: '2017',
    degree: 'Tecnólogo en Cartografía',
    institution: 'Universidad de Cundinamarca',
    location: 'Fusagasugá, Colombia',
    status: 'Graduado',
    area: 'Geoespacial',
  },
  {
    period: '2013',
    degree: 'Bachiller Técnico en Explotaciones Agropecuarias',
    institution: 'I.E.M. Francisco José de Caldas',
    location: 'Fusagasugá, Colombia',
    status: 'Graduado',
    area: 'Media Técnica',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'gis',
    label: 'Cartografía, Imágenes & CAD',
    shortLabel: 'Cartografía & CAD',
    description: 'Software especializado para análisis espacial, fotogrametría, producción cartográfica y procesamiento espectral.',
    skills: [
      'ArcGIS',
      'QGIS',
      'ENVI',
      'ERDAS Imagine',
      'Trimble Inpho',
      'gvSIG',
      'AutoCAD',
      'LibreCAD',
      'Cartografía Base',
      'Modelos Geográficos',
      'Imágenes Hiperespectrales',
    ],
  },
  {
    id: 'dev',
    label: 'Desarrollo de Software & Automatización',
    shortLabel: 'Desarrollo & Código',
    description: 'Lenguajes, frameworks y scripting orientados a mapas interactivos, aplicaciones web/móviles y automatización de procesos.',
    skills: [
      'Python',
      'JavaScript',
      'PHP',
      'Java',
      'C',
      'Bash',
      'R',
      'Node.js',
      'React Native',
      'Angular',
      'Desarrollo Web & Móvil',
      'Mapas Interactivos',
    ],
  },
  {
    id: 'ai',
    label: 'Inteligencia Artificial & Agentes',
    shortLabel: 'IA & Agentes',
    description: 'Uso práctico de herramientas de IA en el trabajo diario, automatización de tareas y diseño de agentes personalizados.',
    skills: [
      'Creación de Agentes de IA',
      'Herramientas de IA para Desarrollo',
      'Automatización de Flujos con IA',
      'Diseño de Prompts (Prompting)',
      'Asistentes Personalizados',
      'Productividad Asistida por IA',
    ],
  },
  {
    id: 'data',
    label: 'Bases de Datos Espaciales & Relacionales',
    shortLabel: 'Bases de Datos',
    description: 'Diseño, administración y consulta de modelos de datos geográficos y relacionales.',
    skills: [
      'PostgreSQL',
      'Bases de Datos Espaciales',
      'MySQL',
      'Oracle',
      'Bases de Datos Relacionales',
      'Control Topológico',
    ],
  },
  {
    id: 'sensors',
    label: 'Sensores Remotos & Operación Aérea',
    shortLabel: 'Sensores & Vuelo',
    description: 'Captura, calibración y evaluación de insumos aerotransportados, satelitales y de drones.',
    skills: [
      'Hasselblad H4D-50',
      'Sensor VNIR 1600',
      'Sensor SWIR 320',
      'Evaluación de Calidad (Aérea / Satelital / Dron)',
      'Escaneo Fotogramétrico',
      'Planes de Vuelo',
      'Permisos FAC & Aerocivil',
      'Manejo de Plotter',
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: 'ruido-fusagasuga',
    title: 'Mapas de Ruido de Fusagasugá',
    subtitle: 'Modelamiento de niveles de presión sonora (dB)',
    period: 'Julio 2017',
    category: 'Cartografía',
    badge: 'Proyecto Meritorio',
    summary:
      'Proyecto de grado meritorio en la Universidad de Cundinamarca orientado al mapeo e interpolación espacial de niveles de presión sonora en zonas urbanas de Fusagasugá mediante sistemas de información geográfica.',
    details:
      'Se levantaron y analizaron mediciones acústicas georreferenciadas en horario nocturno sobre las zonas 1 y 2 de la Comuna Occidental (escala 1:11.000, sistema Magna Colombia Bogotá), identificando focos críticos de intensidad sonora para apoyar decisiones de ordenamiento territorial y gestión ambiental.',
    deliverables: [
      'Cartografía temática de isófonas de presión sonora (40–80 dB)',
      'Identificación georreferenciada de puntos críticos de mayor y menor ruido',
      'Documento técnico publicado en el Repositorio Institucional UDEC',
    ],
    technologies: ['ArcGIS', 'Interpolación Espacial', 'Cartografía Temática', 'Magna-Sirgas'],
    image: ruidoImg,
    imageAlt: 'Mapa temático de niveles de presión sonora en Fusagasugá',
    externalUrl: 'https://repositorio.ucundinamarca.edu.co/handle/20.500.12558/549',
    externalLabel: 'Ver en Repositorio UDEC',
  },
  {
    id: 'hiperespectrales',
    title: 'Captura y Procesamiento de Imágenes Hiperespectrales',
    subtitle: 'Operación de sensores aerotransportados · Quimbaya Aerial Services',
    period: '2018 – 2021',
    category: 'Imágenes & Sensores',
    badge: 'Sensores Remotos',
    summary:
      'Captura en aeronave, preprocesamiento y procesamiento de imágenes hiperespectrales y multiespectrales para análisis de coberturas, hidrografía y territorio.',
    details:
      'Operación de sistemas aerotransportados (Hasselblad H4D-50, VNIR 1600 y SWIR 320), diseño de planes de vuelo, tramitación aeronáutica ante FAC y Aerocivil, y flujos completos de preprocesamiento radiométrico y geométrico para generación de cartografía multiespectral.',
    deliverables: [
      'Misiones aéreas planificadas y autorizadas ante FAC y Aeronáutica Civil',
      'Mosaicos hiperespectrales y multiespectrales calibrados',
      'Productos cartográficos temáticos de alta resolución espacial y espectral',
    ],
    technologies: ['ENVI', 'ERDAS Imagine', 'VNIR 1600', 'SWIR 320', 'Hasselblad H4D-50'],
    image: hiperespectralImg,
    imageAlt: 'Imagen hiperespectral de alta resolución mostrando meandros fluviales y coberturas del suelo',
  },
  {
    id: 'validacion-igac',
    title: 'Validación de Imágenes de Dron, Avión y Satélite',
    subtitle: 'Control de calidad y automatización · IGAC',
    period: '2021 – 2025',
    category: 'Automatización & IGAC',
    badge: 'Subdirección Cartográfica',
    summary:
      'Evaluación técnica, procesamiento y validación de imágenes capturadas con dron, avión y satélite, apoyados por modelos geográficos y scripts en Python para automatizar flujos espaciales.',
    details:
      'Aseguramiento continuo de la precisión geométrica, radiométrica y cumplimiento de especificaciones técnicas en insumos de dron, avión y satélite para proyectos nacionales del IGAC, reduciendo tiempos de verificación mediante scripts de control y modelos automatizados.',
    deliverables: [
      'Evaluación técnica de imágenes de dron, avión y satélite',
      'Scripts en Python y modelos de geoprocesamiento para validaciones masivas',
      'Reportes de conformidad técnica bajo estándares de la Subdirección Cartográfica y Geodésica',
    ],
    technologies: ['Python', 'ArcGIS', 'QGIS', 'Trimble Inpho', 'PostgreSQL'],
    image: igacOrtofotoImg,
    imageAlt: 'Imagen aérea urbana de alta resolución validada para producción cartográfica',
  },
  {
    id: 'planos-vichada',
    title: 'Generación de Planos Prediales - Vichada',
    subtitle: 'Cartografía predial y estructuración de información geográfica',
    period: '2022',
    category: 'Catastro',
    summary:
      'Elaboración y estructuración de planos prediales de diferentes predios en el departamento del Vichada con control topológico y salidas cartográficas estandarizadas.',
    details:
      'Integración de insumos vectoriales y capas prediales para producir planos detallados y confiables de predios del departamento del Vichada, garantizando consistencia geométrica y de atributos en bases de datos espaciales.',
    deliverables: [
      'Planos prediales normalizados con control topológico',
      'Estructuración de geometrías y atributos en bases de datos espaciales',
      'Salidas cartográficas listas para gestión predial',
    ],
    technologies: ['QGIS', 'ArcGIS', 'Bases de Datos Espaciales', 'Cartografía Predial'],
    image: vichadaPrediosImg,
    imageAlt: 'Mapa vectorial predial y urbano con clasificación cromática por manzanas y vías',
  },
  {
    id: 'cartografia-base',
    title: 'Digitalización de Fotografías Aéreas y Cartografía Base',
    subtitle: 'Digitalización y estructuración vectorial multiescala',
    period: '2020 – 2021',
    category: 'Cartografía',
    summary:
      'Producción de cartografía base vectorial a múltiples escalas mediante digitalización de fotografías aéreas e imágenes de dron, avión y satélite.',
    details:
      'Captura y validación topológica de redes hidrográficas, infraestructura vial, construcciones, coberturas y toponimia a partir de fotografías aéreas, generando mapas base listos para integración en sistemas de información geográfica.',
    deliverables: [
      'Capas vectoriales de hidrografía, vías, construcciones y coberturas',
      'Control de calidad topológico y estandarización de simbología',
      'Salidas cartográficas con grilla de coordenadas y referencias oficiales',
    ],
    technologies: ['ArcGIS', 'QGIS', 'AutoCAD', 'Cartografía Base', 'Fotogrametría'],
    image: cartografiaBaseImg,
    imageAlt: 'Mapa de cartografía base vectorial con hidrografía, red vial, toponimia y grilla de coordenadas',
  },
];
