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

/* Cascada de la cuenta de resultados y reparto del beneficio */
const pyg = v => { const cmv = 0.4 * v, mb = v - cmv, ebitda = mb - 2000, baii = ebitda - 1000, bai = baii - 500, imp = Math.max(0, 0.25 * bai), bn = bai - imp;
  return { ebitda, baii, bai, imp, bn, filas: [['Ventas', 0, v], ['Coste de ventas', v, mb, 1], ['Margen bruto', 0, mb], ['Otros gastos operativos', mb, ebitda, 1], ['EBITDA', 0, ebitda], ['Amortización', ebitda, baii, 1], ['BAII (EBIT)', 0, baii], ['Intereses', baii, bai, 1], ['BAI (EBT)', 0, bai], ['Impuesto', bai, bn, 1], ['Resultado neto', 0, bn]] }; };
function resultados(el, E) {
  let v = 10000, d = 25;
  const pinta = foco => { const r = pyg(v), min = Math.min(0, r.bn), x = q => 100 * (q - min) / (v - min), div = Math.max(0, r.bn) * d / 100;
    el.innerHTML = `<h3>Pruébalo: baja peldaño a peldaño hasta el beneficio</h3><label>Ventas del ejemplo: ${eur(E, v)}<input type="range" data-r="v" min="5000" max="15000" step="1000" value="${v}" aria-label="Ventas del ejemplo"></label>
      <p>En rosa, lo que se resta; en azul, el resultado de cada escalón; en verde, el resultado neto si es positivo. Las barras de resultado parten de cero y, si hay pérdidas, se quedan a la izquierda de esa línea.</p>
      <div class="cascada" role="img" aria-label="${r.filas.map(([t, a, b, g]) => `${t}: ${eur(E, g ? b - a : b)}`).join('; ')}">${r.filas.map(([t, a, b, g], i) => `<div class="${g ? 'resta' : 'tot'} ${!g && b < 0 ? 'neg' : ''} ${i === 10 ? 'fin' : ''}"><span>${t}</span><span class="pista-b"><i style="left:${x(Math.min(a, b))}%;width:${Math.max(0.6, x(Math.max(a, b)) - x(Math.min(a, b)))}%"></i><u style="left:${x(0)}%"></u></span><b>${g ? (a - b ? '−' + eur(E, a - b) : '0 €') : eur(E, b)}</b></div>`).join('')}</div>
      <p aria-live="polite"><b>${r.bn < 0 ? 'Pérdida neta' : 'Beneficio neto'}: ${eur(E, r.bn)}.</b> EBITDA ${eur(E, r.ebitda)} → BAII ${eur(E, r.baii)} → BAI ${eur(E, r.bai)} → resultado neto ${eur(E, r.bn)}.</p>
      <h3>Dividendos y reservas: el destino del beneficio</h3><p>El reparto está fuera de la cascada de gastos. No cambia el beneficio neto que acabas de calcular.</p>
      ${r.bn > 0 ? `<label>Propuesta didáctica de dividendos: ${d} % del beneficio<input type="range" data-r="d" min="0" max="100" step="5" value="${d}" aria-label="Porcentaje del beneficio destinado a dividendos"></label>
      <div class="reparto" role="img" aria-label="Dividendos ${eur(E, div)}; retenido para reservas ${eur(E, r.bn - div)}"><div class="tono-p" style="width:${d}%"></div><div class="tono-n" style="width:${100 - d}%"></div></div>
      ${cifras([['Dividendos propuestos', eur(E, div)], ['Retenido para reservas', eur(E, r.bn - div)], ['Beneficio neto (no cambia)', eur(E, r.bn)]])}` : '<p>En este supuesto no hay beneficio positivo del ejercicio que repartir. Se muestra la pérdida, sin simular una distribución.</p>'}
      <p>Es una propuesta simplificada de aplicación íntegra del beneficio, sin pérdidas previas ni otros destinos. Un reparto real requiere el acuerdo correspondiente y cumplir sus límites. No supone un pago inmediato ni dinero reservado en bancos.</p>
      <p>Supuesto sin otros ingresos, deterioros ni ajustes: coste de ventas del 40 %, otros gastos operativos de 2.000 €, amortización de 1.000 € e intereses de 500 €, que son todo el resultado financiero. Impuesto didáctico: 25 % del BAI positivo; con pérdidas no se simulan impuestos diferidos. El EBITDA es una medida alternativa: hay que revisar la definición y conciliación utilizada por cada empresa. No es un flujo de caja.</p>`;
    el.querySelectorAll('[data-r]').forEach(i => i.oninput = () => { if (i.dataset.r === 'v') v = +i.value; else d = +i.value; pinta(i.dataset.r); });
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

return { balance, relojes, amortizacion, existencias, resultados, descuento, mapa, siglas, pyg, cuotas };
})();
