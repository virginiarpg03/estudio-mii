/* Una entrada por asignatura. «archivos» se cargan en orden desde datos/<id>/.
   privados: archivos que no se publican (datos/<id>/privado/). Solo se buscan al abrir la web en el ordenador.
   color: tono intenso que se lea sobre blanco. icono: dibujo de js/iconos.js. siglas: 2 o 3 letras, que salen si no hay dibujo.
   enObras: true mientras no se pueda publicar: solo sale en el ordenador. evaluacion: «Cómo se evalúa», en HTML, según la guía docente.
   simulacro.puntos: lo que suma cada respuesta; mal: 'opciones' resta 1/(n - 1) y nada en los problemas. Si no se sabe con seguridad, dilo en simulacro.supuesto y en trabajo/<id>.md. */
ASIGNATURA({
  id: 'df', nombre: 'Dirección Financiera', corto: 'Finanzas', siglas: 'DF', icono: 'billete', color: '#3f51c4',
  descripcion: 'Contabilidad, cuentas anuales, ratios, financiación, coste de capital y análisis de noticias financieras.',
  archivos: ['comun.js', 'comun3.js', 'comun4.js', 'comun5.js', 'comun6.js', 'examenes.js', 't1.js', 't2.js', 't3.js', 't4.js', 't5.js', 't6.js', 'noticias.js', 'guia.js', 'portada.js'],
  privados: ['privado/t1.js', 'privado/t2.js', 'privado/t3.js', 'privado/t4.js', 'privado/t5.js', 'privado/t6.js', 'privado/examenes.js'],
  evaluacion: `<p>Todo es obligatorio y cada parte tiene su propia nota mínima. No basta con que la media salga aprobada.</p>
    <table><thead><tr><th>Parte</th><th>Peso</th><th>Nota mínima</th></tr></thead><tbody><tr><td>Primera prueba (PE1), 10 de noviembre de 2026</td><td>25 %</td><td>4</td></tr><tr><td>Segunda prueba (PE2), 25 de enero de 2027</td><td>35 %</td><td>4</td></tr><tr><td>Competición en el simulador GMC, en grupo</td><td>30 %</td><td>6</td></tr><tr><td>Trabajo ligado al simulador</td><td>10 %</td><td>6</td></tr></tbody></table>
    <p>En lugar de las dos pruebas se puede hacer un examen final, que vale el 60 % y pide un 5. Las fechas son el 25 de enero y el 24 de junio de 2027. Quien no llegue al mínimo de los exámenes tendrá un 4,5 en el acta.</p>
    <p>La competición no se puede recuperar. El trabajo, sí, en la convocatoria de julio.</p>
    <p>Los datos son de la presentación de la asignatura del curso 2026-27. No dice qué temas entran en cada prueba: pregúntalo en clase.</p>`,
  simulacro: { preguntas: 20, minutos: 30, puntos: { bien: 1, mal: 0, blanco: 0 }, problemas: true,
    supuesto: 'La presentación de la asignatura no dice cuántas preguntas tiene el examen ni cuánto resta un fallo. Ajusta aquí las preguntas, el tiempo y la penalización.' }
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
ASIGNATURA({
  id: 'ac', nombre: 'Automatización y Control', corto: 'Control', siglas: 'AC', icono: 'regulador', color: '#0f766e',
  descripcion: 'Modelado de procesos, identificación y control. De momento, los Temas 2 y 3.',
  archivos: ['comun.js', 'comun3.js', 't2.js', 't3.js', 'portada.js'],
  privados: ['privado/t2.js', 'privado/t3.js'],
  evaluacion: `<p>La asignatura tiene dos módulos: Automatización y Control. Cada uno tiene su prueba y su nota mínima.</p>
    <table><thead><tr><th>Parte</th><th>Peso</th><th>Nota mínima</th></tr></thead><tbody><tr><td>Primera prueba: Automatización</td><td>30 %</td><td>3</td></tr><tr><td>Segunda prueba: Control</td><td>60 %</td><td>3</td></tr><tr><td>Pruebas cortas</td><td>10 %</td><td>No tiene</td></tr></tbody></table>
    <p>También hay una evaluación global con todo el temario. Vale el 100 % y pide un 5. La recuperación es en julio y también pide un 5.</p>
    <p>Los datos son de la presentación de la asignatura del curso 2026-27. No da la fecha de la evaluación global ni el formato del examen.</p>`,
  simulacro: { preguntas: 15, minutos: 30, puntos: { bien: 1, mal: 0, blanco: 0 }, problemas: true,
    supuesto: 'Los exámenes de otros años son de problemas, en papel o con Simulink, y no de tipo test. Usa este simulacro para repasar la teoría. El número de preguntas y el tiempo son una suposición.' }
});
