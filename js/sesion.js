/* SESIÓN: hace preguntas, corrige y explica. La usan las lecciones, los test, los problemas y los exámenes.
   Tipos de pregunta: 'una' (una correcta), 'varias' (varias correctas) y 'num' (respuesta numérica). */
(() => {
'use strict';
const E = window.E, esc = E.esc;

/* "1.250,5", "1250.5" y "1.250" se entienden; en caso de duda se prueban las dos lecturas */
E.numeros = t => { t = t.trim().replace(/\s|€|%/g, '').replace('−', '-'); const l = [];
  if (t.includes(',')) l.push(t.replace(/\./g, '').replace(',', '.')); else { l.push(t); if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) l.push(t.replace(/\./g, '')); }
  return l.filter(x => x !== '' && !isNaN(x)).map(Number); };
E.aciertaNum = (q, t) => { const m = q.tolAbs ?? Math.abs(q.valor) * (q.tol ?? 0.01); return E.numeros(t).some(x => Math.abs(x - q.valor) <= m + 1e-9); };
const igual = (a, b) => a.length === b.length && a.every(x => b.includes(x));
const buenas = q => [].concat(q.correcta);

const campos = q => q.apartados || [q]; // un problema numérico puede tener varios apartados
const hay = r => r != null && r.some(x => x !== '' && x != null);

E.corregir = (q, r) => !hay(r) ? null : q.tipo === 'num' ? campos(q).every((c, i) => E.aciertaNum(c, r[i] || '')) : igual(r, buenas(q));

/* Solución: por qué es la buena, por qué no lo son las demás y la teoría en la que se apoya */
E.solucion = (q, resp, { teoria = true } = {}) => {
  let h = '';
  if (q.tipo === 'num') h += campos(q).map(c => `<p><b>${c.texto && q.apartados ? c.texto : 'Resultado'}:</b> ${E.num(c.valor, 4)}${c.unidad ? ' ' + esc(c.unidad) : ''}</p>`).join('');
  h += `<div class="explica">${q.explica}</div>`;
  const malas = (q.porque || []).map((t, i) => [t, i]).filter(([t, i]) => t && !buenas(q).includes(i));
  if (malas.length) { malas.sort((a, b) => (resp || []).includes(b[1]) - (resp || []).includes(a[1]));
    h += `<details ${resp && resp.some?.(i => !buenas(q).includes(i)) ? 'open' : ''}><summary>Por qué no son las otras</summary><ul>${malas.map(([t, i]) => `<li><b>${q.opciones[i]}:</b> ${t}</li>`).join('')}</ul></details>`; }
  if (q.matiz) h += `<p><b>Matiz:</b> ${q.matiz}</p>`;
  if (teoria && q.teoria) h += `<details class="teoria"><summary>Repasar la teoría: ${esc(q.teoria.titulo)}</summary><div class="texto">${E.cuerpo(q.teoria)}</div><p><a href="#/${q.teoria.lec.tema.asignatura}/leccion/${q.teoria.lec.id}/${q.teoria.n}">Abrir la lección</a></p></details>`;
  if (q.fuente || q.propuesta) h += `<p class="fuente">${q.fuente ? 'Fuente: ' + esc(q.fuente) + '. ' : ''}${q.propuesta ? 'Solución propuesta: no hay corrección oficial.' : ''}</p>`;
  return h;
};

/* Texto de un paso, con su confusión frecuente al final */
E.cuerpo = p => p.html + (p.confusion ? `<p><b>Confusión frecuente:</b> ${p.confusion}</p>` : '');

/* Pinta una pregunta en «el». alResponder(bien, respuesta) se llama una vez. */
E.pregunta = (el, q, { examen = false, previa = null, teoria = true, alResponder, alCambiar } = {}) => {
  const nums = (q.opciones || []).map((_, i) => i), orden = q.orden && examen ? q.orden : q.fijo ? nums : q.ultima ? [...E.mezclar(nums.slice(0, -1)), nums.length - 1] : E.mezclar(nums); // «ultima» deja al final «Ninguna de las anteriores»
  if (examen) q.orden = orden;
  let elegidas = previa ? [...previa] : [], lista = false;
  const letras = 'ABCDEFGHIJKLMNO', id = q.tema.asignatura, marca = () => id && E.leer(id).guard[q.id];
  el.innerHTML = `<div class="etiquetas"><span class="chip">Tema ${esc(q.tema.numero)}</span>${q.nivel ? `<span class="chip suave">${['', 'Básica', 'Media', 'Difícil'][q.nivel]}</span>` : ''}${q.bloque ? `<span class="chip suave">${esc(q.bloque)}</span>` : ''}${id ? `<button class="enlace guardar" aria-pressed="${!!marca()}">${marca() ? 'Guardada' : 'Guardar'}</button>` : ''}</div>
    ${q.problema && q.titulo ? `<h2>${esc(q.titulo)}</h2>` : ''}<div class="enunciado ${q.problema ? 'largo' : ''}">${q.texto}</div>${q.pista && !examen ? `<details class="pista"><summary>Pista</summary><p>${q.pista}</p></details>` : ''}${q.tipo === 'varias' ? '<p class="ayuda">Puede haber más de una correcta.</p>' : ''}
    ${q.tipo === 'num'
      ? `<form class="num">${campos(q).map((c, i) => `<label>${q.apartados ? c.texto : 'Tu resultado'} <span class="caja"><input inputmode="decimal" autocomplete="off" value="${esc(elegidas[i] || '')}"><span>${esc(c.unidad || '')}</span></span></label>`).join('')}${examen ? '' : '<button class="btn">Comprobar</button>'}</form>`
      : `<div class="opciones" role="${q.tipo === 'varias' ? 'group' : 'radiogroup'}">${orden.map((i, k) => `<button class="op" data-i="${i}" role="${q.tipo === 'varias' ? 'checkbox' : 'radio'}" aria-checked="${elegidas.includes(i)}"><span class="letra">${letras[k]}</span><span>${q.opciones[i]}</span></button>`).join('')}</div>`}
    ${examen ? '' : `<div class="pie-preg">${q.tipo === 'varias' ? '<button class="btn" data-c>Comprobar</button>' : ''}<button class="enlace" data-ns>No lo sé: ver la solución</button></div>`}
    <div class="resultado" aria-live="polite"></div>`;
  E.mates(el);
  const g = el.querySelector('.guardar'); if (g) g.onclick = () => { const si = E.marcar(id, q); g.textContent = si ? 'Guardada' : 'Guardar'; g.setAttribute('aria-pressed', si); };
  const ops = [...el.querySelectorAll('.op')], cajas = [...el.querySelectorAll('.num input')], valores = () => cajas.map(c => c.value.trim());
  const cerrar = resp => {
    if (lista) return; lista = true;
    const bien = !!E.corregir(q, resp);
    ops.forEach(b => { const i = +b.dataset.i; b.disabled = true; if (buenas(q).includes(i)) b.classList.add('bien'); else if (elegidas.includes(i)) b.classList.add('mal'); });
    cajas.forEach((c, i) => { c.disabled = true; c.closest('.caja').classList.add(E.aciertaNum(campos(q)[i], c.value) ? 'bien' : 'mal'); }); el.querySelector('.num .btn')?.remove();
    el.querySelector('.pie-preg')?.remove();
    const r = el.querySelector('.resultado');
    r.className = 'resultado ' + (bien ? 'bien' : 'mal');
    r.innerHTML = `<p class="veredicto">${bien ? 'Correcto' : !hay(resp) ? 'Vamos a verla' : q.apartados && campos(q).some((c, i) => E.aciertaNum(c, resp[i])) ? 'Tienes parte bien' : 'No es correcto'}</p>${E.solucion(q, Array.isArray(resp) ? resp : null, { teoria })}`;
    el.querySelector('.pista')?.remove(); E.mates(r); alResponder?.(bien, resp);
  };
  ops.forEach(b => b.onclick = () => {
    const i = +b.dataset.i;
    if (q.tipo === 'varias') elegidas = elegidas.includes(i) ? elegidas.filter(x => x !== i) : [...elegidas, i];
    else elegidas = examen && elegidas[0] === i ? [] : [i];
    ops.forEach(o => o.setAttribute('aria-checked', elegidas.includes(+o.dataset.i)));
    if (examen) alCambiar?.(elegidas); else if (q.tipo !== 'varias') cerrar(elegidas);
  });
  el.querySelector('[data-c]')?.addEventListener('click', () => elegidas.length && cerrar(elegidas));
  el.querySelector('[data-ns]')?.addEventListener('click', () => { elegidas = []; cerrar(null); });
  const f = el.querySelector('form.num');
  if (f) { f.onsubmit = e => { e.preventDefault(); if (examen) return; const falta = cajas.find(c => !E.numeros(c.value).length); if (falta) falta.focus(); else cerrar(valores()); }; if (examen) cajas.forEach(c => c.oninput = () => alCambiar?.(valores())); }
};

/* Test de aprendizaje: corrige al momento y al final repite las falladas. Tras cada respuesta guarda por dónde vas; «retomar» es lo que devuelve E.medias() */
E.test = (el, id, { titulo, preguntas, volver, textoVolver = 'Volver', alAcabar, retomar }) => {
  if (!retomar && !preguntas.length) { el.innerHTML = `<div class="tarjeta vacia"><h2>${esc(titulo)}</h2><p>No hay preguntas con esa selección.</p><a class="btn" href="${volver}">${esc(textoVolver)}</a></div>`; return; }
  const cola = retomar ? retomar.cola : preguntas.map(q => ({ q, vez: 1 })), falladas = retomar ? retomar.falladas : [], total = retomar ? retomar.total : preguntas.length; let k = retomar?.k || 0, ok = retomar?.ok || 0;
  const apuntar = () => { if (total < 2) return; E.leer(id).medias = k + 1 < cola.length ? { titulo, volver, textoVolver, total, ok, k: k + 1, cola: cola.map(c => [c.q.id, c.vez]), falladas: falladas.map(q => q.id) } : null; E.guardar(id); };
  const paso = () => {
    if (k >= cola.length) return final();
    const { q, vez } = cola[k];
    el.innerHTML = `<div class="barra-sesion"><a class="enlace" href="${volver}">Salir</a><div class="prog"><i style="width:${100 * k / cola.length}%"></i></div><span>${k + 1}/${cola.length}</span></div>
      <section class="tarjeta"><p class="sobre">${esc(titulo)}${vez > 1 ? '. Otra vez, para fijarla' : ''}</p><div class="preg"></div><div class="acciones"></div></section>`;
    E.pregunta(el.querySelector('.preg'), q, { alResponder: bien => {
      E.responder(id, q, bien);
      if (vez === 1) { if (bien) ok++; else { falladas.push(q); cola.push({ q, vez: 2 }); } }
      apuntar();
      const a = el.querySelector('.acciones'); a.innerHTML = `<button class="btn" data-sig>${k + 1 < cola.length ? 'Siguiente' : 'Ver resultado'}</button>`;
      const b = a.firstChild; b.onclick = () => { k++; paso(); scrollTo(0, 0); }; b.focus({ preventScroll: true });
    } });
  };
  const final = () => { alAcabar?.(ok / total);
    el.innerHTML = `<section class="tarjeta final"><p class="sobre">${esc(titulo)}</p><h2>${ok} de ${total} a la primera</h2>
      ${falladas.length ? `<p>Estas volverán a salir en tu repaso:</p><ul class="lista-fallos">${falladas.map(q => `<li>${q.texto}</li>`).join('')}</ul>` : '<p>Todas bien. Volverán a salir dentro de unos días para que no se olviden.</p>'}
      <div class="acciones"><a class="btn" href="${volver}">${esc(textoVolver)}</a></div></section>`; E.mates(el); };
  paso();
};

/* Examen: sin ayuda, con tiempo y con la puntuación de la asignatura */
E.examen = (el, id, x) => {
  const resp = x.preguntas.map(() => null), ini = Date.now(), fin = ini + x.minutos * 6e4; let k = 0, reloj, hecho = false;
  x.preguntas.forEach(q => delete q.orden);
  const R = Object.assign({ bien: 1, mal: 0, blanco: 0 }, x.puntos);
  // mal: 'opciones' es la penalización de examen 1/(n − 1); los problemas no restan
  const suma = (q, e) => e === 'mal' && R.mal === 'opciones' ? (q.problema || !q.opciones ? 0 : -R.bien / (q.opciones.length - 1)) : R[e];
  const contestada = i => hay(resp[i]);
  const tiempo = () => { const s = Math.max(0, Math.round((fin - Date.now()) / 1000)), t = el.querySelector('.reloj'); if (t) t.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; if (!s) acabar(); };
  const pinta = () => {
    el.innerHTML = `<div class="barra-sesion"><span class="reloj" aria-label="Tiempo restante"></span><div class="prog"><i style="width:${100 * resp.filter((_, i) => contestada(i)).length / resp.length}%"></i></div><span>${k + 1}/${resp.length}</span></div>
      <section class="tarjeta"><p class="sobre">${esc(x.titulo)}</p><div class="preg"></div><div class="acciones">${k ? '<button class="btn sec" data-a>Anterior</button>' : ''}${k + 1 < resp.length ? '<button class="btn" data-s>Siguiente</button>' : ''}<button class="btn sec" data-f>Entregar</button></div><p class="falta" aria-live="polite"></p></section>
      <div class="indice-ex">${resp.map((_, i) => `<button data-k="${i}" class="${contestada(i) ? 'con' : ''} ${i === k ? 'act' : ''}">${i + 1}</button>`).join('')}</div>`;
    E.pregunta(el.querySelector('.preg'), x.preguntas[k], { examen: true, previa: resp[k], alCambiar: r => { resp[k] = r; el.querySelectorAll('.indice-ex button')[k].classList.toggle('con', contestada(k)); } });
    const ir = n => { k = n; pinta(); scrollTo(0, 0); };
    el.querySelector('[data-a]')?.addEventListener('click', () => ir(k - 1)); el.querySelector('[data-s]')?.addEventListener('click', () => ir(k + 1));
    el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => ir(+b.dataset.k));
    let aviso = false; el.querySelector('[data-f]').onclick = () => { const v = resp.filter((_, i) => !contestada(i)).length; if (v && !aviso) { aviso = true; el.querySelector('.falta').textContent = `Te ${v === 1 ? 'queda' : 'quedan'} ${E.plural(v, 'pregunta', 'preguntas')} en blanco. Pulsa «Entregar» otra vez para terminar.`; } else acabar(); };
    tiempo();
  };
  const acabar = () => { if (hecho) return; hecho = true; clearInterval(reloj);
    let pts = 0; const c = { bien: 0, mal: 0, blanco: 0 };
    const filas = x.preguntas.map((q, i) => { const r = E.corregir(q, contestada(i) ? resp[i] : null), e = r == null ? 'blanco' : r ? 'bien' : 'mal'; c[e]++; pts += suma(q, e); if (e !== 'blanco') E.responder(id, q, r); return [q, e, resp[i]]; });
    const nota = Math.max(0, 10 * pts / (R.bien * resp.length)), p = E.leer(id);
    p.exam.push({ id: x.id, titulo: x.titulo, nota: +nota.toFixed(2), fecha: E.hoy(), min: Math.max(1, Math.round((Date.now() - ini) / 6e4)) }); E.guardar(id);
    el.innerHTML = `<section class="tarjeta final"><p class="sobre">${esc(x.titulo)}</p><h2>Nota: ${E.num(nota, 1)} sobre 10</h2><p>${E.plural(c.bien, 'acierto', 'aciertos')}, ${E.plural(c.mal, 'fallo', 'fallos')} y ${c.blanco} en blanco. Cada acierto suma ${E.num(R.bien)}, ${R.mal === 'opciones' ? 'cada fallo resta 1/(n − 1) con n opciones, salvo en los problemas,' : 'cada fallo ' + E.num(R.mal)} y en blanco ${E.num(R.blanco)}.</p><div class="acciones"><a class="btn" href="#/${id}/examenes">Volver a exámenes</a></div></section>
      <h2 class="sep">Corrección</h2>${filas.map(([q, e, r], i) => `<section class="tarjeta corr ${e}"><p class="sobre">Pregunta ${i + 1}. ${{ bien: 'Bien', mal: 'Mal', blanco: 'En blanco' }[e]}</p><div class="enunciado ${q.problema ? 'largo' : ''}">${q.texto}</div>
        ${q.tipo === 'num' ? (hay(r) ? `<p>Tu respuesta: ${campos(q).map((c, j) => esc(r[j] || 'en blanco') + (r[j] && c.unidad ? ' ' + esc(c.unidad) : '')).join('; ')}</p>` : '') : `<ul class="ops-corr">${q.opciones.map((o, j) => `<li class="${buenas(q).includes(j) ? 'bien' : (r || []).includes(j) ? 'mal' : ''}">${o}${(r || []).includes(j) ? ' <b>(la tuya)</b>' : ''}</li>`).join('')}</ul>`}${E.solucion(q, Array.isArray(r) ? r : null)}</section>`).join('')}`;
    E.mates(el); scrollTo(0, 0); };
  reloj = setInterval(tiempo, 1000); E.alSalir = () => { hecho = true; clearInterval(reloj); }; pinta();
};

/* Clasificar: a qué categoría pertenece cada frase. Relacionar: qué va con qué. */
E.clasificar = (el, id, d, volver) => {
  const items = E.mezclar(d.tipo === 'relacionar'
    ? d.pares.map(([a, b]) => { const ops = E.mezclar([b, ...E.mezclar(d.pares.map(p => p[1]).filter(x => x !== b)).slice(0, 3)]); return { t: a, ops, ok: ops.indexOf(b), ex: '' }; })
    : d.items.map(([t, c, ex]) => ({ t, ops: d.categorias, ok: c, ex: ex || '' })));
  let k = 0, ok = 0;
  const paso = () => {
    if (k >= items.length) { const p = E.leer(id); p.dif[d.id] = Math.max(p.dif[d.id] || 0, ok / items.length); E.guardar(id);
      el.innerHTML = `<section class="tarjeta final"><p class="sobre">${esc(d.titulo)}</p><h2>${ok} de ${items.length}</h2>${d.tabla ? `<p>Para que no se mezclen más:</p>${d.tabla}` : ''}<div class="acciones"><button class="btn sec" data-r>Repetir</button><a class="btn" href="${volver}">Volver</a></div></section>`;
      E.mates(el); el.querySelector('[data-r]').onclick = () => E.clasificar(el, id, d, volver); return; }
    const it = items[k];
    el.innerHTML = `<div class="barra-sesion"><a class="enlace" href="${volver}">Salir</a><div class="prog"><i style="width:${100 * k / items.length}%"></i></div><span>${k + 1}/${items.length}</span></div>
      <section class="tarjeta centro"><p class="sobre">${esc(d.pregunta || (d.tipo === 'relacionar' ? '¿Con qué va?' : '¿A qué corresponde?'))}</p><div class="frase">${it.t}</div><div class="cats ${it.ops.length > 3 || d.tipo === 'relacionar' ? 'una-col' : ''}">${it.ops.map((c, i) => `<button class="op" data-i="${i}"><span>${c}</span></button>`).join('')}</div><div class="resultado" aria-live="polite"></div><div class="acciones"></div></section>`;
    E.mates(el);
    el.querySelectorAll('.op').forEach(b => b.onclick = () => { const bien = +b.dataset.i === it.ok; if (bien) ok++; E.apuntarDia(id); E.guardar(id);
      el.querySelectorAll('.op').forEach(o => { o.disabled = true; if (+o.dataset.i === it.ok) o.classList.add('bien'); }); if (!bien) b.classList.add('mal');
      const r = el.querySelector('.resultado'); r.className = 'resultado ' + (bien ? 'bien' : 'mal'); r.innerHTML = `<p class="veredicto">${bien ? 'Correcto' : 'No: es «' + it.ops[it.ok] + '»'}</p>${it.ex ? `<p>${it.ex}</p>` : ''}`; E.mates(r);
      const a = el.querySelector('.acciones'); a.innerHTML = '<button class="btn">Siguiente</button>'; a.firstChild.onclick = () => { k++; paso(); }; a.firstChild.focus({ preventScroll: true }); });
  };
  paso();
};

/* Teclado: 1-8 o A-H eligen opción; Intro pulsa el botón que tenga el foco */
addEventListener('keydown', e => { if (e.ctrlKey || e.metaKey || e.altKey || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
  const n = /^[1-8]$/.test(e.key) ? +e.key - 1 : /^[a-h]$/i.test(e.key) ? e.key.toLowerCase().charCodeAt(0) - 97 : -1; if (n < 0) return;
  const b = document.querySelectorAll('main .op:not(:disabled)')[n]; if (b) { e.preventDefault(); b.click(); } });
})();
