/* =========================================================
   DATOS (equivalente a las constantes LOCATIONS, STATS, VALUES,
   EMERGENCY_NUMBERS de App.tsx)
   ========================================================= */

const ICONS = {
  pill: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 20.5L3.5 13.5a5 5 0 117.07-7.07l7 7a5 5 0 01-7.07 7.07z"/><line x1="8.5" y1="8.5" x2="15.5" y2="15.5"/></svg>',
  building: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="1"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 00-7.8 7.8l1 1L12 21l7.8-7.8 1-1a5.5 5.5 0 000-7.8z"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.362 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>',
  star: '<svg viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
};

const LOCATIONS = [
  { id: 17, type: "farmacia", name: "Farmacia del Ahorro — Huixquilucan", address: "Nicolás Bravo 5, Centro, Huixquilucan", phone: "72 2217-9444", hours: "24 horas, todos los días", rating: 2.4, emergency: true, tags: ["Medicamentos", "Antibióticos", "Consulta", "Higiene personal"], lat: 19.3603, lng: -99.3513 },
  { id: 21, type: "farmacia", name: "Farmacia San Pablo Interlomas", address: "Blvd. Magnocentro 41, Bosque de las Palmas", phone: "80 0072 6722", hours: "24 horas todos los días", rating: 3.5, emergency: true, tags: ["Medicamentos", "Dermocosmética", "Nutrición", "Artículos de Higiene"], lat: 19.4035, lng: -99.2716 },
  { id: 2, type: "farmacia", name: "Farmacia San Pablo Jesús del Monte", address: "Av. Jesús del Monte 34, Hacienda de las Palmas, Huixquilucan", phone: "80 0072 6722", hours: "24 horas todos los días", rating: 3.2, emergency: true, tags: ["Medicamentos", "Dermocosmética", "Equipo Médico"], lat: 19.3991, lng: -99.2904 },
  { id: 22, type: "farmacia", name: "MULTIMEDICA", address: "Camino a la Lumbrera Dos Ríos, Hacienda Cruz de Nava, Huixquilucan", phone: "S/N", hours: "24 horas todos los días", rating: 5, emergency: true, tags: ["Farmacia", "Consulta Médica"], lat: 19.3646, lng: -99.3647 },
  { id: 1, type: "hospital", name: "Cruz Roja Mexicana — Huixquilucan", address: "Av. Jesús del Monte 219, Cuajimalpa, límite Huixquilucan", phone: "55 5557-5757", hours: "24 horas — Emergencias", rating: 4.6, emergency: true, tags: ["Urgencias", "Ambulancias", "Primeros auxilios"], lat: 19.3541, lng: -99.2802 },
  { id: 24, type: "hospital", name: "Hospital Ángeles Santa Fe", address: "Av. Carlos Graef Fernández 154, Santa Fe, Huixquilucan", phone: "55 5258-4000", hours: "24 horas, todos los días", rating: 4.8, emergency: true, tags: ["Urgencias", "Cirugía", "UCI", "Cardiología"], lat: 19.3598, lng: -99.2713 },
  { id: 18, type: "hospital", name: "IMSS Bienestar — Hospital Municipal Huixquilucan", address: "Lic. Primo de Verdad 7B, San Martín, Huixquilucan", phone: "55 8284 4660", hours: "24 horas, todos los días", rating: 2.8, emergency: true, tags: ["IMSS", "Emergencias", "Hospital General"], lat: 19.359397, lng: -99.3530 },
  { id: 19, type: "hospital", name: "Hospital San Pío DIF", address: "Carretera Huixquilucan - San Ramón #66, San Juan Bautista", phone: "55 5949 3878", hours: "24 horas, todos los días", rating: 3.5, emergency: true, tags: ["Urgencias", "Neurología", "Cirugía General", "Laboratorios"], lat: 19.3649, lng: -99.3422 },
  { id: 20, type: "hospital", name: "Geriatría y de la Mujer", address: "Agustín Melgar 29, San Juan Bautista, Huixquilucan", phone: "55 8284 0930", hours: "24 horas todos los días", rating: 4.3, emergency: true, tags: ["Urgencias de Maternidad", "Geriatría", "Consulta Externa"], lat: 19.3623, lng: -99.3399 },
  { id: 3, type: "farmacia", name: "Farmacia del Ahorro — La Herradura", address: "Blvd. Manuel Ávila Camacho 1903, La Herradura, Huixquilucan", phone: "55 5290-4300", hours: "Lun–Dom: 7:00–23:00", rating: 4.6, emergency: false, tags: ["Medicamentos", "Laboratorio", "Inyecciones"], lat: 19.3822, lng: -99.2658 },
  { id: 4, type: "farmacia", name: "Farmacias Similares — Interlomas", address: "Av. Jesús del Monte 41, Interlomas, Huixquilucan", phone: "55 5291-0210", hours: "Lun–Sáb: 8:00–21:00", rating: 4.3, emergency: false, tags: ["Genéricos", "Consulta médica", "Vitaminas"], lat: 19.3942, lng: -99.2748 },
  { id: 5, type: "farmacia", name: "Farmacia Guadalajara — Bosques de las Lomas", address: "Paseo de los Tamarindos 90, Bosques de las Lomas", phone: "55 5257-1900", hours: "Lun–Dom: 8:00–22:00", rating: 4.5, emergency: false, tags: ["Cosméticos", "Ortopedia"], lat: 19.3778, lng: -99.2492 },
  { id: 6, type: "farmacia", name: "Farmacia San Pablo — Centro Huixquilucan", address: "Av. Lomas Verdes 360, Huixquilucan Centro", phone: "55 5290-8870", hours: "Lun–Dom: 8:00–20:00", rating: 4.2, emergency: false, tags: ["Homeopatía", "Vacunas"], lat: 19.3855, lng: -99.2930 },
  { id: 7, type: "hospital", name: "IMSS UMF 20 — Huixquilucan", address: "Calz. Desierto de los Leones 5, Huixquilucan", phone: "800 623-2323", hours: "Lun–Vie: 7:00–21:00", rating: 3.9, emergency: false, tags: ["IMSS", "Medicina general", "Pediatría"], lat: 19.3752, lng: -99.2952 },
  { id: 8, type: "hospital", name: "Clínica Médica Integral — La Herradura", address: "Paseo de las Palmas 731, Lomas de Chapultepec", phone: "55 5202-3104", hours: "Lun–Sáb: 8:00–20:00", rating: 4.4, emergency: false, tags: ["Medicina interna", "Dermatología", "Nutrición"], lat: 19.3808, lng: -99.2622 },
  { id: 9, type: "farmacia", name: "Farmacia Benavides — Lomas Verdes", address: "Av. Lomas Verdes 480, Col. Lomas Verdes, Huixquilucan", phone: "55 5290-1132", hours: "Lun–Dom: 8:00–22:00", rating: 4.1, emergency: false, tags: ["Medicamentos", "Vitaminas"], lat: 19.3870, lng: -99.2870 },
  { id: 10, type: "farmacia", name: "Farmacia Roma — San Francisco Chimalpa", address: "Calle Morelos 12, San Francisco Chimalpa, Huixquilucan", phone: "55 5812-4490", hours: "Lun–Sáb: 9:00–20:00", rating: 3.8, emergency: false, tags: ["Genéricos", "Materiales de curación"], lat: 19.3910, lng: -99.3100 },
  { id: 11, type: "farmacia", name: "Farmacias del Ahorro — Interlomas", address: "Blvd. Interlomas 20, Interlomas, Huixquilucan", phone: "55 5291-3344", hours: "Lun–Dom: 7:00–23:00", rating: 4.4, emergency: false, tags: ["Medicamentos", "Laboratorio", "Inyecciones"], lat: 19.3958, lng: -99.2765 },
  { id: 12, type: "farmacia", name: "Farmacia Económica — Col. La Pila", address: "Calle Hidalgo 8, Col. La Pila, Huixquilucan", phone: "55 5812-6670", hours: "Lun–Sáb: 8:00–19:30", rating: 3.7, emergency: false, tags: ["Genéricos", "Materiales de curación"], lat: 19.3800, lng: -99.3050 },
  { id: 13, type: "farmacia", name: "Farmacia Yza — El Olivo", address: "Av. El Olivo 114, Col. El Olivo, Huixquilucan", phone: "55 5813-0021", hours: "Lun–Dom: 8:00–21:00", rating: 4.0, emergency: false, tags: ["Medicamentos", "Pañales"], lat: 19.3760, lng: -99.3010 },
  { id: 14, type: "farmacia", name: "Farmacia Unión — Lomas del Olivo", address: "Calle Pino 3, Lomas del Olivo, Huixquilucan", phone: "55 5813-4455", hours: "Lun–Vie: 9:00–19:00", rating: 3.9, emergency: false, tags: ["Medicamentos básicos", "Primeros auxilios"], lat: 19.3740, lng: -99.2990 },
  { id: 15, type: "farmacia", name: "Farmacias Similares — El Molinito", address: "Camino al Molinito 55, Col. El Molinito, Huixquilucan", phone: "55 5290-7812", hours: "Lun–Sáb: 8:00–20:00", rating: 4.0, emergency: false, tags: ["Genéricos", "Vitaminas"], lat: 19.3685, lng: -99.2880 },
  { id: 16, type: "farmacia", name: "Farmacia San Cristóbal — Zacamulpa", address: "Calle Juárez 22, San Cristóbal Texcalucan, Huixquilucan", phone: "55 5812-9930", hours: "Lun–Dom: 8:00–20:00", rating: 3.8, emergency: false, tags: ["Medicamentos", "Antibióticos"], lat: 19.4010, lng: -99.2820 },
  { id: 23, type: "farmacia", name: "Farmacia de Descuento El Mirador", address: "Carr. Huixquilucan - Naucalpan 30, Magdalena Chichicaspa", phone: "S/N", hours: "Consultar horario", rating: 3.5, emergency: false, tags: ["Medicamentos de patente", "Genéricos", "Perfumería"], lat: 19.4038, lng: -99.3281 }
];

const STATS = [
  { label: "Farmacias registradas", value: "10+", icon: "pill" },
  { label: "Hospitales disponibles", value: "7", icon: "building" },
  { label: "Servicios de urgencias", value: "5", icon: "alert" },
  { label: "Municipio de cobertura", value: "Huixquilucan", icon: "pin" }
];

const VALUES = [
  { icon: "heart", title: "Bienestar comunitario", desc: "Nos importa la salud de cada familia en Huixquilucan. Nuestro directorio conecta a los residentes con los servicios que necesitan, cuando más lo necesitan." },
  { icon: "shield", title: "Información confiable", desc: "Verificamos y actualizamos periódicamente cada registro — horarios, teléfonos y direcciones — para que nunca llegues a un lugar equivocado." },
  { icon: "users", title: "Acceso para todos", desc: "Desde el IMSS hasta clínicas privadas, incluimos opciones para todos los perfiles económicos de nuestra comunidad." }
];

const HISTORIA = [
  { year: "2026", event: "Nuestra plataforma nació en las aulas del Instituto Tecnológico Cuicalli, como un proyecto de alumnos de 601 de Sistemas Computacionales, bajo la guía del Ing. Alexis Pérez Mejía, diseñado para resolver una necesidad crítica en Huixquilucan: localizar de forma inmediata farmacias con servicio 24/7. Posteriormente el impacto del proyecto creció y evolucionó para ofrecer una cobertura médica más robusta, integrando un directorio de hospitales con atención de emergencias y especialidades operando las 24 horas, así como un apartado de números de emergencia y atención médica." }
];

const EMERGENCY_NUMBERS = [
  { num: "911", label: "Emergencias generales", icon: "🚨" },
  { num: "800 222 2668", label: "IMSS — Línea de atención general", icon: "🏥" },
  { num: "55 5557-5757", label: "Cruz Roja Mexicana", icon: "🚑" },
  { num: "800 911 2000", label: "Línea de la Vida (SSA)", icon: "💊" }
];

/* =========================================================
   ESTADO GLOBAL (equivalente a los useState de React)
   ========================================================= */
const state = {
  page: "inicio",          // "inicio" | "nosotros" | "ubicaciones"
  filter: "todos",         // "todos" | "farmacia" | "hospital"
  selectedId: null,
  mobileNavOpen: false,
  emergencyOpen: false,
  mobileSheetOpen: false
};

let map = null;
let markers = new Map();

/* =========================================================
   HELPERS
   ========================================================= */
function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

function visibleLocations() {
  return state.filter === "todos"
    ? LOCATIONS
    : LOCATIONS.filter((l) => l.type === state.filter);
}

/* =========================================================
   NAVEGACIÓN ENTRE PÁGINAS (equivalente a setPage)
   ========================================================= */
function goToPage(page) {
  state.page = page;
  state.mobileNavOpen = false;

  document.querySelectorAll(".page").forEach((p) => p.classList.add("hidden"));
  document.getElementById(`page-${page}`).classList.remove("hidden");

  document.querySelectorAll(".nav-link, .mobile-link").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.page === page);
  });

  document.getElementById("mobile-drawer").classList.add("hidden");
  document.getElementById("icon-menu").classList.remove("hidden");
  document.getElementById("icon-close").classList.add("hidden");

  const footer = document.getElementById("site-footer");
  footer.classList.toggle("hidden", page === "ubicaciones");

  window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });

  if (page === "ubicaciones") {
    initMapIfNeeded();
    renderLocationLists();
  }
}

/* =========================================================
   NAVBAR: menú móvil y panel de emergencias
   ========================================================= */
function initNavbar() {
  document.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => goToPage(btn.dataset.page));
  });

  const hamburgerBtn = document.getElementById("hamburger-btn");
  const drawer = document.getElementById("mobile-drawer");
  const iconMenu = document.getElementById("icon-menu");
  const iconClose = document.getElementById("icon-close");

  hamburgerBtn.addEventListener("click", () => {
    state.mobileNavOpen = !state.mobileNavOpen;
    drawer.classList.toggle("hidden", !state.mobileNavOpen);
    iconMenu.classList.toggle("hidden", state.mobileNavOpen);
    iconClose.classList.toggle("hidden", !state.mobileNavOpen);
  });

  const emergencyWrapper = document.getElementById("emergency-wrapper");
  const emergencyToggle = document.getElementById("emergency-toggle");
  const emergencyPanel = document.getElementById("emergency-panel");
  const emergencyChevron = document.getElementById("emergency-chevron");

  emergencyToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    state.emergencyOpen = !state.emergencyOpen;
    emergencyPanel.classList.toggle("hidden", !state.emergencyOpen);
    emergencyChevron.classList.toggle("is-open", state.emergencyOpen);
  });

  document.addEventListener("mousedown", (e) => {
    if (state.emergencyOpen && !emergencyWrapper.contains(e.target)) {
      state.emergencyOpen = false;
      emergencyPanel.classList.add("hidden");
      emergencyChevron.classList.remove("is-open");
    }
  });

  // Listas de emergencia (desktop y móvil)
  const listDesktop = document.getElementById("emergency-list");
  const listMobile = document.getElementById("mobile-emergency-list");
  EMERGENCY_NUMBERS.forEach((entry) => {
    listDesktop.appendChild(el(`
      <a class="emergency-row" href="tel:${entry.num.replace(/\s/g, "")}">
        <span class="emoji">${entry.icon}</span>
        <div><p class="num">${entry.num}</p><p class="label">${entry.label}</p></div>
      </a>
    `));
    listMobile.appendChild(el(`
      <a class="mobile-emergency-row" href="tel:${entry.num.replace(/\s/g, "")}">
        <span class="emoji">${entry.icon}</span>
        <div><p class="num">${entry.num}</p><p class="label">${entry.label}</p></div>
      </a>
    `));
  });
}

/* =========================================================
   RENDER: sección de estadísticas (INICIO)
   ========================================================= */
function renderStats() {
  const grid = document.getElementById("stats-grid");
  STATS.forEach((s) => {
    grid.appendChild(el(`
      <div>
        <div class="stat-icon-wrap"><div class="stat-icon-box">${ICONS[s.icon]}</div></div>
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `));
  });
}

/* =========================================================
   RENDER: tarjetas de servicios (INICIO)
   ========================================================= */
function renderServices() {
  const grid = document.getElementById("services-grid");
  const cards = [
    { key: "pharmacy", filterValue: "farmacia", icon: "pill", title: "Farmacias", desc: "Localiza farmacias con medicamentos de patente, genéricos, servicios de laboratorio e inyecciones cerca de tu hogar." },
    { key: "hospital", filterValue: "hospital", icon: "building", title: "Hospitales", desc: "Hospitales públicos y privados con servicios de urgencias, medicina general, especialidades y más en Huixquilucan." }
  ];
  cards.forEach((c) => {
    const card = el(`
      <div class="service-card ${c.key}">
        <div class="service-card-icon-bg">${ICONS[c.icon]}</div>
        <div class="service-card-icon">${ICONS[c.icon]}</div>
        <h3 class="service-card-title">${c.title}</h3>
        <p class="service-card-desc">${c.desc}</p>
        <span class="service-card-link">Ver en el mapa
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>
        </span>
      </div>
    `);
    card.addEventListener("click", () => {
      goToPage("ubicaciones");
      applyFilter(c.filterValue);
    });
    grid.appendChild(card);
  });
}

/* =========================================================
   RENDER: valores e historia (NOSOTROS)
   ========================================================= */
function renderValues() {
  const grid = document.getElementById("values-grid");
  VALUES.forEach((v) => {
    grid.appendChild(el(`
      <div class="value-card">
        <div class="value-icon">${ICONS[v.icon]}</div>
        <h3 class="value-title">${v.title}</h3>
        <p class="value-desc">${v.desc}</p>
      </div>
    `));
  });
}

function renderHistoria() {
  const grid = document.getElementById("historia-grid");
  HISTORIA.forEach((h) => {
    grid.appendChild(el(`
      <div class="historia-card">
        <span class="historia-year">${h.year}</span>
        <p class="historia-event">${h.event}</p>
      </div>
    `));
  });
}

/* =========================================================
   UBICACIONES: filtros
   ========================================================= */
function applyFilter(filterValue) {
  state.filter = filterValue;
  document.querySelectorAll(".filter-btn").forEach((b) => {
    b.classList.toggle("is-active", b.dataset.filter === filterValue);
  });
  renderLocationLists();
  updateMapMarkers();
}

function initFilters() {
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
  });
}

/* =========================================================
   UBICACIONES: listas (desktop sidebar + mobile sheet)
   ========================================================= */
function locationItemHTML(loc) {
  const iconSvg = loc.type === "hospital" ? ICONS.building : ICONS.pill;
  const iconClass = loc.type === "hospital" ? "hospital" : "pharmacy";
  const badge = loc.emergency ? '<span class="badge-24h">24h</span>' : "";
  return `
    <button class="location-item ${state.selectedId === loc.id ? "is-selected" : ""}" data-id="${loc.id}">
      <div class="location-icon ${iconClass}">${iconSvg}</div>
      <div class="location-body">
        <p class="location-name">${loc.name}</p>
        <p class="location-address">${loc.address}</p>
        <div class="location-meta">
          <span class="location-rating">${ICONS.star} ${loc.rating}</span>
          ${badge}
        </div>
        <div class="location-sub">${ICONS.clock} <span>${loc.hours}</span></div>
        <div class="location-sub">${ICONS.phone} <span>${loc.phone}</span></div>
      </div>
    </button>
  `;
}

function renderLocationLists() {
  const visible = visibleLocations();
  const count = visible.length;
  const countText = `${count} resultado${count !== 1 ? "s" : ""} — haz clic para ver en el mapa`;
  const countTextMobile = `${count} resultado${count !== 1 ? "s" : ""} — toca para ver en el mapa`;

  document.getElementById("sidebar-count").textContent = countText;
  document.getElementById("mobile-sidebar-count").textContent = countTextMobile;
  document.getElementById("mobile-sheet-label").textContent = `${count} ubicaciones — toca para ver la lista`;

  const sidebarList = document.getElementById("sidebar-list");
  const mobileList = document.getElementById("mobile-list");
  sidebarList.innerHTML = "";
  mobileList.innerHTML = "";

  visible.forEach((loc) => {
    const desktopItem = el(locationItemHTML(loc));
    desktopItem.addEventListener("click", () => selectLocation(loc.id));
    sidebarList.appendChild(desktopItem);

    const mobileItem = el(locationItemHTML(loc));
    mobileItem.addEventListener("click", () => {
      selectLocation(loc.id);
      toggleMobileSheet(false);
    });
    mobileList.appendChild(mobileItem);
  });
}

function selectLocation(id) {
  state.selectedId = id;
  document.querySelectorAll(".location-item").forEach((item) => {
    item.classList.toggle("is-selected", Number(item.dataset.id) === id);
  });
  flyToLocation(id);
}

/* =========================================================
   UBICACIONES: bottom sheet móvil
   ========================================================= */
function initMobileSheet() {
  const toggleBtn = document.getElementById("mobile-sheet-toggle");
  toggleBtn.addEventListener("click", () => toggleMobileSheet(!state.mobileSheetOpen));
}

function toggleMobileSheet(open) {
  state.mobileSheetOpen = open;
  document.getElementById("mobile-sheet-list").classList.toggle("hidden", !open);
  document.getElementById("mobile-sheet-chevron").style.transform = open ? "rotate(180deg)" : "rotate(0deg)";
}

/* =========================================================
   MODAL: AVISO DE PRIVACIDAD
   ========================================================= */
function initPrivacyModal() {
  const privacyModal = document.getElementById("privacy-modal");
  const openPrivacyBtn = document.getElementById("open-privacy-btn");
  const closePrivacyBtn = document.getElementById("privacy-close");

  function openPrivacyModal() {
    privacyModal.style.display = "flex";
    document.body.style.overflow = "hidden";
  }
  function closePrivacyModal() {
    privacyModal.style.display = "none";
    document.body.style.overflow = "";
  }

  openPrivacyBtn.addEventListener("click", openPrivacyModal);
  closePrivacyBtn.addEventListener("click", closePrivacyModal);

  privacyModal.addEventListener("click", (e) => {
    if (e.target === privacyModal) closePrivacyModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && privacyModal.style.display === "flex") closePrivacyModal();
  });
}

/* =========================================================
   MAPA (Leaflet) — equivalente al componente MapView
   ========================================================= */
function initMapIfNeeded() {
  if (map) {
    updateMapMarkers();
    return;
  }
  if (typeof L === "undefined") {
    // Leaflet aún no ha cargado; reintenta en un momento
    setTimeout(initMapIfNeeded, 150);
    return;
  }

  document.getElementById("map-loading").classList.add("hidden");

  map = L.map("map").setView([19.375, -99.275], 13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: "&copy; OpenStreetMap contributors"
  }).addTo(map);

  updateMapMarkers();
}

function buildPopupHTML(loc) {
  const typeLabel = loc.type === "hospital" ? "Hospital / Clínica" : "Farmacia";
  const typeBg = loc.type === "hospital" ? "#fef2f2" : "#eef2ff";
  const typeColor = loc.type === "hospital" ? "#dc2626" : "#3730a3";
  const badge = loc.emergency
    ? `<span style="display:inline-block;background:#dc2626;color:#fff;font-size:10px;font-weight:700;padding:2px 8px;border-radius:20px">⚠︎ Urgencias 24h</span>`
    : "";
  const tags = loc.tags
    .map((t) => `<span style="display:inline-block;background:${typeBg};color:${typeColor};font-size:10px;font-weight:600;padding:2px 8px;border-radius:20px">${t}</span>`)
    .join("");

  return `<div style="font-family:'Plus Jakarta Sans',sans-serif;padding:4px 2px;max-width:260px">
    <div style="display:inline-block;background:${typeBg};color:${typeColor};font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;padding:2px 8px;border-radius:20px;margin-bottom:6px">${typeLabel}</div>
    <p style="font-weight:800;font-size:14px;color:#1e1b4b;margin:0 0 8px;line-height:1.3">${loc.name}</p>
    <div style="display:flex;gap:6px;margin-bottom:4px;font-size:12px;color:#4b5563"><span>📍</span><span style="line-height:1.4">${loc.address}</span></div>
    <div style="display:flex;gap:6px;margin-bottom:4px;font-size:12px;color:#4b5563"><span>📞</span><span>${loc.phone}</span></div>
    <div style="display:flex;gap:6px;margin-bottom:8px;font-size:12px;color:#4b5563"><span>🕐</span><span>${loc.hours}</span></div>
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><span style="font-size:12px;font-weight:700;color:#1e1b4b">⭐ ${loc.rating}</span>${badge}</div>
    <div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:10px">${tags}</div>
    <a href="https://www.google.com/maps/dir/?api=1&destination=${loc.lat},${loc.lng}" target="_blank" rel="noopener noreferrer" style="display:flex;align-items:center;justify-content:center;gap:6px;background:${typeColor};color:#fff;font-size:12px;font-weight:700;text-decoration:none;padding:8px 12px;border-radius:8px">
      🧭 Cómo llegar
    </a>
  </div>`;
}

function pinIcon() {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 50" width="36" height="50"><filter id="s"><feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="rgba(0,0,0,.35)"/></filter><path filter="url(#s)" d="M18 0C8.06 0 0 8.06 0 18c0 13.5 18 32 18 32S36 31.5 36 18C36 8.06 27.94 0 18 0z" fill="#dc2626"/><circle cx="18" cy="18" r="9" fill="#991b1b"/><circle cx="18" cy="18" r="5" fill="white"/></svg>`;
  return L.divIcon({ html: svg, className: "", iconSize: [36, 50], iconAnchor: [18, 50], popupAnchor: [0, -52] });
}

function updateMapMarkers() {
  if (!map) return;
  markers.forEach((m) => m.remove());
  markers = new Map();

  visibleLocations().forEach((loc) => {
    const marker = L.marker([loc.lat, loc.lng], { icon: pinIcon() })
      .addTo(map)
      .bindPopup(buildPopupHTML(loc), { maxWidth: 280 });
    markers.set(loc.id, marker);
  });
}

function flyToLocation(id) {
  if (!map) return;
  const marker = markers.get(id);
  const loc = LOCATIONS.find((l) => l.id === id);
  if (marker && loc) {
    map.flyTo([loc.lat, loc.lng], 16, { duration: 0.9 });
    setTimeout(() => marker.openPopup(), 950);
  }
}

/* =========================================================
   INICIALIZACIÓN GENERAL
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  renderStats();
  renderServices();
  renderValues();
  renderHistoria();
  initFilters();
  initMobileSheet();
  initPrivacyModal();
  goToPage("inicio");
});
