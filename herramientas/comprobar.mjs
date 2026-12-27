// Revisa el contenido antes de darlo por bueno.   Uso:  node herramientas/comprobar.mjs [asignatura] [--publico]
// Con --publico revisa solo lo que se subiría, como si la parte privada no existiera.
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const raiz = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), solo = process.argv.slice(2).find(x => !x.startsWith('--')), publico = process.argv.includes('--publico'), err = [], avi = [], asig = [], temas = [], exam = [], noti = [], guias = [], priv = [], sinPorque = {};
let privado = false; // true mientras se revisa la parte que no se publica
const portadas = [];
const ctx = vm.createContext({ ASIGNATURA: a => asig.push(a), TEMA: t => temas.push(t), EXAMEN: x => exam.push(x), NOTICIA: x => noti.push(x), GUIA: x => guias.push(x), PORTADA: x => portadas.push(x), PRIVADO: x => priv.push(x), console });
vm.runInContext(fs.readFileSync(path.join(raiz, 'js/graficos.js'), 'utf8'), ctx);
const correr = f => { try { vm.runInContext(fs.readFileSync(path.join(raiz, f), 'utf8'), ctx, { filename: f }); } catch (e) { err.push(`${f}: no se puede leer. ${e.message} ${(e.stack || '').split('\n')[0]}`); } };
correr('datos/asignaturas.js');
for (const a of asig) { for (const k of ['id', 'nombre', 'corto', 'siglas', 'color', 'descripcion', 'archivos', 'simulacro']) if (!a[k]) err.push(`asignatura ${a.id}: falta ${k}`); if (!solo || a.id === solo) { (a.archivos || []).forEach(f => correr(`datos/${a.id}/${f}`)); (a.privados || []).forEach(f => { if (!f.startsWith('privado/')) err.push(`asignatura ${a.id}: ${f} tiene que estar en privado/`); if (publico) return; if (fs.existsSync(path.join(raiz, 'datos', a.id, f))) correr(`datos/${a.id}/${f}`); else avi.push(`asignatura ${a.id}: no está ${f}; la web funciona, pero sin esas preguntas`); }); } }
const ids = new Set(), unico = (x, d) => { if (!x) err.push(`${d}: sin id`); else if (ids.has(x)) err.push(`id repetido: ${x}`); ids.add(x); };
const llano = s => String(s).replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
const vacias = new Set(['br', 'img', 'hr', 'input', 'rect', 'path', 'line', 'circle', 'ellipse', 'polyline', 'polygon', 'use', 'stop']);
function html(s, d) {
  if (typeof s !== 'string') return err.push(`${d}: falta texto`);
  if (/[\b\f\v\t\r]/.test(s.replace(/\r\n/g, '\n').replace(/\n\t*/g, '\n'))) err.push(`${d}: caracter raro. ¿Hay LaTeX sin String.raw?`);
  for (const [a, b] of [['\\(', '\\)'], ['\\[', '\\]']]) if (s.split(a).length !== s.split(b).length) err.push(`${d}: ${a} y ${b} no cuadran`);
  if (/\$[^$\s][^$]*\$/.test(s)) avi.push(`${d}: parece LaTeX con $...$; usa \\( \\)`);
  for (const m of s.matchAll(/\\\((.*?)\\\)|\\\[(.*?)\\\]/gs)) { const x = m[1] ?? m[2]; let n = 0; for (const c of x.replace(/\\[{}]/g, '')) { if (c === '{') n++; if (c === '}') n--; } if (n) err.push(`${d}: llaves sin cerrar en ${x.slice(0, 40)}`); if (/<[a-z]/i.test(x)) err.push(`${d}: usa \\lt en vez de < dentro de una formula`); }
  const pila = []; for (const m of s.replace(/\\\((.*?)\\\)|\\\[(.*?)\\\]/gs, '').matchAll(/<(\/?)([a-z][a-z0-9]*)\b[^>]*?(\/?)>/gi)) { const t = m[2].toLowerCase(); if (m[3] || (vacias.has(t) && !m[1])) continue; if (!m[1]) pila.push(t); else if (pila.pop() !== t) { err.push(`${d}: etiqueta </${t}> mal cerrada`); break; } } if (pila.length) err.push(`${d}: sin cerrar <${pila.join('>, <')}>`);
  for (const m of s.matchAll(/<img\b[^>]*>/g)) { const src = /src="([^"]+)"/.exec(m[0])?.[1]; if (!/alt="[^"]+"/.test(m[0])) err.push(`${d}: imagen sin alt`); if (src && !/^https?:/.test(src) && !fs.existsSync(path.join(raiz, src))) err.push(`${d}: no existe ${src}`); }
  if (/<svg\b(?![^>]*aria-label)/.test(s)) avi.push(`${d}: figura sin aria-label`);
  if (/<(script|iframe)|\son\w+=/i.test(s)) err.push(`${d}: no se permite codigo dentro del contenido`);
  if (/[\w.]+@(alumnos\.)?upm\.es|\b\d{8}[A-Z]\b/i.test(s) || (!privado && /wuolah/i.test(s))) err.push(`${d}: dato personal o de Wuolah`);
  if (/PENDIENTE/.test(s)) avi.push(`${d}: tiene algo PENDIENTE`);
}
const largas = {};
function numero(q, d) { if (typeof q.valor !== 'number') err.push(`${d}: falta valor`); if (!q.calc) avi.push(`${d}: sin calc, no se puede recalcular`); else { const v = q.calc(); if (Math.abs(v - q.valor) > Math.abs(q.valor) * 0.002 + 1e-9) err.push(`${d}: valor ${q.valor} pero el calculo da ${v}`); } if (q.valor === 0 && q.tolAbs == null) err.push(`${d}: con valor 0 hace falta tolAbs`); }
function pregunta(q, d, lecs, asignatura) {
  unico(q.id, d); d = q.id || d; html(q.texto, d); html(q.explica, d + ' (explica)'); for (const k of ['pista', 'matiz']) if (q[k] != null) html(q[k], `${d} (${k})`);
  if (q.paso && !pasos.has(q.paso)) err.push(`${d}: el paso ${q.paso} no existe`); if (q.paso && q.leccion && pasos.has(q.paso) && pasos.get(q.paso) !== q.leccion) err.push(`${d}: el paso ${q.paso} no es de la leccion ${q.leccion}`);
  if (!privado && PRIVADA.test(q.fuente || '')) err.push(`${d}: su fuente no se puede publicar (${q.fuente}); va en privado/`);
  if (llano(q.explica || '').length < 25) avi.push(`${d}: explicacion muy corta`);
  if (q.leccion && lecs && !lecs.has(q.leccion)) err.push(`${d}: la leccion ${q.leccion} no existe`);
  if (!q.fuente && !q.calc && !q.apartados) avi.push(`${d}: sin fuente`);
  if (q.tipo === 'num' && q.apartados) { if (!q.apartados.length) err.push(`${d}: sin apartados`); return q.apartados.forEach((c, i) => { const e = `${d} apartado ${i + 1}`; html(c.texto, e); numero(c, e); }); }
  if (q.tipo === 'num') return numero(q, d);
  if (!['una', 'varias'].includes(q.tipo)) return err.push(`${d}: tipo ${q.tipo} desconocido`);
  const o = q.opciones || [], c = [].concat(q.correcta); if (o.length < 2) err.push(`${d}: faltan opciones`); if (new Set(o.map(llano)).size !== o.length) err.push(`${d}: opciones repetidas`); o.forEach(x => html(x, d + ' (opcion)'));
  if (!c.length || c.some(i => !Number.isInteger(i) || i < 0 || i >= o.length)) err.push(`${d}: respuesta correcta fuera de rango`); if (q.tipo === 'una' && c.length !== 1) err.push(`${d}: tipo una con varias correctas`);
  if (q.porque && q.porque.length !== o.length) err.push(`${d}: porque tiene ${q.porque.length} textos y hay ${o.length} opciones`); else if (!q.porque) sinPorque[asignatura] = (sinPorque[asignatura] || 0) + 1; else o.forEach((_, i) => { if (!c.includes(i) && !q.porque[i]) avi.push(`${d}: no explica por que falla la opcion ${i + 1}`); });
  if (q.ultima && !/anterior|ning[uú]n|otra cifra|tod[ao]s?|tres/i.test(llano(o.at(-1)))) avi.push(`${d}: «ultima» sobra; la ultima opcion no remite a las demas`);
  if (!q.fijo && (/\bopci[oó]n(es)? [A-H]\b/.test([q.texto, q.explica, ...o, ...(q.porque || [])].join(' ')) || o.some((x, i) => /\b(las|los|lo|dos|tres) anterior/i.test(x) && !(q.ultima && i === o.length - 1)))) err.push(`${d}: las opciones se barajan; no cites letras ni «las anteriores» (pon ultima: true si es la ultima opcion, o fijo: true)`);
  if (q.tipo === 'una' && o.length > 2) { const l = o.map(x => llano(x).length), g = largas[asignatura] ??= [0, 0]; g[1]++; if (l[c[0]] === Math.max(...l) && l.filter(x => x === l[c[0]]).length === 1) g[0]++; }
}
// Los pasos y lecciones se conocen antes de revisar nada: una pregunta puede remitir a una leccion de otro tema
const PRIVADA = /wuolah|moodle|cuestionario|preguntas-tipo|\bPEC\b|\bcap\. ?\d/i, pasos = new Map(), lecciones = {};
for (const t of temas) for (const l of t.lecciones || []) { (lecciones[t.asignatura] ??= new Set()).add(l.id); (l.pasos || []).forEach(p => p.id && pasos.set(p.id, l.id)); }
for (const t of temas) {
  const suyas = new Set((t.lecciones || []).map(l => l.id)), T = `${t.asignatura}/${t.id}`, lecs = lecciones[t.asignatura] || new Set(); let n = 0;
  for (const k of ['asignatura', 'id', 'numero', 'titulo']) if (!t[k]) err.push(`${T}: falta ${k}`);
  for (const l of t.lecciones || []) { unico(l.id, T); if (!l.pasos?.length) { err.push(`${l.id}: sin pasos`); continue; } if (l.pasos.length > 7) avi.push(`${l.id}: ${l.pasos.length} pasos, mejor partirla`); for (const k of ['objetivo']) if (l[k]) html(l[k], `${l.id} (${k})`); (l.cierre || []).forEach((x, i) => html(x, `${l.id} cierre ${i + 1}`));
    l.pasos.forEach((p, i) => { const d = `${l.id} paso ${i + 1}`; if (!p.titulo) err.push(`${d}: sin titulo`); html(p.html, d); if (p.id) unico(p.id, d); if (p.confusion != null) html(p.confusion, d + ' (confusion)'); if (p.montar && typeof p.montar !== 'function') err.push(`${d}: montar tiene que ser una funcion`); if (!p.fuente && !l.fuente) avi.push(`${d}: sin fuente`); const c = llano((p.html || '').replace(/<details[^]*?<\/details>/g, '')).length; if (c > 3200) avi.push(`${d}: ${c} caracteres, es largo para un paso`); [].concat(p.comprueba || []).forEach(q => { n++; pregunta({ fuente: p.fuente || l.fuente, ...q }, d, null, t.asignatura); }); });
    const q = [...(t.preguntas || []), ...(t.problemas || [])].filter(x => x.leccion === l.id).length + l.pasos.flatMap(p => p.comprueba || []).length; if (q < 4) avi.push(`${l.id}: solo ${q} preguntas`); }
  (t.preguntas || []).forEach((q, i) => { n++; if (!q.leccion) avi.push(`${q.id}: sin leccion`); pregunta(q, `${T} pregunta ${i + 1}`, lecs, t.asignatura); });
  (t.problemas || []).forEach((q, i) => { n++; pregunta(q, `${T} problema ${i + 1}`, lecs, t.asignatura); });
  (t.tarjetas || []).forEach((c, i) => { unico(c.id, `${T} tarjeta ${i + 1}`); html(c.a, c.id); html(c.b, c.id); if (c.leccion && !lecs.has(c.leccion)) err.push(`${c.id}: la leccion ${c.leccion} no existe`); });
  (t.diferenciar || []).forEach(d => { unico(d.id, T); if (d.tabla) html(d.tabla, d.id); if (d.tipo === 'relacionar') { if ((d.pares || []).length < 3) err.push(`${d.id}: pocas parejas`); if (new Set(d.pares.map(p => p[1])).size !== d.pares.length) err.push(`${d.id}: hay parejas con la misma respuesta`); d.pares.flat().forEach(x => html(x, d.id)); } else (d.items || []).forEach(([x, c, e]) => { html(x, d.id); if (!(c >= 0 && c < d.categorias.length)) err.push(`${d.id}: categoria fuera de rango en «${llano(x)}»`); if (!e) avi.push(`${d.id}: sin explicacion en «${llano(x)}»`); }); });
  [...(t.resumen || []), ...(t.confusiones || [])].forEach((x, i) => html(x, `${T} resumen ${i + 1}`)); (t.definiciones || []).forEach(([k, v]) => { html(k, `${T} definicion`); html(v, `${T} definicion ${k}`); });
  console.log(`${T}: ${suyas.size} lecciones, ${n} preguntas y problemas, ${(t.tarjetas || []).length} tarjetas, ${(t.diferenciar || []).length} ejercicios de diferenciar`);
}
// Noticias y guia
for (const x of noti) { const d = 'noticia ' + x.id; unico(x.id, d); for (const k of ['asignatura', 'titulo', 'empresa', 'fecha', 'fuente']) if (!x[k]) err.push(`${d}: falta ${k}`); if (!/^https:\/\//.test(x.enlace || '')) avi.push(`${d}: sin enlace al original`); [x.titulo, x.subtitulo, x.cuidado, ...x.parrafos, ...x.datos.flat(), ...(x.calculos || []).flatMap(c => [c.que, c.cuenta, c.resultado, c.nota])].filter(y => y != null).forEach(y => html(y, d)); for (const p of x.preguntas) { unico(p.id, d); [p.texto, p.pista, ...p.respuesta, ...p.lista].filter(y => y != null).forEach(y => html(y, p.id)); if (!p.respuesta.length || !p.lista.length) err.push(`${p.id}: falta la respuesta o la lista de revision`); } }
for (const g of guias) { const vistos = new Set(); for (const f of g.fichas) { const d = 'ficha ' + f.id; if (vistos.has(f.id)) err.push(`${d}: repetida`); vistos.add(f.id); for (const k of ['titulo', 'grupo', 'texto']) if (!f[k]) err.push(`${d}: falta ${k}`); [f.titulo, f.texto, f.formula, f.ejemplo, f.cuidado].filter(y => y != null).forEach(y => html(y, d)); if (f.leccion && !lecciones[g.asignatura]?.has(f.leccion)) err.push(`${d}: la leccion ${f.leccion} no existe`); } (g.secciones || []).forEach(s => html(s.html, 'guia, ' + s.titulo)); }
const dibujos = fs.readFileSync(path.join(raiz, 'js/iconos.js'), 'utf8');
for (const a of asig) if (a.icono && !new RegExp(`^  ${a.icono}: `, 'm').test(dibujos)) err.push(`asignatura ${a.id}: el icono «${a.icono}» no está en js/iconos.js`);
for (const a of asig) if (a.evaluacion && (!solo || a.id === solo)) html(a.evaluacion, `asignatura ${a.id} (evaluacion)`);
for (const p of portadas) for (const l of new Set([...p.enlaces.map(x => x[1]), ...[...p.svg(x => '@' + x + '@').matchAll(/@([^@]+)@/g)].map(m => m[1])])) if (!temas.some(t => t.lecciones.some(x => x.id === l))) err.push(`portada ${p.id}: no existe la lección ${l}`);
if (noti.length || guias.length) console.log(`${noti.length} noticias con ${noti.flatMap(x => x.preguntas).length} preguntas y ${guias.flatMap(g => g.fichas).length} fichas de guia`);
// Parte privada: mismas reglas, y ademas nada de ella puede aparecer en un archivo que se publica
privado = true;
for (const x of priv) { const T = `${x.asignatura}/privado/${x.tema}`, lecs = lecciones[x.asignatura] || new Set(); if (!temas.some(t => t.asignatura === x.asignatura && t.id === x.tema)) err.push(`${T}: ese tema no existe`); (x.preguntas || []).concat(x.problemas || []).forEach((q, i) => { if (!q.leccion) avi.push(`${q.id}: sin leccion`); pregunta(q, `${T} pregunta ${i + 1}`, lecs, x.asignatura); }); console.log(`${T}: ${(x.preguntas || []).length} preguntas y ${(x.problemas || []).length} problemas que no se publican`); }
privado = false;
const aplana = s => llano(s).toLowerCase().replace(/[^a-záéíóúñü0-9]+/g, ' ').trim(), publicos = [];
const abrir = d => fs.readdirSync(path.join(raiz, d), { withFileTypes: true }).forEach(f => { const p = path.join(d, f.name); if (['.git', 'privado', 'trabajo', 'node_modules'].includes(f.name)) return; if (f.isDirectory()) abrir(p); else if (/\.(js|mjs|html|md|css|json)$/.test(f.name)) publicos.push([p, aplana(fs.readFileSync(path.join(raiz, p), 'utf8'))]); }); if (priv.length) abrir('.');
for (const q of priv.flatMap(x => [...(x.preguntas || []), ...(x.problemas || [])])) { const t = aplana(q.texto); if (t.length < 45) continue; for (const [f, s] of publicos) if (s.includes(t.slice(0, 160))) err.push(`${q.id}: su enunciado aparece en ${f}, que se publica`); }
if (asig.some(a => a.privados?.length)) { const g = path.join(raiz, '.gitignore'); if (!fs.existsSync(g) || !/^datos\/\*\/privado\/\s*$/m.test(fs.readFileSync(g, 'utf8'))) err.push('.gitignore: falta la linea datos/*/privado/'); }
for (const [a, n] of Object.entries(sinPorque)) avi.push(`${a}: ${n} preguntas explican la correcta, pero no por que falla cada opcion`);
for (const x of exam) { unico(x.id, 'examen'); if (!x.minutos) err.push(`${x.id}: faltan los minutos`); x.preguntas.forEach((q, i) => pregunta({ ...q, id: q.id || `${x.id}-${i + 1}` }, x.id, null, x.asignatura)); }
for (const [a, [m, t]] of Object.entries(largas)) if (t >= 8 && m / t > 0.45) avi.push(`${a}: en ${m} de ${t} preguntas la correcta es la opcion mas larga; se adivina sin saber`);
// Lo que no debe acabar en una web publica
const mirar = d => fs.readdirSync(path.join(raiz, d), { withFileTypes: true }).forEach(f => { const p = path.join(d, f.name); if (['.git', 'trabajo', 'node_modules'].includes(f.name)) return; if (f.isDirectory()) mirar(p); else { if (/\.(pdf|docx?|pptx?|xlsx?|zip|slx|m)$/i.test(f.name)) err.push(`${p}: no subas material original a la web`); if (fs.statSync(path.join(raiz, p)).size > 2e6) avi.push(`${p}: ocupa mas de 2 MB`); } }); mirar('.');
console.log(`\nErrores: ${err.length}`); err.forEach(x => console.log('  - ' + x)); console.log(`Avisos: ${avi.length}`); avi.slice(0, 40).forEach(x => console.log('  - ' + x)); process.exit(err.length ? 1 : 0);
