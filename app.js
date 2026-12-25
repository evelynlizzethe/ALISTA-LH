const app = document.querySelector('#app');

const regions = [
  {
    id: 'los-rios',
    code: 'CASO-2026-01',
    name: 'Los Ríos',
    event: 'Inundación · Pimocha',
    level: 'Inicial',
    levelNum: 1,
    detail: '120 familias',
    clockWindow: '10:00 h',
    active: true,
    focusX: 6, focusY: -5,
    terrain: 'Generated Image-1.png',
    gameBg: 'Generated Image.png',
    description: 'El desbordamiento del río ha aislado a comunidades de Pimocha y colapsado el puente principal. Organiza el primer convoy y coordina una entrega oportuna.',
    foxTip: 'En Pimocha las vías principales están comprometidas. Observa bien cada etapa antes de confirmar tu decisión.'
  },
  {
    id: 'cotopaxi',
    code: 'CASO-2026-02',
    name: 'Cotopaxi',
    event: 'Erupción · Latacunga y Salcedo',
    level: 'Intermedio',
    levelNum: 2,
    detail: '3 zonas activas',
    clockWindow: '08:00 h',
    active: true,
    focusX: -2, focusY: 5,
    terrain: 'Generated Image-4.png',
    gameBg: 'Generated Image-4.png',
    description: 'La caída de ceniza y lahares afecta a tres comunidades de la sierra centro. Evalúa prioridades y distribuye recursos limitados con criterio.',
    foxTip: 'Aquí los suministros no alcanzan para todo al mismo tiempo. Cada decisión define a quién llega primero la ayuda.'
  },
  {
    id: 'manabi',
    code: 'CASO-2026-03',
    name: 'Manabí',
    event: 'Sismo · Pedernales, Jama y San Vicente',
    level: 'Avanzado',
    levelNum: 3,
    detail: '3 zonas críticas',
    clockWindow: '06:00 h',
    active: false,
    focusX: 11, focusY: 10,
    terrain: 'Generated Image-5.png',
    gameBg: 'Generated Image-5.png',
    description: 'Un sismo interrumpió carreteras costeras y servicios básicos. Planifica una operación resiliente y prepárate para responder a imprevistos en ruta.',
    foxTip: 'Escenario avanzado: mantén la calma ante cambios en el camino y protege la mayor cantidad de familias.'
  }
];

const stages = [
  {
    name: 'Explorar', clock: '06:00', status: 'Reconocimiento activo',
    title: 'Conoce la zona afectada',
    intro: 'Elige la estrategia de reconocimiento inicial para tu equipo de despliegue en territorio.',
    foxLine: 'Analiza el impacto y la velocidad de cada carta táctica antes de confirmar.',
    options: [
      { title: 'Familias aisladas', desc: 'Priorizar sectores incomunicados con menor acceso a suministros.', icon: 'users', s1: ['Cobertura', 90], s2: ['Velocidad', 65] },
      { title: 'Vías principales', desc: 'Evaluar accesos habilitados, puentes y tramos bloqueados.', icon: 'route', s1: ['Cobertura', 70], s2: ['Velocidad', 92] },
      { title: 'Puntos de reunión', desc: 'Identificar albergues seguros para centralizar a la comunidad.', icon: 'home', s1: ['Cobertura', 82], s2: ['Velocidad', 78] }
    ]
  },
  {
    name: 'Acopio', clock: '07:15', status: 'Seleccionando base',
    title: 'Elige una base de acopio',
    intro: 'Define desde qué centro estratégico organizarás y despacharás los suministros.',
    foxLine: 'Equilibra cercanía, volumen de almacenamiento y rapidez de salida.',
    options: [
      { title: 'Centro comunitario', desc: 'Cercano a la población y listo para operar de inmediato.', icon: 'home', s1: ['Capacidad', 68], s2: ['Cercanía', 94] },
      { title: 'Bodega municipal', desc: 'Máxima capacidad de inventario con ruta de acceso más larga.', icon: 'box', s1: ['Capacidad', 96], s2: ['Cercanía', 62] },
      { title: 'Escuela local', desc: 'Punto céntrico y seguro para coordinar brigadas voluntarias.', icon: 'shield', s1: ['Capacidad', 78], s2: ['Cercanía', 84] }
    ]
  },
  {
    name: 'Inventario', clock: '08:30', status: 'Cargando suministros',
    title: 'Prepara los suministros',
    intro: 'El espacio del primer convoy es limitado. Selecciona la carga prioritaria.',
    foxLine: 'Cada lote responde a una necesidad crítica de las primeras horas.',
    options: [
      { title: 'Agua y alimentos', desc: 'Kits esenciales de hidratación y alimentación familiar.', icon: 'drop', s1: ['Urgencia', 95], s2: ['Volumen', 85] },
      { title: 'Kits de higiene', desc: 'Protección sanitaria y cuidado preventivo comunitario.', icon: 'shield', s1: ['Urgencia', 75], s2: ['Volumen', 65] },
      { title: 'Botiquines', desc: 'Insumos de primeros auxilios y atención médica básica.', icon: 'cross', s1: ['Urgencia', 88], s2: ['Volumen', 55] }
    ]
  },
  {
    name: 'Transporte', clock: '09:45', status: 'Asignando flota',
    title: 'Organiza el transporte',
    intro: 'Elige la unidad que trasladará el convoy desde la base hacia la comunidad.',
    foxLine: 'Compara capacidad de carga frente a la tracción en caminos afectados.',
    options: [
      { title: 'Camión de carga', desc: 'Mayor volumen para despachar más kits en menos viajes.', icon: 'truck', s1: ['Capacidad', 95], s2: ['Agilidad', 60] },
      { title: 'Vehículo todoterreno', desc: 'Alta tracción para vías lastradas o pasos estrechos.', icon: 'compass', s1: ['Capacidad', 68], s2: ['Agilidad', 94] },
      { title: 'Dos vehículos ligeros', desc: 'Divide la carga en paralelo por dos corredores activos.', icon: 'route', s1: ['Capacidad', 80], s2: ['Agilidad', 84] }
    ]
  },
  {
    name: 'Imprevisto', clock: '11:00', status: 'Alerta en ruta', alert: true,
    title: 'Cambio inesperado en la ruta',
    intro: 'El convoy reporta un bloqueo en la vía principal. Decide cómo reajustar la operación.',
    foxLine: 'Alerta de campo activa: tu respuesta define si el convoy llega dentro del plazo.',
    options: [
      { title: 'Ruta alternativa', desc: 'Desviar el convoy por un corredor secundario con precaución.', icon: 'route', s1: ['Rapidez', 88], s2: ['Seguridad', 72] },
      { title: 'Esperar revisión', desc: 'Asegurar la estabilidad de la vía antes de continuar el paso.', icon: 'clock', s1: ['Rapidez', 58], s2: ['Seguridad', 96] },
      { title: 'Apoyo local', desc: 'Coordinar con brigadas comunitarias que conocen atajos seguros.', icon: 'users', s1: ['Rapidez', 82], s2: ['Seguridad', 86] }
    ]
  },
  {
    name: 'Recepción', clock: '12:30', status: 'Entrega en destino',
    title: 'Organiza la entrega en destino',
    intro: 'El convoy arribó a la comunidad. Define el protocolo de recepción y reparto final.',
    foxLine: 'Última decisión táctica antes de cerrar la misión y recibir tu rango.',
    options: [
      { title: 'Líderes locales', desc: 'Distribución transparente coordinada con representantes de zona.', icon: 'users', s1: ['Orden', 92], s2: ['Alcance', 84] },
      { title: 'Punto central', desc: 'Instalar un centro señalizado de entrega rápida y segura.', icon: 'pin', s1: ['Orden', 85], s2: ['Alcance', 88] },
      { title: 'Familias vulnerables', desc: 'Atender primero a adultos mayores, niños y hogares críticos.', icon: 'shield', s1: ['Orden', 88], s2: ['Alcance', 94] }
    ]
  }
];


// Caso inspirado en el informe de situación de Pimocha.
const pimochaStages = [
  { ...stages[0], title:'Comprende la emergencia', intro:'Identifica la necesidad que debe orientar la operación.', correct:[0], explanation:'El COE solicita alimentos para 120 familias durante 6 días.', options:[
    {...stages[0].options[0], title:'Alimentos para 120 familias', desc:'Atender durante 6 días a 480 personas en el albergue.'},
    {...stages[0].options[1], title:'Reconstruir el puente', desc:'Concentrar la operación en la infraestructura colapsada.'},
    {...stages[0].options[2], title:'Trasladar el albergue', desc:'Mover a todas las familias antes de organizar los alimentos.'}] },
  { ...stages[1], title:'Encuentra el abastecimiento', intro:'El informe identifica dos lugares con kits. Elige una fuente disponible.', correct:[0,1], explanation:'Hay kits en el GAD Municipal de Babahoyo y en la bodega zonal de Durán.', options:[
    {...stages[1].options[0], title:'GAD Municipal de Babahoyo', desc:'Centro de acopio municipal con kits de primera respuesta.'},
    {...stages[1].options[1], title:'Bodega zonal de Durán', desc:'Bodega de asistencia humanitaria con kits de primera respuesta.'},
    {...stages[1].options[2], title:'Escuela de Pimocha', desc:'Es el albergue y destino; no figura como fuente de kits.'}] },
  { ...stages[2], title:'Prepara la ayuda', intro:'Selecciona la carga que responde al pedido del COE.', correct:[0], explanation:'La misión pide alimentos para las familias durante 6 días.', options:[
    {...stages[2].options[0], title:'Kits de alimentos', desc:'Preparar alimentos para las familias albergadas.'},
    {...stages[2].options[1], title:'Solo kits de higiene', desc:'Apoyo sanitario que no cubre la necesidad de alimentación.'},
    {...stages[2].options[2], title:'Solo botiquines', desc:'Atención médica que no cubre la necesidad de alimentación.'}] },
  { ...stages[3], title:'Organiza el traslado', intro:'La vía directa está cerrada. Elige un acceso habilitado.', correct:[1], explanation:'El puente de la vía directa colapsó; la vía lastrada sur sigue habilitada.', options:[
    {...stages[3].options[0], title:'Vía directa Babahoyo–Pimocha', desc:'El puente de esta ruta colapsó y el paso está cerrado.'},
    {...stages[3].options[1], title:'Vía lastrada sur', desc:'El acceso alternativo permanece habilitado según el informe.'},
    {...stages[3].options[2], title:'Cruzar por el río', desc:'El informe no confirma un cruce seguro ni transporte disponible.'}] },
  { ...stages[4], title:'Responde al imprevisto', intro:'Se reporta una dificultad adicional en ruta. ¿Cómo actúas?', correct:[0], explanation:'Verifica las condiciones y coordina con las brigadas antes de continuar.', options:[
    {...stages[4].options[0], title:'Coordinar y verificar el paso', desc:'Consultar con brigadas locales antes de continuar.'},
    {...stages[4].options[1], title:'Ignorar la alerta', desc:'Continuar sin confirmar las condiciones del camino.'},
    {...stages[4].options[2], title:'Usar el puente colapsado', desc:'Regresar a la vía directa cerrada para intentar cruzar.'}] },
  { ...stages[5], title:'Comprueba la entrega', intro:'La ayuda llega a la escuela. ¿Cómo cierras la operación?', correct:[0], explanation:'Registrar la recepción permite comprobar la entrega y darle seguimiento.', options:[
    {...stages[5].options[0], title:'Registrar y coordinar la entrega', desc:'Confirmar con los responsables qué se recibió y a quién se entregó.'},
    {...stages[5].options[1], title:'Dejar la carga sin registro', desc:'Descargar sin confirmar su recepción.'},
    {...stages[5].options[2], title:'Volver con la carga', desc:'Regresar a la base sin verificar las necesidades del albergue.'}] }
];

const students = [
  { name: 'María Paredes', email: 'mparedes@utpl.edu.ec', alt1: '75% · 07:45 h', alt2: '100% · 06:30 h', attempts: 3, scores: [2.5, 3.0, 1.4, 1.3, 1.3], note: 'Excelente optimización en la Alternativa 2 consolidando dos viajes óptimos.' },
  { name: 'Carlos Mendoza', email: 'cmendoza@utpl.edu.ec', alt1: '80% · 07:10 h', alt2: '95% · 06:50 h', attempts: 4, scores: [2.2, 2.7, 1.3, 1.3, 1.3], note: 'Buena gestión de inventario; puede mejorar el margen horario.' },
  { name: 'Andrea Loja', email: 'aloja@utpl.edu.ec', alt1: '60% · 08:20 h', alt2: '90% · 07:40 h', attempts: 5, scores: [2.1, 2.5, 1.2, 1.2, 1.2], note: 'Logró corregir la ruta bloqueada en su segunda alternativa.' },
  { name: 'Diego Sarango', email: 'dsarango@utpl.edu.ec', alt1: '100% · 06:30 h', alt2: '100% · 06:10 h', attempts: 2, scores: [2.5, 3.0, 1.5, 1.4, 1.4], note: 'Desempeño sobresaliente desde el primer intento.' }
];

const rubricMeta = [
  { label: 'Pertinencia de la asignación', weight: '25%', max: 2.5 },
  { label: 'Oportunidad (entrega en plazo)', weight: '30%', max: 3.0 },
  { label: 'Uso de recursos (viajes y stock)', weight: '15%', max: 1.5 },
  { label: 'Respuesta a imprevistos', weight: '15%', max: 1.5 },
  { label: 'Análisis comparativo Alt 1 vs 2', weight: '15%', max: 1.5 }
];

let loginRole = 'student';
let region = 0;
let stage = 0;
let selected = -1;
let feedback = '';
let alternatives = [];
let answers = [];
let teacherTab = 'cases'; // cases | grading | courses
let selectedStudent = 0;
let savedToast = '';
let completed = new Set(JSON.parse(localStorage.getItem('alista_done') || '[]'));

// Exploratory Map Pan/Zoom State
let mapState = { x: -6, y: 0, scale: 1.06 };

const icons = {
  cross: "<path d='M12 4v16M4 12h16'/>",
  pin: "<path d='M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z'/><circle cx='12' cy='10' r='2.5'/>",
  arrow: "<path d='M5 12h14m-6-6 6 6-6 6'/>",
  arrowLeft: "<path d='M19 12H5m6 6-6-6 6-6'/>",
  clock: "<circle cx='12' cy='12' r='9'/><path d='M12 7v5l3 2'/>",
  star: "<polygon points='12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2' fill='currentColor'/>",
  check: "<path d='M20 6 9 17l-5-5'/>",
  play: "<polygon points='6 4 20 12 6 20 6 4' fill='currentColor'/>",
  compass: "<circle cx='12' cy='12' r='10'/><polygon points='16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76'/>",
  plus: "<path d='M12 5v14M5 12h14'/>",
  minus: "<path d='M5 12h14'/>",
  target: "<circle cx='12' cy='12' r='8'/><circle cx='12' cy='12' r='2'/><path d='M12 2v3m0 14v3M2 12h3m14 0h3'/>",
  user: "<circle cx='12' cy='8' r='4'/><path d='M4 20c0-4 3.6-7 8-7s8 3 8 7'/>",
  board: "<rect x='3' y='4' width='18' height='14' rx='2'/><path d='M8 21h8m-4-3v3'/>",
  layers: "<polygon points='12 2 2 7 12 12 22 7 12 2'/><polyline points='2 12 12 17 22 12'/><polyline points='2 17 12 22 22 17'/>",
  download: "<path d='M12 3v12m0 0 4-4m-4 4-4-4M4 19h16'/>",
  refresh: "<path d='M3 12a9 9 0 1 0 3-6.7L3 8m0-5v5h5'/>",
  shield: "<path d='M12 3 4 7v5c0 5 3.5 8.5 8 10 4.5-1.5 8-5 8-10V7l-8-4Z'/>",
  users: "<path d='M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2'/><circle cx='9' cy='7' r='4'/><path d='M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75'/>",
  route: "<circle cx='6' cy='19' r='3'/><path d='M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15'/><circle cx='18' cy='5' r='3'/>",
  home: "<path d='M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z'/>",
  box: "<path d='M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z'/><path d='m3.3 7 8.7 5 8.7-5M12 22V12'/>",
  drop: "<path d='M12 2.7 6.3 10a7 7 0 1 0 11.4 0L12 2.7Z'/>",
  truck: "<path d='M10 17h4V5H2v12h3m10 0h2l3-4v-3h-5v7'/><circle cx='7.5' cy='17.5' r='2.5'/><circle cx='17.5' cy='17.5' r='2.5'/>",
  alert: "<path d='M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z'/><path d='M12 9v4m0 4h.01'/>",
  sliders: "<line x1='4' y1='21' x2='4' y2='14'/><line x1='4' y1='10' x2='4' y2='3'/><line x1='12' y1='21' x2='12' y2='12'/><line x1='12' y1='8' x2='12' y2='3'/><line x1='20' y1='21' x2='20' y2='16'/><line x1='20' y1='12' x2='20' y2='3'/><line x1='1' y1='14' x2='7' y2='14'/><line x1='9' y1='8' x2='15' y2='8'/><line x1='17' y1='16' x2='23' y2='16'/>"
};
const icon = (name) => `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function saveDone(id) {
  completed.add(id);
  localStorage.setItem('alista_done', JSON.stringify([...completed]));
}

const brandLogoSvg = `<svg class="brand-logo-svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
  <path d="M16 3L26.5 7.2V15.4C26.5 21.7 22 26.7 16 29C10 26.7 5.5 21.7 5.5 15.4V7.2L16 3Z" fill="#133d33" stroke="#0a2620" stroke-width="1.3" stroke-linejoin="round"/>
  <path d="M16 4.8L24.8 8.3V15.3C24.8 20.5 21.1 24.7 16 26.8C10.9 24.7 7.2 20.5 7.2 15.3V8.3L16 4.8Z" stroke="rgba(245,195,88,0.45)" stroke-width="1"/>
  <rect x="13.6" y="9.3" width="4.8" height="13.2" rx="1.6" fill="#fcf7eb"/>
  <rect x="9.4" y="13.5" width="13.2" height="4.8" rx="1.6" fill="#fcf7eb"/>
  <circle cx="16" cy="15.9" r="1.45" fill="#eab349"/>
</svg>`;

function renderHud(sub, rightButtons = '', extraPills = '') {
  return `
    <header class="game-hud">
      <div class="brand">
        <div class="brand-emblem">${brandLogoSvg}</div>
        <div class="brand-text">
          <div class="brand-title">ALISTA RESCUE</div>
          <span class="brand-sub">${sub}</span>
        </div>
      </div>
      <div class="hud-center">
        <span class="hud-pill gold">${icon('star')} Misiones: ${completed.size} / ${regions.length}</span>
        ${extraPills}
      </div>
      <div class="hud-actions">${rightButtons}</div>
    </header>
  `;
}

/* ================= SCREEN 1: INICIAR SESIÓN ================= */
function login() {
  app.innerHTML = `
    <main class="login-scene">
      <div class="scene-bg" style="background-image:url('assets/Generated Image.png')"></div>
      <div class="scene-vignette"></div>
      <section class="login-shell anim-in">
        <div class="login-hero">
          <div class="login-hero-top">
            <div class="brand-emblem">${brandLogoSvg}</div>
            <div class="login-hero-brand">
              <strong>ALISTA RESCUE</strong>
              <span>Simulador Humanitario · UTPL</span>
            </div>
          </div>
          <div class="mascot-stage">
            <img class="mascot-popout" src="assets/fox-cutout.png" alt="Coordinador 3D de ALISTA Rescue">
          </div>
        </div>
        <div class="login-form-pane">
          <div>
            <span class="eyebrow">Acceso Institucional UTPL</span>
            <h2 style="margin-top:8px;">Iniciar sesión</h2>
            <p class="lead">Ingresa con tu cuenta institucional para acceder a tus misiones o al panel de evaluación docente.</p>
          </div>

          <div class="role-switch" role="tablist" aria-label="Seleccionar rol">
            <button class="role-btn ${loginRole === 'student' ? 'active' : ''}" data-role="student">${icon('user')} Estudiante</button>
            <button class="role-btn ${loginRole === 'teacher' ? 'active' : ''}" data-role="teacher">${icon('board')} Docente</button>
          </div>

          <div class="field">
            <label for="email">Correo institucional</label>
            <input id="email" type="email" value="${loginRole === 'teacher' ? 'eriofrio@utpl.edu.ec' : 'mparedes@utpl.edu.ec'}" placeholder="usuario@utpl.edu.ec">
          </div>
          <div class="field">
            <label for="pass">Contraseña</label>
            <input id="pass" type="password" value="••••••••" placeholder="••••••••">
          </div>

          <button class="btn-game btn-primary btn-full" data-action="signin">
            ${icon('play')} Iniciar sesión ${loginRole === 'teacher' ? 'como Docente' : ''}
          </button>
        </div>
      </section>
    </main>
  `;
}

/* ================= SCREEN 2: FULL-BLEED EXPLORATORY ATLAS ================= */
function applyMapTransform() {
  const canvas = app.querySelector('#atlasCanvas');
  if (!canvas) return;
  canvas.style.transform = `translate(calc(-50% + ${mapState.x}%), calc(-50% + ${mapState.y}%)) scale(${mapState.scale})`;
}

function atlas() {
  mapState = { x: -6, y: 0, scale: 1.06 };
  app.innerHTML = `
    <main class="atlas-scene">
      <div class="atlas-viewport" id="atlasViewport">
        <div class="atlas-canvas" id="atlasCanvas" role="img" aria-label="Mapa 3D exploratorio de emergencias del Ecuador">
          ${regions.map((r, i) => `
            <button class="map-pin p${i} ${completed.has(r.id) ? 'done' : ''}" data-region="${i}" data-pin="${i}">
              <span class="pin-beacon">${completed.has(r.id) ? icon('check') : icon('pin')}</span>
              <span class="pin-label">${esc(r.name.toUpperCase())} ${completed.has(r.id) ? icon('star') : ''}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="atlas-overlay">
        ${renderHud(
          'ATLAS EXPLORATORIO DEL ECUADOR · Arrastra o haz zoom para recorrer el territorio',
          `<button class="hud-btn accent" data-action="teacher">${icon('board')} Panel Docente</button>
           <button class="hud-btn" data-action="exit">Cerrar sesión</button>`,
          `<span class="hud-pill">${icon('compass')} Vista Exploratoria</span>`
        )}

        <div class="atlas-body">
          <aside class="mission-drawer anim-in">
            <div class="drawer-head">
              <h1>Emergencias</h1>
              <span class="eyebrow">3 Regiones</span>
            </div>
            <p class="drawer-sub">Explora el mapa libremente o selecciona una región para enfocar y desplegar tu equipo.</p>
            ${regions.map((r, i) => `
              <button class="mission-card" data-region="${i}" data-card="${i}">
                <div class="mc-top">
                  <span class="mc-region">${icon('pin')} ${esc(r.name)} ${completed.has(r.id) ? '· Completada' : ''}</span>
                  <span class="diff-tag diff-${i}">Nivel ${r.levelNum} · ${r.level}</span>
                </div>
                <div class="mc-title">${esc(r.event)}</div>
                <div class="mc-meta">
                  <span>${esc(r.detail)} · ${r.clockWindow}</span>
                  <span class="mc-cta">Explorar ${icon('arrow')}</span>
                </div>
              </button>
            `).join('')}
          </aside>
        </div>

        <div class="atlas-bottom-bar">
          <div class="map-controls">
            <button class="map-ctrl-btn" id="zoomIn" title="Acercar">${icon('plus')}</button>
            <button class="map-ctrl-btn" id="zoomOut" title="Alejar">${icon('minus')}</button>
            <button class="map-ctrl-btn" id="zoomReset" title="Centrar Ecuador">${icon('target')} Centrar</button>
          </div>
          <div class="map-tip">${icon('compass')} Arrastra el mapa o usa la rueda del mouse para explorar Ecuador</div>
        </div>
      </div>
    </main>
  `;

  applyMapTransform();

  // Interactive Drag/Pan + Wheel Zoom
  const vp = app.querySelector('#atlasViewport');
  let dragging = false, startX = 0, startY = 0, origX = 0, origY = 0;

  vp.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    dragging = true;
    vp.classList.add('dragging');
    startX = e.clientX; startY = e.clientY;
    origX = mapState.x; origY = mapState.y;
    vp.setPointerCapture(e.pointerId);
  });
  vp.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    const dx = ((e.clientX - startX) / window.innerWidth) * 100;
    const dy = ((e.clientY - startY) / window.innerHeight) * 100;
    mapState.x = Math.max(-24, Math.min(18, origX + dx));
    mapState.y = Math.max(-20, Math.min(20, origY + dy));
    applyMapTransform();
  });
  const endDrag = () => { dragging = false; vp.classList.remove('dragging'); };
  vp.addEventListener('pointerup', endDrag);
  vp.addEventListener('pointercancel', endDrag);

  vp.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.14 : -0.14;
    mapState.scale = Math.max(0.95, Math.min(1.85, +(mapState.scale + delta).toFixed(2)));
    applyMapTransform();
  }, { passive: false });

  app.querySelector('#zoomIn').onclick = () => { mapState.scale = Math.min(1.85, +(mapState.scale + 0.18).toFixed(2)); applyMapTransform(); };
  app.querySelector('#zoomOut').onclick = () => { mapState.scale = Math.max(0.95, +(mapState.scale - 0.18).toFixed(2)); applyMapTransform(); };
  app.querySelector('#zoomReset').onclick = () => { mapState = { x: -6, y: 0, scale: 1.06 }; applyMapTransform(); };

  // Hovering a mission card smoothly flies the map toward that region!
  app.querySelectorAll('[data-card]').forEach((card) => {
    const idx = Number(card.dataset.card);
    const pin = app.querySelector(`[data-pin="${idx}"]`);
    card.addEventListener('mouseenter', () => {
      if (pin) pin.classList.add('is-hover');
      mapState = { x: regions[idx].focusX - 8, y: regions[idx].focusY, scale: 1.24 };
      applyMapTransform();
    });
    card.addEventListener('mouseleave', () => {
      if (pin) pin.classList.remove('is-hover');
      mapState = { x: -6, y: 0, scale: 1.06 };
      applyMapTransform();
    });
  });
}

/* ================= SCREEN 3: MISSION BRIEFING ================= */
function detail() {
  const r = regions[region];
  app.innerHTML = `
    <main class="world-scene" style="--terrain:url('assets/${r.terrain}')">
      <div class="world-bg"></div>
      <div class="world-scrim"></div>
      ${renderHud(
        `ECUADOR / ${esc(r.name.toUpperCase())} · Informe de Misión`,
        `<button class="hud-btn" data-action="atlas">${icon('arrowLeft')} Atlas</button>`,
        `<span class="hud-pill clock">${icon('clock')} Ventana ${r.clockWindow}</span>`
      )}
      <div class="world-inner">
        <div class="world-grid">
          <section class="parchment-panel anim-in">
            <span class="eyebrow">Nivel ${r.levelNum} · ${r.level} · ${r.code}</span>
            <h1>${esc(r.event)}</h1>
            <p class="lead">${esc(r.description)}</p>
            ${region === 0 ? `<div class="mission-brief"><strong>Lo que sabemos</strong><p>Desde la madrugada del 8 de marzo, las lluvias desbordaron el río. 120 familias (480 personas) perdieron sus alimentos y permanecen en un albergue temporal en la escuela de Pimocha. El puente de la vía directa Babahoyo–Pimocha colapsó; la vía lastrada sur continúa habilitada.</p><p>Hay kits de primera respuesta en el centro de acopio del GAD Municipal de Babahoyo y en la bodega zonal de Durán.</p></div><div class="mission-objective"><strong>Tu misión</strong><p>Organiza la entrega de alimentos para 6 días a las familias albergadas, dentro de la ventana de operación.</p></div>` : ''}
            <div class="kpi-strip">
              <div class="kpi-tile"><small>Región</small><strong>${esc(r.name)}</strong></div>
              <div class="kpi-tile"><small>Alcance</small><strong>${region === 0 ? "480 personas · 120 familias" : esc(r.detail)}</strong></div>
              <div class="kpi-tile"><small>Recorrido</small><strong>6 etapas tácticas</strong></div>
            </div>
            <div class="diorama-preview" style="background-image:url('assets/${r.terrain}')">
              <span class="diorama-badge">${icon('pin')} Vista táctica isométrica · ${esc(r.name)}</span>
            </div>
            <button class="btn-game btn-primary btn-full" data-action="start">${icon('play')} Desplegar equipo y comenzar misión ${icon('arrow')}</button>
          </section>

          <aside class="companion-card anim-in">
            <img src="assets/Generated Image-3.png" alt="Coordinador de Campo">
            <h2>Briefing del Equipo</h2>
            <p>${esc(r.foxTip)}</p>${region === 0 ? `<div class="briefing-notes"><strong>06:00–16:00</strong><span>8 de marzo de 2026 · plazo flexible</span><strong>Ruta de la misión</strong><span>Comprender · abastecer · preparar · trasladar · responder · comprobar</span><strong>Cómo se juega</strong><span>Comprueba cada decisión, corrige si es necesario y compara dos alternativas. Los tiempos son ilustrativos.</span></div>` : ''}
            <div class="progress-ring-box">
              <div class="progress-top"><span>Estado de la misión</span><span>${completed.has(r.id) ? 'Completada' : 'Lista para iniciar'}</span></div>
              <div class="progress-track"><div class="progress-fill" style="width:${completed.has(r.id) ? 100 : 12}%"></div></div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  `;
}

/* ================= SCREEN 4: GAMIFIED SIMULATION STAGES ================= */
function game() {
  const s = (region === 0 ? pimochaStages : stages)[stage];
  const r = regions[region];
  const pct = Math.round(((stage + (selected >= 0 ? 0.5 : 0)) / stages.length) * 100);
  const convoyPct = Math.round((stage / (stages.length - 1)) * 100);
  const xpEarned = stage * 55;
  const activeOpt = selected >= 0 ? s.options[selected] : null;
  const readiness = Math.min(100, 30 + stage * 12 + (selected >= 0 ? 8 : 0));

  app.innerHTML = `
    <main class="world-scene" style="--terrain:url('assets/${r.gameBg}')">
      <div class="world-bg"></div>
      <div class="world-scrim"></div>
      ${renderHud(
        `${esc(r.name.toUpperCase())} · ${esc(r.event)}`,
        `<button class="hud-btn" data-action="atlas">${icon('arrowLeft')} Atlas</button>`,
        `<span class="hud-pill clock">${icon('clock')} ${region === 0 ? 'Ventana 06:00–16:00' : `Simulado ${s.clock}`}</span>
         ${region !== 0 ? `<span class="hud-pill">${icon('shield')} +${xpEarned} XP</span>` : ''}`
      )}
      <div class="world-inner">
        <div class="trail-bar">
          ${stages.map((x, i) => `
            <span class="step-pill ${i < stage ? 'done' : i === stage ? 'active' : ''}">
              <span>${i < stage ? icon('check') : i + 1}</span>
              <span class="step-label">${x.name}</span>
            </span>
          `).join('')}
          <span class="step-pill"><span>${icon('star')}</span><span class="step-label">Logro</span></span>
        </div>

        <div class="convoy-track">
          <span class="convoy-node">Base de Acopio</span>
          <div class="convoy-rail">
            <div class="convoy-fill" style="width:${convoyPct}%"></div>
            <div class="convoy-marker" style="left:${convoyPct}%">${icon('truck')}</div>
          </div>
          <span class="convoy-node">${esc(r.name)} · ${s.status}</span>
        </div>

        <div class="world-grid">
          <section class="parchment-panel anim-in ${s.alert ? 'is-alert' : ''}">
            <span class="eyebrow ${s.alert ? 'alert' : ''}">${s.alert ? icon('alert') : icon('compass')} Etapa ${stage + 1} de ${stages.length} · ${s.name}</span>
            <h1>${s.title}</h1>
            <p class="lead">${s.intro}</p>
            <div class="choices-deck" role="group" aria-label="Cartas tácticas de la etapa">
              ${s.options.map((o, i) => `
                <button class="tactical-card ${selected === i ? 'selected' : ''}" data-choice="${i}" aria-pressed="${selected === i}">
                  <div class="tc-head">
                    <span class="tc-icon">${icon(o.icon)}</span>
                    <span class="tc-badge">${selected === i ? 'Seleccionada' : `Carta 0${i + 1}`}</span>
                  </div>
                  <div class="tc-title">${o.title}</div>
                  <div class="tc-desc">${o.desc}</div>
                  ${region !== 0 ? `<div class="tc-stats">
                    <div class="tc-stat-row"><span>${o.s1[0]}</span><span class="tc-bar"><i style="width:${o.s1[1]}%"></i></span></div>
                    <div class="tc-stat-row"><span>${o.s2[0]}</span><span class="tc-bar"><i style="width:${o.s2[1]}%"></i></span></div>
                  </div>` : ''}
                </button>
              `).join('')}
            </div>
            ${feedback ? `<div class="decision-feedback" role="status">${icon('alert')} ${esc(feedback)}</div>` : ''}
            <div class="actions-row">
              ${stage > 0 ? `<button class="btn-game btn-secondary" data-action="back">${icon('arrowLeft')} Anterior</button>` : ''}
              <button class="btn-game ${stage === stages.length - 1 ? 'btn-gold' : 'btn-primary'}" style="flex:1" data-action="next" ${selected < 0 ? 'disabled' : ''}>
                ${stage === stages.length - 1 ? `${icon('star')} Completar operación y recibir rango` : `${icon('play')} ${region === 0 ? 'Comprobar decisión' : 'Confirmar carta táctica y avanzar'} ${icon('arrow')}`}
              </button>
            </div>
          </section>

          <aside class="companion-card anim-in">
            <span class="radio-header"><span class="radio-dot"></span> Radio de Campo</span>
            <img src="assets/Generated Image-3.png" alt="Coordinador de Campo">
            <h2>${activeOpt ? 'Estrategia seleccionada' : 'Bitácora Táctica'}</h2>
            <p>${activeOpt ? `Has elegido «${esc(activeOpt.title)}». Confirma tu carta para avanzar el convoy hacia la siguiente fase.` : esc(s.foxLine)}</p>
            <div class="stat-meters">
              <div class="meter-mini">
                <div class="meter-mini-top"><span>Avance de la operación</span><span>${pct}%</span></div>
                <div class="meter-mini-track"><div class="meter-mini-fill" style="width:${Math.max(8, pct)}%"></div></div>
              </div>
              ${region !== 0 ? `<div class="meter-mini">
                <div class="meter-mini-top"><span>Preparación del convoy</span><span>${readiness}%</span></div>
                <div class="meter-mini-track"><div class="meter-mini-fill" style="width:${readiness}%"></div></div>
              </div>` : ''}
            </div>
          </aside>
        </div>
      </div>
    </main>
  `;
}

/* ================= SCREEN 5: VICTORY RESULTS ================= */
function results() {
  const r = regions[region];
  if (region === 0) { pimochaResults(); return; }
  saveDone(r.id);
  app.innerHTML = `
    <main class="world-scene" style="--terrain:url('assets/${r.terrain}')">
      <div class="world-bg"></div>
      <div class="world-scrim"></div>
      ${renderHud(
        `MISIÓN COMPLETADA · ${esc(r.name.toUpperCase())}`,
        `<button class="hud-btn" data-action="atlas">${icon('arrowLeft')} Atlas</button>`,
        `<span class="hud-pill gold">${icon('star')} +350 XP · Operación Exitosa</span>`
      )}
      <div class="world-inner">
        <div class="world-grid">
          <section class="parchment-panel anim-in">
            <span class="eyebrow">${icon('check')} Operación Completada</span>
            <h1>La ayuda llegó a ${esc(r.name)}</h1>
            <p class="lead">Completaste las 6 etapas tácticas en <strong>${esc(r.event)}</strong>. Aquí tienes tu bitácora final de decisiones:</p>
            <div class="summary-grid">
              ${stages.map((s, i) => `
                <div class="summary-item">
                  <small>${i + 1}. ${s.name} · ${s.clock}</small>
                  <strong>${esc(s.options[answers[i]].title)}</strong>
                </div>
              `).join('')}
            </div>
            <div class="actions-row">
              <button class="btn-game btn-secondary" data-action="start">${icon('refresh')} Rejugar misión</button>
              <button class="btn-game btn-gold" style="flex:1" data-action="atlas">${icon('compass')} Volver al Atlas del Ecuador ${icon('arrow')}</button>
            </div>
          </section>

          <aside class="companion-card anim-in">
            <div class="stars-row">
              <svg class="star-svg" viewBox="0 0 24 24">${icons.star}</svg>
              <svg class="star-svg" viewBox="0 0 24 24">${icons.star}</svg>
              <svg class="star-svg" viewBox="0 0 24 24">${icons.star}</svg>
            </div>
            <span class="rank-badge">${icon('shield')} Estratega Humanitario</span>
            <img src="assets/Generated Image-3.png" alt="Coordinador de Campo">
            <h2>Excelente coordinación</h2>
            <p>Has desbloqueado la insignia de <strong>${esc(r.name)}</strong> en el Atlas del Ecuador.</p>
          </aside>
        </div>
      </div>
    </main>
  `;
}


function pimochaResults() {
  if (alternatives.length < 2) alternatives.push([...answers]);
  const finished = alternatives.length === 2;
  if (finished) saveDone(regions[region].id);
  app.innerHTML = `
    <main class="world-scene" style="--terrain:url('assets/${regions[region].terrain}')">
      <div class="world-bg"></div><div class="world-scrim"></div>
      ${renderHud('PIMOCHA · BITÁCORA DE MISIÓN', `<button class="hud-btn" data-action="atlas">${icon('arrowLeft')} Atlas</button>`, `<span class="hud-pill gold">${icon('star')} ${finished ? 'Comparación completada' : 'Alternativa 1 completada'}</span>`)}
      <div class="world-inner"><div class="world-grid"><section class="parchment-panel anim-in">
        <span class="eyebrow">${icon('check')} ${finished ? 'Dos alternativas registradas' : 'Primera alternativa registrada'}</span>
        <h1>${finished ? 'Compara tus decisiones' : '?Primera ruta completada!'}</h1>
        <p class="lead">${finished ? 'Revisa tus elecciones y reflexiona sobre el origen de los suministros. Ambas alternativas cumplen las comprobaciones del caso.' : 'Tu bitácora está lista. Resuelve el caso una segunda vez para comparar tus decisiones.'}</p>
        <div class="comparison-list">${pimochaStages.map((s, i) => `<div class="comparison-row"><strong>${i + 1}. ${esc(s.title)}</strong><span>Alternativa 1: ${esc(s.options[alternatives[0][i]].title)}</span>${finished ? `<span>Alternativa 2: ${esc(s.options[alternatives[1][i]].title)}</span>` : ''}</div>`).join('')}</div>
        <p class="prototype-note">Este prototipo comprueba decisiones narrativas; no calcula existencias, viajes, entregas reales ni tiempos de llegada.</p>
        <div class="actions-row">${!finished ? `<button class="btn-game btn-primary" data-action="second">${icon('refresh')} Jugar alternativa 2</button>` : `<button class="btn-game btn-secondary" data-action="start">${icon('refresh')} Volver a jugar</button><button class="btn-game btn-gold" data-action="atlas">${icon('compass')} Volver al atlas</button>`}</div>
      </section><aside class="companion-card anim-in"><span class="rank-badge">${icon('star')} ${finished ? 'Estratega en formación' : '¡Sigue adelante!'}</span><img src="assets/Generated Image-3.png" alt="Coordinador de Campo"><h2>${finished ? 'Misión reflexionada' : 'Hay otra forma de ayudar'}</h2><p>${finished ? 'Compara las dos fuentes de abastecimiento y piensa qué información adicional necesitarías para elegir entre ellas.' : 'Prueba otra fuente de abastecimiento en tu segunda alternativa y observa qué cambia.'}</p></aside></div></div>
    </main>`;
}

/* ================= SCREEN 6: PANEL DOCENTE (P0) ================= */
function teacher() {
  const st = students[selectedStudent];
  const totalScore = st.scores.reduce((a, b) => a + b, 0).toFixed(1);

  let bodyHtml = '';

  if (teacherTab === 'cases') {
    bodyHtml = `
      <div class="teacher-grid">
        <section class="parchment-panel anim-in">
          <span class="eyebrow">HU-3.1 a HU-4.1 · Configuración y Activación</span>
          <h1>Casos del Curso GRD-2026</h1>
          <p class="lead">Activa o pausa escenarios para tus estudiantes, revisa la coherencia de las 10 fichas o prueba el caso en modo vista previa.</p>
          ${regions.map((r, i) => `
            <div class="case-row-card">
              <div>
                <div style="display:flex;align-items:center;gap:8px;margin-bottom:4px;">
                  <strong>${r.code} · ${esc(r.name)}</strong>
                  <span class="status-chip ${r.active ? 'on' : 'off'}">${r.active ? 'Activo en curso' : 'Borrador'}</span>
                </div>
                <div style="font-size:13px;color:var(--forest-muted);">${esc(r.event)} · Nivel ${r.level} · ${esc(r.detail)}</div>
              </div>
              <div style="display:flex;gap:8px;flex:none;">
                <button class="btn-game btn-secondary" style="padding:8px 12px;font-size:12px;" data-toggle-case="${i}">${r.active ? 'Pausar' : 'Activar'}</button>
                <button class="btn-game btn-primary" style="padding:8px 14px;font-size:12px;" data-preview-case="${i}">Vista previa ${icon('arrow')}</button>
              </div>
            </div>
          `).join('')}
        </section>

        <aside class="parchment-panel anim-in" style="display:flex;flex-direction:column;gap:12px;">
          <span class="eyebrow">HU-3.10 · Verificador de Coherencia</span>
          <h2 style="margin:0;font-size:22px;">Validación de 10 Fichas</h2>
          <div class="coherence-box">
            <strong>${icon('check')} Coherencia verificada en casos activos</strong><br>
            Todas las zonas afectadas cuentan con centros de acopio con existencias, rutas habilitadas compatibles y al menos una solución viable dentro del plazo.
          </div>
          <div class="kpi-strip" style="grid-template-columns:1fr 1fr;margin:0;">
            <div class="kpi-tile"><small>Estudiantes inscritos</small><strong>42 alumnos</strong></div>
            <div class="kpi-tile"><small>Entregas recibidas</small><strong>38 partidas</strong></div>
          </div>
          <div class="kpi-tile">
            <small>Criterio de mejor alternativa (HU-3.7)</small>
            <strong>Mayor atención oportuna en menor tiempo</strong>
          </div>
        </aside>
      </div>
    `;
  } else if (teacherTab === 'grading') {
    bodyHtml = `
      <div class="teacher-grid">
        <section class="parchment-panel anim-in">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;">
            <div>
              <span class="eyebrow">HU-13.1 a HU-13.4 · Evaluación de Entregas</span>
              <h1>Entregas de Estudiantes</h1>
            </div>
            <button class="btn-game btn-secondary" style="padding:9px 14px;font-size:12.5px;" data-action="exportCsv">${icon('download')} Exportar Excel (CSV)</button>
          </div>
          <p class="lead">Selecciona un estudiante para inspeccionar sus dos alternativas y calificar con la rúbrica configurable.</p>
          <table class="teacher-table">
            <thead><tr><th>Estudiante</th><th>Alternativa 1</th><th>Alternativa 2</th><th>Intentos</th><th>Nota</th></tr></thead>
            <tbody>
              ${students.map((s, i) => {
                const sc = s.scores.reduce((a, b) => a + b, 0).toFixed(1);
                return `
                  <tr class="${i === selectedStudent ? 'sel-row' : ''}" data-student="${i}">
                    <td>${esc(s.name)}</td>
                    <td>${esc(s.alt1)}</td>
                    <td><strong>${esc(s.alt2)}</strong></td>
                    <td>${s.attempts}</td>
                    <td><strong>${sc} / 10</strong></td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </section>

        <aside class="parchment-panel anim-in">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:8px;">
            <span class="eyebrow">Ficha 10d · Rúbrica (100%)</span>
            <span class="status-chip on" style="font-size:13px;">Nota: ${totalScore} / 10</span>
          </div>
          <h2 style="margin:0 0 10px;font-size:20px;">${esc(st.name)}</h2>
          ${rubricMeta.map((m, i) => `
            <div class="rubric-row">
              <div><strong>${m.label}</strong> <span style="color:var(--forest-muted);">(${m.weight})</span></div>
              <div style="display:flex;align-items:center;gap:8px;">
                <input type="range" min="0" max="${m.max}" step="0.1" value="${st.scores[i]}" data-rubric="${i}">
                <strong style="min-width:46px;text-align:right;">${st.scores[i].toFixed(1)}/${m.max}</strong>
              </div>
            </div>
          `).join('')}
          <label style="font-size:12px;font-weight:800;display:block;margin-top:8px;">Retroalimentación para el estudiante</label>
          <textarea class="teacher-note" id="teacherNote">${esc(st.note)}</textarea>
          <button class="btn-game btn-primary btn-full" data-action="saveGrade">${icon('check')} Guardar calificación (${totalScore} / 10)</button>
          ${savedToast ? `<div class="coherence-box" style="margin-top:10px;padding:10px 12px;">${esc(savedToast)}</div>` : ''}
        </aside>
      </div>
    `;
  } else {
    bodyHtml = `
      <div class="teacher-grid">
        <section class="parchment-panel anim-in">
          <span class="eyebrow">HU-1.3 · Gestión de Cursos</span>
          <h1>Curso: Gestión de Riesgos y Desastres</h1>
          <p class="lead">Comparte el código de acceso o importa correos institucionales por CSV para inscribir estudiantes.</p>
          <div class="kpi-strip">
            <div class="kpi-tile"><small>Código de acceso</small><strong>GRD-2026-A</strong></div>
            <div class="kpi-tile"><small>Periodo académico</small><strong>Oct 2026 – Feb 2027</strong></div>
            <div class="kpi-tile"><small>Inscritos</small><strong>42 estudiantes</strong></div>
          </div>
          <div class="coherence-box">
            <strong>Catálogo Base Activo (HU-2.1 a HU-2.3):</strong> 3 territorios GeoJSON (Los Ríos, Cotopaxi, Manabí) · 4 tipos de kits humanitarios · 3 tipos de vehículos configurados.
          </div>
        </section>

        <aside class="parchment-panel anim-in">
          <span class="eyebrow">Catálogo de Kits y Flota</span>
          <h2 style="margin:8px 0 12px;font-size:20px;">Recursos Estándar</h2>
          <div class="case-row-card"><div><strong>KIT-01 · Alimentos familiar</strong><div style="font-size:12px;color:var(--forest-muted);">1 familia · 3 días · 12 kg</div></div><span class="status-chip on">Activo</span></div>
          <div class="case-row-card"><div><strong>KIT-02 · Agua segura</strong><div style="font-size:12px;color:var(--forest-muted);">1 familia · 1 día · 22 kg</div></div><span class="status-chip on">Activo</span></div>
          <div class="case-row-card"><div><strong>VEH-01 · Camión 3,5 t</strong><div style="font-size:12px;color:var(--forest-muted);">480 kg (40 kits) · Pavimentada y lastrada</div></div><span class="status-chip on">Activo</span></div>
          <div class="case-row-card"><div><strong>VEH-02 · Camioneta 4x4</strong><div style="font-size:12px;color:var(--forest-muted);">600 kg (50 kits) · Todo terreno</div></div><span class="status-chip on">Activo</span></div>
        </aside>
      </div>
    `;
  }

  app.innerHTML = `
    <main class="world-scene" style="--terrain:url('assets/Generated Image.png')">
      <div class="world-bg"></div>
      <div class="world-scrim"></div>
      ${renderHud(
        'PANEL DOCENTE P0 · Gestión de casos, cursos y evaluación con rúbrica',
        `<button class="hud-btn accent" data-action="atlas">${icon('compass')} Vista Estudiante</button>
         <button class="hud-btn" data-action="exit">Cerrar sesión</button>`,
        `<span class="hud-pill">${icon('board')} Docente · E. Riofrío</span>`
      )}
      <div class="world-inner">
        <div class="teacher-tabs">
          <button class="tab-btn ${teacherTab === 'cases' ? 'active' : ''}" data-ttab="cases">${icon('layers')} Casos y Activación</button>
          <button class="tab-btn ${teacherTab === 'grading' ? 'active' : ''}" data-ttab="grading">${icon('sliders')} Entregas y Rúbrica</button>
          <button class="tab-btn ${teacherTab === 'courses' ? 'active' : ''}" data-ttab="courses">${icon('user')} Cursos y Catálogos</button>
        </div>
        ${bodyHtml}
      </div>
    </main>
  `;
}

/* ================= GLOBAL EVENTS ================= */
app.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) {
    if (b.dataset.role) { loginRole = b.dataset.role; login(); return; }
    if (b.dataset.region !== undefined) { region = Number(b.dataset.region); detail(); return; }
    if (b.dataset.choice !== undefined) { selected = Number(b.dataset.choice); feedback = ''; game(); return; }
    if (b.dataset.ttab) { teacherTab = b.dataset.ttab; savedToast = ''; teacher(); return; }
    if (b.dataset.toggleCase !== undefined) {
      const idx = Number(b.dataset.toggleCase);
      regions[idx].active = !regions[idx].active;
      teacher(); return;
    }
    if (b.dataset.previewCase !== undefined) {
      region = Number(b.dataset.previewCase);
      detail(); return;
    }
    switch (b.dataset.action) {
      case 'signin': loginRole === 'teacher' ? teacher() : atlas(); break;
      case 'exit': login(); break;
      case 'atlas': atlas(); break;
      case 'teacher': savedToast = ''; teacher(); break;
      case 'start': stage = 0; answers = []; alternatives = []; feedback = ''; selected = -1; game(); break;
      case 'second': stage = 0; answers = []; feedback = ''; selected = -1; game(); break;
      case 'back': stage--; selected = answers[stage] ?? -1; game(); break;
      case 'next':
        if (selected < 0) return;
        if (region === 0 && !pimochaStages[stage].correct.includes(selected)) { feedback = pimochaStages[stage].explanation + ' Ajusta tu decisión y vuelve a intentarlo.'; game(); return; }
        feedback = '';
        answers[stage] = selected;
        stage++;
        selected = answers[stage] ?? -1;
        stage === stages.length ? results() : game();
        break;
      case 'saveGrade': {
        const noteEl = app.querySelector('#teacherNote');
        if (noteEl) students[selectedStudent].note = noteEl.value;
        const sc = students[selectedStudent].scores.reduce((a, x) => a + x, 0).toFixed(1);
        savedToast = `Calificación ${sc}/10 guardada para ${students[selectedStudent].name}.`;
        teacher();
        break;
      }
      case 'exportCsv': {
        const rows = [['Estudiante', 'Correo', 'Alt 1', 'Alt 2', 'Intentos', 'Nota'],
          ...students.map((s) => [s.name, s.email, s.alt1, s.alt2, s.attempts, s.scores.reduce((a, x) => a + x, 0).toFixed(1)])];
        const csv = rows.map((r) => r.join(',')).join('\n');
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'ALISTA_Evaluacion_GRD2026.csv';
        a.click();
        break;
      }
    }
    return;
  }

  const row = e.target.closest('tr[data-student]');
  if (row) {
    selectedStudent = Number(row.dataset.student);
    savedToast = '';
    teacher();
  }
});

app.addEventListener('input', (e) => {
  if (e.target.dataset && e.target.dataset.rubric !== undefined) {
    const idx = Number(e.target.dataset.rubric);
    students[selectedStudent].scores[idx] = parseFloat(e.target.value);
    savedToast = '';
    teacher();
  }
});

login();
