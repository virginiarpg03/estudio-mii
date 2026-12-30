/* Máquinas y Motores Térmicos. Tema 2. Textos, preguntas y cuentas propios a partir de las diapositivas.
   Las páginas que se citan son las impresas. Figuras y simuladores: comun2.js. Lo que viene de exámenes y problemas de clase: privado/t2.js. */
(() => {
const r = String.raw, L = [], P = [];
const D = d => `Diapositivas T2, p. ${d}`;
/* Pregunta de una respuesta: cada opción es [texto, por qué falla]; la correcta no lleva porqué */
const una = (id, nivel, texto, ops, explica, fuente, mas) => ({ id: 'mot-t2-' + id, tipo: 'una', nivel, texto, opciones: ops.map(o => o[0]), correcta: ops.findIndex(o => !o[1]), porque: ops.map(o => o[1] || ''), explica: `<p>${explica}</p>`, ...(fuente && { fuente }), ...mas });
const num = (id, nivel, texto, valor, unidad, calc, explica, fuente, mas) => ({ id: 'mot-t2-' + id, tipo: 'num', nivel, texto, valor, unidad, calc, explica: `<p>${explica}</p>`, ...(fuente && { fuente }), ...mas });
const test = (leccion, ...q) => P.push(...q.map(x => ({ ...x, leccion })));

/* ---------- 1. Cómo funciona ---------- */
L.push({ id: 'mt2-funciona', titulo: 'Cómo funciona un motor alternativo', minutos: 14, bloque: 'Cómo funciona', fuente: D('4 a 9'),
  objetivo: 'Explicar cómo la presión de los gases acaba en un eje que gira y nombrar las piezas que lo hacen posible.',
  pasos: [
    { id: 'mt2-funciona-manivela', titulo: 'Del vaivén al giro', fuente: D(4), html: r`
      <p>En un motor de combustión interna alternativo, o <b>MCIA</b>, los gases calientes empujan un pistón dentro de un cilindro. La <b>biela</b> y la <b>manivela</b> convierten ese vaivén en el giro del cigüeñal.</p>
      ${MOT.manivela}
      <h3>Trabaja por tandas</h3>
      <p>Cada cilindro solo empuja durante una parte del ciclo; el resto del tiempo lo arrastra el eje. Por eso se ponen <b>varios cilindros</b> desfasados: cuando uno no empuja, empuja otro y el giro es más regular.</p>
      <h3>Dos trabajos en cada ciclo</h3>
      <p>El <b>ciclo de trabajo</b> comprime, quema y expande. El de <b>renovación de la carga</b> saca los gases quemados y mete carga nueva. Además, el cilindro no es adiabático: hay que refrigerarlo.</p>`,
      confusion: 'Un motor alternativo no suele tratarse como adiabático, y una turbina sí. En el cilindro, los gases calientes están mucho tiempo en contacto con paredes refrigeradas.',
      comprueba: una('c1', 1, '¿Por qué casi todos los motores alternativos llevan varios cilindros?', [['Para que el par sea más regular.', 0], ['Para que el flujo de gas sea continuo en cada cilindro.', 'Cada cilindro sigue trabajando por tandas.'], ['Para no tener que refrigerarlos.', 'Todos hay que refrigerarlos.']], 'Un solo cilindro empuja durante una fracción del ciclo. Con varios desfasados, los empujes se reparten a lo largo del giro.') },
    { id: 'mt2-funciona-trabajo', titulo: 'Presión por volumen', fuente: D(5), montar: MOT.fuerza, html: r`
      <p>Al avanzar el pistón una distancia pequeña dx, la fuerza de los gases hace un trabajo:</p>
      <p>\[ dW = F\,dx = p\,A_p\,dx = p\,dV \]</p>
      <p>A<sub>p</sub> es el área del pistón. El área por lo que avanza es el volumen que barre.</p>
      <h3>¿Qué presión?</h3>
      <p>La que cuenta es la <b>diferencia</b> entre las dos caras del pistón: la del cilindro menos la del cárter, que es el espacio donde gira el cigüeñal.</p>
      <h3>Con números</h3>
      <p>Un pistón de 80 mm tiene 50,3 cm² de área. Con 12 bar recibe unos 6 kN. Si recorre 80 mm, da 483 J.</p>`,
      comprueba: num('c2', 2, 'La diferencia de presión media entre las dos caras de un pistón es de 10 bar y el volumen barrido en la carrera, 0,5 litros. ¿Qué trabajo hace?', 500, 'J', () => 10e5 * .5e-3, 'W = Δp · V = 10 · 10⁵ Pa · 0,5 · 10⁻³ m³ = 500 J.') },
    { id: 'mt2-funciona-indicador', titulo: 'El diagrama del indicador', fuente: D(6), html: r`
      <p>El <b>diagrama del indicador</b> dibuja la presión medida dentro del cilindro frente al volumen. Como dW = p dV, el <b>área encerrada es trabajo</b>.</p>
      ${MOT.dosLazos}
      <h3>Dos volúmenes</h3>
      <p>El <b>volumen de la cámara de combustión</b>, V<sub>C</sub>, es el que queda con el pistón arriba del todo. La <b>cilindrada unitaria</b>, V<sub>D</sub>, es el que barre el pistón entre sus dos extremos.</p>
      <p>Esos extremos son los puntos muertos: el superior, <b>PMS</b>, con el volumen mínimo; y el inferior, <b>PMI</b>, con el máximo.</p>
      <h3>Dos lazos</h3>
      <p>El lazo grande es el de trabajo y se recorre en el sentido de las agujas del reloj: da trabajo. El pequeño es el de renovación. En un motor de aspiración natural se recorre al revés y <b>consume</b> trabajo.</p>`,
      comprueba: una('c3', 2, 'En un diagrama p-V, el lazo de renovación de un motor de aspiración natural se hace más ancho. ¿Qué significa?', [['Que el motor da más trabajo en cada ciclo.', 'Ese lazo se recorre al revés: resta.'], ['Que ha subido la cilindrada.', 'La cilindrada es la distancia horizontal, no la vertical.'], ['Que cuesta más renovar la carga.', 0]], 'El área de ese lazo es el trabajo que se gasta en sacar los gases y meter carga nueva.') },
    { id: 'mt2-funciona-piezas', titulo: 'Las piezas', fuente: D('8 y 9'), montar: MOT.piezas, html: r`
      <p>Se agrupan en cuatro, según la tarea que hacen.</p>
      <table><tr><th>Grupo</th><th>Piezas</th><th>Tarea</th></tr><tr><td>Cadena cinemática</td><td>Pistón, segmentos, bulón, biela, cigüeñal</td><td>Convertir presión en giro</td></tr><tr><td>Distribución</td><td>Colectores, válvulas, árbol de levas</td><td>Dejar entrar y salir los gases</td></tr><tr><td>Estructura</td><td>Bloque y culata</td><td>Sujetar y cerrar los cilindros</td></tr><tr><td>Auxiliares</td><td>Bombas, alternador, ventilador</td><td>Mantener el motor en marcha</td></tr></table>
      <h3>Combustión y control</h3>
      <p>La <b>bujía</b> da la chispa en los motores que la necesitan. Los <b>inyectores</b> dosifican el combustible. La <b>ECU</b> es la centralita electrónica: decide cuánto se inyecta y cuándo se enciende.</p>`,
      confusion: 'Los segmentos y el bulón van montados en el pistón, pero son piezas aparte. Lo que forma parte del pistón es el agujero donde entra el bulón.',
      comprueba: una('c4', 1, '¿Qué pieza mueve las válvulas en el momento justo?', [['El bulón.', 'Une el pistón con la biela.'], ['El árbol de levas.', 0], ['El colector de admisión.', 'Reparte el aire entre los cilindros.'], ['El volante de inercia.', 'Regulariza el giro del cigüeñal.']], 'El árbol de levas gira unido al cigüeñal y cada leva abre su válvula en el ángulo previsto.') },
    { id: 'mt2-funciona-usos', titulo: 'Para qué se usan', fuente: D(7), html: r`
      <p>Van de 100 W a 80 MW, con el mismo principio en una desbrozadora y en un barco. Los mejores llegan a un rendimiento del <b>52 %</b>.</p>
      <div class="esquema"><div class="tono-c"><b>Combustible líquido</b><strong>Mucha autonomía</strong><p>Guarda mucha energía en poco espacio.</p></div><div class="tono-p"><b>Potencia específica</b><strong>Elevada</strong><p>Mucha potencia por kilo de motor.</p></div><div class="tono-n"><b>Carga parcial</b><strong>Cambia poco</strong><p>El rendimiento aguanta bien fuera del punto de diseño.</p></div></div>
      <h3>Con quién compiten</h3>
      <p>Con la turbina de gas en potencias altas, y con el motor eléctrico, la pila de combustible o el aire comprimido en las bajas.</p>
      <h3>Lo que tienen pendiente</h3>
      <p>Emiten CO₂, contaminantes y ruido, y dependen casi siempre de combustibles fósiles. Los combustibles renovables y sintéticos buscan arreglar lo último.</p>`,
      comprueba: una('c5', 2, '¿Por qué un motor alternativo encaja bien en un coche, que casi nunca va a plena potencia?', [['Porque a carga parcial deja de consumir combustible por completo.', 'Consume menos, pero consume.'], ['Porque su rendimiento cambia poco fuera del punto de diseño.', 0], ['Porque siempre trabaja al 52 %.', 'Ese valor es de los mejores motores grandes.']], 'Una turbina de gas pierde mucho rendimiento a carga parcial. El motor alternativo aguanta mejor.') }],
  cierre: ['Los gases empujan el pistón, y la biela y el cigüeñal convierten el vaivén en giro.', 'El trabajo es la presión por el volumen barrido: dW = p dV.', 'En el diagrama del indicador, el lazo grande da trabajo y el de renovación, en aspiración natural, lo consume.', 'Cadena cinemática, distribución, estructura y auxiliares son los cuatro grupos de piezas.'] });
test('mt2-funciona',
  una('q1', 1, '¿Qué representa el área del diagrama del indicador?', [['El calor que suelta el combustible en un ciclo.', 'El calor no se ve directamente en un diagrama p-V.'], ['El trabajo del ciclo en un cilindro.', 0], ['La potencia en el eje.', 'Faltan el régimen y las pérdidas mecánicas.'], ['El volumen de la cámara.', 'Ese se lee en el eje horizontal.']], 'Es la integral de p dV a lo largo del ciclo.', D('5 y 6')),
  una('q2', 2, '¿Qué presión se usa para calcular el trabajo sobre el pistón?', [['Solo la del cilindro, porque la otra cara no recibe nada.', 'En la otra cara también hay presión.'], ['La del cilindro más la del cárter.', 'Empujan en sentidos contrarios.'], ['La del cilindro menos la del cárter.', 0]], 'Los gases empujan por arriba y el aire del cárter, por abajo. Cuenta la diferencia.', D(5)),
  una('q3', 1, 'El pistón está en el punto muerto superior. ¿Qué volumen queda encima?', [['La cilindrada unitaria.', 'Es lo que barre el pistón hasta el PMI.'], ['El de la cámara de combustión.', 0], ['La suma de los dos.', 'Eso es con el pistón en el PMI.']], 'En el PMS el volumen es el mínimo, V_C.', D(6)),
  una('q4', 2, '¿Cuál de estas piezas pertenece a la distribución?', [['La biela.', 'Es de la cadena cinemática.'], ['El alternador.', 'Es un auxiliar.'], ['El árbol de levas.', 0], ['El bloque.', 'Es la estructura.']], 'La distribución controla el paso de los gases: colectores, válvulas y árbol de levas.', D('8 y 9')),
  una('q5', 2, '¿Qué afirmación sobre un MCIA es falsa?', [['Trabaja con flujo discontinuo.', 'Es verdad: cada cilindro trabaja por tandas.'], ['Se puede tratar como adiabático.', 0], ['Puede quemar combustibles líquidos.', 'Es verdad, y de ahí su autonomía.'], ['Tiene un ciclo de trabajo y otro de renovación.', 'Es verdad.']], 'Las paredes están refrigeradas y se llevan una parte importante de la energía.', D('4 y 7')),
  num('q6', 2, 'Un pistón tiene 100 mm de diámetro y la diferencia de presión es de 60 bar. ¿Qué fuerza recibe, en kN?', 47.1, 'kN', () => 60e5 * Math.PI * .1 ** 2 / 4 / 1000, 'A = π · 0,1² / 4 = 7,854 · 10⁻³ m². F = 60 · 10⁵ · 7,854 · 10⁻³ = 47.124 N, casi cinco toneladas.', D(5)));

/* ---------- 2. Cuatro tiempos ---------- */
L.push({ id: 'mt2-tiempos', titulo: 'El ciclo de cuatro tiempos', minutos: 13, bloque: 'Cómo funciona', fuente: D('18 a 20'),
  objetivo: 'Seguir las cuatro carreras en el diagrama y explicar por qué las válvulas y la chispa se adelantan o se retrasan.',
  pasos: [
    { id: 'mt2-tiempos-carreras', titulo: 'Cuatro carreras', fuente: D(18), montar: MOT.motor4, html: r`
      <p>Un motor de <b>cuatro tiempos</b> completa su ciclo en cuatro carreras del pistón. Son <b>dos vueltas</b> de cigüeñal, 720°.</p>
      <div class="esquema flujo"><div class="tono-a"><b>1.ª vuelta</b><strong>Admisión</strong><p>Baja.</p></div><div class="tono-a"><b>1.ª vuelta</b><strong>Compresión</strong><p>Sube.</p></div><div class="tono-g"><b>2.ª vuelta</b><strong>Expansión</strong><p>Baja.</p></div><div class="tono-g"><b>2.ª vuelta</b><strong>Escape</strong><p>Sube.</p></div></div>
      <p>Solo la expansión da trabajo. En las otras tres, el pistón se mueve gracias a los demás cilindros o a la inercia del volante.</p>
      <p>El árbol de levas gira a la mitad que el cigüeñal: cada válvula se abre una vez cada dos vueltas.</p>
      <p>En el diagrama que acompaña al motor, la escala de presión está apretada por arriba para que se vea el lazo de renovación.</p>`,
      comprueba: num('c6', 1, 'Un motor de cuatro tiempos y cuatro cilindros gira a 3.000 rpm. ¿Cuántas combustiones hay en un segundo, contando todos los cilindros?', 100, 'combustiones/s', () => 3000 / 60 / 2 * 4, '3.000 rpm son 50 vueltas por segundo, es decir, 25 ciclos por cilindro. Con cuatro cilindros, 100.') },
    { id: 'mt2-tiempos-valvulas', titulo: 'Las válvulas no esperan', fuente: D(19), html: r`
      <p>En el ciclo teórico, las válvulas se abren y se cierran en los puntos muertos. En el real no puede ser así: tardan en moverse y los gases tienen inercia.</p>
      ${MOT.reales}
      <table><tr><th>Siglas</th><th>Qué pasa</th><th>Para qué</th></tr><tr><td>AAA</td><td>La admisión abre antes del PMS</td><td>Que ya esté abierta cuando el pistón aspire</td></tr><tr><td>RCA</td><td>La admisión cierra después del PMI</td><td>Que siga entrando carga por inercia</td></tr><tr><td>AAE</td><td>El escape abre antes del PMI</td><td>Que los gases salgan solos por su presión</td></tr><tr><td>RCE</td><td>El escape cierra después del PMS</td><td>Que salga el máximo de gases quemados</td></tr></table>
      <p>La primera letra dice si es avance o retraso; la segunda, si abre o cierra; la tercera, si es admisión o escape.</p>`,
      confusion: 'AAE y RCE son del escape, y ocurren en puntos muertos distintos: abre cerca del PMI y cierra cerca del PMS.',
      comprueba: una('c7', 2, '¿Por qué el escape se abre antes de que el pistón llegue abajo?', [['Para que empiece a entrar la carga nueva.', 'La admisión todavía está cerrada.'], ['Para que el gas salga solo por su presión.', 0], ['Para alargar la expansión.', 'Al contrario: la acorta un poco.']], 'Se pierde un poco de trabajo al final de la expansión y se gana mucho después: el pistón no tiene que empujar tanto gas.') },
    { id: 'mt2-tiempos-cruce', titulo: 'El cruce de válvulas', fuente: D(19), montar: MOT.distribucion, html: r`
      <p>Alrededor del PMS de final de escape, las dos válvulas están abiertas a la vez. Es el <b>cruce de válvulas</b> y dura AAA + RCE.</p>
      <h3>Cuánto dura cada cosa</h3>
      <p>La admisión está abierta 180° más su avance y su retraso. Con AAA = 16° y RCA = 50° son 246°. El escape, igual: 180° + AAE + RCE.</p>
      <h3>Lo malo del cruce</h3>
      <p>Parte de la carga nueva puede irse directa al escape: es el <b>cortocircuito</b>. Si la carga lleva combustible, se pierde sin quemar. También pueden volver gases quemados hacia la admisión.</p>`,
      comprueba: num('c8', 2, 'Un motor tiene AAA = 12°, RCA = 48°, AAE = 45° y RCE = 18°. ¿Cuántos grados dura el cruce de válvulas?', 30, '°', () => 12 + 18, 'El cruce empieza cuando abre la admisión y acaba cuando cierra el escape: 12 + 18 = 30°.') },
    { id: 'mt2-tiempos-angulo', titulo: 'La presión según el giro', fuente: D('19 y 20'), montar: MOT.pAlfa, html: r`
      <p>El <b>diagrama p-α</b> dibuja la presión frente al ángulo de cigüeñal. El cero se pone en el PMS de la combustión, así que el ciclo va de −360° a 360°.</p>
      <h3>Por qué se enciende antes</h3>
      <p>Quemar la mezcla lleva tiempo. Si la chispa saltara en el PMS, la presión máxima llegaría con el pistón ya bajando. Se enciende <b>antes del PMS</b> para que el máximo caiga poco después.</p>
      <h3>Dos curvas</h3>
      <p>Sin combustión, la presión sube y baja de forma casi simétrica. La diferencia con la curva real empieza unos grados después de la chispa. De ahí se saca la <b>fracción quemada</b>, que va de 0 a 1.</p>
      <p>Las curvas del simulador salen de un modelo propio y sencillo: enseñan la tendencia, no un motor concreto.</p>`,
      confusion: 'La combustión de un cuatro tiempos empieza en la carrera de compresión, no en la de expansión.',
      comprueba: una('c9', 2, '¿Qué pasa si se adelanta demasiado el encendido?', [['La presión frena al pistón, que todavía sube.', 0], ['La presión máxima llega muy tarde.', 'Eso pasa si se retrasa.'], ['Se queda mucha mezcla sin quemar en el escape.', 'Hay más tiempo para quemarla, no menos.']], 'El gas ya quemado se opone al pistón en el final de la compresión. Además, la presión máxima crece mucho.') }],
  cierre: ['Cuatro carreras son dos vueltas de cigüeñal y un solo ciclo de trabajo.', 'La admisión abre antes del PMS y cierra después del PMI; el escape abre antes del PMI y cierra después del PMS.', 'El cruce de válvulas dura AAA + RCE y puede provocar cortocircuito.', 'La chispa salta antes del PMS para que la presión máxima llegue poco después.'] });
test('mt2-tiempos',
  una('q7', 1, '¿Cuántas vueltas de cigüeñal necesita un ciclo de cuatro tiempos?', [['Una.', 'Es lo que necesita un dos tiempos.'], ['Dos.', 0], ['Cuatro.', 'Son cuatro carreras; cada vuelta tiene dos.']], 'Cuatro carreras de 180° son 720°, dos vueltas.', D(18)),
  una('q8', 2, '¿Qué indica RCA = 50°?', [['Que la admisión cierra 50° antes del PMI.', 'La R es de retraso.'], ['Que el escape cierra 50° después del PMS.', 'Eso sería RCE.'], ['Que la admisión cierra 50° después del PMI.', 0], ['Que la admisión abre 50° después del PMS.', 'La C es de cierre.']], 'Retraso al cierre de la admisión: el pistón ya sube y todavía entra carga por inercia.', D(19)),
  una('q9', 2, '¿Durante qué carreras están abiertas a la vez las dos válvulas?', [['Al final del escape y al principio de la admisión.', 0], ['Al final de la compresión y al principio de la expansión.', 'Ahí están las dos cerradas.'], ['Al final de la expansión y al principio del escape.', 'Solo está abierta la de escape.']], 'El cruce rodea al PMS que separa el escape de la admisión.', D(19)),
  num('q10', 2, 'AAA = 10°, RCA = 55°, AAE = 50° y RCE = 12°. ¿Cuántos grados está abierta la válvula de admisión?', 245, '°', () => 180 + 10 + 55, '180° de carrera, 10° de avance y 55° de retraso: 245°.', D(19)),
  una('q11', 1, 'En el diagrama p-α, ¿dónde se pone el cero?', [['En el PMI de la admisión.', 'El origen se toma en la combustión.'], ['En el PMS de la combustión.', 0], ['En el momento de la chispa.', 'La chispa cambia de sitio según el régimen y la carga.']], 'Así la compresión queda en ángulos negativos y la expansión, en positivos.', D(20)),
  una('q12', 3, 'Si sube el régimen y la combustión tarda lo mismo en milisegundos, ¿qué hay que hacer con la chispa?', [['Retrasarla.', 'Entonces el máximo llegaría todavía más tarde.'], ['Dejarla igual.', 'Los mismos milisegundos son ahora más grados.'], ['Adelantarla.', 0]], 'A más régimen, el cigüeñal gira más grados en el mismo tiempo. Es una deducción propia: las diapositivas solo dicen que se enciende antes del PMS.', D(20)),
  una('q13', 2, '¿Qué es el cortocircuito en un motor de cuatro tiempos?', [['Un fallo eléctrico de la bujía.', 'Aquí se habla de los gases.'], ['La carga nueva que se va directa al escape.', 0], ['El gas que pasa del cilindro al cárter.', 'Eso son fugas por los segmentos.'], ['El calor que pasa a la culata.', 'Eso es refrigeración.']], 'Ocurre en el cruce, con las dos válvulas abiertas.', D(19)));

/* ---------- 3. MEP ---------- */
L.push({ id: 'mt2-mep', titulo: 'Encendido por chispa', minutos: 16, bloque: 'Combustión', fuente: D('11 a 15'),
  objetivo: 'Explicar cómo arde la mezcla en un motor de encendido provocado, cómo se regula y qué es el picado.',
  pasos: [
    { id: 'mt2-mep-clases', titulo: 'Dos familias', fuente: D('11 y 12'), html: r`
      <p>La primera división de los motores alternativos es <b>cómo empieza la combustión</b>. En los <b>MEP</b>, de encendido provocado, la inicia una chispa. En los <b>MEC</b>, de encendido por compresión, el combustible arde solo al entrar en aire muy caliente.</p>
      ${MOT.arbol}
      <h3>Los otros criterios</h3>
      <p>También se clasifican por <b>ciclo de trabajo</b> (dos o cuatro tiempos), por <b>refrigeración</b> (aire o agua), por <b>presión de admisión</b> (aspiración natural o sobrealimentados) y por <b>disposición de los cilindros</b>.</p>
      <h3>Lo que se pide a la combustión</h3>
      <p>Que sea completa, rápida y en el momento justo, sin golpes de presión y con pocas emisiones.</p>`,
      confusion: 'Inyectar dentro del cilindro no convierte un motor en MEC. Hay motores de gasolina con inyección directa, y siguen necesitando la chispa.',
      comprueba: una('c10', 2, 'Un motor inyecta gasolina dentro del cilindro durante la admisión y lleva bujía. ¿Qué es?', [['Un MEC de inyección directa.', 'La combustión la inicia una chispa.'], ['Un MEP estratificado.', 'Para estratificar se inyecta en la compresión.'], ['Un MEP de carga homogénea.', 0]], 'Al inyectar pronto, la gasolina tiene toda la admisión y la compresión para repartirse por igual.') },
    { id: 'mt2-mep-llama', titulo: 'Una llama que avanza', fuente: D(13), montar: MOT.llama, html: r`
      <p>En el MEP, el combustible y el aire ya están mezclados cuando salta la chispa. Es combustión <b>premezclada</b>.</p>
      <p>Desde la bujía avanza un frente fino que separa los gases quemados de la mezcla fresca. Es una <b>deflagración</b>: va por debajo de la velocidad del sonido. La presión es casi la misma a los dos lados; la temperatura, muy distinta.</p>
      <h3>Qué la empuja</h3>
      <p>El calor y las partículas activas pasan del frente a la capa de al lado y la encienden. La <b>turbulencia</b> arruga el frente y lo acelera.</p>
      <h3>Qué combustible quiere</h3>
      <p>Ligeros y volátiles, que se mezclen bien: gasolina, gas natural, GLP o etanol. Como la mezcla se quema poco a poco, la presión sube de forma <b>suave</b>.</p>`,
      comprueba: una('c11', 1, '¿Qué cambia mucho al cruzar el frente de llama de una deflagración?', [['La temperatura.', 0], ['La presión.', 'Es casi igual a los dos lados.'], ['Las dos por igual.', 'La presión apenas cambia.']], 'La deflagración es subsónica: la presión tiene tiempo de igualarse en toda la cámara.') },
    { id: 'mt2-mep-homogenea', titulo: 'Carga homogénea', fuente: D(14), html: r`
      <p>La mezcla es igual en todo el cilindro. Se prepara en el conducto de admisión, con inyección a baja presión o carburador, o dentro del cilindro si se inyecta durante la admisión.</p>
      <h3>Con qué dosado</h3>
      <p>Para que la llama avance, el dosado relativo tiene que estar cerca de 1. Con <b>catalizador de tres vías</b> se trabaja en <b>FR = 1</b>. Sin él, entre 0,8 y 1,15.</p>
      ${GRAF.linea('Dónde puede trabajar', { x: [.5, 1.4, 'Dosado relativo FR'], y: [0, 1, ''], sin: true, series: [['Zona útil sin catalizador', 'c', [[.5, .02], [.8, .02], [.8, .8], [1.15, .8], [1.15, .02], [1.4, .02]]], ['Con catalizador de tres vías', 'n', [[1, 0], [1, .95]]]] })}
      <h3>Cómo se baja la potencia</h3>
      <p>El dosado no se puede tocar mucho, así que se mete <b>menos cantidad de la misma mezcla</b>. Una <b>mariposa</b> estrangula la admisión. Es la regulación <b>cuantitativa</b>.</p>`,
      comprueba: una('c12', 2, 'Sueltas el acelerador de un coche de gasolina de carga homogénea. ¿Qué cambia en el cilindro?', [['Entra el mismo aire con menos gasolina.', 'La mezcla quedaría demasiado pobre para la llama.'], ['Entra menos mezcla, con el mismo dosado.', 0], ['Entra más aire con la misma gasolina.', 'Eso empobrecería la mezcla.']], 'La mariposa se cierra y pasa menos aire. La inyección baja en la misma proporción.') },
    { id: 'mt2-mep-estratificada', titulo: 'Carga estratificada', fuente: D(14), montar: MOT.mezcla, html: r`
      <p>Aquí se inyecta <b>al final de la compresión</b>. El pistón tiene la cabeza tallada para llevar el chorro hacia la bujía.</p>
      <p>Junto a la bujía queda una mezcla casi estequiométrica, que arde bien. Alrededor hay sobre todo aire. En el conjunto, la mezcla es <b>pobre</b>.</p>
      <h3>Qué se gana</h3>
      <p>La potencia se baja con menos combustible y el <b>mismo aire</b>: regulación <b>cualitativa</b>. Como la mariposa queda abierta, cuesta menos llenar el cilindro.</p>
      <h3>Dónde se usa</h3>
      <p>A <b>cargas y regímenes bajos</b>. El combustible tiene poco tiempo para evaporarse y aparecen partículas. Con GLP o gas natural se reduce ese problema.</p>`,
      confusion: 'Cuantitativa cambia la cantidad de mezcla. Cualitativa cambia su composición, es decir, el dosado.',
      comprueba: una('c13', 2, '¿Por qué arde una mezcla estratificada si en conjunto es muy pobre?', [['Porque la chispa es más potente y la enciende toda a la vez.', 'La clave está en la mezcla que rodea a la bujía.'], ['Porque el combustible se autoinflama.', 'Sigue siendo encendido por chispa.'], ['Porque junto a la bujía el dosado es casi 1.', 0]], 'La llama nace donde la mezcla es buena. Lo pobre es la media de toda la cámara.') },
    { id: 'mt2-mep-picado', titulo: 'El picado', fuente: D(15), montar: MOT.picado, html: r`
      <p>Mientras la llama avanza, comprime y calienta la mezcla que queda por quemar. Si esa mezcla <b>arde sola</b> antes de que llegue la llama, hay <b>picado</b>.</p>
      <p>Arde casi toda de golpe. Salen ondas de choque que chocan contra las paredes: se oye un ruido metálico y se dañan el pistón y la culata por el calor.</p>
      <h3>Es una carrera</h3>
      <p>Hay picado si el <b>tiempo de retraso</b> de la mezcla es menor que lo que tarda la llama en llegar. Más presión y más temperatura acortan ese retraso.</p>
      <h3>El octano</h3>
      <p>Un combustible con más <b>número de octano</b> tiene mayor temperatura de autoinflamación y más retraso. Aguanta más compresión sin picar. No lleva más energía por eso.</p>
      <p>El simulador calcula el retraso con una correlación de laboratorio que no sale en las diapositivas. Sirve para ver tendencias.</p>`,
      confusion: 'Picado y encendido normal no se distinguen por la chispa: en los dos salta. Se distinguen por cómo arde la última parte de la mezcla.',
      comprueba: una('c14', 2, 'Un motor de gasolina pica. ¿Qué lo empeora?', [['Usar gasolina de más octano.', 'Alarga el retraso y ayuda a evitarlo.'], ['Subir la relación de compresión.', 0], ['Enfriar el aire de admisión.', 'Baja la temperatura y ayuda a evitarlo.']], 'Con más compresión, la mezcla final está más caliente y a más presión, y se inflama antes.') }],
  cierre: ['En el MEP la chispa inicia un frente de llama subsónico en una mezcla ya preparada.', 'Homogénea: dosado casi fijo y regulación cuantitativa con mariposa.', 'Estratificada: buena mezcla junto a la bujía, pobre en conjunto, y regulación cualitativa.', 'Hay picado cuando la última mezcla se autoinflama antes de que llegue la llama.', 'Más octano significa más resistencia al picado, no más energía.'] });
test('mt2-mep',
  una('q14', 1, '¿Qué inicia la combustión en un MEP?', [['La temperatura del aire comprimido.', 'Eso ocurre en el MEC.'], ['Una chispa.', 0], ['La inyección del combustible.', 'La mezcla ya está dentro y no arde hasta la chispa.']], 'P de provocado: la enciende una bujía.', D('11 y 13')),
  una('q15', 2, 'Un MEP lleva catalizador de tres vías. ¿Con qué dosado relativo trabaja?', [['FR = 0,5.', 'Demasiado pobre para una carga homogénea.'], ['Entre 0,8 y 1,15, a elegir.', 'Ese margen es para motores sin ese catalizador.'], ['FR = 1.', 0], ['FR = 1,3.', 'Es demasiado rico: sobraría combustible.']], 'El catalizador de tres vías necesita la mezcla estequiométrica para funcionar.', D(14)),
  una('q16', 2, '¿Cuál es la regulación propia de la carga homogénea?', [['Cualitativa: cambia el dosado con el mismo aire.', 'Es la de la estratificada y el MEC.'], ['Cuantitativa: cambia la cantidad de mezcla.', 0], ['Por régimen: cambia solo la velocidad de giro.', 'El régimen depende de la carga, no la regula.']], 'La mariposa estrangula la admisión y el dosado se mantiene.', D(14)),
  una('q17', 3, 'Un motor de gasolina puede trabajar en homogénea o en estratificada. ¿Cuándo le conviene la estratificada?', [['A plena carga y régimen alto.', 'Hace falta todo el aire para quemar mucho combustible, y no hay tiempo de estratificar.'], ['A carga baja y régimen bajo.', 0], ['Siempre que lleve catalizador de tres vías.', 'Ese catalizador pide mezcla estequiométrica.']], 'A poca carga evita estrangular la admisión, y a régimen bajo hay tiempo para preparar la nube de mezcla.', D(14)),
  una('q18', 2, '¿Dónde empieza el picado?', [['En la mezcla que la llama aún no ha quemado.', 0], ['En los gases ya quemados que rodean a la bujía.', 'Ya no tienen combustible.'], ['En la bujía, antes de la chispa.', 'El picado aparece con la llama ya en marcha.'], ['En el colector de admisión.', 'Ocurre dentro del cilindro.']], 'La mezcla final se comprime y se calienta por el avance de la llama y acaba ardiendo sola.', D(15)),
  una('q19', 2, '¿Qué indica un número de octano más alto?', [['Más energía por kilo de combustible.', 'El octano no mide el poder calorífico.'], ['Que arde solo con más facilidad.', 'Es al revés.'], ['Más resistencia a la autoinflamación.', 0]], 'Tiene más temperatura de autoinflamación y más tiempo de retraso.', D(15)),
  una('q20', 2, '¿Qué efecto tiene la turbulencia en la llama de un MEP?', [['La apaga.', 'La ayuda a avanzar.'], ['La acelera.', 0], ['La vuelve supersónica.', 'Sigue siendo una deflagración.']], 'Arruga el frente y lleva calor y partículas activas a la mezcla fresca.', D(13)),
  una('q21', 1, '¿Qué combustible es propio de un MEP?', [['Gasóleo.', 'Es del MEC.'], ['Biodiésel.', 'Sustituye al gasóleo en el MEC.'], ['Gas natural.', 0]], 'El MEP quiere combustibles ligeros que se mezclen bien con el aire y resistan la autoinflamación.', D('13 y 16')));

/* ---------- 4. MEC ---------- */
L.push({ id: 'mt2-mec', titulo: 'Encendido por compresión', minutos: 12, bloque: 'Combustión', fuente: D('16 y 17'),
  objetivo: 'Describir la combustión de un diésel en sus tres fases y compararla con la de un motor de gasolina.',
  pasos: [
    { id: 'mt2-mec-aire', titulo: 'Se comprime solo aire', fuente: D(16), html: r`
      <p>En el MEC entra y se comprime <b>solo aire</b>. Queda tan caliente que, al inyectar el combustible al final de la compresión, este se <b>autoinflama</b>. No hace falta bujía.</p>
      <div class="esquema flujo"><div class="tono-a"><b>Admisión</b><strong>Aire</strong><p>Sin estrangular.</p></div><div class="tono-g"><b>Compresión</b><strong>Aire muy caliente</strong><p>Por encima de la autoinflamación.</p></div><div class="tono-c"><b>Inyección</b><strong>A alta presión</strong><p>Gotas muy finas.</p></div><div class="tono-g"><b>Combustión</b><strong>Arde sin chispa</strong><p>Primero lo ya mezclado.</p></div></div>
      <h3>Qué combustible quiere</h3>
      <p>Uno que arda solo con facilidad: baja temperatura de autoinflamación. No hace falta que sea volátil. Se usan <b>gasóleo</b>, <b>biodiésel</b> y fuelóleo.</p>
      <h3>Cómo se mezcla a tiempo</h3>
      <p>El inyector lanza varios chorros a mucha presión, la cámara va tallada en el pistón y el aire gira en <b>torbellino</b>. Todo busca que el combustible encuentre aire.</p>`,
      confusion: 'El gasóleo se autoinflama antes que la gasolina, aunque sea menos volátil. Evaporarse con facilidad y arder solo son cosas distintas.',
      comprueba: una('c15', 1, '¿Qué se comprime en un motor diésel?', [['Aire y gasóleo mezclados.', 'Arderían antes de tiempo.'], ['Aire.', 0], ['Gasóleo.', 'Se inyecta al final de la compresión.']], 'El combustible entra después, cuando el aire ya está muy caliente.') },
    { id: 'mt2-mec-fases', titulo: 'Las tres fases', fuente: D(17), montar: MOT.fasesMEC, html: r`
      ${MOT.chorro}
      <h3>1. Retraso</h3>
      <p>Desde que empieza la inyección hasta que arde algo. El combustible se evapora y se mezcla.</p>
      <h3>2. Combustión premezclada</h3>
      <p>Arde <b>de golpe</b> todo lo que se mezcló durante el retraso. La presión sube muy deprisa: de ahí el ruido típico del diésel.</p>
      <h3>3. Combustión por difusión</h3>
      <p>El resto arde según va encontrando aire. Es más lenta y la marca la mezcla, no la química. Su final no se ve claro en la curva de presión.</p>
      <p>Cuanto más largo es el retraso, más combustible se acumula y más brusca es la segunda fase. En el simulador, la inyección empieza 12° antes del PMS.</p>`,
      comprueba: una('c16', 2, 'Se cambia a un combustible con más tiempo de retraso en un MEC. ¿Qué se nota?', [['Más ruido y una subida de presión más brusca.', 0], ['Una combustión más suave, silenciosa y progresiva.', 'Eso pasa si el retraso se acorta.'], ['Que desaparece la fase premezclada.', 'Al contrario: crece.']], 'Hay más combustible mezclado cuando empieza a arder, y se quema casi a la vez.') },
    { id: 'mt2-mec-comparar', titulo: 'MEP y MEC, cara a cara', fuente: D('12 a 17'), html: r`
      <table><tr><th></th><th>MEP homogéneo</th><th>MEC</th></tr><tr><td>Qué se comprime</td><td>Mezcla</td><td>Solo aire</td></tr><tr><td>Qué la enciende</td><td>Una chispa</td><td>El aire caliente</td></tr><tr><td>Cómo arde</td><td>Un frente de llama</td><td>Golpe inicial y difusión</td></tr><tr><td>Combustible</td><td>Volátil, difícil de autoinflamar</td><td>Fácil de autoinflamar</td></tr><tr><td>Regulación</td><td>Cuantitativa, con mariposa</td><td>Cualitativa, con el dosado</td></tr><tr><td>Relación de compresión</td><td>9 a 11</td><td>15 a 18</td></tr></table>
      <h3>Por qué el MEC comprime más</h3>
      <p>El MEP no puede: con más compresión pica. El MEC comprime solo aire, que no se inflama, y <b>necesita</b> mucha compresión para calentarlo.</p>
      <h3>Con números</h3>
      <p>Aire a 300 K comprimido sin pérdidas, con γ = 1,4: con relación 10 llega a 754 K; con 17, a 932 K. Es una cuenta propia, con T₂ = T₁ · r<sup>γ−1</sup>.</p>
      ${GRAF.barras('Temperatura al final de la compresión', [['Relación 10', 300 * 10 ** .4, 'c'], ['Relación 17', 300 * 17 ** .4, 'g']], { u: 'K', d: 0 })}`,
      confusion: 'La autoinflamación es lo que se busca en el MEC y lo que se evita en el MEP.',
      comprueba: una('c17', 2, '¿Por qué un MEC no tiene picado como el de un MEP?', [['Porque su presión es menor.', 'Suele ser mayor.'], ['Porque no hay mezcla esperando a una llama.', 0], ['Porque lleva un combustible de alto octano que resiste mejor.', 'Usa gasóleo, que se autoinflama con facilidad.']], 'El combustible entra al final y arde según se mezcla. No hay una gran masa de mezcla lista para inflamarse.') }],
  cierre: ['El MEC comprime solo aire e inyecta al final de la compresión.', 'Retraso, combustión premezclada y combustión por difusión, en ese orden.', 'Un retraso largo acumula combustible y hace la combustión más brusca y ruidosa.', 'El MEC regula con el dosado, sin estrangular el aire.'] });
test('mt2-mec',
  una('q22', 1, '¿Cuándo se inyecta el combustible en un MEC?', [['Durante la admisión.', 'Se inflamaría antes de tiempo.'], ['Al final de la compresión.', 0], ['A mitad de la expansión.', 'Sería demasiado tarde para aprovechar la presión.']], 'El aire ya está caliente y el combustible se autoinflama.', D('12 y 16')),
  una('q23', 2, '¿Qué marca la velocidad de la tercera fase de la combustión en un MEC?', [['Lo que tarda en saltar la chispa.', 'No hay chispa.'], ['El número de octano.', 'Es una propiedad de los combustibles de MEP.'], ['Lo deprisa que se mezclan combustible y aire.', 0], ['La velocidad de un frente de llama en una mezcla homogénea.', 'Eso es del MEP.']], 'Es combustión por difusión: arde lo que encuentra aire.', D(17)),
  una('q24', 2, '¿Qué fase es la responsable del ruido del diésel?', [['El retraso.', 'Todavía no arde casi nada.'], ['La premezclada.', 0], ['La difusión.', 'Es más lenta y suave.']], 'La presión sube de golpe al quemarse lo acumulado durante el retraso.', D('16 y 17')),
  una('q25', 2, '¿Qué propiedad necesita el combustible de un MEC?', [['Alta volatilidad.', 'Es propia del MEP.'], ['Alto número de octano.', 'Dificultaría la autoinflamación.'], ['Baja temperatura de autoinflamación.', 0]], 'Tiene que arder solo poco después de entrar en el aire caliente.', D(16)),
  una('q26', 2, '¿Cómo se reduce la potencia de un MEC?', [['Con menos combustible y casi el mismo aire.', 0], ['Con menos mezcla y el mismo dosado.', 'Es la regulación cuantitativa del MEP.'], ['Retrasando la chispa.', 'No hay chispa.'], ['Cerrando la mariposa de forma proporcional.', 'El MEC no la necesita para regular.']], 'Es una regulación cualitativa: baja el dosado.', D(16)),
  una('q27', 3, 'Un MEC inyecta una pequeña cantidad de combustible antes de la inyección principal. ¿Por qué reduce el ruido?', [['Porque baja la relación de compresión.', 'La relación de compresión es geométrica: no cambia.'], ['Porque calienta la cámara y acorta el retraso de la principal.', 0], ['Porque convierte la combustión en una llama premezclada completa.', 'Entonces el golpe sería mayor.']], 'Con menos retraso se acumula menos combustible. La inyección previa no sale en las diapositivas: se deduce de lo que dicen sobre el retraso.', D(17)));

/* ---------- 5. Dos tiempos y Wankel ---------- */
L.push({ id: 'mt2-dostiempos', titulo: 'Dos tiempos y Wankel', minutos: 13, bloque: 'Tipos de motor', fuente: D('21 a 24'),
  objetivo: 'Explicar cómo renuevan la carga un motor de dos tiempos y un Wankel, y cuántas combustiones dan por vuelta.',
  pasos: [
    { id: 'mt2-dostiempos-carter', titulo: 'El cárter hace de bomba', fuente: D(21), montar: MOT.dos, html: r`
      <p>Un motor de <b>dos tiempos</b> hace el ciclo en dos carreras: <b>una vuelta</b> de cigüeñal. No tiene carreras para la admisión ni para el escape. La carga nueva entra empujando a los gases quemados: es el <b>barrido</b>.</p>
      <h3>Barrido por cárter</h3>
      <p>Es el de los motores pequeños de gasolina. Al subir, el pistón aspira mezcla en el cárter. Al bajar, la comprime ahí abajo, y cuando descubre las <b>lumbreras</b> la mezcla pasa al cilindro.</p>
      <p>Las lumbreras son ventanas en la pared que abre y cierra el propio pistón. No hacen falta válvulas ni árbol de levas.</p>
      <h3>Lo bueno y lo malo</h3>
      <p>Es simple, barato y ligero. A cambio, parte de la mezcla se va por el escape sin quemar y el aceite, que va mezclado con la gasolina, se pierde.</p>`,
      confusion: 'Dos tiempos no significa dos vueltas. Son dos carreras, es decir, una vuelta.',
      comprueba: una('c18', 1, 'En un dos tiempos con barrido por cárter, ¿qué abre y cierra las lumbreras?', [['El árbol de levas.', 'No lo necesita.'], ['Un compresor de barrido.', 'El cárter hace ese trabajo, y solo mueve la mezcla.'], ['El pistón al moverse.', 0]], 'El pistón las tapa y las destapa al pasar por delante.') },
    { id: 'mt2-dostiempos-uniflujo', titulo: 'Los grandes: uniflujo', fuente: D(22), html: r`
      <p>Los motores de barcos muy grandes también son de dos tiempos, pero <b>MEC</b>. El aire entra por lumbreras abajo y los gases salen por una <b>válvula de escape</b> arriba. Todo va en el mismo sentido: barrido <b>uniflujo</b>.</p>
      <div class="esquema flujo"><div class="tono-g"><b>Expansión</b><strong>Combustión</strong><p>Todo cerrado.</p></div><div class="tono-g"><b>Abre la válvula</b><strong>Escape espontáneo</strong><p>El gas sale solo.</p></div><div class="tono-a"><b>Abren las lumbreras</b><strong>Barrido</strong><p>Entra aire a presión.</p></div><div class="tono-a"><b>Todo cerrado</b><strong>Compresión</strong><p>El pistón sube.</p></div></div>
      <h3>Quién mete el aire</h3>
      <p>Un <b>compresor de barrido</b> aparte. Así el cárter queda libre y puede llevar su aceite, como en un cuatro tiempos.</p>
      <h3>Por qué se pierde menos</h3>
      <p>Se barre solo con <b>aire</b>: el combustible se inyecta después, con todo cerrado. Si algo de aire se escapa, no se pierde combustible. Son muy grandes y lentos, y están entre los de mejor rendimiento.</p>`,
      comprueba: una('c19', 2, '¿Por qué el cortocircuito es peor en un dos tiempos pequeño de gasolina que en uno marino?', [['Porque gira más despacio y hay más tiempo para perderla.', 'Gira mucho más deprisa.'], ['Porque lo que se escapa lleva combustible.', 0], ['Porque tiene válvula de escape.', 'Es el marino el que la tiene.']], 'El pequeño barre con mezcla. El marino barre con aire e inyecta después.') },
    { id: 'mt2-dostiempos-diagrama', titulo: 'Su diagrama', fuente: D(23), html: r`
      <p>En el diagrama del indicador de un dos tiempos solo hay <b>un lazo</b>. La renovación ocurre cerca del PMI, sin una carrera de escape ni otra de admisión.</p>
      ${MOT.lazo2}
      <h3>El orden de las aperturas</h3>
      <p>Primero abre el escape, para que baje la presión. Después abre la admisión y empieza el barrido. Al subir el pistón, se cierran las dos cerca del PMI.</p>
      <h3>¿Y no cuesta trabajo?</h3>
      <p>Sí, pero no se ve en este diagrama. Lo gasta quien empuja la carga: el cárter o el compresor de barrido.</p>
      <p>Además, parte de la carrera se pierde en renovar la carga. Por eso no da el doble de potencia que un cuatro tiempos igual, aunque haga el doble de ciclos.</p>`,
      comprueba: una('c20', 2, '¿Por qué no aparece el lazo de renovación en un dos tiempos?', [['Porque trabaja siempre con los mismos gases y no los renueva.', 'La renueva en cada vuelta.'], ['Porque no hay carreras dedicadas a admitir y expulsar.', 0], ['Porque el barrido no gasta trabajo.', 'Lo gasta el cárter o el compresor.']], 'La renovación se hace alrededor del PMI, con el volumen casi parado.') },
    { id: 'mt2-dostiempos-wankel', titulo: 'El Wankel', fuente: D(24), montar: MOT.wankel, html: r`
      <p>El <b>Wankel</b> es un motor volumétrico <b>rotativo</b>. Un rotor de tres caras gira dentro de una carcasa con forma de ocho muy suave, una trocoide. Entre cada cara y la carcasa queda una cámara que crece y mengua.</p>
      <h3>Tres a uno</h3>
      <p>El eje da <b>tres vueltas</b> por cada una del rotor. Cada cara hace un ciclo completo de cuatro fases en una vuelta de rotor. Con tres caras sale <b>una combustión por vuelta de eje</b>.</p>
      <p>La relación 3:1 la impone un engranaje: una corona en el rotor rueda sobre un piñón <b>fijo</b> a la carcasa.</p>
      <h3>Lo demás</h3>
      <p>Admite y expulsa por lumbreras, sin válvulas. Al no tener pistones que suben y bajan, vibra poco.</p>`,
      confusion: 'Hace admisión, compresión, expansión y escape como un cuatro tiempos, pero da una combustión por vuelta de eje, como un dos tiempos de un cilindro.',
      comprueba: num('c21', 2, 'El eje de un Wankel de un rotor gira a 6.000 rpm. ¿A cuántas rpm gira el rotor?', 2000, 'rpm', () => 6000 / 3, 'El eje da tres vueltas por cada una del rotor: 6.000 / 3 = 2.000 rpm.') }],
  cierre: ['El dos tiempos hace el ciclo en una vuelta y renueva la carga por barrido.', 'Por cárter: motores pequeños, simples y ligeros, con pérdida de mezcla y aceite.', 'Uniflujo: MEC muy grandes y lentos, con válvula de escape y compresor de barrido.', 'Su diagrama del indicador no tiene lazo de renovación.', 'Wankel: tres vueltas de eje por una de rotor y una combustión por vuelta de eje.'] });
test('mt2-dostiempos',
  una('q28', 1, '¿Cuántas vueltas de cigüeñal dura el ciclo de un dos tiempos?', [['Media.', 'Eso es una sola carrera.'], ['Una.', 0], ['Dos.', 'Es lo que dura un cuatro tiempos.']], 'Dos carreras de 180° son una vuelta.', D('21 y 22')),
  una('q29', 2, '¿Qué característica es de un dos tiempos marino y no de uno de desbrozadora?', [['Las lumbreras de admisión.', 'Las tienen los dos.'], ['Hacer un ciclo por vuelta.', 'Lo hacen los dos.'], ['La válvula de escape en la culata.', 0]], 'El barrido uniflujo mete aire por abajo y saca los gases por una válvula arriba.', D(22)),
  una('q30', 2, 'En un dos tiempos, ¿qué se abre antes?', [['La admisión.', 'La presión del cilindro empujaría los gases hacia dentro.'], ['El escape.', 0], ['Las dos a la vez.', 'Primero hay que bajar la presión.']], 'Con el escape espontáneo baja la presión, y entonces puede entrar la carga nueva.', D('22 y 23')),
  una('q31', 2, '¿Por qué se pierde aceite en un dos tiempos con barrido por cárter?', [['Porque va mezclado con la carga.', 0], ['Porque no lleva segmentos.', 'Sí los lleva.'], ['Porque el compresor de barrido lo aspira del cárter.', 'Este tipo no tiene ese compresor.']], 'El cárter hace de bomba y no puede guardar aceite. El que va en la mezcla acaba en el escape.', D(21)),
  num('q32', 2, 'Un motor de dos tiempos y un cilindro gira a 6.000 rpm. ¿Cuántos ciclos hace por segundo?', 100, 'ciclos/s', () => 6000 / 60, '6.000 rpm son 100 vueltas por segundo, y hace un ciclo en cada vuelta.', D(21)),
  una('q33', 2, '¿Qué es cierto en un motor Wankel de un rotor?', [['Da tres combustiones por vuelta de eje.', 'Son tres por vuelta de rotor.'], ['Necesita válvulas y árbol de levas.', 'Usa lumbreras.'], ['Da una combustión por vuelta de eje.', 0], ['Es un motor de reacción.', 'Da trabajo en un eje.']], 'Tres caras y tres vueltas de eje por vuelta de rotor: sale una por vuelta de eje.', D(24)),
  una('q34', 3, 'Dos motores tienen la misma cilindrada, el mismo régimen y la misma presión media. Uno es 2T y el otro 4T. ¿Qué relación hay entre sus potencias?', [['El 2T da el doble.', 0], ['Dan lo mismo.', 'El 2T hace el doble de ciclos por segundo.'], ['El 4T da el doble.', 'Es al revés: hace la mitad de ciclos.']], 'Con la misma presión media, el doble de ciclos da el doble de potencia. En la práctica la presión media del 2T suele ser menor y no llega al doble.', D('21 y 47')));

/* ---------- 6. Sobrealimentación ---------- */
L.push({ id: 'mt2-aire', titulo: 'Sobrealimentación y postenfriado', minutos: 11, bloque: 'Tipos de motor', fuente: D('27 y 28'),
  objetivo: 'Explicar por qué comprimir el aire da más potencia y por qué conviene enfriarlo antes de que entre.',
  pasos: [
    { id: 'mt2-aire-masa', titulo: 'Más aire, más potencia', fuente: D(27), montar: MOT.soplado, html: r`
      <p>La potencia depende de cuánto combustible se quema, y para quemarlo hace falta aire. En el mismo cilindro cabe más masa si el aire entra <b>más denso</b>.</p>
      <div class="esquema"><div class="tono-a"><b>Aspiración natural</b><strong>Presión menor que la ambiente</strong><p>El pistón aspira. Responde al momento.</p></div><div class="tono-a"><b>Sobrealimentado</b><strong>Presión mayor que la ambiente</strong><p>Un compresor empuja el aire hacia dentro.</p></div></div>
      <h3>Motores más pequeños</h3>
      <p>Un motor sobrealimentado da la misma potencia con menos cilindrada. Es el <b>downsizing</b>: pesa menos, tiene menos rozamiento y trabaja más cargado, donde rinde mejor.</p>
      <h3>Lo que cuenta es la densidad</h3>
      <p>Comprimir también calienta, y el aire caliente ocupa más. Doblar la presión no dobla la masa de aire.</p>`,
      comprueba: num('c22', 2, 'Un compresor dobla la presión del aire y lo calienta de 300 a 400 K. ¿Por cuánto se multiplica la densidad?', 1.5, '', () => 2 * 300 / 400, 'La densidad va con p/T: 2 · 300 / 400 = 1,5. El calentamiento se come parte de la ganancia.') },
    { id: 'mt2-aire-tipos', titulo: 'Quién mueve el compresor', fuente: D(27), html: r`
      ${MOT.compresores}
      <table><tr><th></th><th>Mecánica</th><th>Turbo</th></tr><tr><td>Energía</td><td>Del cigüeñal</td><td>De los gases de escape</td></tr><tr><td>Compresor</td><td>Volumétrico</td><td>Centrífugo, unido a una turbina</td></tr><tr><td>Respuesta</td><td>Inmediata</td><td>Con retraso</td></tr><tr><td>Rendimiento</td><td>Baja el mecánico</td><td>Sube mucho</td></tr></table>
      <h3>El retraso del turbo</h3>
      <p>Al acelerar, la turbina tarda en coger velocidad porque primero tiene que haber más gases de escape. Es el <b>turbolag</b>. También cuesta que un turbo encaje bien con el motor en todo el margen de régimen.</p>
      <h3>Los dos a la vez</h3>
      <p>Hay motores con los dos: el mecánico responde a bajo régimen y el turbo toma el relevo.</p>`,
      confusion: 'El turbo no es gratis del todo, porque la turbina frena un poco la salida de los gases. Pero usa sobre todo energía que se iba a perder.',
      comprueba: una('c23', 2, '¿Cuál es la ventaja de la sobrealimentación mecánica frente al turbo?', [['Aprovecha la energía del escape.', 'Eso lo hace el turbo.'], ['Mejora el rendimiento mecánico.', 'Lo empeora: consume trabajo del eje.'], ['Responde sin retraso.', 0]], 'El compresor va unido al cigüeñal: en cuanto sube el régimen, sube el aire.') },
    { id: 'mt2-aire-post', titulo: 'El postenfriador', fuente: D(28), html: r`
      <p>El <b>postenfriador</b>, o intercooler, enfría el aire entre el compresor y el motor, casi a la misma presión.</p>
      ${GRAF.barras('Densidad con el doble de presión, frente al ambiente', [['Sin postenfriador', 1.525, 'g', '× 1,52'], ['Con postenfriador', 1.829, 'a', '× 1,83']], { max: 2 })}
      <p>Aire a 25 ºC, compresor con rendimiento 0,7 y un postenfriador que quita el 70 % del calentamiento. Son datos supuestos para el ejemplo.</p>
      <h3>Tres ventajas</h3>
      <ol><li>Más densidad: cabe más aire.</li><li>Menos problemas térmicos en el motor.</li><li>Menos riesgo de picado en los MEP, porque la mezcla parte de una temperatura menor.</li></ol>
      <h3>Aire o agua</h3>
      <p>En los coches se enfría con aire de la calle. En los barcos, con agua, que sobra y ocupa menos cambiador.</p>`,
      comprueba: una('c24', 2, '¿Para qué se pone un postenfriador?', [['Para subir la presión del aire.', 'La presión la sube el compresor; el postenfriador la baja un poco.'], ['Para aumentar la densidad del aire que entra.', 0], ['Para calentar el aire en frío.', 'Hace lo contrario.']], 'A casi la misma presión, el aire más frío es más denso.') }],
  cierre: ['Más densidad en la admisión permite quemar más combustible en el mismo cilindro.', 'La mecánica toma trabajo del cigüeñal y responde al momento.', 'El turbo usa los gases de escape, sube mucho el rendimiento y tiene retraso.', 'El postenfriador aumenta la densidad y reduce la carga térmica y el picado.'] });
test('mt2-aire',
  una('q35', 1, '¿De dónde saca la energía el compresor de un turbo?', [['Del cigüeñal.', 'Es la mecánica.'], ['De los gases de escape.', 0], ['De la batería.', 'En el turbo clásico la mueve una turbina.']], 'Una turbina en el escape mueve el compresor por un eje común.', D(27)),
  una('q36', 2, '¿Qué es el downsizing?', [['Bajar la relación de compresión.', 'Se habla del tamaño del motor.'], ['Usar un motor menor y sobrealimentado.', 0], ['Quitar cilindros a un motor de aspiración natural.', 'Sin sobrealimentar, perdería potencia.']], 'Se mantiene la potencia con un motor más pequeño que trabaja más cargado.', D(27)),
  una('q37', 2, '¿Qué es el turbolag?', [['El calor que se pierde en la turbina.', 'Es un retraso, no una pérdida de calor.'], ['La caída de presión en el postenfriador.', 'Eso es una pérdida de carga.'], ['Lo que tarda el turbo en responder.', 0]], 'La turbina necesita tiempo y gases para coger velocidad.', D(27)),
  num('q38', 2, 'El aire sale del compresor a 2,5 bar y 420 K y el postenfriador lo deja a 330 K sin perder presión. ¿Cuánto sube la densidad, en %?', 27.3, '%', () => (420 / 330 - 1) * 100, 'A la misma presión, la densidad va con 1/T: 420 / 330 = 1,273. Sube un 27,3 %.', D(28)),
  una('q39', 2, '¿Por qué el postenfriador reduce el picado en un MEP sobrealimentado?', [['Porque la mezcla está más fría.', 0], ['Porque sube el número de octano.', 'El octano es del combustible.'], ['Porque baja la relación de compresión geométrica.', 'Es fija.']], 'Con menos temperatura, el tiempo de retraso de la mezcla es mayor.', D(28)),
  una('q40', 1, 'En un motor de aspiración natural, ¿cómo es la presión del aire al entrar en el cilindro?', [['Mayor que la ambiente.', 'Hace falta un compresor.'], ['Menor que la ambiente.', 0], ['El doble de la ambiente.', 'Hace falta un compresor.']], 'El pistón aspira y hay pérdidas en los conductos.', D(27)));

/* ---------- 7. Refrigeración y disposición ---------- */
L.push({ id: 'mt2-refrigeracion', titulo: 'Refrigeración y disposición de cilindros', minutos: 12, bloque: 'Tipos de motor', fuente: D('25, 26 y 29 a 43'),
  objetivo: 'Seguir el circuito de refrigeración, comparar agua con aire y reconocer las disposiciones de cilindros.',
  pasos: [
    { id: 'mt2-refrigeracion-liquida', titulo: 'Refrigeración líquida', fuente: D(25), montar: MOT.termostato, html: r`
      <p>Una <b>bomba</b> movida por el motor hace subir el refrigerante por el bloque y la culata. Al salir encuentra el <b>termostato</b>, una válvula que abre según la temperatura, entre 90 y 120 ºC.</p>
      <ol><li><b>En frío</b>, el termostato está cerrado. El líquido vuelve a la bomba por el conducto de recirculación y el motor se calienta antes.</li><li><b>En caliente</b>, abre y el líquido pasa por el radiador.</li></ol>
      <h3>El resto del circuito</h3>
      <p>El <b>vaso de expansión</b> absorbe lo que se dilata el líquido. La <b>válvula de seguridad</b> mantiene la presión por encima de la atmosférica: así no hierve a 100 ºC. El <b>ventilador</b> entra si el aire de la marcha no basta.</p>
      <p>El termostato del simulador empieza a abrir a 90 ºC y termina a 105 ºC. En barcos y centrales, el radiador se cambia por un intercambiador con agua de mar, de río o de una torre.</p>`,
      comprueba: una('c25', 2, 'El termostato se queda atascado abierto. ¿Qué pasa al arrancar en frío?', [['El motor se sobrecalienta.', 'Eso pasa si se queda cerrado.'], ['El motor tarda más en calentarse.', 0], ['La bomba deja de mover líquido.', 'La bomba la mueve el motor, no el termostato.']], 'El líquido pasa por el radiador desde el principio y pierde calor cuando no conviene.') },
    { id: 'mt2-refrigeracion-aire', titulo: 'Refrigeración por aire', fuente: D('25 y 26'), html: r`
      <p>El aire pasa por <b>aletas</b> que rodean el cilindro y la culata. Puede ser <b>natural</b>, con el aire de la marcha, como en muchas motos; o <b>forzada</b>, con un ventilador.</p>
      <table><tr><th></th><th>Líquida</th><th>Por aire</th></tr><tr><td>Refrigeración</td><td>Mejor y más controlada</td><td>Peor</td></tr><tr><td>Potencia específica</td><td>Mayor</td><td>Limitada</td></tr><tr><td>Sencillez</td><td>Más piezas y más averías</td><td>Robusta y sencilla</td></tr><tr><td>Calentamiento al arrancar</td><td>Más lento, por la masa de líquido</td><td>Más rápido</td></tr><tr><td>Ruido</td><td>Menos: el líquido lo amortigua</td><td>Más</td></tr></table>
      <h3>Por qué importa la potencia específica</h3>
      <p>Cuanta más potencia se saca del mismo cilindro, más calor hay que quitarle. El aire no puede con tanto y pone un límite.</p>`,
      comprueba: una('c26', 2, 'Un grupo electrógeno pequeño para una obra tiene que ser sencillo y resistente. ¿Qué refrigeración encaja?', [['Líquida, porque da más potencia específica.', 'Aquí no es lo que se busca.'], ['Por aire, porque es robusta y sencilla.', 0], ['Líquida, porque tiene menos averías.', 'Tiene más piezas y más averías posibles.']], 'Sin bomba, radiador ni manguitos hay menos cosas que fallen.') },
    { id: 'mt2-refrigeracion-disposicion', titulo: 'Cómo se colocan los cilindros', fuente: D('29 a 43'), html: r`
      ${MOT.disposicion}
      <h3>Qué busca cada una</h3>
      <table><tr><th>Disposición</th><th>Qué aporta</th><th>Dónde se ve</th></tr><tr><td>En línea</td><td>Sencillez</td><td>Turismos y grandes motores marinos</td></tr><tr><td>En V</td><td>Motor más corto</td><td>Deportivos, locomotoras, generación</td></tr><tr><td>En W</td><td>Todavía más corto con muchos cilindros</td><td>Coches de lujo</td></tr><tr><td>Bóxer</td><td>Bajo y equilibrado</td><td>Coches y motos</td></tr><tr><td>En estrella</td><td>Muy corto y bien aireado</td><td>Aviones de hélice</td></tr></table>
      <h3>El mayor</h3>
      <p>Hay motores marinos de dos tiempos con 14 cilindros en línea de casi un metro de diámetro: 80.000 kW y 2.300 toneladas.</p>
      <h3>¿Directo o con reductora?</h3>
      <p>La hélice de un barco gira despacio. Los dos tiempos lentos la mueven <b>directamente</b>. Los cuatro tiempos de velocidad media necesitan una <b>reductora</b>.</p>`,
      confusion: 'El bóxer no es un motor en V muy abierta sin más: en el bóxer, cada pistón se mueve en sentido contrario al que tiene enfrente.',
      comprueba: num('c27', 2, 'Un motor marino da 80.000 kW y pesa 2.300 toneladas. ¿Cuántos vatios da por cada kilo?', 34.8, 'W/kg', () => 80e6 / 2.3e6, '80 · 10⁶ W / 2,3 · 10⁶ kg = 34,8 W/kg. Es muy poco: en un barco importan más el consumo y la duración que el peso.') }],
  cierre: ['El termostato decide si el líquido pasa por el radiador o vuelve al motor.', 'La refrigeración líquida enfría y controla mejor; la de aire es más sencilla y robusta.', 'La disposición cambia sobre todo la longitud, la altura y el equilibrado.', 'Dos tiempos lento, hélice directa; cuatro tiempos de velocidad media, con reductora.'] });
test('mt2-refrigeracion',
  una('q41', 1, '¿Qué hace el termostato?', [['Mueve el refrigerante.', 'Lo mueve la bomba.'], ['Decide si el líquido va al radiador.', 0], ['Absorbe la dilatación del líquido.', 'Lo hace el vaso de expansión.'], ['Enfría el aire de admisión.', 'Lo hace el postenfriador.']], 'Abre cuando el líquido llega a su temperatura.', D(25)),
  una('q42', 2, '¿Por qué el circuito trabaja por encima de la presión atmosférica?', [['Para que el líquido hierva a más temperatura.', 0], ['Para que el líquido suba por el bloque sin ayuda de la bomba.', 'La bomba hace falta igual.'], ['Para que el motor se caliente antes.', 'De eso se encarga el termostato.']], 'Con más presión sube el punto de ebullición y se puede trabajar por encima de 100 ºC.', D(25)),
  una('q43', 2, '¿Qué ventaja tiene la refrigeración por aire?', [['Permite más potencia específica.', 'La limita.'], ['Hace menos ruido.', 'Hace más.'], ['Tiene menos inercia térmica.', 0]], 'No hay que calentar la masa de líquido: alcanza antes su temperatura.', D(26)),
  una('q44', 2, '¿Qué motor marino mueve la hélice sin reductora?', [['El de dos tiempos lento.', 0], ['El de cuatro tiempos de velocidad media.', 'Gira más deprisa que la hélice y necesita reductora.'], ['Cualquiera, si la hélice es grande.', 'Cuanto mayor es, más despacio debe girar.']], 'Gira a un régimen parecido al que necesita la hélice.', D('29 a 43')),
  una('q45', 1, 'Los cilindros están tumbados, uno enfrente de otro. ¿Qué disposición es?', [['En V.', 'Forman un ángulo menor de 180° y el motor es más alto.'], ['En estrella.', 'Los cilindros rodean el cigüeñal.'], ['Bóxer.', 0]], 'El motor queda bajo y ancho.', D('29 a 43')),
  una('q46', 2, 'Para meter 12 cilindros en un motor corto, ¿qué disposición no sirve?', [['En V.', 'Reparte los cilindros en dos filas.'], ['En W.', 'Los reparte en más filas.'], ['En línea.', 0]], 'Doce cilindros seguidos dan el motor más largo posible.', D('29 a 43')));

/* ---------- 8. Geometría ---------- */
L.push({ id: 'mt2-geometria', titulo: 'Geometría y velocidad del pistón', minutos: 14, bloque: 'Parámetros', fuente: D('45 y 46'),
  objetivo: 'Calcular cilindrada, relación de compresión y velocidad media del pistón, y saber qué valores son normales.',
  pasos: [
    { id: 'mt2-geometria-volumen', titulo: 'Cilindrada y compresión', fuente: D(45), montar: MOT.geo, html: r`
      <p>Con el diámetro D y la carrera S sale la <b>cilindrada unitaria</b>. Con Z cilindros, la <b>cilindrada total</b>:</p>
      <p>\[ V_D = \frac{\pi D^2}{4}\,S \qquad V_T = Z\,V_D \]</p>
      <p>La <b>relación de compresión</b> compara el volumen máximo con el mínimo:</p>
      <p>\[ r = \frac{V_D + V_C}{V_C} \]</p>
      <h3>Con números</h3>
      <p>Un motor de cuatro cilindros con D = S = 80 mm tiene 402 cm³ por cilindro y 1,61 litros en total. Para que r sea 10,5, la cámara debe medir 402 / 9,5 = 42,3 cm³.</p>`,
      confusion: 'La relación de compresión es de volúmenes, no de presiones. Con r = 10, la presión al final de la compresión es bastante más de diez veces la inicial.',
      comprueba: num('c28', 2, 'Un cilindro tiene una cilindrada unitaria de 480 cm³ y una cámara de combustión de 30 cm³. ¿Cuál es su relación de compresión?', 17, '', () => (480 + 30) / 30, 'r = (480 + 30) / 30 = 17. Es un valor de MEC.') },
    { id: 'mt2-geometria-valores', titulo: 'Valores normales', fuente: D(45), html: r`
      <p>La relación <b>S/D</b> dice si el cilindro es ancho y corto o estrecho y largo. Crece con el tamaño y baja en los motores que giran deprisa.</p>
      <table><tr><th>Motor</th><th>S/D</th></tr><tr><td>Deportivos</td><td>0,8 a 0,9</td></tr><tr><td>Turismos</td><td>0,95 a 1,05</td></tr><tr><td>Industriales</td><td>1,1 a 1,2</td></tr></table>
      <p>El diámetro va de 30 o 40 mm en un ciclomotor a casi un metro en un barco. Un turismo tiene entre 70 y 90 mm; un camión, entre 100 y 150.</p>
      <h3>Relación de compresión</h3>
      <div class="esquema"><div class="tono-c"><b>MEP</b><strong>9 a 11</strong><p>Más alta, y aparece el picado.</p></div><div class="tono-g"><b>MEC</b><strong>15 a 18</strong><p>Hace falta para que el aire autoinflame el combustible.</p></div></div>`,
      comprueba: una('c29', 2, '¿Por qué un deportivo lleva un S/D pequeño?', [['Para tener más cilindrada en cada uno de sus cilindros.', 'La cilindrada depende también del diámetro.'], ['Para girar más sin que el pistón corra demasiado.', 0], ['Para subir la relación de compresión.', 'Eso depende de la cámara.']], 'Con menos carrera, el pistón recorre menos en cada vuelta. Así se puede subir el régimen con la misma velocidad media.') },
    { id: 'mt2-geometria-velocidad', titulo: 'Cómo se mueve el pistón', fuente: D(46), montar: MOT.biela, html: r`
      <p>El pistón se para en los puntos muertos y corre entre ellos. Con λ = R/L, el cociente entre la manivela y la biela, su velocidad es aproximadamente:</p>
      <p>\[ c(\alpha) \approx 2\pi n R\left(\sin\alpha + \frac{\lambda}{2}\sin 2\alpha\right) \]</p>
      <p>R es la mitad de la carrera: R = S/2.</p>
      <h3>El máximo no cae a 90°</h3>
      <p>La biela no es infinita y se inclina. Por eso el máximo llega algo <b>antes de 90°</b> y vale alrededor de 1,6 veces la velocidad media.</p>`,
      comprueba: una('c30', 2, '¿Dónde es máxima la velocidad del pistón?', [['En el PMS.', 'Ahí se para para cambiar de sentido.'], ['Algo antes de los 90°.', 0], ['Justo a 180°.', 'Es el PMI, y también se para.']], 'La inclinación de la biela adelanta el máximo respecto a la mitad del giro.') },
    { id: 'mt2-geometria-media', titulo: 'La velocidad media', fuente: D(46), montar: MOT.carreras, html: r`
      <p>En cada vuelta, el pistón recorre dos carreras. Su <b>velocidad media</b> es:</p>
      <p>\[ c_m = 2\,S\,n \]</p>
      <p>Aquí n va en vueltas por segundo y S en metros.</p>
      <h3>Por qué importa tanto</h3>
      <p>Cuanto mayor es, más potencia da el motor y más se <b>desgasta</b>. Por eso los motores grandes, que tienen que durar años, van despacio: unos 8 m/s en un dos tiempos marino, frente a 25 m/s en un Fórmula 1.</p>
      <h3>Tamaños distintos, velocidad parecida</h3>
      <p>El régimen cambia muchísimo entre motores; c<sub>m</sub>, muy poco. Si la carrera es grande, el régimen tiene que ser bajo.</p>`,
      confusion: 'Girar muy deprisa no significa que el pistón corra mucho. Un dos tiempos pequeño a 20.000 rpm lleva la misma velocidad media que una moto a 13.500.',
      comprueba: num('c31', 2, 'Un motor tiene 90 mm de carrera y gira a 4.500 rpm. ¿Cuál es la velocidad media del pistón?', 13.5, 'm/s', () => 2 * .09 * 4500 / 60, 'cm = 2 · 0,09 · (4.500 / 60) = 13,5 m/s.') }],
  cierre: ['V_D = πD²S/4, V_T = Z·V_D y r = (V_D + V_C)/V_C.', 'La relación de compresión es de 9 a 11 en un MEP y de 15 a 18 en un MEC.', 'La velocidad media del pistón es 2·S·n, con n en vueltas por segundo.', 'Más velocidad media da más potencia y más desgaste.'] });
test('mt2-geometria',
  num('q47', 1, 'Un motor de seis cilindros tiene D = 100 mm y S = 120 mm. ¿Cuál es su cilindrada total, en litros?', 5.65, 'litros', () => 6 * Math.PI * 1 ** 2 / 4 * 1.2, 'En decímetros: 6 · π · 1² / 4 · 1,2 = 5,65 litros.', D(45)),
  num('q48', 2, 'Un cilindro de 500 cm³ tiene relación de compresión 11. ¿Qué volumen tiene la cámara de combustión, en cm³?', 50, 'cm³', () => 500 / (11 - 1), 'De r = (V_D + V_C)/V_C sale V_C = V_D/(r − 1) = 500 / 10 = 50 cm³.', D(45)),
  una('q49', 1, '¿Qué relación de compresión es propia de un MEC?', [['De 5 a 7.', 'Demasiado baja para que el gasóleo se autoinflame.'], ['De 9 a 11.', 'Es la de un MEP.'], ['De 15 a 18.', 0], ['De 40 a 50.', 'Ningún motor alternativo normal llega ahí.']], 'Necesita calentar mucho el aire para que el combustible arda solo.', D(45)),
  num('q50', 2, 'Un motor marino tiene 2,4 m de carrera y no debe pasar de 8 m/s de velocidad media. ¿A cuántas rpm puede girar como mucho?', 100, 'rpm', () => 8 / (2 * 2.4) * 60, 'n = 8 / (2 · 2,4) = 1,667 vueltas por segundo, que son 100 rpm.', D(46)),
  una('q51', 2, 'Dos motores tienen la misma velocidad media del pistón. El primero tiene el doble de carrera. ¿Cómo es su régimen?', [['El doble.', 'Entonces el pistón iría cuatro veces más rápido.'], ['El mismo.', 'Con el doble de carrera, la velocidad media sería el doble.'], ['La mitad.', 0]], 'cm = 2·S·n: si S se dobla y cm no cambia, n se divide entre dos.', D(46)),
  una('q52', 2, 'Un motor de carretera se diseña con una velocidad media de 28 m/s. ¿Qué problema tendrá?', [['Se desgastará muy pronto.', 0], ['Dará poca potencia para su tamaño.', 'Al contrario, dará mucha.'], ['No podrá usar gasolina.', 'La velocidad media no decide el combustible.']], 'Supera incluso a la de un Fórmula 1, que solo tiene que durar unas pocas carreras.', D(46)));

/* ---------- 9. Del gas al eje ---------- */
L.push({ id: 'mt2-potencia', titulo: 'Del gas al eje', minutos: 14, bloque: 'Parámetros', fuente: D('47 y 48'),
  objetivo: 'Pasar del trabajo del diagrama a la potencia en el eje con las presiones medias y los rendimientos.',
  pasos: [
    { id: 'mt2-potencia-pmi', titulo: 'La presión media', fuente: D(47), montar: MOT.rect, html: r`
      <p>El <b>trabajo indicado</b> es el que hace el gas sobre el pistón en un ciclo: el área del diagrama.</p>
      <p>\[ W_i = \oint p\,dV \]</p>
      <p>La <b>presión media indicada</b>, pmi, es ese trabajo dividido entre la cilindrada. Sería la presión constante que, durante una sola carrera, daría el mismo trabajo.</p>
      <p>\[ pmi = \frac{W_i}{V_D} \]</p>
      <h3>Para qué sirve</h3>
      <p>Quita el tamaño del medio. El trabajo de un motor de barco y el de una moto no se pueden comparar; sus presiones medias, sí.</p>`,
      confusion: 'La presión media no es la media de las presiones del ciclo, ni la presión máxima. La máxima puede ser diez veces mayor.',
      comprueba: num('c32', 2, 'Un cilindro de 400 cm³ hace un trabajo indicado de 480 J en cada ciclo. ¿Cuál es su pmi, en bar?', 12, 'bar', () => 480 / 400e-6 / 1e5, '480 J / 400 · 10⁻⁶ m³ = 1,2 · 10⁶ Pa = 12 bar.') },
    { id: 'mt2-potencia-indicada', titulo: 'Potencia indicada', fuente: D(47), html: r`
      <p>Potencia es trabajo por ciclo y por ciclos por segundo. Para todo el motor:</p>
      <p>\[ \dot W_i = pmi\;V_T\;n\;i \]</p>
      <div class="esquema"><div class="tono-p"><b>Cuatro tiempos</b><strong>i = 1/2</strong><p>Un ciclo cada dos vueltas.</p></div><div class="tono-p"><b>Dos tiempos</b><strong>i = 1</strong><p>Un ciclo en cada vuelta.</p></div></div>
      <h3>Rendimiento indicado</h3>
      <p>Compara lo que el gas da al pistón con la energía del combustible:</p>
      <p>\[ \eta_i = \frac{\dot W_i}{\dot m_f\,H_c} \]</p>
      <h3>Con números</h3>
      <p>Un cuatro tiempos de 2 litros a 3.000 rpm con pmi = 12 bar da 12·10⁵ · 0,002 · 50 · 0,5 = 60.000 W, es decir, <b>60 kW</b> indicados.</p>`,
      comprueba: num('c33', 2, 'Un motor de dos tiempos de 0,5 litros gira a 6.000 rpm con pmi = 6 bar. ¿Qué potencia indicada da, en kW?', 30, 'kW', () => 6e5 * .5e-3 * 100 * 1 / 1000, 'Con i = 1: 6 · 10⁵ · 0,5 · 10⁻³ · 100 · 1 = 30.000 W.') },
    { id: 'mt2-potencia-eje', titulo: 'Lo que llega al eje', fuente: D(48), montar: MOT.eje, html: r`
      <p>La <b>potencia efectiva</b> es la que se mide en el eje, con el par:</p>
      <p>\[ \dot W_e = M_e\,2\pi n \]</p>
      <p>Es menor que la indicada por las <b>pérdidas mecánicas</b>, que tienen tres partes:</p>
      <ol><li><b>Rozamientos</b> de segmentos, pistón y cojinetes.</li><li><b>Renovación de la carga</b>: meter y sacar los gases.</li><li><b>Auxiliares</b>: bombas, alternador, ventilador.</li></ol>
      <h3>Rendimiento mecánico</h3>
      <p>\[ \eta_m = \frac{\dot W_e}{\dot W_i} \]</p>
      <p>A poca carga es peor: las pérdidas mecánicas casi no bajan y el trabajo sí.</p>`,
      confusion: 'Las pérdidas mecánicas no son solo rozamiento. La renovación de la carga y los auxiliares también cuentan aquí.',
      comprueba: una('c34', 2, 'Un motor funciona al ralentí, sin mover nada. ¿Cuánto vale su rendimiento mecánico?', [['1, porque no hay carga que rozar.', 'El motor sigue rozando por dentro.'], ['0, porque no sale potencia por el eje.', 0], ['0,85, como siempre.', 'Depende mucho de la carga.']], 'Todo el trabajo indicado se gasta en las pérdidas mecánicas. La potencia efectiva es cero.') },
    { id: 'mt2-potencia-pme', titulo: 'La presión media efectiva', fuente: D(48), html: r`
      <p>Es lo mismo que la pmi, pero con el trabajo que llega al eje:</p>
      <p>\[ pme = \frac{\dot W_e}{V_T\,n\,i} = \frac{2\pi M_e}{V_T\,i} \]</p>
      <h3>Dos lecturas</h3>
      <p>La segunda igualdad dice que la pme es <b>el par por litro</b> de cilindrada. No depende del régimen. Además, pme = η<sub>m</sub> · pmi.</p>
      ${GRAF.barras('Presión media efectiva máxima', [['MEP', 17, 'c', '13 a 17 bar'], ['MEC', 23, 'g', '23 bar']], { max: 25 })}
      <h3>Rendimiento efectivo</h3>
      <p>\[ \eta_e = \frac{\dot W_e}{\dot m_f\,H_c} = \eta_i\,\eta_m \]</p>`,
      confusion: 'Par y potencia no miden lo mismo. El par va con la pme; la potencia, con la pme y con el régimen.',
      comprueba: num('c35', 3, 'Un motor de cuatro tiempos y 1,6 litros da un par de 200 N·m. ¿Cuál es su pme, en bar?', 15.7, 'bar', () => 2 * Math.PI * 200 / (1.6e-3 * .5) / 1e5, 'pme = 2π · 200 / (1,6 · 10⁻³ · 0,5) = 1,571 · 10⁶ Pa = 15,7 bar. No hace falta conocer el régimen.') }],
  cierre: ['pmi = W_i/V_D: trabajo por ciclo y por unidad de cilindrada.', 'Potencia = presión media · V_T · n · i, con i = 1/2 en 4T e i = 1 en 2T.', 'Las pérdidas mecánicas son rozamientos, renovación de la carga y auxiliares.', 'La pme es proporcional al par y no depende del régimen.', 'η_e = η_i · η_m.'] });
test('mt2-potencia',
  una('q53', 1, '¿Qué valor de i lleva un motor de cuatro tiempos en la fórmula de la potencia?', [['1/2', 0], ['1', 'Es el de un dos tiempos.'], ['2', 'Son las vueltas por ciclo, justo la inversa.'], ['4', 'Es el número de carreras.']], 'i es el número de ciclos por vuelta: uno cada dos vueltas.', D(47), { fijo: true }),
  num('q54', 2, 'Un cuatro tiempos de 3 litros da 90 kW en el eje a 3.000 rpm. ¿Cuál es su pme, en bar?', 12, 'bar', () => 90e3 / (3e-3 * 50 * .5) / 1e5, 'pme = 90.000 / (0,003 · 50 · 0,5) = 1,2 · 10⁶ Pa = 12 bar.', D(48)),
  num('q55', 2, 'La pmi es de 15 bar y la pme, de 12,6 bar. ¿Cuánto vale el rendimiento mecánico, en %?', 84, '%', () => 12.6 / 15 * 100, 'Con la misma cilindrada y el mismo régimen, ηm = pme/pmi = 12,6 / 15 = 0,84.', D(48)),
  una('q56', 2, '¿Qué no forma parte de las pérdidas mecánicas?', [['El trabajo que consume la bomba de aceite.', 'Es un auxiliar: sí cuenta.'], ['El calor de los gases de escape.', 0], ['El trabajo de renovar la carga.', 'Sí cuenta.'], ['El rozamiento de los segmentos.', 'Sí cuenta.']], 'El calor del escape se pierde antes, entre el combustible y el trabajo indicado.', D(48)),
  una('q57', 2, 'Dos motores de cuatro tiempos tienen la misma pme. El A tiene 1 litro y el B, 2 litros. ¿Qué se sabe seguro?', [['Que B da el doble de potencia.', 'Falta el régimen de cada uno.'], ['Que B da el doble de par.', 0], ['Que los dos rinden igual.', 'La pme no dice cuánto combustible gastan.']], 'El par es pme · V_T · i / 2π: solo depende de la pme y de la cilindrada.', D(48)),
  num('q58', 3, 'Un motor de cuatro tiempos da 60 kW con ηi = 0,42 y ηm = 0,85. El combustible tiene Hc = 42.500 kJ/kg. ¿Cuánto combustible gasta, en kg/h?', 14.24, 'kg/h', () => 60 / (.42 * .85 * 42500) * 3600, 'ηe = 0,42 · 0,85 = 0,357. ṁf = 60 / (0,357 · 42.500) = 3,955 · 10⁻³ kg/s, que son 14,24 kg/h.', D('47 y 48')),
  una('q59', 2, 'Si baja mucho la carga a régimen constante, ¿qué le pasa al rendimiento mecánico?', [['Sube, porque hay menos presión sobre el pistón y roza menos.', 'Los rozamientos bajan muy poco.'], ['Baja, porque las pérdidas mecánicas casi no cambian.', 0], ['No cambia, porque depende solo del régimen.', 'También depende del trabajo que se da.']], 'Las pérdidas son casi las mismas y se reparten entre menos trabajo.', D(48)));

/* ---------- 10. Consumo y llenado ---------- */
L.push({ id: 'mt2-llenado', titulo: 'Consumo y llenado', minutos: 12, bloque: 'Parámetros', fuente: D(49),
  objetivo: 'Calcular el consumo específico y el rendimiento volumétrico sin equivocarse de densidad.',
  pasos: [
    { id: 'mt2-llenado-consumo', titulo: 'Consumo específico', fuente: D(49), montar: MOT.consumo, html: r`
      <p>Es el combustible que hace falta para dar una unidad de trabajo en el eje:</p>
      <p>\[ g_{ef} = \frac{\dot m_f}{\dot W_e} = \frac{1}{\eta_e\,H_c} \]</p>
      <p>Se suele dar en <b>g/kWh</b>. Con H<sub>c</sub> en MJ/kg, la cuenta rápida es 3.600 / (η<sub>e</sub> · H<sub>c</sub>).</p>
      <div class="esquema"><div class="tono-c"><b>MEP</b><strong>210 a 350 g/kWh</strong><p>Los mejores, cerca de 210.</p></div><div class="tono-c"><b>MEC</b><strong>180 a 300 g/kWh</strong><p>Gastan menos.</p></div></div>
      <h3>Cuidado al comparar</h3>
      <p>Solo sirve para comparar motores con combustibles parecidos. Si cambia mucho H<sub>c</sub>, hay que comparar rendimientos.</p>`,
      confusion: 'Consumo y consumo específico son distintos. Al subir la carga, el motor gasta más combustible por hora, pero suele gastar menos por cada kWh.',
      comprueba: num('c36', 2, 'Un motor gasta 9 kg/h de combustible y da 40 kW. ¿Cuál es su consumo específico, en g/kWh?', 225, 'g/kWh', () => 9000 / 40, '9.000 g/h entre 40 kW son 225 g/kWh.') },
    { id: 'mt2-llenado-volumetrico', titulo: 'Rendimiento volumétrico', fuente: D(49), html: r`
      <p>Mide <b>lo bien que se llena</b> el motor: la masa de aire que entra, comparada con la que cabría en la cilindrada a la densidad de referencia.</p>
      <p>\[ \eta_v = \frac{\dot m_a}{n\,i\,V_T\,\rho_{ref}} \]</p>
      <p>Se usa solo en motores de <b>cuatro tiempos</b>. El máximo suele estar entre <b>0,9 y 0,95</b>.</p>
      <h3>Por qué no llega a 1</h3>
      <p>Los conductos y las válvulas frenan el aire, el aire se calienta al entrar y quedan gases quemados en la cámara.</p>
      <h3>Con números</h3>
      <p>Un motor de 2 litros a 3.000 rpm podría tragar 25 · 0,002 = 0,05 m³/s. Con 1,2 kg/m³ son 0,06 kg/s. Si entran 0,051, η<sub>v</sub> = 0,85.</p>`,
      confusion: 'Es un rendimiento de llenado, no de energía. Un motor puede llenarse muy bien y aprovechar mal el combustible.',
      comprueba: num('c37', 2, 'Un cuatro tiempos de 1,5 litros gira a 4.000 rpm. El aire de referencia tiene 1,2 kg/m³ y entran 0,048 kg/s. ¿Cuánto vale ηv?', .8, '', () => .048 / (4000 / 60 * .5 * 1.5e-3 * 1.2), '4.000 rpm son 66,67 vueltas/s. 66,67 · 0,5 · 0,0015 · 1,2 = 0,06 kg/s. ηv = 0,048 / 0,06 = 0,8.') },
    { id: 'mt2-llenado-referencia', titulo: '¿Qué densidad se usa?', fuente: D(49), montar: MOT.llenado, html: r`
      <p>La densidad de referencia es la del aire <b>justo antes del motor</b>:</p>
      <ol><li>En aspiración natural, la del ambiente.</li><li>Con compresor, la que hay a su salida.</li><li>Con postenfriador, la que hay a la salida del postenfriador.</li></ol>
      <h3>Cómo se calcula</h3>
      <p>Gas ideal, con p en pascales y T en kelvin:</p>
      <p>\[ \rho = \frac{p}{R\,T} \qquad R = 287\ \text{J/(kg·K)} \]</p>
      <p>A 2 bar y 50 ºC: 200.000 / (287 · 323) = 2,16 kg/m³.</p>
      <h3>Una señal de alarma</h3>
      <p>Si en un motor sobrealimentado te sale η<sub>v</sub> mayor que 1, seguramente has usado la densidad del ambiente.</p>`,
      comprueba: una('c38', 2, 'Un motor turbo con postenfriador. ¿Qué aire se toma como referencia para ηv?', [['El del ambiente.', 'Es el caso de aspiración natural.'], ['El que sale del compresor.', 'Todavía falta enfriarlo.'], ['El que sale del postenfriador.', 0], ['El que está en el cilindro al final de la compresión.', 'Ahí ya no se mide el llenado.']], 'Es el que tiene el motor en la puerta. Así ηv mide solo lo que pasa entre el colector y el cilindro.') }],
  cierre: ['g_ef = 1/(η_e·H_c). En g/kWh, 3.600/(η_e·H_c) con H_c en MJ/kg.', 'MEP, de 210 a 350 g/kWh; MEC, de 180 a 300.', 'η_v compara el aire que entra con el que cabría en la cilindrada.', 'La densidad de referencia es la del aire justo antes del motor.'] });
test('mt2-llenado',
  num('q60', 2, 'Un MEC tiene un rendimiento efectivo de 0,40 y quema gasóleo de 42.500 kJ/kg. ¿Cuál es su consumo específico, en g/kWh?', 211.8, 'g/kWh', () => 3600 / (.4 * 42.5), '3.600 / (0,40 · 42,5) = 211,8 g/kWh. Está dentro de lo normal para un MEC.', D(49)),
  una('q61', 2, 'El motor A gasta 100 g/kWh de hidrógeno y el B, 210 g/kWh de gasóleo. ¿Cuál tiene mejor rendimiento?', [['El A, porque gasta menos de la mitad.', 'El hidrógeno lleva casi el triple de energía por kilo.'], ['El B.', 0], ['Los dos igual.', 'Hay que hacer la cuenta con cada Hc.']], 'Con 120 MJ/kg, A rinde 3.600/(100 · 120) = 0,30. Con 42,5 MJ/kg, B rinde 3.600/(210 · 42,5) = 0,40.', D(49)),
  una('q62', 2, '¿En qué motores se usa el rendimiento volumétrico?', [['En los de dos tiempos.', 'En ellos parte de la carga se va por el escape y se usan otros parámetros.'], ['En los de cuatro tiempos.', 0], ['Solo en los sobrealimentados.', 'También en los de aspiración natural.']], 'En los cuatro tiempos, casi todo el aire que entra se queda.', D(49)),
  num('q63', 3, 'Un turbodiésel de cuatro tiempos y 2 litros gira a 3.000 rpm. El aire sale del postenfriador a 2 bar y 50 ºC, y ηv = 0,9. ¿Cuánto aire entra, en g/s?', 97.1, 'g/s', () => .9 * 25 * 2e-3 * 2e5 / 287 / 323 * 1000, 'ρ = 2 · 10⁵ / (287 · 323) = 2,157 kg/m³. ṁa = 0,9 · 25 · 0,002 · 2,157 = 0,0971 kg/s.', D(49)),
  una('q64', 1, '¿Qué valor máximo es normal para ηv?', [['0,40', 'Es más parecido a un rendimiento efectivo.'], ['0,93', 0], ['1,80', 'Indica que la densidad de referencia está mal elegida.']], 'Los mejores valores están entre 0,9 y 0,95.', D(49), { fijo: true }),
  una('q65', 2, 'Con la misma potencia, un motor baja su consumo específico. ¿Qué ha mejorado?', [['El rendimiento volumétrico.', 'Mide el llenado, no la energía.'], ['El rendimiento efectivo.', 0], ['La cilindrada.', 'No es un rendimiento.']], 'g_ef es la inversa de ηe por Hc.', D(49)));

/* ---------- 11. Regulación ---------- */
L.push({ id: 'mt2-regulacion', titulo: 'Cómo se regula la potencia', minutos: 12, bloque: 'Funcionamiento', fuente: D(50),
  objetivo: 'Escribir la potencia como un producto de factores y saber cuál se toca en un MEP y cuál en un MEC.',
  pasos: [
    { id: 'mt2-regulacion-receta', titulo: 'La potencia, factor a factor', fuente: D(50), montar: MOT.receta, html: r`
      <p>Uniendo las definiciones anteriores, para un cuatro tiempos:</p>
      <p>\[ \dot W_e = \eta_v V_T\,\rho_{ref}\,\frac{n}{2}\;F_R F_e\;H_c\;\eta_i\eta_m \]</p>
      <h3>Se lee de izquierda a derecha</h3>
      <ol><li>Los cuatro primeros factores dan el <b>aire</b> que entra.</li><li>Por el dosado sale el <b>combustible</b>.</li><li>Por H<sub>c</sub> sale la <b>energía</b> por segundo.</li><li>Por los rendimientos sale la <b>potencia en el eje</b>.</li></ol>
      <h3>Qué es fijo</h3>
      <p>La cilindrada y la densidad ambiente no se tocan al conducir. El combustible fija F<sub>e</sub> y H<sub>c</sub>. Quedan el régimen, el llenado y el dosado.</p>`,
      comprueba: num('c39', 3, 'Entran 50 g/s de aire en un motor con FR = 0,8, Fe = 1/14,6, Hc = 42.500 kJ/kg y ηe = 0,36. ¿Qué potencia da, en kW?', 41.9, 'kW', () => .05 * .8 / 14.6 * 42500 * .36, 'ṁf = 0,05 · 0,8 / 14,6 = 2,740 · 10⁻³ kg/s. Por 42.500 son 116,4 kW, y por 0,36, 41,9 kW.') },
    { id: 'mt2-regulacion-tipos', titulo: 'Aire o combustible', fuente: D(50), montar: MOT.carga, html: r`
      <p>A un régimen dado, cada motor baja la potencia con un factor distinto:</p>
      <div class="esquema"><div class="tono-a"><b>MEP homogéneo</b><strong>Cambia η<sub>v</sub></strong><p>La mariposa deja pasar menos aire. El dosado se queda.</p></div><div class="tono-c"><b>MEC y MEP estratificado</b><strong>Cambia F<sub>R</sub></strong><p>Entra casi el mismo aire y se inyecta menos.</p></div></div>
      <h3>Lo que cuesta estrangular</h3>
      <p>Con la mariposa casi cerrada, el pistón aspira contra un vacío. El lazo de renovación crece y se come parte del trabajo. Es una de las razones de que un MEP gaste tanto a carga baja.</p>
      <p>El MEC no estrangula. Por eso aguanta mejor las cargas parciales.</p>`,
      confusion: 'Que el MEP regule con el aire no significa que el combustible no cambie. Cambia en la misma proporción, para que el dosado sea constante.',
      comprueba: una('c40', 2, 'En un MEC a régimen constante se pasa de carga plena a media carga. ¿Qué cambia más?', [['El rendimiento volumétrico.', 'Es lo que cambia en un MEP homogéneo.'], ['El dosado relativo.', 0], ['La densidad ambiente.', 'No depende del motor.']], 'Se inyecta menos combustible en casi el mismo aire.') },
    { id: 'mt2-regulacion-grado', titulo: 'El grado de carga', fuente: D(50), html: r`
      <p>Es la potencia que da el motor entre la <b>máxima que podría dar a ese mismo régimen</b>:</p>
      <p>\[ \text{carga} = \frac{\dot W_e(n)}{\dot W_{e,\text{máx}}(n)} \]</p>
      <h3>Un atajo</h3>
      <p>Si los rendimientos no cambiaran, el grado de carga sería el cociente del factor que se regula:</p>
      <div class="esquema"><div class="tono-a"><b>MEP homogéneo</b><strong>η<sub>v</sub> / η<sub>v,máx</sub></strong><p>Que es también el cociente de los caudales de aire.</p></div><div class="tono-c"><b>MEC y estratificado</b><strong>F<sub>R</sub> / F<sub>R,máx</sub></strong><p>Que es también el cociente de los caudales de combustible.</p></div></div>
      <p>Con números: un MEC que trabaja con F<sub>R</sub> = 0,3 y puede llegar a 0,75 está al 40 % de carga.</p>`,
      confusion: 'Plena carga no es lo mismo que potencia máxima. Hay plena carga a cualquier régimen; la potencia máxima solo se da en uno.',
      comprueba: num('c41', 2, 'A 2.500 rpm, un motor de gasolina homogéneo tiene ηv = 0,36. A plena carga y ese régimen tendría 0,90. ¿Cuál es su grado de carga, en %?', 40, '%', () => .36 / .9 * 100, 'En un MEP homogéneo se regula el llenado: 0,36 / 0,90 = 40 %.') }],
  cierre: ['La potencia es aire por dosado por Hc por rendimientos.', 'El MEP homogéneo regula con el llenado; el MEC y el estratificado, con el dosado.', 'Estrangular la admisión agranda el lazo de renovación.', 'El grado de carga compara con la potencia máxima al mismo régimen.'] });
test('mt2-regulacion',
  una('q66', 2, 'Si se dobla el régimen y ηv, FR y los rendimientos no cambian, ¿qué le pasa a la potencia?', [['Se dobla.', 0], ['Se multiplica por cuatro.', 'El régimen aparece una sola vez en la fórmula.'], ['No cambia.', 'Lo que no cambia es el par.']], 'La potencia es proporcional a n. En la práctica los rendimientos empeoran y crece menos.', D(50)),
  una('q67', 2, '¿Qué factor regula la carga en un MEP de mezcla homogénea?', [['El dosado relativo.', 'Se mantiene cerca de 1.'], ['El rendimiento volumétrico.', 0], ['El poder calorífico.', 'Lo fija el combustible.'], ['La cilindrada.', 'Es fija.']], 'La mariposa cambia la masa de aire que entra.', D(50)),
  num('q68', 2, 'Un MEC trabaja con FR = 0,42. A plena carga y al mismo régimen usa FR = 0,70. ¿Cuál es su grado de carga, en %?', 60, '%', () => .42 / .7 * 100, '0,42 / 0,70 = 0,60, si los rendimientos son los mismos.', D(50)),
  una('q69', 2, '¿Por qué un MEP homogéneo gasta más por kWh a carga baja que un MEC?', [['Porque su dosado se hace muy pobre.', 'Se mantiene cerca de 1.'], ['Porque estrangula la admisión.', 0], ['Porque su relación de compresión sube.', 'Es fija y, además, menor que la del MEC.']], 'La mariposa crea un vacío contra el que trabaja el pistón.', D(50)),
  una('q70', 2, 'Un motor va a 2.000 rpm con el acelerador a fondo. ¿Qué se puede afirmar?', [['Que da su potencia máxima.', 'Esa se alcanza a un régimen mucho mayor.'], ['Que está a plena carga.', 0], ['Que gasta el mínimo por hora.', 'Con menos carga gastaría menos por hora.']], 'La carga se compara con lo que puede dar a ese mismo régimen.', D(50)),
  num('q71', 3, 'Un MEP de cuatro tiempos y 2 litros gira a 3.600 rpm con ηv = 0,85, ρ = 1,18 kg/m³, FR = 1, Fe = 1/14,6, Hc = 43.000 kJ/kg y ηe = 0,33. ¿Qué potencia da, en kW?', 58.5, 'kW', () => .85 * 2e-3 * 1.18 * 30 / 14.6 * 43000 * .33, 'ṁa = 0,85 · 0,002 · 1,18 · 30 = 0,06018 kg/s. ṁf = 0,06018 / 14,6 = 4,122 · 10⁻³ kg/s. Potencia: 4,122 · 10⁻³ · 43.000 · 0,33 = 58,5 kW.', D(50)));

/* ---------- 12. Curvas ---------- */
L.push({ id: 'mt2-curvas', titulo: 'Curvas del motor', minutos: 11, bloque: 'Funcionamiento', fuente: D('51 y 52'),
  objetivo: 'Leer las curvas a plena carga y el mapa de consumo, y situar los puntos importantes.',
  pasos: [
    { id: 'mt2-curvas-plena', titulo: 'A plena carga', fuente: D(51), montar: MOT.curvas, html: r`
      <p>Con el acelerador a fondo, se mide a cada régimen el par, la potencia y el consumo específico.</p>
      <h3>El par llega antes que la potencia</h3>
      <p>El par sube, tiene un máximo y baja. La potencia es par por régimen: sigue creciendo aunque el par ya baje, hasta que el par cae más deprisa de lo que sube el régimen.</p>
      <h3>El consumo</h3>
      <p>El mínimo de consumo específico suele quedar <b>cerca del par máximo</b>.</p>
      <p>Por la izquierda, las curvas acaban en el <b>ralentí</b>, por debajo del cual el motor se para. Por la derecha, en el <b>régimen máximo</b> que aguanta.</p>
      <p>El simulador usa un motor inventado de 1,6 litros y dibuja cada curva en tanto por ciento de su máximo.</p>`,
      confusion: 'Un motor no gasta menos por kWh en su punto de potencia máxima, sino cerca del de par máximo.',
      comprueba: una('c42', 2, 'Se sube el régimen desde el de par máximo hacia el de potencia máxima, a plena carga. ¿Qué pasa?', [['Suben el par y la potencia.', 'El par ya ha pasado su máximo.'], ['Baja el par y sube la potencia.', 0], ['Bajan los dos.', 'La potencia baja solo después de su máximo.']], 'El régimen crece más deprisa de lo que cae el par, así que el producto todavía aumenta.') },
    { id: 'mt2-curvas-elastico', titulo: 'Un motor elástico', fuente: D(51), html: r`
      <p>Un motor es <b>elástico</b> si da mucho par en un margen de régimen <b>ancho</b>. Se conduce con pocos cambios de marcha.</p>
      ${MOT.elastico}
      <h3>Por qué ayuda</h3>
      <p>Si aparece una cuesta y el régimen baja, un motor elástico mantiene o sube el par y sigue tirando. Uno poco elástico se cae y obliga a reducir.</p>
      <h3>Un caso extremo</h3>
      <p>Un turbodiésel V12 de coche daba 1.000 N·m en un margen ancho y 368 kW de potencia máxima. La sobrealimentación permite limitar el par y dejarlo plano.</p>`,
      comprueba: num('c43', 2, 'Un motor da 1.000 N·m a 2.500 rpm. ¿Qué potencia tiene en ese punto, en kW?', 261.8, 'kW', () => 1000 * 2 * Math.PI * 2500 / 60 / 1000, 'Ẇ = M · 2πn = 1.000 · 2π · 41,67 = 261.800 W.') },
    { id: 'mt2-curvas-mapa', titulo: 'El mapa de consumo', fuente: D(52), montar: MOT.mapa, html: r`
      <p>Las curvas de <b>isoconsumo</b> unen los puntos con el mismo consumo específico. Funcionan como las curvas de nivel de un mapa: en el eje horizontal, el régimen; en el vertical, el par o la pme.</p>
      <h3>Dónde está el mejor punto</h3>
      <p>El mínimo cae a <b>carga alta y régimen medio</b>. Un MEP típico ronda ahí los 235 g/kWh y un MEC, los 202.</p>
      <ol><li>Con <b>poca carga</b>, las pérdidas mecánicas pesan mucho.</li><li>A <b>régimen alto</b>, los rozamientos crecen.</li><li>A <b>régimen muy bajo</b>, el gas tiene más tiempo para perder calor.</li></ol>
      <h3>Consecuencia práctica</h3>
      <p>Para la misma potencia, suele gastar menos una marcha larga: menos régimen y más carga.</p>`,
      confusion: 'El punto de menor consumo específico no es el de menor consumo por hora. Al ralentí se gasta poco por hora, pero no se obtiene trabajo.',
      comprueba: una('c44', 2, 'Un coche necesita 20 kW para ir a velocidad constante. ¿Con qué marcha gastará menos, en general?', [['Con una corta, a régimen alto y poca carga.', 'Aumentan los rozamientos y las pérdidas pesan más.'], ['Con una larga, a régimen bajo y más carga.', 0], ['Da igual, porque la potencia es la misma.', 'El consumo específico depende del punto del mapa.']], 'La marcha larga acerca el motor a la zona de menor consumo.') }],
  cierre: ['El par máximo llega a menos régimen que la potencia máxima.', 'El consumo específico mínimo está cerca del par máximo.', 'Un motor elástico da mucho par en un margen ancho de régimen.', 'En el mapa, el mínimo cae a carga alta y régimen medio.'] });
test('mt2-curvas',
  una('q72', 1, 'En las curvas a plena carga, ¿qué máximo aparece a menor régimen?', [['El de par.', 0], ['El de potencia.', 'Llega después.'], ['Los dos a la vez.', 'Solo pasaría si el motor se cortara justo ahí.']], 'La potencia sigue creciendo mientras el régimen compense la caída del par.', D(51)),
  una('q73', 2, '¿Qué caracteriza a un motor elástico?', [['Que alcanza un régimen máximo muy alto.', 'No es eso.'], ['Que tiene un par alto en un margen ancho.', 0], ['Que su potencia no depende del régimen.', 'Siempre depende.'], ['Que tiene un consumo específico constante.', 'Se habla del par.']], 'Permite conducir con menos cambios de marcha.', D(51)),
  una('q74', 2, '¿Dónde está el consumo específico mínimo en el mapa?', [['A carga baja y régimen bajo.', 'Las pérdidas mecánicas pesan demasiado.'], ['A régimen máximo.', 'Los rozamientos son muy grandes.'], ['A carga alta y régimen medio.', 0]], 'Ahí el equilibrio entre pérdidas mecánicas y térmicas es el mejor.', D(52)),
  num('q75', 2, 'Un motor da 150 N·m a 3.600 rpm y 125 N·m a 5.400 rpm. ¿Cuántos kW más da en el segundo punto?', 14.14, 'kW', () => (125 * 90 - 150 * 60) * 2 * Math.PI / 1000, 'Primero: 150 · 2π · 60 = 56,5 kW. Segundo: 125 · 2π · 90 = 70,7 kW. La diferencia es de 14,1 kW, aunque el par sea menor.', D(51)),
  una('q76', 2, '¿Por qué sube tanto el consumo específico a poca carga?', [['Porque baja el poder calorífico.', 'El combustible es el mismo.'], ['Porque las pérdidas mecánicas se reparten entre poco trabajo.', 0], ['Porque la relación de compresión sube al bajar la carga del motor.', 'Es fija.']], 'El rendimiento mecánico cae y, en un MEP, se suma el estrangulamiento.', D(52)),
  num('q77', 2, 'Un MEC está en su mejor punto, con 202 g/kWh, y quema gasóleo de 42.500 kJ/kg. ¿Cuál es su rendimiento efectivo, en %?', 41.9, '%', () => 3600 / (202 * 42.5) * 100, 'ηe = 3.600 / (202 · 42,5) = 0,419.', D('49 y 52')));

/* ---------- 13. Balance ---------- */
L.push({ id: 'mt2-balance', titulo: 'Balance de energía y cogeneración', minutos: 12, bloque: 'Funcionamiento', fuente: D('53 y 54'),
  objetivo: 'Repartir la energía del combustible y decidir de dónde se puede sacar calor útil.',
  pasos: [
    { id: 'mt2-balance-reparto', titulo: 'Adónde va la energía', fuente: D(53), html: r`
      <p>La energía del combustible se reparte entre siete salidas:</p>
      <p>\[ \begin{aligned} \dot m_f H_c = {}& P_e + P_{aux} + \dot Q_r + \dot Q_a \\ &+ \dot Q_{conv} + \dot Q_{ge} + \dot Q_{res} \end{aligned} \]</p>
      ${MOT.rangos}
      <p>Son la potencia del eje, los auxiliares, el refrigerante, el aceite, las paredes, los gases de escape y lo que queda sin quemar.</p>
      <h3>Una regla rápida</h3>
      <p>Más o menos un tercio va al eje, un tercio a la refrigeración y un tercio al escape. Los rangos no se pueden sumar por sus valores centrales: si uno es alto, otro es bajo.</p>
      <h3>¿Y el rozamiento?</h3>
      <p>Acaba en calor. No tiene una salida propia porque ya está dentro del refrigerante y del aceite.</p>`,
      comprueba: num('c45', 2, 'Un motor quema combustible por valor de 200 kW. Da 72 kW en el eje, y 58 kW van al refrigerante, 14 al aceite, 6 a auxiliares, 12 a las paredes y 4 quedan sin quemar. ¿Cuánto sale por el escape, en kW?', 34, 'kW', () => 200 - 72 - 58 - 14 - 6 - 12 - 4, 'Es lo que falta: 200 − 72 − 58 − 14 − 6 − 12 − 4 = 34 kW, un 17 %.') },
    { id: 'mt2-balance-escape', titulo: 'La cuenta del escape', fuente: D(53), montar: MOT.reparto, html: r`
      <p>El calor de los gases se mide desde la temperatura ambiente. Por el escape sale todo lo que ha entrado, aire y combustible:</p>
      <p>\[ \dot Q_{ge} = (\dot m_a + \dot m_f)\,c_p\,(T_{esc} - T_{amb}) \]</p>
      <h3>Con números</h3>
      <p>Salen 0,5 kg/s de gases a 420 ºC con c<sub>p</sub> = 1,1 kJ/(kg·K) y ambiente a 20 ºC: 0,5 · 1,1 · 400 = <b>220 kW</b>.</p>
      <h3>Mezcla pobre, gases más fríos</h3>
      <p>Con la misma energía en el escape, un motor pobre mueve más aire y sus gases salen a menos temperatura. Por eso el escape de un diésel suele estar más frío que el de uno de gasolina.</p>
      <p>En el simulador, el aceite se lleva 7, las paredes 6, los auxiliares 3 y queda sin quemar 2. H<sub>c</sub> = 42.500 kJ/kg y F<sub>e</sub> = 1/14,6.</p>`,
      confusion: 'En el escape hay que sumar el combustible al aire. Con mezcla pobre se nota poco, pero la masa que sale es la suma.',
      comprueba: num('c46', 2, 'Entran 1 kg/s de aire y 0,04 kg/s de combustible. Los gases salen a 380 ºC, con cp = 1,1 kJ/(kg·K) y ambiente a 20 ºC. ¿Qué potencia térmica llevan, en kW?', 411.8, 'kW', () => 1.04 * 1.1 * 360, '1,04 · 1,1 · (380 − 20) = 411,8 kW.') },
    { id: 'mt2-balance-cogeneracion', titulo: 'Aprovechar el calor', fuente: D(54), montar: MOT.cogenera, html: r`
      <p>La <b>cogeneración</b> usa ese calor para calentar agua, dar vapor o mover un proceso. Con motores alternativos hay desde unos pocos kW hasta 20 MW eléctricos.</p>
      <h3>Cuatro fuentes de calor</h3>
      <table><tr><th>Fuente</th><th>Temperatura</th><th>Para qué sirve</th></tr><tr><td>Gases de escape</td><td>Alta</td><td>Vapor o agua muy caliente</td></tr><tr><td>Agua de los cilindros</td><td>Media, sobre 90 ºC</td><td>Agua caliente y calefacción</td></tr><tr><td>Aceite</td><td>Media</td><td>Precalentar agua</td></tr><tr><td>Aire de sobrealimentación</td><td>De media a baja</td><td>Precalentar agua</td></tr></table>
      <p>Los gases son la fuente más valiosa porque están más calientes. Las otras dan mucha energía, pero solo sirven si alguien necesita agua templada.</p>`,
      comprueba: una('c47', 2, 'Una fábrica necesita vapor a 170 ºC. ¿De dónde lo saca un motor de cogeneración?', [['Del agua de los cilindros.', 'Está a unos 90 ºC: no puede dar vapor a 170 ºC.'], ['Del aceite.', 'Tampoco llega a esa temperatura.'], ['De los gases de escape.', 0]], 'El calor solo pasa de lo caliente a lo frío. Los gases son los únicos por encima de 170 ºC.') }],
  cierre: ['Eje, de 30 a 40 %; refrigeración, de 25 a 35 %; escape, de 20 a 35 %.', 'El rozamiento termina en el refrigerante y en el aceite.', 'El calor del escape se calcula con el caudal de aire más el de combustible.', 'En cogeneración, los gases de escape son la fuente de más temperatura.'] });
test('mt2-balance',
  una('q78', 2, '¿Qué parte de la energía del combustible se lleva la refrigeración?', [['Del 1 al 4 %.', 'Es lo que queda sin quemar.'], ['Del 6 al 10 %.', 'Es la parte del aceite.'], ['Del 25 al 35 %.', 0], ['Del 50 al 60 %.', 'Demasiado: no quedaría sitio para el eje y el escape.']], 'Es parecida a la que sale por el eje.', D(53)),
  una('q79', 2, '¿Dónde acaba la energía perdida por rozamiento?', [['En los gases sin quemar.', 'Eso es energía química que no se aprovecha.'], ['En el refrigerante y en el aceite, como calor.', 0], ['En ningún sitio, porque el rozamiento la destruye.', 'La energía no desaparece.']], 'El rozamiento calienta las piezas, y ese calor se lo llevan los dos líquidos.', D(53)),
  num('q80', 3, 'Un motor de 500 kW con ηe = 0,40 pierde el 28 % en gases de escape. Su caudal de gases es de 0,9 kg/s, con cp = 1,1 kJ/(kg·K) y ambiente a 25 ºC. ¿A qué temperatura salen, en ºC?', 378.5, 'ºC', () => 25 + .28 * 500 / .4 / (.9 * 1.1), 'Combustible: 500 / 0,40 = 1.250 kW. Escape: 350 kW. ΔT = 350 / (0,9 · 1,1) = 353,5 K, y T = 378,5 ºC.', D(53)),
  una('q81', 1, '¿Cuál es la fuente de calor a más temperatura en un motor de cogeneración?', [['El agua de los cilindros.', 'Ronda los 90 ºC.'], ['El aceite.', 'Está a temperatura parecida a la del agua.'], ['Los gases de escape.', 0], ['El aire de sobrealimentación.', 'Está bastante más frío que los gases.']], 'Salen a varios cientos de grados.', D(54)),
  num('q82', 2, 'Un motor de cogeneración quema 2.000 kW, da 820 kW eléctricos y aprovecha 780 kW de calor. ¿Cuál es su rendimiento global, en %?', 80, '%', () => (820 + 780) / 2000 * 100, '(820 + 780) / 2.000 = 0,80.', D(54)),
  una('q83', 2, 'Con la misma energía en los gases de escape, ¿qué motor los tiene más calientes?', [['El de mezcla estequiométrica.', 0], ['El de mezcla pobre.', 'Reparte la energía entre más masa de gas.'], ['Los dos igual.', 'El caudal de gases es distinto.']], 'Mueve menos aire para quemar el mismo combustible, así que cada kilo de gas lleva más energía.', D(53)));

/* ---------- 14. Ciclos teóricos ---------- */
L.push({ id: 'mt2-ciclos', titulo: 'Ciclos teóricos', minutos: 15, bloque: 'Ciclos', fuente: D('56 a 58'),
  objetivo: 'Reconocer los ciclos Otto, Diesel y de presión limitada, calcular su rendimiento y saber qué lo mejora.',
  pasos: [
    { id: 'mt2-ciclos-modelo', titulo: 'Un motor simplificado', fuente: D(56), html: r`
      <p>Un <b>ciclo teórico</b> cambia el motor por una masa fija de gas ideal que da vueltas al mismo circuito. No hay válvulas, ni llama, ni pérdidas de calor.</p>
      <table><tr><th>En el motor</th><th>En el ciclo teórico</th></tr><tr><td>Compresión y expansión con pérdidas</td><td>Adiabáticas y reversibles</td></tr><tr><td>Combustión</td><td>Calor que entra desde fuera</td></tr><tr><td>Escape y admisión</td><td>Calor que sale a volumen constante</td></tr></table>
      <h3>Cuánto calor entra</h3>
      <p>Por cada kilo de mezcla, el que soltaría su combustible. F es el dosado absoluto:</p>
      <p>\[ q_{ap} = \frac{F\,H_c}{1 + F} \]</p>
      <h3>Para qué sirve</h3>
      <p>Da un techo de rendimiento y dice qué parámetros importan. El <b>coeficiente de calidad</b> mide lo cerca que está un motor de ese techo: η<sub>e</sub> entre el rendimiento teórico.</p>`,
      confusion: 'El coeficiente de calidad compara el rendimiento efectivo, el del eje, con el del ciclo teórico. No usa el indicado.',
      comprueba: num('c48', 2, 'El ciclo teórico de un motor rinde 0,60 y el motor, 0,36 en el eje. ¿Cuál es su coeficiente de calidad?', .6, '', () => .36 / .6, '0,36 / 0,60 = 0,60. El motor aprovecha el 60 % de lo que permitiría su ciclo teórico.') },
    { id: 'mt2-ciclos-ottodiesel', titulo: 'Otto y Diesel', fuente: D(57), html: r`
      <div class="esquema"><div class="tono-c"><b>Otto, para los MEP</b><strong>Calor a volumen constante</strong><p>La llama es rápida y el pistón apenas se mueve.</p></div><div class="tono-g"><b>Diesel, para los MEC lentos</b><strong>Calor a presión constante</strong><p>Se inyecta mientras el pistón baja.</p></div></div>
      <h3>Otto</h3>
      <p>Su rendimiento solo depende de la relación de compresión y de γ:</p>
      <p>\[ \eta_{Otto} = 1 - \frac{1}{r^{\gamma-1}} \]</p>
      <p>Con r = 10 y γ = 1,4 sale 1 − 1/2,512 = <b>0,602</b>.</p>
      <h3>Diesel</h3>
      <p>Aparece β, cuánto crece el volumen mientras entra el calor: β = v₃/v₂.</p>
      <p>\[ \eta_{Diesel} = 1 - \frac{1}{r^{\gamma-1}}\,\frac{\beta^\gamma - 1}{\gamma(\beta - 1)} \]</p>
      <p>Con r = 17, γ = 1,4 y β = 2 sale <b>0,623</b>.</p>`,
      confusion: 'El rendimiento del ciclo Otto no depende del dosado; el del Diesel, sí. Más combustible alarga la entrada de calor y sube β.',
      comprueba: num('c49', 2, '¿Cuánto vale el rendimiento de un ciclo Otto con r = 9 y γ = 1,4, en %?', 58.5, '%', () => (1 - 9 ** -.4) * 100, '9^0,4 = 2,408. 1 − 1/2,408 = 0,585.') },
    { id: 'mt2-ciclos-limitada', titulo: 'Presión limitada', fuente: D(57), montar: MOT.ciclos3, html: r`
      <p>Los MEC rápidos queman una parte de golpe y otra poco a poco. El ciclo de <b>presión limitada</b> lo imita: el calor entra primero a volumen constante, hasta un tope de presión, y después a presión constante.</p>
      <p>\[ \eta = 1 - \frac{1}{r^{\gamma-1}}\,\frac{\alpha\beta^\gamma - 1}{(\alpha - 1) + \gamma\alpha(\beta - 1)} \]</p>
      <p>α = p₃/p₂ es el salto de presión y β, el aumento de volumen a presión constante.</p>
      <h3>Es la fórmula madre</h3>
      <ol><li>Con β = 1 no hay tramo a presión constante: queda el <b>Otto</b>.</li><li>Con α = 1 no hay salto de presión: queda el <b>Diesel</b>.</li></ol>
      <p>El simulador usa aire con γ = 1,4, que parte de 1 bar y 300 K.</p>`,
      comprueba: una('c50', 2, 'En la fórmula de presión limitada se pone α = 1. ¿Qué ciclo queda?', [['El Otto.', 'Ese sale con β = 1.'], ['El Diesel.', 0], ['El de Carnot.', 'No es un caso particular de esta fórmula.']], 'Sin salto de presión, todo el calor entra a presión constante.') },
    { id: 'mt2-ciclos-efectos', titulo: 'Qué lo mejora', fuente: D(58), montar: MOT.etaR, html: r`
      <ol><li><b>Más relación de compresión</b>: sube el rendimiento, cada vez menos.</li><li><b>Más γ</b>: también lo sube. El aire solo tiene 1,4; los gases con combustible y muy calientes, alrededor de 1,3. Por eso ayuda la mezcla pobre.</li><li><b>Más dosado</b>: baja el del Diesel y no cambia el del Otto.</li><li><b>Más presión máxima</b>: en presión limitada, lo sube un poco.</li></ol>
      <h3>Otto o Diesel</h3>
      <p>A <b>igual relación de compresión</b>, el Otto rinde más. Pero el motor diésel real trabaja con mucha más compresión, y por eso acaba ganando.</p>
      <p>Con γ = 1,4: Otto a r = 10 da 0,602; Diesel a r = 17 con β = 2 da 0,623.</p>`,
      confusion: 'Que el ciclo Diesel rinda menos que el Otto a igual r no significa que un motor diésel rinda menos. No trabajan con la misma r.',
      comprueba: una('c51', 2, 'A igual relación de compresión y con el mismo gas, ¿qué ciclo rinde más?', [['El Diesel.', 'Su factor con β es mayor que 1 y resta rendimiento.'], ['El Otto.', 0], ['Los dos igual.', 'Solo si β tiende a 1.']], 'En el Otto todo el calor entra en el volumen mínimo y tiene toda la carrera para expandirse.') }],
  cierre: ['El ciclo teórico usa una masa fija de gas y cambia la combustión por calor que entra.', 'Otto: calor a volumen constante. Diesel: a presión constante. Presión limitada: primero uno y después otro.', 'El rendimiento sube con r y con γ.', 'A igual r, el Otto rinde más; el MEC gana porque trabaja con más r.', 'Coeficiente de calidad: rendimiento efectivo entre rendimiento teórico.'] });
test('mt2-ciclos',
  una('q84', 1, '¿Cómo entra el calor en el ciclo Otto?', [['A presión constante.', 'Es el Diesel.'], ['A volumen constante.', 0], ['A temperatura constante.', 'Es propio del ciclo de Carnot.']], 'Representa una combustión tan rápida que el pistón no se mueve.', D(57)),
  una('q85', 2, '¿Qué ciclo teórico representa mejor a un MEC rápido, como el de un coche?', [['El Otto.', 'Representa a los MEP.'], ['El Diesel.', 'Representa a los MEC lentos.'], ['El de presión limitada.', 0]], 'Tiene una parte de combustión brusca y otra progresiva, igual que las fases premezclada y por difusión.', D(57)),
  num('q86', 2, '¿Cuál es el rendimiento de un ciclo Otto con r = 11 y γ = 1,3, en %?', 51.3, '%', () => (1 - 11 ** -.3) * 100, '11^0,3 = 2,053. 1 − 1/2,053 = 0,513. Con γ = 1,4 sería 0,617: γ pesa mucho.', D('57 y 58')),
  num('q87', 3, 'Un ciclo Diesel tiene r = 16, γ = 1,4 y β = 2,2. ¿Cuál es su rendimiento, en %?', 60.4, '%', () => (1 - (2.2 ** 1.4 - 1) / (1.4 * 1.2) / 16 ** .4) * 100, '2,2^1,4 = 3,016. (3,016 − 1)/(1,4 · 1,2) = 1,200. 16^0,4 = 3,031. η = 1 − 1,200/3,031 = 0,604.', D(57)),
  una('q88', 2, 'Se inyecta más combustible en un motor que sigue el ciclo Diesel teórico. ¿Qué le pasa a su rendimiento?', [['Sube, porque hay más energía.', 'Hay más trabajo, pero peor aprovechado.'], ['Baja, porque β aumenta.', 0], ['No cambia, porque r es la misma.', 'Eso vale para el Otto.']], 'El último calor entra cuando el pistón ya ha bajado y le queda menos expansión.', D(58)),
  una('q89', 2, '¿Qué hipótesis no es del ciclo teórico?', [['La masa de gas no cambia.', 'Sí lo es.'], ['La compresión es adiabática.', 'Sí lo es.'], ['El gas cede calor a las paredes durante la expansión.', 0], ['El calor de la combustión se sustituye por calor que entra desde fuera.', 'Sí lo es.']], 'En el ciclo teórico la expansión es adiabática. Las pérdidas de calor son del motor real.', D(56)),
  num('q90', 2, 'Un motor quema una mezcla con F = 0,05 y Hc = 42.500 kJ/kg. ¿Cuánto calor aporta por kilo de mezcla, en kJ/kg?', 2023.8, 'kJ/kg', () => .05 * 42500 / 1.05, 'q = F·Hc/(1 + F) = 0,05 · 42.500 / 1,05 = 2.024 kJ/kg.', D(56)));

/* ---------- 15. Del teórico al real ---------- */
L.push({ id: 'mt2-real', titulo: 'Del ciclo teórico al motor real', minutos: 11, bloque: 'Ciclos', fuente: D('60 y 61'),
  objetivo: 'Explicar las pérdidas que separan el ciclo teórico del indicado y el indicado del efectivo.',
  pasos: [
    { id: 'mt2-real-comparar', titulo: 'Comparar en igualdad', fuente: D(60), html: r`
      <p>Para saber qué pierde un motor hay que compararlo con un ciclo teórico <b>equivalente</b>. Los dos deben tener en común:</p>
      <ol><li>La misma relación de compresión y la misma sucesión de procesos.</li><li>La misma presión y temperatura al empezar a comprimir.</li><li>El mismo combustible y la misma composición de la mezcla.</li><li>Las mismas presiones medias de admisión y de escape.</li><li>En los MEC, además, la misma presión máxima.</li></ol>
      ${GRAF.fig('Los cuatro escalones', '<div class="esquema flujo"><div class="tono-x"><b>Límite</b><strong>Carnot</strong><p>Solo mira las temperaturas.</p></div><div class="tono-g"><b>Modelo</b><strong>Teórico</strong><p>Gas ideal, sin pérdidas.</p></div><div class="tono-p"><b>En el pistón</b><strong>Indicado</strong><p>Lo que mide el indicador.</p></div><div class="tono-p"><b>En el eje</b><strong>Efectivo</strong><p>Lo que se aprovecha.</p></div></div>')}`,
      comprueba: una('c52', 2, 'Quieres saber cuánto pierde un MEC real. ¿Con qué ciclo teórico lo comparas?', [['Con uno Otto de r = 10.', 'Ni la compresión ni los procesos son los suyos.'], ['Con uno de su misma r y su misma presión máxima.', 0], ['Con el de Carnot entre sus mismas temperaturas extremas.', 'Es un límite general: no dice qué pérdidas tiene este motor.']], 'Si cambian dos cosas a la vez, no se sabe a cuál se debe la diferencia.') },
    { id: 'mt2-real-perdidas', titulo: 'Tres pérdidas en el cilindro', fuente: D(60), montar: MOT.perdidas, html: r`
      <p>El diagrama real queda <b>dentro</b> del teórico. Las esquinas se redondean por tres causas:</p>
      <div class="esquema"><div class="tono-c"><b>De tiempo</b><strong>La combustión tarda</strong><p>Empieza antes del PMS y acaba después: el pico baja.</p></div><div class="tono-g"><b>De calor</b><strong>Las paredes enfrían</strong><p>La curva de expansión va por debajo.</p></div><div class="tono-a"><b>De escape</b><strong>El vaciado tarda</strong><p>Se abre antes del PMI y se pierde el final.</p></div></div>
      <p>Las tres están entre el ciclo teórico y el <b>indicado</b>. El rozamiento no se ve aquí: el indicador mide solo el gas.</p>`,
      confusion: 'Hay dos grupos de pérdidas. Las de tiempo, calor y escape van del teórico al indicado. Las mecánicas, del indicado al efectivo.',
      comprueba: una('c53', 2, '¿Por qué el pico de presión real es más bajo y redondeado que el teórico?', [['Porque hay rozamiento en los segmentos.', 'El rozamiento no cambia la presión del gas.'], ['Porque la combustión no es instantánea.', 0], ['Porque se abre la válvula de escape.', 'Eso ocurre mucho después, cerca del PMI.']], 'Mientras se quema la mezcla, el pistón se mueve y el volumen cambia.') },
    { id: 'mt2-real-cascada', titulo: 'De Carnot al eje', fuente: D(61), montar: MOT.cascadaR, html: r`
      <table><tr><th>Rendimiento</th><th>Valor típico</th><th>Qué se descuenta</th></tr><tr><td>Carnot</td><td>0,85</td><td>Nada: es el límite</td></tr><tr><td>Teórico</td><td>0,55 en MEP, 0,68 en MEC</td><td>El ciclo no es el de Carnot</td></tr><tr><td>Indicado</td><td>0,40 a 0,57</td><td>Tiempo, calor y escape</td></tr><tr><td>Efectivo</td><td>0,30 a 0,52</td><td>Pérdidas mecánicas</td></tr></table>
      <h3>El último escalón</h3>
      <p>Las pérdidas mecánicas son rozamiento, bombeo y auxiliares. El <b>bombeo</b> crece al estrangular la admisión. En un dos tiempos, ese trabajo lo hace la bomba de barrido o el cárter.</p>
      <h3>Con números</h3>
      <p>Si el teórico es 0,60, el indicado 0,45 y el efectivo 0,36, entonces η<sub>m</sub> = 0,36 / 0,45 = 0,80 y la calidad es 0,36 / 0,60 = 0,60.</p>`,
      comprueba: num('c54', 2, 'Un motor tiene ηi = 0,48 y ηe = 0,408. ¿Cuánto vale su rendimiento mecánico, en %?', 85, '%', () => .408 / .48 * 100, 'ηm = ηe/ηi = 0,408 / 0,48 = 0,85.') }],
  cierre: ['Para comparar, el ciclo teórico debe tener la misma r, el mismo estado inicial y la misma mezcla.', 'Del teórico al indicado se pierde por tiempo, calor y escape.', 'Del indicado al efectivo se pierde por rozamiento, bombeo y auxiliares.', 'Efectivo típico: de 0,30 a 0,52.'] });
test('mt2-real',
  una('q91', 2, '¿Qué pérdida está entre el rendimiento indicado y el efectivo?', [['La de calor a las paredes.', 'Está entre el teórico y el indicado.'], ['La del rozamiento de los segmentos.', 0], ['La de la combustión lenta.', 'Está entre el teórico y el indicado.'], ['La de abrir el escape antes del PMI.', 'Está entre el teórico y el indicado.']], 'El indicado acaba en el pistón. Lo que falta hasta el eje son pérdidas mecánicas.', D('60 y 61')),
  una('q92', 1, 'Ordena de mayor a menor los rendimientos de un motor.', [['Teórico, Carnot, indicado, efectivo.', 'Carnot es el límite superior.'], ['Carnot, teórico, efectivo, indicado.', 'El efectivo es menor que el indicado.'], ['Carnot, teórico, indicado, efectivo.', 0]], 'En cada escalón se descuenta un grupo de pérdidas.', D(61)),
  una('q93', 2, 'Se quiere reducir la pérdida de tiempo de un MEP. ¿Qué ayuda?', [['Aumentar la turbulencia.', 0], ['Refrigerar más la culata.', 'Aumentaría la pérdida de calor.'], ['Abrir antes el escape.', 'Aumentaría la pérdida de escape.']], 'La llama va más deprisa y la combustión se acerca a un volumen constante.', D('13 y 60')),
  num('q94', 2, 'El ciclo teórico rinde 0,62. El motor da 0,372 en el eje, con ηm = 0,8. ¿Cuál es su rendimiento indicado, en %?', 46.5, '%', () => .372 / .8 * 100, 'ηi = ηe/ηm = 0,372 / 0,8 = 0,465. El dato del ciclo teórico no hace falta.', D(61)),
  una('q95', 2, 'Un MEP pasa de plena carga a carga baja cerrando la mariposa. ¿Qué pérdida crece?', [['La de bombeo.', 0], ['La de escape espontáneo.', 'Hay menos presión al abrir el escape: baja.'], ['La de los gases sin quemar, porque la mezcla es más pobre.', 'El dosado se mantiene.']], 'El pistón aspira contra una presión menor y el lazo de renovación se agranda.', D(61)),
  una('q96', 3, '¿Por qué se abre el escape antes del PMI si así se pierde trabajo de expansión?', [['Porque así el cilindro pierde menos calor por las paredes.', 'No es esa la razón.'], ['Porque ahorra más trabajo en la carrera de escape.', 0], ['Porque aumenta la relación de compresión.', 'No la cambia.']], 'Es un compromiso: se pierde una esquina del lazo de trabajo para que el pistón no suba contra tanta presión.', D('19 y 60')));

/* ---------- Problemas ---------- */
const FP = 'Problema propio, del mismo tipo que los de clase';
const ap = (texto, valor, unidad, calc) => ({ texto, valor, unidad, calc, tol: .015 });
const prob = (n, leccion, nivel, titulo, texto, apartados, pasos, error, pista) => ({ id: 'mot-t2-p' + n, tipo: 'num', leccion, nivel, titulo, texto: texto.map(t => `<p>${t}</p>`).join(''), apartados, pista, propuesta: true, fuente: FP, explica: `<ol>${pasos.map(p => `<li>${p}</li>`).join('')}</ol><p>${error}</p>` });
const pi = Math.PI, ro = (p, T) => p * 1e5 / 287 / T;
const V1 = 8 * pi * .13 ** 2 / 4 * .15, V7 = 7 * pi * .6 ** 2 / 4 * 2.4, V12 = 6 * pi * .128 ** 2 / 4 * .166, W12 = 2300 * 2 * pi * 20 / 1000, m12 = W12 * 195 / 3600 / 1000;
const problemas = [
  prob(1, 'mt2-geometria', 1, 'Motor de gas para un invernadero', ['Un motor de cuatro tiempos y ocho cilindros tiene 130 mm de diámetro y 150 mm de carrera. Trabaja con una velocidad media del pistón de 9 m/s y una pme de 16 bar. Su relación de compresión es 12.'],
    [ap('Cilindrada total', 15.93, 'litros', () => V1 * 1000), ap('Volumen de la cámara de combustión de un cilindro', 181, 'cm³', () => V1 / 8 / 11 * 1e6), ap('Régimen', 1800, 'rpm', () => 9 / .3 * 60), ap('Potencia efectiva', 382.3, 'kW', () => 16e5 * V1 * 30 / 2 / 1000), ap('Par', 2028, 'N·m', () => 16e5 * V1 / 4 / pi)],
    ['<b>Cilindrada unitaria:</b> π · 0,13² / 4 · 0,15 = 1,991 · 10⁻³ m³. Con ocho cilindros, <b>15,93 litros</b>.', '<b>Cámara:</b> 1.991 / (12 − 1) = <b>181 cm³</b>.', '<b>Régimen:</b> n = 9 / (2 · 0,15) = 30 vueltas/s = <b>1.800 rpm</b>.', '<b>Potencia:</b> 16 · 10⁵ · 0,01593 · 30 / 2 = 382.300 W = <b>382,3 kW</b>.', '<b>Par:</b> 382.300 / (2π · 30) = <b>2.028 N·m</b>.'], 'Si la potencia te sale 765 kW, has olvidado que un cuatro tiempos hace un ciclo cada dos vueltas.', 'La velocidad media te da el régimen. Con él y la pme sale la potencia.'),
  prob(2, 'mt2-llenado', 2, '¿A qué presión sopla el turbo?', ['Un motor diésel de cuatro tiempos y 2,2 litros, con turbo y postenfriador, gira a 3.500 rpm. Consume 0,13 kg/s de aire con un rendimiento volumétrico de 0,92, referido a la salida del postenfriador, donde el aire está a 50 ºC.', 'El dosado relativo es 0,7, con Fe = 1/14,6 y Hc = 42.500 kJ/kg. El rendimiento efectivo es del 38 %. Toma R = 287 J/(kg·K).'],
    [ap('Densidad del aire a la entrada del motor', 2.202, 'kg/m³', () => .13 / (.92 * 2.2e-3 * 3500 / 120)), ap('Presión a la salida del postenfriador', 2.04, 'bar', () => .13 / (.92 * 2.2e-3 * 3500 / 120) * 287 * 323 / 1e5), ap('Caudal de combustible', 6.23, 'g/s', () => .13 * .7 / 14.6 * 1000), ap('Potencia efectiva', 100.7, 'kW', () => .13 * .7 / 14.6 * 42500 * .38), ap('Presión media efectiva', 15.7, 'bar', () => .13 * .7 / 14.6 * 42500 * .38 * 1000 / (2.2e-3 * 3500 / 120) / 1e5)],
    ['<b>Volumen por segundo:</b> 0,0022 · 58,33 / 2 = 0,06417 m³/s.', '<b>Densidad:</b> 0,13 / (0,92 · 0,06417) = <b>2,202 kg/m³</b>.', '<b>Presión:</b> 2,202 · 287 · 323 = 204.100 Pa = <b>2,04 bar</b>.', '<b>Combustible:</b> 0,13 · 0,7 / 14,6 = 6,233 · 10⁻³ kg/s = <b>6,23 g/s</b>.', '<b>Potencia:</b> 6,233 · 10⁻³ · 42.500 · 0,38 = <b>100,7 kW</b>.', '<b>pme:</b> 100.700 / 0,06417 = 15,7 · 10⁵ Pa = <b>15,7 bar</b>.'], 'Usa la temperatura en kelvin. Con 50 en lugar de 323, la presión sale absurda.', 'Despeja la densidad del rendimiento volumétrico y después aplica la ecuación del gas ideal.'),
  prob(3, 'mt2-llenado', 2, '¿Se llena bien este motor?', ['Un motor de gasolina de aspiración natural, cuatro tiempos y 1,4 litros da 64 kW a 5.500 rpm. Su rendimiento efectivo es del 31 %. Trabaja con mezcla estequiométrica, Fe = 1/14,6 y Hc = 43.000 kJ/kg.', 'El ambiente está a 1,013 bar y 25 ºC. Toma R = 287 J/(kg·K).'],
    [ap('Consumo de combustible', 17.28, 'kg/h', () => 64 / .31 / 43000 * 3600), ap('Consumo específico', 270.1, 'g/kWh', () => 3600 / .31 / 43), ap('Caudal de aire', 70.1, 'g/s', () => 64 / .31 / 43000 * 14.6 * 1000), ap('Rendimiento volumétrico', .922, '', () => 64 / .31 / 43000 * 14.6 / (1.4e-3 * 5500 / 120 * ro(1.013, 298))), ap('Presión media efectiva', 9.97, 'bar', () => 64000 / (1.4e-3 * 5500 / 120) / 1e5)],
    ['<b>Combustible:</b> 64 / (0,31 · 43.000) = 4,801 · 10⁻³ kg/s = <b>17,28 kg/h</b>.', '<b>Consumo específico:</b> 17.280 / 64 = <b>270 g/kWh</b>.', '<b>Aire:</b> 4,801 · 14,6 = <b>70,1 g/s</b>.', '<b>Densidad ambiente:</b> 101.300 / (287 · 298) = 1,184 kg/m³.', '<b>Volumen por segundo:</b> 0,0014 · 91,67 / 2 = 0,06417 m³/s. <b>ηv</b> = 0,0701 / (0,06417 · 1,184) = <b>0,922</b>.', '<b>pme:</b> 64.000 / 0,06417 = <b>9,97 bar</b>.'], 'Está dentro del máximo normal, entre 0,9 y 0,95: el motor se llena muy bien.', 'Ve de la potencia al combustible, del combustible al aire y del aire al llenado.'),
  prob(4, 'mt2-regulacion', 3, 'La misma potencia, con chispa o sin ella', ['Dos motores de cuatro tiempos y 2 litros dan 9 kW a 2.400 rpm. El primero es de gasolina, con mezcla homogénea y estequiométrica, Hc = 43.000 kJ/kg y un rendimiento efectivo del 27 % en ese punto. El segundo es diésel, con ηv = 0,88, Hc = 42.500 kJ/kg y un rendimiento efectivo del 33 %.', 'En los dos, Fe = 1/14,6 y la densidad de referencia es 1,18 kg/m³.'],
    [ap('Rendimiento volumétrico del de gasolina', .24, '', () => 9 / .27 / 43000 * 14.6 / (2e-3 * 1.18 * 20)), ap('Dosado relativo del diésel', .226, '', () => 9 / .33 / 42500 * 14.6 / (.88 * 2e-3 * 1.18 * 20)), ap('Consumo del de gasolina', 2.79, 'kg/h', () => 9 / .27 / 43000 * 3600), ap('Consumo del diésel', 2.31, 'kg/h', () => 9 / .33 / 42500 * 3600)],
    ['<b>Aire que cabría:</b> 0,002 · 1,18 · 40 / 2 = 0,0472 kg/s.', '<b>Gasolina:</b> ṁf = 9 / (0,27 · 43.000) = 7,752 · 10⁻⁴ kg/s = <b>2,79 kg/h</b>. El aire es 14,6 veces más: 0,01132 kg/s.', '<b>Su llenado:</b> 0,01132 / 0,0472 = <b>0,24</b>. La mariposa está casi cerrada.', '<b>Diésel:</b> ṁf = 9 / (0,33 · 42.500) = 6,417 · 10⁻⁴ kg/s = <b>2,31 kg/h</b>. Entran 0,88 · 0,0472 = 0,04154 kg/s de aire.', '<b>Su dosado relativo:</b> 6,417 · 10⁻⁴ / 0,04154 · 14,6 = <b>0,226</b>.'], 'Uno baja la potencia cerrando el aire; el otro, inyectando menos. El diésel gasta un 17 % menos de masa en este punto.', 'En los dos se empieza igual: potencia entre rendimiento y poder calorífico. Cambia lo que queda por averiguar.'),
  prob(5, 'mt2-curvas', 2, 'Par máximo y potencia máxima', ['Un motor turbo de cuatro tiempos y 1,5 litros se mide a plena carga en dos puntos. A 2.000 rpm da 180 N·m y gasta 245 g/kWh. A 5.500 rpm da 145 N·m y gasta 285 g/kWh.'],
    [ap('Potencia a 2.000 rpm', 37.7, 'kW', () => 180 * 2 * pi * 2000 / 60 / 1000), ap('Potencia a 5.500 rpm', 83.5, 'kW', () => 145 * 2 * pi * 5500 / 60 / 1000), ap('pme a 2.000 rpm', 15.08, 'bar', () => 4 * pi * 180 / 1.5e-3 / 1e5), ap('Consumo a 2.000 rpm', 9.24, 'kg/h', () => 180 * 2 * pi * 2000 / 60 / 1000 * .245), ap('Consumo a 5.500 rpm', 23.8, 'kg/h', () => 145 * 2 * pi * 5500 / 60 / 1000 * .285)],
    ['<b>A 2.000 rpm:</b> 180 · 209,4 rad/s = <b>37,7 kW</b>.', '<b>A 5.500 rpm:</b> 145 · 576 rad/s = <b>83,5 kW</b>.', '<b>pme:</b> 4π · 180 / 0,0015 = 15,08 · 10⁵ Pa = <b>15,08 bar</b>.', '<b>Consumos:</b> 37,7 · 0,245 = <b>9,24 kg/h</b> y 83,5 · 0,285 = <b>23,8 kg/h</b>.'], 'El par baja un 19 %, pero el régimen se multiplica por 2,75, así que la potencia es más del doble. El consumo por kWh es peor en el punto de potencia máxima.', 'La pme se puede sacar del par sin conocer el régimen.'),
  prob(6, 'mt2-balance', 3, 'Motor de cogeneración en una fábrica de papel', ['Un motor de gas natural consume 2.900 kW de combustible y da 1.200 kW en el eje. El alternador rinde el 96 %. Entran 1,75 kg/s de aire. El gas tiene Hc = 48.000 kJ/kg y un dosado estequiométrico de 1/17,2.', 'Los gases salen a 410 ºC, con cp = 1,1 kJ/(kg·K), y se enfrían hasta 120 ºC para dar vapor. Del agua de los cilindros se aprovecha un 17 % de la energía del combustible.'],
    [ap('Rendimiento efectivo', 41.4, '%', () => 1200 / 2900 * 100), ap('Dosado relativo', .594, '', () => 2900 / 48000 / 1.75 * 17.2), ap('Calor recuperado de los gases', 577.5, 'kW', () => (1.75 + 2900 / 48000) * 1.1 * 290), ap('Potencia eléctrica', 1152, 'kW', () => 1200 * .96), ap('Rendimiento global', 76.6, '%', () => (1152 + (1.75 + 2900 / 48000) * 1.1 * 290 + .17 * 2900) / 2900 * 100)],
    ['<b>Rendimiento efectivo:</b> 1.200 / 2.900 = <b>41,4 %</b>.', '<b>Combustible:</b> 2.900 / 48.000 = 0,0604 kg/s. <b>Dosado:</b> 0,0604 / 1,75 = 0,0345; por 17,2, <b>0,594</b>.', '<b>Gases:</b> 1,75 + 0,0604 = 1,810 kg/s. <b>Calor:</b> 1,810 · 1,1 · (410 − 120) = <b>577,5 kW</b>.', '<b>Electricidad:</b> 0,96 · 1.200 = <b>1.152 kW</b>.', '<b>Agua:</b> 0,17 · 2.900 = 493 kW.', '<b>Global:</b> (1.152 + 577,5 + 493) / 2.900 = <b>76,6 %</b>.'], 'El salto de temperatura va hasta los 120 ºC de la salida, no hasta el ambiente: solo cuenta el calor que se recupera.', 'Por la chimenea pasa la suma del aire y del combustible.'),
  prob(7, 'mt2-potencia', 2, 'Un dos tiempos para un barco', ['Un motor marino de dos tiempos tiene siete cilindros de 600 mm de diámetro y 2.400 mm de carrera. Gira a 105 rpm con una pme de 19 bar y mueve directamente la hélice. Su consumo específico es de 168 g/kWh y el combustible tiene Hc = 42.700 kJ/kg.'],
    [ap('Cilindrada total', 4.75, 'm³', () => V7), ap('Velocidad media del pistón', 8.4, 'm/s', () => 2 * 2.4 * 105 / 60), ap('Potencia efectiva', 15.79, 'MW', () => 19e5 * V7 * 105 / 60 / 1e6), ap('Rendimiento efectivo', 50.2, '%', () => 3600 / 168 / 42.7 * 100), ap('Combustible en un día', 63.7, 't', () => 19e5 * V7 * 105 / 60 / 1000 * .168 * 24 / 1000)],
    ['<b>Cilindrada:</b> 7 · π · 0,6² / 4 · 2,4 = <b>4,75 m³</b>.', '<b>Velocidad media:</b> 2 · 2,4 · 1,75 = <b>8,4 m/s</b>.', '<b>Potencia:</b> 19 · 10⁵ · 4,75 · 1,75 · 1 = 15,79 · 10⁶ W = <b>15,79 MW</b>.', '<b>Rendimiento:</b> 3.600 / (168 · 42,7) = <b>50,2 %</b>.', '<b>Combustible:</b> 15.794 · 0,168 · 24 = 63.700 kg = <b>63,7 t</b>.'], 'En un dos tiempos i = 1. Si divides entre dos, la potencia sale a la mitad.', 'Piensa cuántos ciclos hace en cada vuelta.'),
  prob(8, 'mt2-potencia', 2, 'Por qué se gasta más a media carga', ['Un motor de cuatro tiempos y 3 litros gira a 3.000 rpm. A plena carga tiene una pmi de 9 bar. Las pérdidas mecánicas equivalen a una presión media de 1,8 bar y no cambian con la carga. El rendimiento indicado es siempre 0,40 y Hc = 42.500 kJ/kg.', 'Después se baja la carga hasta una pmi de 3,6 bar.'],
    [ap('Potencia efectiva a plena carga', 54, 'kW', () => 7.2e5 * 3e-3 * 25 / 1000), ap('Rendimiento mecánico a plena carga', 80, '%', () => 7.2 / 9 * 100), ap('Consumo específico a plena carga', 264.7, 'g/kWh', () => 3600 / (.4 * .8 * 42.5)), ap('Rendimiento mecánico con poca carga', 50, '%', () => 1.8 / 3.6 * 100), ap('Consumo específico con poca carga', 423.5, 'g/kWh', () => 3600 / (.4 * .5 * 42.5))],
    ['<b>pme a plena carga:</b> 9 − 1,8 = 7,2 bar. <b>Potencia:</b> 7,2 · 10⁵ · 0,003 · 50 / 2 = <b>54 kW</b>.', '<b>ηm:</b> 7,2 / 9 = <b>0,80</b>. <b>ηe:</b> 0,40 · 0,80 = 0,32.', '<b>Consumo:</b> 3.600 / (0,32 · 42,5) = <b>264,7 g/kWh</b>.', '<b>Con poca carga:</b> pme = 3,6 − 1,8 = 1,8 bar y ηm = <b>0,50</b>.', '<b>Consumo:</b> 3.600 / (0,20 · 42,5) = <b>423,5 g/kWh</b>.'], 'La potencia baja a la cuarta parte, de 54 a 13,5 kW, aunque la pmi solo baja al 40 %. Las pérdidas constantes explican la diferencia.', 'La pme es la pmi menos la presión media de las pérdidas.'),
  prob(9, 'mt2-ciclos', 2, 'Dos ciclos teóricos y dos motores', ['Un motor de gasolina tiene r = 10,5 y un rendimiento efectivo de 0,34. Un diésel lento tiene r = 16,5 y un rendimiento efectivo de 0,41. Compara el primero con un ciclo Otto y el segundo con un ciclo Diesel de β = 1,9. Usa γ = 1,35 en los dos.'],
    [ap('Rendimiento del ciclo Otto', 56.1, '%', () => (1 - 10.5 ** -.35) * 100), ap('Rendimiento del ciclo Diesel', 57.5, '%', () => (1 - (1.9 ** 1.35 - 1) / (1.35 * .9) / 16.5 ** .35) * 100), ap('Coeficiente de calidad del motor de gasolina', .606, '', () => .34 / (1 - 10.5 ** -.35)), ap('Coeficiente de calidad del diésel', .713, '', () => .41 / (1 - (1.9 ** 1.35 - 1) / (1.35 * .9) / 16.5 ** .35))],
    ['<b>Otto:</b> 10,5^0,35 = 2,277. η = 1 − 1 / 2,277 = <b>0,561</b>.', '<b>Diesel:</b> 1,9^1,35 = 2,379. El factor es 1,379 / (1,35 · 0,9) = 1,135. 16,5^0,35 = 2,668. η = 1 − 1,135 / 2,668 = <b>0,575</b>.', '<b>Calidad del de gasolina:</b> 0,34 / 0,561 = <b>0,606</b>.', '<b>Calidad del diésel:</b> 0,41 / 0,575 = <b>0,713</b>.'], 'Los dos ciclos teóricos rinden casi lo mismo. La diferencia entre los motores está en lo bien que cada uno se acerca a su ciclo.', 'En el Diesel, calcula primero el factor que depende de β.'),
  prob(10, 'mt2-aire', 2, 'Compresor y postenfriador', ['El compresor de un turbo toma 0,4 kg/s de aire a 1 bar y 20 ºC y lo lleva a 2,4 bar con un rendimiento isentrópico del 74 %. El postenfriador lo deja a 2,35 bar y 52 ºC. Toma γ = 1,4, cp = 1,005 kJ/(kg·K) y R = 287 J/(kg·K).'],
    [ap('Temperatura a la salida del compresor', 132.5, 'ºC', () => 20 + 293 * (2.4 ** (.4 / 1.4) - 1) / .74), ap('Potencia que consume el compresor', 45.2, 'kW', () => .4 * 1.005 * 293 * (2.4 ** (.4 / 1.4) - 1) / .74), ap('Calor que quita el postenfriador', 32.4, 'kW', () => .4 * 1.005 * (293 * (1 + (2.4 ** (.4 / 1.4) - 1) / .74) - 325)), ap('Densidad a la entrada del motor', 2.52, 'kg/m³', () => ro(2.35, 325)), ap('Veces que aumenta la densidad respecto al ambiente', 2.12, '', () => ro(2.35, 325) / ro(1, 293))],
    ['<b>Compresión ideal:</b> 293 · 2,4^0,2857 = 376,3 K.', '<b>Real:</b> 293 + (376,3 − 293) / 0,74 = 405,5 K = <b>132,5 ºC</b>.', '<b>Compresor:</b> 0,4 · 1,005 · (405,5 − 293) = <b>45,2 kW</b>.', '<b>Postenfriador:</b> 0,4 · 1,005 · (405,5 − 325) = <b>32,4 kW</b>.', '<b>Densidad:</b> 235.000 / (287 · 325) = <b>2,52 kg/m³</b>.', '<b>Ambiente:</b> 100.000 / (287 · 293) = 1,189. El cociente es <b>2,12</b>.'], 'Sin postenfriador, la densidad solo sería 1,73 veces la ambiente, aunque la presión sea 2,4 veces mayor.', 'El rendimiento isentrópico divide el salto de temperatura ideal, no la temperatura.'),
  prob(11, 'mt2-regulacion', 3, 'De gasolina a gas natural', ['Un motor de gasolina aspira 60 g/s de aire a plena carga y trabaja con FR = 1. Su rendimiento efectivo es del 33 %. Se adapta a gas natural. El gas ocupa sitio en el conducto, así que solo entra el 90 % del aire. FR y el rendimiento no cambian.', 'Gasolina: Fe = 1/14,6, Hc = 43.000 kJ/kg y 3,09 kg de CO₂ por kilo. Gas natural: Fe = 1/17,2, Hc = 50.000 kJ/kg y 2,75 kg de CO₂ por kilo.'],
    [ap('Potencia con gasolina', 58.3, 'kW', () => .06 / 14.6 * 43000 * .33), ap('Potencia con gas natural', 51.8, 'kW', () => .054 / 17.2 * 50000 * .33), ap('Potencia que se pierde', 11.17, '%', () => 100 * (1 - (.054 / 17.2 * 50000) / (.06 / 14.6 * 43000))), ap('CO₂ por kWh con gasolina', 784, 'g/kWh', () => 3.09 * 3600 / 43 / .33), ap('CO₂ por kWh con gas natural', 600, 'g/kWh', () => 2.75 * 3600 / 50 / .33)],
    ['<b>Gasolina:</b> 0,060 / 14,6 = 4,110 · 10⁻³ kg/s. Por 43.000 y por 0,33, <b>58,3 kW</b>.', '<b>Gas natural:</b> 0,054 / 17,2 = 3,140 · 10⁻³ kg/s. Por 50.000 y por 0,33, <b>51,8 kW</b>.', '<b>Pérdida:</b> 1 − 51,8 / 58,3 = <b>11,2 %</b>.', '<b>CO₂ con gasolina:</b> 3,09 · 3.600 / (0,33 · 43) = <b>784 g/kWh</b>.', '<b>CO₂ con gas:</b> 2,75 · 3.600 / (0,33 · 50) = <b>600 g/kWh</b>.'], 'Casi toda la pérdida viene del aire que no entra. El producto Fe · Hc es muy parecido en los dos combustibles: 2.945 y 2.907 kJ por kilo de aire.', 'Lo que cuenta es la energía por kilo de aire: Fe · Hc.'),
  prob(12, 'mt2-llenado', 3, 'Motor de camión, del par al llenado', ['Un motor diésel de camión tiene cuatro tiempos y seis cilindros de 128 mm de diámetro y 166 mm de carrera. A 1.200 rpm da 2.300 N·m con un consumo de 195 g/kWh. Hc = 42.500 kJ/kg, FR = 0,65 y Fe = 1/14,6.', 'El aire entra al motor a 2,9 bar y 45 ºC. Toma R = 287 J/(kg·K).'],
    [ap('Potencia efectiva', 289, 'kW', () => W12), ap('Presión media efectiva', 22.55, 'bar', () => 4 * pi * 2300 / V12 / 1e5), ap('Rendimiento efectivo', 43.4, '%', () => 3600 / 195 / 42.5 * 100), ap('Caudal de aire', .352, 'kg/s', () => m12 * 14.6 / .65), ap('Rendimiento volumétrico', .863, '', () => m12 * 14.6 / .65 / (V12 * 10 * ro(2.9, 318)))],
    ['<b>Potencia:</b> 2.300 · 125,7 rad/s = <b>289 kW</b>.', '<b>Cilindrada:</b> 6 · π · 0,128² / 4 · 0,166 = 12,82 litros. <b>pme:</b> 4π · 2.300 / 0,01282 = <b>22,55 bar</b>.', '<b>Rendimiento:</b> 3.600 / (195 · 42,5) = <b>43,4 %</b>.', '<b>Combustible:</b> 289 · 0,195 / 3.600 = 0,01566 kg/s. <b>Aire:</b> 0,01566 · 14,6 / 0,65 = <b>0,352 kg/s</b>.', '<b>Densidad:</b> 290.000 / (287 · 318) = 3,178 kg/m³.', '<b>ηv:</b> 0,352 / (0,01282 · 10 · 3,178) = <b>0,863</b>.'], 'Con la densidad del ambiente, cerca de 1,2, saldría un llenado de 2,3. Es la señal de haber elegido mal la referencia.', 'Encadena: par, potencia, combustible, aire y llenado.')
];

/* ---------- Problemas cortos, de un solo resultado, como los de las pruebas ---------- */
const cortos = [
  prob(13, 'mt2-potencia', 2, 'La bomba de agua', ['Un diésel recibe 340 kW de combustible. Su rendimiento indicado es 0,44 y el mecánico, 0,84. La bomba de agua gasta una cuarta parte de todas las pérdidas mecánicas, después de quitar 13 kW de rozamiento y bombeo.'],
    [ap('Potencia de la bomba de agua', 2.73, 'kW', () => (340 * .44 * .16 - 13) * .25)],
    ['<b>Indicada:</b> 340 · 0,44 = 149,6 kW.', '<b>Pérdidas mecánicas:</b> 149,6 · 0,16 = 23,94 kW.', '<b>Auxiliares:</b> 23,94 − 13 = 10,94 kW.', '<b>Bomba:</b> 10,94 / 4 = <b>2,73 kW</b>.'], 'Las pérdidas mecánicas son rozamiento, bombeo y auxiliares. Se calculan sobre la potencia indicada, no sobre la efectiva.', 'Baja un escalón cada vez: combustible, indicada, pérdidas, auxiliares.'),
  prob(14, 'mt2-potencia', 2, 'Rendimiento mecánico en el banco', ['En el banco de ensayos, un motor de cuatro cilindros y cuatro tiempos marca 210 N·m a 2.400 rpm. El sensor de presión da 950 J de trabajo indicado por ciclo en cada cilindro.'],
    [ap('Rendimiento mecánico', 69.4, '%', () => 100 * 2 * pi * 40 * .21 / (4 * .95 * 20))],
    ['<b>Ciclos:</b> 2.400 rpm son 40 vueltas/s y 20 ciclos/s en cada cilindro.', '<b>Indicada:</b> 4 · 0,95 · 20 = 76 kW.', '<b>Efectiva:</b> 2π · 40 · 0,21 = 52,8 kW.', '<b>Rendimiento:</b> 52,8 / 76 = <b>69,4 %</b>.'], 'Si te sale 34,7 %, has contado un ciclo por vuelta. En un cuatro tiempos hay uno cada dos.', 'El sensor da la potencia indicada y el freno, la efectiva.'),
  prob(15, 'mt2-potencia', 1, 'Del diagrama al par', ['Un motor de cuatro tiempos y 2,4 litros trabaja con una pme de 14,6 bar. Su diámetro es de 88 mm y el pistón se mueve a 11 m/s de media.'],
    [ap('Par efectivo', 279, 'N·m', () => 14.6e5 * 2.4e-3 / 4 / pi)],
    ['<b>Trabajo por ciclo:</b> 14,6 · 10⁵ · 0,0024 = 3.504 J.', '<b>Par:</b> un ciclo son dos vueltas, 4π radianes. 3.504 / (4π) = <b>279 N·m</b>.'], 'El diámetro y la velocidad del pistón sobran. El par depende de la pme y de la cilindrada, no del régimen.', 'Reparte el trabajo de un ciclo entre los radianes que dura.'),
  prob(16, 'mt2-llenado', 3, 'Lo que respira en autopista', ['Una furgoneta de gasolina recorre 240 km en dos horas y media, con el motor fijo a 2.200 rpm. Gasta 6,8 litros cada 100 km, con una densidad de 0,74 kg/l. El motor es de aspiración natural, cuatro tiempos y 2 litros, y lleva catalizador de tres vías.', 'Fe = 1/14,6 y el aire de la calle tiene 1,19 kg/m³.'],
    [ap('Rendimiento volumétrico', 44.9, '%', () => 100 * 6.8 * 2.4 * .74 / 9000 * 14.6 / (2200 / 120 * 2e-3 * 1.19))],
    ['<b>Combustible:</b> 6,8 · 2,4 = 16,3 litros, que son 12,1 kg. Entre 9.000 s: 0,00134 kg/s.', '<b>Aire:</b> el catalizador obliga a FR = 1. 0,00134 · 14,6 = 0,0196 kg/s.', '<b>Aire que cabría:</b> (2.200 / 120) · 0,002 · 1,19 = 0,0436 kg/s.', '<b>Rendimiento:</b> 0,0196 / 0,0436 = <b>44,9 %</b>.'], 'Es bajo porque la mariposa va casi cerrada. No indica un motor malo, sino carga parcial.', 'Del consumo sacas el combustible; del catalizador, el dosado.'),
  prob(17, 'mt2-llenado', 2, 'Del aire al par', ['Un motor de gasolina homogéneo con turbo tiene cuatro tiempos y 1,6 litros. A 3.600 rpm llena el 94 % y el aire entra a 2,1 kg/m³. Consume 262 g/kWh y Fe = 1/14,6.'],
    [ap('Par efectivo', 236.5, 'N·m', () => .94 * 30 * 1.6e-3 * 2.1 / 14.6 * 3.6e6 / 262 * 1000 / (120 * pi))],
    ['<b>Aire:</b> 0,94 · 30 · 0,0016 · 2,1 = 0,0948 kg/s.', '<b>Combustible:</b> 0,0948 / 14,6 = 0,00649 kg/s = 23,4 kg/h.', '<b>Potencia:</b> 23,4 / 0,262 = 89,2 kW.', '<b>Par:</b> 89.170 / (2π · 60) = <b>237 N·m</b>.'], 'Con el consumo específico no necesitas el poder calorífico.', 'La cadena es aire, combustible, potencia y par.'),
  prob(18, 'mt2-balance', 3, 'Lo que se lleva el agua', ['Un diésel de cuatro tiempos da 620 N·m a 1.800 rpm y quema 6,2 g/s de gasóleo, con Hc = 42.500 kJ/kg. Trabaja con FR = 0,7 y Fe = 1/14,5. Los gases salen a 480 ºC, con cp = 1,08 kJ/(kg·K), y el ambiente está a 20 ºC.', 'La radiación y otras pérdidas menores son el 4 % del combustible.'],
    [ap('Potencia que se lleva la refrigeración', 69.2, 'kW', () => 263.5 * .96 - .62 * 60 * pi - .0062 * (1 + 14.5 / .7) * 1.08 * 460)],
    ['<b>Combustible:</b> 0,0062 · 42.500 = 263,5 kW.', '<b>Eje:</b> 0,62 · 188,5 = 116,9 kW.', '<b>Gases:</b> 0,0062 · (1 + 14,5 / 0,7) = 0,1346 kg/s. Se llevan 0,1346 · 1,08 · 460 = 66,9 kW.', '<b>Radiación:</b> 0,04 · 263,5 = 10,5 kW.', '<b>Refrigeración:</b> 263,5 − 116,9 − 66,9 − 10,5 = <b>69,2 kW</b>, un 26 %.'], 'El caudal de gases es aire más combustible, y el aire sale de dividir entre FR.', 'Haz el balance: lo que entra con el combustible sale por cuatro sitios.')
];
problemas.push(...cortos);

/* Los mismos problemas cortos, juntos y con tiempo, como en la parte de problemas de la prueba */
EXAMEN({ asignatura: 'mot', id: 'mot-examen-propio-p1', titulo: 'Problemas cortos tipo PEC1', minutos: 60, oficial: false, puntos: { bien: 1, mal: 0, blanco: 0 }, preguntas: cortos.map(q => ({ ...q, id: q.id + '-s', tema: 'mt2' })) });

test('mt2-aire',
  una('q97', 2, 'Un motor de cuatro tiempos pasa de aspiración natural a turbo y en la admisión hay más presión que en el escape. ¿Qué hace el lazo de renovación?', [['Resta más trabajo que antes.', 'Restaba porque el pistón aspiraba por debajo de la atmosférica.'], ['Aporta trabajo al pistón.', 0], ['Desaparece, como en un dos tiempos.', 'Sigue habiendo carreras de escape y de admisión.']], 'El gas empuja al pistón al entrar con más fuerza de la que hace falta para echar los gases.', D(27)));
test('mt2-potencia',
  una('q98', 2, 'El motor A tiene 2 litros y el B, 3. Los dos son de cuatro tiempos y llegan a 10 bar de pme. ¿Qué se puede asegurar?', [['B llega a más par.', 0], ['B llega a más potencia.', 'Falta saber a qué régimen gira cada uno.'], ['Los dos llegan al mismo par.', 'Tienen la misma pme, pero distinta cilindrada.']], 'El par es proporcional a pme por cilindrada. La potencia necesita además el régimen.', D(48)));
test('mt2-mec',
  una('q99', 2, 'En un diésel se alarga el tiempo de retraso. ¿Qué cambia en la combustión?', [['Crece la fase premezclada y la presión sube más bruscamente.', 0], ['Crece la fase por difusión y el motor suena menos.', 'Al llegar la llama hay más combustible ya mezclado, no menos.'], ['Nada, porque la cantidad inyectada es la misma.', 'Importa cuánto combustible está preparado al empezar.']], 'Durante el retraso se acumula combustible mezclado, que después arde de golpe.', D(17)));

/* ---------- Diferenciar ---------- */
const diferenciar = [
  { id: 'mot-t2-d1', tipo: 'clasificar', titulo: '¿MEP homogéneo o MEC?', categorias: ['MEP homogéneo', 'MEC'], items: [['Comprime solo aire', 1, 'El combustible entra al final.'], ['Regula cerrando la mariposa', 0, 'Regulación cuantitativa.'], ['Quiere un combustible de alto octano', 0, 'Para evitar el picado.'], ['Tiene una fase de combustión por difusión', 1, 'Arde lo que va encontrando aire.'], ['Relación de compresión de 17', 1, 'Entre 15 y 18.'], ['Un frente de llama recorre la cámara', 0, 'Combustión premezclada.'], ['A media carga baja el dosado', 1, 'Regulación cualitativa.'], ['Puede llevar catalizador de tres vías', 0, 'Trabaja con FR = 1.']] },
  { id: 'mot-t2-d2', tipo: 'clasificar', titulo: '¿Dos o cuatro tiempos?', categorias: ['Dos tiempos', 'Cuatro tiempos'], items: [['Un ciclo por vuelta', 0, 'i = 1.'], ['Tiene lazo de renovación en el indicador', 1, 'Hay carreras de escape y de admisión.'], ['El pistón destapa lumbreras de escape', 0, 'Es el barrido por cárter.'], ['Su llenado se mide con ηv', 1, 'Ese parámetro solo se usa aquí.'], ['Barrido uniflujo', 0, 'El de los grandes motores marinos.'], ['El árbol de levas gira a la mitad que el cigüeñal', 1, 'Cada válvula abre una vez cada dos vueltas.'], ['Necesita reductora para mover una hélice', 1, 'Los de velocidad media.']] },
  { id: 'mot-t2-d3', tipo: 'relacionar', titulo: 'Los cuatro ángulos de las válvulas', pregunta: '¿Para qué sirve?', pares: [['AAA', 'Que la válvula ya esté abierta al empezar a aspirar'], ['RCA', 'Que siga entrando carga por inercia'], ['AAE', 'Que los gases salgan solos por su presión'], ['RCE', 'Que salga el máximo de gases quemados']] },
  { id: 'mot-t2-d4', tipo: 'relacionar', titulo: 'Rendimientos del motor', pregunta: '¿Qué divide cada uno?', pares: [['Indicado', 'Potencia sobre el pistón entre energía del combustible'], ['Mecánico', 'Potencia en el eje entre potencia sobre el pistón'], ['Efectivo', 'Potencia en el eje entre energía del combustible'], ['Volumétrico', 'Aire que entra entre aire que cabría'], ['Coeficiente de calidad', 'Rendimiento efectivo entre rendimiento teórico']] },
  { id: 'mot-t2-d5', tipo: 'clasificar', titulo: '¿Entre qué dos rendimientos está la pérdida?', categorias: ['Del teórico al indicado', 'Del indicado al efectivo'], items: [['La combustión dura varios grados de giro', 0, 'Pérdida de tiempo.'], ['Rozan los segmentos', 1, 'Pérdida mecánica.'], ['Las paredes enfrían el gas', 0, 'Pérdida de calor.'], ['La bomba de aceite consume potencia', 1, 'Es un auxiliar.'], ['El escape se abre antes del PMI', 0, 'Pérdida de escape.'], ['El pistón aspira contra la mariposa cerrada', 1, 'Es bombeo.']] },
  { id: 'mot-t2-d6', tipo: 'clasificar', titulo: '¿Turbo o compresor mecánico?', categorias: ['Turbo', 'Mecánico'], items: [['Lo mueve una turbina', 0, 'Está en el escape.'], ['Responde al momento', 1, 'Va unido al cigüeñal.'], ['Empeora el rendimiento mecánico', 1, 'Toma trabajo del eje.'], ['Tiene retraso al acelerar', 0, 'Es el turbolag.'], ['Aprovecha energía que se iba a perder', 0, 'La de los gases de escape.'], ['Suele ser volumétrico', 1, 'El del turbo es centrífugo.']] },
  { id: 'mot-t2-d7', tipo: 'relacionar', titulo: 'Cada ciclo teórico, su motor', pregunta: '¿Qué describe?', pares: [['Otto', 'MEP: calor a volumen constante'], ['Diesel', 'MEC lento: calor a presión constante'], ['Presión limitada', 'MEC rápido: primero a volumen y después a presión constante'], ['Carnot', 'Límite entre dos temperaturas']] },
  { id: 'mot-t2-d8', tipo: 'relacionar', titulo: 'Órdenes de magnitud', pregunta: '¿Qué valor es normal?', pares: [['Relación de compresión de un MEP', '9 a 11'], ['Relación de compresión de un MEC', '15 a 18'], ['pme de un MEP, en bar', '13 a 17'], ['Consumo mínimo de un MEP, en g/kWh', '210'], ['Rendimiento volumétrico máximo', '0,9 a 0,95'], ['Energía que se va por el refrigerante', '25 a 35 %']] }
];

/* ---------- Tarjetas ---------- */
const K = [
  ['mt2-funciona', '¿Por qué un motor alternativo lleva varios cilindros?', 'Cada uno empuja solo una parte del ciclo. Desfasados, dan un par más regular.'],
  ['mt2-funciona', '¿Qué presión hace trabajo sobre el pistón?', 'La del cilindro menos la del cárter.'],
  ['mt2-funciona', '¿Qué es el área del diagrama del indicador?', 'El trabajo del ciclo en un cilindro.'],
  ['mt2-funciona', '¿Qué piezas forman la cadena cinemática?', 'Pistón, segmentos, bulón, biela y cigüeñal.'],
  ['mt2-tiempos', '¿Cuántos grados de cigüeñal dura un ciclo de cuatro tiempos?', '720°, dos vueltas.'],
  ['mt2-tiempos', '¿Qué es el cruce de válvulas y cuánto dura?', 'El tiempo con las dos válvulas abiertas. Dura AAA + RCE.'],
  ['mt2-tiempos', '¿Por qué se cierra la admisión después del PMI?', 'Porque la carga sigue entrando por inercia.'],
  ['mt2-tiempos', '¿Por qué se enciende antes del PMS?', 'La combustión tarda. Así la presión máxima llega poco después del PMS.'],
  ['mt2-mep', '¿Qué diferencia a la carga homogénea de la estratificada?', 'La homogénea es igual en todo el cilindro. La estratificada es casi estequiométrica junto a la bujía y pobre en conjunto.'],
  ['mt2-mep', '¿Con qué dosado trabaja un MEP con catalizador de tres vías?', 'FR = 1.'],
  ['mt2-mep', '¿Qué es el picado?', 'La autoinflamación de la última mezcla antes de que llegue la llama.'],
  ['mt2-mep', '¿Qué mide el número de octano?', 'La resistencia de un combustible a la autoinflamación.'],
  ['mt2-mep', '¿Cuantitativa o cualitativa?', 'Cuantitativa: cambia la cantidad de mezcla. Cualitativa: cambia el dosado.'],
  ['mt2-mec', '¿Cuáles son las fases de la combustión en un MEC?', 'Retraso, premezclada y difusión.'],
  ['mt2-mec', '¿Por qué hace ruido un diésel?', 'Lo mezclado durante el retraso arde de golpe y la presión sube muy deprisa.'],
  ['mt2-mec', '¿Qué debe tener un combustible de MEC?', 'Una temperatura de autoinflamación baja.'],
  ['mt2-dostiempos', '¿Quién mete la mezcla en un dos tiempos pequeño?', 'El cárter, que hace de bomba.'],
  ['mt2-dostiempos', '¿Qué es el barrido uniflujo?', 'El aire entra por lumbreras abajo y los gases salen por una válvula arriba.'],
  ['mt2-dostiempos', '¿Por qué un dos tiempos no tiene lazo de renovación?', 'Renueva la carga cerca del PMI, sin carreras de escape ni admisión.'],
  ['mt2-dostiempos', 'Wankel: ¿cuántas vueltas de eje por cada una del rotor?', 'Tres, y una combustión por vuelta de eje.'],
  ['mt2-aire', '¿Qué es el turbolag?', 'El retraso del turbo al acelerar.'],
  ['mt2-aire', '¿Para qué sirve el postenfriador?', 'Para aumentar la densidad y bajar la temperatura. También reduce el picado.'],
  ['mt2-aire', '¿Qué es el downsizing?', 'Dar la misma potencia con menos cilindrada, sobrealimentando.'],
  ['mt2-refrigeracion', '¿Qué pasa con el termostato en frío?', 'Está cerrado: el líquido vuelve al motor sin pasar por el radiador.'],
  ['mt2-refrigeracion', '¿Por qué se presuriza el circuito de refrigeración?', 'Para que el líquido hierva a más temperatura.'],
  ['mt2-refrigeracion', '¿Qué motores mueven la hélice sin reductora?', 'Los de dos tiempos lentos.'],
  ['mt2-geometria', 'Fórmula de la relación de compresión', 'r = (V_D + V_C)/V_C.'],
  ['mt2-geometria', 'Fórmula de la velocidad media del pistón', 'cm = 2·S·n, con n en vueltas por segundo.'],
  ['mt2-geometria', '¿Cuánto valen S/D en un deportivo y en un industrial?', 'De 0,8 a 0,9 y de 1,1 a 1,2.'],
  ['mt2-geometria', '¿Dónde es máxima la velocidad del pistón?', 'Algo antes de 90°, y vale unas 1,6 veces la media.'],
  ['mt2-potencia', '¿Qué es la pmi?', 'El trabajo indicado de un ciclo dividido entre la cilindrada.'],
  ['mt2-potencia', '¿Cuánto vale i en la fórmula de la potencia?', '1/2 en cuatro tiempos y 1 en dos tiempos.'],
  ['mt2-potencia', '¿Qué tres partes tienen las pérdidas mecánicas?', 'Rozamientos, renovación de la carga y auxiliares.'],
  ['mt2-potencia', '¿De qué depende el par?', 'De la pme, la cilindrada y el número de tiempos. No del régimen de forma directa.'],
  ['mt2-llenado', '¿Cómo se pasa de rendimiento a consumo específico?', 'g/kWh = 3.600/(ηe·Hc), con Hc en MJ/kg.'],
  ['mt2-llenado', '¿Qué densidad se usa en ηv?', 'La del aire justo antes del motor: ambiente, salida del compresor o salida del postenfriador.'],
  ['mt2-llenado', '¿Qué avisa un ηv mayor que 1 en un motor turbo?', 'Que seguramente se ha usado la densidad ambiente.'],
  ['mt2-regulacion', '¿Qué factor regula la potencia en un MEP homogéneo?', 'El rendimiento volumétrico, con la mariposa.'],
  ['mt2-regulacion', '¿Y en un MEC?', 'El dosado relativo.'],
  ['mt2-regulacion', '¿Qué es el grado de carga?', 'La potencia entre la máxima posible al mismo régimen.'],
  ['mt2-curvas', '¿Qué llega antes al subir el régimen, el par o la potencia máxima?', 'El par máximo.'],
  ['mt2-curvas', '¿Dónde está el consumo específico mínimo?', 'A carga alta y régimen medio, cerca del par máximo.'],
  ['mt2-curvas', '¿Qué es un motor elástico?', 'El que da mucho par en un margen ancho de régimen.'],
  ['mt2-balance', '¿Cómo se reparte la energía del combustible?', 'Eje, 30 a 40 %; refrigeración, 25 a 35 %; escape, 20 a 35 %. El resto, aceite, paredes, auxiliares y sin quemar.'],
  ['mt2-balance', '¿Dónde acaba el rozamiento en el balance?', 'En el refrigerante y en el aceite.'],
  ['mt2-balance', '¿Qué fuente de calor es la más caliente en cogeneración?', 'Los gases de escape.'],
  ['mt2-ciclos', 'Rendimiento del ciclo Otto', '1 − 1/r^(γ−1). Solo depende de r y γ.'],
  ['mt2-ciclos', 'A igual r, ¿qué ciclo rinde más?', 'El Otto. El diésel real gana porque usa más compresión.'],
  ['mt2-ciclos', '¿Qué es el coeficiente de calidad?', 'El rendimiento efectivo entre el del ciclo teórico.'],
  ['mt2-real', '¿Qué tres pérdidas separan el ciclo teórico del indicado?', 'De tiempo, de calor y de escape.'],
  ['mt2-real', '¿Cuánto vale el rendimiento efectivo típico?', 'De 0,30 a 0,52.']
];

TEMA({ asignatura: 'mot', id: 'mt2', numero: '2', titulo: 'Fundamentos de motores de combustión interna alternativos', corto: 'Motores alternativos',
  lecciones: L, preguntas: P, problemas, diferenciar,
  tarjetas: K.map(([leccion, a, b], i) => ({ id: 'mot-t2-k' + (i + 1), leccion, a, b: `<p>${b}</p>` })),
  resumen: [
    'Los gases empujan el <b>pistón</b> y la biela y el cigüeñal lo convierten en giro. El trabajo es \\( \\oint p\\,dV \\), el área del diagrama del indicador.',
    '<b>Cuatro tiempos:</b> un ciclo en dos vueltas. <b>Dos tiempos:</b> un ciclo por vuelta, con renovación por barrido. <b>Wankel:</b> una combustión por vuelta de eje.',
    'La admisión abre antes del PMS y cierra después del PMI. El escape abre antes del PMI y cierra después del PMS. El <b>cruce</b> dura AAA + RCE.',
    '<b>MEP:</b> chispa y frente de llama. Homogéneo, con regulación cuantitativa; estratificado, con regulación cualitativa. Su límite es el <b>picado</b>.',
    '<b>MEC:</b> solo aire y autoinflamación. Fases de retraso, premezclada y difusión. Regulación cualitativa.',
    '<b>Sobrealimentar</b> aumenta la densidad del aire. El turbo usa el escape y el <b>postenfriador</b> aumenta más la densidad.',
    'Geometría: \\( V_T = Z\\,\\pi D^2 S/4 \\), \\( r = (V_D + V_C)/V_C \\) y \\( c_m = 2Sn \\).',
    'Potencia: \\( \\dot W_e = pme\\,V_T\\,n\\,i \\), con i = 1/2 en 4T y 1 en 2T. Par: \\( M_e = pme\\,V_T\\,i/2\\pi \\).',
    'Rendimientos: \\( \\eta_e = \\eta_i\\,\\eta_m \\). Consumo: \\( g_{ef} = 1/(\\eta_e H_c) \\).',
    'Llenado: \\( \\eta_v = \\dot m_a/(n\\,i\\,V_T\\,\\rho_{ref}) \\), con la densidad del aire justo antes del motor.',
    'La potencia se regula con <b>η<sub>v</sub></b> en el MEP homogéneo y con <b>F<sub>R</sub></b> en el MEC. El consumo mínimo está a carga alta y régimen medio.',
    'Balance: eje, 30 a 40 %; refrigeración, 25 a 35 %; escape, 20 a 35 %.',
    'Otto: \\( \\eta = 1 - 1/r^{\\gamma - 1} \\). A igual r supera al Diesel. Del teórico al indicado se pierde por <b>tiempo, calor y escape</b>; del indicado al efectivo, por pérdidas <b>mecánicas</b>.'],
  confusiones: [
    '<b>Dos tiempos y dos vueltas.</b> Dos tiempos son dos carreras: una vuelta.',
    '<b>AAE y RCE.</b> Los dos son del escape, pero uno ocurre cerca del PMI y el otro, cerca del PMS.',
    '<b>Autoinflamación y picado.</b> En el MEC la autoinflamación es el funcionamiento normal. En el MEP es un fallo.',
    '<b>Octano y energía.</b> Más octano no da más energía: permite comprimir más sin picar.',
    '<b>Par y potencia.</b> El par va con la pme. La potencia va con la pme y con el régimen.',
    '<b>Rendimiento volumétrico y efectivo.</b> El primero mide aire; el segundo, energía.',
    '<b>Plena carga y potencia máxima.</b> Hay plena carga a cualquier régimen. La potencia máxima se da en uno.',
    '<b>Consumo y consumo específico.</b> Uno es por hora; el otro, por kWh.',
    '<b>Relación de compresión y de presiones.</b> La primera es de volúmenes y la fija la geometría.',
    '<b>Ciclo Otto y ciclo Diesel.</b> A igual r rinde más el Otto, pero el diésel trabaja con más r.'],
  definiciones: [
    ['MCIA', 'Motor de combustión interna alternativo: quema el combustible en cilindros con pistones que van y vienen.'],
    ['Punto muerto superior', 'Posición del pistón con el volumen mínimo.'],
    ['Punto muerto inferior', 'Posición del pistón con el volumen máximo.'],
    ['Cilindrada unitaria', 'Volumen que barre un pistón en una carrera.'],
    ['Relación de compresión', 'Cociente entre el volumen máximo y el mínimo del cilindro.'],
    ['Diagrama del indicador', 'Curva de la presión medida en el cilindro frente al volumen.'],
    ['Cruce de válvulas', 'Ángulo de giro en el que la admisión y el escape están abiertos a la vez.'],
    ['Cortocircuito', 'Carga nueva que se va por el escape sin quemarse.'],
    ['MEP', 'Motor en el que una chispa inicia la combustión.'],
    ['MEC', 'Motor en el que el combustible arde solo al entrar en aire muy comprimido.'],
    ['Picado', 'Combustión espontánea y brusca de la mezcla que la llama aún no ha alcanzado.'],
    ['Tiempo de retraso', 'El que pasa desde que la mezcla está en condiciones de arder hasta que arde.'],
    ['Barrido', 'Expulsión de los gases quemados empujándolos con la carga nueva, propia de los dos tiempos.'],
    ['Postenfriador', 'Intercambiador que enfría el aire entre el compresor y el motor.'],
    ['Presión media indicada', 'Trabajo de un ciclo sobre el pistón por unidad de cilindrada.'],
    ['Presión media efectiva', 'Trabajo de un ciclo en el eje por unidad de cilindrada.'],
    ['Consumo específico', 'Combustible gastado por cada unidad de trabajo en el eje.'],
    ['Rendimiento volumétrico', 'Aire que entra en el motor entre el que cabría en su cilindrada a la densidad de referencia.'],
    ['Grado de carga', 'Potencia que da un motor entre la máxima que puede dar a ese régimen.'],
    ['Curva de isoconsumo', 'Línea que une los puntos de funcionamiento con el mismo consumo específico.'],
    ['Coeficiente de calidad', 'Rendimiento efectivo de un motor entre el rendimiento de su ciclo teórico.']]
});
})();
