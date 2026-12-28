/* Dibujo de la página de inicio: el viaje de 100 unidades de energía. Colores de las lecciones: amarillo combustible, rosa calor, morado trabajo, verde calor aprovechado y azul lo que se pierde. */
globalThis.PORTADA?.({
  id: 'mot', titulo: 'El viaje de la energía del combustible',
  texto: 'De cada 100 unidades de combustible, un motor convierte una parte en trabajo. El resto es calor: se aprovecha o se va por la chimenea. Toca una parte para ir a su lección.',
  enlaces: [['Combustible', 'mt1-emisiones'], ['Combustión', 'mt1-dosado'], ['Motor', 'mt1-tipos-motor'], ['Trabajo', 'mt1-potencia'], ['Calor aprovechado', 'mt1-calor'], ['Máquinas', 'mt1-tipos-maquina']],
  svg: ir => { const et = (x, y, w, t) => `<rect x="${x - w / 2}" y="${y}" width="${w}" height="26" rx="7" fill="#3a2530" stroke="none"/><text x="${x}" y="${y + 17.5}" fill="#fff" stroke="none">${t}</text>`, a = (n, d) => `<a href="${ir(n)}">${d}</a>`;
    return `<svg viewBox="0 0 760 322" stroke="#3a2530" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" font-size="14" font-weight="600" text-anchor="middle" role="group" aria-label="La energía del combustible entra en un motor y se reparte en trabajo, calor aprovechado y chimenea">
    ${a('mt1-emisiones', `<path d="M36 116h72v120H36zM36 116c0-14 72-14 72 0M52 106V92h22v12" fill="#f8efb5"/><path d="M72 146c14 18 20 26 20 38a20 20 0 0 1-40 0c0-12 6-20 20-38z" fill="#fff"/>${et(72, 48, 104, 'Combustible')}<path class="hilo" d="M66 74v14"/>`)}
    ${a('mt1-dosado', `<path d="M108 136h112v100H108z" fill="#f8efb5"/><path d="M220 126h64v120h-64z" fill="#f6dbe4"/><path d="M252 150c20 24 24 34 24 48a24 24 0 0 1-48 0c0-10 6-16 11-24 3 7 7 9 9 9 3-10 0-20 4-33z" fill="#c2527a"/><path d="M252 196c8 9 10 14 10 19a10 10 0 0 1-20 0c0-5 3-10 10-19z" fill="#f8efb5"/><text x="164" y="191" fill="#17203a" stroke="none">100</text>${et(252, 48, 100, 'Combustión')}<path class="hilo" d="M252 74v48"/>`)}
    ${a('mt1-potencia', `<path d="M440 126c80 0 80-54 150-54h54V56l44 34-44 34v-14h-54c-70 0-70 54-150 54z" fill="#e2d6f5"/><text x="606" y="96" fill="#17203a" stroke="none">Trabajo 38</text>`)}
    ${a('mt1-calor', `<path d="M440 164h206v-13l42 38-42 38v-13H440z" fill="#cfead8"/><text x="566" y="194" fill="#17203a" stroke="none">Calor aprovechado 50</text>`)}
    <path d="M440 214c70 0 70 48 140 48h64v-12l30 20-30 20v-12h-64c-80 0-80-52-140-52z" fill="#dce4fb"/>
    ${a('mt1-tipos-motor', `<path d="M284 136h40v100h-40z" fill="#f6dbe4"/><path d="M324 116h116v140H324z" fill="#edeff5"/><path d="M382 142l7 1 3 9 9 4 8-5 9 9-5 8 4 9 9 3v13l-9 3-4 9 5 8-9 9-8-5-9 4-3 9h-13l-3-9-9-4-8 5-9-9 5-8-4-9-9-3v-13l9-3 4-9-5-8 9-9 8 5 9-4 3-9z" fill="#fff"/><path d="M382 170a17 17 0 1 0 .1 0z" fill="#e2d6f5"/>${et(382, 48, 64, 'Motor')}<path class="hilo" d="M382 74v38"/>`)}
    ${a('mt1-tipos-maquina', `<path d="M352 256h60v12h-60z" fill="#c9cedb"/>${et(382, 282, 88, 'Máquinas')}`)}
    <text x="606" y="308" fill="#17203a" stroke="none">Chimenea 12</text></svg>`; }
});
