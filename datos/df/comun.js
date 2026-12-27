/* Dirección Financiera. Piezas que usan los dos temas: simuladores (se ponen en «montar») y la explicación de las siglas. */
globalThis.DF = (() => {
const eur = (E, x) => E.num(x) + ' €', signo = (E, x) => (x > 0 ? '+' : x < 0 ? '−' : '') + E.num(Math.abs(x)) + ' €';
const mandos = (n, sel, g = 'k') => `<div class="mandos">${n.map((t, i) => `<button class="chip sel" data-${g}="${i}" aria-pressed="${i === sel}">${t}</button>`).join('')}</div>`;
const cifras = l => `<dl class="cifras-sim" aria-live="polite">${l.map(([t, v]) => `<div><dt>${t}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
const alPulsar = (el, g, f) => el.querySelectorAll(`[data-${g}]`).forEach(b => b.onclick = () => f(+b.dataset[g]));

/* Cuatro situaciones que parten del mismo balance: activo 10.000 = PN 6.000 + pasivo 4.000 */
function balance(el, E) {
  const S = [
    ['Situación inicial', 4000, 6000, [['Bancos', 4000], ['Existencias', 2000], ['Equipo', 4000]], 'Activo 10.000 = pasivo 4.000 + patrimonio neto 6.000.'],
    ['Recibir préstamo', 7000, 6000, [['Bancos', 7000], ['Existencias', 2000], ['Equipo', 4000]], 'Entran 3.000 en bancos y nace deuda por 3.000. El préstamo no es ingreso.'],
    ['Comprar equipo al contado', 4000, 6000, [['Bancos', 2000], ['Existencias', 2000], ['Equipo', 6000]], 'Se cambian 2.000 de bancos por equipo. El activo total no cambia; no hay gasto inmediato por el coste completo.'],
    ['Vender a crédito', 4000, 6500, [['Bancos', 4000], ['Existencias', 1000], ['Equipo', 4000], ['Clientes', 1500]], 'Venta 1.500; coste vendido 1.000. El beneficio de 500 aumenta el PN. No se cobra todavía.']];
  const pinta = k => { const [, p, n, l, por] = S[k], a = l.reduce((s, x) => s + x[1], 0);
    el.innerHTML = `<h3>Pruébalo: el balance se mueve, la igualdad se mantiene</h3>${mandos(S.map(s => s[0]), k)}
      <div class="masas" aria-live="polite"><div><div class="masa tono-a"><h4>Activo: recursos controlados</h4>${l.map(([t, v]) => `<p class="par"><span>${t}</span><b>${eur(E, v)}</b></p>`).join('')}</div></div>
      <div><div class="masa tono-n"><h4>Patrimonio neto</h4><p><b>${eur(E, n)}</b></p><p>Parte residual: activo − pasivo</p></div><div class="masa tono-p"><h4>Pasivo</h4><p><b>${eur(E, p)}</b></p><p>Obligaciones pendientes</p></div></div></div>
      <p><b>Activo ${eur(E, a)} = PN + pasivo ${eur(E, n + p)}.</b> ${por} Cada botón parte de la misma situación inicial.</p>
      <p>El patrimonio neto es la parte residual de los activos tras deducir los pasivos. No es una cuenta de dinero ni tiene por qué ser positivo.</p>`;
    alPulsar(el, 'k', pinta); };
  pinta(0);
}

/* Dos relojes: cuándo ocurre el hecho económico y cuándo se mueve el dinero */
const CASOS = [
  ['Venta a crédito', [['Entrego el servicio', 1000, 0, 'Clientes +1.000 €', 'El ingreso nace al prestar el servicio; aparece un derecho de cobro.'], ['Cobro al cliente', 0, 1000, 'Clientes −1.000 €', 'Cobrar sustituye Clientes por Bancos. No genera un segundo ingreso.']]],
  ['Cobro anticipado', [['Cobro antes del servicio', 0, 1000, 'Anticipo de clientes +1.000 € (pasivo)', 'Entra caja, pero aún debo el servicio. El anticipo es un pasivo.'], ['Presto el servicio', 1000, 0, 'Anticipo −1.000 €', 'Se cancela la obligación y se reconoce el ingreso, sin otro cobro.']]],
  ['Seguro anticipado', [['Pago cobertura futura', 0, -1000, 'Gasto anticipado +1.000 € (activo)', 'Pago y gasto no coinciden: tengo derecho a cobertura futura.'], ['Consumo la cobertura', -1000, 0, 'Gasto anticipado −1.000 €', 'El servicio consumido es gasto. El ejemplo muestra el consumo completo de la cobertura.']]],
  ['Salario pendiente', [['Se trabaja el mes', -1000, 0, 'Salarios pendientes +1.000 € (pasivo)', 'Se reconoce el gasto y la deuda aunque aún no se haya pagado.'], ['Pago la nómina', 0, -1000, 'Salarios pendientes −1.000 €', 'Se cancela la deuda con dinero; no se registra otro gasto.']]]];
const relojes = ini => (el, E) => {
  const pinta = (c, m) => { const [t, r, caja, contra, por] = CASOS[c][1][m];
    el.innerHTML = `<h3>Pruébalo: dos relojes, el hecho económico y el dinero</h3>${mandos(CASOS.map(x => x[0]), c)}<p>Elige el momento:</p>${mandos(['Primero: ' + CASOS[c][1][0][0].toLowerCase(), 'Después: ' + CASOS[c][1][1][0].toLowerCase()], m, 'm')}
      ${cifras([['Efecto en resultado', signo(E, r)], ['Movimiento de caja', signo(E, caja)], ['Contrapartida', contra]])}
      <p>${por} Los efectos mostrados corresponden solo al momento seleccionado.</p>
      <p>Son ejemplos sin IVA ni otros costes. Los anticipos de clientes son pasivos; la cuenta concreta depende de la operación (por ejemplo, 438 o 485).</p>`;
    alPulsar(el, 'k', k => pinta(k, 0)); alPulsar(el, 'm', k => pinta(c, k)); };
  pinta(ini, 0);
};

/* Tres métodos de amortización sobre la misma base: coste 12.000, residual 2.000, cinco años */
const UDS = [1000, 3000, 2000, 2500, 1500];
const cuotas = m => [0, 1, 2, 3, 4].map(i => m === 0 ? 2000 : m === 1 ? 10000 * (5 - i) / 15 : UDS[i]);
function amortizacion(el, E) {
  let m = 0, a = 1;
  const pinta = () => { const q = cuotas(m), acum = q.slice(0, a).reduce((s, x) => s + x, 0);
    el.innerHTML = `<h3>Pruébalo: la misma base, distintos patrones de consumo</h3><p>Coste <b>12.000 €</b>, residual <b>2.000 €</b>, vida útil <b>5 años</b> y base a repartir <b>10.000 €</b>.</p>${mandos(['Lineal', 'Dígitos decrecientes', 'Unidades producidas'], m)}
      <div class="barras" role="img" aria-label="${q.map((x, i) => `Año ${i + 1}: ${eur(E, x)}`).join('; ')}">${q.map((x, i) => `<div class="${i + 1 === a ? 'sel' : ''}">${E.num(x, 0)} €<i style="height:${x / 4000 * 130}px"></i>Año ${i + 1}</div>`).join('')}</div>
      <label>Año <span data-v>${a}</span><input type="range" min="1" max="5" value="${a}" aria-label="Año de amortización"></label>
      ${cifras([['Cuota del año', eur(E, q[a - 1])], ['Acumulada', eur(E, acum)], ['Valor contable', eur(E, 12000 - acum)]])}
      <p>${['Cuota = (12.000 − 2.000) / 5.', 'Cuota = 10.000 × (6 − año) / (1 + 2 + 3 + 4 + 5).', 'Producción prevista: 10.000 unidades. Cada unidad absorbe 1 €; producción anual: 1.000, 3.000, 2.000, 2.500 y 1.500.'][m]} Los tres métodos reparten la misma base; se elige el que represente el patrón de consumo, no el que convenga al beneficio.</p>
      <p>Se suponen cinco años completos desde la puesta en condiciones de uso, sin deterioro ni cambios de estimaciones. Al final queda el valor residual de 2.000 €; la acumulada no es efectivo reservado.</p>`;
    alPulsar(el, 'k', k => { m = k; pinta(); }); const r = el.querySelector('input'); r.oninput = () => { a = +r.value; pinta(); el.querySelector('input').focus(); }; };
  pinta();
}

/* FIFO y PMP con las mismas compras: 10 × 10 €, 10 × 14 € y se venden 12 */
function existencias(ini) { return (el, E) => {
  const pinta = k => { const v = k ? 12 * 240 / 20 : 10 * 10 + 2 * 14, f = 240 - v;
    el.innerHTML = `<h3>Pruébalo: una compra, dos formas de repartir su coste</h3>${mandos(['FIFO', 'PMP después de ambas compras'], k)}
      <div class="esquema flujo"><div><b>Primera entrada</b><strong>100 €</strong><p>10 unidades × 10 €</p></div><div><b>Segunda entrada</b><strong>140 €</strong><p>10 unidades × 14 €</p></div><div><b>Después se venden</b><strong>Quedan 8</strong><p>12 de 20 unidades</p></div></div>
      <div class="reparto" role="img" aria-label="Coste vendido ${v} €, existencias finales ${f} €"><div class="tono-g" style="width:${100 * v / 240}%">${v} €</div><div class="tono-a" style="width:${100 * f / 240}%">${f} €</div></div>
      ${cifras([['Coste vendido, que es gasto', eur(E, v)], ['Existencias finales, que son activo', eur(E, f)]])}
      <p>${k ? 'PMP = 240 / 20 = 12 €/unidad. Salen 12 × 12 y quedan 8 × 12.' : 'FIFO: salen 10 × 10 + 2 × 14. Quedan 8 × 14.'} Coste disponible 240 € = coste vendido + stock final. No cambia el dinero que se pagó por las compras.</p>
      <p>El ejemplo vende después de ambas entradas. Así coinciden PMP periódico y móvil. El PGC admite FIFO y PMP para existencias intercambiables; LIFO no está permitido.</p>`;
    alPulsar(el, 'k', pinta); };
  pinta(ini);
}; }

/* Cascada de la cuenta de resultados */
const pyg = v => { const cmv = 0.4 * v, mb = v - cmv, ebitda = mb - 2000, baii = ebitda - 1000, bai = baii - 500, imp = Math.max(0, 0.25 * bai), bn = bai - imp;
  return { ebitda, baii, bai, imp, bn, filas: [['Ventas', 0, v], ['Coste de ventas', v, mb, 1], ['Margen bruto', 0, mb], ['Otros gastos operativos', mb, ebitda, 1], ['EBITDA', 0, ebitda], ['Amortización', ebitda, baii, 1], ['BAII (EBIT)', 0, baii], ['Intereses', baii, bai, 1], ['BAI (EBT)', 0, bai], ['Impuesto', bai, bn, 1], ['Resultado neto', 0, bn]] }; };
function resultados(el, E) {
  let v = 10000;
  const pinta = foco => { const r = pyg(v), min = Math.min(0, r.bn), x = q => 100 * (q - min) / (v - min);
    el.innerHTML = `<h3>Pruébalo: baja peldaño a peldaño hasta el beneficio</h3><label>Ventas del ejemplo: ${eur(E, v)}<input type="range" data-r="v" min="5000" max="15000" step="1000" value="${v}" aria-label="Ventas del ejemplo"></label>
      <p>En rosa, lo que se resta; en azul, el resultado de cada escalón; en verde, el resultado neto si es positivo. Las barras de resultado parten de cero y, si hay pérdidas, se quedan a la izquierda de esa línea.</p>
      <p>Supuesto sin otros ingresos, deterioros ni ajustes: coste de ventas del 40 %, otros gastos operativos de 2.000 €, amortización de 1.000 € e intereses de 500 €, que son todo el resultado financiero. Impuesto didáctico: 25 % del BAI positivo; con pérdidas no se simulan impuestos diferidos. El EBITDA es una medida alternativa: hay que revisar la definición y conciliación utilizada por cada empresa. No es un flujo de caja.</p>
      <div class="cascada" role="img" aria-label="${r.filas.map(([t, a, b, g]) => `${t}: ${eur(E, g ? b - a : b)}`).join('; ')}">${r.filas.map(([t, a, b, g], i) => `<div class="${g ? 'resta' : 'tot'} ${!g && b < 0 ? 'neg' : ''} ${i === 10 ? 'fin' : ''}"><span>${t}</span><span class="pista-b"><i style="left:${x(Math.min(a, b))}%;width:${Math.max(0.6, x(Math.max(a, b)) - x(Math.min(a, b)))}%"></i><u style="left:${x(0)}%"></u></span><b>${g ? (a - b ? '−' + eur(E, a - b) : '0 €') : eur(E, b)}</b></div>`).join('')}</div>
      <p aria-live="polite"><b>${r.bn < 0 ? 'Pérdida neta' : 'Beneficio neto'}: ${eur(E, r.bn)}.</b> EBITDA ${eur(E, r.ebitda)} → BAII ${eur(E, r.baii)} → BAI ${eur(E, r.bai)} → resultado neto ${eur(E, r.bn)}.</p>`;
    el.querySelectorAll('[data-r]').forEach(i => i.oninput = () => { v = +i.value; pinta(i.dataset.r); });
    if (foco) el.querySelector(`[data-r="${foco}"]`)?.focus(); };
  pinta();
}

/* Valor actual de un cobro de 1.000 € */
function descuento(el, E) {
  let r = 5, n = 2;
  const pinta = foco => { const va = 1000 / (1 + r / 100) ** n;
    el.innerHTML = `<h3>Pruébalo: la misma cantidad en dos fechas</h3><label>Tipo anual: ${r} %<input type="range" data-r="r" min="0" max="20" value="${r}" aria-label="Tipo anual de descuento"></label><label>Plazo: ${E.plural(n, 'año', 'años')}<input type="range" data-r="n" min="1" max="10" value="${n}" aria-label="Años hasta el cobro"></label>
      ${cifras([['Hoy, valor actual', eur(E, va)], [`Dentro de ${E.plural(n, 'año', 'años')}, cobro futuro`, '1.000 €']])}
      <p aria-live="polite">VA = 1.000 / (1 + ${r}/100)<sup>${n}</sup> = ${eur(E, va)}. Al aumentar el tipo o alejar un cobro positivo, su valor actual baja (si el tipo es positivo). Esto no es por sí solo una revalorización contable. El tipo es anual y los plazos están expresados en años. Se usa descuento compuesto.</p>`;
    el.querySelectorAll('[data-r]').forEach(i => i.oninput = () => { if (i.dataset.r === 'r') r = +i.value; else n = +i.value; pinta(i.dataset.r); });
    if (foco) el.querySelector(`[data-r="${foco}"]`)?.focus(); };
  pinta();
}

/* El balance por dentro (figura fija) */
const mapa = `<div class="masas"><div><div class="masa tono-a"><h4>Activo no corriente</h4><p>Máquinas y edificios para uso duradero; intangibles reconocidos; inversiones financieras a largo plazo.</p></div><div class="masa tono-a"><h4>Activo corriente</h4><p>Existencias y clientes del ciclo normal; inversiones de corto plazo; caja y bancos disponibles.</p></div></div>
  <div><div class="masa tono-n"><h4>Patrimonio neto</h4><p>Capital, reservas, resultado y otras partidas de PN. Es la parte residual, no una bolsa de efectivo.</p></div><div class="masa tono-p"><h4>Pasivo no corriente</h4><p>Porción de deuda con vencimiento a largo plazo.</p></div><div class="masa tono-p"><h4>Pasivo corriente</h4><p>Deudas del ciclo operativo y porción exigible dentro del año siguiente al cierre.</p></div></div></div>
  <p>A la izquierda, en qué se emplean los recursos; a la derecha, cómo se financian. Corriente no significa simplemente «menos de un año»: incluye el ciclo normal de explotación y el plazo máximo de un año siguiente al cierre (también 12 meses exactos), con las demás precisiones del PGC.</p>`;

/* Siglas de los resultados: sale en los pasos que las usan */
const siglas = `<details><summary>Qué significan EBITDA, BAII, BAI y BN</summary>
  <p>Son distintos niveles del resultado. <b>«Antes de» indica qué conceptos todavía no se han descontado.</b> No son cuatro nombres para la misma cifra.</p>
  <dl class="defs">
  <div><dt>EBITDA: beneficio antes de intereses, impuestos, depreciación y amortización</dt><dd>En inglés, <i>Earnings Before Interest, Taxes, Depreciation and Amortization</i>. Mira el resultado operativo antes de descontar el consumo contable del inmovilizado. No incorpora el resultado financiero ni el impuesto sobre beneficios. Ya se han restado el coste de ventas y los otros gastos operativos; todavía falta restar la amortización para llegar al BAII.</dd></div>
  <div><dt>BAII = EBIT: beneficio antes de intereses e impuestos</dt><dd>En inglés, <i>Earnings Before Interest and Taxes</i>. Es el resultado después de los gastos de explotación, incluida la amortización. En el esquema del tema corresponde al resultado de explotación. Ya incluye el gasto por el consumo del inmovilizado; falta incorporar los ingresos y gastos financieros y el impuesto.</dd></div>
  <div><dt>BAI = EBT: beneficio antes de impuestos</dt><dd>En inglés, <i>Earnings Before Taxes</i>. Es el resultado después de incorporar el resultado financiero. Los intereses ya cuentan; lo que todavía no se ha descontado es el impuesto sobre beneficios del ejercicio.</dd></div>
  <div><dt>BN o BDI: beneficio neto o beneficio después de impuestos</dt><dd>En inglés, <i>net income</i> o <i>net profit</i>. Es el resultado que queda después del impuesto. Si es negativo, se habla de pérdida neta. No significa que ese importe esté disponible en el banco. Repartir dividendos es aplicar el resultado, no otro gasto para calcularlo.</dd></div></dl>
  <p><b>Desmonta EBITDA:</b> E de <i>Earnings</i> (resultado), B de <i>Before</i> (antes de), I de <i>Interest</i> (intereses), T de <i>Taxes</i> (impuestos), D de <i>Depreciation</i> y A de <i>Amortization</i>. En inglés, D y A distinguen normalmente el consumo de activos materiales e intangibles. En la terminología contable española se habla de amortización para ambos; no se trata de devolver el principal de un préstamo.</p>
  <p><b>Un mismo negocio, cuatro resultados.</b> Ventas 10.000 − coste vendido 4.000 − otros gastos operativos 2.000 = <b>EBITDA 4.000 €</b>. A partir de ahí:</p>
  <ol><li>Resta amortización de 1.000: <b>BAII o EBIT, 3.000 €</b>.</li><li>Suma el resultado financiero de −500: <b>BAI o EBT, 2.500 €</b>.</li><li>Resta el impuesto de 625: <b>BN o BDI, 1.875 €</b>.</li></ol>
  <p>Es un ejemplo sin otras partidas, ajustes ni operaciones interrumpidas y con un impuesto didáctico del 25 %. En general, resultado financiero = ingresos financieros − gastos financieros.</p>
  <p><b>Dos ideas para el examen:</b> BAII y EBIT son las siglas española e inglesa del mismo nivel en este tema. EBITDA es una medida alternativa cuya definición y ajustes hay que comprobar; no equivale a caja.</p>
  <p><a href="https://www.cnmv.es/portal/Inversor/Glosario-Indice" target="_blank" rel="noopener noreferrer">Glosario financiero de la CNMV</a></p></details>`;


/* ---------- Gráficos interactivos hechos con GRAF ----------
   Colores de la asignatura: azul = activo, verde = patrimonio neto, ingresos y resultado, morado = pasivo, rosa = gastos y pérdidas, amarillo = caja. */
const G = GRAF, e = x => G.con(x, '€'), pc = x => G.num(x) + ' %', tx = t => '<p>' + t + '</p>';
const ef = (r, caja, a, p, n) => G.efectos('', [['Resultado', r, r < 0 ? 'g' : 'n'], ['Caja', caja, 'c'], ['Activo', a, 'a'], ['Pasivo', p, 'p'], ['Patrimonio neto', n, 'n']]);
const casos = (titulo, L) => G.jugar(titulo, { k: ['Elige la operación', L.map(x => x[0])] }, v => ef(...L[v.k][1]) + tx(L[v.k][2]));
const operaciones = casos('Pruébalo: qué cambia con cada operación', [
  ['Cobrar un servicio', [10000, 10000, 10000, 0, 10000], 'Hay ingreso: la actividad aumenta el activo y el patrimonio neto.'],
  ['Aportación de socios', [0, 10000, 10000, 0, 10000], 'Entra el mismo dinero y sube el patrimonio neto, pero no es un ingreso.'],
  ['Recibir un préstamo', [0, 10000, 10000, 10000, 0], 'Entra el mismo dinero, pero se debe: sube el pasivo y no hay ingreso.'],
  ['Salario pendiente', [-10000, 0, 0, 10000, -10000], 'Hay gasto aunque no salga dinero: nace una deuda.'],
  ['Acordar un dividendo', [0, 0, 0, 10000, -10000], 'Baja el patrimonio neto y nace la deuda con los socios. No es un gasto.']]);
const prestamo = casos('Pruébalo: la vida de un préstamo', [
  ['Recibir 5.000 €', [0, 5000, 5000, 5000, 0], 'Suben el banco y la deuda. No hay ingreso.'],
  ['Devengar 100 € de intereses', [-100, 0, 0, 100, -100], 'El tiempo genera gasto, aunque todavía no se pague.'],
  ['Pagar la cuota de 1.100 €', [0, -1100, -1100, -1100, 0], 'Se devuelven 1.000 € de principal y se pagan los 100 € de intereses ya devengados. El gasto ya estaba reconocido.']]);
const inversion = casos('Pruébalo: comprar no es lo mismo que consumir', [
  ['Máquina al contado', [0, -6000, 0, 0, 0], 'Se cambia banco por inmovilizado: el activo total no varía.'],
  ['Máquina a plazos', [0, 0, 6000, 6000, 0], 'Entra la máquina y nace una deuda. Tampoco hay gasto.'],
  ['Amortizar 600 €', [-600, 0, -600, 0, -600], 'Ahora sí hay gasto: baja el valor de la máquina, sin pago.']]);
const amortizar = G.fig('Registrar la cuota de 600 €', ef(-600, 0, -600, 0, -600).replace(/<\/?figure[^>]*>/g, ''));

/* Matriz de posiciones: PE en vertical y PF en horizontal */
const matriz = (dentro, titulo) => G.fig(titulo, '<svg class="g-linea" viewBox="36 6 488 268" role="img" aria-label="Matriz de posición económica y posición financiera">' + [[280, 10, '#dbf3e5'], [40, 10, '#fcf2c0'], [280, 140, '#fcf2c0'], [40, 140, '#fbdfe8']].map(([x, y, f]) => '<rect x="' + x + '" y="' + y + '" width="240" height="130" fill="' + f + '"/>').join('') + '<path class="eje" d="M40 140H520M280 10V270"/><text x="286" y="24">PE +</text><text x="286" y="266">PE −</text><text x="516" y="134" text-anchor="end">PF +</text><text x="44" y="134">PF −</text>' + dentro + '</svg>');
const CLASE = { '000': 'Óptima', '001': 'Superable', '011': 'Peligrosa', '100': 'Amenaza', '110': 'Colapso', '111': 'Mortal' };
const posiciones = G.jugar('Pruébalo: coloca la empresa en la matriz', { c: ['Posición comercial (PC)', ['Positiva', 'Negativa']], p: ['Posición económica (PE)', ['Positiva', 'Negativa']], f: ['Posición financiera (PF)', ['Positiva', 'Negativa'], 1] }, v => {
  const s = x => x ? '−' : '+', n = CLASE['' + v.c + v.p + v.f], x = v.f ? 160 : 400, y = v.p ? 205 : 75;
  return matriz('<circle class="t-a" cx="' + x + '" cy="' + y + '" r="11"/><text class="fuerte" x="' + x + '" y="' + (y - 18) + '" text-anchor="middle">(PE, PF) = (' + s(v.p) + ', ' + s(v.f) + ')</text>', '') + tx('(PC, PE, PF) = (' + [v.c, v.p, v.f].map(s).join(', ') + '): ' + (n ? '<b>' + n + '</b> en la tabla de clase.' : 'esta combinación no aparece en la tabla de clase.')); });
const RUTAS = [['Expansión equilibrada', 'M310 125C345 60 370 75 395 90S440 60 460 30', 'Mejoran a la vez el resultado y la financiación que lo sostiene.'], ['Expansión rápida', 'M490 115C390 110 330 105 290 85S235 45 230 25', 'La actividad mejora, pero se gasta margen financiero: puede haber tensión de pagos.'], ['Overtrading', 'M500 45L380 65L215 195', 'Se vende más de lo que se puede financiar: faltan fondos y la empresa retrocede.'], ['Yema de huevo', 'M450 240C400 135 180 135 100 240', 'Deterioro progresivo que acaba en mala posición económica y financiera.'], ['Aleta de tiburón', 'M470 235C340 215 310 170 285 30C250 60 180 170 90 245', 'Un auge previo y después una caída brusca.'], ['Escalera', 'M490 25C480 85 420 85 340 90S230 100 200 150S130 190 95 245', 'Deterioro por etapas, con ratos de aparente estabilidad.']];
const trayectorias = G.jugar('Pruébalo: sigue el camino de la empresa', { k: ['Elige la trayectoria', RUTAS.map(r => r[0])] }, v => { const [n, d, t] = RUTAS[v.k], p = d.match(/-?\d+/g).map(Number), m = v.k < 2 ? 'n' : 'g';
  return matriz('<path class="trazo t-' + m + '" d="' + d + '"/><circle class="t-x" cx="' + p[0] + '" cy="' + p[1] + '" r="7"/><circle class="t-' + m + '" cx="' + p.at(-2) + '" cy="' + p.at(-1) + '" r="9"/><text x="' + (p[0] + (p[0] > 440 ? -12 : 12)) + '" y="' + (p[1] - 12) + '" text-anchor="' + (p[0] > 440 ? 'end' : 'start') + '">inicio</text><text class="fuerte" x="' + (p.at(-2) + 14) + '" y="' + (p.at(-1) + 5) + '">final</text>', '') + tx('<b>' + n + '.</b> ' + t + ' El dibujo es orientativo: no tiene escala.'); });

const adquisicion = G.jugar('Pruébalo: construye el coste del camión', { p: ['Precio', 5000, 20000, 500, 12000, e], d: ['Descuento', 0, 20, 1, 5, pc], m: ['Matriculación necesaria', 0, 2000, 100, 800, e] }, v => G.cascada('', [['Precio', v.p], ['Descuento', -v.p * v.d / 100], ['Matriculación', v.m], ['Coste', 0, 'total']], { u: '€', mas: 'a' }));
const valorContable = G.jugar('Pruébalo: el valor contable del vehículo baja con el uso', { t: ['Años de uso', 0, 6, 0.5, 0.5, x => G.num(x)] }, v => { const q = 790000 - 120000 * v.t; return G.linea('Coste 790.000 €, residual 70.000 € y vida útil de 6 años', { x: [0, 6, 'años'], y: [0, 800000, 'Valor contable (€)'], series: [['Valor contable', 'a', [[0, 790000], [6, 70000]]]], punto: [v.t, q, e(q)] }) + tx('Amortización acumulada: <b>' + e(120000 * v.t) + '</b>.'); });
const vnr = (co, ve, ga, max) => G.jugar('Pruébalo: ¿recupera el stock su coste?', { c: ['Coste', 0, max, max / 40, co, e], v: ['Venta estimada', 0, max, max / 40, ve, e], g: ['Costes de terminar y vender', 0, max / 4, max / 40, ga, e] }, v => { const n = v.v - v.g, d = Math.max(0, v.c - Math.max(0, n)); return G.barras('', [['Coste', v.c, 'a'], ['VNR', Math.max(0, n), 'n', e(n)], ['Deterioro', d, 'g']], { u: '€', max }) + tx(d ? 'El VNR queda por debajo del coste: hay un gasto de <b>' + e(d) + '</b>, sin pago.' : 'El VNR cubre el coste: no hay deterioro, y tampoco se registra la diferencia como beneficio.'); });
const valorUso = G.jugar('Pruébalo: trae a hoy los flujos del camión', { r: ['Tipo de descuento', 0, 15, 0.5, 3, pc] }, v => { const F = [5000, 6000, 45000], P = F.map((f, i) => f / (1 + v.r / 100) ** (i + 1)); return G.tiempo('Lo que se cobrará', F.map((f, i) => ['Año ' + (i + 1), i === 2 ? 'alquiler y venta' : 'alquiler', e(f), 'c'])) + G.barras('Lo que vale hoy', P.map((p, i) => ['Flujo del año ' + (i + 1), p, 'a']), { u: '€', max: 45000 }) + tx('Valor en uso: <b>' + e(P[0] + P[1] + P[2]) + '</b>.'); });
/* Tipo efectivo del préstamo: iguala 495.000 € con tres pagos de 183.604,28 € */
const PAGO = 183604.28, tie = (() => { let a = 0, b = 1; for (let i = 0; i < 80; i++) { const m = (a + b) / 2; PAGO * (1 - (1 + m) ** -3) / m > 495000 ? a = m : b = m; } return a; })();
const costeAmortizado = G.jugar('Pruébalo: cómo baja la deuda cada año', { n: ['Año', 1, 3, 1, 1] }, v => { let s = 495000, i, q = s; for (let k = 0; k < v.n; k++) { q = s; i = s * tie; s = s + i - PAGO; } s = Math.abs(s) < 1 ? 0 : s; return G.cascada('Saldo de la deuda en el año ' + v.n, [['Saldo inicial', q], ['Interés efectivo', i], ['Pago', -PAGO], ['Saldo final', 0, 'total']], { u: '€', mas: 'g', menos: 'c', total: 'p' }).replace('tono-g', 'tono-p') + tx('Interés = saldo inicial × 5,5382 %. En morado, la deuda; en rosa, el gasto; en amarillo, lo que se paga.'); });
const fondo = G.jugar('Pruébalo: mueve el fondo de maniobra', { a: ['Activo corriente', 20, 80, 5, 45, x => G.num(x) + ' de 100'], p: ['Pasivo corriente', 10, 65, 5, 25, x => G.num(x) + ' de 100'] }, v => { const f = v.a - v.p; return G.columnas('', [['Activo', [['No corriente', 100 - v.a, 'x'], ['Corriente', v.a, 'a']]], ['Financiación', [['PN y pasivo no corriente', 100 - v.p, 'n'], ['Pasivo corriente', v.p, 'p']]]], { alto: 180 }) + tx('FM = ' + v.a + ' − ' + v.p + ' = <b>' + G.num(f) + '</b>. ' + (f > 0 ? 'Parte del activo corriente se paga con financiación permanente.' : f < 0 ? 'Parte del activo no corriente se financia a corto plazo.' : 'El activo corriente iguala al pasivo corriente.') + ' Empresa inventada con un activo de 100.'); });
const reparto = G.jugar('Pruébalo: reparte 8.000 € de beneficio', { d: ['Dividendo acordado', 0, 8000, 500, 2000, e] }, v => G.cascada('Patrimonio neto, con uno inicial inventado de 20.000 €', [['PN inicial', 20000], ['Resultado', 8000], ['Dividendo', -v.d], ['PN final', 0, 'total']], { u: '€', menos: 'c', total: 'n' }) + tx('A reservas van <b>' + e(8000 - v.d) + '</b>. El beneficio sigue siendo 8.000 €: el dividendo no es un gasto.'));
const ventaActivo = G.jugar('Pruébalo: vende la máquina', { p: ['Precio neto de venta', 4000, 14000, 500, 10000, e] }, v => G.barras('', [['Precio neto', v.p, 'c'], ['Valor contable', 8000, 'a'], [v.p < 8000 ? 'Pérdida' : 'Ganancia', Math.abs(v.p - 8000), v.p < 8000 ? 'g' : 'n']], { u: '€', max: 14000 }) + tx('A resultados solo va la diferencia, no todo el precio.'));
const intereses = G.jugar('Pruébalo: el interés crece con el tiempo', { p: ['Principal', 1000, 10000, 500, 4000, e], r: ['Tipo anual', 1, 15, 1, 9, pc], m: ['Meses', 0, 12, 1, 3] }, v => { const i = v.p * v.r / 100 * v.m / 12; return G.partido('Lo que se paga al vencimiento', [['Principal (no es gasto)', v.p, 'p'], ['Intereses (gasto)', i, 'g']], { u: '€' }) + tx('Interés = ' + G.num(v.p) + ' × ' + v.r + ' % × ' + v.m + ' / 12 = <b>' + e(i) + '</b>.'); });
const consumo = G.jugar('Pruébalo: ¿cuánto se ha consumido?', { i: ['Existencias iniciales', 0, 30000, 1000, 10000, e], c: ['Compras netas', 30000, 90000, 1000, 70000, e], f: ['Existencias finales', 0, 30000, 1000, 12000, e] }, v => G.columnas('', [['Lo que había para vender', [['Iniciales', v.i, 'a'], ['Compras', v.c, 'x']]], ['En qué ha acabado', [['Finales', v.f, 'a'], ['Consumo (CMV)', v.i + v.c - v.f, 'g']]]], { u: '€', alto: 170 }) + tx('Las dos columnas miden lo mismo: CMV = <b>' + e(v.i + v.c - v.f) + '</b>.'));
const variacion = G.jugar('Pruébalo: el almacén sube o baja', { d: ['Ef − Ei', -1500, 1500, 100, 300, x => G.signo(x, '€')] }, v => G.barras('Ventas 9.000 € y compras 5.400 €', [['Compras', 5400, 'x'], ['Consumo', 5400 - v.d, 'g'], ['Margen', 3600 + v.d, 'n']], { u: '€', max: 9000 }) + tx(v.d > 0 ? 'Queda más stock: se consume menos de lo comprado.' : v.d < 0 ? 'Queda menos stock: se consume también parte de lo que había.' : 'El stock no cambia: se consume lo comprado.'));
const margen = G.jugar('Pruébalo: vender más no es ganar más', { v: ['Ventas del segundo año', 60, 200, 5, 120], b: ['EBITDA del segundo año', 0, 50, 1, 18] }, v => G.barras('EBITDA', [['Primer año', 20, 'n'], ['Segundo año', v.b, 'n']], { max: 50 }) + G.barras('Margen EBITDA', [['Primer año', 20, 'x', '20 %'], ['Segundo año', 100 * v.b / v.v, 'x', G.num(100 * v.b / v.v, 1) + ' %']], { max: 85 }) + tx('Primer año: ventas 100 y EBITDA 20.'));
const veces = (titulo, A, B, tA, tB, nota) => G.jugar(titulo, { a: A, b: B }, v => G.barras('', [[A[0], v.a, tA], [B[0], v.b, tB]], { u: '€' }) + tx('Cociente: <b>' + G.num(v.a / v.b) + ' veces</b>. ' + nota));
const deuda = veces('Pruébalo: deuda entre EBITDA', ['Deuda', 0, 1000000, 50000, 600000, e], ['EBITDA anual', 50000, 500000, 10000, 200000, e], 'p', 'n', 'Compara tamaños; no dice en cuántos años se pagará.');
const cobertura = veces('Pruébalo: cobertura de intereses', ['BAII', 0, 60000, 1000, 30000, e], ['Intereses', 5000, 30000, 1000, 10000, e], 'n', 'g', 'Cuanto más bajo, menos margen queda para pagar intereses.');
const nopat = G.jugar('Pruébalo: NOPAT y beneficio neto', { b: ['BAII', 40000, 150000, 5000, 100000, e], f: ['Gasto financiero neto', 0, 40000, 5000, 20000, e], t: ['Tipo impositivo', 0, 40, 5, 25, pc] }, v => { const q = 1 - v.t / 100; return G.barras('', [['BAII', v.b, 'x'], ['NOPAT', v.b * q, 'n'], ['BAI', v.b - v.f, 'x'], ['Beneficio neto', (v.b - v.f) * q, 'n']], { u: '€', max: 150000 }) + tx('El gasto financiero cambia el beneficio neto, pero no el NOPAT.'); });

return { operaciones, prestamo, inversion, amortizar, posiciones, trayectorias, adquisicion, valorContable, vnr, valorUso, costeAmortizado, fondo, reparto, ventaActivo, intereses, consumo, variacion, margen, deuda, cobertura, nopat, balance, relojes, amortizacion, existencias, resultados, descuento, mapa, siglas, pyg, cuotas };
})();
