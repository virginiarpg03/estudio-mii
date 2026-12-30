/* Automatización y Control, Tema 2: modelado de sistemas. Texto, ejemplos y datos propios.
   Orden y notación de las diapositivas de «Introducción» y «Procesos». Las figuras están en comun.js. */
(() => {
const r = String.raw, L = [], P = [];
const I = d => `Introducción, p. ${d}`, R = d => `Procesos, p. ${d}`;
/* Opciones: [texto, por qué falla]; la correcta lleva 0 */
const una = (id, nivel, texto, ops, explica, fuente, mas) => ({ id: 'ac-t2-' + id, tipo: 'una', nivel, texto, opciones: ops.map(o => o[0]), correcta: ops.findIndex(o => !o[1]), porque: ops.map(o => o[1] || ''), explica: `<p>${explica}</p>`, ...(fuente && { fuente }), ...mas });
const num = (id, nivel, texto, valor, unidad, calc, explica, fuente, mas) => ({ id: 'ac-t2-' + id, tipo: 'num', nivel, texto, valor, unidad, calc, explica: `<p>${explica}</p>`, ...(fuente && { fuente }), ...mas });
const test = (leccion, ...q) => P.push(...q.map(x => ({ ...x, leccion: 'act2-' + leccion })));
const { h0, lin, sube } = CTRL;

/* ---------- 1. Para qué sirve ---------- */
L.push({ id: 'act2-inicio', titulo: 'Qué es controlar', minutos: 9, bloque: 'Empezar', fuente: 'Ejemplo propio, con las ideas de ' + I('5, 6 y 9'),
  objetivo: 'Reconocer las piezas de un lazo de control y saber para qué necesitas un modelo.',
  pasos: [
    { id: 'act2-inicio-problema', titulo: 'Un depósito que no debe bajar', html: r`
      <p>Un depósito alimenta de agua a una máquina. Quieres mantener <b>60 cm</b> de agua, pero ahora hay <b>50 cm</b>.</p>
      ${CTRL.inicio}
      <p>Solo puedes tocar la válvula. La máquina gasta el agua que necesita, y eso no lo decides tú.</p>
      <h3>Controlar</h3>
      <p>Es medir lo que pasa, compararlo con lo que quieres y corregir. Y repetirlo sin parar.</p>`,
      comprueba: una('c1', 1, 'En el depósito, ¿qué puedes cambiar tú para corregir el nivel?', [['La apertura de la válvula.', 0], ['El agua que gasta la máquina.', 'La máquina gasta lo que necesita. Es algo que te viene dado.'], ['El nivel, directamente.', 'El nivel es el resultado. Cambia porque cambia el agua que entra.']], 'Actúas sobre la entrada y el nivel responde.') },
    { id: 'act2-inicio-balance', titulo: 'Cuánto entra y cuánto sale', montar: CTRL.balance, html: r`
      <p>El nivel solo depende de una resta: lo que entra menos lo que sale.</p>
      <p>\[ \text{lo que se acumula} = \text{lo que entra} - \text{lo que sale} \]</p>
      <h3>Con números</h3>
      <p>Entran 2,5 litros por segundo y salen 2. Cada segundo sobra medio litro. En este depósito un litro sube el nivel 1 cm, así que en 20 s sube 10 cm.</p>
      <p>Esta resta es la semilla de todo el tema. Más adelante se llama <b>balance de masa</b>.</p>`,
      confusion: 'Que entre lo mismo que sale no significa que el nivel sea el que quieres. Significa que no se mueve.',
      comprueba: num('c2', 1, 'Entran 1,8 L/s y salen 2,2 L/s. Hay 50 cm de agua y cada litro es 1 cm. ¿Qué nivel habrá a los 15 s, en cm?', 44, 'cm', () => 50 + (1.8 - 2.2) * 15, 'Cada segundo faltan 0,4 L. En 15 s bajan 6 cm: 50 − 6 = 44 cm.') },
    { id: 'act2-inicio-lazo', titulo: 'Las piezas del lazo', fuente: I('5, 6 y 43'), montar: CTRL.lazo, html: r`
      <p>Un <b>lazo de control</b> hace solo lo que harías tú mirando el nivel y moviendo la válvula. Toca cada pieza del dibujo y mira qué hace en el depósito.</p>
      <h3>Lazo abierto y lazo cerrado</h3>
      <p>Si el sensor no devuelve la medida, el lazo está <b>abierto</b>: das una orden y no compruebas el resultado. Con la medida de vuelta, está <b>cerrado</b> y puede corregirse.</p>
      <h3>El orden importa</h3>
      <p>El camino de ida es controlador, actuador y proceso. El sensor va siempre en el camino de vuelta.</p>`,
      confusion: 'La referencia es lo que quieres. La salida es lo que tienes. El error es la resta de las dos, no un fallo de nadie.',
      comprueba: una('c3', 1, 'La máquina pide de repente el doble de agua. ¿Qué papel tiene ese cambio en el lazo?', [['Es una perturbación.', 0], ['Es la referencia.', 'La referencia es el nivel que deseas, y no ha cambiado.'], ['Es la señal de control.', 'La señal de control sale del controlador hacia la válvula.']], 'Mueve la salida y no la decides tú.') },
    { id: 'act2-inicio-manual', titulo: 'Prueba a controlar', montar: CTRL.manual, html: r`
      <p>Aquí mandas tú. Mueve la válvula hasta que el nivel se quede quieto en la línea amarilla. Después abre el segundo grifo y vuelve a conseguirlo.</p>
      <p>Verás dos cosas: el nivel <b>tarda</b> en responder, y si corriges con prisa te pasas.</p>
      <h3>Y ahora, el automático</h3>
      <p>Cambia el mando y repite. Encuentra solo la apertura nueva porque tiene en cuenta el error que se va acumulando. Cómo se calcula se ve en el Tema 3.</p>`,
      comprueba: una('c4', 2, 'Has dejado el nivel quieto en la referencia y alguien abre un segundo grifo. Si no tocas la válvula, ¿qué pasa?', [['Baja hasta un nuevo nivel de equilibrio.', 0], ['Se queda igual, porque la válvula no ha cambiado.', 'Ahora sale más agua que antes con la misma entrada.'], ['Baja sin parar hasta vaciarse, siempre.', 'Al bajar el nivel sale menos agua por los dos orificios. Puede volver a igualarse con lo que entra.']], 'Con menos nivel sale menos agua. La bajada se frena cuando la salida vuelve a igualar a la entrada.') },
    { id: 'act2-inicio-modelo', titulo: 'Para qué quieres un modelo', fuente: I('2, 9 y 14'), html: r`
      <p>Antes de elegir un controlador hay que saber cómo responde la planta: cuánto cambia y cuánto tarda. Eso es un <b>modelo</b>.</p>
      <h3>Dos formas de conseguirlo</h3>
      <div class="esquema"><div class="tono-p"><b>Con las leyes de la física</b><strong>Modelado</strong><p>Escribes los balances del equipo y sacas su función de transferencia.</p></div><div class="tono-n"><b>Con un ensayo</b><strong>Identificación</strong><p>Das un escalón a la planta, dibujas la respuesta y mides tres números.</p></div></div>
      <h3>El recorrido del tema</h3>
      <ol><li><b>Matemáticas:</b> función de transferencia, primer orden, retardo y punto de equilibrio.</li><li><b>Estructura:</b> partir una planta en bloques y leer su plano.</li><li><b>Válvula y tubería:</b> cómo llega el caudal al proceso.</li><li><b>Proceso:</b> balances, linealización y depósitos en cascada.</li><li><b>Identificación:</b> del ensayo al modelo.</li><li><b>Simulink:</b> lo mismo, dibujado y simulado.</li></ol>`,
      comprueba: una('c5', 1, 'Tienes la planta delante, puedes hacerle un ensayo y no conoces sus ecuaciones. ¿Qué haces?', [['Identificación.', 0], ['Modelado por balances.', 'Para eso necesitas las leyes y los datos del equipo.'], ['Nada: sin ecuaciones no hay modelo.', 'Un ensayo con un escalón ya da un modelo aproximado.']], 'Se da un escalón, se mide la respuesta y se saca un modelo de esa curva.') }
  ],
  cierre: ['Controlar es medir, comparar y corregir.', 'El nivel cambia según lo que entra menos lo que sale.', 'Ida: controlador, actuador y proceso. Vuelta: sensor.', 'El modelo se saca de la física o de un ensayo.'] });
test('inicio',
  una('q1', 1, '¿Qué pieza cierra el lazo?', [['El sensor.', 0], ['El actuador.', 'Está en el camino de ida.'], ['La referencia.', 'Es un dato que entra al lazo.']], 'Devuelve la medida al comparador.', I('5, 6 y 43')),
  una('q2', 2, 'La referencia es 80 ºC y el sensor marca 86 ºC. ¿Cuánto vale el error?', [['−6 ºC.', 0], ['6 ºC.', 'El error es referencia menos medida, en ese orden.'], ['166 ºC.', 'Se restan, no se suman.']], 'Error = 80 − 86 = −6 ºC. El signo negativo dice que te has pasado.', I(6)),
  una('q3', 2, 'Un riego se enciende cada día media hora, llueva o no. ¿Qué tipo de control es?', [['Lazo abierto.', 0], ['Lazo cerrado.', 'Para cerrarlo haría falta medir la humedad del suelo y usarla.'], ['Control en cascada.', 'La cascada necesita dos lazos cerrados, uno dentro de otro.']], 'No mide el resultado: solo cumple un horario.', I(5)),
  una('q4', 2, 'Una resistencia calienta un horno según lo que ordena un computador. ¿Qué es la resistencia?', [['El actuador.', 0], ['El controlador.', 'El controlador es el algoritmo del computador.'], ['El proceso.', 'El proceso es el horno, que es lo que se calienta.']], 'Es la pieza que cambia la entrada del proceso, igual que la válvula en el depósito.', I(43)));

/* ---------- 2. Función de transferencia ---------- */
L.push({ id: 'act2-laplace', titulo: 'La función de transferencia', minutos: 9, bloque: 'Matemáticas', fuente: I('10, 11 y 24'),
  objetivo: 'Pasar de una ecuación diferencial a su función de transferencia y saber dónde acaba la salida.',
  pasos: [
    { id: 'act2-laplace-idea', titulo: 'Derivar es multiplicar por s', fuente: I(10), html: r`
      <p>Una planta se describe con una <b>ecuación diferencial</b>: relaciona una cantidad con su velocidad de cambio. Resolverla a mano cada vez es pesado.</p>
      <p>La transformada de <b>Laplace</b> cambia el problema: donde había una derivada, aparece una multiplicación por \( s \):</p>
      <p>\[ \dot y(t) \;\to\; s\,Y(s) \qquad \ddot y(t) \;\to\; s^2\,Y(s) \]</p>
      <p>Así una ecuación diferencial se convierte en una de sumas y productos, que se despeja como cualquier otra.</p>
      <h3>Cuándo vale</h3>
      <p>Esta forma corta necesita que todo empiece en cero. Por eso trabajaremos con <b>cambios</b> respecto a una situación en reposo: al principio, el cambio es cero.</p>`,
      confusion: 'La minúscula y(t) es la salida en el tiempo. La mayúscula Y(s) es su transformada. No se mezclan en la misma ecuación.',
      comprueba: una('c6', 1, r`Con condiciones iniciales nulas, ¿en qué se convierte \( 5\,\dot y + y \)?`, [[r`\( (5s+1)\,Y(s) \)`, 0], [r`\( 5\,Y(s)+1 \)`, 'Falta la s de la derivada, y el segundo término también lleva Y(s).'], [r`\( (5+s)\,Y(s) \)`, 'La s multiplica al 5: viene de su derivada.']], 'La derivada pone una s y después se saca Y(s) factor común.') },
    { id: 'act2-laplace-receta', titulo: 'Sacar G(s) en tres pasos', fuente: I('10 y 11'), html: r`
      <p>La <b>función de transferencia</b> \( G(s) \) es la salida dividida entre la entrada, las dos en Laplace. Esta es la receta, con una ecuación de ejemplo:</p>
      <p>\[ 4\,\dot y + 2\,y = 6\,u \]</p>
      <ol><li><b>Laplace.</b> \( 4s\,Y + 2\,Y = 6\,U \)</li><li><b>Factor común.</b> \( (4s+2)\,Y = 6\,U \)</li><li><b>Divide.</b> \( G(s) = \frac{Y}{U} = \frac{6}{4s+2} \)</li></ol>
      <h3>La masa con muelle</h3>
      <p>Una fuerza \( f \) empuja una masa \( m \) sujeta con un muelle \( k \) y un amortiguador \( c \). El balance de fuerzas y su función de transferencia son:</p>
      <p>\[ m\,\ddot y + c\,\dot y + k\,y = f \qquad G(s) = \frac{1}{m s^2 + c s + k} \]</p>
      <p>G(s) no lleva dentro la fuerza. Es la planta sola: sirve para cualquier entrada.</p>`,
      comprueba: una('c7', 2, r`¿Cuál es la función de transferencia de \( 3\,\dot y + 6\,y = 12\,u \)?`, [[r`\( \dfrac{12}{3s+6} \)`, 0], [r`\( \dfrac{3s+6}{12} \)`, 'Está al revés: la salida va arriba y la entrada abajo.'], [r`\( \dfrac{12}{6s+3} \)`, 'La s acompaña al número de la derivada, que es el 3.']], r`\( (3s+6)Y = 12U \), y se divide.`) },
    { id: 'act2-laplace-final', titulo: 'Dónde acaba la salida', fuente: I('10, 11 y 24'), montar: CTRL.muelle, html: r`
      <p>La entrada más usada es el <b>escalón</b>: cambia de golpe una cantidad \( u \) y se queda ahí. Su transformada es \( u/s \).</p>
      <p>Si la planta es estable, la salida se para. Y su valor final sale sin resolver nada: pon \( s = 0 \) en G(s) y multiplica por el escalón.</p>
      <p>\[ y(\infty) = u\cdot G(0) \]</p>
      <h3>En la masa con muelle</h3>
      <p>\( G(0) = 1/k \), así que la masa acaba en \( f/k \). El amortiguador no sale en el resultado: cambia el camino, no el final.</p>`,
      confusion: 'G(0) se multiplica por el tamaño del escalón. Solo coincide con el valor final cuando el escalón vale 1.',
      comprueba: num('c8', 1, r`\( G(s) = \dfrac{12}{3s+6} \) recibe un escalón de 5. ¿Cuánto cambia la salida al final?`, 10, '', () => 5 * 12 / 6, 'G(0) = 12/6 = 2. El cambio final es 5 · 2 = 10.') }
  ],
  cierre: ['Derivar en el tiempo es multiplicar por s, si todo empieza en cero.', 'G(s) es salida entre entrada.', 'Un escalón de tamaño u es u/s.', 'Valor final: u · G(0), si la planta es estable.'] });
test('laplace',
  una('q5', 2, r`Una planta cumple \( 10\,\dot T + 2\,T = 8\,q \). ¿Cuál es \( T(s)/Q(s) \)?`, [[r`\( \dfrac{8}{10s+2} \)`, 0], [r`\( \dfrac{2}{10s+8} \)`, 'El 8 multiplica a la entrada: va arriba.'], [r`\( \dfrac{8}{12s} \)`, 'El 10 lleva s y el 2 no: no se pueden sumar.']], 'Laplace, factor común T(s) y dividir entre Q(s).', I('10 y 11')),
  num('q6', 2, 'Un muelle de 250 N/m sujeta una masa de 2 kg con un amortiguador. Se empuja con 20 N constantes. ¿Cuánto se desplaza al final, en cm?', 8, 'cm', () => 20 / 250 * 100, 'Al final no hay velocidad ni aceleración: 20/250 = 0,08 m = 8 cm.', I('10 y 11')),
  una('q7', 2, '¿Por qué G(s) no cambia si duplicas el escalón de entrada?', [['Porque es salida entre entrada: las dos se duplican.', 0], ['Porque la salida tampoco cambia.', 'La salida sí se duplica.'], ['Porque G(s) solo vale para un escalón de 1.', 'Vale para cualquier entrada.']], 'En un sistema lineal, doble entrada da doble salida y el cociente es el mismo.', I('10 y 11')),
  una('q8', 1, 'En la masa con muelle, ¿qué cambia si pones un amortiguador más fuerte?', [['El camino, pero no el valor final.', 0], ['El valor final, pero no el camino.', 'El valor final es f/k y c no aparece.'], ['Los dos.', 'Con s = 0 el término c·s desaparece.']], 'c multiplica a la velocidad, y al final la velocidad es cero.', I('10 y 11')));

/* ---------- 3. Primer orden ---------- */
L.push({ id: 'act2-primero', titulo: 'Sistemas de primer orden', minutos: 9, bloque: 'Matemáticas', fuente: I('14 a 16'),
  objetivo: 'Escribir un sistema de primer orden en su forma estándar y leer en él cuánto cambia y cuánto tarda.',
  pasos: [
    { id: 'act2-primero-forma', titulo: 'La forma estándar', fuente: I('14 y 15'), montar: CTRL.forma, html: r`
      <p>Muchas plantas tienen una sola derivada. Su función de transferencia puede salir escrita de muchas maneras, pero siempre se puede dejar así:</p>
      <p>\[ G(s) = \frac{k_p}{t_p\,s+1} \]</p>
      <div class="esquema"><div class="tono-p"><b>Ganancia</b><strong>k<sub>p</sub></strong><p>Cuánto cambia la salida por cada unidad de entrada.</p></div><div class="tono-p"><b>Constante de tiempo</b><strong>t<sub>p</sub></strong><p>Cuánto tarda. Va en segundos.</p></div></div>
      <h3>Cómo se llega</h3>
      <p>Divide arriba y abajo entre el número que va <b>sin s</b>. Tiene que quedar un 1 suelto:</p>
      <p>\[ \frac{12}{3s+6} = \frac{12/6}{(3/6)\,s+1} = \frac{2}{0{,}5\,s+1} \]</p>`,
      confusion: 'En 12/(3s + 6) la ganancia no es 12 ni la constante de tiempo es 3. Hasta que no hay un 1 en el denominador, esos números no significan nada por sí solos.',
      comprueba: num('c9', 1, r`¿Qué constante de tiempo tiene \( \dfrac{9}{6s+3} \), en segundos?`, 2, 's', () => 6 / 3, 'Se divide todo entre 3: queda 3/(2s + 1). La constante de tiempo es 2 s y la ganancia, 3.') },
    { id: 'act2-primero-63', titulo: 'El 63 %', fuente: I(16), montar: CTRL.primer, html: r`
      <p>Ante un escalón \( u \), un sistema de primer orden sube rápido al principio y cada vez más despacio:</p>
      <p>\[ y(t) = k_p\,u\left(1-e^{-t/t_p}\right) \]</p>
      <p>Cuando pasa <b>una</b> constante de tiempo ha hecho el <b>63 %</b> del camino. Da igual la ganancia y el tamaño del escalón.</p>
      <h3>Tres marcas útiles</h3>
      <table><tr><th>Tiempo</th><th>Camino hecho</th></tr><tr><td>1 constante de tiempo</td><td>63 %</td></tr><tr><td>2 constantes</td><td>86 %</td></tr><tr><td>3 constantes</td><td>95 %</td></tr></table>
      <p>En clase se da por terminada la respuesta a las tres constantes: es el <b>tiempo de establecimiento</b>, \( t_s \approx 3\,t_p \).</p>`,
      confusion: 'Una constante de tiempo no es el tiempo que tarda en llegar. Al cabo de una constante todavía falta el 37 %.',
      comprueba: num('c10', 1, r`\( G(s) = \dfrac{4}{20s+1} \) recibe un escalón de 2. ¿Cuánto ha cambiado la salida a los 20 s?`, 5.04, '', () => .63 * 8, 'El cambio final es 4 · 2 = 8. A los 20 s ha pasado una constante de tiempo: 0,63 · 8 = 5,04.', '', { tol: .02 }) },
    { id: 'act2-primero-leer', titulo: 'De la curva a los números', fuente: I(16), html: r`
      <p>El camino contrario también sirve: ves la curva y sacas el modelo. Un horno estaba en reposo y su potencia sube 3 kW. La temperatura aumenta así:</p>
      ${CTRL.graf('Aumento de temperatura del horno', { x: [0, 150, 't (s)'], y: [0, 70, 'aumento (ºC)'], h: [[60, 'final: 60 ºC', 'x'], [37.8, '', 'p', 30]], v: [[30, '30 s', 'p', 37.8]], s: [['n', Array.from({ length: 151 }, (_, t) => [t, 60 * sube(t, 30)])]], p: [[30, 37.8, '', 'p']] })}
      <ol><li><b>Ganancia.</b> Cambio de salida entre cambio de entrada: 60/3 = <b>20 ºC/kW</b>.</li><li><b>63 % del camino.</b> 0,63 · 60 = 37,8 ºC.</li><li><b>Tiempo de ese punto.</b> En la curva, <b>30 s</b>.</li></ol>
      <p>\[ G(s) = \frac{20}{30\,s+1} \]</p>
      <p>Las unidades ayudan a no equivocarse: la ganancia lleva las de la salida entre las de la entrada.</p>`,
      comprueba: num('c11', 2, 'Una válvula se abre 0,2 más y el caudal acaba subiendo 1,5 m³/s. ¿Cuál es la ganancia, en m³/s por unidad de apertura?', 7.5, '', () => 1.5 / .2, 'Salida entre entrada: 1,5/0,2 = 7,5.') }
  ],
  cierre: ['Forma estándar: con un 1 suelto en el denominador.', 'La ganancia dice cuánto cambia. La constante de tiempo, cuánto tarda.', '63 %, 86 % y 95 % a una, dos y tres constantes.', 'Ganancia = cambio de salida entre cambio de entrada.'] });
test('primero',
  una('q9', 2, r`¿Cuál responde más rápido?`, [[r`\( \dfrac{2}{4s+2} \)`, 0], [r`\( \dfrac{10}{5s+1} \)`, 'Su constante de tiempo es 5 s.'], [r`\( \dfrac{1}{9s+3} \)`, 'Dividiendo entre 3, su constante es 3 s.']], 'Dividiendo entre 2 queda 1/(2s + 1): una constante de 2 s, la menor.', I('14 y 15')),
  num('q10', 2, r`\( G(s) = \dfrac{5}{12s+1} \). ¿Cuántos segundos tarda en hacer el 95 % del camino?`, 36, 's', () => 36, 'Tres constantes de tiempo: 3 · 12 = 36 s.', I(16)),
  una('q11', 2, 'Duplicas el escalón de entrada. ¿Qué pasa con el tiempo en llegar al 63 % del nuevo valor final?', [['Es el mismo.', 0], ['Se duplica.', 'La salida va el doble de lejos, pero también el doble de rápido.'], ['Se reduce a la mitad.', 'El tiempo no depende del tamaño del escalón.']], 'La constante de tiempo es de la planta, no de la entrada.', I(16)),
  num('q12', 3, 'La entrada baja 4 unidades y la salida pasa de 90 a 78. ¿Cuánto vale la ganancia?', 3, '', () => (78 - 90) / -4, 'La salida cambia −12 y la entrada −4. −12/−4 = 3: positiva, porque las dos van en el mismo sentido.', I(16)));

/* ---------- 4. PORP ---------- */
L.push({ id: 'act2-porp', titulo: 'Primer orden con retardo: PORP', minutos: 9, bloque: 'Matemáticas', fuente: I('15, 17 y 30'),
  objetivo: 'Describir una planta con tres números: ganancia, constante de tiempo y retardo.',
  pasos: [
    { id: 'act2-porp-retardo', titulo: 'Cuando no pasa nada al principio', fuente: I('15 y 30'), html: r`
      <p>Abres el grifo del agua caliente y durante unos segundos sale fría. El agua ya viene, pero tiene que recorrer la tubería. Ese tiempo sin respuesta es el <b>retardo</b> o tiempo muerto, \( T \).</p>
      <p>En Laplace, retrasar una señal \( T \) segundos es multiplicarla por una exponencial:</p>
      <p>\[ y(t-T) \;\to\; e^{-Ts}\,Y(s) \]</p>
      <h3>El signo</h3>
      <p>Siempre es negativo. Con \( e^{+Ts} \) la salida se movería antes de tocar la entrada, y eso es imposible. Si te sale en una cuenta, hay un error.</p>`,
      confusion: 'Retardo y constante de tiempo no son lo mismo. Durante el retardo no pasa nada. Durante la constante de tiempo la salida ya se está moviendo.',
      comprueba: una('c12', 1, r`¿Qué hace el término \( e^{-8s} \) en una función de transferencia?`, [['Retrasa la salida 8 segundos.', 0], ['Hace que la salida tarde 8 s en llegar al 63 %.', 'Eso lo hace una constante de tiempo de 8 s.'], ['Divide la salida entre 8.', 'No cambia el tamaño, solo cuándo llega.']], 'Es un retardo puro: misma forma, 8 s más tarde.') },
    { id: 'act2-porp-modelo', titulo: 'Tres números para una planta', fuente: I('15 y 17'), montar: CTRL.porpSim, html: r`
      <p>Un <b>PORP</b> es un primer orden con retardo puro:</p>
      <p>\[ G(s) = \frac{k_p}{t_p\,s+1}\,e^{-Ts} \]</p>
      <p>Con tres números describe bastante bien muchísimas plantas reales: hornos, calderas, tanques con tuberías.</p>
      <h3>El 63 % se corre</h3>
      <p>La respuesta empieza a contar después del retardo. Por eso el 63 % se alcanza en</p>
      <p>\[ t_{63} = T + t_p \]</p>`,
      confusion: 'El tiempo que lees en el eje cuando la curva llega al 63 % no es la constante de tiempo: lleva dentro el retardo. Hay que restarlo.',
      comprueba: num('c13', 1, 'Una planta no se mueve en 7 s y alcanza el 63 % de su cambio a los 32 s. ¿Cuál es su constante de tiempo, en s?', 25, 's', () => 32 - 7, 'El t63 incluye el retardo. 32 − 7 = 25 s.') },
    { id: 'act2-porp-leer', titulo: 'Leer un PORP de una gráfica', fuente: I(17), html: r`
      <p>La entrada de una caldera sube 5 ºC en \( t = 0 \). La salida estaba en 40 ºC:</p>
      ${CTRL.graf('Temperatura de salida', { x: [0, 120, 't (s)'], y: [36, 64, 'temperatura (ºC)'], z: [[0, 12, 'g']], h: [[60, 'final: 60 ºC', 'x'], [52.6, '', 'p', 30]], v: [[30, '30 s', 'p', 52.6]], s: [['n', Array.from({ length: 241 }, (_, i) => [i / 2, CTRL.porp(i / 2, 4, 18, 12, 5, 40)])]], p: [[12, 40, '12 s', 'g'], [30, 52.6, '', 'p']] })}
      <ol><li><b>Ganancia.</b> (60 − 40)/5 = <b>4</b>.</li><li><b>Retardo.</b> La curva despega a los <b>12 s</b>.</li><li><b>63 % del cambio.</b> 40 + 0,63 · 20 = 52,6 ºC. Se alcanza a los 30 s.</li><li><b>Constante de tiempo.</b> 30 − 12 = <b>18 s</b>.</li></ol>
      <p>\[ G(s) = \frac{4}{18\,s+1}\,e^{-12s} \]</p>`,
      confusion: 'El 63 % es del cambio, no del valor final. Aquí es 40 + 0,63 · 20 = 52,6 ºC. Si calculas 0,63 · 60 = 37,8 ºC, sale una temperatura más baja que la de partida.',
      comprueba: num('c14', 2, 'Una salida pasa de 25 a 65 ºC tras un escalón. ¿A qué temperatura buscas el 63 %, en ºC?', 50.2, 'ºC', () => 25 + .63 * 40, '25 + 0,63 · (65 − 25) = 50,2 ºC.') }
  ],
  cierre: ['Un retardo de T segundos es e elevado a −Ts, siempre con signo menos.', 'PORP: ganancia, constante de tiempo y retardo.', 't63 = T + tp.', 'El 63 % se cuenta desde el valor inicial.'] });
test('porp',
  una('q13', 2, r`Dos plantas: \( \dfrac{2}{10s+1}e^{-5s} \) y \( \dfrac{2}{5s+1}e^{-10s} \). ¿Qué tienen en común?`, [['El valor final y el instante del 63 %.', 0], ['Que empiezan a moverse a la vez.', 'Una espera 5 s y la otra 10 s.'], ['Toda la respuesta es igual.', 'Tienen distinta forma: la segunda espera más y luego sube más deprisa.']], 'Las dos tienen ganancia 2 y t63 = 15 s. Un solo punto no basta para distinguirlas.', I(17)),
  num('q14', 2, r`\( G(s) = \dfrac{0{,}8}{15s+1}e^{-6s} \), con la salida en 30. La entrada sube 10. ¿Cuánto vale la salida a los 21 s?`, 35.04, '', () => 30 + .63 * 8, 'El cambio final es 8. A los 21 s = 6 + 15 ha hecho el 63 %: 30 + 0,63 · 8 = 35,04.', I(17)),
  num('q15', 2, r`\( G(s) = \dfrac{3}{20s+1}e^{-10s} \). ¿A los cuántos segundos ha hecho el 95 % del cambio?`, 70, 's', () => 10 + 60, 'El retardo más tres constantes: 10 + 3 · 20 = 70 s.', I('16 y 17')),
  una('q16', 1, 'Al despejar un controlador te queda un término que adelanta la señal 4 s. ¿Qué haces?', [['Descartarlo: no se puede construir.', 0], ['Dejarlo: un adelanto mejora el control.', 'Haría falta conocer el futuro.'], ['Cambiarle el signo y seguir.', 'Cambiar el signo cambia el problema: sería un retardo que no estaba.']], 'Ningún sistema real responde antes de recibir la entrada.', I(30)));

/* ---------- 5. Punto de equilibrio ---------- */
L.push({ id: 'act2-pe', titulo: 'Punto de equilibrio y linealizar', minutos: 10, bloque: 'Matemáticas', fuente: I('18 a 23'),
  objetivo: 'Trabajar con incrementos alrededor de un punto de equilibrio y saber hasta dónde vale la aproximación.',
  pasos: [
    { id: 'act2-pe-incrementos', titulo: 'Todo son cambios', fuente: I('18 y 20 a 22'), montar: CTRL.equiSim, html: r`
      <p>Una caldera trabaja tranquila a 50 ºC. Ese estado en el que nada cambia es su <b>punto de equilibrio</b>, o PE.</p>
      <p>La función de transferencia no sabe nada de esos 50 ºC. Solo dice cuánto <b>cambia</b> la salida cuando cambia la entrada:</p>
      <p>\[ \Delta y = y - y_0 \qquad \Delta u = u - u_0 \]</p>
      <h3>Para volver a la realidad</h3>
      <p>Al resultado de G(s) se le suma el equilibrio. Si el modelo da +6 ºC, el termómetro marca 56:</p>
      <p>\[ y(t) = y_0 + \Delta y(t) \]</p>`,
      confusion: 'Si no hay escalón, G(s) da cero. Eso no quiere decir que la caldera esté a 0 ºC: quiere decir que no se mueve de su PE.',
      comprueba: num('c15', 1, 'Un tanque está en equilibrio a 35 ºC. La ganancia es 4 ºC por kW y quitas 2 kW. ¿A qué temperatura acaba, en ºC?', 27, 'ºC', () => 35 - 8, 'El cambio es 4 · (−2) = −8 ºC. Acaba en 35 − 8 = 27 ºC.') },
    { id: 'act2-pe-lineal', titulo: 'Por qué hay que linealizar', fuente: I(19), html: r`
      <p>Una función de transferencia solo existe si la ecuación es <b>lineal</b>: doble entrada, doble salida. Muchas plantas no lo son. En un depósito, para duplicar el nivel no hace falta el doble de caudal.</p>
      <p>La solución es mirar la curva muy de cerca. Alrededor de un punto, cualquier curva suave se parece a su <b>recta tangente</b>:</p>
      <p>\[ f(x) \approx f(x_0) + \left.\frac{df}{dx}\right|_{x_0}(x-x_0) \]</p>
      <h3>Un ejemplo</h3>
      <p>Aproxima \( \sqrt{x} \) cerca de \( x_0 = 4 \). La raíz vale 2 y su derivada, \( 1/(2\sqrt4) = 0{,}25 \):</p>
      <p>\[ \sqrt{x} \approx 2 + 0{,}25\,(x-4) \]</p>
      <p>En 4,2 la recta da 2,05 y la raíz, 2,0494. En 9, la recta da 3,25 y la raíz, 3. Cuanto más lejos, peor.</p>`,
      comprueba: num('c16', 2, r`Linealiza \( x^2 \) en \( x_0 = 3 \). ¿Qué valor da la recta en \( x = 3{,}1 \)?`, 9.6, '', () => 9 + 6 * .1, 'Vale 9 y su derivada es 2 · 3 = 6. 9 + 6 · 0,1 = 9,6. El valor exacto es 9,61.') },
    { id: 'act2-pe-rango', titulo: 'Hasta dónde fiarse', fuente: I(23), montar: CTRL.taylor, html: r`
      <p>La regla de clase es sencilla: el modelo lineal vale para cambios de <b>±10 %</b> alrededor del equilibrio. Mueve el caudal del depósito y mira cómo se separa la recta de la curva.</p>
      <h3>¿Y si te sales?</h3>
      <p>No se estira el modelo. Se busca un equilibrio nuevo más cercano y se linealiza otra vez. Saldrán otra ganancia y otra constante de tiempo.</p>
      <p>El 10 % no es una frontera exacta: es un margen en el que el error suele ser pequeño. En este depósito, con un 10 % más de caudal el error es del 0,8 %.</p>`,
      confusion: 'El 10 % se mide respecto al valor de equilibrio. Si el PE es 1,2 m³/s, el margen va de 1,08 a 1,32 m³/s.',
      comprueba: una('c17', 1, 'Has linealizado una planta con un caudal de 2 m³/s. ¿Para cuál de estos caudales te fías del modelo?', [['2,15 m³/s', 0], ['2,4 m³/s', 'Es un 20 % más.'], ['1,5 m³/s', 'Es un 25 % menos.']], 'El margen del 10 % va de 1,8 a 2,2 m³/s.') }
  ],
  cierre: ['G(s) trabaja con cambios. Al final se suma el equilibrio.', 'Linealizar es cambiar la curva por su tangente en el PE.', 'La regla de clase: ±10 % alrededor del PE.', 'Si te sales, se linealiza en otro punto.'] });
test('pe',
  una('q17', 2, 'Un compañero dice que con la entrada sin tocar su modelo da 0 y que por tanto está mal. ¿Qué le falta?', [['Sumar el valor de equilibrio a la salida.', 0], ['Meter un escalón más grande.', 'Sin cambio de entrada, el incremento tiene que ser 0.'], ['Cambiar la ganancia.', 'La ganancia multiplica a cero: no influye.']], 'El modelo da incrementos. La salida real es el equilibrio más el incremento.', I('20 a 22')),
  num('q18', 2, r`Linealiza \( \sqrt{x} \) en \( x_0 = 9 \). ¿Cuánto vale la pendiente?`, .1667, '', () => 1 / 6, 'La derivada es 1/(2√x) = 1/6 = 0,167.', I(19), { tol: .02 }),
  num('q19', 2, 'Un reactor trabaja a 180 ºC con 40 kW. Un modelo lineal hecho ahí, ¿hasta qué potencia vale como máximo con la regla del 10 %, en kW?', 44, 'kW', () => 44, '40 más el 10 % de 40: 44 kW.', I(23)),
  una('q20', 3, 'Una planta estaba en 200 y su entrada, en 50. La entrada pasa a 53 y la salida acaba en 212. ¿Cuál es la ganancia?', [['4', 0], [r`4,24`, 'Has dividido 212 entre 50: se dividen los cambios, no los valores.'], [r`0,25`, 'Está invertida: salida entre entrada.']], '(212 − 200)/(53 − 50) = 12/3 = 4.', I('17 y 18')));

/* ---------- 6. Operar ---------- */
L.push({ id: 'act2-operar', titulo: 'Juntar y simplificar bloques', minutos: 10, bloque: 'Matemáticas', fuente: I('25 a 31'),
  objetivo: 'Multiplicar bloques en serie, quitar los que son demasiado rápidos y reconocer lo que no se puede cancelar.',
  pasos: [
    { id: 'act2-operar-serie', titulo: 'En serie se multiplican', fuente: I('25 y 33'), html: r`
      <p>Una válvula mueve una tubería y la tubería llena un depósito. La salida de cada bloque es la entrada del siguiente. La función total es el <b>producto</b>:</p>
      <p>\[ G(s) = G_1(s)\cdot G_2(s)\cdot G_3(s) \]</p>
      <h3>Qué pasa con cada cosa</h3>
      <ul><li>Las <b>ganancias</b> se multiplican.</li><li>Los <b>retardos</b> se suman: \( e^{-2s}\,e^{-3s} = e^{-5s} \).</li><li>Las <b>constantes de tiempo</b> no se suman ni se multiplican. Cada una sigue en su paréntesis.</li></ul>
      <p>\[ \frac{2}{3s+1}e^{-2s}\cdot\frac{5}{8s+1}e^{-3s} = \frac{10}{(3s+1)(8s+1)}e^{-5s} \]</p>`,
      comprueba: num('c18', 1, r`¿Cuál es la ganancia de \( \dfrac{3}{s+1}\cdot\dfrac{0{,}5}{4s+1}\cdot\dfrac{4}{9s+1} \)?`, 6, '', () => 3 * .5 * 4, '3 · 0,5 · 4 = 6. Sale también poniendo s = 0.') },
    { id: 'act2-operar-rapido', titulo: 'Lo rápido no se nota', fuente: I('25 a 28'), montar: CTRL.reducir, html: r`
      <p>Una válvula tarda medio segundo en abrirse y el depósito, un minuto en llenarse. Mirando el nivel, la válvula parece instantánea.</p>
      <p>La regla de clase: si una constante de tiempo es al menos <b>6 veces menor</b> que otra, se puede quitar su dinámica y dejar solo su ganancia.</p>
      <p>\[ \frac{2}{0{,}5s+1}\cdot\frac{5}{60s+1} \approx \frac{10}{60s+1} \]</p>
      <h3>Lo que se conserva</h3>
      <p>El 2 no desaparece. Se quita el tiempo del bloque rápido, no su efecto. Si borras también la ganancia, el valor final sale mal.</p>`,
      confusion: 'Se queda el lento, no el rápido. El lento es el que marca cuándo termina la respuesta.',
      comprueba: una('c19', 2, r`Simplifica \( \dfrac{3}{2s+1}\cdot\dfrac{4}{25s+1} \) con la regla de clase.`, [[r`\( \dfrac{12}{25s+1} \)`, 0], [r`\( \dfrac{4}{25s+1} \)`, 'Se ha perdido la ganancia 3.'], [r`\( \dfrac{12}{2s+1} \)`, 'Se ha quitado el lento, que es el que manda.']], '25/2 = 12,5, mayor que 6. Se quita el rápido y se conservan las dos ganancias.') },
    { id: 'act2-operar-cancelar', titulo: 'Lo que no se tacha', fuente: I(29), montar: CTRL.cancelar, html: r`
      <p>Un <b>polo</b> es un valor de \( s \) que anula el denominador. Un <b>cero</b> anula el numerador. Si coinciden, sobre el papel se tachan.</p>
      <p>Cada polo deja en la respuesta un término \( e^{\text{polo}\cdot t} \). Con el polo negativo, ese término se apaga. Con el polo positivo, crece sin parar: la planta es <b>inestable</b>.</p>
      <h3>La regla</h3>
      <p>Un polo positivo no se cancela nunca. En la realidad el cero no cae exactamente en el mismo sitio, y una diferencia mínima acaba creciendo. Pruébalo en el simulador.</p>`,
      confusion: 'En (s − 2) el polo es +2, el malo. En (s + 2) el polo es −2, el bueno. El signo del paréntesis va al revés que el del polo.',
      comprueba: una('c20', 2, '¿Cuál de estas cancelaciones es aceptable?', [[r`\( \dfrac{(s+4)}{(s+4)(s+1)} \)`, 0], [r`\( \dfrac{(s-4)}{(s-4)(s+1)} \)`, 'El polo es +4: inestable.'], [r`\( \dfrac{(s-1)}{(s-1)(s+4)} \)`, 'El polo es +1: inestable.']], 'El polo −4 es estable. Si la cancelación no es exacta, lo que sobra se apaga solo.') },
    { id: 'act2-operar-ceros', titulo: 'Más ceros que polos', fuente: I(31), html: r`
      <p>Al operar puede salir una función con más ceros que polos, como esta:</p>
      <p>\[ \frac{(4s+1)(3s+1)}{6s+1}\cdot 5 \]</p>
      <p>Tiene dos ceros y un polo. No se puede construir: ante un escalón tendría que responder con un pico infinito.</p>
      <h3>Qué se hace en clase</h3>
      <p>Se renuncia a la dinámica y se deja solo la <b>ganancia estática</b>. Es lo que queda al poner \( s = 0 \): aquí, un 5.</p>
      <p>Una función que sí se puede construir tiene tantos polos como ceros, o más.</p>`,
      comprueba: una('c21', 2, '¿Cuál de estas funciones no se puede construir tal cual?', [[r`\( \dfrac{2(5s+1)(s+1)}{8s+1} \)`, 0], [r`\( \dfrac{2(5s+1)}{8s+1} \)`, 'Un cero y un polo: se puede.'], [r`\( \dfrac{2}{(5s+1)(8s+1)} \)`, 'Dos polos y ningún cero: se puede.']], 'Tiene dos ceros y un solo polo.') }
  ],
  cierre: ['En serie: ganancias multiplicadas, retardos sumados.', 'Seis veces más rápido: se quita su tiempo y se deja su ganancia.', 'Un polo positivo no se cancela nunca.', 'Más ceros que polos: solo la ganancia estática.'] });
test('operar',
  una('q21', 2, r`\( \dfrac{2}{5s+1}\cdot\dfrac{3}{12s+1} \). ¿Se puede quitar el primer bloque?`, [['No: solo es 2,4 veces más rápido.', 0], ['Sí: 5 es menor que 12.', 'No basta con ser menor. Hace falta al menos 6 veces.'], ['Sí, dejando la ganancia 2.', 'Eso se hace cuando la diferencia llega a 6 veces.']], '12/5 = 2,4. Se dejan los dos.', I('25 a 28')),
  num('q22', 2, r`Dos tramos en serie: \( e^{-1{,}5s} \) y \( \dfrac{2}{7s+1}e^{-4s} \). ¿Cuál es el retardo total, en s?`, 5.5, 's', () => 5.5, 'Los retardos se suman: 1,5 + 4 = 5,5 s.', I(25)),
  una('q23', 2, r`¿Qué polos tiene \( \dfrac{4}{(2s+1)(s-3)} \)?`, [['−0,5 y +3', 0], ['+0,5 y −3', 'Los signos están cambiados: iguala cada paréntesis a cero.'], ['2 y −3', 'De 2s + 1 = 0 sale s = −1/2.']], '2s + 1 = 0 da −0,5. s − 3 = 0 da +3. El segundo hace inestable la planta.', I(29)),
  una('q24', 3, r`Quieres reducir \( \dfrac{4}{0{,}5s+1}\cdot\dfrac{0{,}5}{2s+1}\cdot\dfrac{3}{30s+1} \). ¿Qué queda?`, [[r`\( \dfrac{6}{30s+1} \)`, 0], [r`\( \dfrac{3}{30s+1} \)`, 'Has perdido las ganancias 4 y 0,5.'], [r`\( \dfrac{6}{32{,}5s+1} \)`, 'Las constantes de tiempo no se suman.']], 'Los dos primeros son al menos 6 veces más rápidos que 30 s. Ganancia: 4 · 0,5 · 3 = 6.', I('25 a 28')),
  una('q25', 2, 'Una planta tiene un polo en +0,1. ¿Qué hace si la dejas sola?', [['Se aleja cada vez más de su equilibrio.', 0], ['Vuelve sola, aunque despacio.', 'Eso pasaría con un polo en −0,1.'], ['Oscila siempre con la misma amplitud.', 'Un solo polo real no hace oscilar.']], r`Aparece un término \( e^{0{,}1t} \), que crece.`, I(29)));

/* ---------- 7. Bloques ---------- */
L.push({ id: 'act2-bloques', titulo: 'Partir una planta en bloques', minutos: 8, bloque: 'Estructura', fuente: I('32 a 42'),
  objetivo: 'Dividir una planta grande en piezas con una entrada y una salida, y quedarte con el lazo que te interesa.',
  pasos: [
    { id: 'act2-bloques-partir', titulo: 'De la planta al bloque', fuente: I('32 a 35'), html: r`
      <p>Una planta industrial entera no cabe en una ecuación. Se corta en <b>subsistemas</b>: equipos pequeños que sí sabes modelar.</p>
      ${CTRL.intercambiador}
      <h3>Dónde cortar</h3>
      <p>Corta por donde pase una sola magnitud que puedas medir: un caudal, una temperatura, un nivel. Esa magnitud es la salida de un bloque y la entrada del siguiente.</p>
      <p>Para cada bloque responde a dos preguntas: ¿qué lo mueve? y ¿qué me interesa que haga?</p>`,
      confusion: 'Las flechas de un diagrama de bloques son señales, no tuberías. Un caudal que sale de un depósito puede ser su entrada, si es lo que tú manejas.',
      comprueba: una('c22', 2, 'Un depósito se vacía con una bomba cuya velocidad regulas tú. El nivel es lo que quieres controlar. En el bloque del depósito, ¿qué es el caudal de la bomba?', [['Una entrada.', 0], ['Una salida, porque el agua sale.', 'El agua sale, pero la señal entra: el caudal es la causa y el nivel, el efecto.'], ['Ni entrada ni salida.', 'Mueve el nivel, así que tiene que aparecer.']], 'En un bloque, entrada es la causa y salida, el efecto.') },
    { id: 'act2-bloques-mimo', titulo: 'Varias entradas y varias salidas', fuente: I('36 a 42'), montar: CTRL.mimo, html: r`
      <div class="esquema"><div class="tono-p"><b>Una entrada y una salida</b><strong>SISO</strong><p>Una sola función de transferencia.</p></div><div class="tono-p"><b>Varias entradas y salidas</b><strong>MIMO</strong><p>Una función por cada pareja que se influye.</p></div></div>
      <p>El subíndice dice primero la salida y después la entrada: \( G_{12} \) es cómo afecta la entrada 2 a la salida 1.</p>
      <h3>El truco de clase</h3>
      <p>Cada lazo se queda con su entrada y su salida. La otra entrada no se borra: se trata como una <b>perturbación</b>. Así un MIMO pasa a ser varios SISO.</p>`,
      confusion: 'Pasar a SISO no elimina la influencia de la otra entrada. La cambia de nombre: ya no la manejas, pero la sigues sumando.',
      comprueba: una('c23', 1, r`¿Qué relaciona \( G_{21} \)?`, [['La entrada 1 con la salida 2.', 0], ['La entrada 2 con la salida 1.', 'Eso es G₁₂: primero se escribe la salida.'], ['El lazo 2 con el lazo 1, en los dos sentidos.', 'Cada función tiene un solo sentido, de entrada a salida.']], 'Primero la salida, después la entrada.') }
  ],
  cierre: ['Corta la planta por magnitudes medibles.', 'Entrada es causa. Salida es efecto.', 'Un MIMO se parte en lazos SISO y lo demás son perturbaciones.'] });
test('bloques',
  una('q26', 2, 'En una ducha giras el mando del agua fría. Cambian el caudal total y la temperatura. ¿Qué clase de sistema es, si cuentas los dos mandos?', [['MIMO: dos entradas y dos salidas.', 0], ['SISO: sale agua por un solo sitio.', 'Se cuentan las magnitudes, no las tuberías.'], ['Dos SISO que no se afectan.', 'Cada mando cambia las dos salidas.']], 'Los dos mandos afectan al caudal y a la temperatura.', I('36 a 42')),
  num('q27', 3, r`\( y_1 = \dfrac{4}{9s+1}u_1 - \dfrac{1{,}5}{12s+1}u_2 \). Las dos entradas suben 2. ¿Cuánto cambia \( y_1 \) al final?`, 5, '', () => 4 * 2 - 1.5 * 2, '4 · 2 − 1,5 · 2 = 5. Las aportaciones se suman, cada una con su signo.', I('36 a 42')),
  una('q28', 2, 'Has pasado un MIMO de dos lazos a dos SISO. Al diseñar el lazo 1, ¿qué es la entrada del lazo 2?', [['Una perturbación.', 0], ['La referencia del lazo 1.', 'La referencia es el valor que deseas para la salida 1.'], ['Nada: ya no influye.', 'La planta no ha cambiado. Sigue influyendo.']], 'Mueve tu salida y tú no la manejas desde ese lazo.', I('36 a 42')),
  una('q29', 1, 'Un horno y un secadero van uno detrás de otro. ¿Cómo se juntan sus funciones de transferencia?', [['Se multiplican.', 0], ['Se suman.', 'Se suman cuando dos caminos llegan a la misma salida.'], ['Se restan.', 'La resta aparece en el comparador del lazo.']], 'En serie, la salida de uno es la entrada del otro.', I('32 a 35')));

/* ---------- 8. Planos ---------- */
L.push({ id: 'act2-planos', titulo: 'Leer un plano de instrumentación', minutos: 9, bloque: 'Estructura', fuente: I('44 a 56'),
  objetivo: 'Leer las etiquetas y las líneas de un plano P&amp;ID y pasarlo a un diagrama de bloques.',
  pasos: [
    { id: 'act2-planos-etiquetas', titulo: 'Las etiquetas', fuente: I('44 a 50'), montar: CTRL.etiqueta, html: r`
      <p>Un plano <b>P&amp;ID</b> muestra los equipos, las tuberías y los instrumentos de una planta. Cada instrumento es un círculo con letras y un número.</p>
      <ul><li><b>Primera letra:</b> qué se mide. F caudal, P presión, L nivel, T temperatura.</li><li><b>Las demás:</b> qué hace. T transmite, C controla, I indica, V válvula.</li><li><b>Número:</b> a qué lazo pertenece.</li></ul>
      <p>Así, <b>LT 305</b> es el transmisor de nivel del lazo 305 y <b>LC 305</b>, su controlador.</p>
      <h3>Dónde está el aparato</h3>
      <p>Un círculo vacío está en la planta, junto al equipo. Con una línea horizontal por el medio, en la sala de control.</p>`,
      confusion: 'La T significa dos cosas. Delante es temperatura y detrás, transmisor. TT es un transmisor de temperatura.',
      comprueba: una('c24', 1, '¿Qué es un PT 210?', [['Un transmisor de presión.', 0], ['Un controlador de presión.', 'Sería PC.'], ['Un transmisor de temperatura.', 'Sería TT: la primera letra dice lo que se mide.']], 'P de presión, T de transmisor, lazo 210.') },
    { id: 'act2-planos-lineas', titulo: 'Las líneas', fuente: I('48 y 49'), html: r`
      <p>El trazo de cada línea dice qué viaja por ella:</p>
      ${CTRL.LINEAS}
      <h3>Para qué sirve</h3>
      <p>Siguiendo las líneas se ve el lazo: del equipo sale una conexión al transmisor, de ahí una señal al controlador y otra a la válvula.</p>
      <p>Una válvula neumática se mueve con aire. Por eso a menudo le llega una línea con rayitas, aunque el controlador sea electrónico: en medio hay un convertidor.</p>`,
      comprueba: una('c25', 1, 'Entre un transmisor y un controlador ves una línea a trazos. ¿Qué lleva?', [['Una señal eléctrica.', 0], ['Agua del proceso.', 'Las conexiones de proceso van con línea continua.'], ['Aire a presión.', 'La neumática lleva rayitas dobles inclinadas.']], 'La línea a trazos es la señal eléctrica.') },
    { id: 'act2-planos-bloques', titulo: 'Del plano a los bloques', fuente: I('51 a 54'), montar: CTRL.plano, html: r`
      <p>El plano dice <b>dónde está</b> cada aparato. El diagrama de bloques dice <b>quién influye en quién</b>. Son dos dibujos del mismo lazo.</p>
      <ol><li>Busca la variable controlada: mira la primera letra del controlador.</li><li>Busca la válvula que mueve ese controlador.</li><li>Escribe la ida: controlador, válvula y proceso.</li><li>Cierra con el transmisor en la vuelta.</li></ol>
      <h3>Lo que no se ve en el plano</h3>
      <p>El comparador. En el plano está dentro del círculo del controlador. En el diagrama de bloques hay que dibujarlo.</p>`,
      confusion: 'Un lazo TC mueve una válvula de vapor, que es un caudal. El nombre lo pone lo que se controla, no lo que se mueve.',
      comprueba: una('c26', 2, 'Un controlador LC 40 mueve una válvula en la tubería de entrada de un depósito. ¿Qué variable controla?', [['El nivel.', 0], ['El caudal de entrada.', 'Es lo que mueve la válvula para conseguirlo.'], ['La posición de la válvula.', 'Es el medio, no el objetivo.']], 'La primera letra es L: nivel.') },
    { id: 'act2-planos-cascada', titulo: 'Un lazo dentro de otro', fuente: I(55), html: r`
      <p>En el <b>control en cascada</b> hay dos controladores. El de fuera no mueve la válvula: le dice al de dentro qué caudal quiere.</p>
      ${CTRL.cascadaLazo}
      <h3>Para qué complicarse</h3>
      <p>Si cambia la presión del vapor, el lazo de caudal lo nota y lo corrige enseguida, antes de que el tanque se enfríe. Sin él, habría que esperar a ver bajar la temperatura.</p>
      <p>Por eso el lazo de dentro tiene que ser el rápido. Cómo se ajusta se ve más adelante en la asignatura.</p>`,
      comprueba: una('c27', 2, 'En una cascada de temperatura y caudal, ¿qué recibe el controlador de caudal como referencia?', [['La salida del controlador de temperatura.', 0], ['La temperatura deseada.', 'Esa va al controlador de temperatura.'], ['La medida del caudal.', 'Esa es su realimentación, no su referencia.']], 'El de fuera, el maestro, manda la referencia al de dentro, el esclavo.') }
  ],
  cierre: ['Primera letra: qué se mide. Las demás: qué hace.', 'Continua, proceso. A trazos, eléctrica. Con rayitas, neumática.', 'El plano dice dónde está cada cosa y los bloques, quién influye en quién.', 'En cascada, el lazo de fuera fija la referencia del de dentro.'] });
test('planos',
  una('q30', 1, 'Quieres poner en el plano un indicador de temperatura que lee el operario junto al tanque. ¿Cómo lo etiquetas?', [['TI', 0], ['IT', 'Primero va lo que se mide: temperatura.'], ['TT', 'Ese transmite la señal, no la muestra.']], 'T de temperatura, I de indicador. Y círculo sin línea, porque está en la planta.', I('44 a 50')),
  una('q31', 2, 'Ves FT 12, FC 12 y FV 12 en un plano. ¿Qué forman?', [['Un lazo de control de caudal.', 0], ['Tres lazos distintos de caudal.', 'Comparten número: son del mismo lazo.'], ['Un lazo de temperatura.', 'La T está detrás: es transmisor.']], 'Mide, controla y actúa sobre el caudal. El 12 los une.', I('51 a 54')),
  una('q32', 2, 'Al pasar un plano a bloques, ¿dónde va el LT?', [['En la realimentación.', 0], ['Entre el controlador y la válvula.', 'Ahí solo viaja la orden.'], ['Antes del comparador, con la referencia.', 'La referencia no se mide: la pones tú.']], 'El transmisor mide la salida y la devuelve al comparador.', I('51 a 54')),
  una('q33', 3, 'En una cascada, el lazo de dentro es más lento que el de fuera. ¿Qué problema hay?', [['El de fuera pide cambios que el de dentro no sigue.', 0], ['Ninguno, si los dos son estables por separado.', 'Juntos se estorban: el maestro corrige sobre un caudal que aún no ha llegado.'], ['Que el sensor de temperatura sobra.', 'Sin él no se cierra el lazo de fuera.']], 'La cascada sirve cuando el lazo interior corrige antes de que el exterior se entere.', I(55)));

/* ---------- 9. Válvula ---------- */
L.push({ id: 'act2-valvula', titulo: 'La válvula', minutos: 9, bloque: 'Válvula y tubería', fuente: I('60 a 65'),
  objetivo: 'Modelar una válvula: cuánto caudal da, cuánto tarda y qué pasa al llegar al tope.',
  pasos: [
    { id: 'act2-valvula-estatica', titulo: 'Apertura y caudal', fuente: I('60 a 62'), montar: CTRL.curvas, html: r`
      <p>La válvula convierte una apertura \( x \), entre 0 y 1, en un caudal. En una válvula <b>lineal</b> son proporcionales:</p>
      <p>\[ f = k_v\,x \]</p>
      <p>\( k_v \) es el caudal con la válvula <b>abierta del todo</b>. Si vale 4 m³/s, al 30 % pasan 1,2 m³/s.</p>
      <h3>No todas son lineales</h3>
      <p>Una de apertura rápida da casi todo el caudal al principio. Una isoporcentual lo da casi todo al final. En ellas, abrir 10 puntos no cambia siempre lo mismo. Las curvas del simulador son aproximadas, para comparar.</p>`,
      comprueba: num('c28', 1, 'Una válvula lineal abierta del todo deja pasar 5 m³/s. ¿Cuánto pasa con un 35 % de apertura, en m³/s?', 1.75, 'm³/s', () => 5 * .35, 'Es lineal: 5 · 0,35 = 1,75 m³/s.') },
    { id: 'act2-valvula-dinamica', titulo: 'Lo que tarda en abrir', fuente: I('62 a 64'), html: r`
      <p>El motor de la válvula no salta de una posición a otra. Se modela como un primer orden:</p>
      <p>\[ \frac{\Delta F(s)}{X_r(s)} = \frac{k_v}{t_v\,s+1} \]</p>
      <p>Suele ser muy rápida, de medio segundo o menos. Junto a un depósito lento, muchas veces basta con \( k_v \).</p>
      <h3>Total e incremento</h3>
      <p>La válvula ya está algo abierta cuando empiezas: es la apertura de equilibrio \( x_0 \), que en clase llaman <b>tara</b>. Lo que mueves tú es \( x_r \).</p>
      <p>\[ x = x_0 + x_r \qquad f = f_0 + k_v\,x_r \]</p>
      <p>Con \( k_v = 4 \), \( x_0 = 0{,}5 \) y \( x_r = 0{,}1 \): estaban pasando 2 m³/s y pasan 2,4.</p>`,
      confusion: '«Abrir un 10 % más» suele ser sumar 0,10 a la apertura: de 0,50 a 0,60. No es multiplicarla por 1,1, que daría 0,55. Si el enunciado no lo aclara, escribe qué has entendido.',
      comprueba: num('c29', 2, r`\( k_v = 6 \) m³/s y la válvula está al 40 %. Le sumas 0,15 de apertura. ¿Qué caudal total pasa, en m³/s?`, 3.3, 'm³/s', () => 6 * .55, 'Apertura total: 0,40 + 0,15 = 0,55. Caudal: 6 · 0,55 = 3,3 m³/s.') },
    { id: 'act2-valvula-satura', titulo: 'El tope: saturación', fuente: I('62 a 65'), montar: CTRL.saturar, html: r`
      <p>Una válvula no se abre más del 100 % ni menos del 0 %. Si le pides más, se queda en el tope: está <b>saturada</b>.</p>
      <p>La función de transferencia no lo sabe. Seguiría dando más caudal sin límite. Por eso en el modelo hay que añadir el tope aparte.</p>
      <h3>Dónde se pone</h3>
      <p>El tope de 0 a 1 es de la apertura <b>total</b>. Primero sumas \( x_0 \) y después limitas. Si trabajas con incrementos, los límites se corren: van de \( -x_0 \) a \( 1-x_0 \).</p>`,
      confusion: 'Limitar el incremento entre 0 y 1 está mal por los dos lados: no te dejaría cerrar y te dejaría abrir de más.',
      comprueba: num('c30', 2, r`Una válvula con \( k_v = 5 \) m³/s está al 70 %. Le pides abrir 0,5 más. ¿Cuánto aumenta el caudal, en m³/s?`, 1.5, 'm³/s', () => 5 * .3, 'Solo le queda 0,3 de recorrido. 5 · 0,3 = 1,5 m³/s, no 2,5.') }
  ],
  cierre: ['kv es el caudal con la válvula abierta del todo.', 'Dinámica: primer orden y muy rápida.', 'Apertura total = equilibrio + incremento.', 'La saturación se aplica a la apertura total.'] });
test('valvula',
  num('q34', 2, 'En equilibrio pasan 1,8 m³/s por una válvula lineal de 6 m³/s de caudal máximo. ¿Qué apertura tiene, en %?', 30, '%', () => 180 / 6, 'Caudal entre caudal máximo: 1,8/6 = 0,3, un 30 %.', I('60 a 64')),
  una('q35', 2, r`La apertura de equilibrio es 0,3 y trabajas con incrementos. ¿Entre qué valores limitas \( x_r \)?`, [['−0,3 y 0,7', 0], ['0 y 1', 'Esos son los límites de la apertura total.'], ['−0,7 y 0,3', 'Están al revés: para abrir te queda 0,7.']], 'De 0,3 hasta cerrar hay 0,3. Hasta abrir del todo, 0,7.', I('62 a 65')),
  num('q36', 2, r`\( \dfrac{8}{0{,}4s+1} \) es una válvula abierta al 25 %. Le das un incremento de 0,1. ¿Qué caudal total hay a los 0,4 s, en m³/s?`, 2.504, 'm³/s', () => 2 + .63 * .8, 'Pasaban 8 · 0,25 = 2. El incremento final es 0,8 y a los 0,4 s va por el 63 %: 2 + 0,504 = 2,504 m³/s.', I('62 a 64')),
  una('q37', 2, 'Un modelo de válvula da 7 m³/s y su fabricante dice que el máximo es 5. ¿Qué ha fallado?', [['Falta la saturación.', 0], ['La constante de tiempo es demasiado pequeña.', 'La constante de tiempo cambia cuándo llega, no hasta dónde.'], ['El retardo de la tubería.', 'El retardo no aumenta el caudal.']], 'El modelo lineal no tiene topes. Hay que ponérselos a la apertura total.', I('62 a 65')));

/* ---------- 10. Tubería ---------- */
L.push({ id: 'act2-tuberia', titulo: 'La tubería y el retardo', minutos: 9, bloque: 'Válvula y tubería', fuente: I('67 a 72'),
  objetivo: 'Calcular el retardo de una tubería y entender por qué complica el control.',
  pasos: [
    { id: 'act2-tuberia-viaje', titulo: 'Un viaje', fuente: I('67 y 68'), montar: CTRL.viaje, html: r`
      <p>Cambias la temperatura del agua a la entrada de una tubería. A la salida no se nota hasta que ese agua recorre toda la longitud \( L \).</p>
      <p>Primero hace falta la velocidad: caudal entre sección. Después, distancia entre velocidad:</p>
      <p>\[ v = \frac{f}{A_p} \qquad T = \frac{L}{v} = \frac{L\,A_p}{f} \]</p>
      <h3>Una forma de recordarlo</h3>
      <p>\( L\,A_p \) es el agua que cabe en la tubería. El retardo es lo que tardas en cambiarla entera. A menos caudal, más espera.</p>`,
      confusion: 'f es un caudal, en m³/s, y v una velocidad, en m/s. Dividir la longitud entre el caudal no da segundos.',
      comprueba: num('c31', 1, 'Una tubería de 24 m y 0,05 m² de sección lleva 0,2 m³/s. ¿Qué retardo tiene, en s?', 6, 's', () => 24 * .05 / .2, 'v = 0,2/0,05 = 4 m/s. T = 24/4 = 6 s.') },
    { id: 'act2-tuberia-modelo', titulo: 'Su función de transferencia', fuente: I('69 y 70'), html: r`
      <p>Lo que sale es lo mismo que entró, \( T \) segundos después. La ganancia es 1:</p>
      <p>\[ G_t(s) = e^{-Ts} \]</p>
      <p>Con la válvula delante, el conjunto es un PORP. La válvula pone la ganancia y la constante de tiempo; la tubería, el retardo:</p>
      <p>\[ \frac{k_v}{t_v\,s+1}\,e^{-Ts} \]</p>
      <h3>Un detalle</h3>
      <p>En los ejemplos de clase se retrasa el propio caudal, como si la tubería tardara en llenarse. En una tubería llena de agua, lo que de verdad viaja con el agua es su temperatura o su composición. En los ejercicios, aplica el retardo donde diga el enunciado.</p>`,
      comprueba: una('c32', 2, r`Una válvula \( \dfrac{4}{0{,}5s+1} \) alimenta una tubería con un retardo de 3 s. ¿Qué función tiene el conjunto?`, [[r`\( \dfrac{4}{0{,}5s+1}e^{-3s} \)`, 0], [r`\( \dfrac{4}{3{,}5s+1} \)`, 'El retardo no se suma a la constante de tiempo.'], [r`\( \dfrac{12}{0{,}5s+1} \)`, 'El retardo no cambia la ganancia.']], 'En serie, las dos funciones se multiplican.') },
    { id: 'act2-tuberia-pade', titulo: 'La aproximación de Padé', fuente: I(71), html: r`
      <p>La exponencial es incómoda: no es un cociente de polinomios. <b>Padé</b> la cambia por uno que se le parece:</p>
      <p>\[ e^{-Ts} \approx \frac{1-\frac{T}{2}s}{1+\frac{T}{2}s} \]</p>
      ${CTRL.pade}
      <h3>Dónde falla</h3>
      <p>Durante el retardo, la respuesta con Padé baja un poco antes de subir. La planta no hace eso: es un defecto de la aproximación. Pasado el retardo, las dos se juntan.</p>`,
      confusion: 'El signo menos va arriba. Si lo pones abajo, sale un polo positivo y el modelo se vuelve inestable.',
      comprueba: una('c33', 1, 'Aproxima un retardo de 8 s con Padé de orden 1.', [[r`\( \dfrac{1-4s}{1+4s} \)`, 0], [r`\( \dfrac{1-8s}{1+8s} \)`, 'Se usa la mitad del retardo.'], [r`\( \dfrac{1+4s}{1-4s} \)`, 'El menos va arriba.']], 'La mitad del retardo es 4 s, y el signo menos va arriba.') },
    { id: 'act2-tuberia-lazo', titulo: 'Por qué el retardo es malo', fuente: I(72) + '. El cálculo del límite es propio', montar: CTRL.inestable, html: r`
      <p>Con retardo, el controlador corrige según lo que pasaba hace un rato. Si además corrige con fuerza, se pasa, vuelve a corregir tarde y oscila cada vez más.</p>
      <p>Un primer orden solo, con un controlador proporcional, nunca se vuelve inestable. Con retardo, sí: hay una <b>ganancia límite</b>.</p>
      <h3>Padé se equivoca en el lado peligroso</h3>
      <p>Con un retardo de 10 s y una constante de tiempo de 25 s, el límite exacto es 4,6. Según Padé sería 6. Con una ganancia de 5, Padé diría que es estable y no lo es.</p>
      <p>La estabilidad se estudia en el Tema 3. Quédate con la idea: <b>a más retardo, menos ganancia puedes usar</b>.</p>`,
      comprueba: una('c34', 2, 'Un lazo con retardo empieza a oscilar cada vez más. ¿Qué pruebas primero?', [['Bajar la ganancia del controlador.', 0], ['Subir la ganancia para que corrija antes.', 'Corrige igual de tarde, pero más fuerte: empeora.'], ['Alejar el sensor del proceso.', 'Añade más retardo.']], 'Con menos ganancia las correcciones son más suaves y dejan tiempo a ver su efecto.') }
  ],
  cierre: ['Velocidad = caudal entre sección. Retardo = longitud entre velocidad.', 'La tubería tiene ganancia 1.', 'Padé: el menos arriba y la mitad del retardo.', 'A más retardo, menos ganancia admite el lazo.'] });
test('tuberia',
  una('q38', 2, 'Reduces a la mitad el caudal de una tubería. ¿Qué pasa con el retardo?', [['Se duplica.', 0], ['Se reduce a la mitad.', 'Con menos caudal el agua va más despacio.'], ['No cambia: la tubería es la misma.', 'El retardo depende también de la velocidad.']], 'T = L·A/f: con la mitad de f, el doble de T.', I('67 y 68')),
  num('q39', 2, 'Quieres un retardo de 2 s como máximo con 0,3 m³/s y una tubería de 0,04 m². ¿Qué longitud puede tener, en m?', 15, 'm', () => 2 * .3 / .04, 'v = 0,3/0,04 = 7,5 m/s. L = 7,5 · 2 = 15 m.', I('67 y 68')),
  una('q40', 2, r`¿Qué polo añade Padé de orden 1 para un retardo de 5 s?`, [['−0,4', 0], ['+0,4', 'Ese es el cero, que está en el numerador.'], ['−2,5', 'Hay que igualar 1 + 2,5s a cero.']], '1 + 2,5s = 0 da s = −0,4.', I(71)),
  num('q41', 3, 'Una tubería de 40 m y 0,02 m² lleva 0,1 m³/s. Detrás hay un tanque con una constante de tiempo de 12 s. ¿A los cuántos segundos llega al 63 %?', 20, 's', () => 40 * .02 / .1 + 12, 'v = 5 m/s, T = 8 s. t63 = 8 + 12 = 20 s.', I('67 a 70')));

/* ---------- 11. Grados de libertad ---------- */
L.push({ id: 'act2-libertad', titulo: 'Contar variables y ecuaciones', minutos: 8, bloque: 'El proceso', fuente: R('5 a 13'),
  objetivo: 'Saber si un modelo tiene solución única y repartir sus entradas entre las que manejas y las que te vienen dadas.',
  pasos: [
    { id: 'act2-libertad-tipos', titulo: 'Tres clases de modelo', fuente: R('5 y 6'), html: r`
      <div class="esquema"><div class="tono-p"><b>Teórico</b><strong>Leyes físicas</strong><p>Balances de masa y energía. Se puede cambiar el tamaño del equipo y seguir usándolo.</p></div><div class="tono-n"><b>Empírico</b><strong>Datos</strong><p>Una curva ajustada a un ensayo. Rápido, pero solo se fía uno de la zona ensayada.</p></div><div class="tono-a"><b>Semiempírico</b><strong>Mezcla</strong><p>La ecuación viene de la física y algún parámetro se mide.</p></div></div>
      <h3>Un ejemplo de cada uno</h3>
      <ul><li><b>Teórico:</b> el balance de un depósito con sus medidas de plano.</li><li><b>Empírico:</b> un PORP sacado de la respuesta de un horno.</li><li><b>Semiempírico:</b> el balance del depósito, con el orificio ajustado en un ensayo.</li></ul>`,
      comprueba: una('c35', 1, 'Escribes el balance de energía de un tanque y mides en un ensayo cuánto calor pierde por las paredes. ¿Qué modelo es?', [['Semiempírico.', 0], ['Teórico.', 'Uno de sus números sale de un ensayo.'], ['Empírico.', 'La ecuación no se ha ajustado: viene de la física.']], 'La forma viene de la física y un parámetro, de los datos.') },
    { id: 'act2-libertad-contar', titulo: 'Contar', fuente: R('7 a 12'), montar: CTRL.libertad, html: r`
      <p>Los <b>grados de libertad</b> son las variables que las ecuaciones no fijan:</p>
      <p>\[ N_F = N_V - N_E \]</p>
      <table><tr><th>Resultado</th><th>Qué significa</th></tr><tr><td>Cero</td><td>Hay tantas ecuaciones como variables: queda resuelto</td></tr><tr><td>Mayor que cero</td><td>Faltan datos: hay infinitas soluciones</td></tr><tr><td>Menor que cero</td><td>Sobran ecuaciones: casi nunca hay solución</td></tr></table>
      <h3>Qué no se cuenta</h3>
      <p>Ni las constantes conocidas, como las secciones o la densidad, ni el tiempo.</p>`,
      confusion: 'Que salga mayor que cero no significa que el modelo esté mal. Es lo normal: esos huecos son las entradas, y hay que darles un valor.',
      comprueba: num('c36', 1, 'Un modelo tiene 7 variables y 4 ecuaciones independientes. ¿Cuántas entradas hay que fijar?', 3, '', () => 7 - 4, 'Variables menos ecuaciones: 7 − 4 = 3.') },
    { id: 'act2-libertad-repartir', titulo: 'Repartir', fuente: R('10 a 13'), html: r`
      <p>Cada variable tiene un papel:</p>
      <div class="esquema"><div class="tono-n"><b>Controlada</b><strong>V<sub>C</sub></strong><p>La salida que quieres mantener. La calcula el modelo: es <b>endógena</b>.</p></div><div class="tono-a"><b>Manipulada</b><strong>V<sub>M</sub></strong><p>La entrada que mueves tú. Viene de fuera: es <b>exógena</b>.</p></div><div class="tono-g"><b>Perturbación</b><strong>V<sub>D</sub></strong><p>Una entrada que no puedes mover. También es exógena.</p></div></div>
      <h3>El depósito de dos entradas</h3>
      <p>Variables: el nivel y los dos caudales, 3. Ecuaciones: el balance, 1. Quedan <b>2</b> grados de libertad.</p>
      <p>Si solo una de las entradas tiene válvula, esa es la manipulada y la otra, la perturbación. El nivel es la controlada.</p>`,
      confusion: 'Las que gastan los grados de libertad son las entradas. La controlada no: su valor sale de resolver las ecuaciones.',
      comprueba: una('c37', 2, 'Un invernadero se calienta con una caldera. ¿Qué es la temperatura de la calle?', [['Una perturbación.', 0], ['Una variable manipulada.', 'No puedes cambiarla.'], ['Un parámetro constante.', 'Cambia a lo largo del día.']], 'Afecta a la temperatura de dentro y viene de fuera.') }
  ],
  cierre: ['Modelo teórico, empírico o semiempírico.', 'Grados de libertad = variables − ecuaciones.', 'Se cubren dando valor a las entradas: manipuladas y perturbaciones.', 'La controlada sale de resolver.'] });
test('libertad',
  num('q42', 2, r`Un modelo tiene estas ecuaciones: \( q = 3\sqrt{p} \) y \( 2\dot p = w - q \). ¿Cuántos grados de libertad tiene?`, 1, '', () => 3 - 2, 'Variables: q, p y w. 3 − 2 = 1. Hay que fijar w.', R('7 a 12')),
  una('q43', 2, 'Añades al modelo una ecuación que es el doble de otra que ya tenías. ¿Qué pasa con los grados de libertad?', [['No cambian.', 0], ['Baja uno.', 'Solo cuentan las ecuaciones independientes.'], ['Sube uno.', 'No has añadido ninguna variable.']], 'No aporta información nueva.', R(7)),
  una('q44', 2, 'En el balance de un depósito, ¿cuál de estas no se cuenta como variable?', [['La sección del depósito.', 0], ['El nivel.', 'Cambia con el tiempo: es la salida.'], ['El caudal de entrada.', 'Es una entrada, puede cambiar.']], 'Es una constante del equipo: un parámetro.', R('7 a 12')),
  una('q45', 2, 'Un modelo te da un grado de libertad −1. ¿Qué has hecho seguramente?', [['Escribir una ecuación de más.', 0], ['Olvidar una ecuación.', 'Faltaría una ecuación y saldría positivo.'], ['Contar el tiempo como variable.', 'Eso sube el número de variables.']], 'Hay más ecuaciones que variables. Revisa si alguna está repetida o contradice a otra.', R('7 a 12')));

/* ---------- 12. Balances ---------- */
L.push({ id: 'act2-balances', titulo: 'Balances: masa, mezcla y calor', minutos: 11, bloque: 'El proceso', fuente: R('15 a 25'),
  objetivo: 'Escribir el balance de un equipo y sacar de él dónde acaba y cuánto tarda.',
  pasos: [
    { id: 'act2-balances-uno', titulo: 'Una sola idea', fuente: R('15 a 17'), html: r`
      <p>Los tres balances del tema son la misma frase:</p>
      <p class="formula">Acumulación = entra − sale + se genera</p>
      <table><tr><th>Balance</th><th>Qué se cuenta</th><th>Equipo típico</th></tr><tr><td>Masa</td><td>Kilos</td><td>Depósito</td></tr><tr><td>Composición</td><td>Cantidad de un componente</td><td>Mezclador, reactor</td></tr><tr><td>Energía</td><td>Calor</td><td>Calentador, intercambiador</td></tr></table>
      <h3>Masa en un depósito</h3>
      <p>La masa es \( \rho A h \). Con la densidad constante, \( \rho \) se tacha en todos los términos y queda en volúmenes:</p>
      <p>\[ A\,\dot h = f_1 + f_2 - f_s \]</p>`,
      confusion: 'La acumulación es una derivada: es una velocidad, no una cantidad. Que el depósito esté lleno no quiere decir que esté acumulando.',
      comprueba: num('c38', 1, 'En un depósito de 3 m² de sección entran 0,9 m³/s y salen 0,6. ¿A qué velocidad sube el nivel, en m/s?', .1, 'm/s', () => (.9 - .6) / 3, 'Lo que sobra, entre la sección: (0,9 − 0,6)/3 = 0,1 m/s.') },
    { id: 'act2-balances-mezcla', titulo: 'Un mezclador', fuente: R('19 a 21'), montar: CTRL.mezcla, html: r`
      <p>Entran dos corrientes con distinta concentración en un tanque de volumen fijo \( V \) y bien agitado. Lo que sale tiene la <b>misma</b> concentración que el tanque:</p>
      <p>\[ V\,\dot C = f_1 C_1 + f_2 C_2 - (f_1+f_2)\,C \]</p>
      <h3>Dónde acaba</h3>
      <p>Con la derivada a cero queda la media, pesada por los caudales:</p>
      <p>\[ C(\infty) = \frac{f_1C_1+f_2C_2}{f_1+f_2} \]</p>
      <h3>Cuánto tarda</h3>
      <p>La constante de tiempo es \( V/(f_1+f_2) \): lo que se tarda en renovar el tanque.</p>`,
      confusion: 'Esto es un primer orden solo mientras los caudales estén quietos. Si cambias un caudal, multiplica a la concentración y el modelo deja de ser lineal.',
      comprueba: num('c39', 2, 'Entran 0,3 m³/s con concentración 0,1 y 0,1 m³/s con concentración 0,9. ¿Qué concentración final sale?', .3, '', () => (.03 + .09) / .4, '(0,3 · 0,1 + 0,1 · 0,9)/0,4 = 0,12/0,4 = 0,3.') },
    { id: 'act2-balances-calor', titulo: 'Un calentador', fuente: R('22 a 25'), montar: CTRL.calor, html: r`
      <p>Entra agua a \( T_1 \), una resistencia da un calor \( Q \) y sale agua a \( T \). Con el nivel constante, el caudal que entra es el que sale:</p>
      <p>\[ \rho A h\,C_p\,\dot T = \rho C_p f_1\,(T_1-T) + Q \]</p>
      <p>El primer término es el agua fría, que tira de la temperatura hacia abajo. El segundo, la resistencia.</p>
      <h3>Los dos números</h3>
      <p>\[ T(\infty) = T_1 + \frac{Q}{\rho C_p f_1} \qquad t_p = \frac{A h}{f_1} \]</p>
      <p>Si el nivel también cambia, hay que añadir el balance de masa. Son dos ecuaciones a la vez.</p>`,
      confusion: 'Más caudal enfría el tanque, pero también lo hace más rápido. Son dos efectos del mismo cambio.',
      comprueba: num('c40', 2, 'Un tanque recibe 5 L/s de agua a 12 ºC y 418 kW de calor. El agua necesita 4,18 kJ por litro y grado. ¿A qué temperatura acaba, en ºC?', 32, 'ºC', () => 12 + 418 / (4.18 * 5), '418/(4,18 · 5) = 20 ºC de subida. 12 + 20 = 32 ºC.') },
    { id: 'act2-balances-libertad', titulo: 'Los tres, contados', fuente: R('17, 20 y 24') + '. El reparto es una propuesta', html: r`
      <table><tr><th>Equipo</th><th>Variables</th><th>Ecuaciones</th><th>Libres</th></tr><tr><td>Depósito con dos entradas</td><td>h, f₁, f₂</td><td>1</td><td>2</td></tr><tr><td>Mezclador</td><td>C, C₁, f₁, f₂</td><td>1</td><td>3</td></tr><tr><td>Calentador</td><td>h, T, f₁, T₁, Q</td><td>2</td><td>3</td></tr></table>
      <p>En el mezclador, la segunda corriente es producto puro: su concentración vale 1 y no se cuenta.</p>
      <h3>Un reparto razonable</h3>
      <p>En el calentador se quiere controlar la temperatura. Lo natural es manejar el calor Q y dejar como perturbaciones el caudal y la temperatura de entrada, que vienen de otra parte de la planta.</p>
      <p>El reparto no es único: depende de dónde haya válvulas. Las diapositivas de alumnos dejan ese hueco en blanco.</p>`,
      comprueba: una('c41', 2, 'En el calentador, ¿por qué sale un grado de libertad más que en el depósito de dos entradas?', [['Suma dos variables y solo una ecuación.', 0], ['Porque el calor no se puede medir.', 'Que se mida o no no cambia la cuenta.'], ['Porque la densidad pasa a ser variable.', 'Sigue siendo constante.']], 'De 3 − 1 a 5 − 2: dos variables más y una ecuación más.') }
  ],
  cierre: ['Acumulación = entra − sale + se genera.', 'Mezclador: media pesada por caudales; tarda V entre el caudal total.', 'Calentador: sube Q entre lo que cuesta calentar el caudal.', 'En los dos, la constante de tiempo es volumen entre caudal.'] });
test('balances',
  num('q46', 2, 'Un mezclador de 6 m³ recibe 0,5 y 0,7 m³/s. ¿Cuál es su constante de tiempo, en s?', 5, 's', () => 6 / 1.2, 'Volumen entre caudal total: 6/(0,5 + 0,7) = 5 s.', R('19 a 21')),
  una('q47', 2, 'En un tanque agitado, ¿a qué temperatura sale el agua?', [['A la del tanque.', 0], ['A la de entrada.', 'Ya se ha mezclado con el resto.'], ['A la media entre la de entrada y la del tanque.', 'Si está bien agitado, todo el tanque está a la misma temperatura.']], 'Bien agitado quiere decir que cualquier punto es igual, también la salida.', R('22 a 25')),
  num('q48', 3, 'Quieres subir 25 ºC un caudal de 4 L/s de agua (4,18 kJ por litro y grado). ¿Qué potencia hace falta, en kW?', 418, 'kW', () => 4 * 4.18 * 25, 'Caudal por calor específico por salto: 4 · 4,18 · 25 = 418 kW.', R('22 a 25')),
  una('q49', 2, 'En un calentador a nivel constante duplicas el caudal. ¿Qué pasa con la subida de temperatura y con la constante de tiempo?', [['Las dos se reducen a la mitad.', 0], ['La subida se reduce y la constante no cambia.', 'El tanque se renueva el doble de rápido.'], ['Las dos se duplican.', 'El caudal divide en las dos fórmulas.']], 'Q/(ρ·Cp·f) y A·h/f: el caudal está abajo en las dos.', R('22 a 25')));

/* ---------- 13. Depósito ---------- */
L.push({ id: 'act2-deposito', titulo: 'El depósito y su equilibrio', minutos: 8, bloque: 'El proceso', fuente: R('27 a 32'),
  objetivo: 'Escribir la ecuación de un depósito con salida por un orificio y calcular su altura de equilibrio.',
  pasos: [
    { id: 'act2-deposito-ecuacion', titulo: 'Cuánta agua sale', fuente: R('17, 27 y 28'), html: r`
      <p>El agua sale por un orificio del fondo, empujada por el peso de la que tiene encima. La velocidad la da <b>Torricelli</b>: \( \sqrt{2gh} \). Por el área \( a \) del orificio:</p>
      <p>\[ f_s = a\sqrt{2gh} \]</p>
      <p>Se mete en el balance y queda la ecuación del depósito:</p>
      <p>\[ A\,\dot h = f_e - a\sqrt{2gh} \]</p>
      <h3>No es lineal</h3>
      <p>Con el cuádruple de nivel sale solo el <b>doble</b> de agua. La raíz es lo que impide sacar directamente una función de transferencia.</p>`,
      confusion: 'A mayúscula es la sección del depósito. a minúscula, la del orificio. Cambiarlas es el error de cuentas más fácil del tema.',
      comprueba: num('c42', 1, 'Un depósito tiene 1,25 m de agua y un orificio de 0,02 m². Con g = 9,81, ¿qué caudal sale, en m³/s?', .099, 'm³/s', () => .02 * Math.sqrt(2 * 9.81 * 1.25), '√(2 · 9,81 · 1,25) = 4,95 m/s. Por 0,02 m²: 0,099 m³/s.', '', { tol: .02 }) },
    { id: 'act2-deposito-pe', titulo: 'La altura de equilibrio', fuente: R('29 a 32'), montar: CTRL.equilibrio, html: r`
      <p>En equilibrio el nivel no se mueve: \( \dot h = 0 \). Entonces sale lo mismo que entra:</p>
      <p>\[ f_{e0} = a\sqrt{2g h_0} \quad\Rightarrow\quad h_0 = \frac{f_{e0}^2}{2g\,a^2} \]</p>
      <h3>El depósito de las próximas lecciones</h3>
      <p>Orificio de 0,25 m², sección de 2 m² y un caudal de 1,2 m³/s:</p>
      <p>\[ h_0 = \frac{1{,}2^2}{2\cdot 9{,}81\cdot 0{,}25^2} = 1{,}174\ \text{m} \]</p>
      <p>La sección A no aparece. Un depósito más ancho tarda más, pero se para a la misma altura.</p>`,
      confusion: 'Doble caudal no es doble altura, sino cuatro veces más. El caudal va al cuadrado.',
      comprueba: num('c43', 2, 'Con g = 9,81, un orificio de 0,1 m² y un caudal de 0,4 m³/s, ¿cuál es la altura de equilibrio, en m?', .815, 'm', () => h0(.4, .1), '0,4²/(2 · 9,81 · 0,1²) = 0,16/0,1962 = 0,815 m.') },
    { id: 'act2-deposito-solo', titulo: 'Por qué se para solo', fuente: R('29 a 32'), html: r`
      <p>Si entra más de lo que sale, el nivel sube. Pero al subir, sale más. Las dos cantidades se acercan hasta igualarse:</p>
      ${CTRL.cruce}
      <p>A la izquierda del cruce sobra agua y el nivel sube. A la derecha falta y baja. Empiece donde empiece, acaba en \( h_0 \): el equilibrio es <b>estable</b>.</p>
      <h3>No todos los depósitos son así</h3>
      <p>Si el agua se saca con una bomba de caudal fijo, la salida no depende del nivel. No hay cruce: el depósito se llena o se vacía sin parar.</p>`,
      comprueba: una('c44', 2, 'Un depósito está por encima de su altura de equilibrio. ¿Qué pasa?', [['Baja, porque sale más de lo que entra.', 0], ['Sube, porque sigue entrando agua.', 'Entra, pero sale más.'], ['Se queda donde está.', 'Solo se queda quieto en la altura de equilibrio.']], 'Con más nivel, más caudal de salida.') }
  ],
  cierre: ['Sale a·√(2gh).', 'Balance: A por la velocidad del nivel = entra − sale.', 'Equilibrio: h0 = fe0²/(2·g·a²).', 'La sección A cambia el tiempo, no la altura final.'] });
test('deposito',
  una('q50', 2, 'Duplicas la sección A de un depósito con orificio. ¿Qué pasa?', [['Tarda más y acaba en la misma altura.', 0], ['Acaba a la mitad de altura.', 'La altura final depende del caudal y del orificio.'], ['Tarda lo mismo y sube más.', 'Hay más volumen que llenar con el mismo caudal.']], 'A multiplica a la derivada y no aparece en h0.', R('29 a 32')),
  num('q51', 2, 'Un depósito se equilibra a 0,5 m con 0,6 m³/s. ¿A qué altura se equilibra con 0,9 m³/s, en m?', 1.125, 'm', () => .5 * 1.5 ** 2, 'El caudal es 1,5 veces mayor y la altura, 1,5² = 2,25 veces: 0,5 · 2,25 = 1,125 m.', R('29 a 32')),
  num('q52', 3, 'Con g = 9,81, quieres 2 m de agua con un caudal de 0,5 m³/s. ¿Qué área de orificio necesitas, en m²?', .0798, 'm²', () => .5 / Math.sqrt(2 * 9.81 * 2), 'a = 0,5/√(39,24) = 0,5/6,264 = 0,0798 m².', R('29 a 32')),
  una('q53', 2, 'Se atasca la mitad del orificio y sigue entrando el mismo caudal. ¿Qué altura alcanza?', [['Cuatro veces la de antes.', 0], ['El doble de la de antes.', 'El área va al cuadrado.'], ['La misma, porque entra lo mismo.', 'Con menos orificio hace falta más nivel para que salga igual.']], 'h0 depende de 1/a². Con la mitad de a, cuatro veces más.', R('29 a 32')));

/* ---------- 14. Linealizar ---------- */
L.push({ id: 'act2-lineal', titulo: 'Linealizar el depósito', minutos: 11, bloque: 'El proceso', fuente: R('34 a 48'),
  objetivo: 'Deducir la función de transferencia de un depósito y saber cuánto se equivoca.',
  pasos: [
    { id: 'act2-lineal-tangente', titulo: 'Cambiar la raíz por una recta', fuente: R('34 a 36'), html: r`
      <p>El único término que molesta es la raíz. Se cambia por su tangente en \( h_0 \). La pendiente es la derivada de \( a\sqrt{2gh} \):</p>
      <p>\[ c = \left.\frac{d f_s}{dh}\right|_{h_0} = \frac{a\sqrt{2g}}{2\sqrt{h_0}} \]</p>
      <p>Y cerca del equilibrio:</p>
      <p>\[ f_s \approx f_{s0} + c\,\Delta h \]</p>
      <h3>Qué significa c</h3>
      <p>Es cuánto caudal de más sale por cada metro que sube el nivel. En nuestro depósito, con \( h_0 = 1{,}174 \) m, vale <b>0,511</b> m³/s por metro.</p>`,
      confusion: 'Se deriva respecto a h, no respecto al tiempo. Es la pendiente de la curva del caudal, dibujada contra el nivel.',
      comprueba: num('c45', 2, r`Con \( a = 0{,}1 \) m², \( h_0 = 0{,}815 \) m y g = 9,81, ¿cuánto vale c?`, .245, '', () => lin(.4, .1, 1).c, 'c = 0,1 · 4,429/(2 · 0,903) = 0,245.', '', { tol: .02 }) },
    { id: 'act2-lineal-g', titulo: 'La función de transferencia', fuente: R('37 y 41 a 47'), html: r`
      <ol><li><b>Balance con la recta.</b> \( A\,\dot h = f_e - f_{s0} - c\,\Delta h \)</li><li><b>Resta el equilibrio.</b> Allí \( f_{e0} = f_{s0} \), y queda \( A\,\Delta\dot h = \Delta f_e - c\,\Delta h \)</li><li><b>Laplace.</b> \( (A s + c)\,\Delta H = \Delta F_e \)</li><li><b>Divide</b> arriba y abajo entre c.</li></ol>
      <p>\[ \frac{\Delta H(s)}{\Delta F_e(s)} = \frac{k}{t\,s+1} \qquad k = \frac1c \qquad t = \frac{A}{c} \]</p>
      <h3>Un atajo para las cuentas</h3>
      <p>Operando, la ganancia queda \( k = 2h_0/f_{e0} \), y la constante de tiempo, \( t = A\,k \). En nuestro depósito:</p>
      <p>\[ k = \frac{2\cdot1{,}174}{1{,}2} = 1{,}957 \qquad t = 2\cdot1{,}957 = 3{,}91\ \text{s} \]</p>
      <p>Tarda unos 12 s en asentarse: tres constantes de tiempo.</p>`,
      confusion: 'k no es la altura final. Es lo que sube el nivel por cada m³/s de más. La altura final es h₀ + k por el escalón.',
      comprueba: num('c46', 2, 'Un depósito de 5 m² está en equilibrio a 0,9 m con 0,6 m³/s. ¿Cuál es su constante de tiempo, en s?', 15, 's', () => 5 * 2 * .9 / .6, 'k = 2 · 0,9/0,6 = 3. t = 5 · 3 = 15 s.') },
    { id: 'act2-lineal-comparar', titulo: 'El modelo contra la planta', fuente: R('36 y 45 a 47'), montar: CTRL.comparar, html: r`
      <p>Sube el caudal un 10 % y las dos curvas casi coinciden. Súbelo un 50 % y el modelo se queda corto.</p>
      <h3>Por qué se queda corto</h3>
      <p>La altura final crece con el <b>cuadrado</b> del caudal: esa curva se dobla hacia arriba. La recta tangente va siempre por debajo, tanto si subes como si bajas el caudal.</p>
      <table><tr><th>Caudal</th><th>Planta</th><th>Modelo</th><th>Error</th></tr><tr><td>+10 %</td><td>1,421 m</td><td>1,409 m</td><td>0,8 %</td></tr><tr><td>+30 %</td><td>1,985 m</td><td>1,879 m</td><td>5,3 %</td></tr><tr><td>+100 %</td><td>4,697 m</td><td>3,523 m</td><td>25 %</td></tr></table>`,
      confusion: 'También cambia la rapidez. Lejos del equilibrio, la planta tiene otra constante de tiempo, porque c depende de la altura.',
      comprueba: una('c47', 2, 'Bajas el caudal un 40 %. ¿Dónde acaba el modelo lineal respecto a la planta?', [['Por debajo de la planta.', 0], ['Por encima de la planta.', 'La tangente de una curva que se dobla hacia arriba va por debajo a los dos lados.'], ['En el mismo sitio.', 'Un 40 % está lejos del margen del 10 %.']], 'Planta: 0,36 de h₀. Modelo: 1 − 0,8 = 0,20 de h₀.') },
    { id: 'act2-lineal-salida', titulo: '¿Nivel o caudal?', fuente: R(48), montar: CTRL.dosSalidas, html: r`
      <p>A veces lo que importa no es el nivel, sino el agua que sale, porque alimenta a otro equipo. Como \( \Delta f_s = c\,\Delta h \) y \( k = 1/c \):</p>
      <p>\[ \frac{\Delta F_s(s)}{\Delta F_e(s)} = \frac{1}{t\,s+1} \]</p>
      <h3>Qué cambia y qué no</h3>
      <p>La constante de tiempo es la misma. La ganancia pasa a ser <b>1</b>: al final sale todo lo que entra.</p>
      <p>Por eso con el caudal el valor final del modelo es exacto, aunque el escalón sea grande. Lo que falla es el camino.</p>`,
      comprueba: num('c48', 1, r`Un depósito tiene \( k = 3 \) y \( t = 15 \) s. El caudal de entrada sube 0,2 m³/s. ¿Cuánto sube al final el caudal de salida, en m³/s?`, .2, 'm³/s', () => .2, 'La ganancia de caudal a caudal es 1. El 3 es para el nivel.') },
    { id: 'act2-lineal-receta', titulo: 'La receta para cualquier planta', fuente: R('34 a 44') + '. El ejemplo es propio', html: r`
      <p>El depósito es solo un caso. Con otra ecuación se hace lo mismo. Un barco de 8.000 kg avanza con un empuje \( f \) y el agua lo frena con el cuadrado de la velocidad:</p>
      <p>\[ 8000\,\dot v = f - 120\,v^2 \]</p>
      <ol><li><b>Equilibrio.</b> A 5 m/s: \( f_0 = 120\cdot 5^2 = 3000 \) N.</li><li><b>Deriva cada término</b> en el equilibrio. El freno: \( 2\cdot120\cdot5 = 1200 \). El empuje: 1.</li><li><b>Incrementos.</b> \( 8000\,\Delta\dot v = \Delta f - 1200\,\Delta v \)</li><li><b>Laplace y forma estándar.</b> Divide entre 1.200:</li></ol>
      <p>\[ \frac{\Delta V}{\Delta F} = \frac{1/1200}{6{,}67\,s+1} \]</p>
      <h3>Con dos ecuaciones</h3>
      <p>Si el motor tiene la suya, linealiza cada una por separado y multiplica las dos funciones.</p>`,
      confusion: 'Un término que ya es lineal no necesita derivada: su coeficiente pasa tal cual. Una constante desaparece al restar el equilibrio.',
      comprueba: num('c64', 2, r`Una planta cumple \( 6\,\dot y = u - 0{,}5\,y^3 \). Linealiza en \( y_0 = 2 \). ¿Cuál es la constante de tiempo, en s?`, 1, 's', () => 6 / (1.5 * 4), 'La derivada de 0,5·y³ es 1,5·y² = 6. La constante de tiempo es 6/6 = 1 s.') }
  ],
  cierre: ['c es la pendiente de la salida en el equilibrio.', 'Nivel: k = 1/c = 2·h0/fe0 y t = A/c.', 'El modelo lineal se queda por debajo del nivel real.', 'De caudal a caudal la ganancia es 1.'] });
test('lineal',
  num('q54', 2, 'Un depósito está en equilibrio a 1,6 m con 0,8 m³/s. El caudal sube 0,05 m³/s. ¿Qué nivel final predice el modelo lineal, en m?', 1.8, 'm', () => 1.6 + 2 * 1.6 / .8 * .05, 'k = 2 · 1,6/0,8 = 4. 1,6 + 4 · 0,05 = 1,8 m.', R('41 a 47')),
  num('q55', 3, 'Mismo depósito: 1,6 m con 0,8 m³/s. ¿Qué nivel real alcanza con 0,85 m³/s, en m?', 1.806, 'm', () => 1.6 * (.85 / .8) ** 2, 'La altura va con el cuadrado del caudal: 1,6 · (0,85/0,8)² = 1,806 m.', R('29 a 47')),
  una('q56', 2, 'Linealizas el mismo depósito con más caudal de equilibrio. ¿Cómo sale la ganancia del nivel?', [['Mayor.', 0], ['Menor.', 'Con más altura, la raíz es más plana y hace falta subir más.'], ['Igual: es el mismo depósito.', 'La ganancia depende del punto donde linealizas.']], 'k = fe0/(g·a²): crece con el caudal de equilibrio.', R('41 a 47')),
  una('q57', 2, '¿Qué se hace después de linealizar y antes de aplicar Laplace?', [['Restar el equilibrio para quedarse con incrementos.', 0], ['Sumar el equilibrio a la entrada.', 'Se suma al final, a la salida del modelo.'], ['Poner s = 0.', 'Eso da el valor final y necesita tener ya la función.']], 'Con incrementos se parte de cero y el término constante desaparece.', R('34 a 41')),
  una('q58', 3, r`Un depósito de sección A tiene la función \( \dfrac{2}{8s+1} \) de caudal a nivel. ¿Cuánto vale A?`, [['4 m²', 0], ['16 m²', 'Has multiplicado. t = A·k.'], ['0,25 m²', 'Está invertido: A = t/k.']], 'De t = A·k se despeja A = t/k = 8/2 = 4 m².', R('41 a 47')));

/* ---------- 15. Cascada ---------- */
L.push({ id: 'act2-cascada', titulo: 'Depósitos en cascada y bomba', minutos: 9, bloque: 'El proceso', fuente: R('50 a 53'),
  objetivo: 'Unir dos depósitos, reconocer la forma en S de su respuesta y añadir una bomba como perturbación.',
  pasos: [
    { id: 'act2-cascada-dos', titulo: 'Uno alimenta al otro', fuente: R('50 y 51'), montar: CTRL.cascada, html: r`
      <p>El agua que sale del primer depósito entra en el segundo. Del primero interesa el <b>caudal</b>; del segundo, el <b>nivel</b>:</p>
      <p>\[ \frac{\Delta H_2}{\Delta F_e} = \frac{1}{t_1 s+1}\cdot\frac{k_2}{t_2 s+1} \]</p>
      <h3>El orden de trabajo</h3>
      <ol><li>Calcula el equilibrio de los dos. En reposo pasa el mismo caudal por ambos.</li><li>Linealiza cada uno en su altura.</li><li>Multiplica: caudal del primero por nivel del segundo.</li></ol>`,
      confusion: 'La ganancia del primer depósito es 1, no k₁. Al segundo le llega caudal, no altura.',
      comprueba: una('c49', 2, r`El primer depósito tiene \( k_1 = 2 \) y \( t_1 = 4 \) s. El segundo, \( k_2 = 3 \) y \( t_2 = 9 \) s. ¿Cuál es la ganancia de la entrada al segundo nivel?`, [['3', 0], ['6', 'Has usado k₁, que da el nivel del primero. Al segundo le llega caudal.'], ['5', 'Las ganancias en serie no se suman.']], 'El primero, de caudal a caudal, tiene ganancia 1. Total: 1 · 3 = 3.') },
    { id: 'act2-cascada-forma', titulo: 'La forma en S', fuente: R(53), html: r`
      <p>Dos primeros órdenes en serie hacen un <b>segundo orden</b>. Como cada uno es un depósito, los polos son reales y la respuesta no oscila.</p>
      ${CTRL.graf('Uno y dos depósitos ante el mismo escalón', { x: [0, 30, 't (s)'], y: [0, 1.1, 'parte del camino'], s: [['a', Array.from({ length: 121 }, (_, i) => [i / 4, sube(i / 4, 6)])], ['n', CTRL.cadena([6, 3], 1, 0, 1, 0, 30, 240)]] }, [['Uno solo, de 6 s', 'a'], ['Dos seguidos, de 3 y 6 s', 'n']])}
      <p>La diferencia está al principio. Uno solo arranca con toda su pendiente. Con dos, la salida empieza plana, porque el segundo espera a que el primero suelte más agua.</p>
      <h3>Se parece a un PORP</h3>
      <p>Ese arranque lento recuerda a un retardo. Por eso una cascada se puede aproximar por un PORP. Es lo que se hace en la identificación.</p>`,
      confusion: 'La cascada no tiene un retardo de verdad: el nivel empieza a moverse enseguida, pero tan poco que no se aprecia.',
      comprueba: una('c50', 1, '¿En qué se nota que hay dos depósitos en serie y no uno?', [['En que la respuesta arranca plana.', 0], ['En que oscila antes de pararse.', 'Dos depósitos con salida libre no oscilan.'], ['En que nunca se para.', 'Los dos tienen su equilibrio.']], 'Con dos, la pendiente inicial es cero.') },
    { id: 'act2-cascada-bomba', titulo: 'Una bomba que molesta', fuente: R(52), montar: CTRL.bomba, html: r`
      <p>Alguien saca agua del primer depósito con una bomba de caudal \( f_b \). Aparece un término más en su balance:</p>
      <p>\[ A_1\,\dot h_1 = f_e - f_b - a_1\sqrt{2g h_1} \]</p>
      <p>Para el depósito, quitar 0,1 con la bomba es igual que dejar de meter 0,1. Así que la bomba usa la <b>misma</b> función de transferencia, con signo menos:</p>
      <p>\[ \Delta H_2 = \frac{k_2}{(t_1s+1)(t_2s+1)}\,(\Delta F_e - \Delta F_b) \]</p>
      <p>La bomba es una perturbación. Si la bomba ya estaba en marcha en el equilibrio, su caudal cuenta también para calcular las alturas.</p>`,
      confusion: 'Si la bomba saca del segundo depósito, no pasa por el primero: su función es solo k₂/(t₂s + 1), con signo menos.',
      comprueba: num('c51', 2, r`En una cascada con \( k_2 = 2{,}5 \), la entrada sube 0,1 m³/s y una bomba saca 0,16 del primer depósito. ¿Cuánto cambia el segundo nivel al final, en m?`, -.15, 'm', () => 2.5 * (.1 - .16), '2,5 · (0,1 − 0,16) = −0,15 m: baja.') }
  ],
  cierre: ['En cascada: caudal del primero por nivel del segundo.', 'Respuesta en S, sin oscilar.', 'Se puede aproximar por un PORP.', 'Una bomba que saca agua entra con signo menos.'] });
test('cascada',
  num('q59', 2, 'Por dos depósitos en serie pasan 0,5 m³/s en equilibrio. El segundo está a 0,8 m. ¿Cuál es la ganancia de la entrada al segundo nivel?', 3.2, '', () => 2 * .8 / .5, 'La del primero, de caudal a caudal, es 1. La del segundo, 2 · 0,8/0,5 = 3,2.', R('50 y 51')),
  una('q60', 2, 'Cambias el orificio del primer depósito de una cascada. ¿Cambia la altura de equilibrio del segundo?', [['No: le sigue llegando el mismo caudal.', 0], ['Sí, porque cambia la del primero.', 'Cambia la del primero, pero no el caudal que lo atraviesa.'], ['Sí, sube si el orificio es mayor.', 'Más orificio baja el primer nivel hasta que sale lo mismo que entra.']], 'En equilibrio, por los dos pasa el caudal de entrada.', R('50 y 51')),
  una('q61', 3, r`En una cascada \( t_1 = 2 \) s y \( t_2 = 20 \) s. ¿Se puede simplificar?`, [['Sí: basta con el segundo depósito.', 0], ['Sí: basta con el primero.', 'El lento es el que manda.'], ['No: los depósitos nunca se simplifican.', 'La regla de las 6 veces vale para cualquier primer orden.']], '20/2 = 10, más de 6 veces. La ganancia del primero es 1, así que no se pierde nada.', I('25 a 28') + '; ' + R('50 a 53')),
  una('q62', 2, 'Una bomba saca agua del segundo depósito de una cascada. ¿Qué le pasa al primero?', [['Nada: está aguas arriba.', 0], ['Baja, pero menos que el segundo.', 'Su salida cae libre y no depende del nivel del segundo.'], ['Sube para compensar.', 'Nada le avisa de lo que pasa abajo.']], 'El primero solo depende de lo que le entra y de su propio nivel.', R('50 a 52')));

/* ---------- 16. Identificar con el 63 % ---------- */
const PORPPDF = 'Modelo PORP e identificación';
L.push({ id: 'act2-id63', titulo: 'Identificar con el 63 %', minutos: 9, bloque: 'Identificación', fuente: R('55 a 58') + '; ' + PORPPDF,
  objetivo: 'Preparar un ensayo con escalón y sacar de su curva el modelo de una planta.',
  pasos: [
    { id: 'act2-id63-ensayo', titulo: 'El ensayo', fuente: R('55 y 56') + '; ' + PORPPDF, html: r`
      <p>Cuando no conoces las ecuaciones, le preguntas a la planta. Se hace así:</p>
      <ol><li>Lleva la planta a su punto de equilibrio y espera a que <b>no se mueva</b>.</li><li>Cambia la entrada de golpe un tamaño conocido.</li><li>No toques nada y registra la salida hasta que <b>se pare otra vez</b>.</li><li>Mide en la curva y escribe el modelo.</li></ol>
      <h3>Qué tamaño de escalón</h3>
      <p>Pequeño, para no salir de la zona lineal. Pero no tanto que el cambio se confunda con las oscilaciones de la medida.</p>
      <h3>La curva estática</h3>
      <p>Si repites el ensayo con varias entradas y dibujas dónde acaba cada una, sale la <b>característica estática</b>. Su pendiente en el punto de trabajo es la ganancia.</p>`,
      confusion: 'Sin saber cuánto ha cambiado la entrada no hay ganancia. Una curva de salida sola no basta.',
      comprueba: una('c52', 1, 'Das un escalón cuando la temperatura todavía estaba subiendo por su cuenta. ¿Qué pasa con el ensayo?', [['No sirve: mezcla dos cambios.', 0], ['Sirve si restas el valor inicial.', 'El valor inicial no era estable: habría seguido cambiando sin tu escalón.'], ['Sirve para la ganancia, pero no para el tiempo.', 'Tampoco sabes cuánto del cambio se debe a tu escalón.']], 'Hay que partir de un equilibrio.') },
    { id: 'act2-id63-medir', titulo: 'Mide tú la curva', fuente: R('56 a 58'), montar: CTRL.mide63, html: r`
      <p>Si la curva empieza a moverse en cuanto das el escalón, no hay retardo. Bastan dos números:</p>
      <p>\[ k = \frac{y_\infty-y_0}{\Delta u} \qquad t = t_{63} \]</p>
      <p>Mueve el punto por la curva hasta el 63 % del camino. Luego superpón tu modelo y mira si encaja.</p>
      <h3>Compruébalo con la teoría</h3>
      <p>Es nuestro depósito, con un 10 % más de caudal. El modelo de la ecuación decía 1,96 y 3,9 s. El ensayo da 2,06 y 4,2 s. No son iguales porque la planta no es del todo lineal.</p>`,
      comprueba: num('c53', 2, 'La entrada sube 0,5 y la salida pasa de 12 a 18. ¿Cuál es la ganancia?', 12, '', () => 6 / .5, 'Cambio de salida entre cambio de entrada: (18 − 12)/0,5 = 12.') },
    { id: 'act2-id63-cuentas', titulo: 'Los tres fallos de siempre', fuente: R('56 a 58'), html: r`
      <table><tr><th>Fallo</th><th>Cómo se hace</th></tr><tr><td>63 % del valor final</td><td>63 % del <b>cambio</b>, más el valor inicial</td></tr><tr><td>Ganancia con el valor final</td><td>Cambio de salida entre cambio de entrada</td></tr><tr><td>Tiempo leído en el eje</td><td>Tiempo contado desde el escalón</td></tr></table>
      <h3>El tercero, con números</h3>
      <p>En una simulación el escalón se da a los 50 s y la curva llega al 63 % a los 72 s. La constante de tiempo es 22 s, no 72.</p>
      <h3>Si la curva baja</h3>
      <p>Todo sigue igual. De 80 a 60, el 63 % está en 80 − 0,63 · 20 = 67,4. Y si la entrada también había bajado, la ganancia sale positiva.</p>`,
      comprueba: num('c54', 2, 'El escalón se da a los 20 s. La salida baja de 50 a 40 y pasa por 43,7 a los 35 s. ¿Cuál es la constante de tiempo, en s, si no hay retardo?', 15, 's', () => 35 - 20, '50 − 0,63 · 10 = 43,7: es el punto del 63 %. 35 − 20 = 15 s.') }
  ],
  cierre: ['Parte de un equilibrio, da un escalón conocido y espera a que se pare.', 'Ganancia: cambio entre cambio.', '63 % del cambio, sumado al valor inicial.', 'El tiempo se cuenta desde el escalón.'] });
test('id63',
  num('q63', 2, 'Una salida pasa de 200 a 260. ¿En qué valor buscas el 63 %?', 237.8, '', () => 200 + .63 * 60, 'Valor inicial más el 63 % del cambio: 200 + 0,63 · 60 = 237,8.', R('56 a 58')),
  una('q64', 2, 'Paras el registro cuando la salida aún subía despacio. ¿Qué error cometes?', [['Ganancia y constante de tiempo salen pequeñas.', 0], ['La ganancia sale grande.', 'Has tomado un valor final menor que el real.'], ['Ninguno: el 63 % ya había pasado.', 'El 63 % se calcula con el valor final, que no conoces.']], 'El valor final aparente es menor. El 63 % queda más bajo y se alcanza antes.', R('55 a 58')),
  num('q65', 2, 'La característica estática pasa por (30 %, 1,2 m) y (34 %, 1,5 m). ¿Qué ganancia hay entre los dos puntos, en m por cada 1 %?', .075, '', () => .3 / 4, '0,3 m/4 puntos = 0,075 m por punto.', PORPPDF),
  una('q66', 2, 'Identificas una planta con un escalón pequeño y luego con uno muy grande. Las ganancias no coinciden. ¿Por qué?', [['La planta no es lineal.', 0], ['Has medido mal: la ganancia no puede cambiar.', 'En una planta no lineal cambia con el punto de trabajo.'], ['El retardo es distinto en cada ensayo.', 'El retardo no afecta a la ganancia.']], 'Con un escalón grande te sales de la zona donde vale la recta.', R('55 a 58')));

/* ---------- 17. Tangente ---------- */
L.push({ id: 'act2-tangente', titulo: 'Curvas en S: la tangente', minutos: 9, bloque: 'Identificación', fuente: R('59 a 62') + '; ' + PORPPDF,
  objetivo: 'Sacar un PORP de una curva en S y saber qué método toca en cada caso.',
  pasos: [
    { id: 'act2-tangente-retardo', titulo: 'La tangente da el retardo', fuente: R('59 a 61') + '; ' + PORPPDF, montar: CTRL.tangente, html: r`
      <p>En una curva en S no se ve dónde termina el retardo. Se usa una recta para decidirlo:</p>
      <ol><li>Busca el punto donde la curva sube <b>más deprisa</b>: el de inflexión.</li><li>Dibuja ahí la tangente.</li><li>Mira dónde corta al <b>nivel inicial</b>. Ese instante es \( T \).</li><li>Lee \( t_{63} \) en la curva y resta: \( t_p = t_{63} - T \).</li></ol>
      <h3>Para qué no se usa</h3>
      <p>La tangente solo da el retardo. La constante de tiempo sale del 63 %. Alargar la recta hasta el valor final da un tiempo distinto y no es el método de clase.</p>`,
      confusion: 'La tangente corta al nivel inicial, que no siempre es el cero del eje. Si la salida empieza en 20 ºC, se corta con la línea de 20 ºC.',
      comprueba: num('c55', 2, 'En una curva en S, la tangente corta al nivel inicial a los 4 s y el 63 % se alcanza a los 19 s. ¿Cuál es la constante de tiempo, en s?', 15, 's', () => 19 - 4, 'La tangente da el retardo, 4 s. Se resta: 19 − 4 = 15 s.') },
    { id: 'act2-tangente-forma', titulo: 'Qué método toca', fuente: R('55 a 62'), html: r`
      ${CTRL.formas}
      <table><tr><th>Forma</th><th>Qué haces</th></tr><tr><td>Sube al instante</td><td>Solo el 63 %. Sin retardo</td></tr><tr><td>Espera y sube de golpe</td><td>Lees el retardo y restas del 63 %</td></tr><tr><td>En forma de S</td><td>Tangente y 63 %</td></tr><tr><td>Oscila o no se para</td><td>No es un PORP</td></tr></table>
      <p>Mira la forma antes de coger la regla. Un primer orden no se pasa de su valor final. Si la curva se pasa y vuelve, hace falta al menos un segundo orden.</p>`,
      comprueba: una('c56', 1, 'Una salida supera su valor final, baja y se asienta. ¿Puedes describirla con un PORP?', [['No: un PORP nunca se pasa.', 0], ['Sí, con una tangente en el pico.', 'En el pico la tangente es horizontal: no corta al nivel inicial.'], ['Sí, si no miras el pico.', 'El pico es parte de la respuesta y el modelo no lo daría.']], 'La exponencial del primer orden se acerca al final siempre por el mismo lado.') },
    { id: 'act2-tangente-practica', titulo: 'Practica con cuatro ensayos', fuente: R('55 a 62'), montar: CTRL.practica, html: r`
      <p>Las cuatro curvas son nuevas. Para cada una:</p>
      <ol><li>Di qué forma tiene.</li><li>Calcula la ganancia, con su signo.</li><li>Decide el retardo.</li><li>Busca el 63 % y resta.</li></ol>
      <p>Escribe tus números antes de mirar las medidas. Un error de un segundo al leer es normal; uno de cinco, no.</p>
      <h3>Comprueba siempre</h3>
      <p>Dibuja el modelo encima del ensayo. Si coincide al principio, en medio y al final, está bien. Si solo coincide al final, falla algún tiempo.</p>`,
      comprueba: una('c57', 2, 'Tu modelo acaba donde el ensayo, pero siempre va adelantado los mismos segundos. ¿Qué cambias?', [['El retardo.', 0], ['La ganancia.', 'El valor final ya coincide.'], ['La constante de tiempo.', 'Cambiaría la inclinación, y aquí la forma es la misma.']], 'La forma es buena y está corrida en el tiempo: falta retardo.') }
  ],
  cierre: ['Tangente en el punto de más pendiente. Corta al nivel inicial en T.', 'La constante de tiempo sale de t63 − T.', 'Primero la forma, luego el método.', 'Comprueba dibujando el modelo sobre el ensayo.'] });
test('tangente',
  num('q67', 3, 'La curva pasa de 10 a 30. En su punto más inclinado, a los 9 s, vale 16 y sube 1,5 por segundo. ¿Qué retardo da la tangente, en s?', 5, 's', () => 9 - 6 / 1.5, 'Desde 16 hasta 10 hay 6, que a 1,5 por segundo son 4 s. 9 − 4 = 5 s.', R('59 a 61')),
  una('q68', 2, '¿En qué punto se dibuja la tangente?', [['Donde la curva sube más deprisa.', 0], ['En el 63 %.', 'Ese punto sirve para la constante de tiempo.'], ['Al empezar el escalón.', 'En una curva en S ahí es casi plana.']], 'Es el punto de inflexión, el de más pendiente.', R('59 a 61')),
  una('q69', 2, 'Una curva sube al instante, sin zona plana. Aun así dibujas la tangente inicial. ¿Qué retardo te da?', [['Cero.', 0], ['La constante de tiempo.', 'Eso sería el corte con el valor final.'], ['El 63 % de la constante.', 'La tangente corta al nivel inicial justo donde empieza.']], 'La mayor pendiente está al principio. La recta sale del propio punto inicial.', R('55 a 61')),
  num('q70', 2, 'Escalón de −3. La salida pasa de 45 a 39, el retardo es 6 s y el 63 % se alcanza a los 26 s. ¿Cuál es la constante de tiempo, en s?', 20, 's', () => 26 - 6, '26 − 6 = 20 s. La ganancia es −6/−3 = 2.', R('55 a 61')));

/* ---------- 18. Simulink ---------- */
const S = 'Ejemplos de Simulink del Tema 2';
L.push({ id: 'act2-simulink', titulo: 'Del papel a Simulink', minutos: 10, bloque: 'Simulink', fuente: S + '; ' + R('31, 32 y 45 a 47'),
  objetivo: 'Dibujar la ecuación de un depósito con bloques y comparar la planta con su modelo lineal.',
  pasos: [
    { id: 'act2-simulink-ecuacion', titulo: 'El diagrama es la ecuación', fuente: S + '; ' + R('31 y 32'), montar: CTRL.simulink, html: r`
      <p>Simulink no pide resolver la ecuación. Pide <b>dibujarla</b>. El truco es despejar la derivada y empezar por el integrador:</p>
      <p>\[ \dot h = \frac{1}{A}\left(f_e - a\sqrt{2gh}\right) \]</p>
      <ol><li>Pon un <b>Integrator</b>. Le entra la derivada y sale el nivel.</li><li>Construye lo que entra: una resta y un producto por 1/A.</li><li>Saca un cable del nivel, calcula el caudal de salida y devuélvelo a la resta.</li></ol>
      <p>Hay tantos integradores como derivadas. Dos depósitos, dos integradores.</p>`,
      confusion: 'Que el nivel vuelva a la entrada no es un lazo de control. Es la propia física: el caudal de salida depende del nivel.',
      comprueba: una('c58', 1, '¿Qué señal entra en el integrador del depósito?', [['La velocidad del nivel.', 0], ['El nivel.', 'El nivel es lo que sale.'], ['El caudal de entrada, sin más.', 'Falta restar lo que sale y dividir entre A.']], 'Integrar la derivada del nivel da el nivel.') },
    { id: 'act2-simulink-inicial', titulo: 'Desde dónde empieza', fuente: S + '; ' + R('31, 32 y 45 a 47'), montar: CTRL.arranque, html: r`
      <p>El integrador necesita saber con cuánta agua empieza: es su <b>Initial condition</b>. Ahí se escribe \( h_0 \).</p>
      <p>Si se deja en 0, el depósito empieza vacío y se llena mientras tú crees que mides la respuesta al escalón.</p>
      <h3>El escalón</h3>
      <p>El bloque <b>Step</b> lleva tres datos: cuándo salta, cuánto vale antes y cuánto vale después. En la planta no lineal son caudales completos: de 1,2 a 1,32.</p>
      <p>Hazlo saltar a los 10 s, no a los 0. Así ves un tramo plano antes y sabes que partías del equilibrio.</p>`,
      comprueba: una('c59', 2, 'Antes del escalón, el Scope muestra el nivel subiendo. ¿Qué revisas primero?', [['La condición inicial del integrador.', 0], ['La función de transferencia.', 'La planta no lineal no la usa.'], ['El tamaño del escalón.', 'Todavía no ha saltado.']], 'La planta no ha empezado en su equilibrio.') },
    { id: 'act2-simulink-lineal', titulo: 'El modelo lineal, al lado', fuente: S + '; ' + R('45 a 47'), montar: CTRL.cruzadas, html: r`
      <p>El bloque <b>Transfer Fcn</b> pide los coeficientes: numerador <code>[1.957]</code> y denominador <code>[3.914 1]</code>. El 1 del final es obligatorio.</p>
      <h3>Dónde va el equilibrio</h3>
      <div class="esquema"><div class="tono-n"><b>Planta no lineal</b><strong>Caudal completo</strong><p>Entra 1,32. El equilibrio va en la condición inicial.</p></div><div class="tono-p"><b>Modelo lineal</b><strong>Solo el cambio</strong><p>Entra 0,12. El equilibrio se suma a la salida.</p></div></div>
      <p>A cada salida, la suya: al nivel se le suma \( h_0 \); al caudal, \( f_0 \). En el simulador están mal puestas. Arréglalo.</p>`,
      confusion: 'Sumar h₀ a la entrada del modelo lineal no vale. Pasaría por la función de transferencia como si fuera caudal.',
      comprueba: una('c60', 2, 'La curva lineal y la de la planta tienen la misma forma, pero están separadas desde t = 0. ¿Qué falla?', [['La constante de equilibrio de la salida.', 0], ['La constante de tiempo.', 'Cambiaría la forma, no el arranque.'], ['La ganancia.', 'En t = 0 la ganancia todavía no ha actuado.']], 'En t = 0 el incremento es cero. Lo único que se ve es el equilibrio que has sumado.') }
  ],
  cierre: ['Despeja la derivada y empieza por el integrador.', 'Condición inicial: el equilibrio.', 'Transfer Fcn: [k] y [t 1].', 'En el lineal entra el cambio y el equilibrio se suma al final.'] });
test('simulink',
  una('q71', 1, r`¿Cómo escribes \( \dfrac{5}{12s+1} \) en un bloque Transfer Fcn?`, [['Numerador [5], denominador [12 1]', 0], ['Numerador [5], denominador [1 12]', 'Los coeficientes van de mayor a menor potencia de s.'], ['Numerador [5 1], denominador [12]', 'Ese sería (5s + 1)/12.']], 'De la potencia mayor de s a la menor.', S),
  una('q72', 2, '¿Cuántos integradores tiene el modelo no lineal de tres depósitos en cascada?', [['Tres.', 0], ['Uno.', 'Cada depósito tiene su propia derivada.'], ['Ninguno: se usa Transfer Fcn.', 'Eso es en el modelo lineal.']], 'Uno por cada nivel que cambia.', S),
  una('q73', 2, 'El modelo lineal recibe un escalón de 0 a 0,12, y la planta, de 1,2 a 1,32. ¿Es coherente?', [['Sí: es el mismo cambio.', 0], ['No: tienen que entrar los mismos valores.', 'El lineal trabaja con incrementos.'], ['No: el lineal tendría que empezar en 1,17.', 'Eso es la altura. Se suma a la salida.']], 'La planta recibe caudales completos y el modelo, el incremento.', S),
  una('q74', 2, 'Tu depósito no lineal se vacía del todo aunque entra agua. ¿Qué error de cableado lo explica?', [['Los signos de la resta están cambiados.', 0], ['Falta el bloque de la raíz.', 'Saldría otra altura, pero seguiría habiendo equilibrio.'], ['El Scope está en la señal equivocada.', 'Verías otra señal, pero el depósito no se vaciaría.']], 'Con los signos cambiados, el caudal de entrada resta: el nivel baja.', S));

/* ---------- 19. Cadena ---------- */
L.push({ id: 'act2-cadena', titulo: 'La cadena completa en Simulink', minutos: 9, bloque: 'Simulink', fuente: S + '; ' + I('60 a 70'),
  objetivo: 'Unir válvula, tubería y depósito en un modelo, identificarlo y encontrar los fallos más comunes.',
  pasos: [
    { id: 'act2-cadena-unir', titulo: 'Válvula, tubería y depósito', fuente: S, html: r`
      <p>Se juntan las piezas de las lecciones anteriores. Lo delicado son los puntos de equilibrio, porque cada pieza tiene el suyo:</p>
      ${CTRL.cadenaSl}
      <ol><li>Suma \( x_0 \) para tener la apertura total y limítala entre 0 y 1.</li><li>Resta \( x_0 \): vuelve a ser un incremento, y pasa por la válvula.</li><li>Suma \( f_0 \): caudal completo. Pasa por el retardo y llega al depósito no lineal.</li></ol>`,
      confusion: 'Si al depósito no lineal le llega solo el incremento de caudal, se vacía casi entero: cree que entra mucha menos agua.',
      comprueba: una('c61', 2, '¿Por qué se resta la apertura de equilibrio después de la saturación?', [['Porque la función de la válvula trabaja con incrementos.', 0], ['Porque la saturación añade esa cantidad.', 'La saturación solo recorta.'], ['Para que la válvula pueda cerrarse.', 'Eso lo permite el límite inferior de la saturación.']], 'La saturación necesita la apertura total y la válvula, el cambio.') },
    { id: 'act2-cadena-retardo', titulo: 'Dos ajustes que se olvidan', fuente: S, html: r`
      <h3>El retardo también tiene un antes</h3>
      <p>El bloque <b>Transport Delay</b> no sabe qué había en la tubería al empezar. Hay que decírselo en <b>Initial output</b>: el caudal de equilibrio \( f_0 \). Si se deja en 0, el depósito pasa los primeros segundos sin agua.</p>
      <h3>Tiempo de simulación</h3>
      <p>La simulación tiene que durar hasta que la salida se pare. Como poco:</p>
      <p>\[ \text{instante del escalón} + T + 3\,t_p \]</p>
      <p>Para identificar conviene más: a las tres constantes aún falta un 5 %. Con cinco falta menos del 1 %.</p>
      <h3>Agrupar</h3>
      <p>Selecciona los bloques del depósito y crea un <b>Subsystem</b>. Queda una caja con sus entradas y salidas, y el modelo se lee como el diagrama de bloques.</p>`,
      comprueba: num('c62', 2, 'El escalón salta a los 10 s, el retardo es 4 s y la constante de tiempo, 18 s. ¿Cuántos segundos hay que simular como poco para ver el 95 %?', 68, 's', () => 10 + 4 + 54, 'Escalón, retardo y tres constantes: 10 + 4 + 3 · 18 = 68 s.') },
    { id: 'act2-cadena-fallos', titulo: 'Buscar el fallo', fuente: S + '. La lista es propia', html: r`
      <p>Cuando el resultado no cuadra, mira <b>cuándo</b> se separan las curvas. Eso ya señala al culpable:</p>
      <table><tr><th>Lo que ves</th><th>Lo que revisas</th></tr><tr><td>Se mueve antes del escalón</td><td>Condición inicial o salida inicial del retardo</td></tr><tr><td>Separadas desde el principio</td><td>El equilibrio sumado a la salida</td></tr><tr><td>Mismo arranque, distinto final</td><td>La ganancia, o un escalón demasiado grande</td></tr><tr><td>Mismo final, distinto camino</td><td>La constante de tiempo o el retardo</td></tr><tr><td>El caudal supera el máximo</td><td>Falta la saturación</td></tr></table>
      <p>Hazlo por partes. Comprueba primero la válvula sola, después con la tubería y al final todo.</p>`,
      comprueba: una('c63', 2, 'Planta y modelo arrancan y acaban igual, pero el modelo sube mucho más deprisa. ¿Qué revisas?', [['La constante de tiempo.', 0], ['La ganancia.', 'El final coincide: está bien.'], ['El valor de equilibrio.', 'El arranque coincide: está bien.']], 'Arranque y final coinciden. Solo falla lo que tarda.') }
  ],
  cierre: ['Apertura total para saturar. Incremento para la válvula. Caudal completo para el depósito.', 'Transport Delay: salida inicial igual al caudal de equilibrio.', 'Simula hasta que se pare.', 'El momento en que se separan las curvas señala el fallo.'] });
test('cadena',
  una('q75', 2, 'La apertura de equilibrio es 0,4. En el bloque Saturation, colocado después de sumar 0,4, ¿qué límites pones?', [['0 y 1', 0], ['−0,4 y 0,6', 'Esos serían los límites del incremento, antes de sumar.'], ['0,4 y 1', 'No dejaría cerrar la válvula por debajo del equilibrio.']], 'Después de sumar tienes la apertura total.', S),
  una('q76', 2, 'En la cadena, el nivel baja nada más empezar y a los pocos segundos se recupera. No has tocado nada. ¿Qué es?', [['La salida inicial del retardo está en 0.', 0], ['Falta la saturación.', 'Sin escalón, la válvula no se acerca al tope.'], ['La constante de tiempo es grande.', 'En equilibrio no se movería, tarde lo que tarde.']], 'Durante el retardo sale 0 en lugar del caudal de equilibrio.', S),
  num('q77', 3, 'Una cadena se identifica dando 0,05 de apertura. El nivel pasa de 1,40 a 1,62 m. ¿Cuál es la ganancia, en m por unidad de apertura?', 4.4, '', () => .22 / .05, '(1,62 − 1,40)/0,05 = 4,4.', S),
  una('q78', 3, 'Identificas una cadena con un escalón que satura la válvula. ¿Qué le pasa a la ganancia que calculas?', [['Sale menor que la real.', 0], ['Sale mayor que la real.', 'El caudal que llega es menor del que pedías.'], ['Sale igual: la saturación solo afecta al tiempo.', 'Limita el caudal, y con él el nivel final.']], 'Divides entre todo lo que has pedido, pero la válvula ha dado solo una parte.', S));

/* ---------- Problemas ---------- */
const ap = (texto, valor, unidad, calc, tol = .02) => ({ texto, valor, unidad, calc, tol });
const prob = (n, leccion, nivel, titulo, texto, apartados, pasos, error, pista) => ({ id: 'ac-t2-p' + n, tipo: 'num', leccion: 'act2-' + leccion, nivel, titulo, texto: texto.map(t => `<p>${t}</p>`).join(''), apartados, pista, propuesta: true, fuente: 'Problema propio', explica: `<ol>${pasos.map(p => `<li>${p}</li>`).join('')}</ol><p>${error}</p>` });
const d1 = lin(.9, .2, 3), c1 = lin(1, .24, 2), c2 = lin(1, .2, 2.5), v3 = lin(1.4, .28, 4), t1 = lin(.6, .18, 1), t2 = lin(.6, .16, 1.5), t3 = lin(.6, .2, 2);
const problemas = [
  prob(1, 'lineal', 2, 'Un depósito de principio a fin', ['Un depósito de 3 m² de sección se vacía por un orificio de 0,2 m². En equilibrio entran 0,9 m³/s. Después el caudal sube un 8 %. Usa g = 9,81 m/s².'],
    [ap('Altura de equilibrio', 1.032, 'm', () => d1.h0), ap('Ganancia de caudal a nivel', 2.294, 's/m²', () => d1.k), ap('Constante de tiempo', 6.881, 's', () => d1.t), ap('Nivel final según el modelo lineal', 1.197, 'm', () => d1.h0 + d1.k * .072), ap('Nivel final real', 1.204, 'm', () => h0(.972, .2))],
    ['<b>Equilibrio:</b> h₀ = 0,9²/(2 · 9,81 · 0,2²) = <b>1,032 m</b>.', '<b>Ganancia:</b> k = 2 · 1,032/0,9 = <b>2,294 s/m²</b>.', '<b>Constante de tiempo:</b> t = 3 · 2,294 = <b>6,88 s</b>.', '<b>Modelo lineal:</b> el escalón es 0,08 · 0,9 = 0,072 m³/s. 1,032 + 2,294 · 0,072 = <b>1,197 m</b>.', '<b>Planta:</b> 0,972²/(2 · 9,81 · 0,2²) = <b>1,204 m</b>.'], 'Comprobación: el modelo queda un poco por debajo del valor real, como tiene que ser. La diferencia es del 0,6 %.', 'Empieza siempre por el equilibrio: todo lo demás depende de la altura.'),
  prob(2, 'cascada', 3, 'Dos depósitos en serie', ['El primer depósito tiene 2 m² de sección y un orificio de 0,24 m². El segundo, 2,5 m² y 0,2 m². En equilibrio entra 1 m³/s. Usa g = 9,81 m/s².', 'El caudal de entrada sube 0,08 m³/s.'],
    [ap('Altura de equilibrio del primero', .885, 'm', () => c1.h0), ap('Altura de equilibrio del segundo', 1.274, 'm', () => c2.h0), ap('Constante de tiempo del primero', 3.539, 's', () => c1.t), ap('Constante de tiempo del segundo', 6.371, 's', () => c2.t), ap('Ganancia de la entrada al segundo nivel', 2.548, 's/m²', () => c2.k), ap('Nivel final del segundo según el modelo', 1.478, 'm', () => c2.h0 + c2.k * .08)],
    ['<b>Alturas:</b> por los dos pasa 1 m³/s. 1/(19,62 · 0,24²) = <b>0,885 m</b> y 1/(19,62 · 0,2²) = <b>1,274 m</b>.', '<b>Primero:</b> k₁ = 2 · 0,885/1 = 1,770. t₁ = 2 · 1,770 = <b>3,54 s</b>.', '<b>Segundo:</b> k₂ = 2 · 1,274/1 = <b>2,548</b>. t₂ = 2,5 · 2,548 = <b>6,37 s</b>.', '<b>Cascada:</b> la ganancia del primero, de caudal a caudal, es 1. La total es <b>2,548</b>.', '<b>Nivel final:</b> 1,274 + 2,548 · 0,08 = <b>1,478 m</b>.'], 'El error típico es multiplicar por k₁. Al segundo depósito le llega caudal, no la altura del primero.', 'En equilibrio, por los dos depósitos pasa el mismo caudal.'),
  prob(3, 'valvula', 3, 'Válvula y depósito', ['Una válvula lineal da 4 m³/s abierta del todo y está al 35 %. Alimenta un depósito de 4 m² con un orificio de 0,28 m². La válvula es muy rápida. Usa g = 9,81 m/s².', 'Se abre 0,03 más.'],
    [ap('Caudal de equilibrio', 1.4, 'm³/s', () => 1.4), ap('Altura de equilibrio', 1.274, 'm', () => v3.h0), ap('Ganancia de apertura a nivel', 7.281, 'm', () => 4 * v3.k), ap('Constante de tiempo', 7.281, 's', () => v3.t), ap('Nivel final según el modelo', 1.493, 'm', () => v3.h0 + 4 * v3.k * .03)],
    ['<b>Caudal:</b> 4 · 0,35 = <b>1,4 m³/s</b>.', '<b>Altura:</b> 1,4²/(19,62 · 0,28²) = <b>1,274 m</b>.', '<b>Depósito:</b> k = 2 · 1,274/1,4 = 1,820.', '<b>Conjunto:</b> 4 · 1,820 = <b>7,281 m</b> por unidad de apertura.', '<b>Constante de tiempo:</b> 4 · 1,820 = <b>7,281 s</b>.', '<b>Nivel final:</b> 1,274 + 7,281 · 0,03 = <b>1,493 m</b>.'], 'La ganancia y la constante de tiempo coinciden por casualidad: la válvula da 4 m³/s y la sección es 4 m².', 'La función total es el producto de la válvula y el depósito.'),
  prob(4, 'valvula', 2, 'Una válvula que llega al tope', ['Una válvula lineal de 5 m³/s como máximo trabaja al 80 %. El controlador le pide abrir 0,35 más.'],
    [ap('Caudal antes del cambio', 4, 'm³/s', () => 4), ap('Apertura total que se consigue', 1, '', () => Math.min(1, .8 + .35)), ap('Aumento real del caudal', 1, 'm³/s', () => 5 * .2), ap('Aumento que daría el modelo sin tope', 1.75, 'm³/s', () => 5 * .35)],
    ['<b>Antes:</b> 5 · 0,8 = <b>4 m³/s</b>.', '<b>Apertura:</b> 0,8 + 0,35 = 1,15. Se queda en <b>1</b>.', '<b>Aumento real:</b> 5 · (1 − 0,8) = <b>1 m³/s</b>.', '<b>Sin tope:</b> 5 · 0,35 = <b>1,75 m³/s</b>, que llevaría el caudal a 5,75: imposible.'], 'El tope se aplica a la apertura total, no a lo que se pide de más.', 'Suma primero y limita después.'),
  prob(5, 'tuberia', 2, 'Agua caliente al fondo del pasillo', ['Una tubería de 36 m y 0,03 m² de sección lleva 0,09 m³/s a un intercambiador, que responde como un primer orden de ganancia 0,8 y constante de tiempo 18 s. Todo está en equilibrio a 40 ºC de salida.', 'La temperatura de entrada a la tubería sube 15 ºC.'],
    [ap('Velocidad del agua', 3, 'm/s', () => .09 / .03), ap('Retardo', 12, 's', () => 12), ap('Temperatura final de salida', 52, 'ºC', () => 40 + .8 * 15), ap('Instante en que llega al 63 % del cambio', 30, 's', () => 12 + 18), ap('Temperatura en ese instante', 47.56, 'ºC', () => 40 + .63 * 12)],
    ['<b>Velocidad:</b> 0,09/0,03 = <b>3 m/s</b>.', '<b>Retardo:</b> 36/3 = <b>12 s</b>.', '<b>Final:</b> 40 + 0,8 · 15 = <b>52 ºC</b>.', '<b>63 %:</b> 12 + 18 = <b>30 s</b>.', '<b>Temperatura:</b> 40 + 0,63 · 12 = <b>47,56 ºC</b>.'], 'El 63 % se calcula sobre los 12 ºC de cambio, no sobre los 52 ºC finales.', 'El conjunto es un PORP: ganancia, constante de tiempo y retardo.'),
  prob(6, 'tangente', 3, 'Identificar una curva en S', ['La entrada de un horno baja 5 unidades en t = 0. La temperatura pasa de 70 a 58 ºC con forma de S.', 'En el punto más inclinado, a los 9,2 s, la temperatura es 66,95 ºC y baja 0,685 ºC por segundo. La curva pasa por 62,44 ºC a los 16,8 s.'],
    [ap('Ganancia', 2.4, '', () => -12 / -5), ap('Retardo que da la tangente', 4.75, 's', () => 9.2 - (70 - 66.95) / .685, .03), ap('Temperatura del 63 %', 62.44, 'ºC', () => 70 - .63 * 12), ap('Constante de tiempo', 12.05, 's', () => 16.8 - (9.2 - 3.05 / .685), .03)],
    ['<b>Ganancia:</b> (58 − 70)/(−5) = <b>2,4</b>. Las dos bajan: sale positiva.', '<b>Tangente:</b> de 70 a 66,95 hay 3,05 ºC, que a 0,685 ºC/s son 4,45 s. 9,2 − 4,45 = <b>4,75 s</b>.', '<b>63 %:</b> 70 − 0,63 · 12 = <b>62,44 ºC</b>, a los 16,8 s.', '<b>Constante de tiempo:</b> 16,8 − 4,75 = <b>12,05 s</b>.'], 'La curva sale de dos primeros órdenes de 8 y 5 s, sin ningún retardo. El PORP es una aproximación: su retardo imita el arranque lento.', 'La tangente se corta con los 70 ºC iniciales, no con cero.'),
  prob(7, 'balances', 2, 'Una salmuera', ['Un tanque agitado de 10 m³ y nivel constante recibe 1,5 m³/s con una concentración de 0,04 y 0,5 m³/s con 0,2. La salida está en equilibrio.', 'De golpe, la concentración de la primera corriente sube a 0,06.'],
    [ap('Concentración de equilibrio', .08, '', () => (1.5 * .04 + .5 * .2) / 2), ap('Constante de tiempo', 5, 's', () => 10 / 2), ap('Ganancia de la primera concentración a la salida', .75, '', () => 1.5 / 2), ap('Concentración final', .095, '', () => .08 + .75 * .02), ap('Concentración a los 5 s', .08945, '', () => .08 + .63 * .015)],
    ['<b>Equilibrio:</b> (1,5 · 0,04 + 0,5 · 0,2)/2 = <b>0,08</b>.', '<b>Constante de tiempo:</b> 10/2 = <b>5 s</b>.', '<b>Ganancia:</b> f₁/(f₁ + f₂) = 1,5/2 = <b>0,75</b>.', '<b>Final:</b> 0,08 + 0,75 · 0,02 = <b>0,095</b>.', '<b>A los 5 s:</b> 0,08 + 0,63 · 0,015 = <b>0,0895</b>.'], 'Aquí no hace falta linealizar: con los caudales fijos, la ecuación ya es lineal.', 'Escribe el balance y pon la derivada a cero.'),
  prob(8, 'balances', 2, 'Un tanque con resistencia', ['Un tanque guarda 800 litros de agua a nivel constante. Entran 4 L/s a 18 ºC y la resistencia da 334,4 kW. El agua necesita 4,18 kJ por litro y grado.', 'Se suben 50 kW de potencia.'],
    [ap('Temperatura de equilibrio', 38, 'ºC', () => 18 + 334.4 / 16.72), ap('Constante de tiempo', 200, 's', () => 800 / 4), ap('Ganancia de potencia a temperatura', .0598, 'ºC/kW', () => 1 / 16.72), ap('Temperatura final', 40.99, 'ºC', () => 38 + 50 / 16.72, .005)],
    ['<b>Calentar el caudal un grado</b> cuesta 4 · 4,18 = 16,72 kW.', '<b>Equilibrio:</b> 18 + 334,4/16,72 = <b>38 ºC</b>.', '<b>Constante de tiempo:</b> 800/4 = <b>200 s</b>.', '<b>Ganancia:</b> 1/16,72 = <b>0,0598 ºC/kW</b>.', '<b>Final:</b> 38 + 0,0598 · 50 = <b>40,99 ºC</b>.'], 'La temperatura de entrada también es una entrada: si sube 1 ºC, la salida acaba subiendo 1 ºC.', 'En equilibrio, todo el calor se gasta en calentar el agua que pasa.'),
  prob(9, 'lineal', 3, 'Una válvula en la salida', ['Un depósito de 2,5 m² se vacía a través de una válvula. El caudal de salida es \\( f_s = 1{,}6\\,x\\sqrt{h} \\), con x la apertura. En equilibrio x = 0,5 y h = 1,44 m.', 'El caudal de entrada no cambia. La apertura pasa a 0,55.'],
    [ap('Caudal de equilibrio', .96, 'm³/s', () => 1.6 * .5 * 1.2), ap('Derivada de la salida respecto al nivel', .3333, '', () => 1.6 * .5 / 2.4), ap('Derivada de la salida respecto a la apertura', 1.92, '', () => 1.6 * 1.2), ap('Ganancia de apertura a nivel', -5.76, 'm', () => -1.92 / (.8 / 2.4)), ap('Constante de tiempo', 7.5, 's', () => 2.5 / (.8 / 2.4)), ap('Nivel final según el modelo', 1.152, 'm', () => 1.44 - 5.76 * .05)],
    ['<b>Caudal:</b> 1,6 · 0,5 · 1,2 = <b>0,96 m³/s</b>.', '<b>Respecto a h:</b> 1,6 · 0,5/(2 · 1,2) = <b>0,333</b>.', '<b>Respecto a x:</b> 1,6 · 1,2 = <b>1,92</b>.', '<b>Balance con incrementos:</b> 2,5 · Δh′ = −0,333 · Δh − 1,92 · Δx.', '<b>Ganancia:</b> −1,92/0,333 = <b>−5,76</b>. <b>Constante de tiempo:</b> 2,5/0,333 = <b>7,5 s</b>.', '<b>Final:</b> 1,44 − 5,76 · 0,05 = <b>1,152 m</b>.'], 'La ganancia es negativa: al abrir la salida, el nivel baja. El valor real es 1,19 m. La salida depende de dos variables, así que hay dos derivadas.', 'Linealiza respecto a las dos variables a la vez: una derivada con la otra fija.'),
  prob(10, 'cascada', 3, 'Tres depósitos y una bomba', ['Tres depósitos en serie reciben 0,6 m³/s. Sus secciones son 1, 1,5 y 2 m² y sus orificios, 0,18, 0,16 y 0,2 m². Usa g = 9,81 m/s².', 'Una bomba empieza a sacar 0,04 m³/s del segundo.'],
    [ap('Altura de equilibrio del segundo', .717, 'm', () => t2.h0), ap('Altura de equilibrio del tercero', .459, 'm', () => t3.h0), ap('Constante de tiempo del tercero', 3.058, 's', () => t3.t), ap('Cambio final del primer nivel', 0, 'm', () => 0), ap('Cambio final del tercer nivel', -.0612, 'm', () => -t3.k * .04)].map((a, i) => i === 3 ? { ...a, tolAbs: .001 } : a),
    ['<b>Alturas:</b> 0,6²/(19,62 · 0,16²) = <b>0,717 m</b> y 0,6²/(19,62 · 0,2²) = <b>0,459 m</b>.', '<b>Tercero:</b> k₃ = 2 · 0,459/0,6 = 1,529. t₃ = 2 · 1,529 = <b>3,06 s</b>.', '<b>Primero:</b> está por encima de la bomba. No cambia: <b>0</b>.', '<b>Tercero:</b> le acaban llegando 0,04 m³/s menos. −1,529 · 0,04 = <b>−0,061 m</b>.'], 'La función de la bomba al tercer nivel tiene solo dos constantes de tiempo, la del segundo y la del tercero.', 'Mira por qué depósitos pasa el efecto de la bomba.'),
  prob(11, 'operar', 2, 'Simplificar una cadena', ['Una válvula \\( \\frac{2}{0{,}4s+1} \\), una tubería con 3 s de retardo, un filtro \\( \\frac{1{,}5}{4s+1} \\) y un tanque \\( \\frac{0{,}6}{30s+1} \\) van en serie. Reduce la cadena a un PORP con la regla de las 6 veces.'],
    [ap('Ganancia', 1.8, '', () => 2 * 1.5 * .6), ap('Constante de tiempo', 30, 's', () => 30), ap('Retardo', 3, 's', () => 3), ap('Instante del 63 %', 33, 's', () => 33)],
    ['<b>Compara con el más lento:</b> 30/0,4 = 75 y 30/4 = 7,5. Los dos pasan de 6: se quitan sus dinámicas.', '<b>Ganancia:</b> 2 · 1,5 · 0,6 = <b>1,8</b>. Se conservan todas.', '<b>Constante de tiempo:</b> la del tanque, <b>30 s</b>.', '<b>Retardo:</b> <b>3 s</b>. No se quita nunca con esta regla.', '<b>63 %:</b> 3 + 30 = <b>33 s</b>.'], 'La regla de las 6 veces compara constantes de tiempo. El retardo es otra cosa y se queda.', 'Busca primero la constante de tiempo mayor.'),
  prob(12, 'lineal', 3, 'Un ventilador y su motor', ['El par \\( q \\) mueve un ventilador que gira a \\( w \\) rad/s, y el motor da ese par según su señal \\( u \\):', '\\[ 0{,}5\\,\\dot w = q - 0{,}002\\,w^2 \\qquad 0{,}2\\,\\dot q + q = 40\\,u \\]', 'Trabaja a 100 rad/s. La señal sube un 10 %.'],
    [ap('Grados de libertad', 1, '', () => 3 - 2), ap('Par de equilibrio', 20, 'N·m', () => .002 * 1e4), ap('Señal de equilibrio', .5, '', () => 20 / 40), ap('Constante de tiempo del ventilador', 1.25, 's', () => .5 / (2 * .002 * 100)), ap('Ganancia de la señal a la velocidad', 100, 'rad/s', () => 40 / .4), ap('Velocidad final según el modelo', 105, 'rad/s', () => 100 + 100 * .05, .003)],
    ['<b>Grados de libertad:</b> variables w, q y u; dos ecuaciones. 3 − 2 = <b>1</b>.', '<b>Par:</b> 0,002 · 100² = <b>20 N·m</b>. <b>Señal:</b> 20/40 = <b>0,5</b>.', '<b>Derivada del freno:</b> 2 · 0,002 · 100 = 0,4.', '<b>Ventilador:</b> (1/0,4)/(1,25s + 1). Su constante de tiempo es 0,5/0,4 = <b>1,25 s</b>.', '<b>Motor:</b> 40/(0,2s + 1). Ganancia total: 40 · 2,5 = <b>100</b>.', '<b>Final:</b> el escalón es 0,05. 100 + 100 · 0,05 = <b>105 rad/s</b>.'], 'La velocidad real es 104,9 rad/s. El motor es 6,25 veces más rápido que el ventilador, así que se podría dejar solo su ganancia.', 'Linealiza cada ecuación por separado y multiplica.')
];

/* ---------- Diferenciar ---------- */
const diferenciar = [
  { id: 'ac-t2-d1', tipo: 'clasificar', titulo: '¿Retardo o constante de tiempo?', categorias: ['Retardo', 'Constante de tiempo'], items: [['La salida no se mueve nada', 0, 'Todavía no ha llegado el efecto.'], ['Al pasar una, se ha hecho el 63 %', 1, 'Es su definición práctica.'], ['Longitud entre velocidad', 0, 'Es el viaje por la tubería.'], ['Sección del depósito por la ganancia', 1, 'En un depósito, t = A·k.'], ['Se escribe como una exponencial en s', 0, 'e elevado a −Ts.'], ['Tres de ellas dan el tiempo de establecimiento', 1, 'Al 95 %.']] },
  { id: 'ac-t2-d2', tipo: 'clasificar', titulo: '¿Valor total o incremento?', categorias: ['Total', 'Incremento'], items: [['Lo que entra en la función de transferencia', 1, 'Trabaja con cambios.'], ['Lo que marca el sensor de nivel', 0, 'Equilibrio más cambio.'], ['Lo que limita el bloque de saturación de 0 a 1', 0, 'La apertura completa.'], ['El caudal que recibe la planta no lineal', 0, 'Necesita todo el caudal.'], ['La salida de la función antes de sumar el equilibrio', 1, 'Solo el cambio.'], ['La altura que se escribe en el integrador', 0, 'Es la altura de equilibrio completa.']] },
  { id: 'ac-t2-d3', tipo: 'clasificar', titulo: '¿Manipulada, perturbación o controlada?', categorias: ['Manipulada', 'Perturbación', 'Controlada'], items: [['El nivel que quieres mantener', 2, 'Es el objetivo.'], ['El caudal de la válvula que mueve tu controlador', 0, 'Es tu entrada.'], ['La temperatura de la calle en un invernadero', 1, 'No la decides tú.'], ['El agua que saca una bomba de otro proceso', 1, 'Te mueve el nivel sin permiso.'], ['La potencia de la resistencia de un horno', 0, 'La decide el controlador.'], ['La temperatura del horno', 2, 'Es lo que se mide y se quiere fijar.']] },
  { id: 'ac-t2-d4', tipo: 'relacionar', titulo: 'Etiquetas de un plano', pregunta: '¿Qué es?', pares: [['TT', 'Transmisor de temperatura'], ['TC', 'Controlador de temperatura'], ['LT', 'Transmisor de nivel'], ['FC', 'Controlador de caudal'], ['PI', 'Indicador de presión'], ['FV', 'Válvula de caudal']] },
  { id: 'ac-t2-d5', tipo: 'relacionar', titulo: 'Cada elemento, su función de transferencia', pregunta: '¿Cuál es?', pares: [['Válvula', r`\( \dfrac{k_v}{t_v s+1} \)`], ['Tubería', r`\( e^{-Ts} \)`], ['Depósito, de caudal a nivel', r`\( \dfrac{k}{t s+1} \)`], ['Depósito, de caudal a caudal', r`\( \dfrac{1}{t s+1} \)`], ['Dos depósitos, al segundo nivel', r`\( \dfrac{k_2}{(t_1s+1)(t_2s+1)} \)`]] },
  { id: 'ac-t2-d6', tipo: 'clasificar', titulo: '¿Qué método de identificación toca?', categorias: ['Solo el 63 %', 'Tangente y 63 %', 'No es un PORP'], items: [['Un depósito que responde al instante', 0, 'Primer orden sin retardo.'], ['El segundo nivel de una cascada', 1, 'Arranca plano: forma de S.'], ['Una masa con muelle que rebota', 2, 'Se pasa de su valor final.'], ['Un nivel que sube sin parar', 2, 'No tiene valor final.'], ['Una cadena de válvula, tubería y dos tanques', 1, 'Retardo y curva en S.'], ['Un tanque agitado al que cambias el calor', 0, 'Una sola constante de tiempo.']] },
  { id: 'ac-t2-d7', tipo: 'clasificar', titulo: '¿Se puede hacer?', categorias: ['Sí', 'No'], items: [['Quitar un bloque 8 veces más rápido y dejar su ganancia', 0, 'Cumple la regla de las 6 veces.'], ['Quitar un bloque 3 veces más rápido', 1, 'Aún se nota.'], ['Cancelar un polo en −5', 0, 'Es estable: el error se apaga.'], ['Cancelar un polo en +5', 1, 'El error crece sin parar.'], ['Construir un bloque que adelanta la señal', 1, 'Haría falta conocer el futuro.'], ['Usar el modelo lineal con un 7 % más de caudal', 0, 'Está dentro del ±10 %.']] },
  { id: 'ac-t2-d8', tipo: 'clasificar', titulo: 'Aumentas una medida del depósito. ¿Qué cambia?', categorias: ['Solo la altura de equilibrio', 'Solo la constante de tiempo', 'Las dos'], items: [['La sección A', 1, 'No aparece en h₀.'], ['El orificio a', 2, 'Baja la altura y también k, y con ella t.'], ['El caudal de equilibrio', 2, 'Sube la altura y también k.']] }
];

/* ---------- Tarjetas ---------- */
const K = [
  ['inicio', 'Camino de ida y camino de vuelta de un lazo', 'Ida: controlador, actuador y proceso. Vuelta: sensor.'],
  ['inicio', '¿Cómo se calcula el error?', 'Referencia menos medida.'],
  ['laplace', '¿En qué se convierte una derivada en Laplace?', 'En multiplicar por s, si las condiciones iniciales son nulas.'],
  ['laplace', 'Valor final ante un escalón u', r`\( u\cdot G(0) \), si la planta es estable.`],
  ['primero', 'Forma estándar de un primer orden', r`\( \dfrac{k_p}{t_p s+1} \), con un 1 suelto en el denominador.`],
  ['primero', '¿Qué parte del camino se ha hecho a una, dos y tres constantes de tiempo?', '63 %, 86 % y 95 %.'],
  ['porp', '¿Qué es un PORP?', r`Un primer orden con retardo puro: \( \dfrac{k_p}{t_p s+1}e^{-Ts} \).`],
  ['porp', 'Relación entre el instante del 63 %, el retardo y la constante de tiempo', r`\( t_{63} = T + t_p \)`],
  ['porp', '¿Dónde se busca el 63 % en la gráfica?', 'En el valor inicial más 0,63 por el cambio.'],
  ['pe', '¿Qué se suma a la salida de G(s) para tener el valor real?', 'El valor de equilibrio de esa salida.'],
  ['pe', '¿Hasta dónde vale un modelo lineal, según la regla de clase?', '±10 % alrededor del punto de equilibrio.'],
  ['operar', '¿Cuándo se quita un bloque rápido?', 'Cuando es al menos 6 veces más rápido que el lento. Su ganancia se queda.'],
  ['operar', '¿Qué polos no se cancelan nunca?', 'Los positivos: los inestables.'],
  ['operar', 'Bloques en serie: ¿qué pasa con ganancias y retardos?', 'Las ganancias se multiplican y los retardos se suman.'],
  ['bloques', r`¿Qué indica \( G_{12} \)?`, 'Cómo afecta la entrada 2 a la salida 1.'],
  ['planos', '¿Qué dice la primera letra de una etiqueta? ¿Y las demás?', 'La primera, qué se mide. Las demás, qué hace el aparato.'],
  ['planos', 'Círculo con una línea horizontal en un plano', 'El instrumento está en la sala de control.'],
  ['valvula', r`¿Qué es \( k_v \)?`, 'El caudal con la válvula abierta del todo.'],
  ['valvula', 'Límites del incremento de apertura', r`De \( -x_0 \) a \( 1-x_0 \).`],
  ['tuberia', 'Retardo de una tubería', r`\( T = \dfrac{L\,A_p}{f} \)`],
  ['tuberia', 'Aproximación de Padé de orden 1', r`\( \dfrac{1-\frac T2 s}{1+\frac T2 s} \)`],
  ['libertad', 'Grados de libertad', 'Variables menos ecuaciones independientes. Se cubren dando valor a las entradas.'],
  ['balances', 'La frase de los tres balances', 'Acumulación = entra − sale + se genera.'],
  ['balances', 'Constante de tiempo de un tanque agitado a nivel constante', 'Volumen entre caudal total.'],
  ['deposito', 'Altura de equilibrio de un depósito con orificio', r`\( h_0 = \dfrac{f_{e0}^2}{2g\,a^2} \)`],
  ['deposito', '¿Qué cambia la sección A de un depósito?', 'El tiempo que tarda. La altura final, no.'],
  ['lineal', 'Pendiente c de la salida de un depósito', r`\( c = \dfrac{a\sqrt{2g}}{2\sqrt{h_0}} \)`],
  ['lineal', 'Ganancia y constante de tiempo de un depósito, de caudal a nivel', r`\( k = \dfrac1c = \dfrac{2h_0}{f_{e0}} \) y \( t = \dfrac Ac \)`],
  ['lineal', '¿El modelo lineal del nivel acaba por encima o por debajo de la planta?', 'Por debajo, suba o baje el caudal.'],
  ['lineal', 'Ganancia de un depósito de caudal a caudal', '1: al final sale todo lo que entra.'],
  ['cascada', '¿Qué se multiplica en dos depósitos en serie?', 'El caudal del primero por el nivel del segundo.'],
  ['id63', '¿Qué hace falta antes de dar el escalón de un ensayo?', 'Que la planta esté quieta en su equilibrio.'],
  ['tangente', '¿Para qué sirve la tangente?', 'Solo para el retardo: donde corta al nivel inicial.'],
  ['tangente', '¿Qué forma de curva descarta un PORP?', 'La que se pasa de su valor final, oscila o no se para.'],
  ['simulink', '¿Dónde va el equilibrio en la planta y en el modelo lineal?', 'En la planta, en la condición inicial del integrador. En el lineal, sumado a la salida.'],
  ['cadena', '¿Qué salida inicial lleva el bloque de retardo?', 'El caudal de equilibrio.']
];

TEMA({ asignatura: 'ac', id: 'act2', numero: '2', titulo: 'Modelado de sistemas', corto: 'Modelado', lecciones: L, preguntas: P, problemas, diferenciar,
  tarjetas: K.map(([l, a, b], i) => ({ id: 'ac-t2-k' + (i + 1), leccion: 'act2-' + l, a, b: `<p>${b}</p>` })),
  resumen: ['<b>Modelo de partida:</b> casi todo acaba en un PORP, con ganancia, constante de tiempo y retardo.', '<b>Orden de trabajo:</b> equilibrio, linealizar, función de transferencia y, al final, sumar el equilibrio.', '<b>Válvula:</b> primer orden rápido, con tope en la apertura total.', '<b>Tubería:</b> retardo puro. Longitud entre velocidad.', '<b>Depósito:</b> \\( h_0 = f_{e0}^2/(2ga^2) \\), \\( k = 2h_0/f_{e0} \\) y \\( t = A\\,k \\).', '<b>Cascada:</b> caudal del primero por nivel del segundo. Respuesta en S.', '<b>Identificar:</b> ganancia con los cambios, retardo con la tangente y constante de tiempo con el 63 %.', '<b>Simulink:</b> un integrador por cada derivada, con su equilibrio dentro.'],
  confusiones: ['<b>Constante de tiempo y t63.</b> Solo coinciden si no hay retardo.', '<b>63 % del cambio y 63 % del final.</b> El bueno es el del cambio, sumado al valor inicial.', '<b>A y a.</b> Sección del depósito y área del orificio.', '<b>k y h₀.</b> k es lo que sube el nivel por cada m³/s de más. h₀ es la altura de equilibrio.', '<b>Nivel y caudal del primer depósito.</b> En cascada pasa el caudal, con ganancia 1.', '<b>Un 10 % más de apertura.</b> Puede ser sumar 0,10 o multiplicar por 1,1. Léelo dos veces.', '<b>Saturar el incremento.</b> El tope de 0 a 1 es de la apertura total.', '<b>Polo y paréntesis.</b> (s − 2) es un polo en +2, inestable.'],
  definiciones: [['Función de transferencia', 'Salida entre entrada, en Laplace y con condiciones iniciales nulas.'], ['PORP', 'Primer orden con retardo puro.'], ['Ganancia', 'Cambio final de la salida por cada unidad de entrada.'], ['Constante de tiempo', 'Lo que tarda un primer orden en hacer el 63 % de su camino.'], ['Retardo', 'Tiempo en el que la salida todavía no se mueve.'], ['Punto de equilibrio (PE)', 'Estado en el que nada cambia. Alrededor de él se linealiza.'], ['Tara', 'Apertura de la válvula en el punto de equilibrio.'], ['Saturación', 'Tope físico de una magnitud, como la apertura de una válvula.'], ['Perturbación', 'Entrada que afecta a la salida y que no puedes manejar.'], ['SISO y MIMO', 'Una entrada y una salida; varias entradas y varias salidas.'], ['Grados de libertad', 'Variables que quedan sin fijar: variables menos ecuaciones.'], ['Identificación', 'Sacar un modelo de la respuesta medida en un ensayo.']] });
})();
