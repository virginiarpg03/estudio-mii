/* VISTAS: qué se pinta en cada dirección (#/asignatura/seccion/...). */
(() => {
'use strict';
const E = window.E, esc = E.esc, main = document.getElementById('main'), cab = document.getElementById('cabecera'), movil = document.getElementById('barra-movil'), lat = document.getElementById('lateral'), velo = document.getElementById('velo');
const ico = n => ICONO(n), pieza = n => `<span class="pieza">${ico(n)}</span>`;
const DIB = { '': 'inicio', aprender: 'leccion', examenes: 'examen', progreso: 'progreso', buscar: 'buscar', temario: 'temario', resumenes: 'resumen', guia: 'guia', definiciones: 'definicion', problemas: 'problema', noticias: 'noticia', tarjetas: 'tarjetas', diferenciar: 'diferenciar', test: 'test' }; // dibujo de cada sección
const SECC = [['', 'Inicio'], ['aprender', 'Aprendizaje'], ['examenes', 'Exámenes'], ['progreso', 'Progreso'], ['buscar', 'Buscar']];
const PEST = [['aprender', 'Lecciones'], ['temario', 'Temario'], ['resumenes', 'Resúmenes'], ['guia', 'Guía'], ['definiciones', 'Definiciones'], ['problemas', 'Problemas'], ['noticias', 'Noticias'], ['tarjetas', 'Tarjetas'], ['diferenciar', 'Diferenciar'], ['test', 'Test libre']];
/* Noticias y Guía solo salen en las asignaturas que las tienen */
const pest = a => PEST.filter(([k]) => k === 'noticias' ? E.noticias[a.id]?.length : k === 'guia' ? E.guias[a.id] : true);
const deAprender = s => PEST.some(p => p[0] === s) || ['leccion', 'tema', 'seguir', 'practicar', 'ejercicio', 'problema', 'noticia'].includes(s);
const anillo = (x, texto = 'dominio', t = 110) => `<svg class="anillo" viewBox="0 0 100 100" width="${t}" height="${t}" role="img" aria-label="${texto}: ${E.pct(x)}"><circle cx="50" cy="50" r="42"/><circle class="v" cx="50" cy="50" r="42" pathLength="100" stroke-dasharray="${100 * x} 100"/><text x="50" y="${texto ? 50 : 57}">${E.pct(x)}</text>${texto ? `<text class="s" x="50" y="66">${texto}</text>` : ''}</svg>`;
const barra = x => `<span class="barra"><i style="width:${100 * x}%"></i></span>`;
const icono = a => `<span class="icono" style="--c:${a.color}" aria-hidden="true">${ico(a.icono) || esc(a.siglas)}</span>`;
const vacia = t => `<div class="tarjeta vacia"><p>${t}</p></div>`;
const fechaLarga = f => new Date(f + 'T12:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long' });

/* Menú: a la izquierda en el ordenador; en el móvil, barra abajo y el mismo menú detrás del botón «Índice» */
function cabecera(a, s, donde = {}) {
  document.documentElement.style.setProperty('--c', a?.color || '#3f51c4'); document.body.classList.toggle('con-lateral', !!a);
  document.title = a ? a.nombre + ' · Estudio MII' : 'Estudio MII';
  const act = k => k === s || (k === 'aprender' && deAprender(s)) || (k === 'examenes' && ['examen', 'simulacro'].includes(s));
  const enl = a ? SECC.map(([k, n]) => `<a href="#/${a.id}${k ? '/' + k : ''}" ${act(k) ? 'aria-current="page"' : ''}>${ico(DIB[k])}<span>${n}</span></a>`).join('') : '';
  const marca = `<a class="marca" href="#/${a ? a.id : ''}">${a ? icono(a) : '<img src="img/logo.svg" alt="" width="34" height="34">'}<span><b>${a ? esc(a.corto) : 'Estudio MII'}</b><small>${a ? esc(a.nombre) : 'Máster en Ingeniería Industrial'}</small></span></a>`;
  cab.innerHTML = `<div class="ancho">${marca}${a ? '<button class="btn sec" data-indice aria-controls="lateral" aria-expanded="false">' + ico('temario') + 'Índice</button>' : ''}</div>`;
  movil.innerHTML = enl; movil.hidden = !a; lat.hidden = !a; cerrarMenu();
  cab.querySelector('[data-indice]')?.addEventListener('click', e => { if (ancha.matches) return conIndice(true); document.body.classList.add('menu-abierto'); e.currentTarget.setAttribute('aria-expanded', 'true'); lat.querySelector('a').focus(); });
  if (!a) { lat.innerHTML = ''; return; }
  const alto = lat.scrollTop;
  lat.innerHTML = marca + `<button class="enlace ocultar" data-ocultar>${ico('ocultar')}Ocultar el índice</button><nav aria-label="Secciones">${enl}</nav><a class="cambiar" href="#/">${ico('asignaturas')}Cambiar de asignatura</a>${deAprender(s) && E.listas[a.id] ? formas(a, s) + arbol(a, s, donde) : ''}`;
  lat.scrollTop = alto; const y = lat.querySelector('.arbol [aria-current]'); if (y) { const c = y.getBoundingClientRect(), l = lat.getBoundingClientRect(); if (c.top < l.top + 60 || c.bottom > l.bottom - 60) lat.scrollTop += c.top - l.top - l.height / 2; }
}
/* En el ordenador el índice se puede ocultar para tener toda la pantalla; se recuerda */
const ancha = matchMedia('(min-width:1000px)'), conIndice = si => { document.body.classList.toggle('sin-indice', !si); try { localStorage.setItem('estudio-mii:indice', si ? '1' : '0'); } catch {} dispatchEvent(new Event('hashchange')); };
try { document.body.classList.toggle('sin-indice', localStorage.getItem('estudio-mii:indice') === '0'); } catch {}
const cerrarMenu = () => { document.body.classList.remove('menu-abierto'); cab.querySelector('[data-indice]')?.setAttribute('aria-expanded', 'false'); };
velo.onclick = cerrarMenu; lat.addEventListener('click', e => { if (e.target.closest('[data-ocultar]')) return conIndice(false); if (e.target.closest('a')) cerrarMenu(); const m = e.target.closest('summary')?.parentElement; if (m?.dataset.r) abiertos.set(m.dataset.r, !m.open); });
addEventListener('keydown', e => { if (e.key === 'Escape') cerrarMenu(); });

/* Índice del temario: tema > lección > pasos, resumen y test. Recuerda lo que se abre y se cierra a mano. */
const abiertos = new Map();
const plegable = (r, abierto, cab, dentro) => `<details data-r="${r}" ${(abierto || abiertos.get(r)) ? 'open' : ''}><summary>${cab}</summary><div>${dentro}</div></details>`;
const formas = (a, s) => plegable('formas-' + a.id, false, 'Otras formas de estudiar', pest(a).filter(p => p[0] !== 'aprender').map(([k, n]) => `<a href="#/${a.id}/${k}" ${k === s || (k === 'noticias' && s === 'noticia') ? 'aria-current="page"' : ''}>${ico(DIB[k])}${n}</a>`).join('')).replace('<details', '<details class="formas"' + (pest(a).some(p => p[0] === s && s !== 'aprender') || s === 'noticia' ? ' open' : ''));
function arbol(a, s, { lec, parte, tema: tem }) {
  const id = a.id, sig = E.siguiente(id), aqui = lec?.tema || E.temas[id].find(t => t.id === tem) || (s === 'aprender' ? sig?.tema : null), enl = (h, t, si) => `<a href="#/${id}/${h}" ${si ? 'aria-current="true"' : ''}>${t}</a>`;
  return `<nav class="arbol" aria-label="Índice del temario"><h2>Índice del temario</h2>${E.temas[id].map(t => plegable(t.id, t === aqui, `${esc(t.numero)}. ${esc(t.titulo)}`, enl('tema/' + t.id, 'El tema de un vistazo', tem === t.id && parte !== 'test') + t.lecciones.map(l => plegable(l.id, l === lec, `<span>${esc(l.titulo)}</span>${E.hecha(id, l) ? `<span class="ya" title="Hecha">${ico('hecha')}</span>` : ''}`,
    partes(l).map(p => enl(`leccion/${l.id}/${p.ruta}`, esc(p.titulo), l === lec && String(p.ruta) === String(parte))).join('') + (testDe(id, l).length ? enl(`leccion/${l.id}/test`, 'Test de la lección', l === lec && parte === 'test') : ''))).join('') + enl(`tema/${t.id}/test`, 'Test del tema', tem === t.id && parte === 'test'))).join('')}</nav>`;
}
const pestanas = s => a => `<h1>${s === 'aprender' ? 'Aprendizaje' : pest(a).find(x => x[0] === s)?.[1] || 'Aprendizaje'}</h1><div class="pestanas" role="navigation" aria-label="Formas de estudiar">${pest(a).map(([k, n]) => `<a href="#/${a.id}/${k}" ${k === s ? 'aria-current="page"' : ''}>${ico(DIB[k])}${n}</a>`).join('')}</div>`;

/* ---------- Elegir asignatura ---------- */
function elegir() {
  cabecera(null);
  main.innerHTML = `<section class="portada"><img class="cupula" src="img/cupula.svg" alt="Dibujo de una cúpula con linterna y arcos" width="440" height="330"><p class="sobre">Estudio MII</p><h1>¿Qué asignatura quieres estudiar?</h1><p>Cada asignatura guarda su propio progreso.</p>
    <div class="lista-asig">${E.asignaturas.map(a => { const p = E.leer(a.id), f = p.fecha && p.fecha >= E.hoy() ? E.dias(E.hoy(), p.fecha) : null, h = Object.values(p.lec).filter(l => l.hecha).length; return `<a class="tarjeta asig" style="--c:${a.color}" href="#/${a.id}">${icono(a)}<span><b>${esc(a.nombre)}</b><span>${esc(a.descripcion)}</span>${a.enObras ? '<span class="chip">En obras: solo se ve aquí</span> ' : ''}${h ? `<span class="chip ok">${E.plural(h, 'lección hecha', 'lecciones hechas')}</span> ` : ''}${f != null ? `<span class="chip">Examen: ${f ? 'faltan ' + E.plural(f, 'día', 'días') : 'es hoy'}</span>` : ''}</span>${ico('flecha')}</a>`; }).join('') || vacia('Aún no hay asignaturas. Se añaden en datos/asignaturas.js.')}</div></section>`;
}

/* ---------- Inicio de la asignatura ---------- */
function inicio(a) {
  const id = a.id, p = E.leer(id), L = E.lecciones(id), sig = E.siguiente(id), rep = E.paraRepasar(id), tar = E.tarjetasHoy(id), med = E.medias(id), plan = [];
  if (med) plan.push(['seguir', 'Seguir: ' + med.titulo, `Lo dejaste a medias, en la pregunta ${med.k + 1} de ${med.cola.length}`, 'empezar']);
  if (rep.length) plan.push([`practicar/repaso`, 'Repasar preguntas', `${E.plural(Math.min(rep.length, 20), 'pregunta', 'preguntas')} que toca refrescar hoy`, 'repasar']);
  if (tar.length) plan.push(['tarjetas', 'Tarjetas', E.plural(tar.length, 'tarjeta', 'tarjetas') + ' para hoy', 'tarjetas']);
  if (sig) plan.push([`leccion/${sig.id}`, 'Lección: ' + sig.titulo, `Tema ${sig.tema.numero}, ${E.plural(sig.pasos.length, 'paso', 'pasos')} y ${E.plural(E.deLeccion(id, sig).length, 'pregunta', 'preguntas')}`, 'leccion']);
  if (!sig && !plan.length && E.listas[id].length) plan.push(['simulacro', 'Simulacro de examen', 'Ya has visto todas las lecciones: ponte a prueba', 'examen']);
  const falta = p.fecha ? E.dias(E.hoy(), p.fecha) : null, pend = L.filter(l => !E.hecha(id, l)).length;
  const notas = p.exam.map(x => x.nota), con = Object.values(p.preg), n = con.reduce((s, r) => s + r.n, 0), ok = con.reduce((s, r) => s + r.ok, 0);
  main.innerHTML = `<section class="tarjeta hoy"><div><p class="sobre">${new Date().toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' })}</p><h1>Tu plan de hoy</h1>
      <div class="plan">${plan.map(([h, t, s, i]) => `<a href="#/${id}/${h}">${pieza(i)}<span><b>${esc(t)}</b><span>${esc(s)}</span></span>${ico('flecha')}</a>`).join('')}</div>
      ${plan.length ? `<a class="btn grande" href="#/${id}/${plan[0][0]}">${ico('empezar')}${med ? 'Seguir el test' : 'Empezar a estudiar'}</a>` : '<p>Aún no hay nada para estudiar.</p>'}${med ? ' <button class="enlace" data-des>Descartar el test a medias</button>' : ''}
      <p class="fecha-ex"><label>Mi examen es el <input type="date" id="fecha" value="${p.fecha}"></label> ${falta > 0 && pend ? `<span>Quedan ${E.plural(falta, 'día', 'días')}: ${pend <= falta ? 'con una lección cada ' + (Math.floor(falta / pend) === 1 ? 'día' : Math.floor(falta / pend) + ' días') + ' llegas' : 'haz ' + Math.ceil(pend / falta) + ' lecciones al día'}.</span>` : falta > 0 ? `<span>Quedan ${E.plural(falta, 'día', 'días')}.</span>` : ''}</p></div>
    <div class="resumen-dom">${anillo(E.dominio(id, E.listas[id]))}<dl><div><dt>lecciones</dt><dd>${L.length - pend}/${L.length}</dd></div><div><dt>aciertos</dt><dd>${n ? E.pct(ok / n) : '—'}</dd></div><div><dt>mejor nota</dt><dd>${notas.length ? E.num(Math.max(...notas), 1) : '—'}</dd></div></dl></div></section>${dibujo(id)}
    <div class="dos"><section class="tarjeta"><h2 class="con-ico">${ico('tema')}Dominio por tema</h2><div class="dom">${E.temas[id].map(t => { const l = E.delTema(id, t), d = E.dominio(id, l); return `<a href="#/${id}/tema/${t.id}"><span>${esc(t.numero)}. ${esc(t.corto || t.titulo)}</span>${barra(d)}<b>${E.pct(d)}</b></a>`; }).join('')}</div><p class="ayuda">Toca un tema para verlo entero o hacer su test.</p></section>
    <section class="tarjeta"><h2 class="con-ico">${ico('actividad')}Actividad</h2>${calor(p.dia)}</section></div>
    <div class="rejilla accesos"><a class="tarjeta ir" href="#/${id}/aprender">${pieza('leccion')}<span><h2>Aprendizaje</h2><p>${E.plural(L.length, 'lección', 'lecciones')}, ${E.plural(E.listas[id].length, 'pregunta', 'preguntas')} y ${E.plural(E.temas[id].flatMap(t => t.tarjetas).length, 'tarjeta', 'tarjetas')}.</p></span></a><a class="tarjeta ir" href="#/${id}/examenes">${pieza('examen')}<span><h2>Exámenes</h2><p>${E.examenes[id].length ? E.plural(E.examenes[id].length, 'examen', 'exámenes') + ' y s' : 'S'}imulacros con tiempo y nota.</p></span></a>${E.noticias[id].length ? `<a class="tarjeta ir" href="#/${id}/noticias">${pieza('noticia')}<span><h2>Noticias</h2><p>${E.plural(E.noticias[id].length, 'noticia real', 'noticias reales')} para comentar con lo que has estudiado.</p></span></a>` : ''}${E.guias[id] ? `<a class="tarjeta ir" href="#/${id}/guia">${pieza('guia')}<span><h2>Guía rápida</h2><p>${E.plural(E.guias[id].fichas.length, 'ficha', 'fichas')} para repasar antes del examen.</p></span></a>` : ''}</div>`;
  main.querySelector('[data-des]')?.addEventListener('click', () => { E.descartar(id); inicio(a); });
  document.getElementById('fecha').onchange = e => { p.fecha = e.target.value; E.guardar(id); inicio(a); };
}
/* Dibujo de la asignatura: cada parte lleva a su lección. En el móvil las etiquetas no se leerían, así que salen como botones debajo. */
function dibujo(id) {
  const p = E.portadas[id]; if (!p) return ''; const ir = l => `#/${id}/leccion/${l}`;
  return `<section class="tarjeta dibujo"><h2>${esc(p.titulo)}</h2><p>${esc(p.texto)}</p>${p.svg(ir)}<div class="chips">${p.enlaces.map(([t, l]) => `<a class="chip" href="${ir(l)}">${esc(t)}</a>`).join('')}</div></section>`;
}
function calor(dia) {
  const sem = 14, hoyD = (new Date().getDay() + 6) % 7, tope = Math.max(10, ...Object.values(dia)); let c = '', tot = 0;
  for (let s = sem - 1; s >= 0; s--) for (let d = 0; d < 7; d++) { const f = d - hoyD - 7 * s; if (f > 0) continue; const k = E.hoy(f), v = dia[k] || 0; tot += v; c += `<rect x="${(sem - 1 - s) * 18 + 14}" y="${d * 18}" width="14" height="14" rx="4" class="q${v ? Math.min(4, Math.ceil(4 * v / tope)) : 0}"><title>${fechaLarga(k)}: ${v}</title></rect>`; }
  return `<svg class="calor" viewBox="0 0 ${sem * 18 + 14} 126" role="img" aria-label="${tot} respuestas en las últimas ${sem} semanas">${['L', '', 'X', '', 'V', '', 'D'].map((l, i) => `<text x="0" y="${i * 18 + 11}">${l}</text>`).join('')}${c}</svg><p class="ayuda">${E.plural(tot, 'respuesta', 'respuestas')} en las últimas ${sem} semanas.</p>`;
}

/* ---------- Aprendizaje ---------- */
const seguirTest = id => { const m = E.medias(id); return m ? `<a class="tarjeta continua" href="#/${id}/seguir">${pieza('test')}<span><span class="sobre">Test a medias</span><b>${esc(m.titulo)}</b><span>Vas por la pregunta ${m.k + 1} de ${m.cola.length}</span></span>${ico('flecha')}</a>` : ''; };
const camino = (id, t, sig = E.siguiente(id)) => `<ul class="camino">${t.lecciones.map(l => `<li class="${E.hecha(id, l) ? 'hecha' : l === sig ? 'sig' : ''}"><a href="#/${id}/leccion/${l.id}"><span><b>${esc(l.titulo)}</b><span>${E.plural(l.pasos.length, 'paso', 'pasos')} y ${E.plural(E.deLeccion(id, l).length, 'pregunta', 'preguntas')}${l.minutos ? `. Unos ${l.minutos} min de lectura` : ''}</span></span>${E.hecha(id, l) ? `<span class="chip ok">${ico('hecha')}Hecha</span>` : l === sig ? '<span class="chip">Siguiente</span>' : ''}</a></li>`).join('')}
      ${t.resumen.length || t.lecciones.some(l => l.cierre) ? `<li><a href="#/${id}/tema/${t.id}/resumen"><span><b>Resumen del tema</b><span>Ideas clave y confusiones frecuentes</span></span></a></li>` : ''}</ul>`;
function lecciones(a) {
  const id = a.id, sig = E.siguiente(id);
  main.innerHTML = pestanas('aprender')(a) + seguirTest(id) + (sig ? `<a class="tarjeta continua" href="#/${id}/leccion/${sig.id}">${pieza('empezar')}<span><span class="sobre">Continúa por aquí</span><b>${esc(sig.titulo)}</b><span>Tema ${esc(sig.tema.numero)}. ${esc(sig.tema.titulo)}</span></span>${ico('flecha')}</a>` : '') +
    `<div class="temas">${E.temas[id].map(t => { const d = E.dominio(id, E.delTema(id, t)), h = t.lecciones.filter(l => E.hecha(id, l)).length; return `<section class="tarjeta tema"><header>${anillo(d, '', 58)}<div><p class="sobre">Tema ${esc(t.numero)}</p><h2><a href="#/${id}/tema/${t.id}">${esc(t.titulo)}</a></h2><p>${h}/${t.lecciones.length} lecciones. <a href="#/${id}/tema/${t.id}">Ver el tema y su test</a></p></div></header>
      ${camino(id, t, sig)}</section>`; }).join('')}</div>${a.pendiente ? `<p class="ayuda">Todavía sin hacer: ${esc(a.pendiente)}.</p>` : ''}`;
}
/* Orden para practicar: primero lo fallado, luego lo no visto y al final lo ya acertado */
const porHacer = (id, l) => { const p = E.leer(id).preg, orden = q => !p[q.id] ? 1 : p[q.id].racha ? 2 : 0; return E.mezclar(l).sort((x, y) => orden(x) - orden(y)); };
const MAX_TEST = 12; // preguntas del test que cierra una lección
const testDe = (id, l) => E.listas[id].filter(q => q.leccion === l.id && !q.problema && !l.pasos.some(s => s.comprueba.includes(q)));
const partes = l => [...l.pasos.map((s, i) => ({ s, titulo: s.titulo, ruta: i + 1 })), ...(l.cierre ? [{ titulo: 'Resumen de la lección', ruta: 'resumen' }] : [])];
/* Coloca lo de una tarjeta para aprovechar el ancho: el gráfico o la tabla al lado de su texto y los párrafos seguidos, en dos columnas. En pantallas estrechas el CSS lo deja uno debajo de otro. No cambia el orden. */
function compon(L) {
  const es = (h, r) => r.test(h.slice(0, 60)), dibujo = h => es(h, /^<(figure|table)/), parrafos = l => { const h = l.map((x, k) => es(x, /^<h3/) ? k : -1).filter(k => k >= 0); if (h.length > 1) return parrafos(l.slice(0, h[0])) + `<div class="dos-col">${h.map((k, i) => `<div>${l.slice(k, h[i + 1]).join('')}</div>`).join('')}</div>`; let s = ''; for (let k = 0; k < l.length; k++) { let n = k; while (es(l[n] || '', /^<p>/)) n++; if (n - k > 1) { s += `<div class="dos-col">${l.slice(k, n).join('')}</div>`; k = n - 1; } else s += l[k]; } return s; };
  let ini = 0; while (es(L[ini] || '', /^<div class="(esquema|masas)/)) ini++;
  const antes = L.slice(0, ini).join(''), R = L.slice(ini), d = R.findIndex(dibujo); if (d < 0 || R.length < 2) return antes + parrafos(R);
  const fin = d ? d + 1 : (() => { let n = 1; while (n < R.length && !dibujo(R[n])) n++; return n; })(), uno = d ? R.slice(0, d) : [R[0]], otro = d ? [R[d]] : R.slice(1, fin);
  return antes + (otro.length ? `<div class="lado"><div>${uno.join('')}</div><div>${otro.join('')}</div></div>` : uno.join('')) + (fin < R.length ? compon(R.slice(fin)) : '');
}
/* Reparte un texto en tarjetas que quepan en la pantalla. En el móvil cada h3 empieza tarjeta; en el ordenador, solo si no cabe. Una frase que acaba en dos puntos no se separa de lo que sigue. */
function trocear(html) {
  const caja = document.createElement('article'); caja.className = 'tarjeta carta medir'; caja.innerHTML = '<div class="texto"></div>'; const d = caja.firstChild; d.innerHTML = html;
  [...d.childNodes].forEach(n => { if (n.nodeType === 3) { if (n.textContent.trim()) { const x = document.createElement('div'); n.replaceWith(x); x.append(n); } else n.remove(); } });
  const orig = [...d.children].map(n => n.outerHTML); main.append(caja); E.mates(caja);
  const H = [...d.children], hecho = H.map(n => n.outerHTML), tit = H.map(n => n.tagName === 'H3'), pega = H.map(n => n.tagName === 'H3' || (n.tagName === 'P' && /:\s*$/.test(n.textContent)));
  const alto = (x, y) => { d.innerHTML = compon(hecho.slice(x, y)); return d.offsetHeight; }, tope = Math.max(240, Math.min(560, innerHeight - (innerWidth < 1000 ? 435 : 390))), R = []; let ini = 0;
  for (let i = 1; i < orig.length; i++) { if (i === ini) continue; const corta = tit[i] && innerWidth < 1000, pasa = !corta && alto(ini, Math.min(i + (pega[i] ? 2 : 1), orig.length)) > tope; if (!pega[i - 1] && (corta || pasa)) { R.push([ini, i]); ini = i; } else if (i > ini + 1 && pega[i - 1] && pasa) { R.push([ini, i - 1]); ini = i - 1; } }
  caja.remove(); R.push([ini, orig.length]); return R.map(([x, y]) => compon(orig.slice(x, y)));
}
/* Barra de recuadros para saber en qué parte se está e ir a cualquiera. l: [{ titulo, icono, si, hecho, href }]; sin href, lleva data-p con su posición */
const tramos = (l, nombre) => `<nav class="tramos" aria-label="${nombre}">${l.map((x, i) => { const d = `${x.icono ? ico(x.icono) : `<b>${i + 1}</b>`}<span>${esc(x.titulo)}</span>${x.hecho ? `<span class="ya" title="Visto">${ico('hecha')}</span>` : ''}`, at = `class="${x.icono ? 'corto' : ''}" ${x.si ? 'aria-current="step"' : ''}`; return x.href ? `<a href="${x.href}" ${at}>${d}</a>` : `<button data-p="${i}" ${at}>${d}</button>`; }).join('')}</nav>`;
const centra = () => { const b = main.querySelector('.tramos [aria-current]'); if (b) b.parentElement.scrollLeft = b.offsetLeft - (b.parentElement.clientWidth - b.offsetWidth) / 2; };
/* Lección: una idea por tarjeta, cada comprobación en la suya, el resumen y el test */
function leccion(a, lid, n) {
  const id = a.id, l = E.lecciones(id).find(x => x.id === lid); if (!l) return noEsta(a);
  const p = E.leer(id), r = p.lec[l.id] ??= {}, t = l.tema, P = partes(l), sigL = E.lecciones(id)[E.lecciones(id).indexOf(l) + 1], deTest = testDe(id, l), base = `#/${id}/leccion/${l.id}`, luego = sigL ? `#/${id}/leccion/${sigL.id}` : `#/${id}/aprender`;
  const barra = test => tramos([...P.map((x, i) => ({ titulo: x.s ? x.titulo : 'Resumen', icono: x.s ? '' : 'leccion', si: !test && i === k, hecho: !!(r.hecha || r.vistos?.includes(x.ruta)), href: test ? `${base}/${x.ruta}` : '' })), ...(deTest.length ? [{ titulo: 'Test', icono: 'test', si: test, href: base + '/test' }] : [])], 'Partes de la lección');
  if (n === 'test' && deTest.length) { cabecera(a, 'leccion', { lec: l, parte: 'test' }); main.innerHTML = `<div class="cab-lec"><p class="migas"><a href="#/${id}/tema/${t.id}">Tema ${esc(t.numero)}</a> › Lección ${l.n} de ${t.lecciones.length}</p>${barra(true)}</div><div class="zona"></div>`; centra(); return E.test(main.lastElementChild, id, { titulo: 'Test: ' + l.titulo, preguntas: porHacer(id, deTest).slice(0, MAX_TEST), volver: luego, textoVolver: sigL ? 'Siguiente lección' : 'Volver a las lecciones' }); }
  let k = P.findIndex(x => String(x.ruta) === n), c = 0, C; if (k < 0) k = r.hecha ? 0 : Math.min(r.paso || 0, P.length - 1);
  const prepara = () => { const s = P[k].s; if (!s) { C = [{ h: li(l.cierre) }]; return; }
    C = trocear(s.html + (s.confusion ? `<h3>Confusión frecuente</h3><p>${s.confusion}</p>` : '')).map(h => ({ h })); if (s.montar) C.splice(1, 0, { sim: true }); // el gráfico interactivo, pronto
     s.comprueba.forEach(q => C.push({ q })); };
  const pinta = () => { const { s, titulo } = P[k], preg = C.findIndex(x => x.q), x = C[c], ult = k === P.length - 1 && c === C.length - 1;
    const fin = deTest.length ? 'Hacer el test' : 'Terminar', texto = ult ? fin : 'Continuar';
    main.innerHTML = `<div class="cab-lec"><p class="migas"><a href="#/${id}/tema/${t.id}">Tema ${esc(t.numero)}</a> › Lección ${l.n} de ${t.lecciones.length}</p><div class="tit-lec"><h1>${esc(l.titulo)}</h1></div>${barra(false)}<div class="fila-paso"><p>${s ? `Paso ${k + 1} de ${l.pasos.length}` : 'Para terminar'}</p>${preg > 0 ? `<div class="modo" role="group" aria-label="Qué quieres hacer en este paso"><button data-ir="0" aria-pressed="${!x.q}">${ico('leccion')}Entender</button><button data-ir="${preg}" aria-pressed="${!!x.q}">${ico('comprobar')}Comprobar</button></div>` : ''}</div></div>
      <article class="tarjeta paso carta"><div class="fila-carta"><h2>${x.q ? 'Compruébalo' : esc(titulo)}</h2><p class="sobre">Tarjeta ${c + 1} de ${C.length}</p></div>${x.h ? `<div class="texto">${x.h}</div>` : x.sim ? '<div class="interactivo"></div>' : '<div class="preg"></div>'}${s?.fuente && x.h && !C[c + 1]?.h ? `<p class="fuente">Fuente: ${esc(s.fuente)}.</p>` : ''}
      <div class="acciones">${k || c ? '<button class="btn sec" data-a>Anterior</button>' : ''}<button class="btn ${x.q ? 'sec' : ''}" data-s>${x.q && !ult ? 'Saltar' : texto}</button></div></article>`;
    E.mates(main); E.alSalir?.(); E.alSalir = x.sim ? s.montar(main.querySelector('.interactivo'), E) || null : null;
    const b = main.querySelector('[data-s]');
    if (x.q) E.pregunta(main.querySelector('.preg'), x.q, { teoria: false, alResponder: bien => { E.responder(id, x.q, bien); b.classList.remove('sec'); b.textContent = texto; b.focus({ preventScroll: true }); main.querySelector('.resultado').scrollIntoView({ block: 'nearest' }); } });
    main.querySelectorAll('[data-p]').forEach(b => b.onclick = () => ir(+b.dataset.p, 0)); main.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => ir(k, +b.dataset.ir)); centra(); main.querySelector('[data-a]')?.addEventListener('click', () => c ? ir(k, c - 1) : ir(k - 1, -1));
    b.onclick = () => { if (c === C.length - 1 && !r.vistos?.includes(P[k].ruta)) { (r.vistos ??= []).push(P[k].ruta); E.guardar(id); } if (!ult) return c + 1 < C.length ? ir(k, c + 1) : ir(k + 1, 0); r.hecha = E.hoy(); delete r.paso; delete r.vistos; E.apuntarDia(id); E.guardar(id); location.hash = deTest.length ? base + '/test' : luego; }; };
  const ir = (nk, nc) => { if (nk !== k) { k = nk; if (!r.hecha) r.paso = k; E.guardar(id); prepara(); history.replaceState(null, '', `${base}/${P[k].ruta}`); cabecera(a, 'leccion', { lec: l, parte: P[k].ruta }); } c = nc < 0 ? C.length - 1 : nc; pinta(); scrollTo(0, 0); };
  cabecera(a, 'leccion', { lec: l, parte: P[k].ruta }); main.innerHTML = ''; prepara(); pinta();
}
/* Flechas del teclado para pasar tarjetas */
addEventListener('keydown', e => { if (e.ctrlKey || e.altKey || e.metaKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return; const b = main.querySelector(e.key === 'ArrowRight' ? '.carta [data-s]' : e.key === 'ArrowLeft' ? '.carta [data-a]' : 'nada'); if (b) { e.preventDefault(); b.click(); } });
const indice = (a, base) => `<div class="chips">${E.temas[a.id].map(t => `<a class="chip" href="#/${a.id}/${base}/${t.id}">${esc(t.numero)}. ${esc(t.corto || t.titulo)}</a>`).join('')}</div>`;
const irA = x => { if (x) document.getElementById(x)?.scrollIntoView(); };
const leer = (a, t) => t.lecciones.map(l => `<article class="tarjeta paso"><h2>${esc(l.titulo)}</h2>${l.pasos.map(s => `<h3>${esc(s.titulo)}</h3><div class="texto">${E.cuerpo(s)}</div>${s.montar ? `<p><a href="#/${a.id}/leccion/${l.id}/${s.n}">Abrir el simulador de este paso</a></p>` : ''}`).join('')}</article>`).join('');
function temario(a, x) {
  main.innerHTML = pestanas('temario')(a) + '<p>Todo el temario seguido, sin preguntas por medio.</p>' + indice(a, 'temario') + E.temas[a.id].map(t => `<section id="${t.id}"><h2 class="sep">Tema ${esc(t.numero)}. ${esc(t.titulo)}</h2>${leer(a, t)}</section>`).join(''); E.mates(main); irA(x);
}
const li = l => `<ul>${l.map(r => `<li>${r}</li>`).join('')}</ul>`, conf = t => [...t.confusiones, ...t.lecciones.flatMap(l => l.pasos).map(p => p.confusion).filter(Boolean)];
const hayResumen = t => t.resumen.length || conf(t).length || t.lecciones.some(l => l.cierre);
const resumen = (a, t) => `<article class="tarjeta texto" id="${t.id}"><h2>Tema ${esc(t.numero)}. ${esc(t.titulo)}</h2>${t.resumen.length ? li(t.resumen) : ''}${t.lecciones.filter(l => l.cierre).map(l => `<h3><a href="#/${a.id}/leccion/${l.id}">${esc(l.titulo)}</a></h3>${li(l.cierre)}`).join('')}${conf(t).length ? `<h3>No confundir</h3>${li(conf(t))}` : ''}</article>`;
function resumenes(a, x) {
  const c = E.temas[a.id].filter(hayResumen);
  main.innerHTML = pestanas('resumenes')(a) + '<div class="fila"><p>Ideas clave y lo que no hay que confundir.</p><button class="btn sec" onclick="print()">Imprimir o PDF</button></div>' + (c.map(t => resumen(a, t)).join('') || vacia('Aún no hay resúmenes.')); E.mates(main); irA(x);
}
const defs = t => `<section class="tarjeta"><h2>Tema ${esc(t.numero)}. ${esc(t.titulo)}</h2><dl class="defs">${t.definiciones.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></section>`;
function definiciones(a) {
  main.innerHTML = pestanas('definiciones')(a) + (E.temas[a.id].filter(t => t.definiciones.length).map(defs).join('') || vacia('Aún no hay definiciones.')); E.mates(main);
}
const filasProblema = (id, l) => { const p = E.leer(id).preg; return l.map(q => { const r = p[q.id]; return `<li class="${E.nivel(id, q) === 1 ? 'hecha' : ''}"><a href="#/${id}/problema/${q.id}"><span><b>${esc(q.titulo || 'Problema')}</b><span>${[q.nivel && ['', 'Básico', 'Medio', 'Difícil'][q.nivel], q.bloque && esc(q.bloque), q.apartados && E.plural(q.apartados.length, 'apartado', 'apartados')].filter(Boolean).join('. ')}</span></span><span class="chip ${r?.racha ? 'ok' : ''}">${!r ? 'Sin hacer' : r.racha ? 'Bien' : 'Repetir'}</span></a></li>`; }).join(''); };
function problemas(a) {
  const id = a.id, P = E.listas[id].filter(q => q.problema), B = E.bloques(P); let bl = '', solo = false;
  if (!P.length) { main.innerHTML = pestanas('problemas')(a) + vacia('Aún no hay problemas.'); return; }
  const pinta = () => { const v = P.filter(q => (!bl || q.bloque === bl) && (!solo || E.nivel(id, q) < 1));
    main.innerHTML = pestanas('problemas')(a) + `<div class="fila"><p>Hazlos con papel y calculadora. Al responder sale la solución completa.</p><a class="btn" href="#/${id}/practicar/problemas">Practicar los que faltan</a></div><div class="chips">${(B.length > 1 ? ['', ...B] : []).map(b => `<button class="chip sel" data-b="${esc(b)}" aria-pressed="${b === bl}">${esc(b || 'Todos')}</button>`).join('')}<button class="chip sel" data-solo aria-pressed="${solo}">Solo pendientes</button></div>` + (E.temas[id].map(t => [t, v.filter(q => q.tema === t)]).filter(x => x[1].length).map(([t, l]) => `<section class="tarjeta"><h2>Tema ${esc(t.numero)}. ${esc(t.titulo)}</h2><ul class="camino">${filasProblema(id, l)}</ul></section>`).join('') || vacia('No queda ninguno con ese filtro.'));
    main.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { bl = b.dataset.b; pinta(); }); main.querySelector('[data-solo]').onclick = () => { solo = !solo; pinta(); }; };
  pinta();
}

/* ---------- Un tema: todo lo suyo en un sitio (#/asignatura/tema/t1/leer) ---------- */
function tema(a, x, y = 'lecciones', z) {
  const id = a.id, t = E.temas[id].find(k => k.id === x); if (!t) return noEsta(a);
  const Q = E.delTema(id, t), T = Q.filter(q => !q.problema), P = Q.filter(q => q.problema), base = `#/${id}/tema/${t.id}`, nom = `Tema ${t.numero}. ${t.titulo}`, h = t.lecciones.filter(l => E.hecha(id, l)).length;
  cabecera(a, 'tema', { tema: t.id, parte: y }); if (y === 'test') return E.test(main, id, { titulo: `Test del tema ${t.numero}`, preguntas: z === 'todas' ? E.mezclar(T) : porHacer(id, T).slice(0, CORTO), volver: base, textoVolver: 'Volver al tema' });
  const V = { lecciones: ['Lecciones', 'leccion', () => `<section class="tarjeta">${camino(id, t)}</section>`], leer: ['Leer entero', 'temario', () => leer(a, t)] };
  if (hayResumen(t)) V.resumen = ['Resumen', 'resumen', () => resumen(a, t)]; if (t.definiciones.length) V.definiciones = ['Definiciones', 'definicion', () => defs(t)];
  if (P.length) V.problemas = ['Problemas', 'problema', () => `<section class="tarjeta"><ul class="camino">${filasProblema(id, P)}</ul></section>`];
  if (!V[y]) return noEsta(a);
  const botones = T.length ? `<a class="btn" href="${base}/test">${ico('test')}Test del tema${T.length > CORTO ? `: ${CORTO} preguntas` : ''}</a>${T.length > CORTO ? `<a class="btn sec" href="${base}/test/todas">Todas: ${T.length}</a>` : ''}` : '';
  main.innerHTML = `<p class="migas"><a href="#/${id}/aprender">Aprendizaje</a> › Tema ${esc(t.numero)}</p><section class="tarjeta cab-tema">${anillo(E.dominio(id, Q), '', 84)}<div><p class="sobre">Tema ${esc(t.numero)}</p><h1>${esc(t.titulo)}</h1><p>${h}/${t.lecciones.length} lecciones hechas, ${E.plural(T.length, 'pregunta', 'preguntas')}${P.length ? ` y ${E.plural(P.length, 'problema', 'problemas')}` : ''}.</p><div class="acciones izq">${botones}</div></div></section>${seguirTest(id)}
    <div class="pestanas partes" role="navigation" aria-label="Partes del tema">${Object.entries(V).map(([k, [n, i]]) => `<a href="${base}${k === 'lecciones' ? '' : '/' + k}" ${k === y ? 'aria-current="page"' : ''}>${ico(i)}${n}</a>`).join('')}</div>${V[y][2]()}${y === 'leer' && botones ? `<div class="acciones izq">${botones}</div>` : ''}`;
  E.mates(main); document.title = nom + ' · Estudio MII';
}
const CORTO = 15; // preguntas del test corto de un tema
/* Seguir el test que se quedó a medias */
function seguir(a) { const m = E.medias(a.id); if (!m) { location.replace(`#/${a.id}`); return; } E.test(main, a.id, { titulo: m.titulo, volver: m.volver, textoVolver: m.textoVolver, retomar: m }); }

/* ---------- Noticias: leer, redactar y revisar ---------- */
function noticias(a) {
  const id = a.id, p = E.leer(id).not;
  main.innerHTML = pestanas('noticias')(a) + (E.noticias[id].length ? `<p>Lee la noticia, redacta tus respuestas y compáralas con una orientativa. Lo que escribas se guarda en este navegador.</p><section class="tarjeta"><ul class="camino">${E.noticias[id].map(n => { const r = p[n.id], h = n.preguntas.filter(q => r?.borr?.[q.id]?.trim()).length; return `<li class="${r?.fin ? 'hecha' : ''}"><a href="#/${id}/noticia/${n.id}"><span><b>${esc(n.titulo)}</b><span>${esc(n.empresa)}. ${esc(n.bloque)}. ${esc(n.nivel)}</span></span><span class="chip ${r?.fin ? 'ok' : ''}">${r?.fin ? 'Revisada' : h ? `${h}/${n.preguntas.length} escritas` : 'Sin hacer'}</span></a></li>`; }).join('')}</ul></section>` : vacia('Aún no hay noticias.'));
}
const datosNoticia = n => `<table><thead><tr><th>Dato</th><th>Valor</th><th>Aclaración</th></tr></thead><tbody>${n.datos.map(([d, v, x]) => `<tr><td>${d}</td><td class="n">${v}</td><td>${x || ''}</td></tr>`).join('')}</tbody></table>`;
const palabras = t => (t.trim().match(/\S+/g) || []).length;
/* Noticia: leer, redactar y revisar, con una cosa por tarjeta */
function noticia(a, nid) {
  const id = a.id, n = E.noticias[id].find(x => x.id === nid); if (!n) return noEsta(a);
  const r = E.leer(id).not[n.id] ??= {}; r.borr ??= {}; r.lista ??= {}; const FASES = ['Lee y sitúa', 'Redacta', 'Revisa'];
  const lee = n.parrafos.map(x => `<p>${x}</p>`).join(''), datos = datosNoticia(n) + `<p>${n.cuidado}</p>`;
  const redacta = (q, i) => `<div class="redactar"><label for="b${i}">${q.texto}</label><textarea id="b${i}" rows="6" data-b="${q.id}">${esc(r.borr[q.id] || '')}</textarea><p class="ayuda" data-n="${q.id}">${E.plural(palabras(r.borr[q.id] || ''), 'palabra', 'palabras')}</p><details><summary>Pista</summary><p>${q.pista}</p></details><details><summary>Volver a ver la noticia y sus datos</summary>${lee}${datos}</details></div>`;
  const mia = q => `<h3>${q.texto}</h3><p><b>Tu respuesta:</b> ${r.borr[q.id]?.trim() ? esc(r.borr[q.id]).replace(/\n+/g, '<br>') : 'no has escrito nada todavía.'}</p>`;
  const revisa = q => { const m = r.lista[q.id] ??= []; return `${mia(q)}<p><b>Una respuesta orientativa:</b></p>${q.respuesta.map(x => `<p>${x}</p>`).join('')}<p><b>Marca lo que hayas incluido:</b></p><div class="lista-rev">${q.lista.map((x, j) => `<label><input type="checkbox" data-q="${q.id}" data-j="${j}" ${m[j] ? 'checked' : ''}><span>${x}</span></label>`).join('')}</div>`; };
  const calculos = `<h3>Cálculos</h3><table><thead><tr><th>Qué</th><th>Cuenta</th><th>Resultado</th><th>Cómo se lee</th></tr></thead><tbody>${n.calculos.map(c => `<tr><td>${c.que}</td><td>${c.cuenta}</td><td class="n">${c.resultado}</td><td>${c.nota || ''}</td></tr>`).join('')}</tbody></table>`;
  main.innerHTML = ''; const C = [...trocear(lee).map(h => [0, () => h]), [0, () => '<h3>Datos</h3>' + datos], ...n.preguntas.map((q, i) => [1, () => redacta(q, i)]), ...n.preguntas.map(q => [2, () => revisa(q)]), [2, () => calculos]]; let k = 0;
  const pinta = () => { const [f, h] = C[k], deF = C.filter(c => c[0] === f), ini = C.findIndex(c => c[0] === f), sig = C[k + 1];
    main.innerHTML = `<div class="cab-lec"><p class="migas"><a href="#/${id}/noticias">Noticias</a> › ${esc(n.empresa)}</p><div class="tit-lec"><h1>${esc(n.titulo)}</h1></div>${tramos(FASES.map((t, i) => ({ titulo: t, si: i === f })), 'Partes de la noticia')}${k ? '' : `<p>${esc(n.subtitulo)}</p>`}</div>
      <article class="tarjeta paso carta"><div class="fila-carta"><h2>${FASES[f]}</h2><p class="sobre">Tarjeta ${k - ini + 1} de ${deF.length}</p></div><div class="texto">${h()}</div>${f ? '' : `<p class="fuente">Texto resumido y adaptado de <a href="${n.enlace}" target="_blank" rel="noopener noreferrer">${esc(n.fuente)}</a>, ${esc(n.fecha)}.</p>`}
      <div class="acciones">${k ? '<button class="btn sec" data-a>Anterior</button>' : ''}<button class="btn" data-s>${!sig ? 'Terminar' : sig[0] === f ? 'Continuar' : ['', 'Redactar mis respuestas', 'Comparar y revisar'][sig[0]]}</button></div></article>`;
    E.mates(main); const ir = i => { k = i; pinta(); scrollTo(0, 0); };
    main.querySelectorAll('[data-p]').forEach(b => b.onclick = () => ir(C.findIndex(c => c[0] === +b.dataset.p))); main.querySelector('[data-a]')?.addEventListener('click', () => ir(k - 1));
    main.querySelectorAll('textarea').forEach(t => t.oninput = () => { r.borr[t.dataset.b] = t.value; E.guardar(id); main.querySelector(`[data-n="${t.dataset.b}"]`).textContent = E.plural(palabras(t.value), 'palabra', 'palabras'); });
    main.querySelectorAll('[data-j]').forEach(c => c.onchange = () => { r.lista[c.dataset.q][+c.dataset.j] = c.checked; E.guardar(id); });
    main.querySelector('[data-s]').onclick = () => { if (sig) return ir(k + 1); r.fin = E.hoy(); E.apuntarDia(id); E.guardar(id); location.hash = `#/${id}/noticias`; }; };
  pinta();
}

/* ---------- Guía rápida ---------- */
const ficha = (a, f) => `<details class="ficha" data-x="${esc(E.llano([f.titulo, f.texto, f.formula, f.ejemplo, f.cuidado].join(' ').replace(/\\[a-z]+/g, ' ')))}"><summary>${esc(f.titulo)}</summary><div class="texto"><p>${f.texto}</p>${f.formula || ''}<p><b>Ejemplo:</b> ${f.ejemplo}</p><p><b>Cuidado:</b> ${f.cuidado}</p></div>${f.leccion ? `<p><a href="#/${a.id}/leccion/${f.leccion}">Ver la lección</a></p>` : ''}</details>`;
function guia(a) {
  const g = E.guias[a.id]; if (!g) return noEsta(a); const G = [...new Set(g.fichas.map(f => f.grupo))];
  main.innerHTML = pestanas('guia')(a) + `<section class="tarjeta"><label class="busca">Busca en la guía<input type="search" id="fg" placeholder="Por ejemplo: amortización" autocomplete="off"></label></section>${G.map(x => `<section class="tarjeta grupo"><h2>${esc(x)}</h2>${g.fichas.filter(f => f.grupo === x).map(f => ficha(a, f)).join('')}</section>`).join('')}${(g.secciones || []).map(s => `<section class="tarjeta"><h2>${esc(s.titulo)}</h2><div class="texto">${s.html}</div></section>`).join('')}`;
  E.mates(main); document.getElementById('fg').oninput = e => { const w = E.llano(e.target.value).split(/\s+/).filter(Boolean); main.querySelectorAll('.ficha').forEach(d => { d.hidden = !w.every(x => d.dataset.x.includes(x)); }); main.querySelectorAll('.grupo').forEach(x => { x.hidden = !x.querySelector('.ficha:not([hidden])'); }); };
}
function tarjetas(a) {
  const id = a.id, cola = E.tarjetasHoy(id), todas = E.temas[id].flatMap(t => t.tarjetas), cerradas = todas.filter(c => !E.abierta(id, c)).length; let hechas = 0; const total = cola.length;
  const pinta = () => { const c = cola[0];
    main.innerHTML = pestanas('tarjetas')(a) + (c ? `<div class="barra-sesion"><span>Tarjetas de hoy</span><div class="prog"><i style="width:${100 * hechas / total}%"></i></div><span>${E.plural(cola.length, 'queda', 'quedan')}</span></div><section class="tarjeta naipe"><p class="sobre">Tema ${esc(c.tema.numero)}</p><div class="frase">${c.a}</div><div class="reverso" hidden>${c.b}</div><div class="acciones"><button class="btn" data-ver>Ver la respuesta</button></div></section>`
      : `<section class="tarjeta final"><h2>${hechas ? 'Tarjetas de hoy terminadas' : 'Nada pendiente por hoy'}</h2><p>Las que sabes vuelven cada vez más tarde (1, 3, 7, 16 y 35 días); las que fallas, enseguida.${cerradas ? ` Al completar lecciones se abrirán ${cerradas} más.` : ''}</p></section>`);
    E.mates(main); const v = main.querySelector('[data-ver]'); if (v) v.onclick = () => { main.querySelector('.reverso').hidden = false; const ac = main.querySelector('.naipe .acciones'); ac.innerHTML = '<button class="btn sec" data-n="0">No la sabía</button><button class="btn sec" data-n="1">Me ha costado</button><button class="btn" data-n="2">La sabía</button>';
      ac.querySelectorAll('button').forEach(b => b.onclick = () => { const n = +b.dataset.n; E.tarjeta(id, c, n); cola.shift(); if (n === 0) cola.push(c); else hechas++; pinta(); }); }; };
  pinta();
}
function diferenciar(a) {
  const id = a.id, p = E.leer(id).dif, T = E.temas[id].filter(t => t.diferenciar.length);
  main.innerHTML = pestanas('diferenciar')(a) + (T.length ? '<p>Ejercicios de un minuto para no mezclar conceptos parecidos.</p>' + T.map(t => `<section class="tarjeta"><h2>Tema ${esc(t.numero)}. ${esc(t.titulo)}</h2><ul class="camino">${t.diferenciar.map(d => `<li class="${p[d.id] === 1 ? 'hecha' : ''}"><a href="#/${id}/ejercicio/${d.id}"><span><b>${esc(d.titulo)}</b><span>${d.tipo === 'relacionar' ? 'Relacionar ' + d.pares.length + ' parejas' : 'Clasificar ' + d.items.length + ' frases'}</span></span><span class="chip ${p[d.id] === 1 ? 'ok' : ''}">${p[d.id] == null ? 'Sin hacer' : E.pct(p[d.id])}</span></a></li>`).join('')}</ul></section>`).join('') : vacia('Aún no hay ejercicios de este tipo.'));
}
function test(a) {
  const id = a.id, sel = new Set(E.temas[id].map(t => t.id)); let n = 10, solo = 'todas', bl = ''; const B = E.bloques(E.listas[id].filter(q => !q.problema));
  const lista = () => E.listas[id].filter(q => sel.has(q.tema.id) && !q.problema && (!bl || q.bloque === bl) && (solo === 'todas' || (solo === 'nuevas' ? !E.leer(id).preg[q.id] : solo === 'guardadas' ? E.leer(id).guard[q.id] : E.resiste(id, q))));
  const chip = (g, v, t, on) => `<button class="chip sel" data-${g}="${v}" aria-pressed="${on}">${esc(t)}</button>`;
  const pinta = () => { const d = lista().length; main.innerHTML = pestanas('test')(a) + `<section class="tarjeta"><h3>Temas</h3><div class="chips">${E.temas[id].map(t => chip('t', t.id, t.numero + '. ' + (t.corto || t.titulo), sel.has(t.id))).join('')}</div>${B.length > 1 ? `<h3>Bloque</h3><div class="chips">${['', ...B].map(b => chip('b', esc(b), b || 'Todos', b === bl)).join('')}</div>` : ''}<h3>Número de preguntas</h3><div class="chips">${[5, 10, 20, 30, 50, 999].map(x => chip('n', x, x === 999 ? 'Todas' : x, n === x)).join('')}</div><h3>Cuáles</h3><div class="chips">${[['todas', 'Todas'], ['nuevas', 'Sin hacer'], ['falladas', 'Las que fallo'], ['guardadas', 'Guardadas']].map(([v, t]) => chip('s', v, t, solo === v)).join('')}</div><div class="fila"><p>${E.plural(Math.min(n, d), 'pregunta', 'preguntas')} al azar de ${d}.</p><button class="btn grande" data-go ${d ? '' : 'disabled'}>Empezar</button></div></section>`;
    main.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { sel.has(b.dataset.t) ? sel.delete(b.dataset.t) : sel.add(b.dataset.t); pinta(); }); main.querySelectorAll('[data-n]').forEach(b => b.onclick = () => { n = +b.dataset.n; pinta(); }); main.querySelectorAll('[data-s]').forEach(b => b.onclick = () => { solo = b.dataset.s; pinta(); }); main.querySelectorAll('[data-b]').forEach(b => b.onclick = () => { bl = b.dataset.b; pinta(); });
    main.querySelector('[data-go]').onclick = () => E.test(main, id, { titulo: 'Test libre', preguntas: E.mezclar(lista()).slice(0, n), volver: `#/${id}/aprender`, textoVolver: 'Volver a las lecciones' }); };
  pinta();
}
/* Practicar: primero lo fallado, luego lo no visto y al final lo que va a medias */
function practicar(a, que) {
  const id = a.id; let l, t = 'Repaso de hoy';
  if (que === 'repaso') l = E.paraRepasar(id);
  else if (que === 'problemas') { l = E.listas[id].filter(q => q.problema && E.nivel(id, q) < 1); t = 'Problemas'; }
  else { const T = E.temas[id].find(x => x.id === que); if (!T) return noEsta(a); l = E.delTema(id, T).filter(q => E.nivel(id, q) < 1); t = 'Tema ' + T.numero + '. ' + T.titulo; }
  E.test(main, id, { titulo: t, preguntas: porHacer(id, l).slice(0, que === 'repaso' ? 20 : 15), volver: `#/${id}${que === 'problemas' ? '/problemas' : ''}` });
}

/* ---------- Exámenes ---------- */
const ajustes = a => ({ n: a.simulacro.preguntas, min: a.simulacro.minutos, mal: a.simulacro.puntos.mal === 'opciones' ? 'opciones' : Math.abs(a.simulacro.puntos.mal || 0), temas: E.temas[a.id].map(t => t.id), ...E.leer(a.id).sim });
function examenes(a) {
  const id = a.id, p = E.leer(id).exam, s = ajustes(a), chip = (g, v, t, on) => `<button class="chip sel" data-${g}="${v}" aria-pressed="${on}">${t}</button>`, hay = E.listas[id].filter(q => (a.simulacro.problemas || !q.problema) && s.temas.includes(q.tema.id)).length;
  main.innerHTML = `<h1>Exámenes</h1><a class="tarjeta continua" href="#/${id}/simulacro">${pieza('examen')}<span><span class="sobre">Simulacro</span><b>${E.plural(Math.min(s.n, hay), 'pregunta', 'preguntas')} al azar en ${s.min} minutos</b><span>Sin ayudas. ${s.mal === 'opciones' ? 'Un fallo resta 1/3 con cuatro opciones y 1/2 con tres.' : `Cada fallo resta ${E.num(s.mal)}.`} La corrección sale al entregar.</span></span>${ico('flecha')}</a>
    <section class="tarjeta"><details ${examenes.abierto ? 'open' : ''}><summary>Cambiar el simulacro</summary>${a.simulacro.supuesto ? `<p>${a.simulacro.supuesto}</p>` : ''}<h3>Preguntas</h3><div class="chips">${[5, 10, 20, 30, 40, 50].map(x => chip('n', x, x, x === s.n)).join('')}</div><h3>Minutos</h3><div class="chips">${[10, 15, 20, 30, 45, 60, 90, 120].map(x => chip('m', x, x, x === s.min)).join('')}</div><h3>Cada fallo resta</h3><div class="chips">${[0, 0.25, 1 / 3, 0.5, 1].map(x => chip('r', x, x === 1 / 3 ? '1/3' : E.num(x), Math.abs(x - s.mal) < 1e-9)).join('')}${chip('r', 'opciones', 'Según las opciones', s.mal === 'opciones')}</div>${E.temas[id].length > 1 ? `<h3>Temas</h3><div class="chips">${E.temas[id].map(t => chip('t', t.id, esc(t.numero + '. ' + (t.corto || t.titulo)), s.temas.includes(t.id))).join('')}</div>` : ''}</details></section>${a.evaluacion ? `<section class="tarjeta texto"><h2 class="con-ico">${ico('guia')}Cómo se evalúa</h2>${a.evaluacion}</section>` : ''}` +
    (E.examenes[id].length ? `<div class="rejilla">${E.examenes[id].map(x => { const m = p.filter(y => y.id === x.id).map(y => y.nota); return `<a class="tarjeta ir" href="#/${id}/examen/${x.id}"><h2>${esc(x.titulo)}</h2><p>${E.plural(x.preguntas.length, 'pregunta', 'preguntas')}, ${x.minutos} min</p><span class="chip ${x.oficial ? 'ok' : ''}">${x.oficial ? 'Solución oficial' : 'Solución propuesta'}</span><p>${m.length ? 'Mejor nota: ' + E.num(Math.max(...m), 1) : 'Sin intentos'}</p></a>`; }).join('')}</div>` : vacia('Aún no hay exámenes de otros años. Puedes ir haciendo simulacros.')) +
    (p.length ? `<section class="tarjeta"><h2 class="con-ico">${ico('progreso')}Tus intentos</h2><table class="tabla"><thead><tr><th>Fecha</th><th>Examen</th><th>Tiempo</th><th>Nota</th></tr></thead><tbody>${[...p].reverse().slice(0, 12).map(x => `<tr><td>${fechaLarga(x.fecha)}</td><td>${esc(x.titulo)}</td><td>${x.min} min</td><td><b>${E.num(x.nota, 1)}</b></td></tr>`).join('')}</tbody></table></section>` : '');
  const pon = c => { Object.assign(E.leer(id).sim, c); E.guardar(id); examenes.abierto = true; examenes(a); };
  main.querySelector('details').ontoggle = e => { examenes.abierto = e.target.open; };
  [['n', 'n'], ['m', 'min'], ['r', 'mal']].forEach(([d, c]) => main.querySelectorAll(`[data-${d}]`).forEach(b => b.onclick = () => pon({ [c]: b.dataset[d] === 'opciones' ? 'opciones' : +b.dataset[d] })));
  main.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { const t = b.dataset.t, l = s.temas.includes(t) ? s.temas.filter(x => x !== t) : [...s.temas, t]; if (l.length) pon({ temas: l }); });
}
function simulacro(a) {
  const s = ajustes(a), id = a.id, pool = E.listas[id].filter(q => a.simulacro.problemas || !q.problema);
  // se reparte entre los temas para que no caiga todo de uno
  const g = E.mezclar(E.temas[id].filter(t => s.temas.includes(t.id))).map(t => E.mezclar(pool.filter(q => q.tema === t))), l = []; while (l.length < s.n && g.some(x => x.length)) for (const x of g) if (x.length && l.length < s.n) l.push(x.pop());
  if (!l.length) { main.innerHTML = vacia('Aún no hay preguntas para hacer un simulacro.'); return; }
  E.examen(main, id, { id: 'simulacro', titulo: 'Simulacro', minutos: s.min, puntos: { ...a.simulacro.puntos, mal: s.mal === 'opciones' ? s.mal : 0 - s.mal }, preguntas: E.mezclar(l) });
}
function examen(a, x) { const e = E.examenes[a.id].find(y => y.id === x); if (!e) return noEsta(a);
  e.preguntas.forEach((q, i) => { q.id ??= e.id + '-' + (i + 1); if (typeof q.tema !== 'object') q.tema = E.temas[a.id].find(t => t.id === q.tema) || { numero: '—' }; });
  E.examen(main, a.id, { ...e, puntos: e.puntos || a.simulacro.puntos }); }

/* ---------- Progreso ---------- */
function progreso(a) {
  const id = a.id, p = E.leer(id), L = E.lecciones(id), con = Object.values(p.preg), n = con.reduce((s, r) => s + r.n, 0), ok = con.reduce((s, r) => s + r.ok, 0);
  const B = E.bloques(E.listas[id]), mal = E.listas[id].filter(q => p.preg[q.id] && p.preg[q.id].ok < p.preg[q.id].n).sort((x, y) => (p.preg[y.id].n - p.preg[y.id].ok) - (p.preg[x.id].n - p.preg[x.id].ok)).slice(0, 8);
  main.innerHTML = `<h1>Tu progreso</h1><section class="tarjeta cifras">${anillo(E.dominio(id, E.listas[id]))}<dl><div><dt>lecciones completadas</dt><dd>${L.filter(l => E.hecha(id, l)).length}/${L.length}</dd></div><div><dt>preguntas distintas vistas</dt><dd>${E.listas[id].filter(q => p.preg[q.id]).length}/${E.listas[id].length}</dd></div><div><dt>aciertos</dt><dd>${n ? E.pct(ok / n) : '—'}</dd></div><div><dt>días seguidos</dt><dd>${E.racha(id)}</dd></div></dl></section>
    <section class="tarjeta"><h2 class="con-ico">${ico('leccion')}Mapa de lecciones</h2><p class="ayuda">Cuanto más intenso, más dominada. Una pregunta cuenta entera cuando la aciertas dos veces seguidas.</p>${E.temas[id].map(t => `<h3>Tema ${esc(t.numero)}. ${esc(t.titulo)}</h3><div class="mapa">${t.lecciones.map(l => { const d = E.dominio(id, E.deLeccion(id, l)); return `<a class="m${Math.ceil(4 * d)}" href="#/${id}/leccion/${l.id}">${esc(l.titulo)}<b>${E.pct(d)}</b></a>`; }).join('')}</div>`).join('')}</section>
    ${B.length > 1 ? `<section class="tarjeta"><h2>Cómo vas por bloques</h2><div class="dom">${B.map(b => { const l = E.listas[id].filter(q => q.bloque === b), d = E.dominio(id, l); return `<div><span>${esc(b)}</span>${barra(d)}<b>${E.pct(d)}</b></div>`; }).join('')}</div></section>` : ''}
    ${mal.length ? `<section class="tarjeta texto"><h2>Lo que más se te resiste</h2><ul>${mal.map(q => `<li>${q.texto} <b>${E.plural(p.preg[q.id].n - p.preg[q.id].ok, 'fallo', 'fallos')}</b></li>`).join('')}</ul></section>` : ''}
    <section class="tarjeta"><h2 class="con-ico">${ico('copia')}Copia de seguridad</h2><p>El progreso se guarda solo en este navegador. Descarga una copia para pasarlo a otro dispositivo o por si borras los datos.</p><div class="acciones izq"><button class="btn" data-exp>Descargar copia</button><label class="btn sec">Cargar copia<input type="file" accept=".json,application/json" hidden></label><button class="enlace peligro" data-bor>Borrar el progreso de esta asignatura</button></div><p class="falta" aria-live="polite"></p></section>`;
  E.mates(main); const av = main.querySelector('.falta');
  main.querySelector('[data-exp]').onclick = () => { const u = URL.createObjectURL(new Blob([E.exportar()], { type: 'application/json' })), e = document.createElement('a'); e.href = u; e.download = `progreso-estudio-${E.hoy()}.json`; e.click(); URL.revokeObjectURL(u); };
  main.querySelector('input[type=file]').onchange = async e => { try { E.importar(await e.target.files[0].text()); progreso(a); main.querySelector('.falta').textContent = 'Copia cargada.'; } catch (x) { av.textContent = 'No se ha podido cargar: ' + x.message; } };
  let seg = false; main.querySelector('[data-bor]').onclick = e => { if (seg) { E.borrar(id); progreso(a); } else { seg = true; e.target.textContent = 'Pulsa otra vez para borrarlo. No se puede deshacer'; } };
}

/* ---------- Buscar ---------- */
function buscar(a) {
  const id = a.id, D = []; E.temas[id].forEach(t => { t.lecciones.forEach(l => l.pasos.forEach(s => D.push(['Lección', l.titulo + ': ' + s.titulo, E.cuerpo(s), `leccion/${l.id}/${s.n}`]))); t.definiciones.forEach(([k, v]) => D.push(['Definición', k, v, 'definiciones'])); t.resumen.concat(t.confusiones).forEach(r => D.push(['Resumen', 'Tema ' + t.numero, r, `resumenes/${t.id}`])); t.tarjetas.forEach(c => D.push(['Tarjeta', c.a, c.b, 'tarjetas'])); });
  E.guias[id]?.fichas.forEach(f => D.push(['Guía', f.titulo, `<p>${f.texto}</p>${f.formula || ''}<p>${f.ejemplo}</p><p>${f.cuidado}</p>`, 'guia'])); E.noticias[id].forEach(n => D.push(['Noticia', n.titulo, n.parrafos.map(x => `<p>${x}</p>`).join(''), 'noticia/' + n.id]));
  D.forEach(d => { d.t = E.llano(d[1]); d.x = E.llano(d[2]); });
  main.innerHTML = `<h1>Buscar</h1><section class="tarjeta"><label class="busca">Busca en todo el temario<input type="search" id="q" placeholder="Por ejemplo: devengo" autocomplete="off"></label></section><div id="res"></div>`;
  const q = document.getElementById('q'), res = document.getElementById('res');
  q.oninput = () => { const w = E.llano(q.value).split(/\s+/).filter(x => x.length > 1); if (!w.length) { res.innerHTML = ''; return; }
    const R = D.map(d => [d, w.reduce((s, p) => s + (d.t.includes(p) ? 3 : d.x.includes(p) ? 1 : -99), 0)]).filter(r => r[1] > 0).sort((x, y) => y[1] - x[1]).slice(0, 12);
    res.innerHTML = R.length ? R.map(([d]) => `<article class="tarjeta"><p class="sobre">${d[0]}</p><h3><a href="#/${id}/${d[3]}">${d[1]}</a></h3>${d[0] === 'Lección' ? `<details><summary>Leer aquí</summary><div class="texto">${d[2]}</div></details>` : `<div class="texto">${d[2]}</div>`}</article>`).join('') : vacia('No aparece. Prueba con otra palabra.'); E.mates(res); };
  q.focus();
}

/* Página de control: pinta todo el contenido y cuenta fórmulas rotas (#/asignatura/revision) */
function revision(a) {
  const id = a.id, trozo = q => `<div class="texto"><p><b>${esc(q.id)}</b></p>${q.texto}<ul>${(q.opciones || []).map((o, i) => `<li>${o} ${q.porque?.[i] || ''}</li>`).join('')}</ul>${q.explica}${q.matiz ? `<p>${q.matiz}</p>` : ''}${q.pista ? `<p>${q.pista}</p>` : ''}</div>`, ps = l => l.map(r => `<p>${r}</p>`).join('');
  main.innerHTML = `<h1>Revisión</h1><section class="tarjeta" id="inf"></section>` + E.temas[id].map(t => `<section class="tarjeta"><h2>${esc(t.titulo)}</h2>${t.lecciones.map(l => l.pasos.map(s => `<h3>${esc(s.titulo)}</h3><div class="texto">${E.cuerpo(s)}</div>${s.montar ? `<div class="interactivo" data-m="${l.id}/${s.n}"></div>` : ''}`).join('') + ps([l.objetivo || '', ...(l.cierre || [])])).join('')}${ps(t.resumen.concat(t.confusiones))}${t.definiciones.map(d => `<p>${d[0]}: ${d[1]}</p>`).join('')}${t.tarjetas.map(c => `<p>${c.a}: ${c.b}</p>`).join('')}${t.diferenciar.map(d => (d.items || d.pares).map(i => `<p>${i.join(' ')}</p>`).join('') + (d.tabla || '')).join('')}</section>`).join('') +
    E.noticias[id].map(n => `<section class="tarjeta"><h2>${esc(n.titulo)}</h2><div class="texto">${ps(n.parrafos)}${datosNoticia(n)}${ps([n.cuidado])}${n.preguntas.map(q => ps([q.texto, q.pista, ...q.respuesta, ...q.lista])).join('')}${n.calculos.map(c => ps([c.que, c.cuenta, c.resultado, c.nota])).join('')}</div></section>`).join('') + (E.guias[id] ? `<section class="tarjeta"><h2>Guía</h2>${E.guias[id].fichas.map(f => ficha(a, f)).join('')}${(E.guias[id].secciones || []).map(s => `<div class="texto">${s.html}</div>`).join('')}</section>` : '') +
    `<section class="tarjeta">${E.listas[id].concat(E.examenes[id].flatMap(x => x.preguntas)).map(trozo).join('<hr>')}</section>`;
  E.mates(main); main.querySelectorAll('details').forEach(d => d.open = true); main.querySelectorAll('[data-m]').forEach(el => { const [l, n] = el.dataset.m.split('/'); E.lecciones(id).find(x => x.id === l).pasos[n - 1].montar(el, E); });
  const err = [...main.querySelectorAll('.katex-error')], ancho = [...main.querySelectorAll('.texto > *, .interactivo > *')].filter(e => e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).overflowX === 'visible' && getComputedStyle(e).display !== 'inline'), suelto = /\\\(|\\\[|\bundefined\b|\bNaN\b/.exec(main.innerText);
  E.informe = { formulas: main.querySelectorAll('.katex').length, rotas: err.map(e => e.title || e.textContent), anchas: ancho.length, suelto: suelto && suelto[0], preguntas: E.listas[id].length }; E.anchas = ancho;
  document.getElementById('inf').innerHTML = `<p>${E.informe.formulas} fórmulas, ${err.length} rotas, ${ancho.length} elementos que se salen y ${E.plural(E.informe.preguntas, 'pregunta', 'preguntas')}.${suelto ? ' Hay LaTeX o datos sin interpretar: ' + esc(suelto[0]) : ''}</p>${err.map(e => `<p class="falta">${esc(e.title || e.textContent)}</p>`).join('')}`;
}
const noEsta = a => { main.innerHTML = `<div class="tarjeta vacia"><h2>Esta página no existe</h2><a class="btn" href="#/${a ? a.id : ''}">Ir al inicio</a></div>`; };

/* ---------- Rutas ---------- */
const V = { '': inicio, aprender: lecciones, leccion, tema, seguir, temario, resumenes, definiciones, problemas, tarjetas, diferenciar, noticias, noticia, guia, test, practicar, examenes, simulacro, examen, progreso, buscar, revision,
  problema: (a, x) => { const q = E.listas[a.id].find(y => y.id === x); q ? E.test(main, a.id, { titulo: 'Problema', preguntas: [q], volver: `#/${a.id}/problemas`, textoVolver: 'Volver a los problemas' }) : noEsta(a); },
  ejercicio: (a, x) => { const d = E.temas[a.id].flatMap(t => t.diferenciar).find(y => y.id === x); d ? E.clasificar(main, a.id, d, `#/${a.id}/diferenciar`) : noEsta(a); } };
let turno = 0;
async function ruta() {
  E.alSalir?.(); E.alSalir = null; const yo = ++turno, [id, s = '', x, y, z] = location.hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  if (!id) { elegir(); return scrollTo(0, 0); }
  const a = E.asig(id); if (!a) { cabecera(null); return noEsta(); }
  cabecera(a, s); try { await E.cargar(id); } catch (e) { main.innerHTML = vacia(esc(e.message)); return; }
  if (yo !== turno) return; cabecera(a, s); scrollTo(0, 0); (V[s] || noEsta)(a, x, y, z);
}
addEventListener('hashchange', ruta); ruta();
})();
