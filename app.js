// app.js - Aplicación SPA para RED TEAM

// ===========================================
// ESTRUCTURAS DE DATOS
// ===========================================

// Map para almacenar las secciones y sus contenidos
const secciones = new Map([
  ['inicio', {
    titulo: 'Inicio',
    contenido: generarContenidoInicio
  }],
  ['servicios', {
    titulo: 'Servicios',
    contenido: generarContenidoServicios
  }],
  ['sobre-nosotros', {
    titulo: 'Sobre Nosotros',
    contenido: generarContenidoSobreNosotros
  }],
  ['contacto', {
    titulo: 'Contacto',
    contenido: generarContenidoContacto
  }],
  ['ubicacion', {
    titulo: 'Ubicación',
    contenido: generarContenidoUbicacion
  }]
]);

// Set para manejar secciones activas
const seccionesActivas = new Set(['inicio']);

// Array para los servicios
const servicios = [
  { id: 1, nombre: 'SEO', descripcion: 'Optimización para buscadores' },
  { id: 2, nombre: 'Apoyo de Comunidad', descripcion: 'Gestión de la interacción con los usuarios' },
  { id: 3, nombre: 'Soporte Técnico', descripcion: 'Asesoría y soporte en plataformas digitales' },
  { id: 4, nombre: 'Marketing en Redes', descripcion: 'Estrategias para TikTok, YouTube, Instagram' }
];

// Array para enlaces de contacto
const enlacesContacto = [
  { plataforma: 'WhatsApp', url: 'https://wa.me/18099582887', texto: '+1 809-958-2887' },
  { plataforma: 'Instagram', url: 'https://www.instagram.com/rdzouo', texto: '@RDZOUO' },
  { plataforma: 'YouTube', url: 'https://www.youtube.com/@RDZOUO', texto: 'RDZOUO' },
  { plataforma: 'TikTok', url: 'https://www.tiktok.com/@rdzouo', texto: 'RDZOUO' }
];

// ===========================================
// FUNCIONES PRINCIPALES
// ===========================================

// Función para inicializar la aplicación
function inicializarApp() {
  console.log('🚀 Inicializando RED TEAM SPA...');
  
  // Generar navegación
  generarNavegacion();
  
  // Cargar sección inicial
  cargarSeccion('inicio');
  
  // Iniciar contador de clientes
  iniciarContadorClientes();
}

// Función para generar la barra de navegación
function generarNavegacion() {
  const nav = document.getElementById('main-nav');
  const ul = document.createElement('ul');
  
  // Usando for...of para iterar sobre el Map
  for (const [clave, valor] of secciones) {
    const li = document.createElement('li');
    const a = document.createElement('a');
    
    a.href = '#';
    a.textContent = valor.titulo;
    a.dataset.seccion = clave;
    
    // Event listener para cambiar sección
    a.addEventListener('click', (e) => {
      e.preventDefault();
      cargarSeccion(clave);
    });
    
    li.appendChild(a);
    ul.appendChild(li);
  }
  
  nav.appendChild(ul);
}

// Función para cargar secciones dinámicamente
function cargarSeccion(seccionId) {
  const main = document.getElementById('contenido');
  
  // Verificar si la sección existe usando if
  if (!secciones.has(seccionId)) {
    console.error('❌ Sección no encontrada:', seccionId);
    return;
  }
  
  // Limpiar contenido anterior
  main.innerHTML = '';
  
  // Obtener datos de la sección
  const seccion = secciones.get(seccionId);
  
  // Usando switch para diferentes comportamientos
  switch(seccionId) {
    case 'inicio':
      console.log('🏠 Cargando página de inicio...');
      break;
    case 'servicios':
      console.log('🛠️ Cargando servicios...');
      break;
    case 'contacto':
      console.log('📞 Cargando formulario de contacto...');
      break;
    default:
      console.log(`📄 Cargando sección: ${seccion.titulo}`);
  }
  
  // Generar contenido específico de la sección
  const contenido = seccion.contenido();
  main.appendChild(contenido);
  
  // Actualizar sección activa en el Set
  actualizarSeccionActiva(seccionId);
}

// Función para actualizar sección activa
function actualizarSeccionActiva(nuevaSeccion) {
  // Limpiar set de secciones activas usando while
  const iterator = seccionesActivas.values();
  let next = iterator.next();
  
  while (!next.done) {
    seccionesActivas.delete(next.value);
    next = iterator.next();
  }
  
  // Agregar nueva sección activa
  seccionesActivas.add(nuevaSeccion);
  
  // Actualizar navegación visual
  actualizarNavegacionVisual();
}

// Función para actualizar la navegación visualmente
function actualizarNavegacionVisual() {
  const links = document.querySelectorAll('#main-nav a');
  
  links.forEach(link => {
    if (seccionesActivas.has(link.dataset.seccion)) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// ===========================================
// GENERADORES DE CONTENIDO
// ===========================================

function generarContenidoInicio() {
  const section = document.createElement('section');
  section.className = 'card';
  section.innerHTML = `
    <h2>Bienvenido a RED TEAM</h2>
    <p><strong>RED TEAM</strong> es un negocio dedicado al <strong>marketing digital de redes sociales</strong>.</p>
    <p>Trabajamos con plataformas como TikTok, YouTube, Instagram y Twitch.</p>
    
    <div class="historia">
      <h3>Mi primer negocio con Edian</h3>
      <figure>
        <img src="foto_con_edian.jpg" alt="Foto con mi primer negocio con Edian" onerror="this.src='https://via.placeholder.com/600x400/ff0000/ffffff?text=RED+TEAM+con+Edian'">
        <figcaption>Foto con mi primer negocio junto a Edian.</figcaption>
      </figure>
    </div>
    
    <div class="contador-clientes">
      <p id="counter">Hemos servido a +12 clientes felices este mes</p>
    </div>
    
    <h3>Servicios destacados:</h3>
    <div class="grid-services" id="servicios-destacados">
      <!-- Los servicios se generarán dinámicamente con JS -->
    </div>
  `;
  
  // Generar servicios destacados usando for loop
  const serviciosDestacados = section.querySelector('#servicios-destacados');
  for (let i = 0; i < 3 && i < servicios.length; i++) {
    const servicio = servicios[i];
    const servicioElement = document.createElement('div');
    servicioElement.className = 'card servicio-item';
    servicioElement.innerHTML = `
      <h4>${servicio.nombre}</h4>
      <p>${servicio.descripcion}</p>
    `;
    serviciosDestacados.appendChild(servicioElement);
  }
  
  return section;
}

function generarContenidoServicios() {
  const section = document.createElement('section');
  section.className = 'card';
  section.innerHTML = '<h2>Nuestros Servicios</h2>';
  
  const grid = document.createElement('div');
  grid.className = 'grid-services';
  
  // Usando forEach para generar todos los servicios
  servicios.forEach(servicio => {
    const servicioElement = document.createElement('div');
    servicioElement.className = 'card servicio-item';
    servicioElement.innerHTML = `
      <h4>${servicio.nombre}</h4>
      <p>${servicio.descripcion}</p>
      <span class="servicio-id">#${servicio.id}</span>
    `;
    grid.appendChild(servicioElement);
  });
  
  section.appendChild(grid);
  return section;
}

function generarContenidoSobreNosotros() {
  const section = document.createElement('section');
  section.className = 'card';
  section.innerHTML = `
    <h2>Sobre RED TEAM</h2>
    <p>Somos un equipo especializado en marketing digital y gestión de redes sociales.</p>
    
    <div class="historia">
      <h3>Mi primer negocio con Edian</h3>
      <figure>
        <img src="foto_con_edian.jpg" alt="Foto con mi primer negocio con Edian" onerror="this.src='https://via.placeholder.com/600x400/ff0000/ffffff?text=RED+TEAM+con+Edian'">
        <figcaption>Foto con mi primer negocio junto a Edian.</figcaption>
      </figure>
    </div>
    
    <h3>Conecta con nosotros:</h3>
    <div class="contact-links" id="enlaces-redes">
      <!-- Enlaces generados dinámicamente -->
    </div>
  `;
  
  // Generar enlaces de redes sociales
  const enlacesContainer = section.querySelector('#enlaces-redes');
  enlacesContacto.forEach(enlace => {
    const a = document.createElement('a');
    a.href = enlace.url;
    a.target = '_blank';
    a.textContent = `${enlace.plataforma}: ${enlace.texto}`;
    enlacesContainer.appendChild(a);
  });
  
  return section;
}

function generarContenidoContacto() {
  const section = document.createElement('section');
  section.className = 'card';
  section.innerHTML = `
    <h2>Reserva / Contacto</h2>
    <form id="formulario-contacto">
      <!-- Los campos se generarán dinámicamente -->
    </form>
  `;
  
  const form = section.querySelector('#formulario-contacto');
  const campos = [
    { tipo: 'text', id: 'nombre', label: 'Nombre:', requerido: true },
    { tipo: 'email', id: 'email', label: 'Correo electrónico:', requerido: true },
    { tipo: 'tel', id: 'telefono', label: 'Teléfono:', requerido: false },
    { tipo: 'textarea', id: 'mensaje', label: 'Mensaje:', requerido: true }
  ];
  
  // Generar campos del formulario
  campos.forEach(campo => {
    const label = document.createElement('label');
    label.htmlFor = campo.id;
    label.textContent = campo.label;
    
    let input;
    if (campo.tipo === 'textarea') {
      input = document.createElement('textarea');
      input.rows = 4;
    } else {
      input = document.createElement('input');
      input.type = campo.tipo;
    }
    
    input.id = campo.id;
    input.name = campo.id;
    input.required = campo.requerido;
    
    form.appendChild(label);
    form.appendChild(input);
  });
  
  // Botón de enviar
  const button = document.createElement('button');
  button.type = 'submit';
  button.textContent = 'Enviar Mensaje';
  form.appendChild(button);
  
  // Manejar envío del formulario
  form.addEventListener('submit', manejarEnvioFormulario);
  
  return section;
}

function generarContenidoUbicacion() {
  const section = document.createElement('section');
  section.className = 'card';
  section.innerHTML = `
    <h2>Visítanos</h2>
    <div class="mapa-container">
      <iframe 
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.761349766091!2d-69.93143292427007!3d18.48507137187922!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8eaf89d367f8e32d%3A0x7ed3ff9cb5db8b6e!2sSanto%20Domingo%2C%20Rep%C3%BAblica%20Dominicana!5e0!3m2!1ses!2sus!4v1690000000000!5m2!1ses!2sus" 
        width="100%" 
        height="450" 
        style="border:0;" 
        allowfullscreen="" 
        loading="lazy" 
        referrerpolicy="no-referrer-when-downgrade">
      </iframe>
    </div>
  `;
  
  return section;
}

// ===========================================
// FUNCIONES AUXILIARES
// ===========================================

function manejarEnvioFormulario(e) {
  e.preventDefault();
  console.log('📧 Enviando formulario de contacto...');
  
  // Simular envío
  const form = e.target;
  const formData = new FormData(form);
  
  let datos = {};
  for (let [key, value] of formData.entries()) {
    datos[key] = value;
  }
  
  console.log('Datos del formulario:', datos);
  alert('¡Gracias por tu mensaje! Te contactaremos pronto.');
  form.reset();
}

function iniciarContadorClientes() {
  let count = 12;
  setInterval(() => {
    count += 1;
    const counterElement = document.getElementById('counter');
    if (counterElement) {
      counterElement.textContent = `Hemos servido a +${count} clientes felices este mes`;
    }
  }, 5000);
}

// ===========================================
// INICIALIZACIÓN
// ===========================================

// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', inicializarApp);

// Manejar errores globales
window.addEventListener('error', (e) => {
  console.error('❌ Error en la aplicación:', e.error);
});