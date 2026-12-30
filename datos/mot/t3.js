/* Máquinas y Motores Térmicos. Tema 3. Textos, preguntas y cuentas propios a partir de las diapositivas.
   Las páginas que se citan son las impresas. Figuras y simuladores: comun3.js. Lo que viene de exámenes y problemas de clase: privado/t3.js. */
(() => {
const r = String.raw, L = [], P = [];
const D = d => `Diapositivas T3, p. ${d}`;
/* Pregunta de una respuesta: cada opción es [texto, por qué falla]; la correcta no lleva porqué */
const una = (id, nivel, texto, ops, explica, fuente, mas) => ({ id: 'mot-t3-' + id, tipo: 'una', nivel, texto, opciones: ops.map(o => o[0]), correcta: ops.findIndex(o => !o[1]), porque: ops.map(o => o[1] || ''), explica: `<p>${explica}</p>`, ...(fuente && { fuente }), ...mas });
const num = (id, nivel, texto, valor, unidad, calc, explica, fuente, mas) => ({ id: 'mot-t3-' + id, tipo: 'num', nivel, texto, valor, unidad, calc, explica: `<p>${explica}</p>`, ...(fuente && { fuente }), ...mas });
const test = (leccion, ...q) => P.push(...q.map(x => ({ ...x, leccion })));
/* Datos de turbina de gas que usan varias cuentas: aire cp = 1,005 y γ = 1,4; gases cp = 1,15 y γ = 1,3 */
const ka = .4 / 1.4, kg = .3 / 1.3;

/* ---------- 1. Turbinas y compresores ---------- */
L.push({ id: 'mt3-maquinas', titulo: 'Turbinas, bombas y compresores', minutos: 9, bloque: 'Fundamentos', fuente: D('4, 5 y 9'),
  objetivo: 'Calcular el trabajo de una turbina, una bomba o un compresor y saber cuándo se multiplica y cuándo se divide por el rendimiento.',
  pasos: [
    { id: 'mt3-maquinas-interno', titulo: 'Trabajo por kilo', fuente: D('4 y 5'), montar: MOT.salto, html: r`
      <p>Una turbomáquina térmica es casi <b>adiabática</b>: el fluido pasa tan deprisa que apenas cede calor. Todo lo que cambia su entalpía es trabajo.</p>
      <div class="esquema"><div class="tono-p"><b>Turbina</b><strong>w = h<sub>A</sub> − h<sub>B</sub></strong><p>El fluido da trabajo y pierde entalpía.</p></div><div class="tono-x"><b>Bomba o compresor</b><strong>w = h<sub>B</sub> − h<sub>A</sub></strong><p>El fluido recibe trabajo y gana entalpía.</p></div></div>
      <h3>Rendimiento interno</h3>
      <p>Compara el proceso real con el ideal, que no cambia la entropía:</p>
      <p>\[ \eta_{i,T} = \frac{h_A - h_B}{h_A - h_{Bs}} \qquad \eta_{i,C} = \frac{h_{Bs} - h_A}{h_B - h_A} \]</p>
      <p>En las dos, <b>arriba va lo menor</b>. La turbina real da menos que la ideal. El compresor real pide más que el ideal.</p>`,
      confusion: 'El rendimiento interno no compara el trabajo con el calor. Compara una máquina real con la misma máquina sin irreversibilidades.',
      comprueba: num('c1', 1, 'En una turbina el vapor entra con 3.400 kJ/kg. Sin irreversibilidades saldría con 2.200. El rendimiento interno es 0,85. ¿Qué entalpía tiene a la salida, en kJ/kg?', 2380, 'kJ/kg', () => 3400 - .85 * 1200, 'Trabajo real: 0,85 · (3.400 − 2.200) = 1.020 kJ/kg. Salida: 3.400 − 1.020 = 2.380 kJ/kg.') },
    { id: 'mt3-maquinas-mecanico', titulo: 'Del fluido al eje', fuente: D('4 y 5'), montar: MOT.mecanica, html: r`
      <p>La <b>potencia interna</b> es la que intercambian el fluido y el rotor: \( \dot W_i = \dot m\, w_i \). La <b>efectiva</b> es la del eje.</p>
      <p>Entre las dos están las pérdidas mecánicas: rozamiento y auxiliares.</p>
      <table><tr><th></th><th>Potencia efectiva</th><th>Rendimiento mecánico</th></tr><tr><td>Turbina</td><td>Interna menos pérdidas</td><td>Efectiva entre interna</td></tr><tr><td>Bomba o compresor</td><td>Interna más pérdidas</td><td>Interna entre efectiva</td></tr></table>
      <p>La regla es la misma de antes: el rendimiento nunca pasa de 1, así que siempre divide lo menor entre lo mayor.</p>`,
      confusion: 'Con más rozamiento, un compresor consume más potencia en el eje y una turbina da menos. La potencia efectiva sube en uno y baja en la otra.',
      comprueba: una('c2', 2, 'Un compresor empieza a rozar más, sin que cambie lo que hace el aire. ¿Qué le pasa a la potencia que pide en el eje?', [['Baja, porque el rozamiento la frena.', 'El rozamiento se suma a lo que hay que aportar.'], ['Sube, porque hay que vencer también el rozamiento.', 0], ['No cambia, porque el aire recibe lo mismo.', 'Lo que no cambia es la potencia interna.']], 'En una máquina que consume, la efectiva es la interna más las pérdidas.') },
    { id: 'mt3-maquinas-valores', titulo: 'Valores típicos', fuente: D(9), html: r`
      <p>El rendimiento de una <b>máquina</b> y el de un <b>motor</b> no se parecen. El primero compara con lo ideal; el segundo, con la energía que se gasta.</p>
      ${GRAF.barras('De una máquina', [['Turbina', 93, 'p', '0,80 a 0,93'], ['Compresor', 87, 'p', '0,75 a 0,87']], { max: 100 })}
      ${GRAF.barras('De un motor completo', [['Alternativo', 52, 'c', '0,35 a 0,52'], ['Turbina de vapor', 45, 'a', '0,35 a 0,45'], ['Turbina de gas', 40, 'g', '0,30 a 0,40']], { max: 100 })}
      <p>El de una turbina de vapor se suele dar respecto al calor que recibe el agua. El de los otros dos, respecto al combustible.</p>
      <h3>Entalpías de parada</h3>
      <p>En las turbinas de gas los rendimientos se escriben con entalpías totales, que incluyen la velocidad. Se marcan con un cero: \(T_{01}\), \(h_{02}\).</p>`,
      confusion: 'Los valores de 0,30 a 0,40 son orientativos. En las gráficas del mismo tema, las turbinas de gas más grandes llegan a 0,44.',
      comprueba: una('c3', 1, 'Una turbina de vapor tiene un rendimiento interno de 0,90 y su planta, un rendimiento de 0,40. ¿Es posible?', [['No, porque los dos tienen que ser iguales.', 'Miden cosas distintas.'], ['No, porque el de la planta debe ser mayor.', 'Es al revés: la planta tira mucho calor en el condensador.'], ['Sí, porque comparan con cosas distintas.', 0]], 'El 0,90 compara con una turbina perfecta. El 0,40 compara el trabajo con el calor aportado.') }],
  cierre: ['Turbina: w = h_A − h_B. Bomba o compresor: w = h_B − h_A.', 'El rendimiento interno compara con el proceso de entropía constante.', 'En la turbina se multiplica por el rendimiento; en el compresor se divide.', 'Turbina: 0,80 a 0,93. Compresor: 0,75 a 0,87.'] });
test('mt3-maquinas',
  num('q1', 1, 'Un compresor ideal necesitaría 300 kJ/kg. El real tiene un rendimiento interno de 0,80. ¿Cuánto trabajo pide, en kJ/kg?', 375, 'kJ/kg', () => 300 / .8, 'En una máquina que consume se divide: 300 / 0,80 = 375 kJ/kg.', D(5)),
  num('q2', 2, 'Una turbina recibe 40 kg/s de vapor y da 980 kJ/kg de trabajo interno. Su rendimiento mecánico es 0,97. ¿Qué potencia da en el eje, en MW?', 38.02, 'MW', () => 40 * 980 * .97 / 1000, 'Interna: 40 · 980 = 39.200 kW. Efectiva: 39,2 · 0,97 = 38,0 MW.', D(4)),
  una('q3', 1, '¿Qué representa el punto Bs en el rendimiento interno?', [['La salida si la entropía no cambiara.', 0], ['La salida real de la máquina.', 'Ese es el punto B.'], ['La entrada con velocidad nula.', 'Eso es una condición de parada de la entrada.'], ['La salida si la temperatura no cambiara.', 'El proceso ideal es a entropía constante.']], 'La letra s indica entropía constante: proceso adiabático y sin irreversibilidades.', D('4 y 5')),
  una('q4', 2, '¿Por qué se puede escribir w = h<sub>A</sub> − h<sub>B</sub> en una turbina?', [['Porque la presión no cambia.', 'La presión baja mucho: es lo que mueve la turbina.'], ['Porque la expansión es reversible.', 'También vale en la real, que no lo es.'], ['Porque casi no cede calor al exterior.', 0]], 'Si es adiabática, el balance de energía deja solo entalpía y trabajo.', D('4 y 6')),
  num('q5', 2, 'Una bomba necesita 412 kW en el eje y el agua recibe 400 kW. ¿Cuál es su rendimiento mecánico, en %?', 97.1, '%', () => 400 / 412 * 100, 'En una máquina que consume, ηm = interna / efectiva = 400 / 412 = 0,971.', D(5)),
  num('q6', 2, 'Un gas entra en una turbina con 1.500 kJ/kg y sale con 950. El salto ideal es de 620 kJ/kg. ¿Cuál es el rendimiento interno, en %?', 88.7, '%', () => 550 / 620 * 100, 'Salto real: 1.500 − 950 = 550 kJ/kg. Entre 620: 0,887.', D(4)));

/* ---------- 2. Ciclo ---------- */
L.push({ id: 'mt3-ciclos', titulo: 'El ciclo en los diagramas', minutos: 9, bloque: 'Fundamentos', fuente: D('6 y 7'),
  objetivo: 'Leer un ciclo en los diagramas T-s y h-s y sacar de él el trabajo, el calor y el rendimiento.',
  pasos: [
    { id: 'mt3-ciclos-cuatro', titulo: 'Cuatro procesos', fuente: D('6 y 7'), html: r`
      <p>Los motores de este tema repiten la misma idea: comprimir, calentar, expandir y enfriar. Dos procesos dan o piden trabajo y los otros dos cambian calor.</p>
      ${MOT.cuatro}
      <h3>Quién hace cada cosa</h3>
      <p>En las <b>turbomáquinas</b> casi no hay calor: \( w = \Delta h \). En los <b>intercambiadores</b> no hay trabajo: \( q = \Delta h \).</p>
      <p>Por eso todo se saca con cuatro entalpías. En el diagrama h-s, que en el vapor se llama de <b>Mollier</b>, cada trabajo y cada calor es una distancia vertical.</p>`,
      confusion: 'En el diagrama T-s el calor de un proceso sin irreversibilidades es un área. En el h-s, una distancia vertical.',
      comprueba: una('c4', 1, 'En el diagrama entalpía-entropía, ¿cómo se lee el trabajo de una turbina?', [['Como el área bajo la línea.', 'Eso es propio del diagrama T-s, y para el calor.'], ['Como la distancia vertical entre la entrada y la salida.', 0], ['Como la distancia horizontal entre la entrada y la salida.', 'Esa distancia es el aumento de entropía.']], 'El trabajo es una diferencia de entalpías, y la entalpía está en el eje vertical.') },
    { id: 'mt3-ciclos-cuadra', titulo: 'Las cuentas del ciclo', fuente: D('6 y 7'), montar: MOT.cuadra, html: r`
      <p>Con los puntos 1 a 4 de la figura anterior:</p>
      <p>\[ w_T = h_3 - h_4 \qquad w_C = h_2 - h_1 \]</p>
      <p>\[ q_{ac} = h_3 - h_2 \qquad q_{cc} = h_4 - h_1 \]</p>
      <p>El subíndice <b>ac</b> es aporte de calor y el <b>cc</b>, cesión de calor.</p>
      <h3>Trabajo y rendimiento internos</h3>
      <p>\[ w_i = w_T - w_C = q_{ac} - q_{cc} \qquad \eta_i = \frac{w_i}{q_{ac}} \]</p>
      <p>Las dos formas de calcular el trabajo tienen que dar lo mismo. Es la mejor comprobación de un problema.</p>`,
      comprueba: num('c5', 2, 'En un ciclo, h<sub>1</sub> = 170, h<sub>2</sub> = 180, h<sub>3</sub> = 3.380 y h<sub>4</sub> = 2.260 kJ/kg. ¿Cuál es el rendimiento interno, en %?', 34.7, '%', () => (1120 - 10) / 3200 * 100, 'Trabajo: (3.380 − 2.260) − (180 − 170) = 1.110. Calor: 3.380 − 180 = 3.200. Rendimiento: 0,347.') },
    { id: 'mt3-ciclos-consumo', titulo: '¿Cuánto se lleva el compresor?', fuente: D('6 y 7'), html: r`
      <p>Comprimir un <b>líquido</b> cuesta muy poco, porque casi no cambia de volumen. Comprimir un <b>gas</b> cuesta mucho.</p>
      ${GRAF.barras('Parte del trabajo de la turbina que se gasta en comprimir', [['Ciclo de vapor', 1, 'a', '1 % aproximadamente'], ['Turbina de gas', 55, 'g', '45 a 60 %']], { max: 100 })}
      <p>Son órdenes de magnitud, calculados con los modelos de las lecciones siguientes.</p>
      <h3>Consecuencia</h3>
      <p>En una turbina de gas, si el compresor o la turbina rinden mal, el trabajo neto cae mucho. En un ciclo de vapor, el rendimiento de la bomba casi no importa.</p>`,
      comprueba: num('c6', 3, 'La turbina de un motor da 700 kJ/kg y el compresor pide 400. Si el compresor empeora y pide 440, ¿en qué porcentaje baja el trabajo neto?', 13.33, '%', () => 40 / 300 * 100, 'De 300 a 260 kJ/kg: 40 / 300 = 13,3 %. Un 10 % peor en el compresor quita más de un 13 % del trabajo.') }],
  cierre: ['Turbomáquinas: w = Δh. Intercambiadores: q = Δh.', 'w_i = w_T − w_C = q_ac − q_cc.', 'η_i = w_i / q_ac.', 'La bomba de un ciclo de vapor gasta muy poco. El compresor de una turbina de gas se lleva alrededor de la mitad del trabajo.'] });
test('mt3-ciclos',
  num('q7', 1, 'Un ciclo recibe 2.900 kJ/kg de calor y cede 1.885. ¿Cuál es su rendimiento interno, en %?', 35, '%', () => (2900 - 1885) / 2900 * 100, 'w = 2.900 − 1.885 = 1.015 kJ/kg. Entre 2.900: 0,35.', D('6 y 7')),
  una('q8', 1, '¿Por qué en un intercambiador el calor es la diferencia de entalpía?', [['Porque no hay trabajo.', 0], ['Porque no cambia la temperatura.', 'Suele cambiar; solo es constante al hervir o condensar.'], ['Porque es reversible.', 'Vale también con irreversibilidades.']], 'El balance de energía deja solo calor y entalpía.', D('6 y 7')),
  num('q9', 2, 'Una planta da 60 MW de potencia interna con un trabajo de 1.050 kJ/kg. ¿Qué caudal de vapor circula, en kg/s?', 57.1, 'kg/s', () => 60000 / 1050, 'ṁ = 60.000 / 1.050 = 57,1 kg/s.', D('6 y 7')),
  una('q10', 2, 'En un problema, wT − wC da 940 kJ/kg y q<sub>ac</sub> − q<sub>cc</sub> da 1.010. ¿Qué significa?', [['Que hay pérdidas mecánicas en el eje.', 'Las mecánicas no entran en el balance del fluido.'], ['Que hay un error en alguna entalpía.', 0], ['Que la turbina no es ideal.', 'La irreversibilidad está ya en las entalpías.']], 'En un ciclo cerrado las dos restas son la misma cuenta. Si no coinciden, algo está mal.', D('6 y 7')),
  una('q11', 2, '¿Dónde influye más un compresor o una bomba de mal rendimiento?', [['En una turbina de gas.', 0], ['En un ciclo de vapor.', 'La bomba gasta alrededor del 1 % de lo que da la turbina.'], ['Igual en los dos motores.', 'El reparto del trabajo es muy distinto.']], 'En la turbina de gas el compresor se lleva alrededor de la mitad del trabajo de la turbina.', D('6 y 7')));

/* ---------- 3. Carnot equivalente ---------- */
L.push({ id: 'mt3-carnot', titulo: 'El ciclo de Carnot equivalente', minutos: 9, bloque: 'Fundamentos', fuente: D(8),
  objetivo: 'Predecir si un cambio en un ciclo sube o baja su rendimiento mirando solo temperaturas medias.',
  pasos: [
    { id: 'mt3-carnot-media', titulo: 'Temperatura media', fuente: D(8), montar: MOT.media, html: r`
      <p>Casi ningún ciclo recibe el calor a una sola temperatura. El truco es sustituirlo por un ciclo de <b>Carnot equivalente</b>, que recibe y cede el mismo calor entre las mismas entropías.</p>
      <p>\[ \bar T_{ac} = \frac{1}{s_3 - s_2}\int_2^3 T\,ds = \frac{q_{ac}}{s_3 - s_2} \]</p>
      <h3>El rendimiento en dos números</h3>
      <p>\[ \eta = 1 - \frac{\bar T_{cc}}{\bar T_{ac}} \]</p>
      <p>Las temperaturas, siempre en <b>kelvin</b>. Para mejorar un ciclo solo hay dos caminos: subir la temperatura media a la que entra el calor o bajar la temperatura media a la que sale.</p>
      <p>Cambiar la integral por el calor vale si el fluido no pierde presión en el intercambiador.</p>`,
      confusion: 'Cuenta la temperatura media, no la máxima. Un ciclo de vapor a 600 ºC recibe buena parte del calor hirviendo a poco más de 300.',
      comprueba: num('c7', 2, 'Un ciclo recibe el calor a una media de 540 K y lo cede a 313 K. ¿Cuál es su rendimiento, en %?', 42, '%', () => (1 - 313 / 540) * 100, 'η = 1 − 313 / 540 = 0,42. Es el límite de ese ciclo, no el de la planta real.') },
    { id: 'mt3-carnot-anade', titulo: 'Añadir otro ciclo', fuente: D(8), montar: MOT.anade, html: r`
      <p>Muchas mejoras se entienden como <b>pegar otro ciclo</b> al que ya había. Si los dos ceden el calor a la misma temperatura, basta con comparar la temperatura de aporte.</p>
      <div class="esquema"><div class="tono-g"><b>Ciclo B</b><strong>Más caliente</strong><p>Sube la media: mejora el rendimiento.</p></div><div class="tono-a"><b>Ciclo A</b><strong>Más frío</strong><p>Baja la media: empeora el rendimiento.</p></div><div class="tono-x"><b>Los dos a la vez</b><strong>Depende</strong><p>Hay que calcularlo.</p></div></div>
      <h3>Para qué sirve</h3>
      <p>Explica sin cuentas el recalentamiento, las extracciones y la temperatura del vapor vivo. Lo usarás en las lecciones que siguen.</p>`,
      comprueba: una('c8', 2, 'Un cambio añade calor a 480 K a un ciclo que lo recibía a una media de 560 K, con la misma temperatura de cesión. ¿Qué le pasa al rendimiento?', [['Sube, porque entra más calor.', 'Más calor da más trabajo, no más rendimiento.'], ['Baja, porque baja la temperatura media de aporte.', 0], ['No cambia, porque la cesión es la misma.', 'También cuenta la temperatura a la que entra.']], 'El trozo añadido rinde menos que el original y arrastra la media hacia abajo.') },
    { id: 'mt3-carnot-beneficio', titulo: 'Beneficio de una mejora', fuente: D(8), html: r`
      <p>El <b>beneficio</b> de una modificación es el calor que se ahorra, en tanto por uno, para dar la <b>misma potencia</b>:</p>
      <p>\[ B = \frac{\dot Q_{orig} - \dot Q_{modif}}{\dot Q_{orig}} = 1 - \frac{\eta_{orig}}{\eta_{modif}} \]</p>
      <h3>Con números</h3>
      <p>Si el rendimiento pasa de 0,36 a 0,39, el beneficio es 1 − 0,36 / 0,39 = <b>7,7 %</b>. El rendimiento ha subido 3 puntos, pero el combustible baja un 7,7 %.</p>`,
      confusion: 'No confundas los puntos de rendimiento con el beneficio. Tres puntos de mejora sobre un rendimiento bajo ahorran más que sobre uno alto.',
      comprueba: num('c9', 2, 'Una planta pasa de un rendimiento de 0,38 a 0,40. ¿Cuál es el beneficio, en %?', 5, '%', () => (1 - .38 / .4) * 100, '1 − 0,38 / 0,40 = 0,05. Gasta un 5 % menos de combustible para la misma potencia.') }],
  cierre: ['Rendimiento de cualquier ciclo: 1 − T̄_cc / T̄_ac, con temperaturas medias en kelvin.', 'Añadir un ciclo más caliente mejora; añadir uno más frío empeora.', 'Si se añaden los dos, hay que calcularlo.', 'Beneficio: calor ahorrado para la misma potencia, 1 − η_orig/η_modif.'] });
test('mt3-carnot',
  num('q12', 2, 'Un ciclo recibe 2.800 kJ/kg mientras la entropía del fluido crece 5 kJ/(kg·K). ¿Cuál es la temperatura media de aporte, en K?', 560, 'K', () => 2800 / 5, 'T̄ = q/Δs = 2.800 / 5 = 560 K.', D(8)),
  una('q13', 2, 'Dos ciclos ceden el calor a 310 K. El A lo recibe a una media de 700 K y el B, a 600 K. ¿Qué se sabe?', [['Que A rinde más.', 0], ['Que A da más trabajo por kilo.', 'El trabajo depende también del calor aportado.'], ['Que A tiene más temperatura máxima.', 'Solo se conoce la media.']], 'Con la misma cesión, manda la temperatura media de aporte: 0,557 frente a 0,483.', D(8)),
  num('q14', 2, 'Una mejora sube el rendimiento de 0,33 a 0,36 con la misma potencia. La planta gastaba 24 t/h de combustible. ¿Cuántas gasta ahora, en t/h?', 22, 't/h', () => 24 * .33 / .36, 'El consumo es inversamente proporcional al rendimiento: 24 · 0,33 / 0,36 = 22 t/h. Beneficio del 8,3 %.', D(8)),
  una('q15', 2, '¿Cuál es la referencia del beneficio de una modificación?', [['El mismo consumo de combustible.', 'Entonces cambiaría la potencia.'], ['El mismo caudal de vapor.', 'El caudal suele cambiar con la mejora.'], ['La misma potencia.', 0]], 'Se compara el calor que hace falta antes y después para dar lo mismo.', D(8)),
  num('q16', 3, 'Un ciclo recibe 100 MW a una media de 560 K. Se le añaden 25 MW a 800 K. La cesión está a 315 K. ¿Cuál es el nuevo rendimiento, en %?', 47.1, '%', () => (1 - 315 / (125 / (100 / 560 + 25 / 800))) * 100, 'Flujo de entropía: 100/560 + 25/800 = 0,2098 MW/K. Media: 125 / 0,2098 = 595,7 K. Rendimiento: 1 − 315 / 595,7 = 0,471. Antes era 0,4375.', D(8)));

/* ---------- 4. La planta de vapor ---------- */
L.push({ id: 'mt3-planta', titulo: 'La planta de vapor', minutos: 13, bloque: 'Turbina de vapor', fuente: D('11 a 16'),
  objetivo: 'Seguir el agua por una planta de vapor, nombrar cada punto del ciclo y calcular trabajo, calor y rendimiento.',
  pasos: [
    { id: 'mt3-planta-que', titulo: 'Qué motor es', fuente: D('11 y 12'), html: r`
      <p>Es un motor de <b>combustión externa</b> y ciclo <b>cerrado</b>: el agua no toca el combustible y se usa una y otra vez.</p>
      <p>Por eso admite casi cualquier fuente de calor: carbón, biomasa, nuclear, geotermia, sol concentrado o el calor que le sobra a otro motor.</p>
      <h3>Lo bueno y lo malo</h3>
      <div class="esquema"><div class="tono-n"><b>A favor</b><strong>Potencias enormes</strong><p>Hasta 1.750 MW en centrales nucleares, y con combustibles baratos.</p></div><div class="tono-a"><b>En contra</b><strong>Es muy voluminosa</strong><p>La caldera y el condensador ocupan mucho: poca potencia por metro cúbico.</p></div></div>
      <h3>Dónde se usa</h3>
      <p>Electricidad, ciclos combinados, cogeneración, barcos (metaneros y nucleares) y para mover bombas grandes dentro de la propia central.</p>`,
      confusion: 'La turbina de vapor es una máquina. El motor térmico es la planta entera: bomba, caldera, turbina y condensador.',
      comprueba: una('c10', 1, '¿Por qué una planta de vapor puede quemar residuos o carbón y una turbina de gas normal no?', [['Porque los gases de la combustión no pasan por su turbina.', 0], ['Porque trabaja a menos temperatura que la turbina de gas.', 'La temperatura no es la razón, sino por dónde pasan los gases.'], ['Porque su turbina tiene más escalonamientos.', 'El número de escalonamientos no tiene que ver.']], 'Es de combustión externa: las cenizas y la suciedad se quedan en la caldera.') },
    { id: 'mt3-planta-piezas', titulo: 'Las piezas', fuente: D(13), html: r`
      <p>La caldera se divide en tres partes, según lo que le pasa al agua:</p>
      ${MOT.plantaV}
      <ol><li><b>Economizador</b>: calienta el agua líquida.</li><li><b>Evaporador</b>: la hierve. El vapor se separa en un depósito, el calderín.</li><li><b>Sobrecalentador</b>: calienta el vapor ya seco.</li></ol>`,
      confusion: 'Sobrecalentar no es recalentar. El sobrecalentador está antes de la turbina. El recalentador calienta vapor que ya ha pasado por una parte de ella.',
      comprueba: una('c11', 1, '¿Qué sale del evaporador hacia el sobrecalentador?', [['Agua líquida saturada.', 'Eso es lo que entra en el evaporador.'], ['Vapor saturado seco.', 0], ['Vapor sobrecalentado.', 'Eso sale del sobrecalentador.'], ['Vapor húmedo.', 'El calderín separa el líquido.']], 'Es el punto 4. El calderín separa las gotas y solo deja pasar el vapor.') },
    { id: 'mt3-planta-diagrama', titulo: 'El ciclo, punto a punto', fuente: D('14 y 15'), montar: MOT.planta3, html: r`
      <p>Es un ciclo de <b>Rankine</b> con sobrecalentamiento. La curva gris es la de saturación: dentro hay mezcla de líquido y vapor.</p>
      <table><tr><th>Punto</th><th>Dónde está</th><th>Estado</th></tr><tr><td>1</td><td>Salida del condensador</td><td>Líquido saturado, frío</td></tr><tr><td>2</td><td>Salida de la bomba</td><td>Líquido a alta presión</td></tr><tr><td>3 y 4</td><td>Calderín</td><td>Líquido y vapor saturados</td></tr><tr><td>5</td><td>Entrada a la turbina</td><td>Vapor sobrecalentado</td></tr><tr><td>6</td><td>Salida de la turbina</td><td>Vapor húmedo</td></tr></table>
      <p>En el diagrama T-s, los puntos 1 y 2 casi se confunden: la bomba apenas calienta el agua.</p>`,
      comprueba: una('c12', 2, 'La presión en la caldera es de 100 bar y la turbina recibe vapor a 500 ºC. ¿A qué temperatura hierve el agua?', [['A 100 ºC.', 'Eso es a la presión atmosférica.'], ['A 500 ºC.', 'Es la temperatura final, después de sobrecalentar.'], ['A la de saturación de 100 bar, unos 311 ºC.', 0]], 'Hierve a la temperatura de saturación de su presión. De 311 a 500 ºC trabaja el sobrecalentador.') },
    { id: 'mt3-planta-cuentas', titulo: 'Las cuentas', fuente: D(16), montar: MOT.cuentasV, html: r`
            <p>\[ w_T = h_5 - h_6 = \eta_{iT}\,(h_5 - h_{6s}) \]</p>
      <p>\[ w_B = h_2 - h_1 = \frac{p_2 - p_1}{\rho_{a}\,\eta_{iB}} \]</p>
      <p>En la bomba, ρ<sub>a</sub> es la densidad del agua, unos 1.000 kg/m³, que casi no cambia.</p>
      <p>\[ \eta_i = \frac{(h_5 - h_6) - (h_2 - h_1)}{h_5 - h_2} \]</p>
      <h3>Un atajo que verás en los problemas</h3>
      <p>Muchas veces se desprecia la bomba. Entonces h<sub>2</sub> ≈ h<sub>1</sub> y η<sub>i</sub> ≈ (h<sub>5</sub> − h<sub>6</sub>)/(h<sub>5</sub> − h<sub>1</sub>). El error es de unas décimas.</p>
      <h3>De dónde salen las entalpías</h3>
      <p>Del diagrama de Mollier o de tablas de vapor. Baja en vertical desde el punto 5 hasta la presión del condensador para leer h<sub>6s</sub>.</p>`,
      comprueba: num('c13', 2, 'Una bomba sube agua de 0,1 a 90 bar con un rendimiento de 0,75. La densidad es 1.000 kg/m³. ¿Cuánto trabajo pide, en kJ/kg?', 12, 'kJ/kg', () => 89.9e5 / 1000 / .75 / 1000, 'Δp = 89,9 bar = 8,99 · 10⁶ Pa. Entre 1.000 kg/m³ y 0,75: 11.987 J/kg, unos 12 kJ/kg.') },
    { id: 'mt3-planta-ejemplo', titulo: 'Un ejemplo completo', fuente: 'Ejemplo propio, con tablas de vapor', html: r`
      <p>Vapor a <b>80 bar y 480 ºC</b>, condensación a 40 ºC (0,074 bar), turbina con η = 0,87 y bomba con η = 0,80.</p>
      <ol><li><b>Entrada:</b> h<sub>5</sub> = 3.350 kJ/kg.</li><li><b>Salida ideal:</b> h<sub>6s</sub> = 2.074 kJ/kg.</li><li><b>Turbina:</b> w = 0,87 · (3.350 − 2.074) = 1.110 kJ/kg, así que h<sub>6</sub> = 2.240.</li><li><b>Agua:</b> h<sub>1</sub> = 168. La bomba pide 10, y h<sub>2</sub> = 178.</li><li><b>Calor:</b> 3.350 − 178 = 3.172 kJ/kg.</li></ol>
      <p>Rendimiento: (1.110 − 10) / 3.172 = <b>34,7 %</b>.</p>
      <h3>El título a la salida</h3>
      <p>A 40 ºC, el líquido saturado tiene 168 kJ/kg y el vapor saturado, 2.574. Por tanto x<sub>6</sub> = (2.240 − 168) / (2.574 − 168) = <b>0,86</b>.</p>`,
      comprueba: num('c14', 2, 'La turbina da 1.110 kJ/kg y la bomba pide 10. ¿Qué caudal de vapor hace falta para 55 MW de potencia interna, en kg/s?', 50, 'kg/s', () => 55000 / 1100, 'El ciclo da 1.110 − 10 = 1.100 kJ/kg. ṁ = 55.000 / 1.100 = 50 kg/s.') }],
  cierre: ['Combustión externa y ciclo cerrado: admite casi cualquier fuente de calor.', 'La caldera tiene economizador, evaporador y sobrecalentador.', 'Turbina: η(h5 − h6s). Bomba: Δp/(ρ·η), muy poco.', 'η_i = [(h5 − h6) − (h2 − h1)]/(h5 − h2).', 'El título a la salida dice cuánta humedad lleva el vapor.'] });
test('mt3-planta',
  una('q17', 1, '¿Qué pieza cede calor al exterior del ciclo?', [['El condensador.', 0], ['El economizador.', 'Da calor al agua del ciclo.'], ['El sobrecalentador.', 'Da calor al vapor del ciclo.'], ['La turbina.', 'Es casi adiabática.']], 'En el condensador el vapor pasa a líquido y calienta el agua de refrigeración.', D(13)),
  num('q18', 2, 'Una turbina recibe vapor con 3.300 kJ/kg. La salida ideal tiene 2.100 y el rendimiento interno es 0,88. ¿Qué entalpía tiene la salida real, en kJ/kg?', 2244, 'kJ/kg', () => 3300 - .88 * 1200, '3.300 − 0,88 · 1.200 = 2.244 kJ/kg.', D(16)),
  num('q19', 2, 'A la salida de una turbina, h = 2.300 kJ/kg. A esa presión, el líquido saturado tiene 190 y el vapor saturado, 2.585. ¿Cuál es el título, en tanto por uno?', .881, '', () => (2300 - 190) / (2585 - 190), 'x = (2.300 − 190) / (2.585 − 190) = 0,881. Hay un 11,9 % de humedad.', D(15)),
  una('q20', 2, '¿Por qué la bomba gasta tan poco trabajo?', [['Porque su rendimiento es casi 1.', 'Suele estar entre 0,75 y 0,85.'], ['Porque el líquido ocupa muy poco volumen.', 0], ['Porque sube muy poco la presión.', 'La sube cientos de veces.'], ['Porque el agua está fría.', 'Lo que cuenta es el volumen específico.']], 'El trabajo de compresión es, en esencia, volumen por salto de presión.', D(16)),
  num('q21', 3, 'Un ciclo tiene h<sub>5</sub> = 3.420, h<sub>6</sub> = 2.300 y h<sub>1</sub> = 190 kJ/kg. Se desprecia la bomba. La planta consume 500 MW de combustible y la caldera rinde 0,90. ¿Qué potencia interna da, en MW?', 156, 'MW', () => 500 * .9 * 1120 / 3230, 'Al agua llegan 450 MW. ηi = 1.120 / 3.230 = 0,347. Potencia: 450 · 0,347 = 156 MW.', D('9 y 16')),
  una('q22', 1, '¿En qué orden recorre el agua la caldera?', [['Evaporador, economizador y sobrecalentador.', 'El economizador calienta el líquido antes de hervirlo.'], ['Sobrecalentador, evaporador y economizador.', 'Es el orden contrario.'], ['Economizador, evaporador y sobrecalentador.', 0]], 'Se calienta como líquido, hierve y se sobrecalienta.', D('13 y 14')),
  una('q23', 2, '¿Qué afirmación sobre la planta de vapor es falsa?', [['El fluido se reutiliza.', 'Es cierto: es un ciclo cerrado.'], ['Tiene mucha potencia por unidad de volumen.', 0], ['Puede aprovechar calor residual.', 'Es cierto: ocurre en los ciclos combinados.'], ['Puede dar más de mil megavatios.', 'Es cierto: en centrales nucleares.']], 'La caldera y el condensador son muy grandes. Su potencia específica es baja.', D(11)));

/* ---------- 5. Variables del ciclo ---------- */
L.push({ id: 'mt3-variables', titulo: 'Temperatura, presión y vacío', minutos: 14, bloque: 'Turbina de vapor', fuente: D('17 a 23'),
  objetivo: 'Predecir qué les pasa al rendimiento, al trabajo y al título cuando cambia una variable del ciclo.',
  pasos: [
    { id: 'mt3-variables-tres', titulo: 'Tres indicadores', fuente: D('17 y 18'), html: r`
      <p>El ciclo se define con tres decisiones: la temperatura <b>T<sub>5</sub></b> y la presión <b>p<sub>5</sub></b> del vapor vivo, y la presión <b>p<sub>6</sub></b> del condensador. Se juzga con tres resultados:</p>
      <div class="esquema"><div class="tono-g"><b>Rendimiento, η<sub>i</sub></b><strong>Gastar menos</strong><p>Importa más cuanto más cara es la fuente de calor.</p></div><div class="tono-p"><b>Trabajo, w<sub>i</sub></b><strong>Máquina más pequeña</strong><p>Importa menos: la caldera ya es enorme.</p></div><div class="tono-a"><b>Título, x<sub>6</sub></b><strong>Menos erosión</strong><p>Si el vapor lleva muchas gotas, desgastan los álabes.</p></div></div>
      <h3>Cuánta humedad se admite</h3>
      <p>El título a la salida no debe bajar de unos <b>0,85 a 0,90</b>. Las gotas no aparecen justo al cruzar la curva de saturación, sino algo después, en la zona de Wilson.</p>`,
      confusion: 'Título alto significa vapor seco. Un título de 0,88 es un 12 % de humedad.',
      comprueba: una('c15', 1, 'Una central quema un combustible muy barato. ¿Qué pasa con el interés de subir el rendimiento?', [['Aumenta.', 'Con combustible barato, ahorrar combustible vale menos.'], ['Disminuye.', 0], ['No depende del combustible.', 'Es una cuestión económica: depende de su precio.']], 'El rendimiento ahorra combustible. Si cuesta poco, se admite un ciclo más sencillo.') },
    { id: 'mt3-variables-t5', titulo: 'Más temperatura', fuente: D(19), html: r`
      <p>Subir T<sub>5</sub> con las mismas presiones es añadir calor <b>muy caliente</b>. Todo mejora:</p>
      ${GRAF.fig('De 400 a 500 ºC, con 100 bar y condensación a 40 ºC', '<table><tr><th></th><th>400 ºC</th><th>500 ºC</th></tr><tr><td>Rendimiento</td><td>34,3 %</td><td>35,6 %</td></tr><tr><td>Trabajo</td><td>999 kJ/kg</td><td>1.136 kJ/kg</td></tr><tr><td>Título</td><td>0,80</td><td>0,86</td></tr></table>')}
      <h3>Entonces, ¿por qué no más?</h3>
      <p>Por los <b>materiales</b>. Los tubos del sobrecalentador y los álabes trabajan a esa temperatura y a mucha presión durante años. Los valores normales acaban cerca de los 600 ºC.</p>
      <p>Las cifras de esta lección salen de un cálculo propio con tablas de vapor, turbina con η = 0,87 y bomba con η = 0,80.</p>`,
      comprueba: una('c16', 1, 'Se sube T<sub>5</sub> sin tocar las presiones. ¿Qué empeora?', [['El título a la salida.', 'Sube: el vapor sale más seco.'], ['El trabajo por kilo.', 'También sube.'], ['El rendimiento.', 'También sube.'], ['Ninguno de los tres.', 0]], 'Mejoran los tres. El límite está en los materiales, no en el ciclo.') },
    { id: 'mt3-variables-p5', titulo: 'Más presión', fuente: D(20), html: r`
      <p>Al subir p<sub>5</sub> el agua hierve a más temperatura. La media de aporte sube y el <b>rendimiento también</b>.</p>
      ${GRAF.fig('Con 500 ºC y condensación a 40 ºC', '<table><tr><th></th><th>40 bar</th><th>100 bar</th><th>180 bar</th></tr><tr><td>Rendimiento</td><td>32,7 %</td><td>35,6 %</td><td>36,9 %</td></tr><tr><td>Trabajo, kJ/kg</td><td>1.071</td><td>1.136</td><td>1.137</td></tr><tr><td>Título</td><td>0,92</td><td>0,86</td><td>0,81</td></tr></table>')}
      <h3>Lo que se paga</h3>
      <p>El vapor sale <b>más húmedo</b>. El trabajo sube, se estanca y acaba bajando. Además hacen falta tubos más gruesos, una caldera más cara y más escalonamientos.</p>
      <p>Por encima de 221 bar el agua ya no hierve: pasa de líquido a vapor sin cambio brusco. Son los ciclos <b>supercríticos</b>.</p>`,
      confusion: 'Subir la presión no reseca el vapor: lo desplaza a la izquierda en el diagrama T-s y sale con más gotas. Lo que lo reseca es subir la temperatura.',
      comprueba: una('c17', 2, 'Se sube p<sub>5</sub> con la misma T<sub>5</sub> y el mismo condensador. ¿Qué ocurre con seguridad?', [['Sube el rendimiento y sube el título.', 'El título baja.'], ['Sube el rendimiento y baja el título.', 0], ['Baja el rendimiento y sube el trabajo.', 'En el margen habitual, el rendimiento sube.']], 'El trabajo puede subir o bajar. El título siempre baja y el rendimiento sube.') },
    { id: 'mt3-variables-p6', titulo: 'Más vacío', fuente: D('21 y 22'), montar: MOT.refrigera, html: r`
      <p>Bajar p<sub>6</sub> es condensar más frío: baja la temperatura a la que se cede el calor. El rendimiento <b>sube mucho</b>, el trabajo sube y el título baja un poco.</p>
      <h3>El límite lo pone el agua de refrigeración</h3>
      <p>\[ T_6 = T_{er} + \Delta T + \delta T \]</p>
      <ul><li><b>T<sub>er</sub></b>: temperatura a la que llega el refrigerante.</li><li><b>ΔT</b>: lo que se calienta. Menos, con más caudal.</li><li><b>δT</b>: diferencia que queda con el vapor. Menos, con más superficie.</li></ul>
      <h3>Con qué se enfría</h3>
      <table><tr><th>Sistema</th><th>Temperatura</th><th>¿Estable?</th></tr><tr><td>Río o embalse</td><td>Baja</td><td>Sí</td></tr><tr><td>Torre de refrigeración</td><td>Media</td><td>Menos</td></tr><tr><td>Aire</td><td>Alta</td><td>Cambia mucho</td></tr></table>`,
      confusion: 'La presión del condensador no se elige libremente. Es la de saturación a la temperatura que permite el refrigerante.',
      comprueba: num('c18', 1, 'El agua de un río llega a 14 ºC, se calienta 10 ºC y queda una diferencia de 6 ºC con el vapor. ¿A qué temperatura condensa, en ºC?', 30, 'ºC', () => 14 + 10 + 6, 'T6 = 14 + 10 + 6 = 30 ºC. Le corresponden 0,042 bar.') },
    { id: 'mt3-variables-mueve', titulo: 'Pruébalo', fuente: D('19 a 21'), montar: MOT.variablesV, html: r`
      <p>Antes de mover cada mando, di en voz alta qué va a pasar. Después comprueba si has acertado.</p>
      <table><tr><th>Cambio</th><th>Rendimiento</th><th>Trabajo</th><th>Título</th></tr><tr><td>Sube T<sub>5</sub></td><td>Sube</td><td>Sube</td><td>Sube</td></tr><tr><td>Sube p<sub>5</sub></td><td>Sube</td><td>Sube o baja</td><td>Baja</td></tr><tr><td>Baja p<sub>6</sub></td><td>Sube mucho</td><td>Sube</td><td>Baja un poco</td></tr></table>`,
      comprueba: una('c19', 2, 'Quieres subir el rendimiento sin empeorar el título. ¿Qué cambias?', [['Subo la presión del vapor vivo.', 'El título baja.'], ['Bajo la presión del condensador.', 'El título baja un poco.'], ['Subo la temperatura del vapor vivo.', 0]], 'Es el único de los tres cambios que mejora las dos cosas.') },
    { id: 'mt3-variables-diseno', titulo: 'Diseñar un ciclo', fuente: D(23), html: r`
      <p>Las variables no se eligen por separado. El orden lógico es este:</p>
      <ol><li>La refrigeración fija <b>p<sub>6</sub></b>.</li><li>La turbina de baja fija la <b>humedad</b> máxima.</li><li>Los materiales fijan <b>T<sub>5</sub></b>.</li><li>Con el rendimiento de la turbina, ya solo queda una <b>p<sub>5</sub></b> posible.</li></ol>
      ${MOT.parejas}
      <p>Valores que se usan juntos: 350 ºC con 32 bar, 450 con 70, 550 con 140 y 600 con 195.</p>`,
      comprueba: una('c20', 2, 'En una planta geotérmica el vapor llega a 350 ºC. ¿Por qué no conviene ponerlo a 140 bar?', [['Porque el agua no herviría.', 'A 140 bar hierve a 337 ºC.'], ['Porque el rendimiento sería menor.', 'Subiría algo; el problema es otro.'], ['Porque el vapor saldría con demasiada humedad.', 0]], 'Con 350 ºC, el límite de humedad se alcanza cerca de los 32 bar.') }],
  cierre: ['Sube T5: mejoran rendimiento, trabajo y título. La limitan los materiales.', 'Sube p5: mejora el rendimiento y empeora el título.', 'Baja p6: mejora mucho el rendimiento. La limita el refrigerante.', 'T6 = T_er + ΔT + δT.', 'Título mínimo a la salida: de 0,85 a 0,90.'] });
test('mt3-variables',
  una('q24', 2, 'Una central refrigerada por aire funciona en agosto a mediodía. ¿Qué cambia respecto a una noche de enero?', [['Baja la presión del condensador y da más trabajo.', 'Con aire caliente condensa a más temperatura y más presión.'], ['Sube la presión del condensador y rinde menos.', 0], ['Baja el título a la salida de la turbina.', 'Al subir p6, el título sube un poco.']], 'El refrigerante más caliente sube T6 y, con ella, p6.', D('21 y 22')),
  una('q25', 1, '¿Qué limita la temperatura del vapor vivo?', [['El caudal del refrigerante.', 'Limita la presión del condensador.'], ['La resistencia de los materiales.', 0], ['La humedad a la salida.', 'Con más temperatura hay menos humedad.'], ['La potencia de la bomba.', 'La bomba apenas cuenta.']], 'Los tubos y los álabes trabajan calientes y con mucha presión.', D('19 y 23')),
  num('q26', 2, 'El refrigerante entra a 18 ºC y el vapor condensa a 36 ºC. La diferencia final es de 6 ºC. ¿Cuántos grados se calienta el refrigerante?', 12, 'ºC', () => 36 - 18 - 6, 'ΔT = 36 − 18 − 6 = 12 ºC.', D(22)),
  una('q27', 2, 'Se quiere bajar δT en el condensador. ¿Qué hay que hacer?', [['Poner más superficie de intercambio.', 0], ['Meter el refrigerante más frío.', 'Eso baja T_er, no δT.'], ['Reducir el caudal de refrigerante.', 'Subiría ΔT.']], 'Con más superficie, o mejor transmisión, el refrigerante sale más cerca de la temperatura del vapor.', D(22)),
  una('q28', 2, 'Un ciclo sin recalentar trabaja a 500 ºC y 285 bar. ¿Cuál es su mayor problema?', [['Que el rendimiento cae por debajo del de 100 bar.', 'Sigue siendo mayor.'], ['Que el vapor sale muy húmedo.', 0], ['Que la bomba gasta más que la turbina.', 'Gasta en torno al 3 % de la turbina.']], 'El título cae cerca de 0,76, muy por debajo de lo admisible.', D(20)),
  una('q29', 3, '¿Por qué el trabajo casi no cambia al pasar de 100 a 180 bar a 500 ºC?', [['Porque el salto de entalpía crece por abajo, pero la entalpía de entrada baja.', 0], ['Porque la turbina pierde rendimiento al subir la presión.', 'En el cálculo se ha dejado el mismo rendimiento.'], ['Porque la presión no influye en el trabajo de una turbina de vapor.', 'De 40 a 100 bar sí sube.']], 'A la misma temperatura, el vapor a más presión tiene menos entalpía. Los dos efectos se compensan.', D(20)),
  una('q30', 2, '¿Cuál es la secuencia de diseño del ciclo?', [['La presión del vapor fija la del condensador.', 'La del condensador depende del refrigerante.'], ['La refrigeración, la humedad y los materiales fijan la presión del vapor.', 0], ['El rendimiento deseado fija la temperatura del vapor.', 'La fijan los materiales.']], 'Con p6, x6, T5 y el rendimiento de la turbina queda determinada p5.', D(23)));

/* ---------- 6. Recalentamiento ---------- */
L.push({ id: 'mt3-recalentamiento', titulo: 'Recalentar el vapor', minutos: 10, bloque: 'Turbina de vapor', fuente: D('24 y 25'),
  objetivo: 'Explicar por qué se recalienta y calcular un ciclo con dos turbinas.',
  pasos: [
    { id: 'mt3-recalentamiento-idea', titulo: 'Parar a medio camino', fuente: D(24), html: r`
      <p>Se quiere mucha presión, pero el vapor saldría empapado. Solución: expandir una parte, devolver el vapor a la caldera, calentarlo otra vez y terminar la expansión.</p>
      ${MOT.plantaR}
      <h3>Quién calienta</h3>
      <p>Lo normal es la <b>caldera</b>. En las centrales nucleares se usa <b>vapor vivo</b>, porque no hay gases calientes. Se pone un recalentamiento, o dos en ciclos supercríticos.</p>`,
      comprueba: una('c21', 1, '¿Dónde se coloca el recalentador?', [['Entre la turbina de alta y la siguiente.', 0], ['Entre el evaporador y la turbina de alta.', 'Ese es el sobrecalentador.'], ['Entre el condensador y la bomba.', 'Ahí hay líquido y se trata de enfriar poco, no de calentar.']], 'Recoge vapor que ya ha trabajado y lo devuelve más caliente.') },
    { id: 'mt3-recalentamiento-mollier', titulo: 'Qué se gana', fuente: D('24 y 25'), montar: MOT.recalenta, html: r`
            <table><tr><th>Si se mantiene</th><th>Qué cambia</th></tr><tr><td>p<sub>5</sub> y T<sub>6</sub></td><td>Suben el rendimiento, el trabajo y el título</td></tr><tr><td>T<sub>5</sub> y x<sub>6</sub></td><td>Se puede subir p<sub>5</sub>: suben el rendimiento y el trabajo</td></tr></table>
      <h3>El segundo caso, con números</h3>
      <p>Con 500 ºC y un título de 0,90, sin recalentar solo caben <b>50 bar</b>. Recalentando a 50 bar, caben <b>200 bar</b>.</p>
      <p>Esa es la verdadera razón del recalentamiento: deja usar presiones altas sin mojar los últimos álabes.</p>`,
      confusion: 'Recalentar a muy baja presión añade calor a menos temperatura y el rendimiento mejora menos. A demasiada presión, apenas reseca el vapor.',
      comprueba: una('c22', 2, 'Se baja la presión de recalentamiento, sin tocar nada más. ¿Qué le pasa al vapor a la salida de la turbina de baja?', [['Sale con más humedad.', 'Al bajar esa presión, el punto 5′ se va a la derecha.'], ['Sale con menos humedad.', 0], ['Sale con la misma humedad.', 'Cambia la entropía con la que empieza la segunda expansión.']], 'A la misma temperatura, menos presión es más entropía: la expansión acaba más a la derecha, en vapor más seco.') },
    { id: 'mt3-recalentamiento-cuentas', titulo: 'Las cuentas', fuente: D('24 y 25'), html: r`
      <p>Ahora hay <b>dos trabajos</b> y <b>dos calores</b>. El punto 6′ es la salida de la turbina de alta y el 5′, la entrada a la siguiente.</p>
      <p>\[ w_T = (h_5 - h_{6'}) + (h_{5'} - h_6) \]</p>
      <p>\[ q_{ac} = (h_5 - h_2) + (h_{5'} - h_{6'}) \]</p>
      <h3>Ejemplo propio</h3>
      <p>Vapor a 500 ºC y 120 bar, recalentado a 20 bar hasta 500 ºC, con condensación a 40 ºC: h<sub>5</sub> = 3.350, h<sub>6′</sub> = 2.936, h<sub>5′</sub> = 3.468, h<sub>6</sub> = 2.466 y h<sub>2</sub> = 183 kJ/kg. La bomba pide 15.</p>
      <p>Trabajo: 414 + 1.002 − 15 = <b>1.401</b>. Calor: 3.167 + 532 = <b>3.699</b>. Rendimiento: <b>37,9 %</b>. Sin recalentar era 36,0 %.</p>`,
      confusion: 'El error típico es olvidar el segundo calor. Si solo cuentas h5 − h2, el rendimiento sale demasiado alto.',
      comprueba: num('c23', 2, 'En un ciclo, h<sub>5</sub> = 3.400, h<sub>6′</sub> = 3.000, h<sub>5′</sub> = 3.500, h<sub>6</sub> = 2.450 y h<sub>2</sub> = 200 kJ/kg. Se desprecia la bomba. ¿Cuál es el rendimiento, en %?', 39.2, '%', () => 1450 / 3700 * 100, 'Trabajo: 400 + 1.050 = 1.450. Calor: 3.200 + 500 = 3.700. Rendimiento: 0,392.') }],
  cierre: ['Se expande una parte, se vuelve a calentar y se termina de expandir.', 'Con la misma p5 suben rendimiento, trabajo y título.', 'Su mayor ventaja es permitir presiones más altas sin mojar los últimos álabes.', 'Hay dos trabajos y dos calores que sumar.'] });
test('mt3-recalentamiento',
  num('q31', 2, 'El vapor sale de la turbina de alta con 2.980 kJ/kg y se recalienta hasta 3.470. Pasan 200 kg/s. ¿Qué potencia térmica hay que darle, en MW?', 98, 'MW', () => 200 * 490 / 1000, '200 · (3.470 − 2.980) = 98.000 kW = 98 MW.', D('24 y 25')),
  una('q32', 2, 'Se sube la presión de recalentamiento con las mismas temperaturas. ¿Cómo sale el vapor de la turbina de baja?', [['Más seco, porque se calienta a más presión.', 'Con más presión y la misma temperatura, la entropía es menor.'], ['Más húmedo, porque empieza con menos entropía.', 0], ['Igual, porque la temperatura no cambia.', 'La temperatura sola no fija el estado.']], 'El punto 5′ se mueve a la izquierda y la expansión acaba en una zona más húmeda.', D('24 y 25')),
  una('q33', 1, '¿Por qué una central nuclear recalienta con vapor vivo?', [['Porque así ahorra una bomba.', 'No cambia el número de bombas.'], ['Porque su vapor está demasiado caliente.', 'Al contrario: es menos caliente que el de carbón.'], ['Porque no tiene gases de combustión.', 0]], 'No hay hogar ni gases calientes con los que recalentar.', D(24)),
  num('q34', 3, 'Con recalentamiento, un ciclo da 1.380 kJ/kg con un rendimiento de 0,38. Sin él, da 1.140 con 0,36. ¿Cuál es el beneficio de recalentar, en %?', 5.26, '%', () => (1 - .36 / .38) * 100, 'El beneficio compara calores a igual potencia: 1 − 0,36 / 0,38 = 0,053. El trabajo por kilo no hace falta.', D('8 y 24')),
  una('q35', 2, 'Desde el punto de vista del ciclo de Carnot equivalente, ¿qué hace el recalentamiento?', [['Baja la temperatura media de cesión.', 'La de cesión no cambia si no cambia el condensador.'], ['Añade calor a una temperatura alta.', 0], ['Reduce el calor que se aporta.', 'Lo aumenta.']], 'El trozo añadido recibe el calor más caliente que la media del ciclo, si la presión está bien elegida.', D('8 y 24')));

/* ---------- 7. Ciclo regenerativo ---------- */
L.push({ id: 'mt3-regenerativo', titulo: 'Precalentar el agua con extracciones', minutos: 15, bloque: 'Turbina de vapor', fuente: D('26 a 30'),
  objetivo: 'Calcular la fracción de vapor que se extrae y explicar por qué menos trabajo por kilo da más rendimiento.',
  pasos: [
    { id: 'mt3-regenerativo-idea', titulo: 'La idea', fuente: D(26), montar: MOT.mezclaA, html: r`
      <p>El agua entra en la caldera a unos 40 ºC. Ese primer calentamiento se hace a poca temperatura y arrastra la media hacia abajo.</p>
      <p>La solución es calentarla con <b>vapor sacado de la turbina</b>, que ya ha trabajado en parte. Se llama ciclo <b>regenerativo</b>.</p>
      <h3>Qué cambia</h3>
      <ul><li>El <b>trabajo por kilo baja</b>: ese vapor no termina de expandirse.</li><li>El <b>calor de la caldera baja todavía más</b>.</li><li>El <b>rendimiento sube</b>.</li></ul>
      <p>El vapor extraído cede su calor de condensación al agua del ciclo en lugar de tirarlo en el condensador.</p>`,
      confusion: 'Menos trabajo por kilo no es peor rendimiento. Para la misma potencia hace falta más caudal de vapor, pero menos combustible.',
      comprueba: una('c24', 2, 'Se añade una extracción a un ciclo sin cambiar el vapor vivo ni el condensador. ¿Qué pasa?', [['Suben el trabajo por kilo y el rendimiento.', 'Parte del vapor deja de expandirse: el trabajo por kilo baja.'], ['Bajan el trabajo por kilo y el rendimiento.', 'El calor de la caldera baja más que el trabajo.'], ['Baja el trabajo por kilo y sube el rendimiento.', 0]], 'La temperatura media de aporte sube porque el agua entra ya caliente en la caldera.') },
    { id: 'mt3-regenerativo-tipos', titulo: 'Dos tipos', fuente: D('26 y 27'), html: r`
      ${MOT.doscal}
      <table><tr><th></th><th>Superficie</th><th>Mezcla</th></tr><tr><td>Los caudales</td><td>No se juntan</td><td>Se juntan</td></tr><tr><td>Presiones</td><td>Pueden ser distintas</td><td>La misma</td></tr><tr><td>Bombas</td><td>Basta una para varios</td><td>Una más detrás de cada uno</td></tr><tr><td>Ventaja</td><td>Sencillez de bombeo</td><td>Calienta mejor y quita los gases</td></tr></table>
      <h3>El desgasificador</h3>
      <p>Es el precalentador de <b>mezcla</b>. Al hervir el agua, salta el oxígeno disuelto, que corroe la caldera. Por eso siempre hay uno.</p>`,
      confusion: 'En el de superficie, la purga es vapor ya condensado. Se manda, perdiendo presión en una válvula, al depósito de presión inmediatamente inferior.',
      comprueba: una('c25', 1, '¿Por qué se pone siempre un precalentador de mezcla?', [['Porque sirve para quitar los gases disueltos.', 0], ['Porque no necesita ninguna bomba.', 'Es al revés: añade una bomba detrás.'], ['Porque trabaja a la presión de la caldera.', 'Trabaja a la presión de su extracción.']], 'Es el desgasificador. Elimina el oxígeno, que ataca los tubos.') },
    { id: 'mt3-regenerativo-mezcla', titulo: 'De mezcla', fuente: D(27), html: r`
      <p>Entra una fracción α de vapor y el resto, 1 − α, de agua fría. Sale un kilo de líquido saturado, con entalpía h<sub>s</sub>:</p>
      <p>\[ \alpha\,h_\alpha + (1-\alpha)\,h_f = h_s \]</p>
      <p>\[ \alpha = \frac{h_s - h_f}{h_\alpha - h_f} \]</p>
      <h3>Con números</h3>
      <p>Vapor extraído a 8 bar con 2.823 kJ/kg, agua del condensador con 168 y líquido saturado a 8 bar con 721:</p>
      <p>α = (721 − 168) / (2.823 − 168) = <b>0,208</b>. Por cada 100 kg de vapor vivo, 21 no llegan al condensador.</p>
      <h3>El trabajo</h3>
      <p>\[ w_T = (h_5 - h_\alpha) + (1-\alpha)(h_\alpha - h_6) \]</p>`,
      confusion: 'No escribas α(hα − h6) como trabajo del vapor extraído. Ese vapor ya no pasa por la última parte de la turbina.',
      comprueba: num('c26', 2, 'Un precalentador de mezcla recibe vapor con 2.750 kJ/kg y agua con 150. Sale líquido saturado con 670. ¿Cuánto vale α, en tanto por uno?', .2, '', () => 520 / 2600, 'α = (670 − 150) / (2.750 − 150) = 520 / 2.600 = 0,20.') },
    { id: 'mt3-regenerativo-superficie', titulo: 'De superficie', fuente: D(26), html: r`
      <p>Aquí no se mezclan: el calor que da el vapor es el que recibe el agua. Si por los tubos pasa todo el caudal:</p>
      <p>\[ \alpha\,(h_\alpha - h_p) = h_{sale} - h_{entra} \]</p>
      <p>\(h_p\) es la entalpía de la <b>purga</b>: líquido saturado a la presión de la extracción, salvo que el enunciado diga otra cosa.</p>
      <h3>Con números</h3>
      <p>Vapor con 2.860 kJ/kg, purga con 763 y agua que pasa de 180 a 720: α = 540 / 2.097 = <b>0,258</b>.</p>
      <h3>¿Y la bomba?</h3>
      <p>El agua que entra por los tubos ya está a la presión de la caldera. Una sola bomba sirve para varios precalentadores de este tipo.</p>`,
      comprueba: num('c27', 2, 'En un precalentador de superficie el vapor entra con 2.900 kJ/kg y la purga sale con 700. El agua pasa de 260 a 645 kJ/kg. ¿Cuánto vale α, en tanto por uno?', .175, '', () => 385 / 2200, 'α = (645 − 260) / (2.900 − 700) = 385 / 2.200 = 0,175.') },
    { id: 'mt3-regenerativo-cuantas', titulo: '¿Cuántas?', fuente: D('28 y 29'), montar: MOT.extrae, html: r`
      <p>Cada extracción nueva mejora <b>menos</b> que la anterior y cuesta lo mismo. Las centrales usan entre <b>4 y 9</b>.</p>
      <ul><li>El agua se calienta lo mismo en cada precalentador, aproximadamente.</li><li>Uno es de mezcla y hace de desgasificador.</li><li>Los demás son de superficie.</li></ul>
      <p>Las centrales de más potencia llevan más, porque el combustible que ahorran paga antes la inversión. Una de 800 MW a 235 bar y 560 ºC combina el recalentamiento con varias extracciones.</p>`,
      comprueba: una('c28', 1, '¿Por qué no se ponen veinte extracciones?', [['Porque el rendimiento empezaría a bajar.', 'Seguiría subiendo, aunque muy poco.'], ['Porque lo que se gana con cada una es cada vez menor.', 0], ['Porque no quedaría vapor en la turbina.', 'La fracción que llega al condensador baja cada vez más despacio.']], 'Es una decisión económica: la última no paga su coste.') },
    { id: 'mt3-regenerativo-caudales', titulo: 'Caudales', fuente: D('28 y 30'), montar: MOT.reparto, html: r`
      <p>Planta con tres extracciones: <b>α</b> a uno de superficie de alta, <b>β</b> al desgasificador y <b>γ</b> a uno de superficie de baja.</p>
      <ol><li>Cada tramo de turbina lleva el caudal que <b>queda</b> tras las extracciones anteriores.</li><li>La purga α cae al desgasificador, que está a menos presión.</li><li>La purga γ cae al condensador.</li></ol>
      <h3>Orden para resolver</h3>
      <p>Empieza por el precalentador de <b>más presión</b>. Con α conocido, plantea el desgasificador y acaba con el de baja.</p>
      <p>En el desgasificador entran tres corrientes: vapor β, purga α y agua, 1 − α − β.</p>`,
      confusion: 'Por la bomba de condensado pasa 1 − α − β, no 1 − α − β − γ. La purga γ vuelve al condensador y también se bombea.',
      comprueba: num('c29', 3, 'Una planta tiene 250 kg/s de vapor vivo, con α = 0,08, β = 0,06 y γ = 0,05. ¿Qué caudal sale de la turbina hacia el condensador, en kg/s?', 202.5, 'kg/s', () => 250 * (1 - .19), '250 · (1 − 0,08 − 0,06 − 0,05) = 202,5 kg/s. Por la bomba de condensado pasan 215.') }],
  cierre: ['El agua se precalienta con vapor extraído: baja el trabajo por kilo y sube el rendimiento.', 'Mezcla: α = (h_s − h_f)/(h_α − h_f). Superficie: α = Δh_agua/(h_α − h_purga).', 'Siempre hay un desgasificador, que es de mezcla.', 'De 4 a 9 extracciones, con el mismo salto de entalpía del agua en cada una.', 'Se resuelve de la presión más alta a la más baja.'] });
test('mt3-regenerativo',
  num('q36', 2, 'Una planta extrae el 18 % del vapor cuando su entalpía es 2.850 kJ/kg. El vapor vivo tiene 3.400 y el de salida, 2.300. ¿Cuánto trabajo da la turbina por kilo de vapor vivo, en kJ/kg?', 1001, 'kJ/kg', () => 550 + .82 * 550, '(3.400 − 2.850) + 0,82 · (2.850 − 2.300) = 550 + 451 = 1.001 kJ/kg.', D(27)),
  una('q37', 2, 'Una central pone extracciones y quiere seguir dando la misma potencia. ¿Qué cambia?', [['Necesita más caudal de vapor y menos combustible.', 0], ['Necesita menos caudal de vapor y menos combustible.', 'Cada kilo da menos trabajo: hace falta más caudal.'], ['Necesita más caudal de vapor y más combustible.', 'El rendimiento sube: gasta menos.']], 'Baja el trabajo por kilo, pero cada kilo necesita mucho menos calor.', D(26)),
  num('q38', 3, 'Con α = 0,2, h<sub>5</sub> = 3.400, h<sub>α</sub> = 2.800, h<sub>6</sub> = 2.250 y agua a la caldera con 720 kJ/kg, ¿cuál es el rendimiento, en %? Desprecia las bombas.', 38.8, '%', () => (600 + .8 * 550) / 2680 * 100, 'Trabajo: 600 + 0,8 · 550 = 1.040. Calor: 3.400 − 720 = 2.680. Rendimiento: 0,388.', D(27)),
  una('q39', 2, '¿A dónde se manda la purga de un precalentador de superficie?', [['A la entrada de la turbina de alta.', 'Es líquido y está a menos presión.'], ['Al depósito de presión inmediatamente inferior.', 0], ['Directamente a la chimenea de la caldera.', 'Es agua del ciclo: no se tira.']], 'Pasa por una válvula que le baja la presión hasta la de ese depósito.', D(26)),
  una('q40', 2, '¿Qué precalentador trabaja a la misma presión en las dos corrientes?', [['El de mezcla.', 0], ['El de superficie.', 'Los tubos separan las corrientes: cada una tiene la suya.'], ['Los dos.', 'En el de superficie pueden ser muy distintas.']], 'En el de mezcla el vapor y el agua están en el mismo depósito.', D('26 y 27')),
  num('q41', 2, 'Una planta tiene α = 0,10 al precalentador de alta, β = 0,07 al desgasificador y γ = 0,08 al de baja, cuya purga vuelve al condensador. ¿Qué porcentaje del vapor vivo pasa por la bomba de condensado?', 83, '%', () => (1 - .17) * 100, '1 − α − β = 0,83. La purga γ vuelve al condensador.', D(28)),
  una('q42', 2, '¿Cómo se reparte el calentamiento del agua entre los precalentadores?', [['Casi todo en el de más presión.', 'Así se gana menos.'], ['El mismo salto de entalpía en cada uno.', 0], ['El mismo caudal de vapor en cada uno.', 'Los caudales salen del balance y no son iguales.']], 'Es el criterio habitual y queda muy cerca del óptimo.', D(28)));

/* ---------- 8. Montaje de la turbina de vapor ---------- */
L.push({ id: 'mt3-montaje', titulo: 'Cómo es una turbina de vapor', minutos: 12, bloque: 'Turbina de vapor', fuente: D('31 a 34'),
  objetivo: 'Reconocer los tipos de rotor, de álabe y de carcasa y saber por qué se usa cada uno.',
  pasos: [
    { id: 'mt3-montaje-secciones', titulo: 'Alta, media y baja', fuente: D(31), html: r`
      <p>Al expandirse, el volumen del vapor se multiplica por cientos o miles. Una sola máquina no puede tener álabes adecuados para todo, así que se divide en <b>una a tres secciones</b>.</p>
      ${MOT.flujos}
      <h3>Dos flujos opuestos</h3>
      <p>La turbina de baja mueve tanto volumen que se reparte en varias en <b>paralelo</b>. Se ponen enfrentadas: el vapor entra por el centro y sale por los dos lados. Los empujes sobre el eje <b>se anulan</b>.</p>`,
      comprueba: una('c30', 1, '¿Qué se consigue con los flujos opuestos en la turbina de baja?', [['Equilibrar el empuje axial.', 0], ['Aumentar la presión de salida.', 'La presión de salida la fija el condensador.'], ['Hacer girar los ejes en sentidos contrarios.', 'Es el mismo eje; lo opuesto es el flujo del vapor.']], 'Además, cada mitad mueve la mitad del volumen y los álabes no son tan largos.') },
    { id: 'mt3-montaje-rotor', titulo: 'Discos o tambor', fuente: D(31), montar: MOT.rotor, html: r`
      <p>El rotor depende de dónde se expande el vapor:</p>
      <ul><li><b>Acción</b>: toda la caída de presión ocurre en las coronas fijas. Se construye con <b>discos</b> y diafragmas.</li><li><b>Reacción</b>: la caída se reparte entre las fijas y las móviles. Se construye con <b>tambor</b>.</li></ul>
      <h3>Por qué el tambor necesita equilibrarse</h3>
      <p>En reacción hay diferencia de presión a los dos lados de cada corona móvil. Todas empujan el eje en el mismo sentido.</p>`,
      confusion: 'Admisión parcial es dar vapor solo por una parte de la corona. Solo se puede en acción: en reacción, el vapor escaparía por los álabes que no lo reciben.',
      comprueba: una('c31', 2, 'Una turbina de reacción y otra de acción aprovechan el mismo salto total con la misma velocidad de álabe. ¿Cuál tiene más escalonamientos?', [['La de acción, porque cada escalonamiento aprovecha menos.', 'Es al revés: cada uno aprovecha más.'], ['La de reacción, porque cada escalonamiento aprovecha menos.', 0], ['Las dos los mismos, porque el salto total es igual.', 'Cambia el salto que aprovecha cada uno.']], 'A igual velocidad de álabe, un escalonamiento de acción aprovecha aproximadamente el doble que uno de reacción.') },
    { id: 'mt3-montaje-puntas', titulo: 'Unir las puntas', fuente: D(32), montar: MOT.puntas, html: r`
      <p>Un álabe largo es una lámina que <b>vibra</b>. Unir unos con otros los hace más rígidos y evita la rotura por fatiga.</p>
      <p>La unión estorba al vapor si está a media altura, y lo ayuda si está en la punta: la <b>llanta</b> reduce la fuga entre el álabe y la carcasa.</p>`,
      comprueba: una('c32', 2, '¿Qué unión reduce las vibraciones pero estorba el paso del vapor?', [['La llanta incorporada.', 'Está en la punta, fuera del paso.'], ['La llanta remachada.', 'También está en la punta.'], ['El zunchado.', 0]], 'El alambre o la banda cruza el canal a media altura. También concentra tensiones en los agujeros.') },
    { id: 'mt3-montaje-raices', titulo: 'Agarrar el álabe', fuente: D(33), html: r`
      <p>La raíz soporta la fuerza centrífuga, que puede ser de muchas toneladas por álabe.</p>
      ${MOT.raices}
      <ul><li><b>Raíz de abeto</b>: entra en dirección axial. Varias superficies de apoyo: soporta mucha carga.</li><li><b>Cola de milano</b>: entra en dirección tangencial. Barata, para álabes cortos de alta y media.</li><li><b>Horquilla</b>: se fija con pasadores. Se usa en baja y es fácil de sustituir.</li></ul>`,
      comprueba: una('c33', 2, 'Álabes cortos en una sección de alta presión, con poca carga y buscando poco coste. ¿Qué raíz va bien?', [['La cola de milano.', 0], ['La raíz de abeto.', 'Sirve, pero es más cara y está pensada para mucha carga.'], ['La horquilla con pasadores.', 'Es típica de la sección de baja.']], 'Un álabe corto tiene poca masa: la fuerza centrífuga es moderada.') },
    { id: 'mt3-montaje-carcasa', titulo: 'La carcasa', fuente: D(34), montar: MOT.carcasa, html: r`
      <p>Se fabrica en <b>dos mitades</b>, partidas por un plano horizontal, para poder montar el rotor. Las une una brida con espárragos que se aprietan en caliente.</p>
      <h3>En alta presión</h3>
      <p>Se pone <b>doble carcasa</b>. Entre las dos hay vapor a una presión intermedia: cada pared aguanta menos y puede ser más fina. Las paredes y bridas finas se calientan antes y sufren menos tensiones térmicas en el arranque.</p>
      <h3>En baja presión</h3>
      <p>Basta con chapa soldada. Es muy grande, pero la diferencia de presión con el exterior es de 1 bar como mucho.</p>`,
      comprueba: num('c34', 1, 'Una carcasa doble tiene 200 bar dentro y 60 bar entre las dos paredes. ¿Qué salto de presión aguanta la pared interior, en bar?', 140, 'bar', () => 200 - 60, '200 − 60 = 140 bar. La exterior aguanta 60 − 1 = 59 bar.') }],
  cierre: ['De una a tres secciones. La de baja, con flujos opuestos.', 'Discos: acción, pocos escalonamientos, admisión parcial posible y casi sin empuje axial.', 'Tambor: reacción, más escalonamientos y empuje axial que hay que equilibrar.', 'Raíz de abeto, mucha carga; cola de milano, álabes cortos; horquilla, baja presión.', 'Doble carcasa en alta; chapa soldada en baja.'] });
test('mt3-montaje',
  una('q43', 2, '¿Qué característica es de una turbina de reacción?', [['Coronas fijas montadas en diafragmas.', 'Es de la de acción, con discos.'], ['Rotor de tambor y empuje axial importante.', 0], ['Admisión parcial en el primer escalonamiento.', 'Solo se puede en acción.']], 'La caída de presión en los álabes móviles empuja el eje.', D(31)),
  una('q44', 1, '¿Por qué se parte la carcasa por un plano horizontal?', [['Para poder meter y sacar el rotor.', 0], ['Para que el vapor salga por abajo.', 'La salida no obliga a partirla.'], ['Para reducir la fuga por los extremos.', 'De eso se encargan los laberintos.']], 'El rotor es de una pieza y no puede entrar por los extremos.', D(34)),
  una('q45', 2, '¿Qué ventaja tiene la llanta frente al zunchado?', [['Permite álabes sin raíz.', 'La raíz hace falta siempre.'], ['Reduce la fuga de vapor por la punta.', 0], ['Elimina la fuerza centrífuga.', 'Añade masa: la aumenta un poco.']], 'Cierra el hueco entre el álabe y la carcasa, y no estorba en el canal.', D(32)),
  una('q46', 2, '¿Por qué conviene que las bridas de una turbina de alta sean finas?', [['Porque pesan menos al transportar la turbina.', 'No es la razón principal.'], ['Porque se calientan de forma más uniforme.', 0], ['Porque no hace falta apretarlas.', 'Los espárragos se aprietan siempre, y en caliente.']], 'Una brida gruesa tarda en calentarse y sufre tensiones térmicas en cada arranque.', D(34)),
  una('q47', 1, '¿Dónde se usa una carcasa de chapa soldada?', [['En la sección de alta.', 'Ahí hace falta doble carcasa.'], ['En la sección de baja.', 0], ['En las dos por igual.', 'La presión es muy distinta.']], 'Es enorme, pero apenas soporta diferencia de presión.', D(34)));

/* ---------- 9. Cierres y erosión ---------- */
L.push({ id: 'mt3-cierres', titulo: 'Fugas y gotas', minutos: 8, bloque: 'Turbina de vapor', fuente: D('35 y 36'),
  objetivo: 'Explicar qué escapa por cada extremo del eje y por qué las gotas dañan los últimos álabes.',
  pasos: [
    { id: 'mt3-cierres-laberinto', titulo: 'Cerrar sin tocar', fuente: D(35), montar: MOT.laberinto, html: r`
      <p>El eje sale de la carcasa y no puede rozar con ella. En el hueco se pone un <b>laberinto</b>: una serie de dientes. En cada uno el fluido pierde presión y así pasa muy poco.</p>
      <h3>Cada extremo tiene su problema</h3>
      <div class="esquema"><div class="tono-g"><b>Lado de alta</b><strong>Quiere salir vapor</strong><p>Dentro hay mucha más presión. La fuga se aprovecha en una etapa de menor presión.</p></div><div class="tono-a"><b>Lado de baja</b><strong>Quiere entrar aire</strong><p>Dentro hay vacío. Se mete vapor de sellado para que no pase.</p></div></div>
      <p>El vapor de sellado que sale se recoge en el <b>condensador de vahos</b>, a una presión algo menor que la atmosférica.</p>`,
      confusion: 'Que entre aire no es un problema de seguridad, sino de rendimiento: el aire no condensa y sube la presión del condensador.',
      comprueba: una('c35', 2, 'Falla el vapor de sellado de la turbina de baja. ¿Qué se nota?', [['Escapa vapor a la sala de turbinas.', 'Dentro hay menos presión que fuera.'], ['Sube la presión del condensador.', 0], ['Baja la temperatura del vapor vivo.', 'No tiene relación con la caldera.']], 'Entra aire, que no condensa. Se acumula en el condensador y quita vacío.') },
    { id: 'mt3-cierres-diafragma', titulo: 'Fugas por dentro', fuente: D(35), html: r`
      <p>También hay laberintos <b>dentro</b> de la turbina, entre un escalonamiento y el siguiente. El vapor intenta pasar junto al eje sin cruzar los álabes: ese vapor no da trabajo.</p>
      ${GRAF.fig('Dónde hay laberintos', '<table><tr><th>Sitio</th><th>Qué evita</th></tr><tr><td>Extremo de alta</td><td>Que salga vapor</td></tr><tr><td>Extremo de baja</td><td>Que entre aire</td></tr><tr><td>Entre el diafragma y el eje</td><td>Que el vapor se salte un escalonamiento</td></tr></table>')}
      <p>En una turbina de discos el hueco del diafragma está cerca del eje, con un radio pequeño. La superficie de fuga también es pequeña.</p>`,
      comprueba: una('c36', 1, '¿Qué evita el laberinto de un diafragma?', [['Que el vapor pase de un escalonamiento a otro sin trabajar.', 0], ['Que entre aire desde la sala de turbinas.', 'Eso lo evita el del extremo de baja.'], ['Que el rotor se desplace a lo largo del eje.', 'De eso se encarga el cojinete de empuje.']], 'Cierra el paso junto al eje y obliga al vapor a cruzar las coronas.') },
    { id: 'mt3-cierres-gotas', titulo: 'Las gotas', fuente: D(36), montar: MOT.gotas, html: r`
      <p>En los últimos escalonamientos el vapor lleva agua. Las gotas son pesadas y van <b>más lentas</b> que el vapor.</p>
      ${MOT.dorso}
      <p>El álabe, que se mueve deprisa, las alcanza y las golpea con el <b>dorso</b>. El daño es mayor en la <b>punta</b>, donde la velocidad es más alta y se acumula el agua.</p>
      <h3>Dos consecuencias</h3>
      <ul><li><b>Erosión</b>. Se protege el borde con estelita, una aleación muy dura.</li><li><b>Rendimiento</b>. Se pierde un 1 % por cada 1 % de humedad.</li></ul>`,
      comprueba: una('c37', 2, '¿En qué zona del álabe hay más erosión por gotas?', [['En la raíz, por la cara cóncava.', 'La velocidad es menor y el golpe llega por el otro lado.'], ['En la punta, por la cara cóncava.', 'La gota lenta golpea por el dorso.'], ['En la punta, por el dorso.', 0]], 'La gota lenta se queda atrás y el álabe la golpea con la cara convexa.') }],
  cierre: ['El laberinto cierra el hueco sin rozar.', 'Por el lado de alta quiere salir vapor. Por el de baja quiere entrar aire.', 'El vapor de sellado impide que entre aire en la zona de baja.', 'Las gotas golpean el dorso, cerca de la punta. Se protege con estelita.', 'Un 1 % de humedad quita aproximadamente un 1 % de rendimiento.'] });
test('mt3-cierres',
  una('q48', 2, '¿Por qué hay que inyectar vapor en el cierre de baja y no en el de alta?', [['Porque en el de baja el laberinto tiene menos dientes.', 'El número de dientes no es la razón.'], ['Porque en el de baja la presión interior es menor que la atmosférica.', 0], ['Porque en el de alta el vapor estropearía los dientes.', 'Por ahí pasa vapor todo el tiempo.']], 'En el de alta la fuga va siempre hacia fuera: nunca entra aire.', D(35)),
  num('q49', 2, 'Un grupo de escalonamientos rendiría 0,90 con vapor seco. El vapor entra seco y sale con un título de 0,88. Si se pierde un punto de rendimiento por cada 1 % de humedad media, ¿qué rendimiento tiene, en %?', 84, '%', () => 90 - 6, 'Humedad media: (0 + 12) / 2 = 6 %. Rendimiento: 90 − 6 = 84 %.', D(36)),
  una('q50', 1, '¿Para qué sirve la estelita?', [['Para proteger el álabe de la erosión.', 0], ['Para sellar el hueco con la carcasa.', 'De eso se ocupan la llanta y los laberintos.'], ['Para aislar el álabe del calor.', 'Los últimos álabes trabajan fríos.']], 'Es una aleación dura que se pone en el borde que golpean las gotas.', D(36)),
  una('q51', 2, 'La fuga del cierre de alta se lleva a una etapa posterior. ¿Por qué?', [['Para que ese vapor todavía dé trabajo.', 0], ['Para calentar el aire de la sala.', 'Sería tirarlo.'], ['Para subir la presión de la etapa.', 'El caudal es pequeño y no se busca eso.']], 'Todavía tiene presión y energía: se aprovecha donde la presión es menor.', D(35)));

/* ---------- 10. Turbinas de gas ---------- */
L.push({ id: 'mt3-gas', titulo: 'La turbina de gas', minutos: 12, bloque: 'Turbina de gas', fuente: D('38 a 45'),
  objetivo: 'Describir una turbina de gas y elegir entre uno o dos ejes y entre industrial o aeroderivada.',
  pasos: [
    { id: 'mt3-gas-que', titulo: 'Tres piezas', fuente: D(38), html: r`
      <p>El compresor toma aire del ambiente, la cámara quema combustible en él y la turbina expande los gases. Es de <b>combustión interna</b> y ciclo <b>abierto</b>.</p>
      ${MOT.plantaG}
      <h3>Rendimiento efectivo</h3>
      <p>\[ \eta_e = \frac{\dot W_e}{\dot m_f H_c} \qquad \dot W_e = M_e\,2\pi n \]</p>
      <h3>Frente a la planta de vapor</h3>
      <ul><li>Mucha más potencia por kilo y por volumen.</li><li>Arranca en menos de cinco minutos.</li><li>Los gases llegan a unos 1.600 ºC, pero necesita combustibles limpios.</li><li>Va desde decenas de kW hasta unos 600 MW.</li></ul>`,
      confusion: '«Turbina de gas» es el motor entero, con su compresor y su cámara. También se llama así a la última de las tres piezas. El nombre no viene del gas natural, sino de que trabaja con gases.',
      comprueba: una('c38', 1, '¿Por qué una turbina de gas puede trabajar con gases a 1.600 ºC y una planta de vapor se queda en 600?', [['Porque el gas pesa menos que el vapor.', 'No tiene relación con la temperatura admisible.'], ['Porque el calor nace dentro del fluido y los álabes se refrigeran.', 0], ['Porque sus materiales son más baratos y se cambian a menudo.', 'Son aleaciones caras.']], 'En la de vapor todo el calor atraviesa tubos metálicos, que están más calientes que el vapor.') },
    { id: 'mt3-gas-usos', titulo: 'Para qué se usa', fuente: D(39), html: r`
      ${MOT.usos}
      <p>También mueve helicópteros y turbohélices.</p>
      <h3>Dos ideas</h3>
      <p>Para cubrir <b>puntas</b> de demanda importan el arranque rápido y el coste bajo, no el rendimiento: funciona pocas horas. En <b>base</b> pasa lo contrario, y ahí gana el ciclo combinado.</p>`,
      confusion: 'La potencia en cogeneración cambia mucho según la fuente: aquí se dice menos de 5 MW y, más adelante, de 1 a 100 MW. Lo habitual en la industria son pocos megavatios.',
      comprueba: una('c39', 2, 'Una isla necesita cubrir dos horas de mucha demanda cada tarde. ¿Qué conviene más?', [['Una central de vapor de carbón.', 'Tarda horas en arrancar.'], ['Un ciclo combinado de tres niveles de presión.', 'Es caro y rinde bien, pero solo compensa con muchas horas.'], ['Una turbina de gas de ciclo simple.', 0]], 'Arranca en minutos y cuesta poco. Que gaste más importa menos con tan pocas horas.') },
    { id: 'mt3-gas-ejes', titulo: 'Uno o dos ejes', fuente: D(40), montar: MOT.ejes, html: r`
      <table><tr><th></th><th>Un eje</th><th>Dos ejes</th></tr><tr><td>Carga típica</td><td>Alternador</td><td>Bombas, compresores, hélices</td></tr><tr><td>Par con la carga parada</td><td>Nulo</td><td>Alto</td></tr><tr><td>Respuesta</td><td>Rápida</td><td>Más lenta</td></tr><tr><td>Escape a carga parcial</td><td>Se enfría</td><td>Casi constante</td></tr></table>
      <p>En la de dos ejes, la primera turbina solo mueve el compresor. Ese conjunto se llama <b>generador de gas</b>. La segunda, la <b>turbina de potencia</b>, mueve la carga.</p>`,
      confusion: 'La turbina de potencia no mueve el compresor. En los problemas de dos ejes, el trabajo de la turbina de alta es igual al del compresor, salvo el rendimiento mecánico.',
      comprueba: una('c40', 2, 'Hay que mover un compresor de gasoducto que arranca en carga y cambia de régimen. ¿Qué turbina conviene?', [['La de un eje, porque regula mejor a régimen constante.', 'Aquí el régimen cambia y hay que arrancar en carga.'], ['La de dos ejes, porque da par con la carga parada.', 0], ['Cualquiera, porque el rendimiento es parecido.', 'Lo que decide es el par al arrancar.']], 'La turbina de potencia recibe gas aunque no gire todavía.') },
    { id: 'mt3-gas-tipos', titulo: 'Industrial o aeroderivada', fuente: D(41), html: r`
      <p>La <b>industrial</b> se diseña para estar en tierra. La <b>aeroderivada</b> parte de un motor de avión: se cambia la tobera por una turbina de potencia.</p>
      <table><tr><th></th><th>Industrial</th><th>Aeroderivada</th></tr><tr><td>Potencia</td><td>Hasta 600 MW</td><td>Hasta 150 MW</td></tr><tr><td>Peso</td><td>Pesada</td><td>Ligera</td></tr><tr><td>Relación de compresión</td><td>12 a 26</td><td>Hasta 44</td></tr><tr><td>Escape</td><td>590 a 670 ºC</td><td>410 a 540 ºC</td></tr><tr><td>Arranque</td><td>Rápido</td><td>Muy rápido</td></tr><tr><td>Mantenimiento</td><td>Espaciado</td><td>Frecuente y corto</td></tr></table>
      <p>Las aeroderivadas rinden más en ciclo simple. Las industriales dejan el escape más caliente, que es lo que quiere un ciclo combinado.</p>`,
      comprueba: una('c41', 2, 'Se busca la turbina de gas para un ciclo combinado de 500 MW. ¿Cuál encaja mejor?', [['Una industrial, por su potencia y su escape caliente.', 0], ['Una aeroderivada, por su rendimiento en ciclo simple.', 'Su escape es más frío y su potencia no llega.'], ['Una micro, por su recuperador y su poco ruido.', 'Da menos de 0,4 MW.']], 'El vapor necesita gases a unos 600 ºC.') },
    { id: 'mt3-gas-tendencias', titulo: 'Tamaño y rendimiento', fuente: D('43 a 45'), html: r`
      <p>En los catálogos se ven tres tendencias:</p>
      <ol><li>El rendimiento <b>crece con el tamaño</b>: del 33 % en las pequeñas al 44 % en las mayores.</li><li>A la misma potencia, las aeroderivadas rinden más, porque comprimen más.</li><li>La temperatura de entrada a la turbina ha subido hasta unos 1.600 ºC, gracias a la refrigeración de los álabes.</li></ol>
      <h3>¿Por qué rinden menos las pequeñas?</h3>
      <p>Los huecos entre álabe y carcasa no se reducen en proporción, y en álabes tan pequeños no caben canales de refrigeración. Pierden más y trabajan más frías.</p>
      <p>Esta última explicación no está en las diapositivas; es la habitual en los libros de turbomáquinas.</p>`,
      comprueba: num('c42', 2, 'Una turbina de gas da 60 MW en el eje con un rendimiento efectivo de 0,40. El combustible tiene Hc = 48.000 kJ/kg. ¿Cuánto gasta, en kg/s?', 3.125, 'kg/s', () => 60000 / .4 / 48000, '60.000 / 0,40 = 150.000 kW. Entre 48.000: 3,125 kg/s.') }],
  cierre: ['Compresor, cámara y turbina. Combustión interna y ciclo abierto.', 'Mucha potencia específica y arranque en minutos.', 'Un eje: electricidad a régimen constante. Dos ejes: cargas mecánicas que arrancan paradas.', 'Industrial: grande y con el escape caliente. Aeroderivada: ligera y con mucha relación de compresión.', 'El rendimiento crece con la potencia.'] });
test('mt3-gas',
  una('q52', 1, '¿Qué es el generador de gas en una turbina de dos ejes?', [['El compresor, la cámara y la turbina que lo mueve.', 0], ['El alternador unido a la turbina de potencia.', 'Eso es la carga.'], ['La cámara de combustión por sí sola.', 'Falta quien comprima el aire.']], 'Ese conjunto entrega gas caliente a presión a la turbina de potencia.', D(40)),
  una('q53', 2, 'Baja la carga de una turbina de gas de un eje a régimen constante. ¿Qué le pasa al escape?', [['Se enfría.', 0], ['Se calienta.', 'Se quema menos combustible con el mismo aire.'], ['No cambia.', 'Eso es propio de la de dos ejes.']], 'El caudal de aire casi no cambia y se quema menos: baja la temperatura en toda la turbina.', D(40)),
  una('q54', 2, 'Una aeroderivada tiene mejor rendimiento en ciclo simple que una industrial del mismo tamaño. ¿Por qué no se usa siempre en ciclos combinados?', [['Porque su escape es más frío.', 0], ['Porque no puede mover un alternador.', 'Sí puede, con su turbina de potencia.'], ['Porque necesita refrigeración por agua.', 'Se refrigera con aire.']], 'Con más relación de compresión, los gases salen más fríos y dan menos vapor.', D('41 y 44')),
  num('q55', 2, 'Una turbina de gas da 25 MW a 7.200 rpm. ¿Qué par hay en el eje, en kN·m?', 33.2, 'kN·m', () => 25e6 / (2 * Math.PI * 120) / 1000, 'n = 120 vueltas/s. M = 25 · 10⁶ / (2π · 120) = 33.157 N·m = 33,2 kN·m.', D(38)),
  una('q56', 2, '¿Qué turbina de gas suele tener más relación de compresión?', [['La industrial pesada.', 'Suele estar entre 12 y 26.'], ['La aeroderivada.', 0], ['La microturbina.', 'Trabaja con 3 o 5.']], 'Hereda la relación de compresión del motor de avión, que puede pasar de 40.', D('41 y 44')),
  una('q57', 2, 'Una turbina de gas de emergencia funciona unas veinte horas al año. ¿Qué característica pesa menos?', [['El coste de la máquina.', 'Con tan pocas horas, manda la inversión.'], ['La rapidez de arranque.', 'Es la razón de tenerla.'], ['El rendimiento a plena carga.', 0]], 'Con tan pocas horas, el combustible gastado es muy poco.', D(39)));

/* ---------- 11. Cuentas de la turbina de gas ---------- */
L.push({ id: 'mt3-cuentas', titulo: 'Las cuentas de la turbina de gas', minutos: 16, bloque: 'Turbina de gas', fuente: D('46 a 51'),
  objetivo: 'Resolver un ciclo simple de turbina de gas de principio a fin.',
  pasos: [
    { id: 'mt3-cuentas-compresor', titulo: 'Compresor', fuente: D(46), html: r`
      <p>Se trabaja con <b>temperaturas de parada en kelvin</b> y con la relación de compresión \( \rho_c = p_{02}/p_{01} \).</p>
      <p>\[ T_{02} = T_{01} + \frac{T_{01}}{\eta_{iC}}\left(\rho_c^{\frac{\gamma_a-1}{\gamma_a}} - 1\right) \]</p>
      <p>\[ w_C = c_{pa}\,(T_{02} - T_{01}) \]</p>
      <p>Para el aire se toma c<sub>pa</sub> = 1,005 kJ/(kg·K) y γ<sub>a</sub> = 1,4, con lo que el exponente vale 0,286.</p>
      <h3>Con números</h3>
      <p>Aire a 288 K, ρ<sub>c</sub> = 12 y η = 0,85: 12<sup>0,286</sup> = 2,034. T<sub>02</sub> = 288 + 288 · 1,034 / 0,85 = <b>638 K</b>. Trabajo: 1,005 · 350 = <b>352 kJ/kg</b>.</p>
      <p>Si el filtro de aire pierde presión, p<sub>01</sub> es menor que la atmosférica.</p>`,
      confusion: 'El rendimiento divide el aumento de temperatura, no la temperatura final.',
      comprueba: num('c43', 2, 'Un compresor toma aire a 300 K con ρ<sub>c</sub> = 8 y η<sub>i</sub> = 0,82. Con γ = 1,4, ¿a qué temperatura sale, en K?', 596.9, 'K', () => 300 + 300 * (8 ** ka - 1) / .82, '8^0,286 = 1,811. Aumento: 300 · 0,811 / 0,82 = 296,9 K. Salida: 596,9 K.') },
    { id: 'mt3-cuentas-camara', titulo: 'Cámara', fuente: D(47), html: r`
      <p>El <b>dosado</b> F es el combustible por kilo de aire. El balance de energía da:</p>
      <p>\[ F = \frac{c_{pge}T_{03} - c_{pa}T_{02}}{\eta_{cc}H_c - c_{pge}T_{03}} \]</p>
      <p>Y si lo que se busca es la temperatura:</p>
      <p>\[ T_{03} = \frac{c_{pa}T_{02} + \eta_{cc}F H_c}{(1+F)\,c_{pge}} \]</p>
      <p>Para los gases de escape se toma c<sub>pge</sub> = 1,15 kJ/(kg·K) y γ<sub>ge</sub> = 1,3.</p>
      <h3>Con números</h3>
      <p>Con T<sub>02</sub> = 638 K, T<sub>03</sub> = 1.473 K, η<sub>cc</sub> = 0,99 y Hc = 48.000: F = (1.694 − 641) / (47.520 − 1.694) = <b>0,0230</b>.</p>
      <p>Es muy pobre: la mitad o menos del estequiométrico. El aire que sobra enfría los gases hasta lo que aguanta la turbina. La presión baja un poco: p<sub>03</sub> = p<sub>02</sub> − Δp<sub>cc</sub>.</p>`,
      confusion: 'Aquí la temperatura entra entera, en kelvin, porque aire y gases tienen distinto cp. No basta con restar temperaturas.',
      comprueba: num('c44', 2, 'Entra aire a 650 K y salen gases a 1.400 K. Con cp = 1,005 y 1,15, η<sub>cc</sub> = 1 y Hc = 43.000 kJ/kg, ¿qué dosado hace falta?', .0231, '', () => (1.15 * 1400 - 1.005 * 650) / (43000 - 1.15 * 1400), 'F = (1.610 − 653,3) / (43.000 − 1.610) = 956,7 / 41.390 = 0,0231.') },
    { id: 'mt3-cuentas-turbina', titulo: 'Turbina y balance', fuente: D('48 y 51'), montar: MOT.cuentasG, html: r`
      <p>\[ T_{04} = T_{03} - \eta_{iT}T_{03}\left(1 - \rho_t^{-\frac{\gamma_{ge}-1}{\gamma_{ge}}}\right) \]</p>
      <p>\( \rho_t = p_{03}/p_{04} \) es la relación de expansión y p<sub>04</sub> = p<sub>00</sub> + Δp<sub>esc</sub>. Sin pérdidas de carga, ρ<sub>t</sub> = ρ<sub>c</sub>. El exponente de los gases vale 0,231.</p>
      <h3>Por kilo de aire</h3>
      <p>\[ w_T = (1+F)\,c_{pge}(T_{03} - T_{04}) \]</p>
      <p>\[ w_i = w_T - w_C \qquad q = F H_c \qquad \eta_i = \frac{w_i}{q} \]</p>
      <h3>Terminar el ejemplo</h3>
      <p>Con ρ<sub>t</sub> = 12 y η = 0,89: T<sub>04</sub> = <b>901 K</b>, w<sub>T</sub> = 673, w<sub>i</sub> = 673 − 352 = <b>321 kJ/kg</b>. q = 0,0230 · 48.000 = 1.103. Rendimiento: <b>29,1 %</b>.</p>`,
      confusion: 'Todo va por kilo de aire. Por eso la turbina lleva 1 + F: por ella pasan el aire y el combustible.',
      comprueba: num('c45', 3, 'Entran gases a 1.500 K en una turbina con ρ<sub>t</sub> = 14, η<sub>i</sub> = 0,90 y γ = 1,3. ¿A qué temperatura salen, en K?', 884.2, 'K', () => 1500 - 1500 * .9 * (1 - 14 ** -kg), '14^−0,231 = 0,5439. Caída: 1.500 · 0,90 · 0,4561 = 615,7 K. Salida: 884,2 K.') },
    { id: 'mt3-cuentas-poli', titulo: 'Rendimiento politrópico', fuente: D(49), montar: MOT.poli, html: r`
      <p>Si se cambia ρ<sub>c</sub> en un estudio, no es justo dejar fijo el rendimiento interno. Comprimir más <b>recalienta</b> el aire y cada escalonamiento parte de aire más caliente.</p>
      <p>El rendimiento <b>politrópico</b> η<sub>p</sub> es el de un escalonamiento muy pequeño. Se toma igual en toda la máquina.</p>
      <p>\[ \eta_{iC} = \frac{\rho^{k} - 1}{\rho^{k/\eta_p} - 1} \qquad \eta_{iT} = \frac{1 - \rho^{-k\,\eta_p}}{1 - \rho^{-k}} \qquad k = \frac{\gamma-1}{\gamma} \]</p>
      <p>Al crecer ρ, el rendimiento interno del compresor <b>baja</b> y el de la turbina <b>sube</b>. La turbina recupera parte del calor de sus propias irreversibilidades.</p>`,
      confusion: 'Con el mismo rendimiento politrópico, la turbina siempre tiene mejor rendimiento interno que el compresor.',
      comprueba: una('c46', 2, 'Dos compresores tienen el mismo rendimiento politrópico, 0,90. El A comprime 10 veces y el B, 40. ¿Cuál tiene mejor rendimiento interno?', [['El A, porque comprime menos.', 0], ['El B, porque comprime más.', 'En el compresor ocurre lo contrario.'], ['Los dos igual, porque el politrópico es el mismo.', 'El interno depende también de la relación de compresión.']], 'Con ρ = 10 da 0,864 y con ρ = 40, 0,840.') }],
  cierre: ['Todo con temperaturas de parada en kelvin y por kilo de aire.', 'Compresor: γ = 1,4 y cp = 1,005. Gases: γ = 1,3 y cp = 1,15.', 'F sale del balance de la cámara, con T03 y T02 enteras.', 'w_i = (1 + F)·cp·(T03 − T04) − cp·(T02 − T01), y η_i = w_i/(F·Hc).', 'Al crecer ρ, el rendimiento interno del compresor baja y el de la turbina sube.'] });
test('mt3-cuentas',
  num('q58', 2, 'Una turbina de gas tiene w<sub>T</sub> = 720 y w<sub>C</sub> = 390 kJ/kg, con F = 0,022 y Hc = 48.000 kJ/kg. ¿Cuál es su rendimiento interno, en %?', 31.25, '%', () => 330 / (.022 * 48000) * 100, 'wi = 330 kJ/kg. q = 0,022 · 48.000 = 1.056. Rendimiento: 0,3125.', D(51)),
  num('q59', 2, 'Una turbina de gas da 300 kJ/kg de trabajo interno y 30 MW de potencia interna. ¿Qué caudal de aire toma, en kg/s?', 100, 'kg/s', () => 30000 / 300, '30.000 / 300 = 100 kg/s de aire. El trabajo específico va por kilo de aire.', D(51)),
  una('q60', 2, 'La cámara de combustión pierde un 4 % de presión. ¿Qué cambia en las cuentas?', [['La relación de compresión del compresor.', 'El compresor sigue haciendo lo mismo.'], ['La relación de expansión de la turbina.', 0], ['La temperatura de entrada a la turbina.', 'La fija el combustible que se quema.']], 'ρt = p03/p04 baja, así que la turbina da menos trabajo.', D('47 y 48')),
  num('q61', 3, 'Aire a 288 K entra en un compresor con ρ = 16 y rendimiento politrópico 0,90. Con γ = 1,4, ¿a qué temperatura sale, en K?', 694.5, 'K', () => 288 * 16 ** (ka / .9), 'T02 = T01 · ρ^(k/ηp) = 288 · 16^0,3175 = 694 K.', D(49)),
  una('q62', 1, '¿Por qué aparece 1 + F en el trabajo de la turbina?', [['Porque por ella pasan aire y combustible.', 0], ['Porque el combustible se quema en la turbina.', 'Se quema antes, en la cámara.'], ['Porque corrige las pérdidas de presión.', 'Esas van en la relación de expansión.']], 'Por cada kilo de aire pasan 1 + F kilos de gases.', D(51)),
  num('q63', 2, 'Una turbina de gas quema 1,5 kg/s con un dosado de 0,02. ¿Qué caudal de gases pasa por la turbina, en kg/s?', 76.5, 'kg/s', () => 1.5 / .02 * 1.02, 'Aire: 1,5 / 0,02 = 75 kg/s. Gases: 75 + 1,5 = 76,5 kg/s.', D('47 y 51')),
  una('q64', 2, 'Se aumenta el combustible sin tocar el aire ni el compresor. ¿Qué sube?', [['T<sub>02</sub>.', 'La temperatura a la salida del compresor no depende del combustible.'], ['T<sub>03</sub>.', 0], ['p<sub>01</sub>.', 'Es la presión de entrada del aire.']], 'Más dosado es más temperatura a la entrada de la turbina.', D(47)));

/* ---------- 12. Relación de compresión óptima ---------- */
L.push({ id: 'mt3-optimo', titulo: '¿Cuánto hay que comprimir?', minutos: 11, bloque: 'Turbina de gas', fuente: D('52 a 56'),
  objetivo: 'Distinguir la relación de compresión de máximo trabajo de la de máximo rendimiento y saber cómo cambian con la temperatura.',
  pasos: [
    { id: 'mt3-optimo-ideal', titulo: 'Con máquinas perfectas', fuente: D('52 y 54'), montar: MOT.idealG, html: r`
      <p>Si no hubiera irreversibilidades y el fluido fuera siempre aire, el rendimiento solo dependería de la relación de compresión:</p>
      <p>\[ \eta_i = 1 - \frac{1}{\rho^{\frac{\gamma-1}{\gamma}}} \]</p>
      <p>Comprimir más sería siempre mejor y la temperatura no importaría.</p>
      <h3>Con máquinas reales</h3>
      <p>Cambian dos cosas: el rendimiento <b>depende de T<sub>03</sub></b> y tiene un <b>máximo</b>. Si se comprime demasiado, las pérdidas del compresor y de la turbina se comen el trabajo.</p>`,
      confusion: 'La fórmula 1 − ρ^(−0,286) es solo del ciclo ideal. No la uses si el problema da rendimientos internos.',
      comprueba: num('c47', 1, 'Un ciclo ideal de aire tiene ρ = 10 y γ = 1,4. ¿Cuál es su rendimiento, en %?', 48.2, '%', () => (1 - 10 ** -ka) * 100, '1 − 10^−0,286 = 1 − 0,518 = 0,482.') },
    { id: 'mt3-optimo-dos', titulo: 'Dos máximos', fuente: D(56), montar: MOT.optimo, html: r`
      <p>El trabajo y el rendimiento no alcanzan el máximo a la vez. La relación de compresión de <b>máximo rendimiento es mayor</b> que la de <b>máximo trabajo</b>.</p>
      ${GRAF.fig('Relación de compresión de cada máximo, según el modelo', '<table><tr><th>T03</th><th>Máximo trabajo</th><th>Máximo rendimiento</th></tr><tr><td>1.200 ºC</td><td>13</td><td>30</td></tr><tr><td>1.400 ºC</td><td>16</td><td>43</td></tr></table>')}
      <p>Los gráficos de las diapositivas dan valores algo menores, 11 y 28, y 15 y 40. El modelo es el mismo; cambia algún dato que no se indica.</p>
      <h3>Por qué</h3>
      <p>Pasado el máximo de trabajo, w<sub>i</sub> baja despacio, pero el aire llega más caliente a la cámara y el combustible baja más deprisa. El cociente todavía mejora.</p>`,
      confusion: 'El punto de máximo trabajo es el de la máquina más pequeña. El de máximo rendimiento es el que menos combustible gasta.',
      comprueba: una('c48', 2, 'Una turbina de gas trabaja en su relación de compresión de máximo trabajo. Se sube un poco. ¿Qué pasa?', [['Baja el trabajo y baja el rendimiento.', 'El rendimiento todavía no ha llegado a su máximo.'], ['Baja el trabajo y sube el rendimiento.', 0], ['Sube el trabajo y sube el rendimiento.', 'El trabajo ya estaba en su máximo.']], 'El máximo de rendimiento está más a la derecha, con más compresión.') },
    { id: 'mt3-optimo-elige', titulo: 'Elegir entre los dos', fuente: D(56), html: r`
      <p>El <b>rango de diseño</b> está entre los dos máximos. Fuera de él no interesa: se pierde en las dos cosas.</p>
      <div class="esquema"><div class="tono-p"><b>Cerca del máximo trabajo</b><strong>Máquina más barata</strong><p>Más ligera y con menos escalonamientos.</p></div><div class="tono-g"><b>Cerca del máximo rendimiento</b><strong>Menos combustible</strong><p>Compensa si funciona muchas horas en ciclo simple.</p></div></div>
      <h3>¿Y si sube T<sub>03</sub>?</h3>
      <p>Suben los dos máximos y los dos se mueven a relaciones de compresión <b>mayores</b>. Por eso las turbinas modernas comprimen más: porque aguantan más temperatura.</p>`,
      comprueba: una('c49', 2, 'Mejoran los materiales y T<sub>03</sub> puede subir 150 ºC. ¿Qué hay que hacer con la relación de compresión para aprovecharlo?', [['Subirla.', 0], ['Bajarla.', 'Los dos óptimos se mueven hacia valores mayores.'], ['Dejarla igual.', 'Se ganaría algo, pero no todo lo posible.']], 'Con más temperatura, los dos óptimos piden más compresión.') }],
  cierre: ['Ciclo ideal: el rendimiento solo depende de ρ.', 'Ciclo real: el rendimiento depende también de T03 y tiene un máximo.', 'ρ de máximo rendimiento mayor que ρ de máximo trabajo.', 'Se diseña entre las dos.', 'Al subir T03, los dos óptimos se mueven a más compresión.'] });
test('mt3-optimo',
  una('q65', 1, 'En una turbina de gas real, ¿qué relación de compresión es mayor?', [['La de máximo trabajo específico.', 'Es la menor de las dos.'], ['La de máximo rendimiento.', 0], ['Son iguales.', 'Solo coinciden las curvas en que las dos tienen un máximo.']], 'Al pasar del máximo de trabajo, el combustible baja más deprisa que el trabajo.', D(56)),
  una('q66', 2, 'Una turbina para un barco debe ser lo más ligera posible. ¿Hacia dónde se lleva la relación de compresión?', [['Hacia la de máximo trabajo.', 0], ['Hacia la de máximo rendimiento.', 'Daría una máquina con más escalonamientos y más aire por kW.'], ['Por encima de las dos.', 'Se perdería trabajo y rendimiento.']], 'Más trabajo por kilo de aire es menos aire para la misma potencia.', D(56)),
  una('q67', 2, 'En el ciclo ideal de aire, ¿qué efecto tiene subir T<sub>03</sub>?', [['Sube el rendimiento y no cambia el trabajo.', 'Es justo al revés.'], ['Sube el trabajo y no cambia el rendimiento.', 0], ['Suben el trabajo y el rendimiento.', 'Eso ocurre en el ciclo real.']], 'El rendimiento ideal solo depende de ρ, pero el trabajo crece con la temperatura.', D('52 y 56')),
  num('q68', 2, 'Un ciclo ideal de aire con γ = 1,4 debe rendir el 55 %. ¿Qué relación de compresión necesita?', 16.36, '', () => .45 ** (-1 / ka), 'ρ = (1 − 0,55)^(−1/0,286) = 0,45^−3,5 = 16,4.', D(54)),
  una('q69', 3, 'Una turbina con la relación de compresión de máximo rendimiento deja los gases a 480 ºC. Otra igual, con la de máximo trabajo, a 640 ºC. ¿Cuál conviene para un ciclo combinado?', [['La de máximo rendimiento, siempre.', 'En un ciclo combinado cuenta el rendimiento del conjunto.'], ['La de máximo trabajo, por su escape.', 0], ['Ninguna: hace falta un recuperador.', 'El recuperador enfriaría el escape que quiere la caldera.']], 'La caldera de recuperación aprovecha mucho mejor un escape a 640 ºC. Por eso las turbinas industriales comprimen menos que las aeroderivadas.', D('56 y 77')));

/* ---------- 13. Recuperador ---------- */
L.push({ id: 'mt3-recuperador', titulo: 'Turbina de gas con recuperador', minutos: 9, bloque: 'Turbina de gas', fuente: D('57 a 59'),
  objetivo: 'Saber cuándo se puede aprovechar el escape para precalentar el aire y calcular cuánto combustible ahorra.',
  pasos: [
    { id: 'mt3-recuperador-idea', titulo: 'No tirar el escape', fuente: D(57), html: r`
      <p>Los gases salen de la turbina a varios cientos de grados. El <b>ciclo regenerativo</b> los usa para calentar el aire antes de la cámara.</p>
      ${MOT.plantaRec}
      <p>El trabajo <b>casi no cambia</b>: el compresor y la turbina son los mismos. Lo que baja es el combustible.</p>
      <h3>Inconvenientes</h3>
      <p>El intercambiador es aire contra gases: grande, pesado y caro. Además añade pérdidas de presión, que quitan un poco de trabajo.</p>`,
      confusion: 'Regenerativo significa cosas distintas. En la turbina de vapor se extrae vapor para calentar el agua y baja el trabajo por kilo. En la de gas se usa el escape y el trabajo casi no cambia.',
      comprueba: una('c50', 1, '¿Qué reduce el recuperador?', [['El trabajo del compresor.', 'El compresor hace lo mismo.'], ['El combustible.', 0], ['La temperatura de entrada a la turbina.', 'Se mantiene.']], 'El aire llega a la cámara ya caliente y hace falta menos combustible para la misma T03.') },
    { id: 'mt3-recuperador-condicion', titulo: 'Cuándo se puede', fuente: D('57 y 58'), montar: MOT.recup, html: r`
      <p>El calor solo pasa si el escape está más caliente que el aire comprimido: <b>T<sub>04</sub> &gt; T<sub>02</sub></b>. Eso obliga a comprimir <b>poco</b>.</p>
      <h3>Efectividad</h3>
      <p>\[ \varepsilon = \frac{T'_{02} - T_{02}}{T_{04} - T_{02}} \]</p>
      <p>Compara lo que se calienta el aire con lo máximo posible, que sería igualar T<sub>04</sub>.</p>
      <h3>El nuevo óptimo</h3>
      <p>Con ε = 0,90 y 1.400 ºC, el rendimiento máximo pasa a ser 0,45 con ρ ≈ 8. En el ciclo simple era 0,40, y con ρ ≈ 43. Se ganan unos 5 puntos con una máquina que comprime cinco veces menos.</p>`,
      confusion: 'Con recuperador, comprimir más empeora el rendimiento a partir de ρ ≈ 8. Con mucha compresión, el escape sale más frío que el aire y el recuperador no sirve.',
      comprueba: num('c51', 2, 'El aire sale del compresor a 520 K y los gases, de la turbina a 880 K. La efectividad del recuperador es 0,85. ¿A qué temperatura llega el aire a la cámara, en K?', 826, 'K', () => 520 + .85 * 360, '520 + 0,85 · (880 − 520) = 826 K.') },
    { id: 'mt3-recuperador-uso', titulo: 'Dónde se usa', fuente: D(59), html: r`
      <p>Sobre todo en <b>microturbinas</b>. Son tan pequeñas que su compresor, de un solo escalonamiento, no puede pasar de 3 a 5 de relación de compresión. Sin recuperador rendirían muy poco.</p>
      ${GRAF.barras('Rendimiento de microturbinas con recuperador', [['De 12 kW', 25, 'p', '25 %'], ['De 30 kW a 1 MW', 33, 'p', '26 a 33 %']], { max: 50 })}
      <p>Los gases que salen del recuperador siguen a unos 250 a 280 ºC. Todavía sirven para calentar agua, así que muchas trabajan en <b>cogeneración</b>.</p>`,
      comprueba: una('c52', 2, '¿Por qué una microturbina lleva recuperador y una aeroderivada no?', [['Porque la microturbina comprime poco y su escape sale muy caliente.', 0], ['Porque la aeroderivada quema otro combustible.', 'El combustible no decide.'], ['Porque el recuperador solo funciona a poca potencia.', 'Funciona a cualquier potencia si T04 supera a T02.']], 'En la aeroderivada, con ρ de 30 o 40, el aire comprimido está casi tan caliente como el escape, o más.') }],
  cierre: ['El escape calienta el aire: mismo trabajo, menos combustible.', 'Solo sirve si T04 > T02, así que pide poca compresión.', 'ε = (T′02 − T02)/(T04 − T02).', 'El rendimiento máximo sube unos 5 puntos y llega con ρ ≈ 8.', 'Es típico de las microturbinas.'] });
test('mt3-recuperador',
  num('q70', 2, 'En un recuperador, el aire pasa de 210 a 560 ºC y los gases entran a 620 ºC. ¿Cuál es la efectividad, en %?', 85.4, '%', () => 350 / 410 * 100, '(560 − 210) / (620 − 210) = 350 / 410 = 0,854. Como es un cociente de diferencias, vale en ºC.', D(58)),
  una('q71', 2, 'Una turbina tiene T<sub>02</sub> = 500 ºC y T<sub>04</sub> = 460 ºC. ¿Qué haría un recuperador?', [['Ahorrar un poco de combustible.', 'El calor iría en sentido contrario.'], ['Enfriar el aire antes de la cámara.', 0], ['Aumentar el trabajo de la turbina.', 'La turbina no cambia.']], 'El aire está más caliente que el escape. Haría falta más combustible.', D('57 y 58')),
  num('q72', 3, 'Un ciclo simple da 280 kJ/kg con F = 0,020 y Hc = 48.000 kJ/kg. Con recuperador da lo mismo y F baja a 0,0145. ¿Cuántos puntos sube el rendimiento?', 11.06, 'puntos', () => 280 / 48000 * (1 / .0145 - 1 / .02) * 100, 'De 280/960 = 29,2 % a 280/696 = 40,2 %: 11,1 puntos.', D(58)),
  una('q73', 2, '¿Qué efecto tiene la pérdida de presión del recuperador?', [['Reduce el trabajo de la turbina.', 0], ['Aumenta el trabajo de la turbina.', 'Reduce la relación de expansión.'], ['No afecta al trabajo de la turbina.', 'Baja p03 y sube p04.']], 'Las pérdidas en los dos lados hacen que la turbina tenga menos relación de expansión.', D(57)),
  una('q74', 2, 'Con recuperador, ¿dónde está la relación de compresión de máximo rendimiento?', [['Por encima de la de máximo trabajo.', 'Eso es en el ciclo simple.'], ['Por debajo de la de máximo trabajo.', 0], ['En la misma que la de máximo trabajo.', 'Según el modelo, 8 frente a 17 a 1.400 ºC.']], 'Es lo contrario que en el ciclo simple: con poca compresión el recuperador trabaja mejor.', D(58)));

/* ---------- 14. Escalonar compresión y combustión ---------- */
L.push({ id: 'mt3-escalones', titulo: 'Enfriar a medias, quemar dos veces', minutos: 14, bloque: 'Turbina de gas', fuente: D('60 a 70'),
  objetivo: 'Comparar los cuatro ciclos de turbina de gas y elegir uno según el uso.',
  pasos: [
    { id: 'mt3-escalones-enfriar', titulo: 'Enfriar entre compresores', fuente: D('60 y 61'), html: r`
      <p>Comprimir aire caliente cuesta más que comprimir aire frío. Se comprime en dos partes y, entre una y otra, un <b>enfriador intermedio</b> baja la temperatura.</p>
      ${MOT.plantaInt}
      <ul><li>Baja w<sub>C</sub> y <b>sube el trabajo</b> del ciclo.</li><li>El aire llega más <b>frío</b> a la cámara: hace falta más combustible.</li><li>A la misma ρ, el rendimiento casi no cambia. Mejora cuando se comprime mucho.</li></ul>`,
      confusion: 'Enfriar ahorra trabajo, no combustible. Por kilo de aire se quema más. El rendimiento sube solo si el trabajo crece más que el calor.',
      comprueba: una('c53', 2, 'Se añade un enfriador intermedio sin cambiar ρ ni T<sub>03</sub>. ¿Qué le pasa al combustible por kilo de aire?', [['Sube, porque el aire llega más frío a la cámara.', 0], ['Baja, porque el compresor gasta menos.', 'El compresor lo mueve la turbina; no gasta combustible directamente.'], ['No cambia, porque T03 es la misma.', 'Cambia la temperatura desde la que se calienta.']], 'Hay que calentar más grados, desde una T02 más baja.') },
    { id: 'mt3-escalones-reparto', titulo: 'El mejor reparto', fuente: D(60), montar: MOT.partida, html: r`
      <p>Si el aire vuelve a la temperatura inicial y los dos compresores rinden igual, el trabajo mínimo sale con relaciones de compresión <b>iguales</b>:</p>
      <p>\[ \rho_{c1} = \rho_{c2} = \sqrt{\rho_c} \]</p>
      <p>Las relaciones se <b>multiplican</b>: dos de 5 dan 25, no 10.</p>
      <h3>Combina bien con el recuperador</h3>
      <p>El aire sale más frío del compresor y el escape no cambia. Hay más diferencia de temperatura para recuperar. Hay máquinas con las dos cosas, para barcos y para generación de unos cientos de kW, con rendimientos de 42 a 44 %.</p>`,
      comprueba: num('c54', 1, 'Una compresión total de 36 se reparte en dos compresores iguales con enfriador ideal. ¿Qué relación tiene cada uno?', 6, '', () => Math.sqrt(36), '√36 = 6. Las dos relaciones se multiplican: 6 · 6 = 36.') },
    { id: 'mt3-escalones-secuencial', titulo: 'Combustión secuencial', fuente: D('65 y 66'), html: r`
      <p>Los gases de la primera turbina todavía tienen mucho oxígeno. Se queman otra vez en una <b>segunda cámara</b> y se expanden en otra turbina.</p>
      ${MOT.plantaSec}
      <ul><li><b>Sube el trabajo</b>: parte de la expansión se hace con gas recalentado.</li><li><b>Baja el rendimiento</b> en ciclo simple: el calor de la segunda cámara entra a menos presión.</li><li>El escape sale <b>muy caliente</b>.</li></ul>
      <p>Por eso su sitio natural es el <b>ciclo combinado</b>. Una máquina de este tipo da 370 MW con un 41 % y una relación de compresión de 35.</p>
      <p>Lo mejor es que las dos turbinas tengan la misma entrada, T<sub>03</sub>, y la misma relación de expansión, √ρ<sub>c</sub>.</p>`,
      confusion: 'En la turbina de vapor, recalentar sube el rendimiento. En la de gas, quemar dos veces lo baja. Lo que comparten es el aumento de trabajo.',
      comprueba: una('c55', 2, '¿Por qué se fabrican turbinas de gas de combustión secuencial si rinden menos en ciclo simple?', [['Porque su escape caliente mejora el ciclo combinado.', 0], ['Porque necesitan menos compresión que las demás.', 'Trabajan con relaciones de compresión altas.'], ['Porque gastan menos combustible por kilo de aire.', 'Gastan más: queman dos veces.']], 'La turbina de vapor recupera lo que parece perderse, y la máquina da más potencia por kilo de aire.') },
    { id: 'mt3-escalones-compara', titulo: 'Los cuatro, a la vez', fuente: D('68 a 70'), montar: MOT.compara4, html: r`
      <table><tr><th>Ciclo</th><th>Trabajo</th><th>Rendimiento</th><th>Escape</th></tr><tr><td>Simple</td><td>Referencia</td><td>Referencia</td><td>Referencia</td></tr><tr><td>Recuperador</td><td>Igual</td><td>Mucho mayor con ρ baja</td><td>Más frío</td></tr><tr><td>Compresión escalonada</td><td>Mayor</td><td>Mayor con ρ alta</td><td>Igual</td></tr><tr><td>Combustión secuencial</td><td>Mayor</td><td>Menor</td><td>Mucho más caliente</td></tr></table>
      <p>Compara siempre a la misma relación de compresión y la misma T<sub>03</sub>. Prueba el simulador con ρ = 8 y con ρ = 40: el orden cambia.</p>`,
      comprueba: una('c56', 3, 'Necesitas el mejor rendimiento en ciclo simple y puedes usar una relación de compresión muy alta. ¿Qué ciclo eliges?', [['Con recuperador.', 'Con mucha compresión, T04 cae por debajo de T02.'], ['Compresión escalonada con enfriador.', 0], ['Combustión secuencial.', 'Es el de menor rendimiento.']], 'Con ρ alta es el que más rinde: hasta unos 3 puntos más que el simple.') }],
  cierre: ['Enfriador intermedio: menos trabajo de compresión y más trabajo neto.', 'Reparto óptimo: relaciones iguales, √ρ.', 'Combustión secuencial: más trabajo, menos rendimiento y escape muy caliente.', 'Recuperador con ρ baja; compresión escalonada con ρ alta.', 'La secuencial combina bien con una turbina de vapor; el enfriador, con un recuperador.'] });
test('mt3-escalones',
  una('q75', 2, '¿Qué dos mejoras se ayudan entre sí?', [['Enfriador intermedio y recuperador.', 0], ['Combustión secuencial y compresión muy baja.', 'La secuencial pide más compresión.'], ['Recuperador y compresión muy alta.', 'Con mucha compresión no hay nada que recuperar.']], 'El enfriador deja el aire más frío y aumenta la diferencia con el escape.', D('60 y 61')),
  num('q76', 2, 'Dos compresores con enfriador tienen relaciones de compresión de 4 y 7. ¿Cuál es la total?', 28, '', () => 4 * 7, 'Se multiplican: 4 · 7 = 28. No es el reparto óptimo, que sería 5,3 y 5,3.', D(60)),
  num('q77', 3, 'Aire a 288 K, ρ total 16, compresores ideales y enfriador que vuelve a 288 K. Con cp = 1,005 y γ = 1,4, ¿cuánto trabajo pide la compresión en dos partes iguales, en kJ/kg?', 281.3, 'kJ/kg', () => 2 * 1.005 * 288 * (4 ** ka - 1), 'Cada una, de ρ = 4: 1,005 · 288 · (4^0,286 − 1) = 140,7. Total: 281 kJ/kg. Sin enfriar serían 350.', D(60)),
  una('q78', 2, 'Con la misma ρ y la misma T<sub>03</sub>, ¿qué ciclo deja los gases más calientes?', [['El simple.', 'Expande hasta el final en una sola turbina.'], ['El de combustión secuencial.', 0], ['El que lleva recuperador.', 'Enfría los gases antes de soltarlos.'], ['El de compresión escalonada.', 'Su turbina es igual que la del simple.']], 'La última turbina recibe gas otra vez a T03 y solo lo expande √ρ veces.', D(68)),
  una('q79', 2, 'Con la misma ρ y la misma T<sub>03</sub>, ¿dónde sale el escape a la misma temperatura que en el ciclo simple?', [['En la compresión escalonada.', 0], ['En la combustión secuencial.', 'Sale mucho más caliente.'], ['En el ciclo con recuperador.', 'Sale más frío, salvo que el recuperador no trabaje.']], 'El enfriador cambia el compresor, no la turbina.', D(68)),
  una('q80', 2, '¿Por qué se puede quemar por segunda vez sin meter más aire?', [['Porque el primer dosado es muy pobre.', 0], ['Porque el combustible lleva su propio oxígeno.', 'Los combustibles habituales no lo llevan.'], ['Porque la turbina de alta mete aire.', 'La turbina expande gases, no aspira aire.']], 'Se usa mucho aire de más para limitar la temperatura. Sobra oxígeno.', D(65)));

/* ---------- 15. Piezas de la turbina de gas ---------- */
L.push({ id: 'mt3-piezas', titulo: 'Las piezas de la turbina de gas', minutos: 13, bloque: 'Turbina de gas', fuente: D('71 a 75'),
  objetivo: 'Explicar cómo se construyen el compresor, los álabes de la turbina y la cámara, y qué problema resuelve cada solución.',
  pasos: [
    { id: 'mt3-piezas-rotor', titulo: 'Rotor del compresor', fuente: D(71), html: r`
      <p>Hay dos opciones: discos con álabes encajados, o el disco y los álabes de <b>una sola pieza</b>, que se llama <i>blisk</i>. Pesa menos y es más corto. Se usa sobre todo en aviación militar, porque reparar un álabe obliga a tocar todo el disco.</p>
      ${MOT.fijar}
      <table><tr><th>Fijación</th><th>Ventaja</th><th>Inconveniente</th></tr><tr><td>Axial</td><td>Se cambia un álabe suelto</td><td>Más cara</td></tr><tr><td>Circunferencial</td><td>Más barata</td><td>Hay que desmontar los demás</td></tr></table>`,
      comprueba: una('c57', 2, 'En una turbina de gas se quiere cambiar álabes sueltos con la mínima parada. ¿Qué fijación conviene?', [['Axial, con una ranura para cada álabe.', 0], ['Circunferencial, con una ranura común.', 'Hay que sacar los demás para llegar al dañado.'], ['Disco y álabes en una sola pieza.', 'No se puede sustituir un álabe suelto.']], 'Cada álabe sale por su ranura sin tocar a los vecinos.') },
    { id: 'mt3-piezas-estator', titulo: 'Estátor y ángulos', fuente: D('72 y 73'), html: r`
      <p>Los álabes fijos se montan de dos formas: <b>con llanta</b>, sujetos por los dos extremos y más resistentes, para los primeros escalonamientos; o en <b>voladizo</b>, más sencillos, para el resto.</p>
      <p>Los primeros suelen ser de <b>titanio</b>, ligero. Los últimos, de aleación de <b>níquel</b>, porque el aire ya está muy caliente.</p>
      <h3>Geometría variable</h3>
      <p>Al bajar el caudal, el aire llega a los álabes con un ángulo malo y el compresor puede entrar en <b>bombeo</b>. Girar los álabes fijos de la entrada (VIGV) y de las primeras etapas corrige el ángulo.</p>
      <p>También sirve para bajar la carga: con menos aire, la turbina de gas da menos potencia sin enfriar tanto el escape.</p>
      <h3>Álabes torsionados</h3>
      <p>La punta se mueve más rápido que la raíz. El ángulo del álabe cambia con la altura para recibir bien el fluido en cada punto.</p>`,
      confusion: 'Una de las diapositivas (p. 73) atribuye los problemas con caudales bajos a los álabes de geometría variable. Es al revés: los tienen los de geometría fija.',
      comprueba: una('c58', 2, '¿Para qué se giran los álabes fijos de entrada del compresor?', [['Para aumentar la temperatura de los gases.', 'La temperatura la fija el combustible.'], ['Para adaptar el ángulo del aire cuando baja el caudal.', 0], ['Para equilibrar el empuje axial del rotor.', 'De eso se ocupa el cojinete de empuje.']], 'Mantienen un buen ángulo de entrada en los álabes móviles y alejan el bombeo.') },
    { id: 'mt3-piezas-alabes', titulo: 'Álabes de turbina', fuente: D(74), montar: MOT.alabeR, html: r`
      <p>Los gases llegan más calientes de lo que aguanta el metal. Se combinan tres defensas:</p>
      <ol><li>Aleaciones de <b>níquel</b>, a menudo de un solo cristal.</li><li><b>Refrigeración</b> con aire sangrado del compresor.</li><li>Recubrimiento cerámico, la <b>barrera térmica</b>.</li></ol>
      <h3>No sale gratis</h3>
      <p>El aire sangrado ha costado trabajo de compresión y no pasa por la cámara. Subir T<sub>03</sub> a base de más refrigeración llega a un punto en que ya no compensa.</p>`,
      confusion: 'El aire que refrigera los álabes sale del compresor a varios cientos de grados. Refrigera porque está más frío que los gases, no porque esté frío.',
      comprueba: una('c59', 2, '¿Qué refrigeración separa el metal de los gases con una capa de aire?', [['La interna.', 'El aire va por canales dentro del álabe.'], ['La de película.', 0], ['La barrera térmica.', 'Es un recubrimiento cerámico, no aire.']], 'El aire sale por agujeros de la superficie y envuelve el álabe.') },
    { id: 'mt3-piezas-camara', titulo: 'La cámara', fuente: D(75), montar: MOT.camaraG, html: r`
      <p>El aire sale del compresor demasiado rápido para mantener una llama. Un <b>difusor</b> lo frena y después entra por zonas.</p>
      <h3>Cuatro disposiciones</h3>
      <table><tr><th>Tipo</th><th>Cómo es</th></tr><tr><td>Multitubular</td><td>Varias cámaras separadas alrededor del eje</td></tr><tr><td>Tuboanular</td><td>Tubos de llama dentro de un anillo común</td></tr><tr><td>Anular</td><td>Un solo anillo: compacta y ligera</td></tr><tr><td>Externa</td><td>Fuera de la máquina: grande y fácil de mantener</td></tr></table>
      <p>Las industriales suelen usar varias cámaras, que se cambian de una en una. Las aeroderivadas, la anular.</p>`,
      comprueba: una('c60', 2, '¿Qué hace la zona de dilución?', [['Enfría los gases hasta lo que aguanta la turbina.', 0], ['Mantiene la llama con una recirculación.', 'Eso ocurre en la zona primaria.'], ['Frena el aire que llega del compresor.', 'Eso lo hace el difusor.']], 'Mete el aire que no ha hecho falta para quemar y reparte la temperatura.') }],
  cierre: ['Fijación axial: se cambia un álabe suelto. Circunferencial: más barata.', 'Primeros álabes de titanio; últimos y turbina, de níquel.', 'La geometría variable corrige el ángulo del aire a caudal bajo.', 'Álabes de turbina: níquel, refrigeración interna o por película y barrera térmica.', 'Cámara: difusor, zona primaria, secundaria y de dilución.'] });
test('mt3-piezas',
  una('q81', 1, '¿De dónde sale el aire que refrigera los álabes de la turbina?', [['Del ambiente, con un ventilador.', 'No tendría presión para entrar en la turbina.'], ['Del compresor de la propia máquina.', 0], ['Del escape, después de la turbina.', 'Está caliente y sin presión.']], 'Tiene que estar a más presión que los gases que rodean al álabe.', D(74)),
  una('q82', 2, '¿Por qué los álabes están torsionados?', [['Porque la velocidad del álabe cambia con la altura.', 0], ['Porque así pesan menos en la punta.', 'El peso se reduce estrechando la sección.'], ['Porque el fluido entra girando en sentido contrario.', 'No es la razón de que cambie con la altura.']], 'La velocidad periférica crece con el radio y, con ella, el ángulo de entrada relativo.', D(73)),
  una('q83', 2, 'Los últimos álabes del compresor son de aleación de níquel. ¿Por qué no de titanio?', [['Porque el titanio pesa más.', 'Pesa menos: por eso se usa en los primeros.'], ['Porque el aire ya está muy caliente al final.', 0], ['Porque el níquel es más barato.', 'No es el motivo.']], 'Con ρ = 20 el aire sale a más de 450 ºC.', D(72)),
  una('q84', 2, '¿Qué tipo de cámara es más compacta?', [['La externa.', 'Es la que más ocupa.'], ['La multitubular.', 'Tiene varias carcasas separadas.'], ['La anular.', 0]], 'Es un solo anillo alrededor del eje. Es lo habitual en motores de avión.', D(75)),
  una('q85', 3, '¿Por qué hay un límite a subir T<sub>03</sub> con más refrigeración?', [['Porque el aire de refrigeración cuesta trabajo y no pasa por la cámara.', 0], ['Porque la relación de compresión tiene que bajar al subir T<sub>03</sub>.', 'El óptimo se mueve a más compresión.'], ['Porque el combustible no puede arder por encima de 1.600 ºC.', 'La llama supera los 2.000 ºC.']], 'Llega un momento en que lo que se gana en el ciclo se pierde en aire sangrado.', D('45 y 74')));

/* ---------- 16. Ciclo combinado ---------- */
L.push({ id: 'mt3-combinado', titulo: 'El ciclo combinado', minutos: 15, bloque: 'Combinado y cogeneración', fuente: D('77 a 82'),
  objetivo: 'Calcular el rendimiento de un ciclo combinado y explicar por qué se usan varios niveles de presión.',
  pasos: [
    { id: 'mt3-combinado-idea', titulo: 'Dos motores en fila', fuente: D(77), html: r`
      <p>La turbina de gas recibe el calor muy caliente, pero también lo suelta caliente. La de vapor lo suelta casi a temperatura ambiente, pero no puede recibirlo tan caliente. Juntas tienen <b>lo mejor de cada una</b>.</p>
      ${MOT.flujoCC}
      <p>La <b>caldera de recuperación</b> (CRC) usa los gases de escape para producir vapor. De la potencia total, unos dos tercios son de la turbina de gas y un tercio, de la de vapor.</p>
      <h3>Con las ideas de Carnot</h3>
      <p>Se aporta calor a la temperatura de la cámara y se cede a la del condensador. Por eso llega al <b>60 %</b>, más que cualquier otro motor térmico.</p>`,
      confusion: 'El ciclo de vapor no necesita quemar nada más. Su calor es el que la turbina de gas iba a tirar.',
      comprueba: una('c61', 1, 'En un ciclo combinado de 450 MW, ¿cuánto da la turbina de vapor, más o menos?', [['Unos 50 MW.', 'Es poco: aporta cerca de un tercio.'], ['Unos 150 MW.', 0], ['Unos 300 MW.', 'Eso es lo que da la turbina de gas.']], 'La turbina de vapor da un tercio de la potencia total: 450 / 3 = 150 MW.') },
    { id: 'mt3-combinado-rendimiento', titulo: 'El rendimiento', fuente: D('77 y 79'), montar: MOT.cc, html: r`
      <p>La turbina de gas convierte η<sub>TG</sub> del combustible. El resto va en los gases. La caldera recupera η<sub>CRC</sub> de ese resto y el ciclo de vapor convierte η<sub>TV</sub> de lo recuperado:</p>
      <p>\[ \eta_{CC} = \eta_{TG} + (1-\eta_{TG})\,\eta_{CRC}\,\eta_{TV} \]</p>
      <h3>Con números</h3>
      <p>η<sub>TG</sub> = 0,38, η<sub>CRC</sub> = 0,80 y η<sub>TV</sub> = 0,36: 0,38 + 0,62 · 0,80 · 0,36 = <b>0,559</b>.</p>
      <p>El rendimiento de la caldera de recuperación compara el calor que recibe el agua con el que llevan los gases respecto al ambiente. Depende de cuánto se enfríen: por eso importa la temperatura de la <b>chimenea</b>.</p>`,
      confusion: 'Los rendimientos no se suman directamente. El del ciclo de vapor solo se aplica al calor que queda y que además se ha recuperado.',
      comprueba: num('c62', 2, 'Un ciclo combinado tiene η<sub>TG</sub> = 0,40, η<sub>CRC</sub> = 0,85 y η<sub>TV</sub> = 0,38. ¿Cuál es su rendimiento, en %?', 59.4, '%', () => (.4 + .6 * .85 * .38) * 100, '0,40 + 0,60 · 0,85 · 0,38 = 0,40 + 0,194 = 0,594.') },
    { id: 'mt3-combinado-tq', titulo: 'El diagrama T-Q', fuente: D(78), montar: MOT.tq, html: r`
      <p>Muestra cómo se enfrían los gases y cómo se calienta el agua. Los gases van en línea recta. El agua tiene una <b>meseta</b>: hierve a temperatura constante.</p>
      <table><tr><th>Diferencia</th><th>Dónde</th><th>Valor</th></tr><tr><td>Pinch</td><td>Gases menos saturación, al salir del evaporador</td><td>8 a 15 ºC</td></tr><tr><td>Approach</td><td>Saturación menos agua, al salir del economizador</td><td>5 a 10 ºC</td></tr><tr><td>Extremo caliente</td><td>Gases de entrada menos vapor vivo</td><td>20 a 35 ºC</td></tr></table>
      <p>El approach evita que el agua empiece a hervir en el economizador. Un pinch menor recupera más calor, pero pide mucha más superficie.</p>`,
      confusion: 'Subir la presión del vapor mejora el ciclo de vapor, pero sube la meseta: los gases se enfrían menos y se recupera menos calor.',
      comprueba: una('c63', 2, 'Se reduce el pinch de 15 a 8 ºC. ¿Qué ocurre?', [['Se produce más vapor y hace falta más superficie.', 0], ['Se produce menos vapor y hace falta menos superficie.', 'Es lo que pasa al aumentarlo.'], ['Se produce más vapor con la misma superficie.', 'Con menos diferencia de temperatura hace falta más superficie.']], 'Los gases ceden más calor antes de llegar al economizador, con menos diferencia de temperatura.') },
    { id: 'mt3-combinado-niveles', titulo: 'Varios niveles', fuente: D('79 a 81'), html: r`
      <p>Con una sola presión hay que elegir: alta, para que el vapor rinda, o baja, para enfriar bien los gases. La solución es producir vapor a <b>dos o tres presiones</b>.</p>
      ${MOT.niveles}
      <p>El segundo nivel suma casi 2 puntos. El tercero, 0,3. Las líneas de gases y agua quedan más juntas y se pierde menos capacidad de dar trabajo.</p>
      <h3>¿Por qué baja a veces el rendimiento del ciclo de vapor?</h3>
      <p>Con dos niveles, parte del vapor es de baja presión y rinde menos: de 39,6 a 37,9 %. Pero se recupera mucho más calor y el conjunto gana.</p>`,
      comprueba: una('c64', 2, 'Al pasar de uno a dos niveles, el ciclo de vapor rinde menos y la planta rinde más. ¿Por qué?', [['Porque la turbina de gas también mejora.', 'Es la misma turbina de gas.'], ['Porque se recupera bastante más calor de los gases.', 0], ['Porque se quema algo más de combustible.', 'El combustible es el mismo.']], 'El producto η_CRC · η_TV sube: 0,756 · 0,396 = 0,299 y 0,874 · 0,379 = 0,331.') },
    { id: 'mt3-combinado-ejes', titulo: 'Disposición', fuente: D(82), montar: MOT.ejesCC, html: r`
      <div class="esquema"><div class="tono-p"><b>Monoeje</b><strong>Un alternador</strong><p>Menos espacio y menos coste. Se arranca y se para todo junto, salvo que lleve embrague.</p></div><div class="tono-g"><b>Multieje</b><strong>2 × 1 o 3 × 1</strong><p>Varias turbinas de gas y una de vapor. Más flexible: puede funcionar solo una parte.</p></div></div>
      <p>El primer número es el de turbinas de gas y el segundo, el de turbinas de vapor.</p>`,
      comprueba: una('c65', 1, '¿Qué significa un ciclo combinado 2 × 1?', [['Dos turbinas de gas y una de vapor.', 0], ['Dos niveles de presión y un recalentamiento.', 'Los números cuentan turbinas.'], ['Dos turbinas de vapor y una de gas.', 'El primer número es el de las de gas.']], 'Cada turbina de gas tiene su caldera y las dos alimentan la misma turbina de vapor.') }],
  cierre: ['La turbina de vapor aprovecha el escape de la de gas.', 'η_CC = η_TG + (1 − η_TG)·η_CRC·η_TV. Llega al 60 %.', 'Pinch de 8 a 15 ºC, approach de 5 a 10 ºC.', 'Más niveles de presión enfrían mejor los gases. El segundo gana mucho más que el tercero.', 'Monoeje: más barato. Multieje: más flexible.'] });
test('mt3-combinado',
  num('q86', 2, 'Un ciclo combinado tiene una turbina de gas de 300 MW con un rendimiento de 0,40 y una de vapor de 145 MW. ¿Cuál es el rendimiento de la planta, en %?', 59.3, '%', () => 445 / 750 * 100, 'Combustible: 300 / 0,40 = 750 MW. (300 + 145) / 750 = 0,593.', D(77)),
  num('q87', 2, 'Los gases salen de la turbina a 620 ºC y de la chimenea a 100 ºC. El ambiente está a 20 ºC. Con cp constante, ¿cuál es el rendimiento de la caldera de recuperación, en %?', 86.7, '%', () => 520 / 600 * 100, '(620 − 100) / (620 − 20) = 0,867.', D('77 y 79')),
  una('q88', 2, '¿Para qué sirve el approach?', [['Para que el agua no hierva dentro del economizador.', 0], ['Para que los gases no condensen en la chimenea.', 'Eso depende de la temperatura de la chimenea.'], ['Para proteger los álabes de la turbina de vapor.', 'Se refiere al agua antes del calderín.']], 'El agua llega al calderín unos grados por debajo de la saturación.', D(78)),
  una('q89', 2, 'En una caldera de un nivel se sube la presión del vapor con el mismo pinch. ¿Qué le pasa a la chimenea?', [['Sale más caliente.', 0], ['Sale más fría.', 'La meseta sube y los gases ceden menos calor.'], ['No cambia.', 'Depende de la temperatura de saturación.']], 'El agua hierve a más temperatura y los gases dejan de ceder calor antes.', D('78 y 79')),
  una('q90', 2, '¿Por qué una turbina de gas de ciclo combinado no lleva recuperador?', [['Porque enfriaría los gases que necesita la caldera.', 0], ['Porque el recuperador solo sirve con vapor.', 'El recuperador calienta aire con gases.'], ['Porque su relación de compresión es demasiado baja.', 'La razón es otra: ese calor ya tiene uso.']], 'El calor del escape ya se aprovecha en el ciclo de vapor.', D('57 y 77')),
  una('q91', 2, '¿Qué representa el espacio entre las dos líneas del diagrama T-Q?', [['El calor que se escapa por las paredes.', 'Todo el calor que ceden los gases lo recibe el agua.'], ['La capacidad de dar trabajo que se pierde al transmitir el calor.', 0], ['El combustible que se quema en la caldera.', 'La caldera de recuperación no tiene por qué quemar nada.']], 'Transmitir calor con mucha diferencia de temperatura destruye exergía. Varios niveles acercan las líneas.', D(78)),
  num('q92', 3, 'Una turbina de gas tiene η = 0,36. Se le añade un ciclo de vapor con η<sub>CRC</sub> = 0,82 y η<sub>TV</sub> = 0,35. ¿Qué porcentaje de la potencia total da la de vapor?', 33.8, '%', () => .64 * .82 * .35 / (.36 + .64 * .82 * .35) * 100, 'Vapor: 0,64 · 0,82 · 0,35 = 0,184. Total: 0,544. Fracción: 0,338, un tercio.', D(77)));

/* ---------- 17. Cogeneración ---------- */
L.push({ id: 'mt3-cogeneracion', titulo: 'Cogeneración con turbinas', minutos: 13, bloque: 'Combinado y cogeneración', fuente: D('84 a 88'),
  objetivo: 'Elegir un sistema de cogeneración y calcular su rendimiento global y su rendimiento eléctrico equivalente.',
  pasos: [
    { id: 'mt3-cogeneracion-idea', titulo: 'Interna o externa', fuente: D(84), html: r`
      <p><b>Cogenerar</b> es producir a la vez trabajo o electricidad y calor útil.</p>
      <div class="esquema"><div class="tono-g"><b>Combustión interna</b><strong>El calor ya sobraba</strong><p>Turbina de gas o motor alternativo: se usa el escape. La electricidad casi no baja.</p></div><div class="tono-a"><b>Combustión externa</b><strong>El calor cuesta trabajo</strong><p>Turbina de vapor: se saca vapor que aún podía expandirse. La electricidad baja.</p></div></div>
      ${MOT.orden}
      <p>En el ciclo de <b>cola</b>, si el calor sobrante es de poca temperatura, se usa un fluido orgánico en lugar de agua (ORC).</p>`,
      confusion: 'En una planta de vapor de condensación, el calor del condensador sale a unos 40 ºC. Hay muchísimo, pero no sirve para casi nada.',
      comprueba: una('c66', 2, '¿Qué motor cogenera sin perder prácticamente potencia mecánica?', [['La turbina de vapor de contrapresión.', 'Su vapor sale con presión: deja de expandirse.'], ['La turbina de gas de ciclo simple.', 0], ['La turbina de vapor con extracción.', 'El vapor extraído ya no termina de expandirse.']], 'Usa los gases de escape, que se iban a tirar de todos modos.') },
    { id: 'mt3-cogeneracion-rend', titulo: 'Dos rendimientos', fuente: D(84), montar: MOT.cog, html: r`
      <p>El <b>global</b> cuenta igual la electricidad y el calor:</p>
      <p>\[ \eta_t = \frac{\dot W_t + \dot Q_{pi}}{\dot m_f H_c} \]</p>
      <p>El <b>eléctrico equivalente</b> descuenta lo que gastaría una caldera:</p>
      <p>\[ \eta_{ee} = \frac{\dot W_t}{\dot m_f H_c - \dot Q_{pi}/\eta_c} \]</p>
      <p>\( \dot Q_{pi} \) es el calor útil y η<sub>c</sub> ≈ 0,9, el rendimiento de esa caldera.</p>
      <h3>Con números</h3>
      <p>De 100 de combustible salen 30 de electricidad y 45 de calor. Global: 75 %. Equivalente: 30 / (100 − 45 / 0,9) = <b>60 %</b>.</p>`,
      confusion: 'Un rendimiento equivalente del 60 % no significa que la máquina lo tenga. Es el que tendría que tener una central para gastar lo mismo.',
      comprueba: num('c67', 2, 'Una planta gasta 20 MW de combustible, da 6 MW de electricidad y 9 MW de calor útil. Con una caldera de referencia de 0,90, ¿cuál es el rendimiento eléctrico equivalente, en %?', 60, '%', () => 6 / (20 - 9 / .9) * 100, '6 / (20 − 10) = 0,60. El global es 15 / 20 = 0,75.') },
    { id: 'mt3-cogeneracion-tg', titulo: 'Con turbina de gas', fuente: D(85), html: r`
      <p>Los gases salen a 450-600 ºC, limpios y con mucho oxígeno. Se pueden usar de dos formas:</p>
      <ul><li><b>Directa</b>: en un secadero, por ejemplo de cerámica.</li><li><b>Con caldera</b> de recuperación, para dar vapor o agua caliente.</li></ul>
      <h3>Dos piezas para regular</h3>
      <ul><li><b>Postcombustión</b>: un quemador antes de la caldera, si hace falta más calor. No necesita más aire.</li><li><b>By-pass</b>: una salida directa a la chimenea, si hace falta menos.</li></ul>
      <p>Así la demanda de calor puede cambiar sin tocar la turbina.</p>`,
      comprueba: una('c68', 2, 'Una fábrica necesita más vapor del que da el escape de su turbina de gas. ¿Qué se hace?', [['Abrir el by-pass de los gases.', 'Reduce el calor que llega a la caldera.'], ['Quemar combustible en los gases, antes de la caldera.', 0], ['Aumentar la relación de compresión.', 'El escape saldría más frío.']], 'Los gases todavía llevan mucho oxígeno y ya están calientes.') },
    { id: 'mt3-cogeneracion-tv', titulo: 'Con turbina de vapor', fuente: D('86 y 87'), montar: MOT.sacar, html: r`
      <div class="esquema"><div class="tono-p"><b>Condensación con extracción</b><strong>Más flexible</strong><p>Se saca la parte de vapor que hace falta. El resto sigue hasta el condensador.</p></div><div class="tono-n"><b>Contrapresión</b><strong>Más calor útil</strong><p>Todo el vapor sale a la presión del proceso. No hay condensador frío. Si no se usa el calor, no hay electricidad.</p></div></div>
      <p>La presión puede llegar a unos 20 bar en la industria. Para una red de calefacción basta mucho menos, y se pierde menos trabajo.</p>
      <p>Un <b>ciclo combinado</b> también puede cogenerar, con extracción o contrapresión en su turbina de vapor.</p>`,
      confusion: 'En contrapresión, la electricidad depende del calor que pida la fábrica. Con extracción se pueden regular casi por separado.',
      comprueba: una('c69', 2, 'Una red de calefacción pide mucho calor en invierno y nada en verano. ¿Qué turbina de vapor permite dar electricidad todo el año?', [['La de contrapresión.', 'Sin demanda de calor no tiene dónde soltar el vapor.'], ['La de condensación con extracción.', 0], ['Las dos por igual.', 'La de contrapresión depende del calor.']], 'En verano se cierra la extracción y todo el vapor va al condensador.') },
    { id: 'mt3-cogeneracion-elige', titulo: 'Elegir el sistema', fuente: D(88), html: r`
      <p>La fábrica necesita una cantidad de calor y otra de electricidad. La <b>relación entre las dos</b> orienta la elección:</p>
      ${MOT.eq}
      <table><tr><th>Sistema</th><th>Potencia</th><th>Calor que da</th></tr><tr><td>Turbina de gas</td><td>1 a 100 MW</td><td>Gases a 450-600 ºC</td></tr><tr><td>Turbina de vapor</td><td>0,5 a 100 MW</td><td>Vapor de extracción o contrapresión</td></tr><tr><td>Ciclo combinado</td><td>20 a 400 MW</td><td>Vapor de extracción o contrapresión</td></tr><tr><td>Motor alternativo</td><td>0,1 a 20 MW</td><td>Agua a 80-90 ºC y gases a unos 400 ºC</td></tr></table>`,
      comprueba: una('c70', 2, 'Una fábrica necesita 60 MW de vapor y 9 MW de electricidad, y quema residuos de madera. ¿Qué encaja mejor?', [['Una turbina de gas.', 'Su relación es mayor y no quema madera.'], ['Un motor alternativo.', 'Da mucha más electricidad por calor, y parte del calor en agua a 90 ºC.'], ['Una turbina de vapor.', 0]], 'Relación 9 / 60 = 0,15, y el combustible sólido pide combustión externa.') }],
  cierre: ['Combustión interna: aprovecha calor que sobraba. Externa: saca vapor y pierde trabajo.', 'η global = (W + Q)/combustible. η_ee = W/(combustible − Q/η_c).', 'Turbina de gas: caldera, postcombustión y by-pass.', 'Turbina de vapor: extracción, más flexible; contrapresión, todo el vapor al proceso.', 'La relación electricidad/calor orienta la elección.'] });
test('mt3-cogeneracion',
  num('q93', 2, 'Una planta da 4 MW de electricidad y 7 MW de calor útil con 14 MW de combustible. ¿Cuál es su rendimiento global, en %?', 78.6, '%', () => 11 / 14 * 100, 'Electricidad y calor útil entre combustible: (4 + 7) / 14 = 0,786.', D(84)),
  num('q94', 3, 'Una planta da 4 MW de electricidad y 7 MW de calor útil con 14 MW de combustible. La caldera de referencia rinde 0,90. ¿Cuál es su rendimiento eléctrico equivalente, en %?', 64.3, '%', () => 4 / (14 - 7 / .9) * 100, '4 / (14 − 7,78) = 4 / 6,22 = 0,643.', D(84)),
  una('q95', 1, '¿Qué es un ciclo de cola?', [['El que usa calor sobrante de un proceso para dar electricidad.', 0], ['El que da electricidad y usa después el calor en un proceso.', 'Ese es el ciclo de cabeza.'], ['El que se pone detrás del condensador de otra turbina.', 'Ahí el calor está demasiado frío.']], 'Primero va el proceso, por ejemplo un horno, y después la electricidad.', D(86)),
  una('q96', 2, '¿Para qué sirve el by-pass de gases en una cogeneración con turbina de gas?', [['Para dar menos calor sin parar la turbina.', 0], ['Para dar más calor sin quemar combustible.', 'Al desviar gases, la caldera recibe menos.'], ['Para aumentar el rendimiento global.', 'Lo reduce: tira gases calientes.']], 'Desvía a la chimenea los gases que la caldera no necesita.', D(85)),
  una('q97', 2, 'Con la misma extracción de vapor, ¿a qué presión se pierde menos trabajo?', [['A 20 bar.', 'Ese vapor deja de expandirse desde muy arriba.'], ['A 2 bar.', 0], ['Da igual.', 'Importa mucho cuánto se ha expandido ya.']], 'Cuanto más se haya expandido antes de salir, más trabajo ha dado. Por eso conviene pedir el calor a la menor temperatura posible.', D('86 y 87')),
  num('q98', 2, 'Una turbina de contrapresión recibe vapor con 3.200 kJ/kg y lo entrega con 2.780. El agua vuelve con 420. Pasan 10 kg/s. ¿Cuánto calor recibe el proceso, en MW?', 23.6, 'MW', () => 10 * 2360 / 1000, '10 · (2.780 − 420) = 23.600 kW = 23,6 MW. La turbina da 4,2 MW.', D(87)),
  una('q99', 2, '¿Qué sistema da más electricidad por cada unidad de calor?', [['Turbina de vapor de contrapresión.', 'Es la que menos da: 0,1 a 0,3.'], ['Turbina de gas con caldera.', 'Se queda entre 0,5 y 0,8.'], ['Ciclo combinado.', 0]], 'Entre 0,8 y 1,5. El vapor da trabajo antes de llegar al proceso.', D(88)),
  una('q100', 3, 'Dos plantas tienen el mismo rendimiento global, 80 %. La A da 35 de electricidad y 45 de calor. La B, 15 y 65. ¿Cuál ahorra más combustible?', [['La A.', 0], ['La B.', 'Su rendimiento eléctrico equivalente es menor.'], ['Las dos lo mismo.', 'El rendimiento global no distingue electricidad y calor.']], 'Equivalente de A: 35 / (100 − 50) = 70 %. De B: 15 / (100 − 72,2) = 54 %. La electricidad es más difícil de producir que el calor.', D(84)));

/* ---------- Problemas ---------- */
const FP = 'Problema propio, del mismo tipo que los de clase';
const ap = (texto, valor, unidad, calc) => ({ texto, valor, unidad, calc, tol: .015 });
const prob = (n, leccion, nivel, titulo, texto, apartados, pasos, error, pista) => ({ id: 'mot-t3-p' + n, tipo: 'num', leccion, nivel, titulo, texto: texto.map(t => `<p>${t}</p>`).join(''), apartados, pista, propuesta: true, fuente: FP, explica: `<ol>${pasos.map(p => `<li>${p}</li>`).join('')}</ol><p>${error}</p>` });
const wb1 = 184e5 / 900 / .82 / 1000, pe1 = 300 * wb1 / .97;
const a6 = 260 / 2075, b6 = (671 - 380 - a6 * 582) / 2401, c6 = (1 - a6 - b6) * 228 / 2104, w6 = 393 + (1 - a6) * 256 + (1 - a6 - b6) * 285 + (1 - a6 - b6 - c6) * 285 - 15;
const G8 = (() => { const T2 = 293 + 293 * (14 ** ka - 1) / .84, F = (1.15 * 1423 - 1.005 * T2) / (.99 * 48000 - 1.15 * 1423), T4 = 1423 - 1423 * .88 * (1 - 13.44 ** -kg), w = (1 + F) * 1.15 * (1423 - T4) - 1.005 * (T2 - 293); return { T2, F, T4, w }; })();
const G9 = (() => { const T2 = 288 + 288 * (18 ** ka - 1) / .86, F = (1.15 * 1500 - 1.005 * T2) / (48000 - 1.15 * 1500), wc = 1.005 * (T2 - 288), T5 = 1500 - wc / .99 / (1 + F) / 1.15, r1 = (1 - (1 - T5 / 1500) / .89) ** (-1 / kg), T6 = T5 - T5 * .9 * (1 - (18 / r1) ** -kg), w = (1 + F) * 1.15 * (T5 - T6); return { T2, F, T5, r1, T6, w }; })();
const G10 = (() => { const T2 = 288 + 288 * (4 ** ka - 1) / .78, T4 = 1200 - 1200 * .84 * (1 - 4 ** -kg), Tq = T2 + .88 * (T4 - T2), f = T => (1.15 * 1200 - 1.005 * T) / (48000 - 1.15 * 1200), w = F => (1 + F) * 1.15 * (1200 - T4) - 1.005 * (T2 - 288), F = f(Tq), F0 = f(T2); return { T2, T4, Tq, F, F0, w: w(F), e: w(F) / F / 480, e0: w(F0) / F0 / 480, m: 100 / w(F) }; })();
const m12 = 550 * 287 / 2220;
const problemas = [
  prob(1, 'mt3-maquinas', 2, 'Una turbina para mover una bomba', ['En una central, la bomba de alimentación sube 300 kg/s de agua de 6 a 190 bar. La densidad es 900 kg/m³, el rendimiento interno 0,82 y el mecánico 0,97.', 'La mueve una turbina de vapor auxiliar. Su salto ideal es de 780 kJ/kg, con rendimiento interno 0,80 y mecánico 0,98.'],
    [ap('Trabajo interno de la bomba', 24.93, 'kJ/kg', () => wb1), ap('Potencia efectiva de la bomba', 7.71, 'MW', () => pe1 / 1000), ap('Caudal de vapor de la turbina', 12.6, 'kg/s', () => pe1 / .98 / 624)],
    ['<b>Bomba:</b> 184 · 10⁵ / (900 · 0,82) = 24.932 J/kg = <b>24,9 kJ/kg</b>.', '<b>En el eje:</b> 300 · 24,93 / 0,97 = 7.711 kW = <b>7,71 MW</b>.', '<b>Turbina:</b> interna = 7.711 / 0,98 = 7.868 kW. Trabajo por kilo: 0,80 · 780 = 624 kJ/kg.', '<b>Vapor:</b> 7.868 / 624 = <b>12,6 kg/s</b>.'], 'En la bomba los dos rendimientos dividen. En la turbina, la interna es la efectiva entre el mecánico.', 'Ve de la bomba a la turbina por el eje común: la potencia efectiva es la misma.'),
  prob(2, 'mt3-planta', 1, 'Una central de restos de poda', ['Una planta de biomasa da 28 MW de potencia interna. El vapor llega a la turbina a 60 bar y 450 ºC, con 3.303 kJ/kg. Se condensa a 0,1 bar, donde el líquido saturado tiene 192 kJ/kg y el vapor saturado, 2.584. La salida ideal de la turbina tendría 2.129 kJ/kg.', 'La turbina tiene un rendimiento interno de 0,85 y la bomba, de 0,78, con agua de 1.000 kg/m³. La caldera rinde 0,86 y la biomasa tiene Hc = 11.000 kJ/kg.'],
    [ap('Trabajo de la turbina', 997.9, 'kJ/kg', () => .85 * 1174), ap('Título a la salida', .884, '', () => (3303 - .85 * 1174 - 192) / 2392), ap('Rendimiento interno', 31.9, '%', () => (997.9 - 7.68) / (3303 - 199.68) * 100), ap('Caudal de vapor', 28.3, 'kg/s', () => 28000 / (997.9 - 7.68)), ap('Consumo de biomasa', 33.4, 't/h', () => 28000 / ((997.9 - 7.68) / (3303 - 199.68)) / .86 / 11000 * 3.6)],
    ['<b>Turbina:</b> 0,85 · (3.303 − 2.129) = <b>997,9 kJ/kg</b>. Salida: h<sub>6</sub> = 2.305 kJ/kg.', '<b>Título:</b> (2.305 − 192) / (2.584 − 192) = <b>0,884</b>.', '<b>Bomba:</b> 59,9 · 10⁵ / (1.000 · 0,78) = 7,7 kJ/kg. h<sub>2</sub> = 199,7.', '<b>Rendimiento:</b> 990,2 / 3.103,3 = <b>31,9 %</b>.', '<b>Vapor:</b> 28.000 / 990,2 = <b>28,3 kg/s</b>.', '<b>Biomasa:</b> 28.000 / 0,319 = 87.750 kW al agua; entre 0,86 y 11.000, 9,28 kg/s = <b>33,4 t/h</b>.'], 'El rendimiento de la caldera no entra en el rendimiento interno, que compara con el calor que recibe el agua.', 'Calcula primero la salida real de la turbina.'),
  prob(3, 'mt3-variables', 2, 'Del río al aire', ['Una central toma vapor a 110 bar y 520 ºC, con 3.415 kJ/kg. Refrigerada con agua de río condensa a 0,05 bar: el líquido saturado tiene 138 kJ/kg y la salida ideal de la turbina, 2.015.', 'Se estudia pasar a aire. El aire llega a 30 ºC, se calienta 12 ºC y queda una diferencia final de 8 ºC. A esa temperatura, el líquido saturado tiene 209 kJ/kg y la salida ideal, 2.117. El rendimiento interno es 0,88 en los dos casos. Desprecia la bomba.'],
    [ap('Temperatura de condensación con aire', 50, 'ºC', () => 30 + 12 + 8), ap('Rendimiento con agua', 37.6, '%', () => .88 * 1400 / 3277 * 100), ap('Rendimiento con aire', 35.6, '%', () => .88 * 1298 / 3206 * 100), ap('Vapor de más para la misma potencia', 7.86, '%', () => (1400 / 1298 - 1) * 100), ap('Combustible de más para la misma potencia', 5.52, '%', () => (1400 / 3277 / (1298 / 3206) - 1) * 100)],
    ['<b>Condensación:</b> 30 + 12 + 8 = <b>50 ºC</b>.', '<b>Agua:</b> trabajo 0,88 · 1.400 = 1.232. Calor: 3.277. Rendimiento: <b>37,6 %</b>.', '<b>Aire:</b> trabajo 0,88 · 1.298 = 1.142. Calor: 3.206. Rendimiento: <b>35,6 %</b>.', '<b>Vapor:</b> 1.232 / 1.142 = 1,079: un <b>7,9 %</b> más.', '<b>Combustible:</b> 0,376 / 0,356 = 1,055: un <b>5,5 %</b> más.'], 'El vapor sube más que el combustible porque el agua vuelve a la caldera más caliente y cada kilo necesita menos calor.', 'Con la misma potencia, el caudal va como la inversa del trabajo; el combustible, como la inversa del rendimiento.'),
  prob(4, 'mt3-recalentamiento', 2, 'Una central con recalentamiento', ['Una central da 350 MW de potencia interna. El vapor vivo está a 150 bar y 540 ºC, con 3.423 kJ/kg. Se expande hasta 30 bar, donde la salida ideal tendría 2.965. Se recalienta hasta 540 ºC, con 3.547 kJ/kg, y se expande hasta 0,06 bar, donde la salida ideal tendría 2.264.', 'A 0,06 bar, el líquido saturado tiene 152 kJ/kg y el vapor saturado, 2.567. Las dos turbinas tienen un rendimiento interno de 0,88. La bomba pide 19 kJ/kg.'],
    [ap('Entalpía a la salida de la turbina de alta', 3020, 'kJ/kg', () => 3423 - .88 * 458), ap('Título a la salida', .938, '', () => (3547 - .88 * 1283 - 152) / 2415), ap('Rendimiento interno', 40.0, '%', () => (.88 * (458 + 1283) - 19) / (3423 - 171 + 3547 - (3423 - .88 * 458)) * 100), ap('Caudal de vapor', 231.3, 'kg/s', () => 350000 / (.88 * 1741 - 19)), ap('Potencia térmica del recalentador', 121.9, 'MW', () => 350 / (.88 * 1741 - 19) * (3547 - 3423 + .88 * 458))],
    ['<b>Alta:</b> 0,88 · (3.423 − 2.965) = 403. Salida: <b>3.020 kJ/kg</b>.', '<b>Baja:</b> 0,88 · (3.547 − 2.264) = 1.129. Salida: 2.418. Título: (2.418 − 152) / 2.415 = <b>0,938</b>.', '<b>Trabajo:</b> 403 + 1.129 − 19 = 1.513 kJ/kg.', '<b>Calor:</b> (3.423 − 171) + (3.547 − 3.020) = 3.252 + 527 = 3.779. <b>Rendimiento:</b> <b>40,0 %</b>.', '<b>Vapor:</b> 350.000 / 1.513 = <b>231 kg/s</b>. <b>Recalentador:</b> 231,3 · 527 = <b>122 MW</b>.'], 'Si olvidas el calor del recalentador, el rendimiento sale 46,5 %, demasiado alto.', 'Haz las dos turbinas por separado y suma los dos calores.'),
  prob(5, 'mt3-regenerativo', 2, 'Una extracción para desgasificar', ['Una planta tiene vapor vivo a 70 bar y 480 ºC, con 3.363 kJ/kg. Extrae vapor a 6 bar, donde la salida ideal tendría 2.746, y lo lleva a un precalentador de mezcla. El resto se expande hasta 0,08 bar, donde la salida ideal desde el vapor vivo tendría 2.107.', 'El líquido saturado tiene 671 kJ/kg a 6 bar y 174 a 0,08 bar. El rendimiento interno es 0,86 en los dos tramos, medido desde el vapor vivo. Se desprecian las bombas.'],
    [ap('Fracción de vapor extraída', .187, '', () => 497 / (3363 - .86 * 617 - 174)), ap('Trabajo de la turbina', 977, 'kJ/kg', () => .86 * 617 + (1 - 497 / (3363 - .86 * 617 - 174)) * .86 * 639), ap('Rendimiento interno', 36.3, '%', () => (.86 * 617 + (1 - 497 / (3363 - .86 * 617 - 174)) * .86 * 639) / 2692 * 100), ap('Rendimiento sin extracción', 33.9, '%', () => .86 * 1256 / 3189 * 100), ap('Beneficio', 6.7, '%', () => (1 - (.86 * 1256 / 3189) / ((.86 * 617 + (1 - 497 / (3363 - .86 * 617 - 174)) * .86 * 639) / 2692)) * 100)],
    ['<b>Extracción:</b> 3.363 − 0,86 · 617 = 2.832 kJ/kg. <b>Salida:</b> 3.363 − 0,86 · 1.256 = 2.283.', '<b>Mezcla:</b> α = (671 − 174) / (2.832 − 174) = <b>0,187</b>.', '<b>Trabajo:</b> 531 + 0,813 · 549 = <b>977 kJ/kg</b>.', '<b>Calor:</b> 3.363 − 671 = 2.692. <b>Rendimiento:</b> <b>36,3 %</b>.', '<b>Sin extracción:</b> 1.080 / 3.189 = <b>33,9 %</b>. <b>Beneficio:</b> 1 − 33,9 / 36,3 = <b>6,7 %</b>.'], 'El trabajo por kilo baja de 1.080 a 977 kJ/kg, pero el calor baja de 3.189 a 2.692.', 'Plantea primero el balance del precalentador para sacar α.'),
  prob(6, 'mt3-regenerativo', 3, 'Tres extracciones', ['El vapor vivo tiene 3.430 kJ/kg. Hay tres extracciones: a 25 bar (3.037 kJ/kg) para un precalentador de superficie, a 6 bar (2.781) para el desgasificador y a 0,8 bar (2.496) para otro de superficie. A la salida de la turbina quedan 2.211.', 'Las purgas son líquido saturado: 962 kJ/kg a 25 bar y 392 a 0,8 bar. La primera va al desgasificador y la segunda, al condensador. El agua sale del condensador con 152 kJ/kg y del precalentador de baja con 380. El desgasificador da líquido saturado con 671. Tras la bomba de alimentación tiene 685 y sale del precalentador de alta con 945. Las bombas piden en total 15 kJ/kg.'],
    [ap('α, a 25 bar', .1253, '', () => a6), ap('β, a 6 bar', .0908, '', () => b6), ap('γ, a 0,8 bar', .0849, '', () => c6), ap('Trabajo interno', 1024, 'kJ/kg', () => w6), ap('Rendimiento interno', 41.2, '%', () => w6 / 2485 * 100)],
    ['<b>Alta:</b> α · (3.037 − 962) = 945 − 685. <b>α = 0,1253</b>.', '<b>Desgasificador:</b> β · 2.781 + α · 962 + (1 − α − β) · 380 = 671. <b>β = 0,0908</b>.', '<b>Baja:</b> γ · (2.496 − 392) = (1 − α − β) · (380 − 152). <b>γ = 0,0849</b>.', '<b>Turbina:</b> 393 + 0,8747 · 256 + 0,7839 · 285 + 0,6990 · 285 = 1.040 kJ/kg. Menos 15 de las bombas, <b>1.024</b>.', '<b>Calor:</b> 3.430 − 945 = 2.485. <b>Rendimiento:</b> <b>41,2 %</b>.'], 'En el desgasificador hay tres entradas. Si olvidas la purga α, β sale 0,121.', 'Empieza por la presión más alta y baja.'),
  prob(7, 'mt3-carnot', 2, '¿Compensa reformar la central?', ['Una central de carbón da 400 MW de potencia interna con un rendimiento interno de 0,36. Añadiendo precalentadores subiría a 0,395. La caldera rinde 0,90 y el carbón tiene Hc = 24.000 kJ/kg. Funciona 7.000 horas al año y emite 2,4 kg de CO₂ por kilo de carbón.'],
    [ap('Beneficio de la reforma', 8.86, '%', () => (1 - .36 / .395) * 100), ap('Consumo de carbón actual', 51.4, 'kg/s', () => 400000 / .36 / .9 / 24000), ap('Carbón ahorrado al año', 114900, 't', () => 400000 / .9 / 24000 * (1 / .36 - 1 / .395) * 3.6 * 7000), ap('CO₂ evitado al año', 275700, 't', () => 400000 / .9 / 24000 * (1 / .36 - 1 / .395) * 3.6 * 7000 * 2.4)],
    ['<b>Beneficio:</b> 1 − 0,36 / 0,395 = <b>8,86 %</b>.', '<b>Carbón ahora:</b> 400.000 / (0,36 · 0,90 · 24.000) = <b>51,4 kg/s</b>.', '<b>Ahorro:</b> 51,44 · 0,0886 = 4,558 kg/s. Por 7.000 h: <b>114.900 t</b>.', '<b>CO₂:</b> 114.900 · 2,4 = <b>275.700 t</b>.'], 'La mejora es de 3,5 puntos, pero el ahorro es del 8,9 %: son cosas distintas.', 'El beneficio se aplica directamente al consumo de combustible.'),
  prob(8, 'mt3-cuentas', 2, 'Ciclo simple de principio a fin', ['Una turbina de gas toma 90 kg/s de aire a 20 ºC y 1 bar. Comprime 14 veces con rendimiento interno de 0,84. La cámara pierde un 4 % de presión, tiene un rendimiento de 0,99 y deja los gases a 1.150 ºC. La turbina tiene un rendimiento interno de 0,88 y descarga a 1 bar.', 'El rendimiento mecánico es 0,98 y Hc = 48.000 kJ/kg. Toma cp = 1,005 y γ = 1,4 para el aire, y 1,15 y 1,3 para los gases.'],
    [ap('Temperatura a la salida del compresor', 685.6, 'K', () => G8.T2), ap('Dosado', .02065, '', () => G8.F), ap('Temperatura de escape', 858, 'K', () => G8.T4), ap('Trabajo interno', 268, 'kJ/kg', () => G8.w), ap('Potencia efectiva', 23.7, 'MW', () => G8.w * 90 * .98 / 1000), ap('Rendimiento efectivo', 26.53, '%', () => G8.w * .98 / G8.F / 480)],
    ['<b>Compresor:</b> 14^0,286 = 2,125. T<sub>02</sub> = 293 + 293 · 1,125 / 0,84 = <b>685,6 K</b>. w<sub>C</sub> = 394,6 kJ/kg.', '<b>Cámara:</b> F = (1.636,5 − 689) / (47.520 − 1.636,5) = <b>0,0206</b>.', '<b>Expansión:</b> 14 · 0,96 = 13,44. 13,44^−0,231 = 0,549. T<sub>04</sub> = 1.423 − 1.423 · 0,88 · 0,451 = <b>858 K</b>.', '<b>Trabajo:</b> 1,0206 · 1,15 · 564,7 − 394,6 = 662,8 − 394,6 = <b>268 kJ/kg</b>.', '<b>Potencia:</b> 90 · 268,3 · 0,98 = <b>23,7 MW</b>.', '<b>Rendimiento efectivo:</b> 262,9 / (0,0206 · 48.000) = <b>26,5 %</b>.'], 'La pérdida de la cámara se nota en la turbina, no en el compresor: se expande 13,44 veces, no 14.', 'Temperaturas en kelvin: 293 y 1.423.'),
  prob(9, 'mt3-gas', 3, 'Dos ejes para un gasoducto', ['Una turbina de gas de dos ejes comprime 18 veces aire a 288 K, con un rendimiento interno de 0,86. Los gases entran en la turbina de alta a 1.500 K. Esta turbina, con rendimiento interno de 0,89, solo mueve el compresor, con un rendimiento mecánico de 0,99.', 'La turbina de potencia tiene un rendimiento interno de 0,90 y mecánico de 0,98, y debe dar 25 MW. No hay pérdidas de presión y la combustión es completa, con Hc = 48.000 kJ/kg. Toma cp = 1,005 y γ = 1,4, y 1,15 y 1,3 para los gases.'],
    [ap('Temperatura a la salida del compresor', 717.9, 'K', () => G9.T2), ap('Dosado', .0217, '', () => G9.F), ap('Temperatura entre las dos turbinas', 1129, 'K', () => G9.T5), ap('Relación de expansión de la de alta', 4.11, '', () => G9.r1), ap('Caudal de aire', 74, 'kg/s', () => 25000 / .98 / G9.w), ap('Rendimiento efectivo', 32.5, '%', () => G9.w * .98 / G9.F / 480)],
    ['<b>Compresor:</b> T<sub>02</sub> = 288 + 288 · (2,284 − 1) / 0,86 = <b>717,9 K</b>. w<sub>C</sub> = 432 kJ/kg.', '<b>Cámara:</b> F = (1.725 − 721,5) / (48.000 − 1.725) = <b>0,0217</b>.', '<b>Turbina de alta:</b> (1 + F) · 1,15 · ΔT · 0,99 = 432. ΔT = 371,4 K, así que salen a <b>1.129 K</b>.', '<b>Su expansión:</b> 371,4 = 1.500 · 0,89 · (1 − ρ^−0,231). ρ = <b>4,11</b>.', '<b>Turbina de potencia:</b> le queda 18 / 4,11 = 4,38. Salida: 835 K. Trabajo: 344,8 kJ/kg.', '<b>Aire:</b> 25.000 / (0,98 · 344,8) = <b>74 kg/s</b>. <b>Rendimiento:</b> 337,9 / 1.041 = <b>32,5 %</b>.'], 'Las relaciones de expansión se multiplican: 4,11 · 4,38 = 18. No se restan.', 'La turbina de alta da justo lo que pide el compresor. Con eso sacas su salida.'),
  prob(10, 'mt3-recuperador', 3, 'Una microturbina para un hotel', ['Una microturbina toma aire a 288 K y lo comprime 4 veces con un rendimiento interno de 0,78. Los gases entran en la turbina a 1.200 K y se expanden con un rendimiento de 0,84. Lleva un recuperador con efectividad 0,88.', 'No hay pérdidas de presión y la combustión es completa, con Hc = 48.000 kJ/kg. Toma cp = 1,005 y γ = 1,4, y 1,15 y 1,3 para los gases.'],
    [ap('Temperatura de escape de la turbina', 924, 'K', () => G10.T4), ap('Temperatura del aire precalentado', 869, 'K', () => G10.Tq), ap('Rendimiento con recuperador', 26.9, '%', () => G10.e), ap('Rendimiento sin recuperador', 15.3, '%', () => G10.e0), ap('Aire para 100 kW internos', .712, 'kg/s', () => G10.m)],
    ['<b>Compresor:</b> T<sub>02</sub> = 288 + 288 · 0,486 / 0,78 = 467,4 K. w<sub>C</sub> = 180,3 kJ/kg.', '<b>Turbina:</b> T<sub>04</sub> = 1.200 − 1.200 · 0,84 · (1 − 4^−0,231) = <b>924 K</b>.', '<b>Recuperador:</b> 467,4 + 0,88 · (924 − 467,4) = <b>869 K</b>.', '<b>Con él:</b> F = 0,0109 y w<sub>i</sub> = 140,5 kJ/kg. Rendimiento: <b>26,9 %</b>.', '<b>Sin él:</b> F = 0,0195 y w<sub>i</sub> = 143,2. Rendimiento: <b>15,3 %</b>.', '<b>Aire:</b> 100 / 140,5 = <b>0,712 kg/s</b>.'], 'El trabajo es casi igual en los dos casos. La mejora está en el combustible, que baja un 44 %.', 'El recuperador no cambia T02, T03 ni T04.'),
  prob(11, 'mt3-escalones', 2, '¿Cuánto ahorra el enfriador?', ['Una turbina de gas comprime 25 veces 60 kg/s de aire a 300 K. Los compresores tienen un rendimiento interno de 0,85, tanto si se usa uno como si se usan dos. El enfriador intermedio devuelve el aire a 300 K. Toma cp = 1,005 y γ = 1,4.'],
    [ap('Potencia con un solo compresor', 32.1, 'MW', () => 60 * 1.005 * 300 * (25 ** ka - 1) / .85 / 1000), ap('Relación de compresión de cada uno, en dos partes', 5, '', () => 5), ap('Potencia con dos compresores', 24.85, 'MW', () => 120 * 1.005 * 300 * (5 ** ka - 1) / .85 / 1000), ap('Calor que se lleva el enfriador', 12.43, 'MW', () => 60 * 1.005 * 300 * (5 ** ka - 1) / .85 / 1000), ap('Temperatura a la cámara con enfriador', 505.8, 'K', () => 300 + 300 * (5 ** ka - 1) / .85)],
    ['<b>Uno solo:</b> 25^0,286 = 2,508. Trabajo: 1,005 · 300 · 1,508 / 0,85 = 535 kJ/kg. Potencia: 60 · 535 = <b>32,1 MW</b>.', '<b>Reparto:</b> √25 = <b>5</b>.', '<b>Dos:</b> cada uno, 1,005 · 300 · 0,584 / 0,85 = 207 kJ/kg. Entre los dos, 414. Potencia: <b>24,9 MW</b>.', '<b>Enfriador:</b> quita lo que subió el primero: 207 · 60 = <b>12,4 MW</b>.', '<b>Temperatura:</b> 300 + 206 = <b>506 K</b>, frente a 832 K sin enfriar.'], 'El aire llega a la cámara 326 K más frío. Se ahorra trabajo, pero hay que quemar más.', 'Con aire que vuelve a la temperatura inicial, el mejor reparto es el de relaciones iguales.'),
  prob(12, 'mt3-combinado', 3, 'La caldera de recuperación', ['Una turbina de gas suelta 500 kg/s de gases a 600 ºC, con cp = 1,1 kJ/(kg·K). La caldera produce vapor a 90 bar y 560 ºC, con 3.536 kJ/kg. A 90 bar el agua hierve a 303 ºC.', 'El pinch es de 10 ºC. El agua entra en la caldera con 150 kJ/kg y sale del economizador con 1.316. El ciclo de vapor da 1.170 kJ/kg de trabajo interno.'],
    [ap('Temperatura de los gases en el pinch', 313, 'ºC', () => 313), ap('Caudal de vapor', 71.1, 'kg/s', () => m12), ap('Temperatura de la chimenea', 162.3, 'ºC', () => 313 - m12 * 1166 / 550), ap('Calor recuperado', 240.7, 'MW', () => m12 * 3386 / 1000), ap('Potencia de la turbina de vapor', 83.2, 'MW', () => m12 * 1.17)],
    ['<b>Pinch:</b> 303 + 10 = <b>313 ºC</b>.', '<b>Evaporador y sobrecalentador:</b> 500 · 1,1 · (600 − 313) = ṁ · (3.536 − 1.316). ṁ = <b>71,1 kg/s</b>.', '<b>Economizador:</b> 550 · (313 − T) = 71,1 · (1.316 − 150). T = <b>162 ºC</b>.', '<b>Calor:</b> 71,1 · (3.536 − 150) = <b>240.750 kW</b>.', '<b>Potencia:</b> 71,1 · 1.170 = <b>83,2 MW</b>.'], 'No hagas el balance de toda la caldera de una vez: hay dos incógnitas. El pinch permite partirla en dos.', 'Corta la caldera por el pinch: de ahí hacia arriba solo falta el caudal de vapor.'),
  prob(13, 'mt3-combinado', 2, 'El rendimiento de la planta', ['Una turbina de gas de 280 MW tiene un rendimiento del 39 %. Suelta 660 kg/s de gases a 610 ºC, con cp = 1,1 kJ/(kg·K), y la chimenea los tira a 105 ºC. El ciclo de vapor tiene un rendimiento del 36,5 % respecto al calor recuperado.'],
    [ap('Calor recuperado', 366.6, 'MW', () => 660 * 1.1 * 505 / 1000), ap('Potencia de la turbina de vapor', 133.8, 'MW', () => 660 * 1.1 * 505 / 1000 * .365), ap('Rendimiento de la planta', 57.6, '%', () => (280 + 660 * 1.1 * .505 * .365) / (280 / .39) * 100), ap('Rendimiento de la caldera de recuperación', 83.7, '%', () => 366.63 / (280 / .39 - 280) * 100)],
    ['<b>Calor recuperado:</b> 660 · 1,1 · (610 − 105) = 366.630 kW = <b>366,6 MW</b>.', '<b>Turbina de vapor:</b> 0,365 · 366,6 = <b>133,8 MW</b>.', '<b>Combustible:</b> 280 / 0,39 = 717,9 MW. <b>Planta:</b> 413,8 / 717,9 = <b>57,6 %</b>.', '<b>Caldera:</b> llegan 717,9 − 280 = 437,9 MW. 366,6 / 437,9 = <b>83,7 %</b>.'], 'Comprobación: 0,39 + 0,61 · 0,837 · 0,365 = 0,576.', 'El combustible es solo el de la turbina de gas.'),
  prob(14, 'mt3-cogeneracion', 2, 'Turbina de gas en una fábrica de quesos', ['Una fábrica instala una turbina de gas de 5 MW con un rendimiento efectivo del 30 %. El alternador rinde 0,96. Los gases, 20 kg/s a 520 ºC con cp = 1,1 kJ/(kg·K), pasan por una caldera y salen a 130 ºC. Todo ese calor se usa en el proceso.', 'La caldera de referencia rinde 0,90.'],
    [ap('Potencia eléctrica', 4.8, 'MW', () => 4.8), ap('Calor útil', 8.58, 'MW', () => 20 * 1.1 * .39), ap('Rendimiento global', 80.3, '%', () => (4.8 + 8.58) / (5 / .3) * 100), ap('Rendimiento eléctrico equivalente', 67.3, '%', () => 4.8 / (5 / .3 - 8.58 / .9) * 100), ap('Relación electricidad y calor', .56, '', () => 4.8 / 8.58)],
    ['<b>Electricidad:</b> 0,96 · 5 = <b>4,8 MW</b>.', '<b>Calor:</b> 20 · 1,1 · 390 = 8.580 kW = <b>8,58 MW</b>.', '<b>Combustible:</b> 5 / 0,30 = 16,67 MW. <b>Global:</b> 13,38 / 16,67 = <b>80,3 %</b>.', '<b>Equivalente:</b> 4,8 / (16,67 − 8,58 / 0,90) = 4,8 / 7,13 = <b>67,3 %</b>.', '<b>Relación:</b> 4,8 / 8,58 = <b>0,56</b>, dentro de lo normal en una turbina de gas.'], 'Una central que produjera esa electricidad con el mismo gasto tendría que rendir el 67 %, más que un ciclo combinado.', 'Usa la potencia eléctrica, no la del eje, en los dos rendimientos.'),
  prob(15, 'mt3-cogeneracion', 3, 'Contrapresión en una papelera', ['Una papelera necesita vapor a 5 bar. Lo toma de una turbina de contrapresión que recibe 8 kg/s de vapor a 45 bar y 420 ºC, con 3.253 kJ/kg. La salida ideal tendría 2.730 y el rendimiento interno es 0,80. El producto de los rendimientos mecánico y del alternador es 0,93.', 'El condensado vuelve con 640 kJ/kg y, tras la bomba, tiene 645. La caldera rinde 0,88. La caldera de referencia rinde 0,90.'],
    [ap('Entalpía a la salida de la turbina', 2835, 'kJ/kg', () => 3253 - .8 * 523), ap('Potencia eléctrica', 3.11, 'MW', () => 8 * .8 * 523 * .93 / 1000), ap('Calor para el proceso', 17.56, 'MW', () => 8 * (3253 - .8 * 523 - 640) / 1000), ap('Rendimiento global', 87.2, '%', () => (8 * .8 * 523 * .93 + 8 * (3253 - .8 * 523 - 640)) / (8 * 2608 / .88) * 100), ap('Rendimiento eléctrico equivalente', 74.1, '%', () => 8 * .8 * 523 * .93 / (8 * 2608 / .88 - 8 * (3253 - .8 * 523 - 640) / .9) * 100)],
    ['<b>Turbina:</b> 0,80 · (3.253 − 2.730) = 418,4 kJ/kg. Salida: <b>2.835 kJ/kg</b>.', '<b>Electricidad:</b> 8 · 418,4 · 0,93 = 3.113 kW = <b>3,11 MW</b>.', '<b>Calor:</b> 8 · (2.834,6 − 640) = 17.557 kW = <b>17,6 MW</b>.', '<b>Combustible:</b> 8 · (3.253 − 645) / 0,88 = 23.709 kW. <b>Global:</b> 20.670 / 23.709 = <b>87,2 %</b>.', '<b>Equivalente:</b> 3.113 / (23.709 − 17.557 / 0,90) = 3.113 / 4.201 = <b>74,1 %</b>.'], 'Relación electricidad y calor: 0,18. Da poca electricidad, pero la da con muy poco combustible de más.', 'El calor del proceso va desde la salida de la turbina hasta el condensado que vuelve.')
];

/* ---------- Problemas cortos, de un solo resultado, como los de las pruebas ---------- */
const cortos = [
  prob(16, 'mt3-cuentas', 2, '¿En qué estado está la bomba?', ['En el ensayo de una central, la bomba de alimentación mueve 45 kg/s de agua, con 958 kg/m³. La lleva de 0,08 a 120 bar y su potencia interna es de 680 kW.'],
    [ap('Rendimiento interno de la bomba', 82.8, '%', () => 100 * 45 * 119.92e5 / 958 / 1000 / 680)],
    ['<b>Trabajo ideal:</b> 119,92 · 10⁵ / 958 = 12.518 J/kg = 12,52 kJ/kg.', '<b>Potencia ideal:</b> 45 · 12,52 = 563 kW.', '<b>Rendimiento:</b> 563 / 680 = <b>82,8 %</b>.'], 'En una bomba, lo ideal va arriba. Si te sale 121 %, has puesto la fracción al revés.', 'El trabajo ideal de un líquido es el salto de presión entre la densidad.'),
  prob(17, 'mt3-recalentamiento', 2, 'De la suma al título', ['Una turbina de vapor con recalentamiento da 1.465 kJ/kg entre sus dos cuerpos. El vapor vivo tiene 3.450 kJ/kg y sale del cuerpo de alta con 3.067. Se recalienta hasta 3.560 kJ/kg.', 'En el condensador, el líquido saturado tiene 168 kJ/kg y el vapor saturado, 2.574.'],
    [ap('Título a la salida de la turbina', .96, '', () => (3560 - (1465 - 383) - 168) / 2406)],
    ['<b>Alta:</b> 3.450 − 3.067 = 383 kJ/kg.', '<b>Baja:</b> 1.465 − 383 = 1.082 kJ/kg.', '<b>Salida:</b> 3.560 − 1.082 = 2.478 kJ/kg.', '<b>Título:</b> (2.478 − 168) / 2.406 = <b>0,96</b>.'], 'El trabajo que dan es la suma de las dos turbinas. Hay que quitar la de alta antes de mirar la salida.', 'Separa el trabajo de cada cuerpo.'),
  prob(18, 'mt3-regenerativo', 2, 'La temperatura del desgasificador', ['Una planta extrae el 14 % del vapor, con 2.810 kJ/kg, y lo mezcla con el agua que llega del condensador a 45 ºC. Las bombas se desprecian y el agua tiene cp = 4,18 kJ/(kg·K).'],
    [ap('Temperatura del agua a la salida del desgasificador', 132.8, 'ºC', () => .14 * 2810 / 4.18 + .86 * 45)],
    ['<b>Agua fría:</b> 0,86 · 4,18 · 45 = 161,8 kJ por kilo de mezcla.', '<b>Vapor:</b> 0,14 · 2.810 = 393,4 kJ.', '<b>Mezcla:</b> 555,2 kJ/kg, que entre 4,18 son <b>133 ºC</b>.'], 'El vapor extraído es el 14 %, así que del condensador llega solo el 86 % del agua.', 'Balance de energía: lo que entra en la mezcla es lo que sale.'),
  prob(19, 'mt3-cogeneracion', 3, 'Aceite térmico con el escape', ['Los gases entran en la turbina de una turbina de gas a 12 bar y 1.380 K. A la salida atraviesan una caldera que calienta aceite térmico y les quita 60 mbar. Se van a la chimenea a 160 ºC. El ambiente está a 0,95 bar.', 'La turbina tiene un rendimiento interno de 0,89 y pasan 3,5 kg de gas por cada kilo de aceite. Para los gases, cp = 1,12 kJ/(kg·K) y γ = 1,35. La caldera es adiabática.'],
    [ap('Calor que recibe cada kilo de aceite', 1432, 'kJ/kg', () => 3.5 * 1.12 * (1380 - .89 * 1380 * (1 - (1.01 / 12) ** (.35 / 1.35)) - 433))],
    ['<b>Presión de descarga:</b> 0,95 + 0,06 = 1,01 bar.', '<b>Salida ideal:</b> 1.380 · (1,01 / 12)<sup>0,2593</sup> = 726,5 K.', '<b>Salida real:</b> 1.380 − 0,89 · 653,5 = 798,3 K, que son 525 ºC.', '<b>Gas:</b> 1,12 · (525,3 − 160) = 409,2 kJ/kg.', '<b>Aceite:</b> 3,5 · 409,2 = <b>1.432 kJ/kg</b>.'], 'La pérdida de carga de la caldera se suma a la presión ambiente: la turbina expande menos.', 'Calcula primero a qué presión descarga la turbina.'),
  prob(20, 'mt3-gas', 3, 'El combustible también pesa', ['Una turbina de gas toma aire a 288 K y lo comprime 17 veces con un rendimiento interno de 0,87. La cámara tiene un rendimiento de 0,98 y los gases salen de ella a 1.480 K. El combustible tiene Hc = 46.000 kJ/kg y entra sin energía térmica.', 'Usa cp = 1,08 kJ/(kg·K) y γ = 1,4 en todo el ciclo. Ten en cuenta la masa de combustible.'],
    [ap('Dosado absoluto', .01936, '', () => { const T2 = 288 + 288 * (17 ** ka - 1) / .87; return 1.08 * (1480 - T2) / (.98 * 46000 - 1.08 * 1480); })],
    ['<b>Compresor:</b> T<sub>2s</sub> = 288 · 17<sup>0,2857</sup> = 647,1 K. T<sub>2</sub> = 288 + 359,1 / 0,87 = 700,7 K.', '<b>Balance:</b> cp · T<sub>2</sub> + F · 0,98 · Hc = (1 + F) · cp · T<sub>3</sub>.', '<b>Dosado:</b> 1,08 · (1.480 − 700,7) / (45.080 − 1.598) = <b>0,0194</b>.'], 'Sin contar la masa de combustible saldría 0,0187. La diferencia ya se nota entre dos opciones cercanas.', 'Despeja F del balance de la cámara: aparece a los dos lados.'),
  prob(21, 'mt3-combinado', 3, 'El vapor de un ciclo combinado', ['Una caldera de recuperación recibe 420 kg/s de gases a 595 ºC, con cp = 1,1 kJ/(kg·K), y los suelta a 120 ºC. El vapor sale con 3.480 kJ/kg.', 'La turbina extrae vapor a 2.790 kJ/kg para un precalentador de mezcla, del que el agua sale con 640 kJ/kg. El resto llega al condensador con 2.290 kJ/kg y se condensa hasta 160. Las bombas se desprecian.'],
    [ap('Potencia interna de la turbina de vapor', 84.9, 'MW', () => { const a = 480 / 2630; return 420 * 1.1 * 475 / 2840 * (690 + (1 - a) * 500) / 1000; })],
    ['<b>Calor:</b> 420 · 1,1 · 475 = 219.450 kW.', '<b>Vapor:</b> 219.450 / (3.480 − 640) = 77,3 kg/s.', '<b>Extracción:</b> (640 − 160) / (2.790 − 160) = 0,1825.', '<b>Trabajo:</b> 690 + 0,8175 · 500 = 1.099 kJ/kg.', '<b>Potencia:</b> 77,3 · 1,099 = <b>84,9 MW</b>.'], 'El agua entra en la caldera con 640 kJ/kg, ya precalentada, y no con los 160 del condensador.', 'El balance de la caldera da el vapor; el del precalentador, la extracción.'),
  prob(22, 'mt3-gas', 2, 'Del rendimiento al escape', ['Una turbina de gas adiabática da 90 MW en el eje con un rendimiento efectivo de 0,35. Quema un gas con Hc = 44.000 kJ/kg y mueve 48 kg de aire por cada kilo de combustible. El aire entra a 18 ºC y los gases tienen cp = 1,08 kJ/(kg·K).'],
    [ap('Temperatura de los gases de escape', 558, 'ºC', () => 18 + 44000 * .65 / 49 / 1.08)],
    ['<b>Por kilo de combustible:</b> entran 44.000 kJ y al escape va el 65 %: 28.600 kJ.', '<b>Gases:</b> 48 + 1 = 49 kg.', '<b>Salto:</b> 28.600 / (49 · 1,08) = 540 ºC.', '<b>Escape:</b> 18 + 540 = <b>558 ºC</b>.'], 'Un salto de temperatura vale lo mismo en grados y en kelvin. Si trabajas en kelvin, resta 273 solo al final. La potencia no hace falta.', 'Haz la cuenta para un kilo de combustible.'),
  prob(23, 'mt3-recuperador', 2, '¿Cabe un recuperador?', ['Una turbina de gas toma aire a 298 K, lo comprime 7 veces con un rendimiento interno de 0,83 y mete los gases en la turbina a 1.320 K. La turbina tiene un rendimiento interno de 0,86. No hay pérdidas de carga y γ = 1,4 en todo el ciclo.'],
    [ap('Diferencia entre el escape y el aire comprimido', 270.9, 'ºC', () => 1320 - .86 * 1320 * (1 - 7 ** -ka) - 298 - 298 * (7 ** ka - 1) / .83)],
    ['<b>Compresor:</b> 298 + 298 · (7<sup>0,2857</sup> − 1) / 0,83 = 565 K.', '<b>Turbina:</b> 1.320 − 0,86 · 1.320 · (1 − 7<sup>−0,2857</sup>) = 835,9 K.', '<b>Diferencia:</b> 835,9 − 565 = <b>271 ºC</b>. Hay margen de sobra para un recuperador.'], 'Con una relación de compresión alta la diferencia se hace negativa: el recuperador enfriaría el aire.', 'Calcula las dos salidas y réstalas.')
];
problemas.push(...cortos);

/* Los mismos problemas cortos, juntos y con tiempo, como en la parte de problemas de la prueba */
EXAMEN({ asignatura: 'mot', id: 'mot-examen-propio-p2', titulo: 'Problemas cortos tipo PEC2', minutos: 80, oficial: false, puntos: { bien: 1, mal: 0, blanco: 0 }, preguntas: cortos.map(q => ({ ...q, id: q.id + '-s', tema: 'mt3' })) });

test('mt3-maquinas',
  una('q101', 2, 'Se cambian los álabes de un compresor axial y su rendimiento interno sube, con la misma relación de compresión. ¿Qué se nota?', [['El aire sale más frío y el compresor pide menos trabajo.', 0], ['El aire sale a más presión.', 'La relación de compresión es la misma.'], ['El aire sale más caliente porque se comprime mejor.', 'Comprimir mejor es calentarlo menos.']], 'Lo que baja son las irreversibilidades, que acababan calentando el aire.', D(4)),
  una('q102', 2, 'Dos turbinas reciben el mismo gas y descargan a la misma presión. La A tiene mejor rendimiento interno. ¿Cuál descarga más frío?', [['La A.', 0], ['La B.', 'La B da menos trabajo, así que su gas conserva más energía.'], ['Las dos igual, porque la presión de salida es la misma.', 'La presión no fija la temperatura.']], 'La que saca más trabajo de cada kilo lo deja con menos entalpía.', D(4)));
test('mt3-combinado',
  una('q103', 2, 'Un proyecto de ciclo combinado incluye estos cuatro datos. ¿Cuál es un error?', [['Gases de escape de la turbina de gas a 610 ºC.', 'Es un valor corriente.'], ['Vapor vivo a 780 ºC.', 0], ['Vapor vivo a 130 bar.', 'Es un valor corriente en calderas de varias presiones.'], ['Chimenea a 95 ºC.', 'Es normal cuando se aprovecha bien el escape.']], 'El vapor se calienta con el escape y no puede salir más caliente que él.', D('77 y 79')));
test('mt3-cogeneracion',
  una('q104', 2, 'Una fábrica quiere calor sin que su motor pierda nada de potencia. ¿Cuál le da más problemas?', [['Una turbina de gas, con su escape.', 'El escape se iba a tirar: aprovecharlo apenas quita potencia.'], ['Un motor alternativo, con el agua de las camisas.', 'Ese calor hay que quitarlo de todas formas.'], ['Una turbina de vapor, tomando vapor a media expansión.', 0]], 'El vapor que se desvía deja de trabajar en el resto de la turbina.', D('85 a 87')));

/* ---------- Diferenciar ---------- */
const diferenciar = [
  { id: 'mot-t3-d1', tipo: 'clasificar', titulo: '¿Turbina o compresor?', categorias: ['Turbina', 'Compresor o bomba'], items: [['El trabajo real es el ideal por el rendimiento', 0, 'Da menos de lo ideal.'], ['El trabajo real es el ideal entre el rendimiento', 1, 'Pide más de lo ideal.'], ['La potencia efectiva es mayor que la interna', 1, 'Hay que aportar también las pérdidas mecánicas.'], ['La potencia efectiva es menor que la interna', 0, 'Las pérdidas mecánicas se descuentan.'], ['A igual rendimiento politrópico, su rendimiento interno sube con la presión', 0, 'Recupera parte del calor de sus irreversibilidades.'], ['La entalpía del fluido aumenta', 1, 'Recibe trabajo.']] },
  { id: 'mot-t3-d2', tipo: 'clasificar', titulo: '¿Qué le pasa al título a la salida?', categorias: ['Sube', 'Baja'], items: [['Subir la temperatura del vapor vivo', 0, 'La expansión empieza con más entropía.'], ['Subir la presión del vapor vivo', 1, 'La expansión empieza con menos entropía.'], ['Bajar la presión del condensador', 1, 'Baja un poco.'], ['Añadir un recalentamiento', 0, 'La segunda expansión empieza más a la derecha.'], ['Subir la presión de recalentamiento', 1, 'A la misma temperatura, menos entropía.'], ['Refrigerar con agua más caliente', 0, 'Sube la presión del condensador: el vapor sale algo más seco.']] },
  { id: 'mot-t3-d3', tipo: 'relacionar', titulo: 'Las piezas de la caldera y sus vecinas', pregunta: '¿Qué hace?', pares: [['Economizador', 'Calienta agua líquida'], ['Evaporador', 'Hierve el agua'], ['Sobrecalentador', 'Calienta vapor antes de la turbina'], ['Recalentador', 'Calienta vapor que ya ha pasado por la turbina de alta'], ['Desgasificador', 'Precalienta por mezcla y quita gases disueltos']] },
  { id: 'mot-t3-d4', tipo: 'clasificar', titulo: '¿Precalentador de superficie o de mezcla?', categorias: ['Superficie', 'Mezcla'], items: [['Hace de desgasificador', 1, 'El agua hierve y suelta los gases.'], ['Las dos corrientes pueden tener presiones distintas', 0, 'Las separan los tubos.'], ['Necesita una bomba detrás', 1, 'El agua sale a la presión de la extracción.'], ['Tiene una purga', 0, 'Es el vapor ya condensado.'], ['Su balance lleva 1 − α', 1, 'Los caudales se suman.'], ['En una central suele haber varios de este tipo', 0, 'Uno solo es de mezcla.']] },
  { id: 'mot-t3-d5', tipo: 'clasificar', titulo: '¿Discos o tambor?', categorias: ['Discos, acción', 'Tambor, reacción'], items: [['Admite admisión parcial', 0, 'No hay salto de presión en los álabes móviles.'], ['Tiene mucho empuje axial', 1, 'Cada corona móvil tiene más presión por un lado.'], ['Lleva diafragmas', 0, 'Sujetan las coronas fijas.'], ['Necesita más escalonamientos', 1, 'Cada uno aprovecha menos salto.'], ['Toda la caída de presión está en las coronas fijas', 0, 'Es la definición de acción.']] },
  { id: 'mot-t3-d6', tipo: 'clasificar', titulo: '¿Turbina de gas de uno o de dos ejes?', categorias: ['Un eje', 'Dos ejes'], items: [['Mueve un alternador a régimen constante', 0, 'Regula muy bien.'], ['Arranca un compresor en carga', 1, 'Da par con la carga parada.'], ['Tiene turbina de potencia', 1, 'Gira separada del generador de gas.'], ['El escape se enfría a carga parcial', 0, 'El caudal de aire casi no cambia.'], ['Responde más despacio', 1, 'Primero tiene que cambiar el generador de gas.']] },
  { id: 'mot-t3-d7', tipo: 'relacionar', titulo: 'Cada mejora de la turbina de gas, su efecto', pregunta: '¿Qué la distingue?', pares: [['Recuperador', 'Baja el combustible y pide poca compresión'], ['Enfriador intermedio', 'Baja el trabajo de compresión'], ['Combustión secuencial', 'Sube el trabajo y deja el escape muy caliente'], ['Más temperatura de entrada a la turbina', 'Sube el trabajo y el rendimiento, y pide más compresión']] },
  { id: 'mot-t3-d8', tipo: 'relacionar', titulo: 'Diferencias de temperatura en la caldera de recuperación', pregunta: '¿Entre qué se mide?', pares: [['Pinch', 'Gases y agua hirviendo, a la salida del evaporador'], ['Approach', 'Saturación y agua, a la salida del economizador'], ['Extremo caliente', 'Gases de entrada y vapor vivo']] },
  { id: 'mot-t3-d9', tipo: 'clasificar', titulo: 'Al cogenerar, ¿se pierde trabajo?', categorias: ['Casi nada', 'Sí, bastante'], items: [['Turbina de gas con caldera en el escape', 0, 'Usa calor que se tiraba.'], ['Motor alternativo con agua de refrigeración', 0, 'Usa calor que se tiraba.'], ['Turbina de vapor de contrapresión', 1, 'El vapor deja de expandirse.'], ['Turbina de vapor con extracción a 15 bar', 1, 'Ese vapor aún podía dar mucho trabajo.'], ['Secadero con los gases de una turbina de gas', 0, 'Es un uso directo del escape.']] }
];

/* ---------- Tarjetas ---------- */
const K = [
  ['maquinas', '¿Cuándo se divide entre el rendimiento interno?', 'Al calcular el trabajo real de un compresor o de una bomba. En una turbina se multiplica.'],
  ['maquinas', '¿Qué es Bs?', 'El estado de salida si la entropía no cambiara.'],
  ['maquinas', 'Rendimiento interno típico de turbina y de compresor', 'Turbina, 0,80 a 0,93. Compresor, 0,75 a 0,87.'],
  ['ciclos', '¿Qué dos formas hay de calcular el trabajo de un ciclo?', 'w<sub>T</sub> − w<sub>C</sub> y q<sub>ac</sub> − q<sub>cc</sub>. Deben coincidir.'],
  ['ciclos', '¿Qué parte del trabajo de la turbina gasta la bomba? ¿Y el compresor de una turbina de gas?', 'La bomba, alrededor del 1 %. El compresor, alrededor de la mitad.'],
  ['carnot', 'Rendimiento de un ciclo con temperaturas medias', 'η = 1 − T̄<sub>cc</sub>/T̄<sub>ac</sub>, en kelvin.'],
  ['carnot', '¿Qué pasa al añadir un ciclo más caliente? ¿Y uno más frío?', 'Con uno más caliente sube el rendimiento. Con uno más frío, baja.'],
  ['carnot', '¿Qué es el beneficio de una modificación?', 'La fracción de calor que se ahorra con la misma potencia: 1 − η<sub>orig</sub>/η<sub>modif</sub>.'],
  ['planta', '¿Por qué la planta de vapor admite casi cualquier combustible?', 'Porque es de combustión externa: los gases no tocan la turbina.'],
  ['planta', 'Orden de las piezas por las que pasa el agua', 'Bomba, economizador, evaporador, sobrecalentador, turbina y condensador.'],
  ['planta', 'Trabajo de la bomba', 'w<sub>B</sub> = Δp/(ρ<sub>a</sub>·η<sub>iB</sub>).'],
  ['planta', '¿Cómo se calcula el título a la salida?', 'x = (h<sub>6</sub> − h<sub>líquido</sub>)/(h<sub>vapor</sub> − h<sub>líquido</sub>), a la presión del condensador.'],
  ['variables', 'Efecto de subir T<sub>5</sub>', 'Suben el rendimiento, el trabajo y el título.'],
  ['variables', 'Efecto de subir p<sub>5</sub>', 'Sube el rendimiento, baja el título y el trabajo puede subir o bajar.'],
  ['variables', 'Efecto de bajar p<sub>6</sub>', 'Sube mucho el rendimiento, sube el trabajo y baja un poco el título.'],
  ['variables', '¿Qué limita T<sub>5</sub>, p<sub>6</sub> y p<sub>5</sub>?', 'T<sub>5</sub>, los materiales. p<sub>6</sub>, el refrigerante. p<sub>5</sub>, la humedad a la salida.'],
  ['variables', 'Temperatura de condensación', 'T<sub>6</sub> = T<sub>er</sub> + ΔT + δT.'],
  ['variables', 'Título mínimo a la salida', 'De 0,85 a 0,90, aproximadamente.'],
  ['recalentamiento', '¿Cuál es la mayor ventaja de recalentar?', 'Permite subir la presión del vapor vivo sin mojar los últimos álabes.'],
  ['recalentamiento', 'Calor aportado con recalentamiento', '(h<sub>5</sub> − h<sub>2</sub>) + (h<sub>5′</sub> − h<sub>6′</sub>).'],
  ['recalentamiento', 'Si sube la presión de recalentamiento, ¿cómo sale el vapor?', 'Más húmedo.'],
  ['regenerativo', '¿Qué hacen las extracciones con el trabajo y el rendimiento?', 'Baja el trabajo por kilo y sube el rendimiento.'],
  ['regenerativo', 'α en un precalentador de mezcla', 'α = (h<sub>s</sub> − h<sub>f</sub>)/(h<sub>α</sub> − h<sub>f</sub>).'],
  ['regenerativo', 'α en uno de superficie', 'Lo que sube la entalpía del agua entre h<sub>α</sub> − h<sub>purga</sub>.'],
  ['regenerativo', '¿Para qué sirve el desgasificador?', 'Quita el oxígeno del agua, que corroe la caldera. Es un precalentador de mezcla.'],
  ['regenerativo', '¿Cuántas extracciones se usan?', 'De 4 a 9. Cada una mejora menos que la anterior.'],
  ['montaje', '¿Por qué hay flujos opuestos en la turbina de baja?', 'Para repartir el volumen y anular el empuje axial.'],
  ['montaje', 'Acción y reacción: ¿qué rotor lleva cada una?', 'Acción, discos con diafragmas. Reacción, tambor.'],
  ['montaje', '¿Para qué sirve la doble carcasa?', 'Reparte el salto de presión: paredes y bridas más finas y menos tensiones térmicas.'],
  ['montaje', 'Raíz de abeto, cola de milano y horquilla', 'Mucha carga, álabes cortos y baja presión.'],
  ['cierres', '¿Qué evita el cierre de alta? ¿Y el de baja?', 'El de alta, que salga vapor. El de baja, que entre aire.'],
  ['cierres', '¿Dónde erosionan las gotas?', 'En el dorso, cerca de la punta de los últimos álabes.'],
  ['cierres', '¿Cuánto rendimiento quita la humedad?', 'Un 1 % por cada 1 % de humedad.'],
  ['gas', '¿Qué es el generador de gas?', 'El compresor, la cámara y la turbina que mueve el compresor, en una máquina de dos ejes.'],
  ['gas', '¿Cuándo se usan dos ejes?', 'Para cargas mecánicas que arrancan paradas o cambian de régimen.'],
  ['gas', '¿De dónde viene una turbina aeroderivada?', 'De un motor de avión con una turbina de potencia en lugar de la tobera.'],
  ['cuentas', 'Trabajo interno por kilo de aire', '(1 + F)·c<sub>pge</sub>·(T<sub>03</sub> − T<sub>04</sub>) − c<sub>pa</sub>·(T<sub>02</sub> − T<sub>01</sub>).'],
  ['cuentas', 'Rendimiento interno de una turbina de gas', 'η<sub>i</sub> = w<sub>i</sub>/(F·H<sub>c</sub>).'],
  ['cuentas', '¿Qué es el rendimiento politrópico?', 'El de un escalonamiento muy pequeño. Permite comparar máquinas con distinta relación de compresión.'],
  ['cuentas', '¿Qué valores de cp y γ se toman?', 'Aire: 1,005 y 1,4. Gases: 1,15 y 1,3.'],
  ['optimo', '¿Qué ρ es mayor, la de máximo trabajo o la de máximo rendimiento?', 'La de máximo rendimiento.'],
  ['optimo', 'Si sube T<sub>03</sub>, ¿qué pasa con las ρ óptimas?', 'Suben las dos.'],
  ['recuperador', '¿Cuándo se puede poner un recuperador?', 'Si T<sub>04</sub> es mayor que T<sub>02</sub>: con poca compresión.'],
  ['recuperador', 'Efectividad del recuperador', 'ε = (T′<sub>02</sub> − T<sub>02</sub>)/(T<sub>04</sub> − T<sub>02</sub>).'],
  ['escalones', '¿Cómo se reparte la compresión con enfriador?', 'En partes iguales: cada una, √ρ.'],
  ['escalones', '¿Qué hace la combustión secuencial?', 'Sube el trabajo, baja el rendimiento y deja el escape muy caliente. Va bien en ciclo combinado.'],
  ['escalones', '¿Qué ciclo rinde más con ρ baja? ¿Y con ρ alta?', 'Con ρ baja, el de recuperador. Con ρ alta, el de compresión escalonada.'],
  ['piezas', '¿Para qué sirve la geometría variable?', 'Para mantener un buen ángulo del aire cuando baja el caudal.'],
  ['piezas', '¿Cómo se protegen los álabes de la turbina?', 'Aleación de níquel, refrigeración con aire del compresor y barrera térmica.'],
  ['piezas', 'Zonas de la cámara de combustión', 'Difusor, primaria, secundaria y dilución.'],
  ['combinado', 'Rendimiento de un ciclo combinado', 'η<sub>TG</sub> + (1 − η<sub>TG</sub>)·η<sub>CRC</sub>·η<sub>TV</sub>.'],
  ['combinado', '¿Qué parte de la potencia da la turbina de vapor?', 'Un tercio, aproximadamente.'],
  ['combinado', 'Pinch y approach: valores normales', 'Pinch, 8 a 15 ºC. Approach, 5 a 10 ºC.'],
  ['combinado', '¿Para qué sirven varios niveles de presión?', 'Para enfriar más los gases sin renunciar a vapor de alta presión.'],
  ['cogeneracion', 'Rendimiento eléctrico equivalente', 'W/(combustible − Q/η<sub>c</sub>).'],
  ['cogeneracion', 'Ciclo de cabeza y ciclo de cola', 'De cabeza: primero la electricidad. De cola: primero el proceso.'],
  ['cogeneracion', '¿Extracción o contrapresión?', 'La extracción es más flexible. La contrapresión da más calor útil, pero depende de la demanda.'],
  ['cogeneracion', '¿Qué motor da más electricidad por unidad de calor?', 'El ciclo combinado, de 0,8 a 1,5. La turbina de vapor es la que menos.']
];

TEMA({ asignatura: 'mot', id: 'mt3', numero: '3', titulo: 'Fundamentos de los motores térmicos basados en turbomáquinas', corto: 'Turbinas de vapor y de gas',
  lecciones: L, preguntas: P, problemas, diferenciar,
  tarjetas: K.map(([l, a, b], i) => ({ id: 'mot-t3-k' + (i + 1), leccion: 'mt3-' + l, a, b: `<p>${b}</p>` })),
  resumen: [
    'Las turbomáquinas son casi adiabáticas: <b>w = Δh</b>. En la turbina se multiplica por el rendimiento interno; en bombas y compresores se divide.',
    'Ciclo: \\( w_i = w_T - w_C = q_{ac} - q_{cc} \\) y \\( \\eta_i = w_i/q_{ac} \\).',
    '<b>Carnot equivalente:</b> \\( \\eta = 1 - \\bar T_{cc}/\\bar T_{ac} \\). Mejora un ciclo lo que sube la temperatura media de aporte o baja la de cesión.',
    '<b>Planta de vapor:</b> bomba, economizador, evaporador, sobrecalentador, turbina y condensador. \\( \\eta_i = \\frac{(h_5-h_6)-(h_2-h_1)}{h_5-h_2} \\).',
    'Sube T<sub>5</sub>: mejora todo; limitan los materiales. Sube p<sub>5</sub>: mejora el rendimiento y empeora el título. Baja p<sub>6</sub>: mejora mucho el rendimiento; limita el refrigerante.',
    '<b>Recalentar</b> permite subir la presión sin mojar los últimos álabes. Se suman dos trabajos y dos calores.',
    '<b>Regenerar</b> con extracciones baja el trabajo por kilo y sube el rendimiento. Se usan de 4 a 9, y una es el desgasificador.',
    'Turbina de vapor: discos en acción y tambor en reacción; doble carcasa en alta; vapor de sellado en baja; gotas en el dorso de los últimos álabes.',
    '<b>Turbina de gas:</b> compresor, cámara y turbina. Un eje para electricidad y dos ejes para cargas mecánicas.',
    'Cuentas por kilo de aire: \\( w_i = (1+F)c_{pge}(T_{03}-T_{04}) - c_{pa}(T_{02}-T_{01}) \\) y \\( \\eta_i = w_i/(F H_c) \\).',
    'La ρ de <b>máximo rendimiento</b> es mayor que la de <b>máximo trabajo</b>. Las dos crecen con T<sub>03</sub>.',
    '<b>Recuperador:</b> con ρ baja, menos combustible. <b>Enfriador intermedio:</b> más trabajo. <b>Combustión secuencial:</b> más trabajo, menos rendimiento y escape más caliente.',
    '<b>Ciclo combinado:</b> \\( \\eta_{CC} = \\eta_{TG} + (1-\\eta_{TG})\\eta_{CRC}\\eta_{TV} \\), hasta el 60 %. Dos tercios de la potencia son de la turbina de gas.',
    '<b>Cogeneración:</b> con combustión interna se usa calor que sobraba; con turbina de vapor se pierde trabajo. \\( \\eta_{ee} = \\dot W_t/(\\dot m_f H_c - \\dot Q_{pi}/\\eta_c) \\).'],
  confusiones: [
    '<b>Rendimiento de la turbina y de la planta.</b> El de la turbina compara con lo ideal, 0,80 a 0,93. El de la planta, con el calor, 0,35 a 0,45.',
    '<b>Sobrecalentar y recalentar.</b> Sobrecalentar es antes de la turbina. Recalentar es después de la turbina de alta.',
    '<b>Título y humedad.</b> Título 0,88 es un 12 % de humedad.',
    '<b>Regenerativo de vapor y de gas.</b> En el de vapor se saca vapor de la turbina y baja el trabajo por kilo. En el de gas se usa el escape y el trabajo casi no cambia.',
    '<b>Puntos de rendimiento y beneficio.</b> Pasar de 0,36 a 0,39 son 3 puntos, pero un 7,7 % menos de combustible.',
    '<b>Relación de compresión y de expansión.</b> Son iguales solo si no hay pérdidas de presión en la cámara ni en el escape.',
    '<b>Máximo trabajo y máximo rendimiento.</b> El primero da la máquina más pequeña; el segundo, el menor consumo.',
    '<b>Recalentar vapor y quemar dos veces en una turbina de gas.</b> Las dos cosas suben el trabajo, pero en la de gas el rendimiento baja.',
    '<b>Subir la presión en un ciclo combinado.</b> El vapor rinde más, pero los gases se enfrían menos.',
    '<b>Rendimiento global y eléctrico equivalente.</b> El global suma electricidad y calor como si valieran lo mismo. El equivalente descuenta el combustible del calor.'],
  definiciones: [
    ['Rendimiento interno', 'Relación entre el trabajo real de una máquina y el que tendría con la misma presión de salida y entropía constante, dividiendo el menor entre el mayor.'],
    ['Potencia efectiva', 'La que hay en el eje, una vez contadas las pérdidas mecánicas.'],
    ['Diagrama de Mollier', 'Diagrama de entalpía y entropía del vapor de agua.'],
    ['Ciclo de Carnot equivalente', 'Ciclo de Carnot que recibe y cede el mismo calor que otro, a sus temperaturas medias.'],
    ['Beneficio', 'Fracción de calor aportado que ahorra una modificación para dar la misma potencia.'],
    ['Vapor vivo', 'Vapor que sale de la caldera y entra en la turbina de alta.'],
    ['Título', 'Masa de vapor entre la masa total de una mezcla de líquido y vapor.'],
    ['Economizador', 'Parte de la caldera que calienta el agua líquida.'],
    ['Recalentamiento', 'Segundo calentamiento del vapor, después de una primera expansión.'],
    ['Extracción', 'Vapor que se saca de la turbina antes de que termine de expandirse.'],
    ['Purga', 'Vapor ya condensado que sale de un precalentador de superficie.'],
    ['Desgasificador', 'Precalentador de mezcla que además elimina los gases disueltos en el agua.'],
    ['Zona de Wilson', 'Zona del diagrama donde empiezan a formarse de verdad las gotas, algo después de la línea de saturación.'],
    ['Laberinto', 'Cierre sin contacto formado por dientes en los que el fluido pierde presión.'],
    ['Estelita', 'Aleación muy dura que protege los álabes de la erosión por gotas.'],
    ['Generador de gas', 'Compresor, cámara y turbina que mueve el compresor en una turbina de gas de dos ejes.'],
    ['Turbina de potencia', 'Turbina que mueve solo la carga, en un eje separado.'],
    ['Rendimiento politrópico', 'Rendimiento interno de un escalonamiento infinitamente pequeño.'],
    ['Recuperador', 'Intercambiador que calienta el aire comprimido con los gases de escape.'],
    ['Combustión secuencial', 'Segunda combustión entre dos turbinas de gas.'],
    ['Caldera de recuperación', 'La que produce vapor con los gases de escape de una turbina de gas.'],
    ['Pinch', 'Menor diferencia de temperatura entre los gases y el agua que hierve, a la salida del evaporador.'],
    ['Approach', 'Grados que le faltan al agua para hervir cuando sale del economizador.'],
    ['Cogeneración', 'Producción simultánea de trabajo o electricidad y de calor útil.'],
    ['Contrapresión', 'Forma de trabajar de una turbina de vapor que descarga todo el vapor a la presión de un proceso.']]
});
})();
