/* Dibujo de la página de inicio: un depósito con su lazo de control. Colores de las lecciones: azul agua, verde salida medida, morado modelo y controlador, amarillo referencia. */
globalThis.PORTADA?.({
  id: 'ac', titulo: 'Un depósito que se controla solo',
  texto: 'El sensor mide el nivel, el controlador decide y la válvula abre o cierra. Todo el Tema 2 está en este dibujo. Toca una parte para ir a su lección.',
  enlaces: [['Controlador', 'act2-inicio'], ['Válvula', 'act2-valvula'], ['Tubería', 'act2-tuberia'], ['Depósito', 'act2-deposito'], ['Sensor y plano', 'act2-planos'], ['Respuesta', 'act2-id63'], ['Modelo', 'act2-porp']],
  svg: ir => { const et = (x, y, w, t) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="26" rx="7" fill="#17303a" stroke="none"/><text x="${x}" y="${y + 17.5}" fill="#fff" stroke="none">${t}</text>`, a = (n, d) => `<a href="${ir(n)}">${d}</a>`;
    return `<svg viewBox="0 0 760 322" stroke="#17303a" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" font-size="14" font-weight="600" text-anchor="middle" role="group" aria-label="Lazo de control de un depósito: controlador, válvula, tubería, depósito, sensor, respuesta y modelo">
    <path class="hilo" d="M356 60H222M108 84v50M394 178h46V60h-26" stroke-dasharray="7 6" fill="none"/>
    ${a('act2-tuberia', `<path d="M10 160h278v22H10z" fill="#b9ccfb"/>${et(196, 196, 78, 'Tubería')}`)}
    ${a('act2-valvula', `<path d="M84 154l48 34v-34l-48 34zM108 171v-24M90 147a18 15 0 0 1 36 0z" fill="#e3e9fd"/>${et(108, 208, 76, 'Válvula')}`)}
    ${a('act2-deposito', `<path d="M262 190h132v88H262z" fill="#b9ccfb" stroke="none"/><path d="M288 160v30" stroke="#b9ccfb" stroke-width="16"/><path d="M262 132v146h132V132" fill="none" stroke-width="3"/><path d="M394 262h62" stroke="#b9ccfb" stroke-width="13"/><path d="M256 176h144" stroke="#b58900" stroke-width="2.500" stroke-dasharray="6 5"/>${et(328, 286, 88, 'Depósito')}`)}
    ${a('act2-inicio', `<rect x="74" y="28" width="148" height="56" rx="10" fill="#efe4fb"/><text x="148" y="61" fill="#17303a" stroke="none">Controlador</text>`)}
    ${a('act2-planos', `<circle cx="386" cy="60" r="28" fill="#dbf3e5"/><text x="386" y="65" fill="#17303a" stroke="none">LT</text>${et(386, 98, 72, 'Sensor')}`)}
    ${a('act2-id63', `<rect x="512" y="22" width="224" height="124" rx="12" fill="#fff"/><path d="M536 40v84h180" fill="none"/><path d="M536 122h22c12-52 40-68 150-68" fill="none" stroke="#2e9a6b" stroke-width="4"/><path d="M536 80h52v42" fill="none" stroke="#9a55d0" stroke-dasharray="5 5"/>${et(664, 88, 92, 'Respuesta')}`)}
    ${a('act2-porp', `<rect x="512" y="178" width="224" height="100" rx="12" fill="#efe4fb"/><text x="606" y="214" fill="#17303a" stroke="none">kp</text><path d="M568 224h76"/><text x="606" y="246" fill="#17303a" stroke="none">tp·s + 1</text><text x="678" y="230" fill="#17303a" stroke="none">e⁻ᵀˢ</text>${et(624, 286, 80, 'Modelo')}`)}
    <path class="hilo" d="M624 150v22M618 165l6 7 6-7" fill="none"/></svg>`; }
});
