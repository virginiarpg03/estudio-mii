/* Dibujo de la página de inicio: el balance como una balanza. Los colores son los de las lecciones: azul activo, verde patrimonio neto y morado pasivo. */
globalThis.PORTADA?.({
  id: 'df', titulo: 'La empresa siempre está en equilibrio',
  texto: 'Lo que tiene pesa lo mismo que lo que debe más lo que es de sus dueños. Toca una parte del dibujo para ir a su lección.',
  enlaces: [['Inmovilizado', 't2-amortizacion'], ['Existencias', 't2-consumo'], ['Tesorería', 't1-devengo-caja'], ['Beneficio', 't1-resultados'], ['Patrimonio neto', 't1-elementos-reconocimiento'], ['Pasivo', 't1-balance-cuentas']],
  svg: ir => { const et = (x, y, w, t) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="26" rx="7" fill="#26305c" stroke="none"/><text x="${x}" y="${y + 17.500}" fill="#fff" stroke="none">${t}</text>`, a = (n, d) => `<a href="${ir(n)}">${d}</a>`;
    return `<svg viewBox="0 0 760 322" stroke="#26305c" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" font-size="14" font-weight="600" text-anchor="middle" role="group" aria-label="Una balanza en equilibrio: a un lado el activo y al otro el patrimonio neto y el pasivo">
    <path d="M330 306h100l-14-16h-72z" fill="#fff"/><path d="M350 290l30-66 30 66z" fill="#dfe5fb"/><path d="M80 224h600" stroke-width="6"/><path d="M195 224v-14M565 224v-14" stroke-width="5"/><path d="M371 262h18M371 270h18"/>
    <path d="M40 200h310l-12 11H52zM410 200h310l-12 11H422z" fill="#fff"/>
    ${a('t2-amortizacion', `<path d="M56 200v-64l28 18v-18l28 18v-18l28 18v46z" fill="#c9d3f8"/><path d="M120 146v-46h13v54z" fill="#e9edfb"/><path d="M68 170h12v12H68zM92 170h12v12H92zM116 170h12v12h-12z" fill="#fff"/>${et(98, 62, 112, 'Inmovilizado')}<path class="hilo" d="M98 88v44"/>`)}
    ${a('t2-consumo', `<path d="M162 162h38v38h-38zM202 162h38v38h-38zM182 124h38v38h-38z" fill="#dde4fc"/><path d="M176 162v12h10v-12M216 162v12h10v-12M196 124v12h10v-12" fill="#fff"/>${et(204, 28, 98, 'Existencias')}<path class="hilo" d="M201 54v66"/>`)}
    ${a('t1-devengo-caja', `<g fill="#c9d3f8"><path d="M256 172h76v28h-76z"/><path d="M262 144h76v28h-76z"/><path d="M256 116h76v28h-76z"/></g><g fill="#fff"><circle cx="294" cy="186" r="8"/><circle cx="300" cy="158" r="8"/><circle cx="294" cy="130" r="8"/></g>${et(300, 62, 88, 'Tesorería')}<path class="hilo" d="M298 88v24"/>`)}
    ${a('t1-resultados', `<path d="M438 30h104v50H438z" fill="#bfe6cd"/><circle cx="490" cy="55" r="14" fill="#fff"/><path d="M495 49.500a7 7 0 1 0 0 11M482 53.500h9M482 57h8M448 40h8M524 70h8" stroke-width="1.600" fill="none"/>${et(596, 42, 86, 'Beneficio')}<path d="M490 84v16M484 95l6 7 6-7" fill="none"/>`)}
    ${a('t1-elementos-reconocimiento', `<path d="M424 108h136v92H424z" fill="#d3ecdd"/><text x="492" y="150" fill="#17203a" stroke="none">Patrimonio</text><text x="492" y="169" fill="#17203a" stroke="none">neto</text>`)}
    ${a('t1-balance-cuentas', `<path d="M570 108h136v92H570z" fill="#e4d9f6"/><text x="638" y="159" fill="#17203a" stroke="none">Pasivo</text>`)}
    <g fill="#17203a" stroke="none"><text x="195" y="256">Activo: lo que tiene</text><text x="565" y="256">De dónde ha salido el dinero</text></g></svg>`; }
});
