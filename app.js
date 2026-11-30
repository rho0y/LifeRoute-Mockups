const iconPaths = {
  inventory: '<path d="M4 5.5 12 2l8 3.5v13L12 22l-8-3.5z"/><path d="m4.5 5.7 7.5 3.5 7.5-3.5M12 9.2V22M8 3.8l8 3.6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14h2M14 14h2M8 17h2"/>',
  route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h4a3 3 0 0 0 3-3v-4a3 3 0 0 1 3-3M8 6h2a3 3 0 0 1 3 3v1"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
  chevron: '<path d="m7 10 5 5 5-5"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4.5 4.5"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 17v3h16v-3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  droplet: '<path d="M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z"/>',
  hospital: '<path d="M3 21h18M5 21V5h14v16M9 21v-5h6v5M12 8v5M9.5 10.5h5"/>',
  alert: '<path d="m10.3 3.8-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3.2l-8-14a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 4h.01"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M10 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM20 8v6m3-3h-6"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  more: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
  filter: '<path d="M4 5h16M7 12h10m-7 7h4"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.7 6.6-4.4m-6.6 7.4 6.6 4.4"/>',
  donor: '<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2M9 16l3 3 3-3"/>',
  laboratory: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3M8 15h8M10 12h4"/>',
  hemocomponents: '<path d="M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7Z"/><path d="M9 16a3 3 0 0 0 3 3"/>',
  logistics: '<path d="M3 7h11v11H3zM14 11h4l3 3v4h-7z"/><circle cx="7.5" cy="19" r="1.5"/><circle cx="17.5" cy="19" r="1.5"/><path d="M8.5 10v5m-2.5-2.5h5"/>',
};

const icon = (name, className = "") =>
  `<svg class="${className}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] || ""}</svg>`;

const bloodInventory = [
  { group: "O+", component: "Glóbulos rojos", units: 42, expiry: "02 dic 2026", location: "Banco Central · Quito", status: "Disponible", level: "good" },
  { group: "O−", component: "Glóbulos rojos", units: 8, expiry: "30 nov 2026", location: "Banco Central · Quito", status: "Stock bajo", level: "critical" },
  { group: "A+", component: "Plaquetas", units: 16, expiry: "01 dic 2026", location: "Hospital Metropolitano", status: "Por vencer", level: "warning" },
  { group: "B+", component: "Glóbulos rojos", units: 21, expiry: "08 dic 2026", location: "Hospital Eugenio Espejo", status: "Disponible", level: "good" },
  { group: "AB+", component: "Plasma fresco", units: 13, expiry: "18 feb 2027", location: "Hospital Vozandes", status: "Disponible", level: "good" },
  { group: "A−", component: "Glóbulos rojos", units: 6, expiry: "03 dic 2026", location: "Banco Central · Quito", status: "Stock bajo", level: "warning" },
  { group: "O+", component: "Plaquetas", units: 11, expiry: "29 nov 2026", location: "Cruz Roja · Quito", status: "Por vencer", level: "critical" },
  { group: "B−", component: "Plasma fresco", units: 9, expiry: "12 feb 2027", location: "Hospital Carlos Andrade Marín", status: "Disponible", level: "good" },
];

const appointments = [
  { time: "08:15", name: "Recepción de donante", subtype: "Donación voluntaria", hospital: "Banco de Sangre · HCAM", person: "Andrea P.", initials: "AP", status: "Completada", done: true },
  { time: "09:30", name: "Control de hemocomponentes", subtype: "Control de calidad", hospital: "Hospital Eugenio Espejo", person: "Dr. Luis M.", initials: "LM", status: "En curso" },
  { time: "10:45", name: "Recolección de unidades", subtype: "Traslado programado", hospital: "Hospital Metropolitano", person: "Sofía R.", initials: "SR", status: "Próxima" },
  { time: "12:00", name: "Donación por cita", subtype: "Donación voluntaria", hospital: "Cruz Roja · Quito", person: "Camila V.", initials: "CV", status: "Próxima" },
  { time: "14:30", name: "Entrega de plasma", subtype: "Traslado programado", hospital: "Hospital Vozandes", person: "Mateo G.", initials: "MG", status: "Próxima" },
];

const hospitals = [
  { id: "carlos-andrade", name: "H. Carlos Andrade Marín", x: 444, y: 291, units: 42 },
  { id: "eugenio-espejo", name: "H. Eugenio Espejo", x: 543, y: 224, units: 21 },
  { id: "metropolitano", name: "H. Metropolitano", x: 280, y: 274, units: 16 },
  { id: "vozandes", name: "H. Vozandes", x: 208, y: 167, units: 13 },
  { id: "cruz-roja", name: "Cruz Roja · Quito", x: 345, y: 367, units: 11 },
  { id: "valles", name: "Hospital de los Valles", x: 728, y: 402, units: 9 },
];

const transfers = [
  { id: "TR-204", blood: "O−", units: 4, component: "Glóbulos rojos", origin: "carlos-andrade", destination: "eugenio-espejo", state: "En tránsito", stateClass: "moving", eta: "18 min", distance: "4.8 km", driver: "Unidad logística 02", urgency: "urgente" },
  { id: "TR-203", blood: "A+", units: 6, component: "Plaquetas", origin: "metropolitano", destination: "carlos-andrade", state: "Por confirmar", stateClass: "", eta: "12 min", distance: "3.2 km", driver: "Unidad logística 01", urgency: "urgente" },
  { id: "TR-201", blood: "B+", units: 3, component: "Glóbulos rojos", origin: "vozandes", destination: "cruz-roja", state: "Entregado", stateClass: "complete", eta: "Completado", distance: "5.1 km", driver: "Unidad logística 03", urgency: "normal" },
];

const app = document.querySelector("#app-main");
let currentView = "home";
let homeCategory = "Hospitales";
let inventorySearch = "";
let inventoryFilter = "all";
let appointmentFilter = "all";
let activeTransferId = transfers[0].id;
let transferFilter = "all";
let mapZoom = 1;
let toastTimeout;

function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2600);
}

function setNavigation() {
  document.querySelector(".app-shell").classList.toggle("home-mode", currentView === "home");
  document.querySelectorAll(".nav-link").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === currentView);
  });
}

function renderPage() {
  setNavigation();
  if (currentView === "home") renderHome();
  else if (currentView === "agenda") renderAgenda();
  else if (currentView === "transfers") renderTransfers();
  else renderInventory();
  bindCommonActions();
}

function renderHome() {
  const categories = [
    { label: "Donantes", icon: "donor" },
    { label: "Laboratorios", icon: "laboratory" },
    { label: "Hospitales", icon: "hospital" },
    { label: "Hemocomponentes", icon: "hemocomponents" },
    { label: "Logística", icon: "logistics" },
  ];

  app.innerHTML = `
    <section class="home-hero">
      <div class="home-hero-copy">
        <p class="home-kicker">Cada gota cuenta, cada minuto importa</p>
        <h1>Red Hospitalaria de Vida</h1>
        <p class="home-description">Visibilidad unificada de hemocomponentes, predicción inteligente de<br class="desktop-break" /> demanda y logística optimizada</p>
      </div>
      <div class="hero-portrait" role="img" aria-label="Profesional de salud en la red LifeRoute"></div>
      <section class="home-search-card" aria-label="Buscar en la red LifeRoute">
        <form class="home-search-form" id="home-search-form">
          <label class="home-select"><span class="sr-only">Ciudad</span><select name="city"><option>Quito</option><option>Guayaquil</option><option>Cuenca</option></select></label>
          <label class="home-select"><span class="sr-only">Distrito</span><select name="district"><option>Todos los distritos</option><option>Centro Norte</option><option>Centro Histórico</option><option>Valle de los Chillos</option></select></label>
          <label class="home-select"><span class="sr-only">Sede</span><select name="site"><option>Todas las sedes</option><option>Hospital Carlos Andrade Marín</option><option>Hospital Eugenio Espejo</option><option>Hospital Metropolitano</option></select></label>
          <button class="home-search-button" type="submit">${icon("search")} Buscar</button>
        </form>
        <p class="home-category-title">Tal vez estás buscando</p>
        <div class="home-categories">
          ${categories.map((category) => `<button class="home-category ${homeCategory === category.label ? "selected" : ""}" type="button" data-category="${category.label}" aria-pressed="${homeCategory === category.label}">${icon(category.icon)}<span>${category.label}</span></button>`).join("")}
        </div>
        <p class="home-search-feedback" id="home-search-feedback" aria-live="polite"></p>
      </section>
    </section>
    <div class="home-after-hero" aria-hidden="true"></div>`;

  app.querySelectorAll(".home-category").forEach((button) => {
    button.addEventListener("click", () => {
      homeCategory = button.dataset.category;
      app.querySelectorAll(".home-category").forEach((categoryButton) => {
        const selected = categoryButton.dataset.category === homeCategory;
        categoryButton.classList.toggle("selected", selected);
        categoryButton.setAttribute("aria-pressed", String(selected));
      });
    });
  });
  app.querySelector("#home-search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const district = formData.get("district");
    const site = formData.get("site");
    const location = site === "Todas las sedes" ? district : site;
    app.querySelector("#home-search-feedback").textContent =
      `Explorando ${homeCategory.toLowerCase()} en ${location}, ${formData.get("city")}.`;
  });
}

function renderInventory() {
  const filtered = bloodInventory.filter((item) => {
    const text = `${item.group} ${item.component} ${item.location} ${item.status}`.toLowerCase();
    return text.includes(inventorySearch.toLowerCase()) &&
      (inventoryFilter === "all" || item.level === inventoryFilter);
  });

  app.innerHTML = `
    <div class="page-heading">
      <div>
        <p class="eyebrow">Centro de coordinación · Quito</p>
        <h1>Inventario de hemocomponentes</h1>
        <p class="page-subtitle">Visibilidad de existencias y fechas de caducidad en la red hospitalaria.</p>
      </div>
      <div class="heading-actions">
        <button class="button" data-action="export">${icon("download")} Exportar inventario</button>
        <button class="button button-primary" data-action="add-unit">${icon("plus")} Registrar unidades</button>
      </div>
    </div>
    <section class="metric-grid" aria-label="Resumen del inventario">
      ${metric("inventory", "Unidades en red", "1.284", "+8,2% vs. semana anterior", "blue", "+8,2%")}
      ${metric("hospital", "Hospitales conectados", "18", "Instituciones en Quito", "green", "En línea")}
      ${metric("alert", "Stock crítico", "06", "Tipos con baja disponibilidad", "orange", "Revisar")}
      ${metric("clock", "Próximos a vencer", "23", "En los siguientes 5 días", "red", "Prioridad")}
    </section>
    <section class="card section-card">
      <div class="section-head">
        <div><h2>Existencias por institución</h2><p>Unidades disponibles y trazabilidad por componente</p></div>
        <div class="section-tools">
          <label class="search-box">${icon("search")}<input id="inventory-search" type="search" placeholder="Buscar tipo, componente o sede..." value="${escapeHtml(inventorySearch)}" aria-label="Buscar inventario" /></label>
          <select class="select-control" id="inventory-filter" aria-label="Filtrar por estado">
            <option value="all" ${inventoryFilter === "all" ? "selected" : ""}>Todos los estados</option>
            <option value="good" ${inventoryFilter === "good" ? "selected" : ""}>Disponible</option>
            <option value="warning" ${inventoryFilter === "warning" ? "selected" : ""}>Por vencer</option>
            <option value="critical" ${inventoryFilter === "critical" ? "selected" : ""}>Stock bajo</option>
          </select>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>TIPO</th><th>HEMOCOMPONENTE</th><th>UNIDADES</th><th>PRÓXIMA CADUCIDAD</th><th>INSTITUCIÓN</th><th>ESTADO</th><th></th></tr></thead>
          <tbody>${filtered.length ? filtered.map(inventoryRow).join("") : '<tr><td class="table-empty" colspan="7">No hay unidades que coincidan con la búsqueda.</td></tr>'}</tbody>
        </table>
      </div>
      <div class="table-footer"><span>Mostrando ${filtered.length} de ${bloodInventory.length} registros · Actualizado hace 2 min</span><div class="pagination"><span>1–${filtered.length || 0} de ${bloodInventory.length}</span><span class="page-number">1</span></div></div>
    </section>
    <div class="inventory-lower">
      <section class="card expiry-card">
        <div class="compact-heading"><div><h3>Alertas de caducidad</h3><p>Unidades que requieren atención prioritaria</p></div><button class="link-button" data-action="expiry">Ver todas</button></div>
        <div class="expiry-list">
          ${expiryRow("O−", "Glóbulos rojos", "Caduca mañana · Banco Central", "4 u.")}
          ${expiryRow("O+", "Plaquetas", "Caduca hoy · Cruz Roja Quito", "6 u.")}
          ${expiryRow("A+", "Plaquetas", "Caduca en 2 días · H. Metropolitano", "5 u.")}
        </div>
      </section>
      <section class="card distribution-card">
        <div class="compact-heading"><div><h3>Distribución por componente</h3><p>Unidades registradas en la red</p></div><button class="link-button" data-action="distribution">${icon("more")}</button></div>
        <div class="donut-wrap"><div class="donut"><div class="donut-label"><strong>1.284</strong>unidades</div></div><div class="legend"><span><i style="background:#2e6df5"></i>Glóbulos rojos <b>42%</b></span><span><i style="background:#36a888"></i>Plasma <b>28%</b></span><span><i style="background:#f0ad55"></i>Plaquetas <b>19%</b></span><span><i style="background:#e1737d"></i>Otros <b>11%</b></span></div></div>
      </section>
    </div>`;

  document.querySelector("#inventory-search").addEventListener("input", (event) => {
    inventorySearch = event.target.value;
    const cursor = event.target.selectionStart;
    renderInventory();
    const input = document.querySelector("#inventory-search");
    input.focus();
    input.setSelectionRange(cursor, cursor);
  });
  document.querySelector("#inventory-filter").addEventListener("change", (event) => {
    inventoryFilter = event.target.value;
    renderInventory();
  });
}

function metric(iconName, label, value, foot, color, change) {
  return `<article class="card metric-card"><span class="metric-icon ${color}">${icon(iconName)}</span><div class="metric-copy"><div class="metric-label">${label}</div><div class="metric-value">${value}</div><div class="metric-foot">${foot}</div></div><span class="metric-change">${change}</span></article>`;
}

function inventoryRow(item) {
  const barClass = item.level === "critical" ? "critical" : item.level === "warning" ? "low" : "";
  const width = Math.min(100, item.units * 2.2);
  return `<tr><td><span class="blood-type">${item.group}</span></td><td><span class="component-name">${item.component}</span></td><td><span class="stock-cell">${item.units}<span class="stock-bar ${barClass}"><i style="width:${width}%"></i></span></span></td><td>${item.expiry}</td><td>${item.location}</td><td><span class="status-pill ${item.level}">${item.status}</span></td><td><button class="row-action" aria-label="Más opciones para ${item.group} ${item.component}" data-action="row-options">${icon("more")}</button></td></tr>`;
}

function expiryRow(group, component, message, units) {
  return `<div class="expiry-row"><span class="blood-type">${group}</span><div class="expiry-info"><strong>${component}</strong><small>${message}</small></div><span class="expiry-units">${units}</span></div>`;
}

function renderAgenda() {
  const visible = appointments.filter((appointment) =>
    appointmentFilter === "all" ||
    (appointmentFilter === "donations" && appointment.subtype.includes("Donación")) ||
    (appointmentFilter === "transfers" && appointment.subtype.includes("Traslado"))
  );
  app.innerHTML = `
    <div class="page-heading">
      <div><p class="eyebrow">Planificación operativa · Quito</p><h1>Agenda del día</h1><p class="page-subtitle">Coordina donaciones, controles de calidad y traslados entre instituciones.</p></div>
      <div class="heading-actions"><button class="button" data-action="agenda-export">${icon("calendar")} Ver calendario</button><button class="button button-primary" data-action="new-appointment">${icon("plus")} Nueva actividad</button></div>
    </div>
    <section class="metric-grid" aria-label="Resumen de la agenda">
      ${metric("calendar", "Actividades de hoy", "12", "Domingo, 29 de noviembre", "blue", "Agenda")}
      ${metric("users", "Donaciones agendadas", "05", "2 citas por confirmar", "green", "Donantes")}
      ${metric("route", "Traslados programados", "04", "1 requiere atención", "orange", "Logística")}
      ${metric("check", "Actividades completadas", "04", "33% de la agenda diaria", "red", "En curso")}
    </section>
    <div class="agenda-layout">
      <section class="card agenda-main">
        <div class="agenda-toolbar">
          <div class="date-display"><span class="date-tile"><small>Nov</small><strong>29</strong></span><span><strong>Domingo, 29 de noviembre de 2026</strong><small>Zona horaria: Ecuador (UTC−5) · ${visible.length} actividades visibles</small></span></div>
          <div class="agenda-filters" role="group" aria-label="Filtrar actividades">
            <button class="filter-chip ${appointmentFilter === "all" ? "active" : ""}" data-filter="all">Todas</button><button class="filter-chip ${appointmentFilter === "donations" ? "active" : ""}" data-filter="donations">Donaciones</button><button class="filter-chip ${appointmentFilter === "transfers" ? "active" : ""}" data-filter="transfers">Traslados</button>
          </div>
        </div>
        <div class="agenda-list">${visible.map(appointmentRow).join("") || '<div class="table-empty">No hay actividades para este filtro.</div>'}</div>
      </section>
      <aside class="agenda-side">
        <section class="card side-card"><h3>Resumen de la jornada</h3><div class="day-summary"><div class="summary-row"><span>Actividades completadas</span><strong>4 de 12</strong></div><div class="summary-progress"><i></i></div><div class="summary-legend"><span><i></i>Completadas</span><span><i></i>Pendientes</span></div><div class="summary-row"><span>Donantes esperados</span><strong>18</strong></div><div class="summary-row"><span>Traslados por coordinar</span><strong>2</strong></div></div></section>
        <section class="card side-card"><h3>Semana · Noviembre</h3><div class="week-strip">${weekDays()}</div></section>
        <div class="readiness-card"><span class="readiness-icon">${icon("check")}</span><div><strong>Operación preparada</strong><p>La cadena de frío y el equipo logístico están disponibles para las actividades de hoy.</p></div></div>
      </aside>
    </div>`;
  app.querySelectorAll("[data-filter]").forEach((button) => button.addEventListener("click", () => {
    appointmentFilter = button.dataset.filter;
    renderAgenda();
    bindCommonActions();
  }));
}

function appointmentRow(appointment) {
  const isDone = appointment.done;
  const status = isDone ? `<span class="appointment-status">✓ ${appointment.status}</span>` : `<div class="appointment-actions"><button class="button button-sm button-quiet" data-action="appointment-details">Detalles</button><button class="button button-sm" data-action="appointment-confirm">Confirmar</button></div>`;
  return `<article class="agenda-item"><time class="agenda-time">${appointment.time}</time><span class="timeline"><i class="timeline-dot ${isDone ? "done" : ""}"></i></span><div class="agenda-detail"><div class="appointment-top"><strong>${appointment.name}</strong><span class="appointment-type">${appointment.subtype}</span></div><div class="appointment-meta"><span>${icon("pin")}${appointment.hospital}</span></div><div class="appointment-footer"><span class="person"><i class="person-avatar">${appointment.initials}</i>Responsable: ${appointment.person}</span>${status}</div></div></article>`;
}

function weekDays() {
  return [["L", 23], ["M", 24], ["X", 25], ["J", 26], ["V", 27], ["S", 28], ["D", 29]]
    .map(([day, date]) => `<span class="week-day ${date === 29 ? "selected" : ""}">${day}<strong>${date}</strong>${[24, 26, 29].includes(date) ? "<i></i>" : ""}</span>`).join("");
}

function renderTransfers() {
  const active = transfers.find((transfer) => transfer.id === activeTransferId);
  const visible = transfers.filter((transfer) => transferFilter === "all" || transfer.urgency === transferFilter);
  app.innerHTML = `
    <div class="page-heading">
      <div><p class="eyebrow">Logística interhospitalaria · Quito</p><h1>Traslados en la red</h1><p class="page-subtitle">Visualiza solicitudes, disponibilidad y rutas entre bancos de sangre.</p></div>
      <div class="heading-actions"><button class="button" data-action="share-route">${icon("share")} Compartir vista</button><button class="button button-primary" data-action="new-transfer">${icon("plus")} Solicitar traslado</button></div>
    </div>
    <div class="transfer-summary"><span class="summary-alert-icon">${icon("alert")}</span><div><strong>2 solicitudes requieren coordinación</strong><p>Hay hemocomponentes compatibles disponibles a menos de 5 km de la institución solicitante.</p></div><button class="button button-sm" data-action="review-transfers">Revisar solicitudes</button></div>
    <div class="transfer-layout">
      <section class="card map-card">
        <div class="map-header"><div><h2>Mapa de traslados · Quito</h2><p>Hospitales conectados y rutas logísticas activas</p></div><span class="map-live"><i></i> Actualizado ahora</span></div>
        <div class="map-canvas">
          <svg id="city-map" viewBox="0 0 900 520" role="img" aria-label="Mapa esquemático de hospitales y ruta de traslado en Quito">
            <g id="map-content">
              <rect width="900" height="520" fill="#edf1ec"/>
              <path d="M36 58c58-33 113-20 142 6 22 20 48 19 74 7 29-14 40-7 56 13 21 25 41 25 70 7 32-19 62-7 71 16 10 25 36 30 55 18 28-17 42-15 62 9 22 27 44 31 70 13 27-18 50-8 64 18 16 31 37 44 70 37 30-7 54 1 69 22v89c-29 12-47 34-56 68-7 26-28 42-56 33-28-9-46 6-62 29-19 28-46 29-69 7-25-24-50-25-74-7-28 22-53 15-72-9-20-26-41-30-66-14-26 16-51 9-67-18-15-26-42-34-69-22-25 11-45 3-60-20-17-25-43-34-72-22-25 10-46 3-58-20-10-19-24-30-49-33V58Z" fill="#e5eee3"/>
              <path d="M82 0c42 70 66 138 77 221 10 79 46 159 99 230M235 0c-14 71-5 130 27 183 32 52 38 114 17 187-12 43-12 91 2 150M380 0c-28 74-23 136 15 187 38 50 53 107 45 169-7 54 4 109 33 164M527 0c-7 54 9 111 47 169 39 59 52 118 39 178-13 59-4 112 27 159M685 0c-29 66-29 128 1 184 29 55 39 113 29 173-10 61 2 115 38 163" class="street-shadow"/>
              <path d="M82 0c42 70 66 138 77 221 10 79 46 159 99 230M235 0c-14 71-5 130 27 183 32 52 38 114 17 187-12 43-12 91 2 150M380 0c-28 74-23 136 15 187 38 50 53 107 45 169-7 54 4 109 33 164M527 0c-7 54 9 111 47 169 39 59 52 118 39 178-13 59-4 112 27 159M685 0c-29 66-29 128 1 184 29 55 39 113 29 173-10 61 2 115 38 163" class="street"/>
              <path d="M0 98c117 5 202 31 271 80 72 51 142 59 221 31 68-25 125-24 191 6 58 26 132 28 217 7M0 205c103-15 184-8 245 22 71 34 134 34 199 4 70-32 136-37 204-16 82 25 166 24 252-3M0 323c101-45 185-59 258-40 69 18 126 60 196 70 79 11 151-18 223-45 77-29 151-30 223-4M0 434c87-36 154-46 222-31 86 19 157 55 230 58 81 4 150-30 223-55 86-30 161-28 225 6" class="street"/>
              <path d="M0 98c117 5 202 31 271 80 72 51 142 59 221 31 68-25 125-24 191 6 58 26 132 28 217 7M0 205c103-15 184-8 245 22 71 34 134 34 199 4 70-32 136-37 204-16 82 25 166 24 252-3M0 323c101-45 185-59 258-40 69 18 126 60 196 70 79 11 151-18 223-45 77-29 151-30 223-4M0 434c87-36 154-46 222-31 86 19 157 55 230 58 81 4 150-30 223-55 86-30 161-28 225 6" class="street"/>
              <path d="M65 150h82v47H65zM297 79h80v49h-80zM580 93h98v54h-98zM718 273h93v54h-93zM92 365h98v40H92zM489 372h88v48h-88z" fill="#dae7d8"/>
              <text x="365" y="38" class="map-label">QUITO</text><text x="80" y="135" class="map-small-label">QUITO NORTE</text><text x="375" y="470" class="map-small-label">CENTRO HISTÓRICO</text><text x="691" y="356" class="map-small-label">VALLES</text>
              <path id="route-glow" class="map-route-glow" d=""/>
              <path id="active-route" class="map-route" d=""/>
              <g id="hospital-markers"></g>
            </g>
          </svg>
          <div class="map-zoom"><button class="zoom-button" data-action="zoom-in" aria-label="Acercar">+</button><button class="zoom-button" data-action="zoom-out" aria-label="Alejar">−</button></div>
          <div class="map-legend"><span><i></i>Hospital</span><span><i></i>Destino prioritario</span><span><i></i>Ruta activa</span></div>
          <span class="map-attribution">Mapa esquemático · Quito, Ecuador</span>
        </div>
      </section>
      <section class="card route-panel">
        <div class="route-panel-head"><div class="route-panel-title"><h2>Traslados activos</h2><span>${visible.length} solicitudes</span></div><div class="route-filters"><button class="route-filter ${transferFilter === "all" ? "active" : ""}" data-route-filter="all">Todos</button><button class="route-filter ${transferFilter === "urgente" ? "active" : ""}" data-route-filter="urgente">Urgentes</button></div></div>
        <div class="route-list">${visible.length ? visible.map(routeItem).join("") : '<div class="map-empty">No hay traslados para este filtro.</div>'}</div>
        ${active ? routeDetails(active) : ""}
      </section>
    </div>`;
  renderMapMarkers(active);
  app.querySelectorAll("[data-route-filter]").forEach((button) => button.addEventListener("click", () => {
    transferFilter = button.dataset.routeFilter;
    const filteredTransfers = transfers.filter((transfer) => transferFilter === "all" || transfer.urgency === transferFilter);
    if (!filteredTransfers.some((transfer) => transfer.id === activeTransferId)) {
      activeTransferId = filteredTransfers[0]?.id || "";
    }
    renderTransfers();
    bindCommonActions();
  }));
  app.querySelectorAll("[data-transfer]").forEach((button) => button.addEventListener("click", () => {
    activeTransferId = button.dataset.transfer;
    renderTransfers();
    bindCommonActions();
  }));
  app.querySelectorAll("[data-hospital]").forEach((marker) => {
    const showHospital = () => {
      const relatedTransfer = transfers.find((transfer) =>
        transfer.origin === marker.dataset.hospital || transfer.destination === marker.dataset.hospital
      );
      if (relatedTransfer) {
        if (transferFilter !== "all" && relatedTransfer.urgency !== transferFilter) {
          transferFilter = "all";
        }
        activeTransferId = relatedTransfer.id;
        renderTransfers();
        bindCommonActions();
      } else {
        const hospital = hospitals.find((item) => item.id === marker.dataset.hospital);
        showToast(`${hospital.name}: ${hospital.units} unidades registradas en la red.`);
      }
    };
    marker.addEventListener("click", showHospital);
    marker.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showHospital();
      }
    });
  });
}

function routeItem(transfer) {
  const origin = hospitals.find((hospital) => hospital.id === transfer.origin);
  const destination = hospitals.find((hospital) => hospital.id === transfer.destination);
  return `<button class="route-item ${transfer.id === activeTransferId ? "active" : ""}" data-transfer="${transfer.id}" aria-pressed="${transfer.id === activeTransferId}">
    <span class="route-item-top"><span class="route-id">${transfer.id}</span><span class="route-state ${transfer.stateClass}">${transfer.state}</span></span>
    <span class="route-blood"><span class="blood-type">${transfer.blood}</span>${transfer.units} u. · ${transfer.component}</span>
    <span class="route-path"><span class="route-point"><i></i>${origin.name}</span><span class="route-point"><i></i>${destination.name}</span></span>
  </button>`;
}

function routeDetails(transfer) {
  return `<div class="route-details"><div class="route-detail-head"><strong>Ruta ${transfer.id}</strong><span>${transfer.state}</span></div><div class="route-facts"><div class="route-fact"><small>Distancia estimada</small><strong>${transfer.distance}</strong></div><div class="route-fact"><small>Tiempo estimado</small><strong>${transfer.eta}</strong></div></div><div class="route-detail-buttons"><button class="button" data-action="route-details">${icon("route")} Ver recorrido</button><button class="button button-primary" data-action="route-track">${icon("pin")} Seguimiento</button></div></div>`;
}

function renderMapMarkers(active) {
  const markers = document.querySelector("#hospital-markers");
  if (!markers) return;
  const destination = active ? active.destination : "";
  markers.innerHTML = hospitals.map((hospital) => {
    const target = hospital.id === destination;
    return `<g class="map-marker ${target ? "selected" : ""}" data-hospital="${hospital.id}" role="button" tabindex="0" aria-label="${hospital.name}, ${hospital.units} unidades disponibles">
      <circle class="marker-shadow" cx="${hospital.x}" cy="${hospital.y + 3}" r="14"/>
      <circle class="marker-pin" cx="${hospital.x}" cy="${hospital.y}" r="12"/>
      <path d="M${hospital.x - 4} ${hospital.y}h8M${hospital.x} ${hospital.y - 4}v8" stroke="white" stroke-width="2.2" stroke-linecap="round"/>
      <text x="${hospital.x + 17}" y="${hospital.y + 3}">${hospital.name}</text>
    </g>`;
  }).join("");
  const origin = hospitals.find((hospital) => hospital.id === active.origin);
  const end = hospitals.find((hospital) => hospital.id === active.destination);
  const dx = end.x - origin.x;
  const dy = end.y - origin.y;
  const bend = Math.max(-35, Math.min(35, dx * 0.16));
  const route = `M ${origin.x} ${origin.y} Q ${origin.x + dx / 2 + bend} ${origin.y + dy / 2 - 20} ${end.x} ${end.y}`;
  document.querySelector("#active-route").setAttribute("d", route);
  document.querySelector("#route-glow").setAttribute("d", route);
}

function bindCommonActions() {
  document.querySelectorAll("[data-action]").forEach((button) => {
    if (button.dataset.bound === "true") return;
    button.dataset.bound = "true";
    button.addEventListener("click", () => handleAction(button.dataset.action));
  });
}

function handleAction(action) {
  if (action === "add-unit") {
    showActionDialog("unit");
    return;
  }
  if (action === "new-transfer") {
    showActionDialog("transfer");
    return;
  }

  const messages = {
    export: "Preparando la exportación del inventario…",
    expiry: "Mostrando las alertas de caducidad prioritarias.",
    distribution: "Resumen de distribución de hemocomponentes.",
    "agenda-export": "Abriendo la vista de calendario.",
    "new-appointment": "Formulario de nueva actividad listo para integrar.",
    "appointment-details": "Abriendo los detalles de la actividad.",
    "appointment-confirm": "Actividad confirmada en la agenda.",
    "share-route": "Enlace de la vista de traslados listo para compartir.",
    "review-transfers": "Mostrando las solicitudes que requieren coordinación.",
    "route-details": "Recorrido optimizado para el traslado seleccionado.",
    "route-track": "Seguimiento del traslado seleccionado activado.",
    "row-options": "Opciones del registro de inventario.",
  };
  if (action === "zoom-in" || action === "zoom-out") {
    mapZoom = Math.max(0.9, Math.min(1.25, mapZoom + (action === "zoom-in" ? 0.1 : -0.1)));
    const map = document.querySelector("#map-content");
    if (map) map.setAttribute("transform", `translate(${450 * (1 - mapZoom)} ${260 * (1 - mapZoom)}) scale(${mapZoom})`);
    return;
  }
  showToast(messages[action] || "Acción disponible en el siguiente paso del prototipo.");
}

function showActionDialog(type) {
  const isUnit = type === "unit";
  const locations = [...new Set(bloodInventory.map((item) => item.location))];
  const currentDate = new Date();
  const minimumExpiry = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(currentDate.getDate()).padStart(2, "0")}`;
  const dialog = document.createElement("dialog");
  dialog.className = "action-dialog";
  dialog.setAttribute("aria-labelledby", "action-dialog-title");
  dialog.innerHTML = `
    <div class="dialog-heading">
      <div>
        <p class="eyebrow">${isUnit ? "Gestión de inventario" : "Logística interhospitalaria"}</p>
        <h2 id="action-dialog-title">${isUnit ? "Registrar unidades" : "Solicitar traslado"}</h2>
        <p>${isUnit ? "Añade hemocomponentes disponibles a la red." : "Indica el componente requerido y las instituciones involucradas."}</p>
      </div>
      <button class="dialog-close" type="button" aria-label="Cerrar ventana">×</button>
    </div>
    <form class="action-form">
      ${isUnit ? `
        <label class="form-field">Tipo sanguíneo
          <select name="group" required>
            ${["O+", "O−", "A+", "A−", "B+", "B−", "AB+", "AB−"].map((group) => `<option>${group}</option>`).join("")}
          </select>
        </label>
        <label class="form-field">Hemocomponente
          <select name="component" required>
            ${["Glóbulos rojos", "Plaquetas", "Plasma fresco", "Crioprecipitado"].map((component) => `<option>${component}</option>`).join("")}
          </select>
        </label>
        <label class="form-field">Unidades
          <input name="units" type="number" min="1" step="1" placeholder="Ej. 12" required />
        </label>
        <label class="form-field">Fecha de caducidad
          <input name="expiry" type="date" min="${minimumExpiry}" required />
        </label>
        <label class="form-field form-field-wide">Institución
          <select name="location" required>
            ${locations.map((location) => `<option>${escapeHtml(location)}</option>`).join("")}
          </select>
        </label>
      ` : `
        <label class="form-field">Institución de origen
          <select name="origin" required>
            ${hospitals.map((hospital) => `<option value="${hospital.id}">${escapeHtml(hospital.name)}</option>`).join("")}
          </select>
        </label>
        <label class="form-field">Institución de destino
          <select name="destination" required>
            ${hospitals.map((hospital, index) => `<option value="${hospital.id}" ${index === 1 ? "selected" : ""}>${escapeHtml(hospital.name)}</option>`).join("")}
          </select>
        </label>
        <label class="form-field">Tipo sanguíneo
          <select name="blood" required>
            ${["O+", "O−", "A+", "A−", "B+", "B−", "AB+", "AB−"].map((group) => `<option>${group}</option>`).join("")}
          </select>
        </label>
        <label class="form-field">Hemocomponente
          <select name="component" required>
            ${["Glóbulos rojos", "Plaquetas", "Plasma fresco", "Crioprecipitado"].map((component) => `<option>${component}</option>`).join("")}
          </select>
        </label>
        <label class="form-field">Unidades solicitadas
          <input name="units" type="number" min="1" step="1" placeholder="Ej. 4" required />
        </label>
        <label class="form-field">Prioridad
          <select name="urgency" required>
            <option value="normal">Estándar</option>
            <option value="urgente">Urgente</option>
          </select>
        </label>
      `}
      <div class="dialog-actions">
        <button class="button" type="button" data-dialog-cancel>Cancelar</button>
        <button class="button button-primary" type="submit">${isUnit ? "Registrar unidades" : "Enviar solicitud"}</button>
      </div>
    </form>`;

  document.body.append(dialog);
  dialog.showModal();
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.querySelector("[data-dialog-cancel]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => dialog.remove());
  dialog.querySelector(".action-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget).entries());

    if (isUnit) {
      const units = Number(values.units);
      const expiryDate = new Date(`${values.expiry}T00:00:00`);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const daysUntilExpiry = Math.ceil((expiryDate - today) / 86400000);
      const level = units < 10 ? "critical" : daysUntilExpiry <= 5 ? "warning" : "good";
      const [year, month, day] = values.expiry.split("-");
      const monthNames = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
      bloodInventory.unshift({
        group: values.group,
        component: values.component,
        units,
        expiry: `${day} ${monthNames[Number(month) - 1]} ${year}`,
        location: values.location,
        status: level === "critical" ? "Stock bajo" : level === "warning" ? "Por vencer" : "Disponible",
        level,
      });
      inventorySearch = "";
      inventoryFilter = "all";
      dialog.close();
      renderPage();
      showToast("Unidades registradas en el inventario.");
      return;
    }

    if (values.origin === values.destination) {
      showToast("Selecciona instituciones de origen y destino diferentes.");
      return;
    }
    const nextId = Math.max(...transfers.map((transfer) => Number(transfer.id.slice(3)))) + 1;
    const units = Number(values.units);
    transfers.unshift({
      id: `TR-${nextId}`,
      blood: values.blood,
      units,
      component: values.component,
      origin: values.origin,
      destination: values.destination,
      state: "Por confirmar",
      stateClass: "",
      eta: "Por asignar",
      distance: "Por estimar",
      driver: "Por asignar",
      urgency: values.urgency,
    });
    activeTransferId = `TR-${nextId}`;
    if (transferFilter !== "all" && transferFilter !== values.urgency) transferFilter = "all";
    dialog.close();
    renderPage();
    showToast("Solicitud de traslado creada.");
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

document.querySelectorAll("[data-icon]").forEach((element) => {
  element.innerHTML = icon(element.dataset.icon);
});
document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", (event) => {
    event.preventDefault();
    if (button.dataset.homeCategory) homeCategory = button.dataset.homeCategory;
    currentView = button.dataset.view;
    renderPage();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});
document.querySelector(".notification-button").addEventListener("click", () => showToast("No tienes notificaciones nuevas."));
document.querySelector(".profile-button").addEventListener("click", () => showToast("Sesión de María C. · Banco de sangre"));

renderPage();
