/* ICONOS: dibujos de línea propios, en una rejilla de 24 x 24. Toman el color del texto que los rodea.
   ICONO('billete') devuelve el SVG. Para una asignatura nueva, añade aquí su dibujo y pon su nombre en «icono», en datos/asignaturas.js. */
(() => {
const D = {
  // Asignaturas
  billete: '<g transform="rotate(-9 12 12)" stroke="#1d3a5f" stroke-width="1"><rect x="3.500" y="3.500" width="19" height="11" rx="1.200" fill="#8fd0a8"/><rect x="1.500" y="8" width="21" height="12.500" rx="1.200" fill="#d8f2e1"/><path d="M4 10.500h2.500M4 18h2.500M17.500 10.500H20M17.500 18H20" stroke-width="1.300"/><path d="M14.600 11.700a3.200 3.200 0 1 0 0 5.100M8.300 13.500h4.200M8.300 15.200h3.600" stroke-width="1.500"/></g>',
  // Secciones y formas de estudiar
  inicio: '<path d="M4 11l8-7 8 7v9h-5.500v-6h-5v6H4z"/>',
  leccion: '<path d="M12 6.500C9.500 4.500 6.500 4.300 3 5v14c3.500-.7 6.500-.5 9 1.500 2.500-2 5.500-2.200 9-1.500V5c-3.500-.7-6.500-.5-9 1.500zM12 6.500v14"/>',
  temario: '<path d="M8.500 6H20M8.500 12H20M8.500 18H20M4 6h.5M4 12h.5M4 18h.5"/>',
  resumen: '<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h4"/>',
  guia: '<circle cx="12" cy="12" r="9"/><path d="M15.500 8.500l-2 5-5 2 2-5z"/>',
  definicion: '<path d="M3 18l4.500-12L12 18M4.500 14h6"/><circle cx="17" cy="15" r="3"/><path d="M20 12v6"/>',
  problema: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8.500 7h7M8.500 12h.5M12 12h.5M15.500 12h.5M8.500 16.500h.5M12 16.500h.5M15.500 16.500h.5"/>',
  noticia: '<path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2h-1M7.500 9h6M7.500 12.500h6M7.500 16h3"/>',
  tarjetas: '<rect x="7" y="3.500" width="13" height="13" rx="2"/><path d="M4 8v10.500a2 2 0 0 0 2 2h10"/>',
  diferenciar: '<path d="M12 4v16M8 20h8M5 7h14M5 7l-3 6.500h6zM19 7l-3 6.500h6zM2 13.500a3 3 0 0 0 6 0M16 13.500a3 3 0 0 0 6 0"/>',
  test: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12.500l3 3 5.500-6.500"/>',
  examen: '<path d="M9 4H6v17h12V4h-3M9 3h6v3.500H9zM9 12l1.500 1.500L13 11M9 17h6"/>',
  progreso: '<path d="M4 20h16M7 20v-6M12 20V9M17 20V4"/>',
  buscar: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>',
  // Acciones
  repasar: '<path d="M4.500 12a7.500 7.500 0 1 0 2.500-5.600L4.500 8.700M4.500 4v4.700h4.700"/>',
  empezar: '<path d="M8 5l11 7-11 7z"/>',
  asignaturas: '<path d="M4 8h15M15.500 4.500L19 8l-3.500 3.500M20 16H5M8.500 12.500L5 16l3.500 3.500"/>',
  flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  tema: '<path d="M12 3l9 5-9 5-9-5zM3 12.500l9 5 9-5M3 17l9 5 9-5"/>',
  actividad: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
  copia: '<path d="M12 4v11M7.500 11l4.500 4.500 4.500-4.500M4 20h16"/>',
  hecha: '<path d="M5 12.500l4.500 4.500L19 7.500"/>'
};
window.ICONO = n => D[n] ? `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${D[n]}</svg>` : '';
})();
