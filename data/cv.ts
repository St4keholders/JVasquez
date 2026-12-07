import type { Experience, DockItem, WindowContent } from './types';

const BLOB = 'https://kedrau7eenlfmyk0.public.blob.vercel-storage.com';

export const LOGOS: Record<string, string> = {
  nutrimedu: `${BLOB}/Nutrimedu%20logo.png`,
  onyvera: `${BLOB}/Onyvera%20logo.png`,
  opticas: `${BLOB}/Opticas-romero-logo.png`,
  stakeholders: '/logos/stakeholders-sh.svg',
  once10: '/logos/1110.png',
  ceviche: `${BLOB}/cviche%20inka%20miami%20logo.png`,
  lectaia: `${BLOB}/lectaia-logo.png`,
  mirentaya: `${BLOB}/mirentaya-logo.png`,
  nexo: `${BLOB}/nexo-logo.png`,
};

/* Posiciones del escritorio: filas de 6 arriba y de 7 abajo */
const COL = ['11%', '26.5%', '42%', '57.5%', '73%', '88.5%'];
const COL7 = ['9%', '22.5%', '36%', '50%', '64%', '77.5%', '91%'];

export const EXPERIENCIA: Experience[] = [
  /* ---------- Fila superior: lo que he creado y dirijo ---------- */
  {
    id: 'stakeholders',
    label: 'Stakeholders',
    tag: 'Fundador',
    logo: LOGOS.stakeholders,
    tile: '#000',
    x: COL[0],
    y: '24%',
    xm: '24%',
    ym: '30%',
    mobile: true,
    win: {
      title: 'Stakeholders',
      eyebrow: 'Fundador y director',
      heading: 'Stakeholders',
      meta: 'Holding de tecnología y finanzas · Medellín',
      body: `<p>Fundé y dirijo Stakeholders, una casa matriz que crea una empresa por cada servicio especializado. Todas parten de la misma base: una gestión contable y administrativa ordenada, que es la que permite estandarizar procesos y adoptar tecnología sin improvisar.</p>
        <p class="w-sub">Lo que dirijo</p>
        <ul class="w-list">
          <li>Dirección general, finanzas y contabilidad del grupo.</li>
          <li>Relación con clientes y proveedores, propuestas y contratos.</li>
          <li>Los sistemas internos: una plataforma propia de mensajería por WhatsApp con campañas, plantillas, un agente de IA por marca y una agenda compartida para que las citas de las empresas del grupo nunca se crucen.</li>
        </ul>
        <p>Empresas y productos del grupo: Mirentaya, Nexo, 11DIEZ y El Puente.</p>`,
      links: [
        { type: 'instagram', label: '@stakeholdersco', url: 'https://www.instagram.com/stakeholdersco/' },
        { type: 'whatsapp', label: '+57 318 1797287', url: 'https://wa.me/573181797287' },
      ],
    },
  },
  {
    id: 'once10',
    label: '11DIEZ',
    tag: 'Cofundador',
    logo: LOGOS.once10,
    tile: '#12301C',
    x: COL[1],
    y: '20%',
    xm: '50%',
    ym: '43%',
    mobile: true,
    win: {
      title: '11DIEZ',
      eyebrow: 'Cofundador',
      heading: '11DIEZ · 1110',
      meta: 'App de trivia contable para contadores',
      body: `<p>Cofundador de 11DIEZ, la empresa detrás de <strong>1110</strong>: una app de trivia contable para contadores, auxiliares y estudiantes de contaduría en Colombia. Se llama así por la cuenta de Bancos del PUC.</p>
        <p class="w-sub">Mi rol: dirección y administración</p>
        <ul class="w-list">
          <li>Hoja de ruta del producto a partir de pruebas con usuarios: recorridos por niveles, reto diario, duelo 1 vs 1, Rumble de 8 jugadores, Ahorcadito tributario, ligas y rachas.</li>
          <li>Modelo de negocio: versión gratis y Pro, y una moneda interna (nueces).</li>
          <li>Alianzas con patrocinadores como Alegra, Kontalid y Dogstar.</li>
          <li>Campaña <em>Ahorcadito Diario</em> (11 días, noviembre de 2026) y el prelanzamiento presencial <em>La Liga de las Ardillas</em> en Medellín, con registro y asignación de mesas en una plataforma que construimos para el evento.</li>
        </ul>`,
      links: [{ type: 'web', label: '11diez.com', url: 'https://11diez.com/' }],
    },
  },
  {
    id: 'lectaia',
    label: 'LectaIA',
    tag: 'Cofundador',
    logo: LOGOS.lectaia,
    tile: 'rgba(255,255,255,.92)',
    x: COL[2],
    y: '25%',
    xm: '76%',
    ym: '28%',
    mobile: true,
    win: {
      title: 'LectaIA',
      eyebrow: 'Cofundador',
      heading: 'LectaIA',
      meta: 'Educación e inteligencia artificial',
      body: `<p>Plataforma para colegios que reúne gestión académica, entrenamiento para el ICFES e IA predictiva.</p>
        <p class="w-sub">Mi rol: dirección administrativa y comercial</p>
        <ul class="w-list">
          <li>Estructura de operación y procesos administrativos.</li>
          <li>Sistema comercial: prospección de colegios y un agente de WhatsApp que atiende, califica y agenda reuniones.</li>
        </ul>`,
      links: [{ type: 'web', label: 'lectaia.com', url: 'https://www.lectaia.com/' }],
    },
  },
  {
    id: 'mirentaya',
    label: 'Mirentaya.co',
    tag: 'Stakeholders',
    logo: LOGOS.mirentaya,
    tile: 'rgba(255,255,255,.92)',
    x: COL[3],
    y: '21%',
    xm: '24%',
    ym: '57%',
    mobile: true,
    win: {
      title: 'Mirentaya.co',
      eyebrow: 'Servicio de Stakeholders',
      heading: 'Mirentaya.co',
      meta: 'Contabilidad, nómina y renta · ERP + CRM propio',
      body: `<p>El servicio contable de Stakeholders, con contadores públicos que atienden de forma remota en todo Colombia:</p>
        <ul class="w-list">
          <li>Contabilidad para empresas.</li>
          <li>Nómina.</li>
          <li>Declaración de renta de personas naturales.</li>
          <li>Servicio personalizado: el cliente arma su propio paquete.</li>
        </ul>
        <p>Detrás corre un <strong>ERP + CRM que construí desde cero</strong>: clientes y cuentas por cobrar, proveedores y cuentas por pagar, libro diario, compras, ventas, leads y usuarios.</p>
        <p>Empezó como una herramienta que le decía a cualquier persona si debía declarar renta y hasta cuándo tenía plazo. Esa base creció hasta convertirse en la operación completa.</p>`,
      links: [{ type: 'web', label: 'mirentaya.co', url: 'https://www.mirentaya.co/' }],
    },
  },
  {
    id: 'nexo',
    label: 'Nexo',
    tag: 'Stakeholders',
    logo: LOGOS.nexo,
    tile: 'rgba(255,255,255,.92)',
    x: COL[4],
    y: '25%',
    xm: '76%',
    ym: '59%',
    mobile: true,
    win: {
      title: 'Nexo',
      eyebrow: 'Producto de Stakeholders',
      heading: 'Nexo',
      meta: 'Ecosistema inteligente de ventas',
      body: `<p>Los tres servicios que más nos piden, en uno solo:</p>
        <ul class="w-list">
          <li>Un punto de venta virtual: una página web pensada para vender.</li>
          <li>Un asistente de IA que atiende en la web, WhatsApp e Instagram.</li>
          <li>Un panel con las métricas de la semana.</li>
        </ul>
        <p>Se trabaja en tres pasos: diagnóstico gratuito de 30 minutos, instalación en unos 7 días y operación mensual con revisiones semanales.</p>`,
      links: [{ type: 'web', label: 'Ver Nexo', url: 'https://stakeholders-hazel.vercel.app/' }],
    },
  },
  {
    id: 'puente',
    label: 'El Puente',
    tag: 'Próximamente',
    icon: 'bridge',
    tile: 'rgba(59,110,255,.55)',
    x: COL[5],
    y: '21%',
    xm: '50%',
    ym: '71%',
    mobile: true,
    win: {
      title: 'El Puente',
      eyebrow: 'Proyecto propio',
      heading: 'El Puente',
      meta: 'Red comunitaria de ayuda directa',
      body: `<span class="w-status">Próximamente</span>
        <p>Una red donde cada persona publica su causa y recibe el apoyo directamente en sus propios medios. El Puente no procesa pagos, no retiene fondos y no cobra comisiones.</p>
        <p>La construí completa: perfiles y causas, inicio de sesión con Google, verificación de identidad (documento, prueba de vida y coincidencia facial) y almacenamiento de archivos.</p>`,
    },
  },

  /* ---------- Fila media: clientes de tecnología ---------- */
  {
    id: 'nutrimedu',
    label: 'Nutrimedu',
    tag: 'Cliente',
    logo: LOGOS.nutrimedu,
    tile: 'rgba(255,255,255,.92)',
    x: COL[0],
    y: '46%',
    win: {
      title: 'Nutrimedu',
      eyebrow: 'Cliente',
      heading: 'Nutrimedu',
      meta: 'Web, órdenes de venta y automatización',
      body: `<ul class="w-list">
        <li>Desarrollo de la web actual.</li>
        <li>Sistema de órdenes de venta.</li>
        <li>Automatizaciones internas que conectan con el CRM y con los rótulos de envío.</li>
      </ul>`,
      links: [{ type: 'web', label: 'nutrimedu.com', url: 'https://www.nutrimedu.com/' }],
    },
  },
  {
    id: 'onyvera',
    label: 'Onyvera',
    tag: 'Cliente',
    logo: LOGOS.onyvera,
    tile: 'rgba(255,255,255,.92)',
    x: COL[1],
    y: '42%',
    win: {
      title: 'Onyvera',
      eyebrow: 'Cliente',
      heading: 'Onyvera',
      meta: 'E-commerce en Shopify',
      body: `<ul class="w-list">
        <li>Desarrollo completo de la tienda en Shopify.</li>
        <li>Integración con pasarela de pagos.</li>
      </ul>`,
      links: [{ type: 'web', label: 'onyveranails.com', url: 'https://onyveranails.com/' }],
    },
  },
  {
    id: 'opticas',
    label: 'Ópticas Romero',
    tag: 'Cliente',
    logo: LOGOS.opticas,
    tile: 'rgba(255,255,255,.92)',
    x: COL[2],
    y: '47%',
    win: {
      title: 'Ópticas Romero',
      eyebrow: 'Cliente',
      heading: 'Ópticas Romero',
      meta: 'Agentes de IA para atención al cliente',
      body: `<p>Desarrollo de agentes de IA que atienden a los clientes en todos sus canales de comunicación: WhatsApp, Facebook e Instagram.</p>`,
    },
  },
  {
    id: 'ceviche',
    label: 'Ceviche Inka Miami',
    tag: 'Cliente · EE. UU.',
    logo: LOGOS.ceviche,
    tile: 'rgba(255,255,255,.92)',
    x: COL[3],
    y: '43%',
    win: {
      title: 'Ceviche Inka Miami',
      eyebrow: 'Cliente internacional',
      heading: 'Ceviche Inka Miami',
      meta: 'CRM, IA y fidelización',
      body: `<ul class="w-list">
        <li>Desarrollo de CRM.</li>
        <li>Landing pages.</li>
        <li>Agentes de IA para atención al cliente.</li>
        <li>Creación de loyalty cards virtuales para clientes recurrentes.</li>
      </ul>`,
      links: [{ type: 'web', label: 'cevicheinkamiami.com', url: 'https://cevicheinkamiami.com/' }],
    },
  },
  {
    id: 'cevichebarrio',
    label: 'Ceviche Barrio',
    tag: 'Cliente actual',
    icon: 'utensils',
    tile: 'rgba(214,92,62,.62)',
    x: COL[4],
    y: '47%',
    win: {
      title: 'Ceviche Barrio',
      eyebrow: 'Cliente internacional',
      heading: 'Ceviche Barrio',
      meta: 'Sitio web en desarrollo',
      body: `<span class="w-status">En desarrollo</span>
        <p>Mi cliente más reciente en el exterior. Estoy desarrollando su sitio web con la carta digital completa: platos, opciones y adicionales configurables por plato, administrados desde un panel propio.</p>`,
    },
  },
  {
    id: 'rhino',
    label: 'The Oaks of Davie',
    tag: 'Cliente · EE. UU.',
    icon: 'home',
    tile: 'rgba(120,150,190,.6)',
    x: COL[5],
    y: '43%',
    win: {
      title: 'The Oaks of Davie',
      eyebrow: 'Cliente internacional',
      heading: 'The Oaks of Davie · Rhino Homes LLC',
      meta: 'CRM, dashboard y email marketing',
      body: `<ul class="w-list">
        <li>Desarrollo de CRM y dashboard.</li>
        <li>Flujos de campañas de email marketing.</li>
        <li>Automatizaciones en la plataforma Go High Level.</li>
      </ul>`,
      links: [{ type: 'web', label: 'theoaksofdavieusa.com', url: 'https://theoaksofdavieusa.com/' }],
    },
  },

  /* ---------- Fila inferior: contabilidad ---------- */
  {
    id: 'kc',
    label: 'KC Asesorías Urbanas',
    tag: 'Cliente',
    icon: 'scale',
    tile: 'rgba(150,150,170,.6)',
    x: COL7[0],
    y: '67%',
    win: {
      title: 'KC Asesorías Urbanas SAS',
      eyebrow: 'Cliente de Stakeholders',
      heading: 'KC Asesorías Urbanas SAS',
      meta: 'Servicios contables y financieros',
      body: `<p>Stakeholders les presta actualmente servicios de contabilidad y financieros.</p>`,
    },
  },
  {
    id: 'salvavidas',
    label: 'Fundación Salva Vidas Ya',
    tag: 'Cliente',
    icon: 'heart',
    tile: 'rgba(200,110,110,.6)',
    x: COL7[1],
    y: '71%',
    win: {
      title: 'Fundación Salva Vidas Ya',
      eyebrow: 'Cliente de Stakeholders',
      heading: 'Fundación Salva Vidas Ya',
      meta: 'Servicios contables y financieros',
      body: `<p>Stakeholders les presta actualmente servicios de contabilidad y financieros.</p>`,
    },
  },
  {
    id: 'dennis',
    label: 'Investment Dennis',
    tag: 'Cliente',
    icon: 'vault',
    tile: 'rgba(120,160,150,.6)',
    x: COL7[2],
    y: '67%',
    win: {
      title: 'Investment Dennis SAS',
      eyebrow: 'Cliente de Stakeholders',
      heading: 'Investment Dennis SAS',
      meta: 'Servicios contables y financieros',
      body: `<p>Stakeholders les presta actualmente servicios de contabilidad y financieros.</p>`,
    },
  },
  {
    id: 'arus',
    label: 'ARUS',
    tag: '2024 · Practicante',
    icon: 'ledger',
    tile: 'rgba(90,120,220,.6)',
    x: COL7[3],
    y: '67%',
    win: {
      title: 'ARUS',
      eyebrow: 'Practicante contable',
      heading: 'ARUS',
      meta: '2024 · Un año completo',
      body: `<p>Práctica profesional en el área contable durante todo 2024.</p>`,
    },
  },
  {
    id: 'montacargas',
    label: 'Montacargas y Transportes',
    tag: '2023 – 2024',
    icon: 'truck',
    tile: 'rgba(232,165,75,.6)',
    x: COL7[4],
    y: '71%',
    win: {
      title: 'Montacargas y Transportes LTDA',
      eyebrow: 'Analista contable',
      heading: 'Montacargas y Transportes LTDA',
      meta: '2023 – 2024',
      body: `<ul class="w-list">
        <li>Conciliaciones bancarias y gestión de centros de costo.</li>
        <li>Contabilización de gastos de viaje y control de servicios complementarios.</li>
        <li>Contabilización de ingresos y egresos.</li>
      </ul>`,
    },
  },
  {
    id: 'khalifa',
    label: 'Khalifa Ingeniería',
    tag: '2022 – 2023',
    icon: 'building',
    tile: 'rgba(96,150,200,.6)',
    x: COL7[5],
    y: '67%',
    win: {
      title: 'Khalifa Ingeniería y Construcciones',
      eyebrow: 'Analista contable',
      heading: 'Khalifa Ingeniería y Construcciones',
      meta: '2022 – 2023',
      body: `<ul class="w-list">
        <li>Gestión integral del equipo de finanzas, brindando liderazgo y apoyo administrativo a diversos proyectos de construcción.</li>
        <li>Elaboración de declaraciones de impuestos (Impuesto sobre la Renta, IVA, Retenciones, ICA) y estados financieros conforme a la normativa colombiana y las NIIF.</li>
      </ul>`,
    },
  },
  {
    id: 'antojitos',
    label: 'Antojitos SAS',
    tag: '2020 – 2021',
    icon: 'store',
    tile: 'rgba(120,190,160,.6)',
    x: COL7[6],
    y: '71%',
    win: {
      title: 'Antojitos SAS',
      eyebrow: 'Analista contable',
      heading: 'Antojitos SAS',
      meta: '2020 – 2021',
      body: `<ul class="w-list">
        <li>Creación y registro de una sociedad anónima simplificada (SAS) con gestión de facturación electrónica.</li>
        <li>Control de inventario y gestión de cuentas por cobrar.</li>
        <li>Elaboración de estados financieros y gestión de la documentación fiscal.</li>
        <li>Evaluación del desempeño y gestión de nóminas.</li>
      </ul>`,
    },
  },
];

export const DOCK: DockItem[] = [
  {
    id: 'direccion',
    name: 'Dirección y gestión administrativa',
    icon: 'compass',
    tile: 'rgba(59,110,255,.6)',
    win: {
      title: 'Dirección y gestión administrativa',
      eyebrow: 'Habilidad',
      heading: 'Dirección y gestión administrativa',
      meta: 'Lo que hago en Stakeholders, 11DIEZ, LectaIA y Mirentaya',
      body: `<p>Mi trabajo diario es de dirección: decidir prioridades, ordenar la operación y responder por los resultados ante socios y clientes.</p>
        <ul class="w-list">
          <li>Presupuesto, flujo de caja y seguimiento a lo ejecutado.</li>
          <li>Selección y seguimiento de proveedores, propuestas y contratos.</li>
          <li>Atención a clientes y solución de casos de punta a punta.</li>
          <li>Coordinación de equipos, eventos y campañas.</li>
          <li>Informes claros para socios y para la toma de decisiones.</li>
        </ul>`,
    },
  },
  {
    id: 'financiero-tributario',
    name: 'Análisis financiero y gestión tributaria',
    icon: 'ledger',
    tile: 'rgba(96,150,200,.6)',
    win: {
      title: 'Análisis financiero y gestión tributaria',
      eyebrow: 'Habilidad',
      heading: 'Análisis financiero y gestión tributaria',
      meta: 'Núcleo del ejercicio contable',
      body: `<p>Leer estados financieros para entender cómo se mueve el dinero dentro de una empresa: de dónde entra, dónde se queda y en qué punto se pierde. De ese diagnóstico salen las decisiones que realmente cambian el resultado del período.</p>
        <p>La otra mitad es cumplir con lo que esa operación genera frente a la DIAN: declaraciones de Renta, IVA, Retenciones e ICA, y estados financieros conforme a la normativa colombiana y las NIIF.</p>`,
    },
  },
  {
    id: 'software',
    name: 'Creación de sistemas y software',
    icon: 'code',
    tile: 'rgba(55,100,160,.62)',
    win: {
      title: 'Creación de sistemas y software',
      eyebrow: 'Habilidad',
      heading: 'Creación de sistemas y software',
      meta: 'Si la herramienta no existe, la construyo',
      body: `<p>Construyo plataformas completas, de punta a punta: base de datos, servidor, interfaz, inicio de sesión, verificación de identidad, pagos y publicación. Mirentaya.co, El Puente, la plataforma del prelanzamiento de 1110 y los sitios de mis clientes están hechos así.</p>
        <p>Mi regla: no adapto el proceso a la herramienta que venden en el mercado. Si ninguna se ajusta, construyo la que hace falta.</p>
        <p class="w-sub">Lenguajes</p>
        <div class="w-chips"><span>TypeScript</span><span>JavaScript</span><span>Python</span><span>SQL</span><span>HTML</span><span>CSS</span></div>
        <p class="w-sub">Plataformas y herramientas</p>
        <div class="w-chips"><span>Next.js</span><span>React</span><span>Node.js</span><span>Tailwind CSS</span><span>Supabase (PostgreSQL)</span><span>Vercel</span><span>API de WhatsApp (Meta)</span><span>n8n</span><span>Shopify</span><span>Go High Level</span></div>`,
    },
  },
  {
    id: 'ia',
    name: 'Agentes de IA',
    icon: 'bot',
    tile: 'rgba(200,110,80,.6)',
    win: {
      title: 'Agentes de IA',
      eyebrow: 'Habilidad',
      heading: 'Agentes de IA',
      meta: 'Automatización del trabajo repetitivo',
      body: `<p>Diseñar asistentes que se hacen cargo de las tareas que consumen horas pero no criterio: atender y calificar clientes por WhatsApp, agendar citas, clasificar documentos soporte, extraer datos de facturas y cruzar información entre sistemas.</p>
        <p>El criterio profesional no se delega. La digitación sí.</p>`,
    },
  },
  {
    id: 'excel',
    name: 'Excel avanzado',
    icon: 'grid',
    tile: 'rgba(33,115,70,.62)',
    win: {
      title: 'Excel avanzado',
      eyebrow: 'Habilidad',
      heading: 'Excel avanzado',
      meta: 'Herramienta de trabajo diaria',
      body: `<p>Fórmulas anidadas, tablas dinámicas, Power Query y validaciones. Es donde se cruzan volúmenes grandes de información contable antes de llevarla a un sistema, a una declaración o a un tablero.</p>
        <p>Bien usado resuelve en minutos lo que a mano toma un día entero.</p>`,
    },
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    icon: 'chart',
    tile: 'rgba(225,175,40,.6)',
    win: {
      title: 'Power BI',
      eyebrow: 'Habilidad',
      heading: 'Power BI',
      meta: 'Información que se entiende de un vistazo',
      body: `<p>Convertir la información contable en tableros que cualquier persona del equipo directivo puede leer sin necesidad de interpretar un balance.</p>
        <p>Reemplaza los reportes que alguien arma manualmente en cada cierre, con datos que se actualizan solos.</p>`,
    },
  },
  { sep: true },
  {
    id: 'idiomas',
    name: 'Idiomas',
    icon: 'globe',
    tile: 'rgba(150,150,170,.55)',
    win: {
      title: 'Idiomas',
      eyebrow: 'Habilidad',
      heading: 'Idiomas',
      meta: 'Nivel de dominio',
      body: `<div class="bar">
          <div class="bar__top"><span>Español</span><span>100%</span></div>
          <div class="bar__track"><div class="bar__fill" style="width:100%"></div></div>
        </div>
        <div class="bar">
          <div class="bar__top"><span>Inglés</span><span>70%</span></div>
          <div class="bar__track"><div class="bar__fill" style="width:70%"></div></div>
        </div>`,
    },
  },
  {
    id: 'educacion',
    name: 'Educación',
    icon: 'cap',
    tile: 'rgba(96,150,200,.55)',
    win: {
      title: 'Educación',
      eyebrow: 'Formación',
      heading: 'Contador Público titulado',
      meta: 'Universidad Católica Luis Amigó',
      body: `<hr class="w-divider">
        <p class="w-sub">Colegio</p>
        <p>Luis López de Mesa · 2008 – 2019</p>`,
    },
  },
  {
    id: 'referencias',
    name: 'Referencias',
    icon: 'users',
    tile: 'rgba(150,150,170,.55)',
    win: {
      title: 'Referencias',
      eyebrow: 'Referencias',
      heading: 'Contactos profesionales',
      meta: 'Dos referencias',
      body: `<p class="w-sub">Kevin Puse</p>
        <p>Marketing team leader<br>
        <a href="tel:+51906421759">+51 906421759</a><br>
        <a href="mailto:info@theoaksofdavieusa.com">info@theoaksofdavieusa.com</a></p>
        <hr class="w-divider">
        <p class="w-sub">James Messino</p>
        <p>CEO LECTA AI<br>
        <a href="tel:+573107243720">+57 310 7243720</a><br>
        <a href="mailto:admin@lecta.com">admin@lecta.com</a></p>`,
    },
  },
];

export const HEADER_WINDOWS: Record<string, WindowContent> = {
  resumen: {
    title: 'Resumen',
    eyebrow: 'Contador Público titulado',
    heading: 'Juan Vásquez',
    meta: 'Medellín, Antioquia, Colombia',
    body: `<p>Contador Público titulado de la Universidad Católica Luis Amigó, con más de cinco años en el área contable, tributaria y financiera. Entre 2020 y 2024 trabajé en el área contable de cuatro empresas: tres como analista, en construcción, transporte y comercio, y un año completo de práctica en ARUS.</p>
      <p>Me especializo en identificar cuellos de botella dentro de la cadena de valor de la empresa y en resolverlos a través de automatizaciones que eliminan el error humano y liberan carga operativa. Me gusta crear sistemas, y hoy llevo la parte administrativa y de dirección en los proyectos en los que participo.</p>
      <hr class="w-divider">
      <p class="w-sub">Dirección y administración</p>
      <ul class="w-list">
        <li><strong>Stakeholders</strong> — Fundador y director</li>
        <li><strong>11DIEZ</strong> — Cofundador · dirección y administración</li>
        <li><strong>LectaIA</strong> — Cofundador · dirección administrativa y comercial</li>
        <li><strong>Mirentaya.co</strong> — Servicio contable y ERP + CRM propio</li>
      </ul>
      <hr class="w-divider">
      <p class="w-sub">Experiencia contable</p>
      <ul class="w-list">
        <li><strong>Montacargas y Transportes LTDA</strong> — Analista contable · 2023–2024</li>
        <li><strong>ARUS</strong> — Practicante contable · 2024</li>
        <li><strong>Khalifa Ingeniería y Construcciones</strong> — Analista contable · 2022–2023</li>
        <li><strong>Antojitos SAS</strong> — Analista contable · 2020–2021</li>
      </ul>
      <hr class="w-divider">
      <p class="w-sub">Qué sé hacer</p>
      <ul class="w-list">
        <li>Dirección y gestión administrativa</li>
        <li>Análisis financiero y gestión tributaria</li>
        <li>Creación de sistemas y software</li>
        <li>Agentes de IA</li>
        <li>Excel avanzado y Power BI</li>
      </ul>
      <hr class="w-divider">
      <p><a href="/Juan-Vasquez-Hoja-de-vida.pdf" download>Descargar hoja de vida completa (PDF)</a></p>`,
  },
  contacto: {
    title: 'Contacto',
    eyebrow: 'Contacto',
    heading: 'Juan Vásquez',
    meta: 'Contador Público titulado',
    body: `<div class="contact-row"><svg class="contact-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h4l2 5-2.5 1.5a12 12 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/></svg><a href="tel:+573000407218">+57 300 040 7218</a></div>
      <div class="contact-row"><svg class="contact-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/></svg><a href="mailto:juanandresvm14@gmail.com">juanandresvm14@gmail.com</a></div>
      <div class="contact-row"><svg class="contact-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg><span>Medellín, Antioquia, Colombia</span></div>`,
  },
};
