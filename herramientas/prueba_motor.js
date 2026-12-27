/* Prueba el motor en el navegador como lo haría una persona. Úsala después de tocar js/ o css/.
   En la consola de la web:  await fetch('herramientas/prueba_motor.js').then(r => r.text()).then(t => (0, eval)(t)); await PRUEBA()
   Guarda el progreso real antes de empezar y lo repone al final. */
window.PRUEBA = async (id = E.asignaturas[0].id) => {
  const R = [], ok = (n, c, x = '') => R.push((c ? 'OK    ' : 'FALLO ') + n + (x !== '' ? ' · ' + x : ''));
  const esp = (ms = 60) => new Promise(r => setTimeout(r, ms)), $ = s => document.querySelector('#main ' + s), $$ = s => [...document.querySelectorAll('#main ' + s)];
  const visto = () => document.getElementById('main').innerText, limpio = t => t.length > 40 && !/undefined|NaN|\[object/.test(t);
  const cabe = () => document.documentElement.scrollWidth <= document.documentElement.clientWidth; // innerWidth no vale: en el movil crece con lo que se sale
  const ir = async s => { location.hash = `#/${id}/${s}`; await esp(150); }, copia = E.exportar(), inicio = location.hash; let fallosJS = 0; const cuenta = () => fallosJS++; addEventListener('error', cuenta);
  await E.cargar(id); E.borrar(id);
  const B = q => [].concat(q.correcta), C = q => q.apartados || [q];
  let raizP = null; // dentro de una lección puede haber varias preguntas a la vez
  const P$ = s => raizP ? raizP.querySelector(s) : $(s), P$$ = s => raizP ? [...raizP.querySelectorAll(s)] : $$(s);
  const pintado = x => { const d = document.createElement('div'); d.innerHTML = x; E.mates(d); return d.textContent.trim(); }, textos = new Map(E.listas[id].map(q => [q, pintado(q.texto)]));
  const actual = () => { const t = P$('.enunciado')?.textContent.trim(), op = P$$('.op').map(b => b.lastElementChild.textContent.trim()).sort().join('|'), I = E.listas[id].filter(q => textos.get(q) === t); return I.length < 2 ? I[0] : I.find(q => (q.opciones || []).map(pintado).sort().join('|') === op); };
  const responde = async (q, bien, examen) => { if (q.tipo === 'num') { P$$('.num input').forEach((c, i) => { c.value = bien ? String(C(q)[i].valor).replace('.', ',') : String(C(q)[i].valor * 3 + 7); c.dispatchEvent(new Event('input')); }); if (!examen) P$('.num').requestSubmit(); }
    else { (bien ? B(q) : [q.opciones.findIndex((_, i) => !B(q).includes(i))]).forEach(i => P$(`.op[data-i="${i}"]`).click()); if (q.tipo === 'varias' && !examen) P$('[data-c]').click(); } await esp(15); };
  try {
    const L = E.lecciones(id)[0]; await ir('leccion/' + L.id);
    for (let n = 0; n < 20 && $('[data-s]'); n++) { for (const el of $$('.preg')) { raizP = el; const q = actual(); await responde(q, true); ok('comprobación de la lección ' + q.id, !!P$('.resultado.bien')); } raizP = null; $('[data-s]').click(); await esp(); }
    if ($('.enunciado')) { const q = actual(); await responde(q, false); ok('un fallo se marca y se explica', !!$('.resultado.mal') && !!$('.explica'), q.id); let v = 0, rep = false; while ($('[data-sig]') && v++ < 60) { $('[data-sig]').click(); await esp(); const x = actual(); if (!x) break; if (x === q) rep = true; await responde(x, true); } ok('la fallada se repite al final', rep); ok('pantalla final', !!$('.final'), $('.final h2')?.textContent); ok('fallar y acertar el mismo día la deja para mañana', E.leer(id).preg[q.id].prox === E.hoy(1)); ok('cuenta como que se resiste', E.resiste(id, q)); }
    ok('lección hecha', E.hecha(id, L));
    // Todas las lecciones: cada paso se pinta, sus simuladores responden y están todas sus comprobaciones
    { let pasos = 0, sims = 0, preg = 0; const mal = []; for (const l of E.lecciones(id)) for (const s of l.pasos) { await ir(`leccion/${l.id}/${s.n}`); const d = l.id + '/' + s.n; pasos++; if (!limpio(visto()) || $('.tarjeta.paso h2')?.textContent !== s.titulo) mal.push(d); if (!cabe()) mal.push(d + ' se sale');
      if (s.montar) { sims++; const c = $('.interactivo'), antes = c.innerHTML, b = c.querySelector('button[aria-pressed=false]'); b?.click(); const r = c.querySelector('input[type=range]'); if (r) { r.value = r.max; r.dispatchEvent(new Event('input')); } if (c.innerHTML === antes || !limpio(c.innerText)) mal.push(d + ' simulador'); }
      if ($$('.preg').length !== s.comprueba.length) mal.push(d + ' comprobaciones'); preg += s.comprueba.length; }
      ok(`${pasos} pasos, ${sims} simuladores y ${preg} comprobaciones`, !mal.length, mal.join(', ')); }
    for (const q of E.listas[id].filter(q => q.problema)) { await ir('problema/' + q.id); await responde(q, true); ok('problema ' + q.id, !!$('.resultado.bien')); }
    const m = E.listas[id].find(q => q.apartados?.length > 1); if (m) { await ir('buscar'); await ir('problema/' + m.id); const c = $$('.num input'); c.forEach((x, i) => x.value = i ? '1' : String(m.apartados[0].valor)); $('.num').requestSubmit(); ok('acierto parcial', /parte bien/.test($('.veredicto').textContent) && $$('.caja.bien').length === 1); }
    E.lecciones(id).forEach(l => { E.leer(id).lec[l.id] = { hecha: E.hoy() }; }); // así se abren todas las tarjetas
    if (E.tarjetasHoy(id).length) { await ir('tarjetas'); $('[data-ver]').click(); $('[data-n="0"]').click(); await esp(); ok('la tarjeta no sabida vuelve', !!$('.naipe')); for (let g = 0; g < 80 && $('[data-ver]'); g++) { $('[data-ver]').click(); $('[data-n="2"]').click(); await esp(5); } ok('las tarjetas terminan', /terminadas/.test($('.final h2')?.textContent || '')); }
    { // Todas las preguntas: la buena se da por buena, una mala por mala, y la solución se puede leer
      let n = 0; const mal = [], caja = document.createElement('div'); caja.className = 'preg'; await ir('test'); document.getElementById('main').replaceChildren(caja); raizP = caja;
      for (const q of E.listas[id]) { for (const bien of [true, false]) { E.pregunta(caja, q, {}); await responde(q, bien); if (!P$('.resultado.' + (bien ? 'bien' : 'mal')) || !limpio(caja.innerText) || caja.querySelector('.katex-error') || !P$('.explica')) mal.push(q.id); if (!cabe()) mal.push(q.id + ' se sale'); }
        if (q.opciones && (q.ultima || q.fijo)) { const o = P$$('.op').map(b => +b.dataset.i); if (q.fijo ? o.some((x, i) => x !== i) : o.at(-1) !== o.length - 1) mal.push(q.id + ' orden'); } n++; }
      raizP = null; ok(`${n} preguntas respondidas bien y mal`, !mal.length, mal.slice(0, 8).join(', ')); }
    await ir('examenes'); await ir('test'); $('[data-go]').click(); await esp(); { const x = actual(); $('.guardar').click(); ok('guardar una pregunta', !!E.leer(id).guard[x.id] && $('.guardar').textContent === 'Guardada'); await ir('aprender'); await ir('test'); $('[data-s="guardadas"]').click(); ok('test con las guardadas', /^1 pregunta /.test($('.fila p').textContent), $('.fila p').textContent); }
    for (const n of E.noticias[id]) { await ir('noticia/' + n.id); const a = limpio(visto()); $('[data-s]').click(); await esp(20); const t = $$('textarea'); t[0].value = 'Mi respuesta de prueba'; t[0].dispatchEvent(new Event('input')); $('[data-s]').click(); await esp(20); const c = $('[data-j]'); c.checked = true; c.dispatchEvent(new Event('change')); const v = visto(); await ir('noticias'); await ir('noticia/' + n.id); $('[data-p="2"]').click(); await esp(20); const queda = /Mi respuesta de prueba/.test(visto()) && $('[data-j]').checked; $('[data-s]').click(); await esp(120); ok('noticia ' + n.id, a && limpio(v) && t.length === n.preguntas.length && queda && !!E.leer(id).not[n.id].fin); }
    if (E.guias[id]) { await ir('guia'); const n = $$('.ficha').length, f = document.getElementById('fg'); f.value = E.llano(E.guias[id].fichas.at(-1).titulo); f.dispatchEvent(new Event('input')); const k = $$('.ficha:not([hidden])').length; f.value = 'zzzz'; f.dispatchEvent(new Event('input')); ok('guía con buscador', k >= 1 && k < n && !$$('.ficha:not([hidden])').length, `${k} de ${n}`); }
    for (const d of E.temas[id].flatMap(t => t.diferenciar)) { await ir('ejercicio/' + d.id); for (let k = 0; k < 60 && $('.frase'); k++) { $('.op').click(); $('.acciones .btn').click(); await esp(5); } ok('ejercicio ' + d.id, !!$('.final')); }
    await ir('simulacro'); const n = $$('.indice-ex button').length; ok('el simulacro no enseña la solución', !!$('.reloj').textContent && !$('.resultado').textContent, $('.reloj').textContent);
    for (let k = 0; k < n - 1; k++) { await responde(actual(), true, true); $('[data-s]').click(); await esp(10); }
    if (n > 1) { $('[data-a]').click(); await esp(10); ok('recuerda lo contestado', !!$('.op[aria-checked=true]') || !!$('.num input')?.value); }
    $('[data-f]').click(); ok('avisa de lo que queda en blanco', /en blanco/.test($('.falta').textContent), $('.falta').textContent); $('[data-f]').click(); await esp(); ok('nota y corrección', /^Nota/.test($('.final h2').textContent) && $$('.corr').length === n, $('.final h2').textContent);
    const c = E.exportar(), a = JSON.stringify(E.leer(id)); E.borrar(id); E.importar(c); ok('copia de seguridad', JSON.stringify(E.leer(id)) === a); let mal = ''; try { E.importar('{"a":1}'); } catch (e) { mal = e.message; } ok('rechaza una copia ajena', !!mal);
    await ir('buscar'); const q = document.getElementById('q'); q.value = E.llano(L.titulo).split(' ').pop(); q.dispatchEvent(new Event('input')); ok('buscador', $$('article').length > 0, q.value);
    for (const s of ['', 'aprender', 'temario', 'resumenes', 'definiciones', 'problemas', 'tarjetas', 'diferenciar', 'test', 'examenes', 'progreso', 'practicar/repaso', 'practicar/' + E.temas[id][0].id, ...(E.guias[id] ? ['guia'] : []), ...(E.noticias[id].length ? ['noticias', 'noticia/' + E.noticias[id][0].id] : [])]) { await ir(s); ok('vista ' + (s || 'inicio'), limpio(visto()) && cabe(), document.documentElement.scrollWidth + '/' + document.documentElement.clientWidth); }
    await ir('no-existe'); ok('dirección mala', /no existe/.test(document.getElementById('main').innerText));
    await ir('revision'); const f = E.informe; ok('fórmulas', !f.rotas.length && !f.suelto && !f.anchas, JSON.stringify(f));
  } catch (e) { ok('la prueba se ha parado: ' + e.message, false, (e.stack || '').split('\n')[1]); }
  E.importar(copia); removeEventListener('error', cuenta); ok('sin errores de JavaScript', !fallosJS); location.hash = inicio;
  const mal = R.filter(x => x.startsWith('FALLO')); return `${R.length - mal.length} bien, ${mal.length} mal\n` + (mal.length ? mal : R).join('\n');
};
