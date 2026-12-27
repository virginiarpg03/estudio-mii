/* NÚCLEO: carga de datos, progreso guardado y utilidades.
   Los datos de cada asignatura están en datos/<asignatura>/ y se registran con TEMA(), EXAMEN(), NOTICIA() y GUIA().
   Lo que no se puede publicar va en datos/<asignatura>/privado/ con PRIVADO(): Git lo ignora y solo se carga en este ordenador. */
(() => {
'use strict';
const E = window.E = { asignaturas: [], temas: {}, examenes: {}, noticias: {}, guias: {}, portadas: {}, privado: [], pasos: {}, listas: {}, cargadas: {} };

window.ASIGNATURA = a => { if (!a.enObras || E.local) E.asignaturas.push(a); }; // «enObras»: solo se ve en el ordenador hasta que se quite
window.TEMA = t => (E.temas[t.asignatura] ??= []).push(t);
window.EXAMEN = x => (E.examenes[x.asignatura] ??= []).push(x);
window.NOTICIA = x => (E.noticias[x.asignatura] ??= []).push(x);
window.GUIA = g => { E.guias[g.asignatura] = g; };
window.PORTADA = p => { E.portadas[p.id] = p; }; // dibujo del inicio
window.PRIVADO = x => E.privado.push(x);
/* La parte privada solo se busca al abrir la web en el ordenador. Con ?publica en la dirección se ve como la verán los demás. */
E.local = (location.protocol === 'file:' || ['localhost', '127.0.0.1'].includes(location.hostname)) && !/[?&]publica\b/.test(location.search);

/* ---------- Utilidades ---------- */
E.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
E.hoy = (mas = 0) => { const d = new Date(); d.setDate(d.getDate() + mas); return d.toLocaleDateString('sv'); };
E.dias = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);
E.mezclar = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
E.pct = x => Math.round(100 * x) + ' %';
E.num = (x, d = 2) => Number(x).toLocaleString('es-ES', { maximumFractionDigits: d, useGrouping: 'always' });
E.plural = (n, uno, varios) => n + ' ' + (n === 1 ? uno : varios);
E.llano = s => String(s).replace(/<[^>]*>/g, ' ').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
E.mates = el => { if (window.renderMathInElement) renderMathInElement(el, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false, errorColor: '#b3261e' }); };

/* ---------- Carga de una asignatura ---------- */
const script = src => new Promise((ok, mal) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => mal(new Error('No se puede cargar ' + src)); document.head.append(s); });
E.asig = id => E.asignaturas.find(a => a.id === id);
const LISTAS = ['lecciones', 'resumen', 'confusiones', 'definiciones', 'tarjetas', 'problemas', 'diferenciar', 'preguntas'];
E.cargar = id => E.cargadas[id] ??= (async () => {
  for (const f of E.asig(id).archivos) await script(`datos/${id}/${f}`);
  if (E.local) for (const f of E.asig(id).privados || []) await script(`datos/${id}/${f}`).catch(() => {}); // si no están, la web funciona igual
  const P = [], T = E.temas[id] ??= [];
  T.forEach(t => LISTAS.forEach(k => t[k] ??= []));
  for (const x of E.privado.filter(x => x.asignatura === id)) { const t = T.find(t => t.id === x.tema); if (t) LISTAS.forEach(k => t[k].push(...(x[k] || []))); }
  for (const t of T) {
    t.lecciones.forEach((l, i) => { l.tema = t; l.n = i + 1; l.pasos.forEach((p, j) => {
      Object.assign(p, { lec: l, n: j + 1, fuente: p.fuente ?? l.fuente, comprueba: [].concat(p.comprueba || []) }); if (p.id) E.pasos[p.id] = p;
      p.comprueba.forEach(q => P.push(Object.assign(q, { tema: t, leccion: l.id, teoria: p, bloque: q.bloque ?? p.bloque ?? l.bloque, fuente: q.fuente ?? p.fuente }))); }); });
  }
  for (const t of T) {
    t.preguntas.concat(t.problemas).forEach(q => { q.teoria = E.pasos[q.paso]; });
    t.preguntas.forEach(q => P.push(Object.assign(q, { tema: t })));
    t.problemas.forEach(q => P.push(Object.assign(q, { tema: t, problema: true })));
    t.tarjetas.forEach(c => c.tema = t);
    t.diferenciar.forEach(d => d.tema = t);
  }
  E.listas[id] = P; E.examenes[id] ??= []; E.noticias[id] ??= [];
})();

/* ---------- Progreso (se guarda en este navegador) ---------- */
const CLAVE = 'estudio-mii:v1:', CAJAS = [0, 1, 3, 7, 16, 35];
E.CAJAS = CAJAS;
const vacio = () => ({ lec: {}, preg: {}, tarj: {}, dif: {}, exam: [], dia: {}, fecha: '', guard: {}, not: {}, sim: {}, medias: null });
const memoria = {};
E.leer = id => { if (!memoria[id]) { try { memoria[id] = Object.assign(vacio(), JSON.parse(localStorage.getItem(CLAVE + id) || '{}')); } catch { memoria[id] = vacio(); } } return memoria[id]; };
E.guardar = id => { try { localStorage.setItem(CLAVE + id, JSON.stringify(memoria[id])); } catch { E.avisoGuardado = true; } };
E.apuntarDia = id => { const p = E.leer(id); p.dia[E.hoy()] = (p.dia[E.hoy()] || 0) + 1; };

/* Repaso espaciado: acertar sube de caja (1, 3, 7, 16 y 35 días); fallar vuelve al principio */
const mover = (r, bien) => { r.caja = bien ? Math.min((r.caja || 0) + 1, 5) : 0; r.prox = E.hoy(CAJAS[r.caja]); };
E.responder = (id, q, bien) => {
  const p = E.leer(id), r = p.preg[q.id] ??= { n: 0, ok: 0, racha: 0, caja: 0 };
  r.n++; if (bien) { r.ok++; r.racha++; } else r.racha = 0;
  // dos aciertos el mismo día no cuentan como repaso espaciado
  if (!bien || r.ult !== E.hoy() || r.caja === 0) mover(r, bien);
  r.ult = E.hoy(); E.apuntarDia(id); E.guardar(id);
};
E.tarjeta = (id, c, nota) => { const p = E.leer(id), r = p.tarj[c.id] ??= { caja: 0 }; if (nota === 1) r.prox = E.hoy(1); else mover(r, nota === 2); E.apuntarDia(id); E.guardar(id); };

/* Preguntas marcadas para volver a ellas */
E.marcar = (id, q) => { const g = E.leer(id).guard; if (g[q.id]) delete g[q.id]; else g[q.id] = E.hoy(); E.guardar(id); return !!g[q.id]; };

/* Test a medias: se guarda el último que se dejó sin terminar. cola es [[id de pregunta, vez], …] y k, la siguiente por contestar */
E.medias = id => { const m = E.leer(id).medias; if (!m) return null; const Q = new Map(E.listas[id].map(q => [q.id, q])); return m.cola.every(c => Q.has(c[0])) ? { ...m, cola: m.cola.map(([q, vez]) => ({ q: Q.get(q), vez })), falladas: m.falladas.map(q => Q.get(q)) } : null; };
E.descartar = id => { E.leer(id).medias = null; E.guardar(id); };

/* Dominio: una pregunta cuenta entera con dos aciertos seguidos y a medias con uno */
E.nivel = (id, q) => Math.min(1, (E.leer(id).preg[q.id]?.racha || 0) / 2);
E.dominio = (id, lista) => lista.length ? lista.reduce((s, q) => s + E.nivel(id, q), 0) / lista.length : 0;
/* Se te resiste: la has fallado alguna vez y aún no llevas dos aciertos seguidos */
E.resiste = (id, q) => { const r = E.leer(id).preg[q.id]; return !!r && r.ok < r.n && r.racha < 2; };
E.delTema = (id, t) => E.listas[id].filter(q => q.tema === t);
E.deLeccion = (id, l) => E.listas[id].filter(q => q.leccion === l.id);
E.bloques = lista => [...new Set(lista.map(q => q.bloque).filter(Boolean))].sort((a, b) => a.localeCompare(b, 'es'));
E.lecciones = id => E.temas[id].flatMap(t => t.lecciones);
E.hecha = (id, l) => !!E.leer(id).lec[l.id]?.hecha;
E.siguiente = id => E.lecciones(id).find(l => !E.hecha(id, l));
E.paraRepasar = id => { const p = E.leer(id).preg; return E.listas[id].filter(q => p[q.id] && p[q.id].prox <= E.hoy()); };
E.abierta = (id, c) => !c.leccion || !!E.leer(id).lec[c.leccion]?.hecha;
E.tarjetasHoy = id => { const p = E.leer(id).tarj, l = E.temas[id].flatMap(t => t.tarjetas).filter(c => E.abierta(id, c));
  return [...l.filter(c => p[c.id] && p[c.id].prox <= E.hoy()), ...l.filter(c => !p[c.id]).slice(0, 15)]; };
E.racha = id => { const d = E.leer(id).dia; let n = 0, i = d[E.hoy()] ? 0 : -1; while (d[E.hoy(i)]) { n++; i--; } return n; };

/* ---------- Copia de seguridad ---------- */
E.exportar = () => { const o = { app: 'estudio-mii', version: 1, fecha: E.hoy(), datos: {} }; E.asignaturas.forEach(a => o.datos[a.id] = E.leer(a.id)); return JSON.stringify(o); };
E.importar = texto => { const o = JSON.parse(texto); if (o.app !== 'estudio-mii' || !o.datos) throw new Error('Ese archivo no es una copia de esta web.');
  for (const id in o.datos) if (E.asig(id)) { memoria[id] = Object.assign(vacio(), o.datos[id]); E.guardar(id); } };
E.borrar = id => { memoria[id] = vacio(); E.guardar(id); };
})();
