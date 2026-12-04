(() => {
  'use strict';

  /* =====================  DATOS  ===================== */
  const MOTO_REQ = ' Para la moto, lleva casco, guantes y calzado cerrado.';
  const CARNETS = [
    { id: 'AM', nombre: 'Ciclomotor',          min: 45, art: 'moped',   edad: 'Desde 15 años', foto: 'img/am.jpg', moto: true,
      info: 'Ciclomotores de hasta 50 cc y cuadriciclos ligeros.' },
    { id: 'A1', nombre: 'Moto hasta 125 cc',   min: 45, art: 'moto',    edad: 'Desde 16 años', foto: 'img/a1.jpg', moto: true,
      info: 'Motocicletas de hasta 125 cc y 11 kW.' },
    { id: 'A2', nombre: 'Moto de potencia media', min: 45, art: 'moto', edad: 'Desde 18 años', foto: 'img/a2.jpg', moto: true,
      info: 'Motocicletas de hasta 35 kW.' },
    { id: 'A',  nombre: 'Moto sin limitación', min: 45, art: 'moto',    edad: 'Desde 20 años', foto: 'img/a.jpg',  moto: true,
      info: 'Motocicletas de cualquier potencia. Normalmente requiere 2 años con el A2.' },
    { id: 'B',  nombre: 'Turismo',             min: 45, art: 'car',     edad: 'Desde 18 años', foto: 'img/b.jpg',
      info: 'Turismos de hasta 3.500 kg y 8 plazas, el carnet más habitual.' },
    { id: 'BE', nombre: 'Turismo con remolque', min: 60, art: 'trailer', edad: 'Desde 18 años', foto: 'img/be.jpg',
      info: 'Turismo con remolque pesado. Necesitas tener el carnet B.' },
    { id: 'C',  nombre: 'Camión',              min: 60, art: 'truck',   edad: 'Desde 21 años', foto: 'img/c.jpg',
      info: 'Vehículos de transporte de mercancías de más de 3.500 kg. Con CAP, desde los 18.' },
    { id: 'D',  nombre: 'Autobús',             min: 60, art: 'bus',     edad: 'Desde 24 años', foto: 'img/d.jpg',
      info: 'Vehículos de transporte de viajeros de más de 8 plazas. Con CAP, desde los 21.' },
  ];

  const SEDES = {
    'València y l’Horta': ['Valencia capital', 'Alaquàs', 'Alboraya', 'Alcàsser', 'Burjassot', 'Catarroja', 'Manises', 'Mislata', 'Paterna', 'Torrent', 'Xirivella'],
    'Camp de Morvedre y Camp de Túria': ['Sagunto', 'Llíria'],
    'La Ribera': ['Alzira', 'Carlet', 'Cullera', 'Sueca'],
    'La Safor': ['Gandia', 'Oliva'],
    'La Costera y la Vall d’Albaida': ['Xàtiva', 'Ontinyent'],
    'Interior': ['Requena'],
  };

  const TIPOS = [
    'Clase general', 'Circulación urbana', 'Carretera y autovía', 'Aparcamientos y maniobras', 'Simulacro de examen',
  ];

  // Festivos (nacionales y de la Comunitat Valenciana). Añade los que necesites.
  const FESTIVOS = new Set([
    '2026-12-08', '2026-12-25', '2027-01-01', '2027-01-06', '2027-03-19', '2027-03-26', '2027-03-29',
    '2027-05-01', '2027-06-24', '2027-08-15', '2027-10-09', '2027-10-12', '2027-11-01', '2027-12-06', '2027-12-08', '2027-12-25',
  ]);

  const SEMANAS_MAX = 5;
  const DIAS_CORTO = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  const DIAS_LARGO = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const MESES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const CLAVE = 'autoescuela-valencia-citas-v2';

  /* Ilustraciones de respaldo: se ven cuando no hay foto en /img */
  const W = '<circle class="w"';
  const ART = {
    moped: `<svg viewBox="0 0 220 120" aria-hidden="true">${W} cx="58" cy="88" r="17"/>${W} cx="162" cy="88" r="17"/><path d="M58 88h30l22-34h28M110 54l-8-12h-14M138 54l10 34h14M98 88h42"/></svg>`,
    moto:  `<svg viewBox="0 0 220 120" aria-hidden="true">${W} cx="50" cy="86" r="22"/>${W} cx="170" cy="86" r="22"/><path d="M50 86l34-30h38l24 30M84 56l-8-16H62M122 56l12-20h22M100 86l22-30M96 70h40"/></svg>`,
    car:   `<svg viewBox="0 0 220 120" aria-hidden="true"><path d="M20 86V70c0-5 3-8 8-9l28-6 20-22h56l24 22 20 5c5 1 8 4 8 9v17z"/><path d="M82 36L66 55h46V36zM122 36v19h40l-20-19z"/>${W} cx="62" cy="88" r="15"/>${W} cx="162" cy="88" r="15"/></svg>`,
    trailer: `<svg viewBox="0 0 220 120" aria-hidden="true"><g transform="translate(-6 8) scale(.78)"><path d="M20 86V70c0-5 3-8 8-9l28-6 20-22h56l24 22 20 5c5 1 8 4 8 9v17z"/><path d="M82 36L66 55h46V36zM122 36v19h40l-20-19z"/>${W} cx="62" cy="88" r="15"/>${W} cx="162" cy="88" r="15"/></g><path d="M152 78h-10M152 56h56v32h-56z"/>${W} cx="182" cy="92" r="11"/></svg>`,
    truck: `<svg viewBox="0 0 220 120" aria-hidden="true"><path d="M16 90V32h104v58M120 52h42l26 26v12h-68"/><path d="M130 58h26l14 16h-40z"/>${W} cx="48" cy="92" r="14"/>${W} cx="92" cy="92" r="14"/>${W} cx="160" cy="92" r="14"/></svg>`,
    bus:   `<svg viewBox="0 0 220 120" aria-hidden="true"><path d="M26 26h168a8 8 0 0 1 8 8v54H18V34a8 8 0 0 1 8-8z"/><path d="M32 40h32v24H32zM74 40h32v24H74zM116 40h32v24h-32zM158 40h36v24h-36zM18 76h184"/>${W} cx="62" cy="92" r="14"/>${W} cx="160" cy="92" r="14"/></svg>`,
  };

  /* =====================  ESTADO  ===================== */
  const estado = { carnet: null, sede: '', tipo: TIPOS[0], dia: null, hora: null, semana: 0 };
  let citas = cargar();
  let ultima = null;

  const $ = (id) => document.getElementById(id);
  const el = {
    carnets: $('carnets'), info: $('carnet-info'), sede: $('sede'), tipos: $('tipos'),
    hint: $('fecha-hint'), label: $('week-label'), prev: $('prev'), next: $('next'),
    dias: $('dias'), wrap: $('horas-wrap'), hm: $('horas-m'), ht: $('horas-t'),
    nombre: $('nombre'), dni: $('dni'), tel: $('tel'), email: $('email'), notas: $('notas'), rgpd: $('rgpd'),
    error: $('error'), resumen: $('resumen'), bar: $('bar'), ptxt: $('progress-text'),
    citas: $('citas'), form: $('form'), toast: $('toast'), modal: $('modal'),
  };

  /* =====================  UTILIDADES  ===================== */
  function cargar() { try { return JSON.parse(localStorage.getItem(CLAVE)) || []; } catch { return []; } }
  function guardar() { try { localStorage.setItem(CLAVE, JSON.stringify(citas)); } catch { /* sin almacenamiento */ } }
  const pad = (n) => String(n).padStart(2, '0');
  const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const aFecha = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const aHora = (min) => `${pad(Math.floor(min / 60))}:${pad(min % 60)}`;
  const fechaLarga = (s) => { const f = aFecha(s); return `${DIAS_LARGO[f.getDay()]} ${f.getDate()} de ${MESES[f.getMonth()]}`; };
  const carnetActual = () => CARNETS.find((c) => c.id === estado.carnet);
  const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function lunesDe(d) {
    const r = new Date(d); r.setHours(0, 0, 0, 0);
    r.setDate(r.getDate() - ((r.getDay() + 6) % 7));
    return r;
  }
  function manana() { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + 1); return d; }

  // Ocupación simulada y estable. Sustituir por una consulta al servidor real.
  function ocupadoSimulado(fecha, hora, sede, carnet) {
    let h = 0;
    for (const ch of `${fecha}|${hora}|${sede}|${carnet}`) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    return h % 100 < 28;
  }
  const solapa = (fecha, ini, dur) => citas.some((c) => c.fecha === fecha && ini < c.ini + c.dur && c.ini < ini + dur);

  function slotsDelDia(fecha) {
    const f = aFecha(fecha);
    const sabado = f.getDay() === 6;
    const dur = carnetActual().min;
    const fin = (sabado ? 13 : 20) * 60;
    const lista = [];
    for (let t = 9 * 60; t + dur <= fin; t += dur) {
      if (!sabado && t >= 14 * 60 && t < 16 * 60) continue; // pausa de mediodía
      const h = aHora(t);
      const ocupada = ocupadoSimulado(fecha, h, estado.sede || 'x', estado.carnet) || solapa(fecha, t, dur);
      lista.push({ h, ini: t, ocupada });
    }
    return lista;
  }
  const diaDisponible = (d) => !FESTIVOS.has(iso(d)) && d >= manana();

  /* =====================  PINTADO  ===================== */
  function mediaHTML(c) {
    return `<div class="media">${ART[c.art]}<img src="${c.foto}" alt="Clase práctica de carnet ${c.id}" loading="lazy" onerror="this.remove()"></div>`;
  }

  function pintarCarnets() {
    el.carnets.innerHTML = '';
    CARNETS.forEach((c) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'card';
      b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', String(estado.carnet === c.id));
      b.innerHTML = `${mediaHTML(c)}<div class="card__body"><span class="card__id">${c.id}</span><span class="card__name">${c.nombre}</span><span class="card__meta">${c.min} min · ${c.edad}</span></div>`;
      b.addEventListener('click', () => {
        estado.carnet = c.id; estado.hora = null;
        pintarCarnets(); pintarInfo(); pintarSemana(); pintarHoras(); actualizar();
      });
      el.carnets.appendChild(b);
    });
  }

  function pintarInfo() {
    const c = carnetActual();
    el.info.hidden = !c;
    if (c) el.info.textContent = `${c.info} Lleva tu DNI y el permiso de aprendizaje.${c.moto ? MOTO_REQ : ''}`;
  }

  function pintarSedes() {
    let html = '<option value="" disabled selected>Elige una localidad</option>';
    for (const [zona, lista] of Object.entries(SEDES)) {
      html += `<optgroup label="${zona}">${lista.map((s) => `<option>${s}</option>`).join('')}</optgroup>`;
    }
    el.sede.innerHTML = html;
    el.sede.addEventListener('change', () => { estado.sede = el.sede.value; estado.hora = null; pintarSemana(); pintarHoras(); actualizar(); });
  }

  function pintarTipos() {
    el.tipos.innerHTML = '';
    TIPOS.forEach((t) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.textContent = t;
      b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(estado.tipo === t));
      b.addEventListener('click', () => { estado.tipo = t; pintarTipos(); actualizar(); });
      el.tipos.appendChild(b);
    });
  }

  function pintarSemana() {
    const lunes = lunesDe(manana());
    lunes.setDate(lunes.getDate() + estado.semana * 7);
    const sab = new Date(lunes); sab.setDate(sab.getDate() + 5);
    el.label.textContent = `${lunes.getDate()} ${MESES[lunes.getMonth()]} – ${sab.getDate()} ${MESES[sab.getMonth()]}`;
    el.prev.disabled = estado.semana === 0;
    el.next.disabled = estado.semana >= SEMANAS_MAX - 1;
    el.hint.textContent = estado.carnet
      ? 'Elige un día y después una hora libre.'
      : 'Elige primero el carnet para ver los horarios.';

    el.dias.innerHTML = '';
    for (let i = 0; i < 6; i++) {
      const d = new Date(lunes); d.setDate(lunes.getDate() + i);
      const f = iso(d);
      let sub = '', off = !diaDisponible(d);
      if (FESTIVOS.has(f)) sub = 'festivo';
      else if (d < manana()) sub = '—';
      else if (estado.carnet) {
        const libres = slotsDelDia(f).filter((s) => !s.ocupada).length;
        sub = libres ? `${libres} libres` : 'completo';
        if (!libres) off = true;
      }
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'day'; b.disabled = off || !estado.carnet;
      b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(estado.dia === f));
      b.setAttribute('aria-label', `${fechaLarga(f)}${sub ? ', ' + sub : ''}`);
      b.innerHTML = `<small>${DIAS_CORTO[d.getDay()]}</small><b>${d.getDate()}</b><small>${sub || '&nbsp;'}</small>`;
      b.addEventListener('click', () => { estado.dia = f; estado.hora = null; pintarSemana(); pintarHoras(); actualizar(); });
      el.dias.appendChild(b);
    }
  }

  function pintarHoras() {
    const ver = estado.carnet && estado.dia;
    el.wrap.hidden = !ver;
    if (!ver) return;
    const lista = slotsDelDia(estado.dia);
    [[el.hm, lista.filter((s) => s.ini < 14 * 60)], [el.ht, lista.filter((s) => s.ini >= 14 * 60)]].forEach(([cont, items]) => {
      cont.innerHTML = '';
      cont.parentElement.hidden = !items.length;
      items.forEach((s) => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'slot'; b.textContent = s.h; b.disabled = s.ocupada;
        b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(estado.hora === s.h));
        if (s.ocupada) b.title = 'No disponible';
        b.addEventListener('click', () => { estado.hora = s.h; pintarHoras(); actualizar(); });
        cont.appendChild(b);
      });
    });
  }

  function fila(k, v) { return `<div><dt>${k}</dt><dd${v ? '' : ' class="pending"'}>${v ? esc(v) : 'Pendiente'}</dd></div>`; }

  function datosCompletos() {
    return el.nombre.value.trim() && el.dni.value.trim() && el.tel.value.trim() && el.email.value.trim() && el.rgpd.checked;
  }

  function actualizar() {
    const c = carnetActual();
    el.resumen.innerHTML =
      fila('Carnet', c ? `${c.id} · ${c.nombre}` : '') + fila('Localidad', estado.sede) + fila('Práctica', estado.tipo) +
      fila('Día', estado.dia ? fechaLarga(estado.dia) : '') +
      fila('Hora', estado.hora && c ? `${estado.hora} (${c.min} min)` : '');
    const hechos = [!!c, !!estado.sede, !!estado.hora, !!datosCompletos()];
    const n = hechos.filter(Boolean).length;
    el.bar.style.width = `${n * 25}%`;
    el.ptxt.textContent = n === 4 ? 'Todo listo para confirmar.' : `${n} de 4 pasos completados`;
    const marcas = { 'step-carnet': hechos[0], 'step-sede': hechos[1], 'step-tipo': true, 'step-fecha': hechos[2], 'step-datos': hechos[3] };
    for (const [id, ok] of Object.entries(marcas)) $(id).classList.toggle('done', !!ok);
  }

  /* =====================  MIS CITAS  ===================== */
  const inicioCita = (c) => { const f = aFecha(c.fecha); f.setHours(0, c.ini, 0, 0); return f; };

  function pintarCitas() {
    el.citas.innerHTML = '';
    if (!citas.length) {
      el.citas.innerHTML = '<li class="empty">Todavía no tienes ninguna cita reservada.</li>';
      return;
    }
    [...citas].sort((a, b) => inicioCita(a) - inicioCita(b)).forEach((c) => {
      const cancelable = inicioCita(c) - Date.now() >= 24 * 3600 * 1000;
      const li = document.createElement('li');
      li.innerHTML = `
        <div class="ap__top"><strong>Carnet ${esc(c.carnet)}</strong><span>${esc(c.codigo)}</span></div>
        <p class="ap__date">${esc(fechaLarga(c.fecha))}, ${esc(aHora(c.ini))} h</p>
        <p class="ap__sub">${esc(c.sede)} · ${esc(c.tipo)} · ${c.dur} min</p>
        <div class="ap__actions">
          <button type="button" class="mini" data-a="ics">Añadir al calendario</button>
          <button type="button" class="mini mini--danger" data-a="del" ${cancelable ? '' : 'disabled title="Solo se puede cancelar hasta 24 h antes"'}>Cancelar</button>
        </div>`;
      li.querySelector('[data-a="ics"]').addEventListener('click', () => descargarICS(c));
      li.querySelector('[data-a="del"]').addEventListener('click', () => {
        if (!confirm('¿Seguro que quieres cancelar esta cita?')) return;
        citas = citas.filter((x) => x.id !== c.id);
        guardar(); pintarCitas(); pintarSemana(); pintarHoras(); avisar('Cita cancelada');
      });
      el.citas.appendChild(li);
    });
  }

  function descargarICS(c) {
    const ini = inicioCita(c), fin = new Date(ini.getTime() + c.dur * 60000);
    const f = (d) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
    const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Autoescuela Valencia//ES', 'BEGIN:VEVENT',
      `UID:${c.codigo}@autoescuela-valencia`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(ini)}`, `DTEND:${f(fin)}`,
      `SUMMARY:Clase práctica carnet ${c.carnet}`, `LOCATION:${c.sede}\\, Valencia`,
      `DESCRIPTION:${c.tipo}. Lleva DNI y permiso de aprendizaje. Código ${c.codigo}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' }));
    a.download = `clase-${c.codigo}.ics`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }

  /* =====================  VALIDACIÓN Y ENVÍO  ===================== */
  function dniValido(v) {
    v = v.toUpperCase();
    const L = 'TRWAGMYFPDXBNJZSQVHLCKE';
    if (/^\d{8}[A-Z]$/.test(v)) return L[parseInt(v.slice(0, 8), 10) % 23] === v[8];
    if (/^[XYZ]\d{7}[A-Z]$/.test(v)) return L[parseInt('XYZ'.indexOf(v[0]) + v.slice(1, 8), 10) % 23] === v[8];
    return false;
  }

  function fallo(msg, campo, paso) {
    el.error.textContent = msg; el.error.hidden = false;
    [el.nombre, el.dni, el.tel, el.email].forEach((i) => i.classList.remove('invalid'));
    if (campo) { campo.classList.add('invalid'); campo.focus(); }
    else if (paso) $(paso).scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function avisar(msg) {
    el.toast.textContent = msg; el.toast.hidden = false;
    clearTimeout(avisar.t); avisar.t = setTimeout(() => { el.toast.hidden = true; }, 3500);
  }

  el.form.addEventListener('submit', (e) => {
    e.preventDefault();
    el.error.hidden = true;
    if (!estado.carnet) return fallo('Elige el carnet para el que es la práctica.', null, 'step-carnet');
    if (!estado.sede) return fallo('Elige la localidad donde quieres la clase.', null, 'step-sede');
    if (!estado.dia || !estado.hora) return fallo('Elige un día y una hora libre.', null, 'step-fecha');
    const nombre = el.nombre.value.trim();
    if (nombre.length < 5 || !nombre.includes(' ')) return fallo('Escribe tu nombre y apellidos.', el.nombre);
    if (!dniValido(el.dni.value.trim())) return fallo('El DNI o NIE no es válido. Revisa los números y la letra.', el.dni);
    if (!/^[679]\d{8}$/.test(el.tel.value.trim())) return fallo('Escribe un móvil de 9 cifras, por ejemplo 612345678.', el.tel);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(el.email.value.trim())) return fallo('El correo electrónico no parece válido.', el.email);
    if (!el.rgpd.checked) return fallo('Acepta el tratamiento de datos para poder reservar.', el.rgpd);

    const c = carnetActual();
    const ini = slotsDelDia(estado.dia).find((s) => s.h === estado.hora).ini;
    if (solapa(estado.dia, ini, c.min)) return fallo('Ya tienes otra clase a esa hora. Elige otra.', null, 'step-fecha');

    const cita = {
      id: Date.now(), codigo: 'VLC-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
      carnet: c.id, sede: estado.sede, tipo: estado.tipo, fecha: estado.dia, ini, dur: c.min,
      nombre, dni: el.dni.value.trim().toUpperCase(), tel: el.tel.value.trim(), email: el.email.value.trim(), notas: el.notas.value.trim(),
    };
    citas.push(cita); guardar(); ultima = cita;

    $('m-code').textContent = cita.codigo;
    $('m-detalle').innerHTML =
      fila('Carnet', `${c.id} · ${c.nombre}`) + fila('Localidad', cita.sede) + fila('Práctica', cita.tipo) +
      fila('Día', fechaLarga(cita.fecha)) + fila('Hora', `${aHora(ini)} (${c.min} min)`);
    el.modal.showModal();

    estado.hora = null;
    [el.nombre, el.dni, el.tel, el.email, el.notas].forEach((i) => { i.value = ''; i.classList.remove('invalid'); });
    el.rgpd.checked = false;
    pintarSemana(); pintarHoras(); pintarCitas(); actualizar();
  });

  $('m-close').addEventListener('click', () => { el.modal.close(); $('mis-citas').scrollIntoView({ behavior: 'smooth' }); });
  $('m-ics').addEventListener('click', () => ultima && descargarICS(ultima));
  el.prev.addEventListener('click', () => { estado.semana--; pintarSemana(); });
  el.next.addEventListener('click', () => { estado.semana++; pintarSemana(); });
  [el.nombre, el.dni, el.tel, el.email, el.rgpd].forEach((i) => i.addEventListener('input', actualizar));

  /* =====================  INICIO  ===================== */
  pintarCarnets(); pintarSedes(); pintarTipos(); pintarSemana(); pintarCitas(); actualizar();
})();
