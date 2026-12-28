/* GRÁFICOS: piezas para explicar con dibujos, comunes a todas las asignaturas. Se cargan antes que los datos.
   Casi todas devuelven HTML y se ponen dentro del texto de un paso:  html: r`... ${GRAF.barras('Título', [['Ventas', 100, 'n']])} ...`
   GRAF.jugar() devuelve la función que va en «montar» y sirve para hacer interactivo cualquiera de los demás.
   Tonos: a azul, n verde, p morado, g rosa, c amarillo, x gris. Cada asignatura decide qué significa cada uno y no lo cambia. */
globalThis.GRAF = (() => {
const num = (x, d = 2) => new Intl.NumberFormat('es-ES', { maximumFractionDigits: d, useGrouping: 'always' }).format(Object.is(x, -0) ? 0 : x).replace('-', '−');
const con = (x, u = '', d) => num(x, d) + (u ? ' ' + u : ''), signo = (x, u, d) => (x > 0 ? '+' : '') + con(x, u, d);
const plano = t => String(t).replace(/<[^>]+>/g, '').replace(/"/g, '&quot;');
const fig = (titulo, dentro) => `<figure class="graf">${titulo ? `<figcaption>${titulo}</figcaption>` : ''}${dentro}</figure>`;
const suma = l => l.reduce((s, x) => s + x[1], 0);

/* Barras horizontales a la misma escala. datos: [[nombre, valor, tono, texto si no vale el número]] */
const barras = (titulo, datos, { u = '', d = 2, max = Math.max(...datos.map(x => Math.abs(x[1]))) || 1 } = {}) => fig(titulo, `<div class="g-barras">${datos.map(([n, v, t = 'a', txt]) => `<div><span>${n}</span><span class="g-pista"><i class="tono-${t}" style="width:${Math.max(0.5, 100 * Math.abs(v) / max)}%"></i></span><b>${txt ?? con(v, u, d)}</b></div>`).join('')}</div>`);

/* Cascada: cada paso suma o resta sobre el anterior. pasos: [[nombre, valor]]; con 'total' en tercer lugar pinta lo acumulado (el valor se ignora). mas, menos y total cambian los tonos */
const cascada = (titulo, pasos, { u = '', d = 2, mas = 'n', menos = 'g', total = 'a' } = {}) => { let ac = 0; const F = pasos.map(([n, v, k], i) => { if (k === 'total') return [n, 0, ac, total, con(ac, u, d), 1]; const de = ac; ac += v; return [n, de, ac, v < 0 ? menos : mas, i ? signo(v, u, d) : con(v, u, d)]; });
  const min = Math.min(0, ...F.map(f => Math.min(f[1], f[2]))), max = Math.max(0, ...F.map(f => Math.max(f[1], f[2]))), x = q => 100 * (q - min) / (max - min || 1);
  return fig(titulo, `<div class="g-barras">${F.map(([n, de, a, t, txt, tot]) => `<div class="${tot ? 'tot' : ''}"><span>${n}</span><span class="g-pista"><i class="tono-${t}" style="margin-left:${x(Math.min(de, a))}%;width:${Math.max(0.5, x(Math.max(de, a)) - x(Math.min(de, a)))}%"></i>${min < 0 ? `<u style="left:${x(0)}%"></u>` : ''}</span><b>${txt}</b></div>`).join('')}</div>`); };

/* Un total partido en trozos. partes: [[nombre, valor, tono]] */
const partido = (titulo, partes, { u = '', d = 2 } = {}) => { const T = suma(partes) || 1; return fig(titulo, `<div class="g-partido">${partes.map(([n, v, t]) => `<i class="tono-${t}" style="width:${100 * v / T}%"></i>`).join('')}</div><ul class="g-leyenda">${partes.map(([n, v, t]) => `<li><i class="tono-${t}"></i><span>${n}</span> <b>${con(v, u, d)}</b></li>`).join('')}</ul>`); };

/* Columnas apiladas a escala, como un balance. cols: [[nombre, [[masa, valor, tono]]]] */
const columnas = (titulo, cols, { u = '', d = 2, alto = 210 } = {}) => { const M = Math.max(...cols.map(c => suma(c[1]))) || 1; return fig(titulo, `<div class="g-cols">${cols.map(([n, p]) => `<div><div class="g-col" style="height:${alto}px">${p.filter(x => x[1] > 0).map(([m, v, t]) => `<i class="tono-${t}" style="height:${100 * v / M}%"><span>${m}</span><b>${con(v, u, d)}</b></i>`).join('')}</div><b>${n}</b></div>`).join('')}</div>`); };

/* Líneas. x, y: [mínimo, máximo, nombre del eje]; series: [[nombre, tono, [[x, y], ...]]]; punto: [x, y, texto]; sin: true quita los números de los ejes */
const linea = (titulo, { x, y, series, punto, u = '', sin, zonas = '' }) => { const W = 560, H = 250, L = sin ? 34 : 74, B = 38, px = v => L + (W - L - 16) * (v - x[0]) / (x[1] - x[0]), py = v => 26 + (H - B - 26) * (1 - (v - y[0]) / (y[1] - y[0])), n = [0, .25, .5, .75, 1];
  return fig(titulo, `<svg class="g-linea" viewBox="0 0 ${W} ${H}" role="img" aria-label="${plano(titulo)}">${zonas}${n.map(k => { const v = y[0] + k * (y[1] - y[0]); return `<path class="reja" d="M${L} ${py(v)}H${W - 16}"/>${sin ? '' : `<text x="${L - 8}" y="${py(v) + 4}" text-anchor="end">${num(v, 1)}</text>`}`; }).join('')}
    ${sin ? '' : n.map(k => { const v = x[0] + k * (x[1] - x[0]); const s = num(v, 1), f = k === 1 && s.length > 3; return `<text x="${f ? W - 1 : px(v)}" y="${H - 22}" text-anchor="${f ? 'end' : 'middle'}">${s}</text>`; }).join('')}<text x="${L}" y="14">${y[2]}</text><text x="${W - 16}" y="${H - 1}" text-anchor="end">${x[2]}</text>
    ${series.map(([nom, t, p]) => `<path class="trazo t-${t}" d="M${p.map(q => px(q[0]).toFixed(1) + ' ' + py(q[1]).toFixed(1)).join('L')}"/>`).join('')}
    ${punto ? `<circle class="t-${punto[3] || series[0][1]}" cx="${px(punto[0])}" cy="${py(punto[1])}" r="6"/><text class="fuerte" x="${px(punto[0]) + (punto[0] > (x[0] + x[1]) / 2 ? -11 : 11)}" y="${py(punto[1]) - 11}" text-anchor="${punto[0] > (x[0] + x[1]) / 2 ? 'end' : 'start'}">${punto[2]}</text>` : ''}</svg>${series.length > 1 ? `<ul class="g-leyenda">${series.map(([nom, t]) => `<li><i class="raya t-${t}"></i><span>${nom}</span></li>`).join('')}</ul>` : ''}`); };

/* Línea del tiempo. hitos: [[cuándo, qué pasa, importe con su signo, tono]] */
const tiempo = (titulo, hitos) => fig(titulo, `<ol class="g-tiempo">${hitos.map(([c, q, v, t = 'a']) => `<li class="tono-${t}"><b>${c}</b><span>${q}</span>${v ? `<strong>${v}</strong>` : ''}</li>`).join('')}</ol>`);

/* Qué sube y qué baja. efectos: [[magnitud, variación (número), tono]] */
const efectos = (titulo, l, { u = '€', d = 2 } = {}) => fig(titulo, `<div class="g-efectos">${l.map(([n, v, t]) => `<div class="tono-${v ? t : 'x'}"><span>${n}</span><b>${v ? `<em aria-hidden="true">${v > 0 ? '↑' : '↓'}</em> ${signo(v, u, d)}` : 'No cambia'}</b></div>`).join('')}</div>`);

/* Interactivo. mandos: { clave: [etiqueta, mínimo, máximo, salto, inicial, v => texto] } para una barra, o { clave: [etiqueta, [opciones], inicial] } para botones.
   pinta(v) recibe el valor de cada mando (en los botones, su posición) y devuelve el HTML. */
const jugar = (titulo, mandos, pinta) => (el, E) => {
  const v = {}, K = Object.entries(mandos); K.forEach(([k, m]) => v[k] = Array.isArray(m[1]) ? m[2] || 0 : m[4]);
  el.innerHTML = `<div class="g-juego"><div><h3>${titulo}</h3>${K.map(([k, m]) => Array.isArray(m[1]) ? `<div class="g-mando">${m[0] ? `<p>${m[0]}</p>` : ''}<div class="mandos">${m[1].map((o, i) => `<button class="chip sel" data-k="${k}" data-i="${i}">${o}</button>`).join('')}</div></div>` : `<label>${m[0]}: <span data-v="${k}"></span><input type="range" data-k="${k}" min="${m[1]}" max="${m[2]}" step="${m[3]}" value="${v[k]}" aria-label="${plano(m[0])}"></label>`).join('')}</div><div class="g-sale" aria-live="polite"></div></div>`;
  const sale = el.querySelector('.g-sale'), pon = () => { K.forEach(([k, m]) => { if (Array.isArray(m[1])) el.querySelectorAll(`button[data-k="${k}"]`).forEach(b => b.setAttribute('aria-pressed', +b.dataset.i === v[k])); else el.querySelector(`[data-v="${k}"]`).textContent = (m[5] || num)(v[k]); }); sale.innerHTML = pinta(v); E.mates?.(sale); };
  el.querySelectorAll('input[data-k]').forEach(i => i.oninput = () => { v[i.dataset.k] = +i.value; pon(); }); el.querySelectorAll('button[data-k]').forEach(b => b.onclick = () => { v[b.dataset.k] = +b.dataset.i; pon(); }); pon();
};
return { num, con, signo, fig, barras, cascada, partido, columnas, linea, tiempo, efectos, jugar };
})();
