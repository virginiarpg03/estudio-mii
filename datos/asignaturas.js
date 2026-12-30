/* Una entrada por asignatura. «archivos» se cargan en orden desde datos/<id>/.
   privados: archivos que no se publican (datos/<id>/privado/). Solo se buscan al abrir la web en el ordenador.
   color: tono intenso que se lea sobre blanco. icono: dibujo de js/iconos.js. siglas: 2 o 3 letras, que salen si no hay dibujo.
   enObras: true mientras no se pueda publicar: solo sale en el ordenador. evaluacion: «Cómo se evalúa», en HTML, según la guía docente.
   simulacro.puntos: lo que suma cada respuesta; mal: 'opciones' resta 1/(n - 1) y nada en los problemas. Si no se sabe con seguridad, dilo en simulacro.supuesto y en trabajo/<id>.md. */
ASIGNATURA({
  id: 'df', nombre: 'Dirección Financiera', corto: 'Finanzas', siglas: 'DF', icono: 'billete', color: '#3f51c4',
  descripcion: 'Contabilidad, cuentas anuales y análisis de noticias financieras.',
  archivos: ['comun.js', 'comun3.js', 'examenes.js', 't1.js', 't2.js', 't3.js', 'noticias.js', 'guia.js', 'portada.js'],
  privados: ['privado/t1.js', 'privado/t2.js', 'privado/t3.js', 'privado/examenes.js'],
  pendiente: 'los temas que vayan después del Tema 3',
  simulacro: { preguntas: 20, minutos: 30, puntos: { bien: 1, mal: 0, blanco: 0 }, problemas: true,
    supuesto: 'No tenemos confirmado cómo es el examen ni cuánto resta un fallo. Ajusta aquí las preguntas, el tiempo y la penalización.' }
});
ASIGNATURA({
  id: 'mot', nombre: 'Máquinas y Motores Térmicos', corto: 'Motores', siglas: 'MT', icono: 'llama', color: '#b3202c',
  descripcion: 'Fundamentos, motores alternativos y turbomáquinas térmicas.',
  archivos: ['comun.js', 'comun2.js', 'comun3.js', 't1.js', 't2.js', 't3.js', 'portada.js'],
  privados: ['privado/t1.js', 'privado/t2.js', 'privado/t3.js', 'privado/examenes.js'],
  evaluacion: `<p>Hay dos pruebas de evaluación continua y cada una vale la mitad de la nota. La primera entra de los Temas 1 y 2, y la segunda de los Temas 1 y 3, así que <b>el Tema 1 cae en las dos</b>.</p>
    <table><thead><tr><th>Parte</th><th>Peso</th><th>Nota mínima</th></tr></thead><tbody><tr><td>Teoría, tipo test</td><td>2/3</td><td>3</td></tr><tr><td>Problemas, tipo test</td><td>1/3</td><td>3</td></tr></tbody></table>
    <p>En cada prueba hace falta al menos un 4. La media puede subir un 5 % si sacas 5 o más en las dos, y hasta un 10 % por la participación en clase. En el examen final y en el extraordinario entra todo y hace falta un 5.</p>
    <p>Los pesos y mínimos son de la guía docente 2026-27.</p>`,
  simulacro: { preguntas: 20, minutos: 20, puntos: { bien: 1, mal: 'opciones', blanco: 0 }, problemas: false,
    supuesto: 'Imita la parte de teoría. Las 20 preguntas, los 20 minutos y lo que resta un fallo son los de una prueba de 2020. La guía docente de este curso no los da: confírmalos con el profesor.' }
});
