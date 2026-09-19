import type { Experience, DockItem, WindowContent } from './types';

export const LOGOS: Record<string, string> = {
  nutrimedu: 'https://kedrau7eenlfmyk0.public.blob.vercel-storage.com/Nutrimedu%20logo.png',
  onyvera: 'https://kedrau7eenlfmyk0.public.blob.vercel-storage.com/Onyvera%20logo.png',
  opticas: 'https://kedrau7eenlfmyk0.public.blob.vercel-storage.com/Opticas-romero-logo.png',
  stakeholders: 'https://kedrau7eenlfmyk0.public.blob.vercel-storage.com/SH%20logo%20stakeholders.png',
  ceviche: 'https://kedrau7eenlfmyk0.public.blob.vercel-storage.com/cviche%20inka%20miami%20logo.png',
  lectaia: 'https://kedrau7eenlfmyk0.public.blob.vercel-storage.com/lectaia-logo.png',
  mirentaya: 'https://kedrau7eenlfmyk0.public.blob.vercel-storage.com/mirentaya-logo.png',
  nexo: 'https://kedrau7eenlfmyk0.public.blob.vercel-storage.com/nexo-logo.png',
};

export const EXPERIENCIA: Experience[] = [
  /* ---------- Fila superior ---------- */
  {
    id: 'mirentaya',
    label: 'Mirentaya.co',
    tag: 'Producto propio',
    logo: LOGOS.mirentaya,
    tile: 'rgba(255,255,255,.92)',
    x: '13%',
    y: '25%',
    xm: '21%',
    ym: '50%',
    mobile: true,
    win: {
      title: 'Mirentaya.co',
      eyebrow: 'Producto propio',
      heading: 'Mirentaya.co',
      meta: 'Desarrollo propio',
      body: `<p>Plataforma web desarrollada por mí donde cualquier persona puede consultar su perfil financiero, saber si debe o no declarar renta, y hasta cuándo tiene plazo para hacerlo.</p>
        <p>Traduce el Estatuto Tributario a una respuesta concreta para alguien que no es contador.</p>`,
      links: [{ type: 'web', label: 'mirentaya.co', url: 'https://www.mirentaya.co/' }],
    },
  },
  {
    id: 'lectaia',
    label: 'LectaIA',
    tag: 'Cofundador',
    logo: LOGOS.lectaia,
    tile: 'rgba(255,255,255,.92)',
    x: '30%',
    y: '21%',
    xm: '76%',
    ym: '26%',
    mobile: true,
    win: {
      title: 'LectaIA',
      eyebrow: 'Cofundador',
      heading: 'LectaIA',
      meta: 'Educación e inteligencia artificial',
      body: `<p>Cofundador de LectaIA: gestión académica, entrenamiento ICFES e IA predictiva reunidos en una sola plataforma.</p>`,
      links: [{ type: 'web', label: 'lectaia.com', url: 'https://www.lectaia.com/' }],
    },
  },
  {
    id: 'stakeholders',
    label: 'Stakeholders',
    tag: 'Fundador',
    logo: LOGOS.stakeholders,
    tile: 'rgba(255,255,255,.92)',
    x: '47%',
    y: '25%',
    xm: '24%',
    ym: '29%',
    mobile: true,
    win: {
      title: 'Stakeholders',
      eyebrow: 'Fundador',
      heading: 'Stakeholders',
      meta: 'Sistemas rentables e inteligentes',
      body: `<p>Fundador de Stakeholders, una empresa dedicada a desarrollar sistemas rentables e inteligentes tomando como base la gestión contable y administrativa. Ese punto de partida es el que permite estandarizar procesos y adoptar nuevas tecnologías de forma más eficiente.</p>
        <p>También prestamos servicios contables y financieros.</p>`,
      links: [
        { type: 'instagram', label: '@stakeholdersco', url: 'https://www.instagram.com/stakeholdersco/' },
        { type: 'whatsapp', label: '+57 318 1797287', url: 'https://wa.me/573181797287' },
      ],
    },
  },
  {
    id: 'nexo',
    label: 'Nexo',
    tag: 'Producto propio',
    logo: LOGOS.nexo,
    tile: 'rgba(255,255,255,.92)',
    x: '64%',
    y: '20%',
    xm: '78%',
    ym: '55%',
    mobile: true,
    win: {
      title: 'Nexo',
      eyebrow: 'Producto de Stakeholders',
      heading: 'Nexo',
      meta: 'Servicio estrella',
      body: `<p>El servicio estrella de Stakeholders: los tres servicios más solicitados recogidos en uno solo — landing page, agente de IA para redes sociales y dashboard general.</p>`,
      links: [{ type: 'web', label: 'Ver Nexo', url: 'https://stakeholders-hazel.vercel.app/' }],
    },
  },
  {
    id: 'khalifa',
    label: 'Khalifa Ingeniería',
    tag: '2022 – 2023',
    icon: 'building',
    tile: 'rgba(96,150,200,.48)',
    x: '84%',
    y: '24%',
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

  /* ---------- Fila media ---------- */
  {
    id: 'nutrimedu',
    label: 'Nutrimedu',
    tag: 'Cliente',
    logo: LOGOS.nutrimedu,
    tile: 'rgba(255,255,255,.92)',
    x: '17%',
    y: '45%',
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
    x: '34%',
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
    x: '51%',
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
    tag: 'Cliente',
    logo: LOGOS.ceviche,
    tile: 'rgba(255,255,255,.92)',
    x: '68%',
    y: '43%',
    win: {
      title: 'Ceviche Inka Miami',
      eyebrow: 'Cliente',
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
    id: 'montacargas',
    label: 'Montacargas y Transportes',
    tag: '2023 – 2024',
    icon: 'truck',
    tile: 'rgba(232,165,75,.48)',
    x: '86%',
    y: '46%',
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

  /* ---------- Fila inferior ---------- */
  {
    id: 'rhino',
    label: 'Rhino Homes LLC',
    tag: 'Cliente',
    icon: 'home',
    tile: 'rgba(120,150,190,.48)',
    x: '13%',
    y: '66%',
    win: {
      title: 'Rhino Homes LLC',
      eyebrow: 'Cliente',
      heading: 'Rhino Homes LLC',
      meta: 'CRM, dashboard y email marketing',
      body: `<ul class="w-list">
        <li>Desarrollo de CRM y dashboard.</li>
        <li>Flujos de campañas de email marketing.</li>
        <li>Automatizaciones en la plataforma Go High Level.</li>
      </ul>`,
      links: [{ type: 'web', label: 'theoaksofdavieusa.com', url: 'https://theoaksofdavieusa.com/' }],
    },
  },
  {
    id: 'kc',
    label: 'KC Asesorías Urbanas',
    tag: 'Cliente',
    icon: 'scale',
    tile: 'rgba(150,150,170,.48)',
    x: '30%',
    y: '70%',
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
    tile: 'rgba(200,110,110,.48)',
    x: '47%',
    y: '66%',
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
    tile: 'rgba(120,160,150,.48)',
    x: '64%',
    y: '70%',
    win: {
      title: 'Investment Dennis SAS',
      eyebrow: 'Cliente de Stakeholders',
      heading: 'Investment Dennis SAS',
      meta: 'Servicios contables y financieros',
      body: `<p>Stakeholders les presta actualmente servicios de contabilidad y financieros.</p>`,
    },
  },
  {
    id: 'antojitos',
    label: 'Antojitos SAS',
    tag: '2020 – 2021',
    icon: 'store',
    tile: 'rgba(120,190,160,.48)',
    x: '83%',
    y: '67%',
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
    id: 'financiero-tributario',
    name: 'Análisis financiero y gestión tributaria',
    icon: 'ledger',
    tile: 'rgba(96,150,200,.52)',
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
    id: 'ia',
    name: 'Agentes de IA',
    icon: 'bot',
    tile: 'rgba(200,110,80,.52)',
    win: {
      title: 'Agentes de IA',
      eyebrow: 'Habilidad',
      heading: 'Agentes de IA',
      meta: 'Automatización del trabajo repetitivo',
      body: `<p>Diseñar asistentes que se hacen cargo de las tareas del área contable que consumen horas pero no criterio: clasificar documentos soporte, extraer datos de facturas, cruzar información entre sistemas.</p>
        <p>El criterio profesional no se delega. La digitación sí.</p>`,
    },
  },
  {
    id: 'excel',
    name: 'Excel avanzado',
    icon: 'grid',
    tile: 'rgba(33,115,70,.52)',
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
    id: 'software',
    name: 'Desarrollo de software',
    icon: 'code',
    tile: 'rgba(55,100,160,.52)',
    win: {
      title: 'Desarrollo de software',
      eyebrow: 'Habilidad',
      heading: 'Desarrollo de software',
      meta: 'Cuando la herramienta no existe',
      body: `<p>Construir la solución cuando ningún programa del mercado se ajusta al proceso. Permite conectar sistemas que no se hablan entre sí, procesar archivos en lote y automatizar pasos que de otra forma quedarían en manos de alguien copiando datos.</p>`,
    },
  },
  {
    id: 'powerbi',
    name: 'Power BI',
    icon: 'chart',
    tile: 'rgba(225,175,40,.52)',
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
    tile: 'rgba(150,150,170,.5)',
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
    tile: 'rgba(96,150,200,.5)',
    win: {
      title: 'Educación',
      eyebrow: 'Formación',
      heading: 'Contaduría Pública',
      meta: 'Universidad Luis Amigó · 2019',
      body: `<hr class="w-divider">
        <p class="w-sub">Colegio</p>
        <p>Luis López de Mesa · 2008 – 2019</p>`,
    },
  },
  {
    id: 'referencias',
    name: 'Referencias',
    icon: 'users',
    tile: 'rgba(150,150,170,.5)',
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
    eyebrow: 'Contador Público',
    heading: 'Juan Vásquez',
    meta: 'Medellín, Antioquia, Colombia',
    body: `<p>Contador Público de la Universidad Luis Amigó con cinco años en el área tributaria y financiera. Analista contable en tres empresas entre 2020 y 2024, en construcción, transporte y comercio.</p>
      <p>Me especializo en identificar cuellos de botella dentro de la cadena de valor de la empresa y en resolverlos a través de automatizaciones que eliminan el error humano y liberan carga operativa.</p>
      <hr class="w-divider">
      <p class="w-sub">Dónde he trabajado</p>
      <ul class="w-list">
        <li><strong>Montacargas y Transportes LTDA</strong> — Analista contable · 2023–2024</li>
        <li><strong>Khalifa Ingeniería y Construcciones</strong> — Analista contable · 2022–2023</li>
        <li><strong>Antojitos SAS</strong> — Analista contable · 2020–2021</li>
      </ul>
      <hr class="w-divider">
      <p class="w-sub">Qué sé hacer</p>
      <ul class="w-list">
        <li>Análisis financiero y gestión tributaria</li>
        <li>Agentes de IA</li>
        <li>Excel avanzado</li>
        <li>Desarrollo de software</li>
        <li>Power BI</li>
      </ul>`,
  },
  contacto: {
    title: 'Contacto',
    eyebrow: 'Contacto',
    heading: 'Juan Vásquez',
    meta: 'Contador Público',
    body: `<div class="contact-row"><svg class="contact-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h4l2 5-2.5 1.5a12 12 0 006 6L16 13l5 2v4a2 2 0 01-2 2A16 16 0 013 5a2 2 0 012-2z"/></svg><a href="tel:+573025219775">+57 3025219775</a></div>
      <div class="contact-row"><svg class="contact-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/></svg><a href="mailto:juanandresvm14@gmail.com">juanandresvm14@gmail.com</a></div>
      <div class="contact-row"><svg class="contact-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg><span>Medellín, Antioquia, Colombia</span></div>`,
  },
};
