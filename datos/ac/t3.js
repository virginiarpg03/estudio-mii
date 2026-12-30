/* Automatización y Control, Tema 3: control regulatorio básico. Texto, ejemplos y datos propios.
   Orden y notación de las diapositivas de «Control regulatorio básico» y «Control básico de depósitos». Las figuras están en comun3.js. */
(() => {
const r = String.raw, L = [], P = [];
const R = d => `Control regulatorio, p. ${d}`, B = d => `Depósitos, p. ${d}`;
/* Opciones: [texto, por qué falla]; la correcta lleva 0 */
const una = (id, nivel, texto, ops, explica, fuente, mas) => ({ id: 'ac-t3-' + id, tipo: 'una', nivel, texto, opciones: ops.map(o => o[0]), correcta: ops.findIndex(o => !o[1]), porque: ops.map(o => o[1] || ''), explica: `<p>${explica}</p>`, ...(fuente && { fuente }), ...mas });
const num = (id, nivel, texto, valor, unidad, calc, explica, fuente, mas) => ({ id: 'ac-t3-' + id, tipo: 'num', nivel, texto, valor, unidad, calc, explica: `<p>${explica}</p>`, ...(fuente && { fuente }), ...mas });
const test = (leccion, ...q) => P.push(...q.map(x => ({ ...x, leccion: 'act3-' + leccion })));
const { h0, lin } = CTRL, { zn, amigo, zc } = CTRL3;

/* ---------- 1. El lazo cerrado ---------- */
L.push({ id: 'act3-lazo', titulo: 'Qué se diseña y cómo se juzga', minutos: 9, bloque: 'El lazo cerrado', fuente: R('4, 6 y 17'),
  objetivo: 'Calcular la función de lazo cerrado y decir si una respuesta es buena.',
  pasos: [
    { id: 'act3-lazo-que', titulo: 'La pieza que falta', fuente: R(4), html: r`
      <p>En el Tema 2 sacaste el modelo de la planta, \( G_p(s) \). Ahora toca el <b>controlador</b>, \( G_c(s) \): la pieza que mira el error y decide cuánto actuar.</p>
      ${CTRL3.lazoM}
      <p>Todo el tema usa <b>un solo lazo</b>. La planta no la puedes cambiar; el controlador, sí.</p>
      <h3>El recorrido</h3>
      <ol><li><b>El PID:</b> qué hace cada una de sus tres acciones.</li><li><b>Los métodos:</b> cómo se eligen sus números.</li><li><b>La comparación:</b> cuál de dos controladores es mejor.</li><li><b>El caso:</b> todo seguido, en dos depósitos y en Simulink.</li></ol>`,
      comprueba: una('c1', 1, '¿Qué recibe el controlador para decidir?', [['El error: referencia menos medida.', 0], ['Solo la referencia.', 'Sin la medida no sabría si se ha llegado.'], ['La función de transferencia de la planta.', 'La usas tú para diseñarlo. Mientras funciona, solo ve el error.']], 'El error es lo único que entra en él.') },
    { id: 'act3-lazo-m', titulo: 'La función del lazo cerrado', fuente: R(17), html: r`
      <p>Junta el controlador y la planta en \( G' = G_c\,G_p \). La salida es \( G' \) por el error, y el error lleva dentro la salida:</p>
      <p>\[ Y = G'\,(Y_{ref} - Y) \]</p>
      <ol><li><b>Quita el paréntesis.</b> \( Y = G'\,Y_{ref} - G'\,Y \)</li><li><b>Junta las Y.</b> \( Y\,(1 + G') = G'\,Y_{ref} \)</li><li><b>Divide.</b></li></ol>
      <p>\[ M(s) = \frac{Y}{Y_{ref}} = \frac{G'}{1+G'} \]</p>
      <h3>Con números</h3>
      <p>Un horno \( \frac{2}{10s+1} \) con un controlador que multiplica el error por 3. Entonces \( G' = \frac{6}{10s+1} \) y:</p>
      <p>\[ M = \frac{6}{10s+1+6} = \frac{0{,}857}{1{,}43s+1} \]</p>
      <p>El lazo es 7 veces más rápido que el horno solo. Pero \( M(0) \) no llega a 1: la salida se queda en el 86 % de lo que pides.</p>`,
      confusion: 'El 1 de abajo se suma a G′, no a Gp. Si olvidas el controlador, el lazo no depende de lo que diseñas.',
      comprueba: num('c2', 2, r`\( G_p = \dfrac{4}{8s+1} \) y el controlador multiplica por 2. ¿Cuánto vale \( M(0) \)?`, .889, '', () => 8 / 9, 'G′(0) = 8. M(0) = 8/(1 + 8) = 0,889. La salida acaba en el 89 % de la referencia.') },
    { id: 'act3-lazo-leer', titulo: 'Tres preguntas a una respuesta', fuente: R('6 y 20'), montar: CTRL3.leer, html: r`
      <p>Para juzgar un controlador se sube la referencia de golpe y se mira la salida. Hazle siempre las mismas tres preguntas:</p>
      <ol><li><b>¿Llega?</b> Lo que falta al final es el <b>error permanente</b>.</li><li><b>¿Se pasa?</b> La <b>sobreoscilación</b> es lo que sobra en el pico, en tanto por ciento del cambio. En los apuntes el límite es el <b>30 %</b>, por seguridad.</li><li><b>¿Cuándo se calma?</b> El <b>tiempo de establecimiento</b> es cuando entra en la banda del ±5 % y no vuelve a salir.</li></ol>
      <p>Prueba las tres respuestas del horno. Contesta primero a ojo y mira después las medidas.</p>`,
      confusion: 'La sobreoscilación se mide sobre el cambio. Pasar de 200 a 210 ºC con un pico de 213 es un 30 %, no un 1,4 %.',
      comprueba: num('c3', 1, 'La referencia pasa de 60 a 80 ºC. El pico es de 85 ºC y al final se queda en 80 ºC. ¿Cuánta sobreoscilación hay, en %?', 25, '%', () => 100 * 5 / 20, 'Se pasa 5 ºC en un cambio de 20 ºC: 5/20 = 25 %.') }
  ],
  cierre: ['El controlador ve el error y decide la acción.', 'M = G′/(1 + G′), con G′ = Gc · Gp.', 'M(0) = 1 significa que no queda error.', 'Mira siempre error final, sobreoscilación y establecimiento.'] });
test('lazo',
  una('q1', 2, r`¿Cuál es la función de lazo cerrado si \( G' = \dfrac{5}{2s+1} \)?`, [[r`\( \dfrac{5}{2s+6} \)`, 0], [r`\( \dfrac{5}{2s+5} \)`, 'Falta sumar el 1 del denominador de la planta.'], [r`\( \dfrac{6}{2s+1} \)`, 'El 1 se suma abajo, en 1 + G′.']], 'M = G′/(1 + G′). Al multiplicar arriba y abajo por 2s + 1 queda 5/(2s + 1 + 5).', R(17)),
  num('q2', 2, r`¿Cuál es la constante de tiempo, en s, del lazo cerrado con \( G' = \dfrac{5}{12s+1} \)?`, 2, 's', () => 12 / 6, 'M = 5/(12s + 6). Se divide todo entre 6: 0,833/(2s + 1).', R(17)),
  una('q3', 2, 'Un lazo pasa de 20 a 30 ºC con un pico de 34 ºC. ¿Cumple el límite del 30 %?', [['No: se pasa un 40 %.', 0], ['Sí: se pasa un 13 %.', 'Eso es 4/30. Se compara con el cambio, que es de 10 ºC.'], ['Sí: solo se pasa 4 ºC.', 'El límite es en tanto por ciento del cambio.']], 'Se pasa 4 ºC en un cambio de 10 ºC: es un 40 %, por encima del límite.', R(6)),
  una('q4', 2, 'La salida entra en la banda del 5 % a los 12 s, sale a los 15 s y vuelve a entrar para siempre a los 21 s. ¿Tiempo de establecimiento?', [['21 s.', 0], ['12 s.', 'Todavía vuelve a salir.'], ['9 s.', 'Se cuenta desde el escalón, no desde la primera entrada.']], 'Cuenta la última vez que entra.', R(20)));

/* ---------- 2. Proporcional ---------- */
L.push({ id: 'act3-p', titulo: 'La acción proporcional', minutos: 8, bloque: 'El PID, acción por acción', fuente: R('5 y 6'),
  objetivo: 'Explicar qué arregla la acción proporcional, qué deja sin arreglar y calcular su error final.',
  pasos: [
    { id: 'act3-p-que', titulo: 'Más error, más acción', fuente: R('5 y 6'), montar: CTRL3.accionP, html: r`
      <p>Un horno está a 200 ºC y le pides 210. La acción más sencilla es actuar en proporción al error:</p>
      <p>\[ u = K_c\,\varepsilon \]</p>
      <p>\( K_c \) es la <b>ganancia del controlador</b>. Con \( K_c = 3 \), un error de 10 ºC pide un 30 % más de potencia. Cuando faltan 2 ºC, pide un 6 %.</p>
      <h3>Mueve Kc</h3>
      <p>Al subirla, el horno arranca antes y se queda más cerca de 210. Pero oscila más, y a partir de cierto valor no se calma nunca.</p>`,
      confusion: 'u es lo que se añade a la potencia de equilibrio. Con error cero, la acción P vale cero, pero el horno no está apagado.',
      comprueba: una('c4', 1, 'Subes Kc en un control solo proporcional. ¿Qué pasa?', [['Menos error final y más oscilación.', 0], ['Menos error final y menos oscilación.', 'La primera parte es cierta. La oscilación crece.'], ['Más error final y más rapidez.', 'La rapidez aumenta, pero el error baja.']], 'Se gana precisión y rapidez a cambio de estabilidad.') },
    { id: 'act3-p-error', titulo: 'Por qué siempre falta un poco', fuente: R('6 y 8'), html: r`
      <p>Para mantener el horno 10 ºC más caliente hace falta más potencia <b>para siempre</b>. Y la acción P solo da potencia si hay error.</p>
      <p>Por eso el horno se queda a medias: acepta un error justo para sostener la potencia que necesita.</p>
      <h3>Cuánto falta</h3>
      <p>Si la planta tiene ganancia \( K_p \) y el escalón de referencia es \( \Delta \):</p>
      <p>\[ \text{error final} = \frac{\Delta}{1 + K_c K_p} \]</p>
      <p>En el horno, \( K_p = 2 \) ºC por cada 1 %. Con \( K_c = 3 \) y 10 ºC de escalón: 10/7 = <b>1,4 ºC</b>.</p>
      <p>Para dejarlo en 0,1 ºC haría falta una ganancia de 49,5. El horno se vuelve inestable mucho antes, cerca de 5.</p>`,
      confusion: 'El error no se arregla esperando. La salida ya está quieta: es un equilibrio con error.',
      comprueba: num('c5', 1, 'Planta de ganancia 0,5 con un P de Kc = 8. La referencia sube 20 unidades. ¿Qué error queda?', 4, '', () => 20 / 5, '1 + 8 · 0,5 = 5. 20/5 = 4.') }
  ],
  cierre: ['P: acción proporcional al error de ahora.', 'Kc grande: más rápido, menos error y más oscilación.', 'Error final = escalón / (1 + Kc · Kp).', 'Solo con P siempre queda error, salvo que la planta integre.'] });
test('p',
  num('q5', 2, 'Un P con Kc = 4 controla una planta de ganancia 1,5. ¿Qué error queda si la referencia sube 14 ºC?', 2, 'ºC', () => 14 / 7, 'Error = escalón / (1 + Kc · Kp) = 14/(1 + 6) = 2 ºC.', R(6)),
  num('q6', 3, 'Planta de ganancia 0,8 y referencia que sube 10. ¿Qué Kc deja un error de 1?', 11.25, '', () => 9 / .8, '1 + 0,8 · Kc = 10, así que Kc = 9/0,8 = 11,25.', R(6)),
  una('q7', 2, 'Con un P, la salida lleva una hora quieta y sigue faltando 1 ºC. ¿Qué haces?', [['Añadir acción integral.', 0], ['Esperar más.', 'Está en equilibrio: no va a cambiar.'], ['Añadir acción derivativa.', 'La salida no se mueve, así que la derivada vale cero.']], 'Solo la integral sigue empujando mientras quede error.', R('6 y 8')),
  una('q8', 3, '¿Por qué hay error final con un P?', [['Porque mantener la salida nueva pide acción, y P solo actúa con error.', 0], ['Porque el sensor mide mal.', 'Pasa igual con un sensor perfecto.'], ['Porque la planta tiene retardo.', 'Pasa también sin retardo. Depende de las ganancias.']], 'Error y acción se sostienen el uno al otro.', R('6 y 8')));

/* ---------- 3. Integral ---------- */
L.push({ id: 'act3-i', titulo: 'La acción integral', minutos: 8, bloque: 'El PID, acción por acción', fuente: R('8 y 16'),
  objetivo: 'Explicar cómo la integral quita el error y qué pasa si se pone demasiada.',
  pasos: [
    { id: 'act3-i-que', titulo: 'La que no olvida', fuente: R(8), montar: CTRL3.accionI, html: r`
      <p>La acción integral va <b>sumando el error</b> según pasa el tiempo. Mientras falte algo, sigue creciendo.</p>
      <p>\[ u = K_c\left(\varepsilon + \frac{1}{T_i}\int \varepsilon\,dt\right) \]</p>
      <p>Solo se queda quieta cuando el error es cero. Y entonces conserva lo acumulado: esa es la potencia que mantiene el horno en su sitio.</p>
      <h3>Mira las barras</h3>
      <p>Al principio manda P. Al final P vale cero y todo lo pone I.</p>`,
      confusion: 'La integral no vale cero cuando el error es cero. Deja de cambiar, que no es lo mismo.',
      comprueba: una('c6', 1, 'El lazo con PI ha llegado a la referencia y está quieto. ¿Cuánto valen las dos acciones?', [['P vale cero e I da toda la acción.', 0], ['Las dos valen cero.', 'Entonces no se añadiría potencia y la salida bajaría.'], ['P da la acción e I vale cero.', 'Sin error, P no da nada.']], 'I conserva lo que acumuló por el camino.') },
    { id: 'act3-i-ti', titulo: 'Qué significa Ti', fuente: R('8 y 16'), html: r`
      <p>\( T_i \) es el <b>tiempo integral</b>. Con un error constante, es lo que tarda I en dar lo mismo que P.</p>
      <p>Con \( K_c = 2 \), un error fijo de 3 ºC y \( T_i = 10 \) s:</p>
      <table><thead><tr><th>Tiempo</th><th>P</th><th>I</th><th>Total</th></tr></thead><tbody><tr><td>0 s</td><td>6</td><td>0</td><td>6</td></tr><tr><td>10 s</td><td>6</td><td>6</td><td>12</td></tr><tr><td>20 s</td><td>6</td><td>12</td><td>18</td></tr></tbody></table>
      <h3>Está dividiendo</h3>
      <p>Un \( T_i \) <b>pequeño</b> integra <b>más</b>. Llega antes a la referencia, pero trae acumulado de más, se pasa y oscila.</p>
      <p>En Laplace, integrar es dividir entre \( s \). El PI queda así:</p>
      <p>\[ G_c(s) = K_c\,\frac{T_i s + 1}{T_i s} \]</p>`,
      confusion: 'Bajar Ti no baja la acción integral: la sube.',
      comprueba: num('c7', 2, 'PI con Kc = 1,5 y Ti = 8 s. El error lleva 24 s clavado en 2 ºC. ¿Cuánto vale la parte integral?', 9, '', () => 1.5 * 2 * 24 / 8, 'P vale 1,5 · 2 = 3. En 24 s pasan 3 veces Ti, así que I vale 3 · 3 = 9.') }
  ],
  cierre: ['I suma el error mientras lo haya: el error final es cero.', 'Al final, P vale cero e I sostiene la planta.', 'Ti pequeño: mucha integral, más oscilación.', r`PI: \( K_c\,\frac{T_i s+1}{T_i s} \).`] });
test('i',
  una('q9', 1, '¿Para qué se añade la acción integral?', [['Para quitar el error permanente.', 0], ['Para reducir la oscilación.', 'Al revés: suele aumentarla.'], ['Para filtrar el ruido del sensor.', 'El ruido se trata con un filtro.']], 'Es la única de las tres que sigue actuando con un error pequeño y quieto.', R(8)),
  una('q10', 2, 'Un PI oscila demasiado. ¿Qué cambio lo calma?', [['Subir Ti.', 0], ['Bajar Ti.', 'Eso integra más y oscila más.'], ['Subir Kc.', 'Más ganancia trae más oscilación en estas plantas con retardo.']], 'Ti divide: al subirlo hay menos integral.', R(8)),
  num('q11', 2, 'Un PI con Kc = 0,8 y Ti = 5 s recibe un error constante de 10. ¿Qué acción total da a los 5 s?', 16, '', () => .8 * 10 * 2, 'P da 8. Pasado un Ti, I da otros 8. En total, 16.', R(8)),
  una('q12', 3, r`¿Cuál es la función de un PI con Kc = 2 y Ti = 4 s?`, [[r`\( \dfrac{2(4s+1)}{4s} \)`, 0], [r`\( 2 + 4s \)`, 'Eso es proporcional más derivada.'], [r`\( \dfrac{2(4s+1)}{s} \)`, 'Falta el Ti de abajo.']], '2 · (1 + 1/(4s)) = 2 · (4s + 1)/(4s).', R(16)));

/* ---------- 4. Derivativa ---------- */
L.push({ id: 'act3-d', titulo: 'La acción derivativa', minutos: 10, bloque: 'El PID, acción por acción', fuente: R('7, 11 y 12'),
  objetivo: 'Explicar cómo frena la derivada y por qué siempre lleva un filtro.',
  pasos: [
    { id: 'act3-d-que', titulo: 'La que frena antes', fuente: R(7), montar: CTRL3.accionD, html: r`
      <p>La acción derivativa mira <b>a qué velocidad cambia el error</b>:</p>
      <p>\[ K_c\,T_d\,\frac{d\varepsilon}{dt} \]</p>
      <p>Si la temperatura sube deprisa hacia la referencia, el error baja deprisa. La derivada sale negativa y quita potencia <b>antes</b> de llegar. Es como levantar el pie del acelerador al ver el semáforo.</p>
      <h3>Lo que gana y lo que no</h3>
      <p>Empieza sin derivada y sube \( T_d \). Oscila menos y se calma antes. El error final no cambia: con la salida quieta, la derivada vale cero.</p>`,
      confusion: 'Un PD no quita el error permanente. Solo mejora el camino.',
      comprueba: una('c8', 1, 'La temperatura sube rápido y aún faltan 2 ºC. ¿Qué pide cada acción?', [['P pide más y D pide menos.', 0], ['Las dos piden más.', 'El error está bajando: su derivada es negativa.'], ['Las dos piden menos.', 'El error sigue siendo positivo, así que P empuja.']], 'P mira cuánto falta. D mira lo deprisa que se cierra el hueco.') },
    { id: 'act3-d-ruido', titulo: 'El ruido se cuela', fuente: R('11 y 12'), montar: CTRL3.ruido, html: r`
      <p>Un sensor real siempre tiembla un poco. Son cambios pequeños, pero <b>muy rápidos</b>, y la derivada mide rapidez.</p>
      <p>Mira la gráfica de abajo: la derivada buena desaparece entre los picos. Esa señal movería la válvula sin parar y la gastaría.</p>
      <h3>La solución</h3>
      <p>Pasar el error por un filtro de primer orden antes de derivarlo. Sube \( \alpha \) y busca el punto en que se limpia sin retrasarse mucho.</p>`,
      comprueba: una('c9', 1, '¿Por qué un ruido pequeño da una derivada grande?', [['Porque cambia muy deprisa.', 0], ['Porque es grande comparado con la medida.', 'En la gráfica de arriba casi no se ve.'], ['Porque la derivada acumula el ruido.', 'Acumular es cosa de la integral.']], 'La derivada depende de la pendiente, no del tamaño.') },
    { id: 'act3-d-filtro', titulo: 'La derivada real', fuente: R('11 y 12'), html: r`
      <p>La derivada ideal, \( T_d s \), tiene otro problema: ante un escalón pide una acción infinita. No se puede construir.</p>
      <p>La que se usa lleva el filtro dentro:</p>
      <p>\[ \frac{T_d s}{\alpha T_d s + 1} \qquad \alpha = 0{,}1 \]</p>
      <p>La constante de tiempo del filtro es \( \alpha T_d \): diez veces más rápida que la propia derivada.</p>
      <h3>El golpe del principio</h3>
      <p>En el primer instante de un escalón, la derivada filtrada vale \( 1/\alpha = 10 \) veces el error. Sumada a P, la acción empieza en \( 11\,K_c \) veces el escalón.</p>
      <p>Con \( K_c = 2 \) y 10 ºC pediría un 220 % más de potencia. El actuador llega a su tope y no puede darlo.</p>`,
      confusion: 'Td y α·Td son cosas distintas. Con Td = 4 s y α = 0,1, el filtro tiene 0,4 s.',
      comprueba: num('c10', 2, 'Un PID con Kc = 1,5 y α = 0,1 recibe un escalón de 4. ¿Qué acción pide en el primer instante?', 66, '', () => 1.5 * 4 * 11, 'P da 1 vez el error y D, 10 veces: 1,5 · 4 · 11 = 66.') }
  ],
  cierre: ['D mira la velocidad del error y frena.', 'No cambia el error final.', 'Amplifica el ruido, así que siempre va filtrada.', r`Derivada real: \( \frac{T_d s}{\alpha T_d s+1} \), con α = 0,1.`] });
test('d',
  una('q13', 2, 'A un lazo que oscila mucho le añades derivada. ¿Qué esperas?', [['Menos oscilación y el mismo error final.', 0], ['Menos oscilación y error final cero.', 'El error permanente solo lo quita la integral.'], ['Más oscilación.', 'Con un valor razonable, frena.']], 'Añade freno durante el movimiento y nada cuando la salida se para.', R(7)),
  num('q14', 1, 'Td = 6 s y α = 0,1. ¿Cuál es la constante de tiempo del filtro, en s?', .6, 's', () => .6, 'El filtro es un primer orden de constante α · Td = 0,1 · 6 = 0,6 s.', R(12)),
  una('q15', 2, '¿Por qué no se construye una derivada ideal?', [['Ante un escalón pediría una acción infinita.', 0], ['Porque Td no se puede medir.', 'Td lo eliges tú.'], ['Porque deja error permanente.', 'Eso no impide construirla.']], 'Tiene más ceros que polos. El filtro añade el polo que falta.', R(11)),
  una('q16', 2, 'La válvula tiembla sin parar y la medida lleva ruido. ¿Qué revisas primero?', [['La acción derivativa y su filtro.', 0], ['La acción integral.', 'Integrar suaviza el ruido, no lo aumenta.'], ['La referencia.', 'Es un valor fijo: no mete ruido.']], 'La derivada es la que más amplifica los cambios rápidos.', R('11 y 12')));

/* ---------- 5. El PID ---------- */
L.push({ id: 'act3-pid', titulo: 'El PID completo', minutos: 10, bloque: 'El PID, acción por acción', fuente: R('9 a 12'),
  objetivo: 'Elegir entre P, PI y PID y no confundir sus tres formas de escribirlo.',
  pasos: [
    { id: 'act3-pid-tres', titulo: 'Ajústalo a mano', fuente: R(9), montar: CTRL3.accionPID, html: r`
      <p>Cada acción mira un momento distinto del error:</p>
      <div class="esquema"><div class="tono-p"><b>P</b><strong>El presente</strong><p>Cuánto falta ahora. Da rapidez.</p></div><div class="tono-p"><b>I</b><strong>El pasado</strong><p>Cuánto ha faltado. Quita el error.</p></div><div class="tono-p"><b>D</b><strong>Lo que viene</strong><p>Hacia dónde va. Frena.</p></div></div>
      <p>Busca un ajuste que se pase menos del 10 % y se calme antes de 30 s.</p>
      <p>Un orden que funciona: primero \( K_c \) hasta que responda con ganas, luego \( T_i \) para quitar el error y al final \( T_d \) para frenar.</p>`,
      comprueba: una('c11', 1, 'Un lazo con PI llega a la referencia, pero oscila. No quieres perder rapidez. ¿Qué pruebas?', [['Añadir algo de derivada.', 0], ['Quitar la integral.', 'Volvería el error permanente.'], ['Bajar Ti.', 'Más integral, más oscilación.']], 'La derivada frena sin tener que bajar la ganancia.') },
    { id: 'act3-pid-cual', titulo: 'Cuál usar', fuente: R('6 a 9'), html: r`
      <p>No siempre hacen falta las tres. Decide con estas preguntas:</p>
      <table><thead><tr><th>Controlador</th><th>Cuándo</th><th>Lo que pagas</th></tr></thead><tbody><tr><td><b>P</b></td><td>Se admite algo de error</td><td>Error permanente</td></tr><tr><td><b>PI</b></td><td>Primer orden, o medida con ruido</td><td>Más oscilación que un P</td></tr><tr><td><b>PD</b></td><td>Interesa frenar y se admite error</td><td>Error permanente y ruido</td></tr><tr><td><b>PID</b></td><td>Procesos con retardo o de orden alto</td><td>Tres números que ajustar y ruido</td></tr></tbody></table>
      <h3>Una regla rápida</h3>
      <p>¿Tiene que llegar justo a la referencia? Lleva I. ¿Tarda en notarse lo que haces? Ayuda la D.</p>
      <p>La tabla es un resumen propio de las páginas 6 a 9.</p>`,
      comprueba: una('c12', 2, 'Un tanque responde como un primer orden sin retardo y el nivel tiene que quedar exacto. El sensor tiembla. ¿Qué controlador pones?', [['PI.', 0], ['P.', 'Dejaría error.'], ['PID.', 'La derivada amplifica el temblor y en un primer orden sin retardo aporta poco.']], 'La integral quita el error y no hace falta derivar.') },
    { id: 'act3-pid-formas', titulo: 'Tres formas de escribirlo', fuente: R('10 y 12'), montar: CTRL3.formas, html: r`
      <p>El mismo PID se puede montar de tres maneras. Los números <b>no se pueden pasar de una a otra tal cual</b>.</p>
      <p>En esta asignatura, las tablas dan \( K_c \), \( T_i \) y \( T_d \) para la <b>no interactiva</b>. Con el filtro queda:</p>
      <p>\[ G_c = K_c\left(1 + \frac{1}{T_i s} + \frac{T_d s}{\alpha T_d s + 1}\right) \]</p>
      <h3>Pasar a la paralela</h3>
      <p>Es la que piden muchos programas. Con \( K_c = 2 \), \( T_i = 10 \) s y \( T_d = 3 \) s:</p>
      <p>\( K_p = 2 \), \( K_i = 2/10 = 0{,}2 \) y \( K_d = 2\cdot 3 = 6 \).</p>`,
      confusion: 'El Kp de la forma paralela es la ganancia del controlador. En las tablas, Kp es la ganancia de la planta.',
      comprueba: num('c13', 2, 'Las tablas dan Kc = 0,6, Ti = 12 s y Td = 3 s. Tu programa usa la forma paralela. ¿Qué Ki escribes?', .05, '', () => .6 / 12, 'Ki = Kc/Ti = 0,6/12 = 0,05.') }
  ],
  cierre: ['P mira el presente, I el pasado y D hacia dónde vas.', 'Para no dejar error hace falta I.', 'Las tablas son para la forma no interactiva: Kc multiplica a todo.', 'Paralela: Ki = Kc/Ti y Kd = Kc · Td.'] });
test('pid',
  num('q17', 2, 'Kc = 2,5 y Td = 4 s en la forma no interactiva. ¿Cuánto vale Kd en la paralela?', 10, '', () => 10, 'Kd = Kc · Td = 2,5 · 4 = 10.', R(10)),
  una('q18', 2, 'En la forma no interactiva doblas Kc. ¿Qué acciones cambian?', [['Las tres.', 0], ['Solo la proporcional.', 'Eso pasa en la forma paralela.'], ['La proporcional y la integral.', 'La derivativa también lleva Kc delante.']], 'Kc va fuera del paréntesis.', R(10)),
  una('q19', 1, '¿Qué controlador deja error permanente en un horno?', [['PD.', 0], ['PI.', 'Lleva integral: el error acaba en cero.'], ['PID.', 'Lleva integral: el error acaba en cero.']], 'Sin acción integral queda error.', R('7 y 8')),
  una('q20', 3, 'Un compañero escribe en su bloque paralelo Kp = 2, Ki = 10 y Kd = 3, copiando Kc = 2, Ti = 10 y Td = 3. ¿Qué le pasa?', [['Integra 50 veces más de lo previsto.', 0], ['Nada, es lo mismo.', 'Ki no es Ti: hay que dividir.'], ['Integra 50 veces menos de lo previsto.', 'Tendría que poner 0,2 y ha puesto 10: es más.']], 'Ki = Kc/Ti = 0,2. Ha puesto 10, que es 50 veces mayor.', R(10)));

/* ---------- 6. Cancelación ---------- */
L.push({ id: 'act3-cancela', titulo: 'Cancelar el polo de la planta', minutos: 11, bloque: 'Sin retardo: con fórmulas', fuente: R('14 a 20') + ' · ' + B(5),
  objetivo: 'Diseñar un PI para un primer orden sin retardo y comprobar que el actuador puede con él.',
  pasos: [
    { id: 'act3-cancela-mapa', titulo: 'Dos familias de métodos', fuente: R('14 y 15'), html: r`
      <p>Ya sabes qué hace cada acción. Falta elegir los números, y hay dos caminos:</p>
      <div class="esquema"><div class="tono-p"><b>Con fórmulas</b><strong>Analítico</strong><p>Decides cómo quieres que responda el lazo y despejas el controlador. Aquí, la cancelación.</p></div><div class="tono-n"><b>Con tablas</b><strong>Empírico</strong><p>Mides la planta y buscas en una tabla que otros sacaron con muchos ensayos.</p></div></div>
      <h3>Cuál toca</h3>
      <table><thead><tr><th>Tu planta</th><th>Método</th></tr></thead><tbody><tr><td>Primer orden sin retardo</td><td>Cancelación</td></tr><tr><td>Primer orden con retardo</td><td>Ziegler-Nichols de lazo abierto o AMIGO</td></tr><tr><td>Sin modelo, o de otro tipo</td><td>Ziegler-Nichols de lazo cerrado</td></tr><tr><td>Un bloque rápido y otro lento</td><td>Rápido-lento, y después una tabla</td></tr></tbody></table>`,
      comprueba: una('c14', 1, 'Tu planta es un depósito sin tubería: un primer orden sin retardo. ¿Qué método usas?', [['Cancelación.', 0], ['Ziegler-Nichols de lazo abierto.', 'Su tabla divide entre el retardo, que aquí es cero.'], ['AMIGO.', 'También necesita el retardo.']], 'Sin retardo, el controlador se despeja.') },
    { id: 'act3-cancela-idea', titulo: 'Despejar el PI', fuente: R('16 a 18'), html: r`
      <p>Planta \( \frac{K_p}{t_p s+1} \) y controlador PI. Multiplícalos:</p>
      <p>\[ G' = K_c\,\frac{T_i s+1}{T_i s}\cdot\frac{K_p}{t_p s+1} \]</p>
      <ol><li><b>Haz \( T_i = t_p \).</b> Los dos paréntesis se anulan y queda \( G' = \frac{K_c K_p}{t_p s} \).</li><li><b>Cierra el lazo.</b> \( M = \frac{G'}{1+G'} = \frac{1}{\frac{t_p}{K_c K_p}s + 1} \).</li><li><b>Elige la rapidez.</b> Eso es un primer orden de constante \( t_c = \frac{t_p}{K_c K_p} \). Tú decides \( t_c \) y despejas:</li></ol>
      <p>\[ T_i = t_p \qquad K_c = \frac{t_p}{K_p\,t_c} \]</p>
      <p>El lazo queda <b>sin error y sin oscilación</b>, y se establece en \( 3\,t_c \).</p>`,
      confusion: 'tp es de la planta y viene dada. tc es del lazo cerrado y la eliges tú.',
      comprueba: num('c15', 1, r`Planta \( \dfrac{3}{12s+1} \). Quieres \( t_c = 2 \) s. ¿Qué \( K_c \) pones?`, 2, '', () => 12 / 6, 'Kc = 12/(3 · 2) = 2. Y Ti = 12 s.') },
    { id: 'act3-cancela-tc', titulo: 'Elegir tc sin pedir lo imposible', fuente: R(17) + ' · ' + B(5), montar: CTRL3.cancela, html: r`
      <p>Es el depósito del Tema 2: \( \frac{1{,}957}{3{,}91s+1} \), con 1,2 m³/s en equilibrio. La válvula da 2 m³/s como mucho.</p>
      <p>Con \( t_c \) pequeño el lazo es muy rápido en el papel. Pero en el primer instante la acción salta a \( K_c \) por el escalón, y ese caudal tiene que existir.</p>
      <h3>Compruébalo antes</h3>
      <p>Con \( t_c = 0{,}5 \) s, \( K_c = 4 \). Para subir 0,3 m pide 1,2 m³/s de más: 2,4 en total. La válvula se queda en 2 y el nivel va más despacio que el modelo.</p>`,
      confusion: 'El tope se mira sobre el caudal total: equilibrio más lo que pide el controlador.',
      comprueba: num('c16', 2, 'Kc = 2,5 m³/s por metro, caudal de equilibrio 1,2 y tope de 2 m³/s. ¿Cuál es el mayor escalón de nivel, en m, que no llega al tope?', .32, 'm', () => .8 / 2.5, 'Quedan 0,8 m³/s de margen. 0,8/2,5 = 0,32 m.') },
    { id: 'act3-cancela-no', titulo: 'Cuando no se cancela bien', fuente: 'Ampliación propia de ' + R('16 y 17'), montar: CTRL3.ceroMal, html: r`
      <p>El truco pide que \( T_i \) sea <b>igual</b> a \( t_p \). Si la planta cambia, o la mediste mal, la cancelación queda a medias. Prueba con la mitad y con el doble.</p>
      <h3>Dos casos en los que no vale</h3>
      <ol><li><b>Con retardo.</b> El término \( e^{-Ts} \) no se puede cancelar con un PI. Si el retardo pesa, usa las tablas.</li><li><b>Con un polo inestable.</b> En el papel se anula. En la planta real nunca es exacto, y lo que sobra crece sin parar.</li></ol>`,
      comprueba: una('c17', 2, 'Has puesto Ti bastante menor que la constante real de la planta. ¿Qué verás?', [['La salida se pasa y luego vuelve.', 0], ['Queda error permanente.', 'Sigue habiendo integral: el error acaba en cero.'], ['La salida llega sin pasarse, pero tarda mucho.', 'Eso pasa con Ti mayor que tp.']], 'Ti corto es demasiada integral.') }
  ],
  cierre: ['Vale para un primer orden sin retardo.', 'Ti = tp y Kc = tp/(Kp · tc).', 'El lazo queda como 1/(tc · s + 1): sin error y sin pasarse.', 'Antes de dar tc por bueno, mira si el actuador llega.'] });
test('cancela',
  num('q21', 2, r`Diseña un PI por cancelación para \( \dfrac{0{,}4}{25s+1} \) con \( t_c = 5 \) s. ¿Kc?`, 12.5, '', () => 25 / 2, '25/(0,4 · 5) = 12,5. Ti = 25 s.', R('17 y 18')),
  num('q22', 2, 'En un lazo diseñado por cancelación con tc = 4 s, ¿en cuántos segundos se establece?', 12, 's', () => 12, 'Es un primer orden: 3 · tc = 12 s.', R(20)),
  una('q23', 2, 'Quieres el lazo el doble de rápido con el mismo método. ¿Qué cambias?', [['Kc al doble y Ti igual.', 0], ['Kc al doble y Ti a la mitad.', 'Ti tiene que seguir siendo tp para cancelar.'], ['Ti a la mitad y Kc igual.', 'Se rompe la cancelación y la salida se pasa.']], 'tc a la mitad duplica Kc = tp/(Kp · tc). Ti no depende de tc.', R(17)),
  una('q24', 3, 'El lazo real tarda más de lo que dice el modelo, y solo con escalones grandes. ¿Qué miras?', [['Si el actuador llega a su tope.', 0], ['Si falta acción integral.', 'Entonces quedaría error, también con escalones pequeños.'], ['Si la referencia tiene ruido.', 'No explicaría que dependa del tamaño.']], 'La saturación depende del tamaño del escalón. Con uno pequeño no aparece.', B(5)));

/* ---------- 7. PORP ---------- */
L.push({ id: 'act3-porp', titulo: 'Tres números y un cociente', minutos: 7, bloque: 'Con retardo: con tablas', fuente: R('22 y 26 a 28') + ' · Ejemplo PORP y Z-N',
  objetivo: 'Sacar el PORP de un ensayo y calcular el cociente r, que decide el método.',
  pasos: [
    { id: 'act3-porp-ensayo', titulo: 'El horno, en tres números', fuente: R('22, 26 y 28'), montar: CTRL3.ensayo, html: r`
      <p>Las tablas no quieren la planta entera. Les basta su <b>PORP</b>, el primer orden con retardo del Tema 2:</p>
      <p>\[ G_p(s) = \frac{K_p}{t_p s+1}\,e^{-T_t s} \]</p>
      <p>Saca los tres números del ensayo con los botones, en este orden: ganancia, retardo con la <b>tangente</b> y constante de tiempo con el <b>63 %</b>.</p>
      <p>El horno es en realidad de tercer orden y no tiene ningún retardo. El del PORP imita su arranque lento.</p>`,
      confusion: 'tp no es el instante del 63 %. Hay que restarle el retardo.',
      comprueba: num('c18', 1, 'En un ensayo, la tangente corta al nivel inicial a los 3 s y el 63 % se alcanza a los 15 s. ¿Cuánto vale tp, en s?', 12, 's', () => 12, 'Es el instante del 63 % menos el retardo: 15 − 3 = 12 s.') },
    { id: 'act3-porp-r', titulo: 'Cuánto pesa el retardo', fuente: R('25 y 36'), html: r`
      <p>Un retardo de 5 s, ¿es mucho? Depende de lo lenta que sea la planta. Por eso se compara con su constante de tiempo:</p>
      <p>\[ r = \frac{T_t}{t_p} \]</p>
      <table><thead><tr><th>r</th><th>Qué significa</th></tr></thead><tbody><tr><td>Cerca de 0</td><td>El retardo casi no se nota: fácil de controlar</td></tr><tr><td>Alrededor de 0,5</td><td>Se nota: el controlador tiene que ir con calma</td></tr><tr><td>Mayor que 1</td><td>Manda el retardo: difícil de controlar</td></tr></tbody></table>
      <p>En el horno, \( r = 4{,}2/14{,}9 = 0{,}28 \). Con ese número eliges el método: cada tabla vale solo en un rango.</p>`,
      comprueba: num('c19', 1, r`¿Cuánto vale r en \( \dfrac{5\,e^{-6s}}{15s+1} \)?`, .4, '', () => .4, '6/15 = 0,4. La ganancia no interviene.') }
  ],
  cierre: ['Las tablas piden un PORP: Kp, tp y Tt.', 'Retardo con la tangente; tp = t63 − Tt.', 'r = Tt/tp mide lo difícil que es la planta.', 'Calcula r antes de abrir ninguna tabla.'] });
test('porp',
  num('q25', 2, 'La entrada sube 4 % y la salida pasa de 50 a 62 ºC. La tangente da 2 s y el 63 %, 12 s. ¿Cuánto vale r?', .2, '', () => 2 / 10, 'tp = 12 − 2 = 10 s. r = 2/10 = 0,2. La ganancia, 3, no se usa aquí.', R('25 a 28')),
  una('q26', 2, '¿Qué planta es más difícil de controlar?', [['Tt = 3 s y tp = 4 s.', 0], ['Tt = 10 s y tp = 60 s.', 'Su retardo es mayor, pero r = 0,17.'], ['Tt = 1 s y tp = 5 s.', 'r = 0,2.']], 'r = 0,75, el mayor de los tres.', R(25)),
  una('q27', 2, 'Al identificar un horno sin tubería sale un retardo de 4 s. ¿De dónde viene?', [['De aproximar varios primeros órdenes con uno solo.', 0], ['De un error del sensor.', 'Sale también con medidas perfectas.'], ['De que la ganancia es alta.', 'La ganancia no cambia la forma de la curva.']], 'La curva en S arranca plana, y el PORP lo imita con un retardo.', R(22)));

/* ---------- 8. Ziegler-Nichols lazo abierto ---------- */
L.push({ id: 'act3-zna', titulo: 'Ziegler-Nichols de lazo abierto', minutos: 10, bloque: 'Con retardo: con tablas', fuente: R('23 a 31'),
  objetivo: 'Calcular un P, un PI o un PID con la tabla y retocarlo si se pasa.',
  pasos: [
    { id: 'act3-zna-tabla', titulo: 'La tabla', fuente: R('23 a 25'), montar: CTRL3.tabla, html: r`
      <p>Ziegler y Nichols simularon muchas plantas en 1942 y buscaron a mano el mejor controlador de cada una. El resumen es esta tabla:</p>
      <table><thead><tr><th></th><th>Kc</th><th>Ti</th><th>Td</th></tr></thead><tbody><tr><td><b>P</b></td><td>\( \frac{1}{K_p}\frac{t_p}{T_t} \)</td><td></td><td></td></tr><tr><td><b>PI</b></td><td>\( \frac{0{,}9}{K_p}\frac{t_p}{T_t} \)</td><td>3,33 Tt</td><td></td></tr><tr><td><b>PID</b></td><td>\( \frac{1{,}2}{K_p}\frac{t_p}{T_t} \)</td><td>2 Tt</td><td>0,5 Tt</td></tr></tbody></table>
      <p>Vale para <b>0,1 ≤ r ≤ 0,9</b>. Fíjate en el sentido: con más retardo, menos ganancia y tiempos más largos.</p>`,
      confusion: 'Ti y Td salen del retardo, no de tp. Solo Kc usa los tres números.',
      comprueba: num('c20', 1, 'PORP con Kp = 4, tp = 20 s y Tt = 5 s. ¿Qué Kc da la tabla para un PID?', 1.2, '', () => 1.2 * 4 / 4, '1,2 · 20/(4 · 5) = 1,2. Ti = 10 s y Td = 2,5 s.') },
    { id: 'act3-zna-horno', titulo: 'El PID del horno', fuente: R('27 a 30'), html: r`
      <p>Con \( K_p = 2 \), \( t_p = 14{,}9 \) s y \( T_t = 4{,}2 \) s:</p>
      <ol><li><b>Rango.</b> r = 4,2/14,9 = 0,28. Está entre 0,1 y 0,9: adelante.</li><li><b>Ganancia.</b> Kc = 1,2 · 14,9/(2 · 4,2) = <b>2,13</b></li><li><b>Integral.</b> Ti = 2 · 4,2 = <b>8,4 s</b></li><li><b>Derivada.</b> Td = 0,5 · 4,2 = <b>2,1 s</b></li></ol>
      <h3>¿Es bueno?</h3>
      <p>Llega a la referencia y se calma en 45 s, pero se pasa un <b>45 %</b>. Supera el límite del 30 %.</p>
      <p>Es lo normal en este método: busca que el lazo se recupere deprisa, no que vaya suave. Lo que da es un <b>punto de partida</b>.</p>`,
      comprueba: num('c21', 2, 'Para ese mismo horno, ¿qué Kc tendría un PI?', 1.596, '', () => .9 * 14.9 / 8.4, '0,9 · 14,9/(2 · 4,2) = 1,60. Ti sería 3,33 · 4,2 = 14 s.') },
    { id: 'act3-zna-retoca', titulo: 'Retocar el resultado', fuente: R(31), montar: CTRL3.retocar, html: r`
      <p>Ahora arréglalo tú. Los mandos parten de los valores de la tabla y las dos curvas se ven a la vez.</p>
      <p>Si se pasa demasiado, este orden suele funcionar:</p>
      <ol><li><b>Sube Ti:</b> menos integral acumulada.</li><li><b>Sube un poco Td:</b> más freno.</li><li><b>Baja Kc:</b> más calma, a costa de rapidez.</li></ol>
      <p>Con Ti al doble y Td a 1,5 veces, el horno se pasa ya menos de un 15 %.</p>
      <p>El orden es un consejo práctico propio; los apuntes solo piden ajustar a mano.</p>`,
      comprueba: una('c22', 2, 'Un PID de Ziegler-Nichols se pasa un 40 %. ¿Qué retoque lo empeora?', [['Bajar Ti.', 0], ['Subir Ti.', 'Quita integral: se pasa menos.'], ['Bajar Kc.', 'Con menos ganancia oscila menos.']], 'Bajar Ti añade integral y la salida se pasa más.') }
  ],
  cierre: ['Tabla para 0,1 ≤ r ≤ 0,9.', 'PID: Kc = 1,2 · tp/(Kp · Tt), Ti = 2 Tt y Td = 0,5 Tt.', 'Suele pasarse mucho: es un punto de partida.', 'Para calmarlo: sube Ti y Td, y baja Kc.'] });
test('zna',
  num('q28', 2, 'PORP: Kp = 0,5, tp = 30 s y Tt = 10 s. ¿Kc del PI de Ziegler-Nichols?', 5.4, '', () => .9 * 3 / .5, '0,9 · 30/(0,5 · 10) = 5,4.', R(25)),
  num('q29', 1, 'Tt = 7 s. ¿Qué Td da la tabla para un PID, en s?', 3.5, 's', () => 3.5, 'En el PID, Td es la mitad del retardo: 0,5 · 7 = 3,5 s.', R(25)),
  una('q30', 2, 'Kp = 3, tp = 8 s y Tt = 12 s. ¿Usas esta tabla?', [['No: r = 1,5 se sale del rango.', 0], ['Sí: r = 0,67.', 'Está al revés: r es Tt/tp.'], ['Sí: tiene retardo.', 'Tener retardo no basta. r tiene que estar entre 0,1 y 0,9.']], 'r = 12/8 = 1,5 y la tabla acaba en 0,9. Aquí tocaría AMIGO.', R(25)),
  una('q31', 3, 'La ganancia de la planta se duplica y lo demás sigue igual. ¿Cómo cambia el PID de la tabla?', [['Kc a la mitad; Ti y Td iguales.', 0], ['Los tres a la mitad.', 'Ti y Td solo dependen del retardo.'], ['Kc al doble; Ti y Td iguales.', 'Kp divide en la fórmula de Kc.']], 'El producto Kc · Kp se mantiene: la planta ya empuja el doble.', R(25)));

/* ---------- 9. AMIGO ---------- */
L.push({ id: 'act3-amigo', titulo: 'AMIGO', minutos: 10, bloque: 'Con retardo: con tablas', fuente: R('33 a 38'),
  objetivo: 'Calcular un PI o un PID con AMIGO y explicar en qué se diferencia de Ziegler-Nichols.',
  pasos: [
    { id: 'act3-amigo-idea', titulo: 'La misma idea, con más calma', fuente: R('33, 34 y 38'), montar: CTRL3.duelo, html: r`
      <p>AMIGO es de 2002 a 2004, sesenta años más joven. Parte del mismo PORP, pero sus autores buscaron controladores que recuperen deprisa <b>sin dejar que el lazo sea frágil</b>.</p>
      <p>El resultado es una ganancia menor. Compara los dos en el horno:</p>
      <ul><li><b>Cambia la referencia:</b> AMIGO se pasa la mitad.</li><li><b>Entra una perturbación:</b> Ziegler-Nichols la corrige antes y se desvía menos.</li></ul>
      <p>No hay uno mejor en todo. Depende de qué te duela más.</p>`,
      comprueba: una('c23', 1, 'Tu horno no puede pasarse de temperatura y casi no tiene perturbaciones. ¿Qué método eliges?', [['AMIGO.', 0], ['Ziegler-Nichols.', 'Se pasa mucho más al cambiar la referencia.'], ['Da igual, parten del mismo PORP.', 'Con el mismo PORP dan controladores distintos.']], 'AMIGO usa menos ganancia y se pasa menos. Su punto débil son las perturbaciones, y aquí casi no hay.') },
    { id: 'act3-amigo-pid', titulo: 'Las fórmulas del PID', fuente: R('36 y 37'), html: r`
      <p>Se usan los tres números del PORP y \( r = T_t/t_p \):</p>
      <p>\[ K_c = \frac{1}{K_p}\left(0{,}2 + \frac{0{,}45}{r}\right) \]</p>
      <p>\[ T_i = T_t\,\frac{8+4r}{1+10r} \qquad T_d = T_t\,\frac{5}{10+3r} \]</p>
      <p>Van muy bien para <b>0,25 ≤ r &lt; 3</b>. Por debajo de 0,25 salen valores conservadores: funciona, pero más lento de lo que podría.</p>
      <h3>En el horno</h3>
      <ol><li>r = 4,2/14,9 = <b>0,282</b></li><li>Kc = (0,2 + 0,45/0,282)/2 = <b>0,90</b></li><li>Ti = 4,2 · 9,13/3,82 = <b>10,0 s</b></li><li>Td = 4,2 · 5/10,85 = <b>1,94 s</b></li></ol>`,
      confusion: 'Calcula r con tres decimales y no lo redondees a mitad de camino: aparece en las tres fórmulas.',
      comprueba: num('c24', 2, 'Kp = 3, tp = 20 s y Tt = 10 s. ¿Qué Kc da AMIGO para un PID?', .3667, '', () => (.2 + .9) / 3, 'r = 0,5. (0,2 + 0,45/0,5)/3 = 1,1/3 = 0,367.') },
    { id: 'act3-amigo-pi', titulo: 'Y las del PI', fuente: R(35), montar: CTRL3.calcAmigo, html: r`
      <p>Si no quieres derivada, porque hay ruido, AMIGO tiene otras dos fórmulas:</p>
      <p>\[ K_c = \frac{1}{K_p}\left(0{,}15 + \frac{0{,}35}{r} - \frac{1}{(1+r)^2}\right) \]</p>
      <p>\[ T_i = T_t\left(0{,}35 + \frac{13}{1+12r+7r^2}\right) \]</p>
      <p>En el horno salen \( K_c = 0{,}39 \) y \( T_i = 12{,}5 \) s. Casi no se pasa.</p>
      <h3>Compara</h3>
      <p>Mueve la planta y mira las dos curvas. Con r pequeño, Ziegler-Nichols oscila mucho más.</p>`,
      confusion: 'Las fórmulas del PI no son las del PID sin la derivada. Kc y Ti también cambian.',
      comprueba: num('c25', 3, 'Kp = 1, tp = 10 s y Tt = 10 s. ¿Qué Kc da AMIGO para un PI?', .25, '', () => .15 + .35 - .25, 'r = 1. 0,15 + 0,35 − 1/4 = 0,25.') }
  ],
  cierre: ['Mismo PORP que Ziegler-Nichols y ganancia menor.', 'PID: rango bueno 0,25 ≤ r < 3.', 'Se pasa menos, pero corrige más despacio las perturbaciones.', 'PI y PID tienen fórmulas distintas.'] });
test('amigo',
  num('q32', 2, 'Tt = 6 s y tp = 12 s. ¿Qué Ti da AMIGO para un PID, en s?', 10, 's', () => 6 * 10 / 6, 'r = 0,5. 6 · (8 + 2)/(1 + 5) = 10 s.', R(36)),
  num('q33', 3, 'Tt = 8 s y tp = 4 s. ¿Qué Td da AMIGO para un PID, en s?', 2.5, 's', () => 8 * 5 / 16, 'r = 2. 8 · 5/(10 + 6) = 2,5 s.', R(36)),
  una('q34', 2, 'PORP con r = 0,12. ¿Qué esperas de AMIGO?', [['Un lazo estable, más lento de lo que podría ir.', 0], ['Un lazo inestable.', 'Por debajo de 0,25 se queda corto de ganancia, no se pasa.'], ['El mismo resultado que con r = 1.', 'Las fórmulas dependen mucho de r.']], 'En esa zona es conservador.', R(36)),
  una('q35', 2, 'Dos lazos del mismo horno. El A se pasa un 45 % y corrige rápido las perturbaciones. El B se pasa un 22 % y las corrige más despacio. ¿Cuál es el de AMIGO?', [['El B.', 0], ['El A.', 'Más ganancia y más pico: es Ziegler-Nichols.']], 'AMIGO usa menos ganancia.', R(38)));

/* ---------- 10. Ziegler-Nichols lazo cerrado ---------- */
L.push({ id: 'act3-znc', titulo: 'Ziegler-Nichols de lazo cerrado', minutos: 10, bloque: 'Sin PORP', fuente: R('40 a 44'),
  objetivo: 'Encontrar la ganancia y el periodo últimos y sacar de ellos el controlador.',
  pasos: [
    { id: 'act3-znc-ultima', titulo: 'Llevar el lazo al límite', fuente: R('40 a 42'), montar: CTRL3.ultima, html: r`
      <p>Este método no necesita modelo. Se cierra el lazo con <b>solo un P</b> y se sube la ganancia poco a poco.</p>
      <ol><li>Con ganancia baja, la oscilación se apaga.</li><li>Con ganancia alta, crece.</li><li>Justo en medio, oscila siempre igual. Esa es la <b>ganancia última</b>, \( K_u \).</li></ol>
      <p>El tiempo entre dos picos seguidos es el <b>periodo último</b>, \( T_u \).</p>
      <p>Búscala en el horno. En una planta real el ensayo es delicado: estás a un paso de la inestabilidad.</p>`,
      confusion: 'Tu va de pico a pico, un ciclo completo. De pico a valle es la mitad.',
      comprueba: num('c26', 1, 'Con la ganancia última, los picos salen a los 6, 14 y 22 s. ¿Cuánto vale Tu, en s?', 8, 's', () => 8, '14 − 6 = 8 s, y 22 − 14 también.') },
    { id: 'act3-znc-tabla', titulo: 'De Ku y Tu al PID', fuente: R('41, 43 y 44'), html: r`
      <table><thead><tr><th></th><th>Kc</th><th>Ti</th><th>Td</th></tr></thead><tbody><tr><td><b>P</b></td><td>0,5 Ku</td><td></td><td></td></tr><tr><td><b>PI</b></td><td>0,45 Ku</td><td>0,83 Tu</td><td></td></tr><tr><td><b>PID</b></td><td>0,6 Ku</td><td>0,5 Tu</td><td>0,125 Tu</td></tr></tbody></table>
      ${CTRL3.cerrado}
      <p>En el horno, Ku = 5,2 y Tu = 18,1 s. El PID queda con Kc = 3,12, Ti = 9,07 s y Td = 2,27 s.</p>
      <p>Se pasa un <b>47 %</b>, parecido a la otra tabla de Ziegler-Nichols. También hay que retocarlo.</p>`,
      confusion: 'Las dos tablas son de los mismos autores, pero no se mezclan. Una usa el PORP y la otra, Ku y Tu.',
      comprueba: num('c27', 1, 'Ku = 20 y Tu = 6 s. ¿Qué Td lleva el PID, en s?', .75, 's', () => .75, '0,125 · 6 = 0,75 s. Kc sería 12 y Ti, 3 s.') },
    { id: 'act3-znc-calc', titulo: 'Sin hacer el ensayo', fuente: 'Cálculo propio, a partir de ' + R('40 y 41'), html: r`
      <p>Si tienes la función de transferencia, Ku y Tu se calculan. El límite es una oscilación que ni crece ni se apaga: un polo del lazo en \( s = j\omega \).</p>
      <p>El horno es \( \frac{2}{(10s+1)(5s+1)(3s+1)} \). Con una ganancia K, el denominador del lazo cerrado es:</p>
      <p>\[ 150s^3 + 95s^2 + 18s + 1 + 2K = 0 \]</p>
      <ol><li><b>Pon \( s = j\omega \)</b> y separa la parte imaginaria de la real.</li><li><b>Imaginaria:</b> \( 18 = 150\,\omega^2 \), así que \( \omega = 0{,}346 \) rad/s.</li><li><b>Periodo:</b> \( T_u = 2\pi/\omega = \) <b>18,1 s</b>.</li><li><b>Real:</b> \( 1 + 2K = 95\,\omega^2 = 11{,}4 \), así que <b>Ku = 5,2</b>.</li></ol>
      <h3>¿Existe siempre?</h3>
      <p>No. Una planta de primer o segundo orden sin retardo no llega a oscilar sin apagarse, por mucho que subas la ganancia. Ahí este método no se puede usar.</p>`,
      comprueba: num('c28', 2, 'La oscilación última tiene ω = 0,5 rad/s. ¿Cuánto vale Tu, en s?', 12.57, 's', () => 2 * Math.PI / .5, 'Una vuelta completa son 2π radianes: Tu = 2π/0,5 = 12,6 s.') }
  ],
  cierre: ['Lazo cerrado con solo P y se sube K hasta que oscila siempre igual.', 'Ku es esa ganancia; Tu, el tiempo entre picos.', 'PID: 0,6 Ku, 0,5 Tu y 0,125 Tu.', 'No sirve en un primer orden sin retardo.'] });
test('znc',
  num('q36', 2, 'Ku = 12 y Tu = 10 s. ¿Qué Ti lleva un PI, en s?', 8.3, 's', () => 8.3, '0,83 · 10 = 8,3 s. La ganancia es 0,45 · 12 = 5,4.', R(41)),
  una('q37', 2, 'Durante el ensayo, la oscilación crece cada vez más. ¿Qué haces?', [['Bajar la ganancia.', 0], ['Esperar a que se estabilice.', 'Va a seguir creciendo.'], ['Medir Tu ya.', 'Todavía no estás en la ganancia última.']], 'Si la oscilación crece, la ganancia es mayor que la última. Hay que volver atrás.', R('41 y 42')),
  una('q38', 2, '¿Qué controlador está puesto mientras se busca Ku?', [['Solo proporcional.', 0], ['Un PI.', 'La integral cambiaría la ganancia que hace oscilar el lazo.'], ['Ninguno: el lazo está abierto.', 'Es un método de lazo cerrado.']], 'La integral y la derivada se quitan durante el ensayo.', R(40)),
  una('q39', 3, 'Subes K sin parar en un depósito sin tubería y nunca oscila. ¿Por qué?', [['Es un primer orden sin retardo: no tiene ganancia última.', 0], ['La ganancia todavía es pequeña.', 'En un primer orden sin retardo ninguna basta.'], ['El sensor es demasiado lento.', 'Un sensor lento ayudaría a que oscilara.']], 'Para oscilar así hace falta retardo o tercer orden.', 'Ampliación propia de ' + R(40)));

/* ---------- 11. Rápido-lento ---------- */
L.push({ id: 'act3-rapido', titulo: 'Rápido y lento', minutos: 8, bloque: 'Sin PORP', fuente: R('46 a 50'),
  objetivo: 'Reducir dos bloques en serie a un PORP y saber cuándo no se puede.',
  pasos: [
    { id: 'act3-rapido-regla', titulo: 'Dos bloques, un PORP', fuente: R('46 y 47'), html: r`
      <p>Un quemador rápido calienta una nave lenta. Hay dos funciones en serie y las tablas solo aceptan una.</p>
      ${CTRL3.serie}
      <ol><li><b>Ganancias:</b> se multiplican. 4 · 0,5 = <b>2</b>.</li><li><b>Constante de tiempo:</b> la del lento, <b>20 s</b>.</li><li><b>Retardos:</b> se suman. 1 + 5 = <b>6 s</b>.</li></ol>
      <p>Para diseñar no se cuentan las perturbaciones: se suponen cero.</p>`,
      confusion: 'Las constantes de tiempo no se suman. Se queda la lenta y la rápida desaparece.',
      comprueba: num('c29', 1, r`¿Qué retardo tiene el equivalente de \( \dfrac{3e^{-0{,}5s}}{s+1} \) y \( \dfrac{0{,}2e^{-4s}}{25s+1} \), en s?`, 4.5, 's', () => 4.5, '0,5 + 4 = 4,5 s. La ganancia es 0,6 y la constante de tiempo, 25 s.') },
    { id: 'act3-rapido-cuando', titulo: 'Cuándo vale', fuente: R('46 a 50'), montar: CTRL3.rapido, html: r`
      <p>Quitar el bloque rápido es una aproximación. La regla de clase es que el lento sea al menos <b>6 veces</b> más lento:</p>
      <p>\[ t_{lento} \ge 6\,t_{rápido} \]</p>
      <p>Haz el quemador más lento y mira cómo se separan las dos curvas. En lazo cerrado, con el PID de AMIGO calculado para el equivalente, el lazo real se pasa cada vez más.</p>
      <h3>Si no llega a 6</h3>
      <p>Simula el conjunto, saca la curva y mide un PORP nuevo con la tangente y el 63 %.</p>`,
      confusion: 'La regla compara constantes de tiempo, no retardos.',
      comprueba: una('c30', 2, 'Un actuador de 5 s alimenta un horno de 18 s. ¿Qué haces?', [['Identificar un PORP del conjunto.', 0], ['Quitar el actuador y quedarte con 18 s.', '18/5 = 3,6. No llega a 6.'], ['Usar una constante de tiempo de 23 s y ningún retardo.', 'Las constantes de tiempo no se suman, y la curva en S pide un retardo.']], '3,6 es menor que 6: el actuador se nota.') }
  ],
  cierre: ['Ganancias: se multiplican. Retardos: se suman.', 'Constante de tiempo: la del lento.', 'Vale si el lento es 6 veces más lento o más.', 'Con el equivalente, calcula r y ve a la tabla.'] });
test('rapido',
  num('q40', 2, r`¿Cuánto vale r en el equivalente de \( \dfrac{2e^{-s}}{3s+1} \) y \( \dfrac{e^{-7s}}{40s+1} \)?`, .2, '', () => 8 / 40, 'Retardo 8 s y constante de tiempo 40 s: r = 0,2.', R('47 y 48')),
  una('q41', 1, 'Al reducir dos bloques en serie, ¿qué pasa con la ganancia del rápido?', [['Se multiplica por la del lento.', 0], ['Se elimina con el bloque.', 'Se elimina su dinámica, no su ganancia.'], ['Se suma a la del lento.', 'En serie, las ganancias se multiplican.']], 'Al final, el bloque rápido también multiplica.', R(47)),
  una('q42', 2, '¿Qué pareja se puede reducir con la regla?', [['0,5 s y 10 s.', 0], ['4 s y 20 s.', '20/4 = 5: no llega a 6.'], ['9 s y 12 s.', 'Son casi iguales.']], '10/0,5 = 20, bastante más que 6. El bloque de 0,5 s casi no se nota.', R(46)));

/* ---------- 12. Elegir método ---------- */
L.push({ id: 'act3-elegir', titulo: 'Qué método toca', minutos: 6, bloque: 'Decidir', fuente: R('14, 15, 25 y 36') + ' y criterio de los exámenes de 2023 a 2025',
  objetivo: 'Elegir el método a partir de la planta y del valor de r.',
  pasos: [
    { id: 'act3-elegir-r', titulo: 'El mapa de r', fuente: R('25 y 36') + ' y criterio de los exámenes de 2023 a 2025', montar: CTRL3.elegir, html: r`
      <p>Con el PORP en la mano, \( r = T_t/t_p \) decide:</p>
      <table><thead><tr><th>r</th><th>Método</th></tr></thead><tbody><tr><td>Menor que 0,1</td><td>Cancelación, sin contar el retardo</td></tr><tr><td>De 0,1 a 0,9</td><td>Ziegler-Nichols de lazo abierto</td></tr><tr><td>De 0,25 a 3</td><td>AMIGO</td></tr><tr><td>Mayor que 3</td><td>Predictor de Smith, del Tema 4</td></tr></tbody></table>
      <p>Entre 0,25 y 0,9 valen las dos tablas. Si nada dice lo contrario, usa <b>AMIGO</b>: oscila menos.</p>`,
      comprueba: una('c31', 1, 'Tt = 24 s y tp = 16 s. ¿Qué método usas?', [['AMIGO.', 0], ['Ziegler-Nichols de lazo abierto.', 'r = 1,5 se sale de su rango, que acaba en 0,9.'], ['Cancelación.', 'El retardo pesa más que la propia planta.']], 'r = 24/16 = 1,5. Está entre 0,25 y 3, el rango de AMIGO.') },
    { id: 'act3-elegir-orden', titulo: 'El orden completo', fuente: 'Resumen propio de ' + R('14 a 47'), html: r`
      <ol><li><b>Mira la planta.</b> ¿Primer orden sin retardo? Cancelación, y listo.</li><li><b>¿Dos bloques en serie?</b> Si uno es 6 veces más lento, redúcelos.</li><li><b>¿Otra cosa?</b> Da un escalón y saca el PORP.</li><li><b>Calcula r</b> y elige la tabla.</li><li><b>¿No puedes sacar un PORP?</b> Ziegler-Nichols de lazo cerrado.</li><li><b>Prueba en la planta</b> y retoca.</li></ol>
      <p>Escribe siempre r y su rango antes de usar una tabla. Así queda justificado por qué la eliges.</p>`,
      comprueba: una('c32', 2, 'Un proceso tiene tres depósitos en cascada y puedes simularlo. ¿Cuál es el primer paso?', [['Dar un escalón y sacar un PORP.', 0], ['Cancelar los tres polos con un PI.', 'Un PI solo tiene un cero: cancela uno.'], ['Aplicar AMIGO con la constante del depósito mayor.', 'Falta el retardo que imita a los otros dos.']], 'Primero el PORP. Después, r y la tabla.') }
  ],
  cierre: ['r < 0,1: cancelación.', '0,1 a 0,9: Ziegler-Nichols. 0,25 a 3: AMIGO.', 'Si valen las dos, AMIGO.', 'r > 3: predictor de Smith.'] });
test('elegir',
  una('q43', 1, r`¿Qué método usas con \( \dfrac{4e^{-s}}{50s+1} \)?`, [['Cancelación.', 0], ['AMIGO.', 'r = 0,02, muy por debajo de su rango.'], ['Ziegler-Nichols de lazo abierto.', 'Su rango empieza en r = 0,1.']], 'r = 1/50 = 0,02: el retardo apenas cuenta.', R('16 y 25')),
  una('q44', 2, 'r = 0,18. ¿Qué tabla está en su rango bueno?', [['Ziegler-Nichols de lazo abierto.', 0], ['AMIGO para PID.', 'Su rango bueno empieza en 0,25.'], ['Ninguna.', 'Ziegler-Nichols llega desde 0,1.']], '0,18 está entre 0,1 y 0,9.', R('25 y 36')),
  una('q45', 2, 'Tt = 40 s y tp = 10 s. ¿Qué haces?', [['Pasar a un predictor de Smith.', 0], ['AMIGO.', 'r = 4 se sale de su rango.'], ['Cancelación.', 'No se puede cancelar un retardo que manda en la respuesta.']], 'r = 40/10 = 4, mayor que 3. Manda el retardo y las tablas ya no sirven.', 'Criterio de los exámenes de 2023 a 2025'));

/* ---------- 13. Integral del error ---------- */
L.push({ id: 'act3-integral', titulo: 'La integral del error', minutos: 11, bloque: 'Decidir', fuente: R('52 a 57'),
  objetivo: 'Comparar dos controladores con la IE y la ISE sin caer en la trampa de la oscilación.',
  pasos: [
    { id: 'act3-integral-area', titulo: 'Un número para comparar', fuente: R('52 y 53'), montar: CTRL3.area, html: r`
      <p>Mirar dos curvas y decir «esta me gusta más» no basta. La <b>integral del error</b> mide el área entre la referencia y la salida:</p>
      <p>\[ IE = \int \varepsilon\,dt \qquad ISE = \int \varepsilon^2\,dt \]</p>
      <p>Cuanto más pequeña, antes se ha cerrado el hueco.</p>
      <h3>La trampa de la IE</h3>
      <p>Cuando la salida se pasa, el error es negativo y <b>resta</b>. Una respuesta que oscila puede dar una IE muy pequeña. Compruébalo con la tercera curva.</p>
      <p>La ISE eleva al cuadrado, así que todo suma. Por eso la IE solo compara bien respuestas que no se pasan.</p>`,
      comprueba: una('c33', 1, 'Una respuesta oscila mucho y tiene la IE más baja de todas. ¿Es la mejor?', [['No se puede decir solo con la IE.', 0], ['Sí: menos integral, mejor.', 'Las partes que se pasan han restado.'], ['No: la IE siempre sube al oscilar.', 'La IE baja. La que no se deja engañar es la ISE.']], 'Con oscilación hay que mirar la ISE y la curva.') },
    { id: 'act3-integral-ref', titulo: 'Sin simular nada', fuente: 'Deducción propia, para usar en ' + R('52 a 55'), html: r`
      <p>La IE de un controlador con integral sale con una cuenta corta. Piensa en el final, con la salida quieta:</p>
      <ol><li>P y D valen cero. Toda la acción es la integral: \( u = \frac{K_c}{T_i}\,IE \).</li><li>Para mover la salida \( \Delta \), la planta necesita \( u = \frac{\Delta}{K_p} \).</li><li>Iguala y despeja.</li></ol>
      <p>\[ IE_{ref} = \frac{T_i}{K_c K_p}\,\Delta \]</p>
      <h3>En el horno, con un escalón de 1 ºC</h3>
      <table><thead><tr><th></th><th>Kc</th><th>Ti</th><th>IE</th><th>ISE</th><th>Se pasa</th></tr></thead><tbody><tr><td>Ziegler-Nichols</td><td>2,13</td><td>8,4 s</td><td>1,97</td><td>5,29</td><td>45 %</td></tr><tr><td>AMIGO</td><td>0,90</td><td>10,0 s</td><td>5,59</td><td>6,59</td><td>22 %</td></tr></tbody></table>
      <p>Ziegler-Nichols gana en las dos integrales porque es más rápido. Pero se pasa el doble: la integral no lo dice todo.</p>`,
      confusion: 'La cuenta da la IE, no la ISE. Para la ISE hay que simular.',
      comprueba: num('c34', 2, 'PI con Kc = 0,5 y Ti = 20 s en una planta de ganancia 4. La referencia sube 3. ¿IE?', 30, '', () => 20 / 2 * 3, 'IE = Ti/(Kc · Kp) · Δ = 20/(0,5 · 4) · 3 = 30.') },
    { id: 'act3-integral-per', titulo: 'Con una perturbación', fuente: 'Deducción propia, para usar en ' + R('52, 56 y 57'), montar: CTRL3.integral, html: r`
      <p>Ahora la referencia no cambia y entra una perturbación \( d \) sumada a la acción. Para anularla, la integral tiene que acabar valiendo \( -d \):</p>
      <p>\[ |IE_{per}| = \frac{T_i}{K_c}\,|d| \]</p>
      <p>Aquí no aparece \( K_p \). En los dos casos manda el mismo cociente: \( T_i/K_c \). Cuanto más pequeño, menos área.</p>
      <h3>En el horno</h3>
      <p>Con d = 1 %, sale 8,4/2,13 = <b>3,9</b> con Ziegler-Nichols y 10,0/0,90 = <b>11,2</b> con AMIGO. Casi tres veces más.</p>`,
      comprueba: una('c35', 2, 'Tu proceso sufre perturbaciones constantes y la referencia no cambia nunca. ¿Qué buscas?', [['Un Ti/Kc pequeño, con una oscilación aceptable.', 0], ['Un Ti/Kc grande.', 'Eso da más área: tarda más en corregir.'], ['La sobreoscilación más baja ante la referencia.', 'La referencia no cambia, así que ese dato importa poco.']], 'Es lo que hace pequeña la integral ante perturbaciones.') }
  ],
  cierre: ['IE: área del error, con signo. ISE: error al cuadrado.', 'La IE solo compara bien si las respuestas no se pasan.', 'Referencia: IE = Ti/(Kc · Kp) · Δ.', 'Perturbación a la entrada: |IE| = Ti/Kc · |d|.'] });
test('integral',
  num('q46', 2, 'Kc = 4 y Ti = 10 s. Entra una perturbación de 2 a la entrada de la planta. ¿Cuánto vale |IE|?', 5, '', () => 5, '|IE| = Ti/Kc · |d| = 10/4 · 2 = 5.', R('52 y 56')),
  una('q47', 2, 'El controlador A tiene Ti/Kc = 6 y el B, 15, en la misma planta. ¿Cuál tiene menos IE ante un escalón de referencia?', [['El A.', 0], ['El B.', 'La IE crece con Ti/Kc.'], ['Depende del tamaño del escalón.', 'El escalón multiplica por igual a los dos.']], 'IE = Ti/(Kc · Kp) · Δ. Con la misma planta y el mismo escalón, solo cambia Ti/Kc.', R('54 y 55')),
  una('q48', 2, '¿Por qué la ISE no se engaña con las oscilaciones?', [['El cuadrado del error nunca es negativo.', 0], ['Porque solo cuenta el primer pico.', 'Cuenta toda la respuesta.'], ['Porque divide entre el número de picos.', 'No divide nada.']], 'Las partes por encima y por debajo suman las dos.', R('52 y 53')),
  una('q49', 1, 'Dos respuestas llegan sin pasarse. Una tarda el doble. ¿Qué pasa con sus IE?', [['La lenta tiene más IE.', 0], ['Son iguales: las dos llegan.', 'El hueco tarda más en cerrarse en una de ellas.'], ['La lenta tiene menos IE.', 'Al revés: hay más área.']], 'Más tiempo con error es más área.', R(53)));

/* ---------- 14. Caso completo ---------- */
L.push({ id: 'act3-caso', titulo: 'Dos depósitos, de principio a fin', minutos: 13, bloque: 'Todo junto', fuente: 'Caso propio, con el método de ' + B('4 a 15'),
  objetivo: 'Diseñar un controlador completo: equilibrio, ensayo, PORP, tabla y prueba en la planta.',
  pasos: [
    { id: 'act3-caso-planta', titulo: 'La planta y su equilibrio', fuente: 'Caso propio, con el método de ' + B('4 a 7'), html: r`
      <p>Una válvula de 4 m³/s y constante de tiempo 2 s alimenta, por una tubería, dos depósitos en cascada. Quieres controlar el nivel del segundo. La válvula está al <b>30 %</b>.</p>
      ${CTRL3.plantaCaso}
      <h3>Primero, el equilibrio</h3>
      <ol><li><b>Caudal:</b> 4 · 0,3 = 1,2 m³/s, el mismo en toda la planta.</li><li><b>Alturas:</b> los dos orificios son de 0,25 m². Salen 1,2²/(2 · 9,81 · 0,25²) = <b>1,174 m</b> en los dos.</li></ol>`,
      comprueba: num('c36', 2, 'Si la válvula estuviera al 25 %, ¿qué altura tendrían los depósitos, en m?', .815, 'm', () => h0(1, .25), 'El caudal sería 1 m³/s. 1/(19,62 · 0,0625) = 0,815 m.') },
    { id: 'act3-caso-ensayo', titulo: 'El ensayo', fuente: 'Caso propio, con el método de ' + B('6 a 11'), montar: CTRL3.casoId, html: r`
      <p>Hay válvula, tubería y dos depósitos: no es un primer orden. Toca sacar un PORP. Se abre la válvula un <b>10 % sobre su equilibrio</b>, de 0,30 a 0,33, y se dibuja el nivel.</p>
      <ol><li><b>Ganancia.</b> El nivel sube de 1,174 a 1,421 m: 0,247/0,03 = <b>8,22</b>.</li><li><b>Retardo.</b> La tangente da <b>11,6 s</b>.</li><li><b>Constante de tiempo.</b> El 63 % llega a los 39,2 s: <b>27,6 s</b>.</li></ol>
      <p>De esos 11,6 s, solo 6 son de la tubería. El resto lo pone el arranque lento de la cadena.</p>`,
      confusion: 'La ganancia divide entre 0,03, el cambio de apertura. No entre 0,33 ni entre 10.',
      comprueba: num('c37', 1, '¿Cuánto vale r en este caso?', .42, '', () => 11.6 / 27.6, '11,6/27,6 = 0,42. Valen las dos tablas.') },
    { id: 'act3-caso-calculo', titulo: 'Los dos controladores', fuente: 'Caso propio, con el método de ' + B('14 y 15'), html: r`
      <p>Con r = 0,42 entran las dos tablas. Calcúlalas en papel antes de mirar:</p>
      <table><thead><tr><th>PID</th><th>Kc</th><th>Ti</th><th>Td</th></tr></thead><tbody><tr><td><b>Ziegler-Nichols</b></td><td>0,347</td><td>23,2 s</td><td>5,80 s</td></tr><tr><td><b>AMIGO</b></td><td>0,155</td><td>21,6 s</td><td>5,15 s</td></tr></tbody></table>
      <h3>Una cuenta, paso a paso</h3>
      <p>AMIGO: 0,45/0,420 = 1,071. Más 0,2 son 1,271. Entre 8,22, <b>0,155</b>.</p>
      <h3>¿Aguantará la válvula?</h3>
      <p>En el primer instante, la acción es 11 · Kc por el escalón. A la válvula le queda un margen de 0,7. Con Ziegler-Nichols caben <b>0,18 m</b> de escalón; con AMIGO, <b>0,41 m</b>.</p>`,
      comprueba: num('c38', 2, 'Con el PID de AMIGO, subes la referencia 0,2 m. ¿A qué apertura total, de 0 a 1, llega la válvula en el primer instante?', .64, '', () => .3 + 11 * .1546 * .2, '0,3 + 11 · 0,155 · 0,2 = 0,64. No llega al tope.') },
    { id: 'act3-caso-prueba', titulo: 'La prueba en la planta', fuente: 'Caso propio, con el método de ' + R('29 y 38'), montar: CTRL3.casoLazo, html: r`
      <p>El diseño se hizo con un modelo lineal. La prueba se hace en la <b>planta real</b>, con sus raíces cuadradas, su tubería y el tope de la válvula.</p>
      <ol><li>Compara los dos con 0,1 m. Ziegler-Nichols se pasa un <b>42 %</b>; AMIGO, un <b>13 %</b>.</li><li>Sube a 0,6 m. La válvula llega al tope con los dos.</li></ol>
      <p><b>Decisión:</b> AMIGO. Cumple el límite del 30 % y fuerza menos la válvula.</p>
      <p>Un cambio de 0,6 m queda lejos del equilibrio donde identificaste. Si vas a trabajar allí, repite el ensayo en ese punto.</p>`,
      comprueba: una('c39', 2, 'El controlador va bien con 0,1 m y oscila más con 0,6 m. ¿Por qué?', [['El PORP se sacó cerca del equilibrio y la planta no es lineal.', 0], ['Porque las tablas solo valen para escalones de 0,1.', 'El rango de las tablas es de r, no del escalón.'], ['Porque falta acción integral.', 'La tiene: el error acaba en cero.']], 'Lejos del punto de equilibrio cambian la ganancia y los tiempos, y además la válvula satura.') }
  ],
  cierre: ['Equilibrio, ensayo, PORP, r, tabla y prueba.', 'Escalón del ensayo: un 10 % sobre el equilibrio.', 'Primer instante de un PID con filtro: 11 · Kc por el escalón.', 'Se diseña con el modelo y se prueba en la planta.'] });
test('caso',
  num('q50', 2, 'La apertura pasa de 0,40 a 0,44 y el nivel, de 2,00 a 2,30 m. ¿Ganancia, en m por unidad de apertura?', 7.5, 'm', () => .3 / .04, 'Cambio de la salida entre cambio de la entrada: 0,30/0,04 = 7,5.', B('6 a 11')),
  una('q51', 2, '¿Cuál es el orden correcto?', [['Equilibrio, escalón, PORP, r, tabla.', 0], ['Escalón, equilibrio, PORP, tabla, r.', 'El escalón se da desde el equilibrio, y r decide la tabla.'], ['PORP, equilibrio, tabla, escalón, r.', 'El PORP sale del escalón.']], 'Cada paso usa el resultado del anterior.', B('4 a 15')),
  num('q52', 3, 'Un PID con α = 0,1 y Kc = 0,2 mueve una válvula que está al 45 %. ¿Qué escalón de nivel, en m, la lleva justo al tope?', .25, 'm', () => .55 / 2.2, 'Margen 0,55. La acción inicial es 11 · 0,2 = 2,2 por metro. 0,55/2,2 = 0,25 m.', B('5 a 7')),
  una('q53', 2, '¿Por qué se prueba el controlador en la planta no lineal si ya va bien en el modelo?', [['El modelo no tiene topes ni raíces cuadradas.', 0], ['Porque el modelo no tiene retardo.', 'El PORP sí lleva retardo.'], ['Porque el modelo solo da el valor final.', 'Da toda la respuesta, pero aproximada.']], 'La prueba enseña lo que se dejó fuera al simplificar.', B('5 a 7')));

/* ---------- 15. Simulink ---------- */
L.push({ id: 'act3-simulink', titulo: 'El PID en Simulink', minutos: 9, bloque: 'Todo junto', fuente: R('12, 29 y 54') + ' · ' + B('5 a 7'),
  objetivo: 'Montar un PID con filtro, colocar bien las constantes de equilibrio y encontrar los fallos típicos.',
  pasos: [
    { id: 'act3-simulink-pid', titulo: 'Bloque a bloque', fuente: R('12 y 29') + ' · ' + B(7), montar: CTRL3.pidSl, html: r`
      <p>El PID no interactivo son tres caminos que se suman y una ganancia al final. Toca cada bloque.</p>
      <h3>Para el horno, con AMIGO</h3>
      <table><thead><tr><th>Bloque</th><th>Lo que escribes</th></tr></thead><tbody><tr><td>Gain de la integral</td><td>1/10.04</td></tr><tr><td>Gain de la derivada</td><td>1.94</td></tr><tr><td>Transfer Fcn</td><td>[1 0] y [0.194 1]</td></tr><tr><td>Gain final</td><td>0.898</td></tr></tbody></table>
      <p>En Simulink los decimales llevan <b>punto</b>.</p>`,
      confusion: 'También existe el bloque PID Controller. Mira qué forma tiene elegida: la paralela no usa Ti y Td.',
      comprueba: una('c40', 2, 'Td = 5 s y α = 0,1. ¿Qué denominador escribes en el Transfer Fcn de la derivada?', [['[0.5 1]', 0], ['[5 1]', 'Falta multiplicar por α.'], ['[1 0.5]', 'El orden es al revés: primero la s y luego el número.']], 'α · Td · s + 1 = 0,5s + 1.') },
    { id: 'act3-simulink-pe', titulo: 'Las constantes de equilibrio', fuente: B('5 a 7'), montar: CTRL3.constantes, html: r`
      <p>El controlador trabaja con cambios y la planta, con valores completos. Hacen falta dos constantes:</p>
      <ol><li><b>En la referencia:</b> la altura de equilibrio más lo que quieres subir. Aquí, 1,174 + 0,1.</li><li><b>Después del PID:</b> la apertura de equilibrio, 0,3.</li></ol>
      <p>La saturación, de 0 a 1, va <b>después</b> de sumar 0,3. Quita cada constante y mira qué hace la planta.</p>
      <h3>Con el modelo lineal</h3>
      <p>Si la planta es \( G_p(s) \), todo son incrementos: la referencia es 0,1 y no se suma nada.</p>`,
      comprueba: una('c41', 2, 'La simulación arranca y el nivel cae en picado antes de recuperarse. La referencia está bien. ¿Qué falta?', [['La apertura de equilibrio después del PID.', 0], ['El filtro de la derivada.', 'Eso daría un pico o ruido, no una caída del nivel.'], ['La acción integral.', 'Si se recupera, es que la integral está actuando.']], 'Sin ella la válvula arranca casi cerrada, y la integral tarda en compensarlo.') },
    { id: 'act3-simulink-fallos', titulo: 'Si algo no cuadra', fuente: 'Lista propia, a partir de ' + R('12, 29 y 54') + ' y ' + B('5 a 7'), html: r`
      <table><thead><tr><th>Lo que ves</th><th>Mira primero</th></tr></thead><tbody><tr><td>La salida se dispara</td><td>El signo de la resta: referencia menos medida</td></tr><tr><td>Oscila mucho más de lo previsto</td><td>Si pusiste Ti en vez de 1/Ti</td></tr><tr><td>No llega a la referencia</td><td>Si la válvula está en el tope, o si falta la rama integral</td></tr><tr><td>El primer pico cambia al tocar el paso</td><td>El paso máximo: menor que α · Td</td></tr><tr><td>La curva se corta</td><td>Stop time: unas 8 veces tp</td></tr></tbody></table>
      <h3>Para sacar la IE y la ISE</h3>
      <p>Del error salen dos ramas: una directa a un Integrator, que da la IE, y otra que pasa por un bloque Square antes de integrarse, que da la ISE.</p>`,
      comprueba: una('c42', 2, 'Quieres la ISE en Simulink. ¿Cuál es el orden?', [['Error, cuadrado, integrador.', 0], ['Error, integrador, cuadrado.', 'Eso da la IE al cuadrado, que es otra cosa.'], ['Salida, cuadrado, integrador.', 'Se integra el error, no la salida.']], 'Primero se eleva al cuadrado en cada instante y después se suma.') }
  ],
  cierre: ['Tres ramas, suma y Kc al final.', 'Derivada: Td y luego s/(α · Td · s + 1).', 'Planta real: altura de equilibrio en la referencia y apertura de equilibrio tras el PID.', 'La saturación va sobre la apertura total.'] });
test('simulink',
  una('q54', 2, '¿Dónde va la saturación de la válvula?', [['Después de sumar la apertura de equilibrio.', 0], ['Antes de sumar la apertura de equilibrio.', 'Limitarías el incremento, y nunca podría cerrar.'], ['Justo detrás de la resta del error.', 'Ahí limitarías el error, no la válvula.']], 'El tope físico es de la apertura total.', B('5 a 7')),
  una('q55', 2, 'Ti = 25 s. ¿Qué escribes en la ganancia de la rama integral?', [['1/25', 0], ['25', 'Integraría 625 veces más de lo previsto.'], ['Kc/25', 'Kc ya multiplica al final. Lo contarías dos veces.']], 'La rama es 1/(Ti · s): una ganancia 1/Ti y un integrador.', R('10 y 12')),
  una('q56', 3, 'Tu lazo con el modelo lineal parte de cero y acaba en 0,1. El de la planta parte de 1,17 y acaba en 1,27. ¿Hay algún fallo?', [['No: uno va en incrementos y el otro en valor total.', 0], ['Sí: los dos tendrían que acabar en 0,1.', 'La planta da el nivel completo.'], ['Sí: al lineal le falta la integral.', 'Ha subido 0,1, justo lo pedido.']], 'Para compararlos, suma 1,17 a la salida del lineal.', B('5 a 7')));

/* ---------- Problemas propios ---------- */
const ap = (texto, valor, unidad, calc, tol = .015) => ({ texto, valor, unidad, calc, tol });
const prob = (n, leccion, nivel, titulo, texto, apartados, pasos, error, pista) => ({ id: 'ac-t3-p' + n, tipo: 'num', leccion: 'act3-' + leccion, nivel, titulo, texto: texto.map(t => `<p>${t}</p>`).join(''), apartados, pista, propuesta: true, fuente: 'Problema propio', explica: `<ol>${pasos.map(p => `<li>${p}</li>`).join('')}</ol><p>${error}</p>` });
const d8 = lin(.8, .2, 3);
const problemas = [
  prob(1, 'p', 2, 'Un secadero con control proporcional', ['Un secadero responde como \\( \\frac{2{,}5}{18s+1} \\), de potencia a temperatura. Lleva un controlador P con Kc = 2. La referencia sube de 50 a 62 ºC.'],
    [ap('Valor de M(0)', .8333, '', () => 5 / 6), ap('Constante de tiempo del lazo cerrado', 3, 's', () => 18 / 6), ap('Temperatura final', 60, 'ºC', () => 50 + 12 * 5 / 6), ap('Error permanente', 2, 'ºC', () => 12 / 6), ap('Acción final del controlador', 4, '', () => 4)],
    ['<b>Conjunto:</b> G′ = 5/(18s + 1).', '<b>Lazo cerrado:</b> M = 5/(18s + 6) = 0,833/(3s + 1).', '<b>Final:</b> 50 + 0,833 · 12 = <b>60 ºC</b>.', '<b>Error:</b> 12/(1 + 5) = <b>2 ºC</b>.', '<b>Acción:</b> 2 · 2 = <b>4</b>. Comprobación: 4 · 2,5 = 10 ºC, lo que ha subido.'], 'El error típico es aplicar M(0) a 62 ºC. Se aplica al cambio, 12 ºC.', 'Calcula primero M(s).'),
  prob(2, 'pid', 2, 'Pasar un PID a otro programa', ['Un PID no interactivo tiene Kc = 1,8, Ti = 9 s, Td = 2,2 s y α = 0,1. Hay que escribirlo en un programa que usa la forma paralela.', 'Después recibe un error que salta de 0 a 5 y se queda ahí.'],
    [ap('Ki', .2, '', () => 1.8 / 9), ap('Kd', 3.96, '', () => 1.8 * 2.2), ap('Constante de tiempo del filtro', .22, 's', () => .22), ap('Acción en el primer instante', 99, '', () => 1.8 * 5 * 11), ap('Acción a los 9 s, con la derivada ya apagada', 18, '', () => 18)],
    ['<b>Ki</b> = 1,8/9 = <b>0,2</b>.', '<b>Kd</b> = 1,8 · 2,2 = <b>3,96</b>.', '<b>Filtro:</b> 0,1 · 2,2 = <b>0,22 s</b>.', '<b>Primer instante:</b> P y D suman 11 veces el error. 1,8 · 5 · 11 = <b>99</b>.', '<b>A los 9 s:</b> P da 9 y, pasado un Ti, I da otros 9. Total <b>18</b>.'], 'La derivada del error constante es cero: el salto del principio dura unas décimas de segundo.', 'Con error constante, I iguala a P en un tiempo Ti.'),
  prob(3, 'cancela', 3, 'Un intercambiador con la válvula justa', ['Un intercambiador es \\( \\frac{0{,}6}{40s+1} \\), de porcentaje de apertura a ºC. La válvula está al 45 % y llega como mucho al 100 %.', 'Se diseña un PI por cancelación con tc = 10 s y se quiere subir 15 ºC.'],
    [ap('Kc', 6.667, '%/ºC', () => 40 / 6), ap('Ti', 40, 's', () => 40), ap('Apertura que pide en el primer instante', 145, '%', () => 145), ap('Mayor escalón que no llega al tope', 8.25, 'ºC', () => 55 * 6 / 40), ap('tc más pequeño que permite subir 15 ºC sin tope', 18.18, 's', () => 40 / (.6 * 55 / 15))],
    ['<b>Kc</b> = 40/(0,6 · 10) = <b>6,67</b>. <b>Ti = 40 s</b>.', '<b>Primer instante:</b> 45 + 6,67 · 15 = <b>145 %</b>. Imposible.', '<b>Escalón máximo:</b> quedan 55 puntos. 55/6,67 = <b>8,25 ºC</b>.', '<b>Con 15 ºC:</b> Kc ≤ 55/15 = 3,67.', '<b>tc</b> = 40/(0,6 · 3,67) = <b>18,2 s</b>.'], 'Se puede ir más rápido con escalones pequeños. El límite no es del método, es de la válvula.', 'En un PI, la acción del primer instante es Kc por el escalón.'),
  prob(4, 'cancela', 3, 'Del depósito al controlador', ['Un depósito de 3 m² se vacía por un orificio de 0,2 m². En equilibrio entran 0,8 m³/s. Usa g = 9,81 m/s².', 'Diseña un PI por cancelación con tc = 3 s. Después la referencia sube 0,15 m.'],
    [ap('Altura de equilibrio', .8155, 'm', () => d8.h0), ap('Ganancia de caudal a nivel', 2.039, 's/m²', () => d8.k), ap('Ti', 6.116, 's', () => d8.t), ap('Kc', 1, 'm²/s', () => d8.t / (d8.k * 3)), ap('Caudal de entrada en el primer instante', .95, 'm³/s', () => .8 + .15), ap('Tiempo de establecimiento', 9, 's', () => 9)],
    ['<b>Equilibrio:</b> 0,8²/(19,62 · 0,2²) = <b>0,815 m</b>.', '<b>Ganancia:</b> 2 · 0,815/0,8 = <b>2,039</b>.', '<b>Ti</b> = tp = 3 · 2,039 = <b>6,12 s</b>.', '<b>Kc</b> = 6,12/(2,039 · 3) = <b>1</b>.', '<b>Caudal:</b> 0,8 + 1 · 0,15 = <b>0,95 m³/s</b>.', '<b>Establecimiento:</b> 3 · 3 = <b>9 s</b>.'], 'En un depósito, Kc sale siempre A/tc: la ganancia y el orificio se van.', 'Linealiza como en el Tema 2 y aplica las dos fórmulas.'),
  prob(5, 'zna', 2, 'De la curva al PID', ['La entrada de un horno pasa del 30 al 35 %. La temperatura sube de 120 a 135 ºC con forma de S. La tangente corta a los 120 ºC en t = 6 s, y el 63 % se alcanza a los 26 s.'],
    [ap('Ganancia', 3, 'ºC/%', () => 3), ap('Temperatura del 63 %', 129.45, 'ºC', () => 120 + .63 * 15, .002), ap('Constante de tiempo', 20, 's', () => 20), ap('Cociente r', .3, '', () => .3), ap('Kc del PID de Ziegler-Nichols', 1.333, '%/ºC', () => zn(3, 6, 20).Kc), ap('Ti', 12, 's', () => 12), ap('Td', 3, 's', () => 3)],
    ['<b>Ganancia:</b> 15/5 = <b>3</b>.', '<b>63 %:</b> 120 + 0,63 · 15 = <b>129,45 ºC</b>.', '<b>tp</b> = 26 − 6 = <b>20 s</b>.', '<b>r</b> = 6/20 = <b>0,3</b>. Está entre 0,1 y 0,9.', '<b>Kc</b> = 1,2 · 20/(3 · 6) = <b>1,33</b>.', '<b>Ti</b> = 2 · 6 = <b>12 s</b> y <b>Td</b> = 0,5 · 6 = <b>3 s</b>.'], 'El fallo más común es usar 26 s como constante de tiempo.', 'Primero los tres números del PORP; después, r.'),
  prob(6, 'amigo', 2, 'El mismo horno con AMIGO', ['El horno del problema anterior: Kp = 3, tp = 20 s y Tt = 6 s. Calcula el PID de AMIGO y compáralo con el de Ziegler-Nichols, que tiene Kc = 1,333. Los dos llevan α = 0,1.', 'La referencia sube 5 ºC.'],
    [ap('Kc', .5667, '%/ºC', () => amigo(3, 6, 20).Kc), ap('Ti', 13.8, 's', () => amigo(3, 6, 20).Ti), ap('Td', 2.752, 's', () => amigo(3, 6, 20).Td), ap('Acción inicial con AMIGO', 31.17, '%', () => 55 * amigo(3, 6, 20).Kc), ap('Acción inicial con Ziegler-Nichols', 73.33, '%', () => 55 * zn(3, 6, 20).Kc)],
    ['<b>r</b> = 0,3. Está entre 0,25 y 3.', '<b>Kc</b> = (0,2 + 0,45/0,3)/3 = 1,7/3 = <b>0,567</b>.', '<b>Ti</b> = 6 · (8 + 1,2)/(1 + 3) = <b>13,8 s</b>.', '<b>Td</b> = 6 · 5/(10 + 0,9) = <b>2,75 s</b>.', '<b>Acción inicial:</b> 11 · Kc · 5. Con AMIGO, <b>31,2 %</b>. Con Ziegler-Nichols, <b>73,3 %</b>.'], 'AMIGO exige menos de la mitad al actuador. Partiendo del 30 %, Ziegler-Nichols lo llevaría al tope.', 'En el primer instante, P y D filtrada suman 11 veces el error.'),
  prob(7, 'amigo', 3, 'Un PI con mucho ruido', ['Un proceso tiene Kp = 1,5, tp = 12 s y Tt = 9 s. La medida es muy ruidosa y decides no usar derivada.'],
    [ap('Cociente r', .75, '', () => .75), ap('Kc con AMIGO', .1934, '', () => amigo(1.5, 9, 12, 1).Kc), ap('Ti con AMIGO', 11.55, 's', () => amigo(1.5, 9, 12, 1).Ti), ap('Kc con Ziegler-Nichols', .8, '', () => zn(1.5, 9, 12, 1).Kc), ap('Ti con Ziegler-Nichols', 29.97, 's', () => zn(1.5, 9, 12, 1).Ti)],
    ['<b>r</b> = 9/12 = <b>0,75</b>.', '<b>AMIGO, Kc:</b> (0,15 + 0,35/0,75 − 1/1,75²)/1,5 = (0,15 + 0,4667 − 0,3265)/1,5 = <b>0,193</b>.', '<b>AMIGO, Ti:</b> 9 · (0,35 + 13/(1 + 9 + 3,9375)) = 9 · 1,2827 = <b>11,5 s</b>.', '<b>Ziegler-Nichols:</b> Kc = 0,9 · 12/(1,5 · 9) = <b>0,8</b> y Ti = 3,33 · 9 = <b>30 s</b>.'], 'Cuidado con usar las fórmulas del PID y quitarle la derivada: AMIGO tiene otras para el PI.', 'Calcula r al cuadrado aparte.'),
  prob(8, 'znc', 2, 'Picos en la pantalla', ['Subes la ganancia de un control P. Con K = 8 la salida oscila siempre igual, con picos a los 12,5 y 19,5 s.'],
    [ap('Tu', 7, 's', () => 7), ap('Kc del PID', 4.8, '', () => 4.8), ap('Ti del PID', 3.5, 's', () => 3.5), ap('Td del PID', .875, 's', () => .875), ap('Kc del PI', 3.6, '', () => zc(8, 7, 1).Kc), ap('Ti del PI', 5.81, 's', () => zc(8, 7, 1).Ti)],
    ['<b>Tu</b> = 19,5 − 12,5 = <b>7 s</b>. <b>Ku</b> = 8.', '<b>PID:</b> 0,6 · 8 = <b>4,8</b>; 0,5 · 7 = <b>3,5 s</b>; 0,125 · 7 = <b>0,875 s</b>.', '<b>PI:</b> 0,45 · 8 = <b>3,6</b>; 0,83 · 7 = <b>5,81 s</b>.'], 'El PI lleva menos ganancia y un Ti más largo que el PID: sin derivada hay que ir con más calma.', 'De pico a pico hay un ciclo completo.'),
  prob(9, 'znc', 3, 'La ganancia última, en papel', ['Una planta es \\( \\frac{4}{(2s+1)^3} \\). Se cierra el lazo con un control P de ganancia K. Halla la ganancia y el periodo últimos sin ensayo.'],
    [ap('Frecuencia de la oscilación', .866, 'rad/s', () => Math.sqrt(6 / 8)), ap('Tu', 7.255, 's', () => 2 * Math.PI / Math.sqrt(.75)), ap('Ku', 2, '', () => (12 * .75 - 1) / 4), ap('Kc del PID', 1.2, '', () => 1.2), ap('Ti del PID', 3.628, 's', () => Math.PI / Math.sqrt(.75))],
    ['<b>Denominador del lazo:</b> 8s³ + 12s² + 6s + 1 + 4K = 0.', '<b>Con s = jω, parte imaginaria:</b> 6 = 8ω². ω = <b>0,866 rad/s</b>.', '<b>Tu</b> = 2π/0,866 = <b>7,26 s</b>.', '<b>Parte real:</b> 1 + 4K = 12 · 0,75 = 9. <b>Ku = 2</b>.', '<b>PID:</b> Kc = 0,6 · 2 = <b>1,2</b> y Ti = 0,5 · 7,26 = <b>3,63 s</b>.'], 'Comprobación: con K = 2 el denominador es 8s³ + 12s² + 6s + 9 = (2s + 3)(4s² + 3), que da justo s = ±0,866j.', 'Con s = jω: s² = −ω² y s³ = −jω³.'),
  prob(10, 'rapido', 3, 'Una válvula y un horno', ['Una válvula \\( \\frac{5e^{-2s}}{1{,}5s+1} \\) alimenta un horno \\( \\frac{0{,}4e^{-7s}}{30s+1} \\). Reduce el conjunto y diseña un PID con AMIGO.'],
    [ap('Cuántas veces es más lento el horno', 20, '', () => 20), ap('Ganancia equivalente', 2, '', () => 2), ap('Retardo equivalente', 9, 's', () => 9), ap('Cociente r', .3, '', () => .3), ap('Kc', .85, '', () => amigo(2, 9, 30).Kc), ap('Ti', 20.7, 's', () => amigo(2, 9, 30).Ti), ap('Td', 4.128, 's', () => amigo(2, 9, 30).Td)],
    ['<b>Regla:</b> 30/1,5 = <b>20</b>, mayor que 6.', '<b>Equivalente:</b> ganancia 5 · 0,4 = <b>2</b>, constante de tiempo 30 s y retardo 2 + 7 = <b>9 s</b>.', '<b>r</b> = 9/30 = <b>0,3</b>.', '<b>Kc</b> = (0,2 + 1,5)/2 = <b>0,85</b>.', '<b>Ti</b> = 9 · 9,2/4 = <b>20,7 s</b> y <b>Td</b> = 45/10,9 = <b>4,13 s</b>.'], 'El retardo de la válvula no desaparece con ella: se suma.', 'Comprueba la regla de las 6 veces antes de quitar nada.'),
  prob(11, 'integral', 2, 'Elegir entre dos controladores', ['Una planta tiene ganancia 2. El controlador A tiene Kc = 1,5 y Ti = 12 s. El B, Kc = 0,8 y Ti = 10 s. Los dos llevan acción integral y los dos lazos son estables.', 'Compara su IE ante un escalón de referencia de 3 y ante una perturbación de 5 a la entrada de la planta.'],
    [ap('IE de A ante la referencia', 12, '', () => 12 / 3 * 3), ap('IE de B ante la referencia', 18.75, '', () => 10 / 1.6 * 3), ap('|IE| de A ante la perturbación', 40, '', () => 40), ap('|IE| de B ante la perturbación', 62.5, '', () => 62.5)],
    ['<b>Referencia:</b> IE = Ti/(Kc · Kp) · Δ. A: 12/3 · 3 = <b>12</b>. B: 10/1,6 · 3 = <b>18,75</b>.', '<b>Perturbación:</b> |IE| = Ti/Kc · |d|. A: 8 · 5 = <b>40</b>. B: 12,5 · 5 = <b>62,5</b>.', '<b>Conclusión:</b> A tiene menos integral en los dos casos.'], 'B tiene el Ti más corto y aun así pierde: lo que cuenta es Ti/Kc. Antes de elegir A, mira si oscila, porque la IE no lo dice.', 'Al final, toda la acción es la integral.'),
  prob(12, 'caso', 3, 'El nivel de un tanque de riego', ['Una válvula al 40 % alimenta un tanque a través de una tubería y otro depósito. La apertura pasa de 0,40 a 0,44 y el nivel sube de 1,50 a 1,82 m. La tangente da 9 s y el 63 % se alcanza a los 44 s.', 'Diseña un PID con AMIGO, con α = 0,1.'],
    [ap('Ganancia', 8, 'm', () => .32 / .04), ap('Nivel del 63 %', 1.7016, 'm', () => 1.5 + .63 * .32), ap('Constante de tiempo', 35, 's', () => 35), ap('Cociente r', .2571, '', () => 9 / 35), ap('Kc', .2438, 'm⁻¹', () => amigo(8, 9, 35).Kc), ap('Ti', 22.75, 's', () => amigo(8, 9, 35).Ti), ap('Td', 4.178, 's', () => amigo(8, 9, 35).Td), ap('Mayor escalón de nivel sin llegar al tope', .2238, 'm', () => .6 / 11 / amigo(8, 9, 35).Kc)],
    ['<b>Ganancia:</b> 0,32/0,04 = <b>8</b>.', '<b>63 %:</b> 1,50 + 0,63 · 0,32 = <b>1,702 m</b>.', '<b>tp</b> = 44 − 9 = <b>35 s</b>. <b>r</b> = 9/35 = <b>0,257</b>, dentro del rango por poco.', '<b>Kc</b> = (0,2 + 0,45/0,257)/8 = 1,95/8 = <b>0,244</b>.', '<b>Ti</b> = 9 · 9,029/3,571 = <b>22,8 s</b> y <b>Td</b> = 45/10,77 = <b>4,18 s</b>.', '<b>Escalón máximo:</b> margen 0,6. 0,6/(11 · 0,244) = <b>0,224 m</b>.'], 'Con r = 0,257 también vale Ziegler-Nichols, que daría Kc = 0,583 y solo dejaría 0,09 m antes del tope.', 'Haz la lista: ganancia, retardo, constante de tiempo y r.')
];

/* ---------- Diferenciar ---------- */
const diferenciar = [
  { id: 'ac-t3-d1', tipo: 'clasificar', titulo: '¿P, I o D?', categorias: ['P', 'I', 'D'], items: [['Quita el error permanente', 1, 'Sigue actuando mientras quede error.'], ['Vale cero siempre que el error se queda quieto', 2, 'Mira la velocidad del error.'], ['Amplifica el ruido del sensor', 2, 'El ruido cambia muy deprisa.'], ['Solo depende del error de este instante', 0, 'Kc por el error de ahora.'], ['Sostiene la planta cuando ya no hay error', 1, 'Conserva lo acumulado.'], ['Quita acción antes de llegar', 2, 'Es el freno.']] },
  { id: 'ac-t3-d2', tipo: 'clasificar', titulo: 'Si oscila demasiado, ¿calma o empeora?', categorias: ['Calma', 'Empeora'], items: [['Subir Kc', 1, 'Más ganancia, más oscilación.'], ['Subir Ti', 0, 'Menos integral.'], ['Bajar Ti', 1, 'Más integral.'], ['Pasar de Td = 0 a un valor razonable', 0, 'Añade freno.'], ['Bajar Kc', 0, 'Actúa con más calma.']] },
  { id: 'ac-t3-d3', tipo: 'clasificar', titulo: '¿Qué dato necesita cada método?', categorias: ['Primer orden sin retardo', 'PORP', 'Ku y Tu'], items: [['Cancelación', 0, 'Usa tp, Kp y el tc que eliges.'], ['AMIGO', 1, 'Usa Kp, tp y Tt.'], ['Ziegler-Nichols de lazo abierto', 1, 'Usa Kp, tp y Tt.'], ['Ziegler-Nichols de lazo cerrado', 2, 'Sale de la oscilación sostenida.']] },
  { id: 'ac-t3-d4', tipo: 'clasificar', titulo: '¿Qué método según r?', categorias: ['Cancelación', 'Solo Ziegler-Nichols', 'Las dos tablas', 'Solo AMIGO'], items: [['r = 0,03', 0, 'El retardo no cuenta.'], ['r = 0,15', 1, 'Entre 0,1 y 0,25.'], ['r = 0,5', 2, 'Está en los dos rangos.'], ['r = 0,8', 2, 'Está en los dos rangos.'], ['r = 2', 3, 'Mayor que 0,9 y menor que 3.']] },
  { id: 'ac-t3-d5', tipo: 'relacionar', titulo: 'Tiempos que se confunden', pregunta: 'Une cada símbolo con lo que es.', pares: [['tp', 'Constante de tiempo de la planta'], ['tc', 'Constante de tiempo que eliges para el lazo'], ['Ti', 'Tiempo integral del controlador'], ['Tt', 'Retardo de la planta'], ['Tu', 'Tiempo entre picos en el límite'], ['α · Td', 'Constante de tiempo del filtro']] },
  { id: 'ac-t3-d6', tipo: 'clasificar', titulo: '¿Ziegler-Nichols o AMIGO?', categorias: ['Ziegler-Nichols', 'AMIGO'], items: [['Se pasa más al cambiar la referencia', 0, 'Usa más ganancia.'], ['Su tabla de PID vale con r = 2', 1, 'Llega hasta 3.'], ['Corrige antes las perturbaciones', 0, 'Más ganancia, menos desviación.'], ['Exige menos al actuador', 1, 'Su Kc es menor.'], ['Tiene otra tabla que usa Ku y Tu', 0, 'La de lazo cerrado.']] },
  { id: 'ac-t3-d7', tipo: 'relacionar', titulo: 'Tres ganancias', pregunta: 'Une cada ganancia con su significado.', pares: [['Kp', 'Cuánto cambia la planta por cada unidad de entrada'], ['Kc', 'Cuánto actúa el controlador por cada unidad de error'], ['Ku', 'La que deja el lazo oscilando siempre igual'], ['Ki', 'La de la rama integral en forma paralela']] },
  { id: 'ac-t3-d8', tipo: 'clasificar', titulo: 'En Simulink con la planta real, ¿total o incremento?', categorias: ['Valor total', 'Incremento'], items: [['La referencia', 0, 'Equilibrio más lo que quieres subir.'], ['La salida del PID', 1, 'Falta sumarle la apertura de equilibrio.'], ['Lo que entra en la saturación', 0, 'La apertura completa.'], ['El error', 1, 'Es una diferencia: en equilibrio vale cero.'], ['La medida del sensor', 0, 'El nivel completo.']] }
];

/* ---------- Tarjetas ---------- */
const K = [
  ['lazo', 'Función de lazo cerrado', r`\( M = \dfrac{G'}{1+G'} \), con \( G' = G_c G_p \).`],
  ['lazo', '¿Qué dice M(0)?', 'Qué parte de la referencia se alcanza. Si vale 1, no queda error.'],
  ['lazo', '¿Sobre qué se mide la sobreoscilación? ¿Cuál es su límite?', 'Sobre el cambio de la salida. En los apuntes, el 30 %.'],
  ['p', 'Error final con un control P', r`\( \dfrac{\Delta}{1+K_c K_p} \)`],
  ['p', '¿Por qué un P deja error?', 'Porque mantener la salida nueva necesita acción, y P solo actúa con error.'],
  ['i', '¿Qué hace la acción integral?', 'Suma el error mientras lo haya. Quita el error permanente.'],
  ['i', '¿Ti pequeño es mucha o poca integral?', 'Mucha: Ti divide.'],
  ['i', 'Función de transferencia de un PI', r`\( K_c\,\dfrac{T_i s+1}{T_i s} \)`],
  ['d', '¿Qué hace la acción derivativa?', 'Mira la velocidad del error y frena antes de llegar. No cambia el error final.'],
  ['d', 'Derivada real, con filtro', r`\( \dfrac{T_d s}{\alpha T_d s+1} \), con α = 0,1.`],
  ['d', 'Acción de un PID con α = 0,1 en el primer instante de un escalón', '11 · Kc por el escalón.'],
  ['pid', 'De la forma no interactiva a la paralela', 'Kp = Kc, Ki = Kc/Ti y Kd = Kc · Td.'],
  ['pid', '¿Para qué forma del PID son las tablas?', 'Para la no interactiva: Kc multiplica a las tres acciones.'],
  ['cancela', 'PI por cancelación', r`\( T_i = t_p \) y \( K_c = \dfrac{t_p}{K_p\,t_c} \)`],
  ['cancela', '¿Cómo queda el lazo tras cancelar?', r`\( \dfrac{1}{t_c s+1} \): sin error, sin pasarse y establecido en 3 tc.`],
  ['cancela', '¿Qué limita lo pequeño que puede ser tc?', 'El tope del actuador en el primer instante.'],
  ['porp', '¿Qué es r?', 'Retardo entre constante de tiempo, Tt/tp. Mide lo difícil que es la planta.'],
  ['porp', '¿Cómo sale tp de un ensayo?', 'Instante del 63 % menos el retardo.'],
  ['zna', 'PID de Ziegler-Nichols de lazo abierto', r`\( K_c = \dfrac{1{,}2\,t_p}{K_p T_t} \), \( T_i = 2T_t \) y \( T_d = 0{,}5T_t \)`],
  ['zna', 'PI de Ziegler-Nichols de lazo abierto', r`\( K_c = \dfrac{0{,}9\,t_p}{K_p T_t} \) y \( T_i = 3{,}33\,T_t \)`],
  ['zna', 'Rango de Ziegler-Nichols de lazo abierto', '0,1 ≤ r ≤ 0,9.'],
  ['amigo', 'Kc del PID de AMIGO', r`\( \dfrac{1}{K_p}\left(0{,}2+\dfrac{0{,}45}{r}\right) \)`],
  ['amigo', 'Ti y Td del PID de AMIGO', r`\( T_i = T_t\dfrac{8+4r}{1+10r} \) y \( T_d = T_t\dfrac{5}{10+3r} \)`],
  ['amigo', 'Rango bueno del PID de AMIGO', '0,25 ≤ r < 3. Por debajo es conservador.'],
  ['amigo', 'AMIGO frente a Ziegler-Nichols', 'Se pasa menos y exige menos al actuador, pero corrige más despacio las perturbaciones.'],
  ['znc', '¿Qué son Ku y Tu?', 'La ganancia con la que el lazo oscila siempre igual y el tiempo entre dos picos.'],
  ['znc', 'PID de Ziegler-Nichols de lazo cerrado', 'Kc = 0,6 Ku, Ti = 0,5 Tu y Td = 0,125 Tu.'],
  ['znc', '¿Cuándo no se puede usar el método de lazo cerrado?', 'Cuando la planta no llega a oscilar: primer o segundo orden sin retardo.'],
  ['rapido', 'Equivalente de un bloque rápido y otro lento', 'Ganancias multiplicadas, retardos sumados y la constante de tiempo del lento.'],
  ['rapido', '¿Cuándo vale el método rápido-lento?', 'Cuando la constante de tiempo del lento es al menos 6 veces la del rápido.'],
  ['elegir', 'Método según r', 'Menor que 0,1, cancelación. De 0,1 a 0,9, Ziegler-Nichols. De 0,25 a 3, AMIGO. Mayor que 3, Smith.'],
  ['integral', 'IE e ISE', 'Integral del error e integral del error al cuadrado.'],
  ['integral', '¿Por qué engaña la IE si la respuesta oscila?', 'Porque las partes que se pasan restan.'],
  ['integral', 'IE ante un escalón de referencia', r`\( \dfrac{T_i}{K_c K_p}\,\Delta \)`],
  ['caso', '¿De qué tamaño es el escalón del ensayo?', 'Un 10 % sobre el punto de equilibrio.'],
  ['simulink', 'Constantes de equilibrio al controlar la planta real', 'La altura de equilibrio en la referencia y la apertura de equilibrio después del PID.']
];

TEMA({ asignatura: 'ac', id: 'act3', numero: '3', titulo: 'Control regulatorio básico', corto: 'Control PID', lecciones: L, preguntas: P, problemas, diferenciar,
  tarjetas: K.map(([l, a, b], i) => ({ id: 'ac-t3-k' + (i + 1), leccion: 'act3-' + l, a, b: `<p>${b}</p>` })),
  resumen: ['<b>Lazo cerrado:</b> \\( M = G\'/(1+G\') \\), con \\( G\' = G_c G_p \\).', '<b>P</b> da rapidez y deja error. <b>I</b> quita el error y añade oscilación. <b>D</b> frena y amplifica el ruido.', '<b>Sin retardo:</b> cancelación, con \\( T_i = t_p \\) y \\( K_c = t_p/(K_p t_c) \\).', '<b>Con retardo:</b> saca el PORP y calcula \\( r = T_t/t_p \\). De 0,1 a 0,9, Ziegler-Nichols. De 0,25 a 3, AMIGO.', '<b>Sin PORP:</b> Ziegler-Nichols de lazo cerrado, con Ku y Tu.', '<b>Dos bloques:</b> si uno es 6 veces más lento, ganancias multiplicadas, retardos sumados y la constante del lento.', '<b>Comparar:</b> sobreoscilación, establecimiento e integral del error. La IE engaña si la respuesta se pasa.', '<b>Antes de acabar:</b> prueba en la planta no lineal y mira si el actuador llega a su tope.'],
  confusiones: ['<b>Kp y Kc.</b> Kp es de la planta y Kc, del controlador. En la forma paralela, Kp es del controlador.', '<b>tp y tc.</b> La primera viene con la planta. La segunda la eliges.', '<b>Bajar Ti.</b> Es poner más integral, no menos.', '<b>tp y t63.</b> tp = t63 − Tt.', '<b>r al revés.</b> Es retardo entre constante de tiempo.', '<b>Las dos tablas de Ziegler-Nichols.</b> Una usa el PORP y la otra, Ku y Tu.', '<b>IE pequeña.</b> Puede ser una respuesta rápida o una que oscila mucho.', '<b>Apertura e incremento.</b> El PID da un incremento; el tope de 0 a 1 es de la apertura total.'],
  definiciones: [['Error permanente', 'Lo que falta para la referencia cuando la salida ya está quieta.'], ['Sobreoscilación', 'Lo que la salida se pasa en el pico, en tanto por ciento del cambio.'], ['Tiempo de establecimiento', 'Instante en que la salida entra en la banda del ±5 % y ya no sale.'], ['Ganancia del controlador (Kc)', 'Acción por cada unidad de error.'], ['Tiempo integral (Ti)', 'Lo que tarda la acción integral en igualar a la proporcional con un error constante.'], ['Tiempo derivativo (Td)', 'Peso de la acción derivativa.'], ['Filtro derivativo (α)', 'Primer orden de constante α · Td que limpia el ruido antes de derivar.'], ['Cancelación', 'Elegir el cero del controlador igual al polo de la planta.'], ['Ganancia última (Ku)', 'Ganancia de un control P con la que el lazo oscila sin crecer ni apagarse.'], ['Periodo último (Tu)', 'Tiempo entre dos picos con la ganancia última.'], ['AMIGO', 'Reglas de 2002 a 2004 para calcular un PI o un PID a partir del PORP.'], ['IE e ISE', 'Integral del error e integral del error al cuadrado.']] });
})();
