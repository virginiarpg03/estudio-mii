/* Una entrada por asignatura. «archivos» se cargan en orden desde datos/<id>/.
   privados: archivos que no se publican (datos/<id>/privado/). Solo se buscan al abrir la web en el ordenador.
   color: tono intenso que se lea sobre blanco. icono: dibujo de js/iconos.js. siglas: 2 o 3 letras, que salen si no hay dibujo.
   simulacro.puntos: lo que suma cada respuesta. Si no se sabe con seguridad, dilo en simulacro.supuesto y en trabajo/<id>.md. */
ASIGNATURA({
  id: 'df', nombre: 'Dirección Financiera', corto: 'Finanzas', siglas: 'DF', icono: 'billete', color: '#3f51c4',
  descripcion: 'Contabilidad, cuentas anuales y análisis de noticias financieras.',
  archivos: ['comun.js', 't1.js', 't2.js', 'noticias.js', 'guia.js', 'portada.js'],
  privados: ['privado/t1.js', 'privado/t2.js'],
  pendiente: 'los temas que vayan después del Tema 2',
  simulacro: { preguntas: 20, minutos: 30, puntos: { bien: 1, mal: 0, blanco: 0 }, problemas: true,
    supuesto: 'No tenemos confirmado cómo es el examen ni cuánto resta un fallo. Ajusta aquí las preguntas, el tiempo y la penalización.' }
});
