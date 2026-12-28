/* Máquinas y Motores Térmicos. Tema 1. Textos, preguntas y cuentas propios a partir de las diapositivas y del texto de apoyo.
   Las páginas que se citan son las impresas. Figuras y simuladores: comun.js. Lo que viene de exámenes y el problema de clase: privado/t1.js. */
(() => {
const r = String.raw, L = [], P = [];
const D = (d, x) => `Diapositivas T1, p. ${d}` + (x ? `; texto de apoyo T1, p. ${x}` : ''), X = x => `Texto de apoyo T1, p. ${x}`;
/* Pregunta de una respuesta: cada opción es [texto, por qué falla]; la correcta no lleva porqué */
const una = (id, nivel, texto, ops, explica, fuente, mas) => ({ id: 'mot-t1-' + id, tipo: 'una', nivel, texto, opciones: ops.map(o => o[0]), correcta: ops.findIndex(o => !o[1]), porque: ops.map(o => o[1] || ''), explica: `<p>${explica}</p>`, ...(fuente && { fuente }), ...mas });
const num = (id, nivel, texto, valor, unidad, calc, explica, fuente, mas) => ({ id: 'mot-t1-' + id, tipo: 'num', nivel, texto, valor, unidad, calc, explica: `<p>${explica}</p>`, ...(fuente && { fuente }), ...mas });
const test = (leccion, ...q) => P.push(...q.map(x => ({ ...x, leccion })));

/* ---------- 1. Máquina de fluido, máquina térmica y motor ---------- */
L.push({ id: 'mt1-maquinas', titulo: 'Máquina de fluido, máquina térmica y motor', minutos: 12, bloque: 'Definiciones', fuente: D('4 a 6', '2 y 3'),
  objetivo: 'Distinguir una máquina hidráulica de una térmica y una máquina térmica de un motor térmico.',
  pasos: [
    { id: 'mt1-maquinas-fluido', titulo: 'Un eje y un fluido', fuente: D('4', '2'), html: r`
      <p>Una <b>máquina de fluido</b> da o recibe trabajo en un eje a cambio de quitarle o darle energía al fluido que pasa por ella.</p>
      <p>Una turbina le quita energía al fluido y la entrega en el eje. Una bomba hace lo contrario: recibe trabajo en el eje y se lo da al fluido.</p>
      ${GRAF.fig('El mismo eje, dos sentidos', MOT.svg(200, 'Turbina, que saca trabajo del fluido, y bomba, que se lo da', MOT.txt(135, 18, 'Turbina', 'middle', 'fuerte') + MOT.caja(85, 70, 100, 56, 'x', 'Rueda') + MOT.flecha([[14, 98], [81, 98]], 'g', 13) + MOT.flecha([[189, 98], [262, 98]], 'g', 5) + MOT.flecha([[135, 130], [135, 180]], 'p', 8) + MOT.txt(158, 166, 'trabajo sale', 'start') + '<path d="M285 20V186" stroke="#c3cbdc"/>' + MOT.txt(425, 18, 'Bomba', 'middle', 'fuerte') + MOT.caja(375, 70, 100, 56, 'x', 'Rueda') + MOT.flecha([[304, 98], [371, 98]], 'a', 5) + MOT.flecha([[479, 98], [552, 98]], 'a', 13) + MOT.flecha([[425, 180], [425, 130]], 'p', 8) + MOT.txt(448, 166, 'trabajo entra', 'start')))}`,
      comprueba: una('c1', 1, '¿Qué tienen en común una bomba y una turbina?', [['Las dos entregan trabajo en el eje.', 'La bomba lo recibe.'], ['Las dos intercambian trabajo con un fluido.', 0], ['Las dos trabajan siempre con líquidos.', 'Hay turbinas de gas y de vapor.']], 'Las dos son máquinas de fluido: cambian la energía del fluido e intercambian trabajo en un eje. Solo cambia el sentido.') },
    { id: 'mt1-maquinas-hidraulica', titulo: 'Hidráulica o térmica', fuente: D('4', '2'), montar: MOT.compresible, html: r`
      <div class="esquema"><div class="tono-a"><b>Hidráulica</b><strong>Densidad casi constante</strong><p>Cambia la energía mecánica del fluido. Bombas, turbinas hidráulicas, ventiladores y aerogeneradores.</p></div><div class="tono-g"><b>Térmica</b><strong>Densidad que cambia</strong><p>Cambia la energía térmica del fluido, y también la mecánica. Turbinas de gas y de vapor, compresores.</p></div></div>
      <p>Lo que decide es si el fluido se comporta como <b>compresible</b> al pasar por la máquina. No importa solo que sea líquido o gas.</p>
      <p>En un ventilador o un aerogenerador, el aire apenas cambia de densidad. Por eso se estudian como máquinas hidráulicas, aunque muevan un gas.</p>`,
      confusion: 'Mover un gas no basta para ser térmica. El ventilador es hidráulico y el compresor, térmico; los dos mueven aire.',
      comprueba: una('c2', 2, 'Un aerogenerador trabaja con aire. ¿Qué tipo de máquina es?', [['Térmica, porque el aire es un gas.', 'Ser gas no basta: la densidad casi no cambia.'], ['Hidráulica, porque la densidad apenas cambia.', 0], ['Térmica, porque da trabajo en un eje.', 'Las hidráulicas también pueden darlo.']], 'El aire pasa casi sin cambiar de densidad, así que se trata como incompresible.') },
    { id: 'mt1-maquinas-energia', titulo: 'La energía térmica del fluido', fuente: D('5', '2'), montar: MOT.balance, html: r`
      <p>Una <b>máquina térmica</b> es una máquina de fluido compresible que da o recibe trabajo cambiando la <b>energía térmica</b> del fluido.</p>
      <p>Esa energía se mide con la entalpía, que depende de la temperatura y la presión, y con la energía cinética.</p>
      ${MOT.maquina}
      <h3>El balance</h3>
      <p>En régimen estacionario, lo que entra es igual a lo que sale:</p>
      <p class="formula">\[ \dot E_{in} = \dot E_{out} + \dot W_e + \dot Q_{loss} \]</p>
      <p>Si la máquina es generadora, el trabajo entra y su signo cambia. Si se desprecia el calor perdido, la máquina es <b>adiabática</b>. Una máquina térmica puede serlo o no.</p>`,
      comprueba: num('c3', 2, 'Por una turbina pasan 8 kg/s de gas. Entra con 1.400 kJ/kg y sale con 900 kJ/kg. Pierde 200 kW de calor. ¿Qué potencia da en el eje?', 3800, 'kW', () => 8 * (1400 - 900) - 200, 'El gas cede 8 · (1.400 − 900) = 4.000 kW. De ellos, 200 kW se van como calor y 3.800 kW salen por el eje.') },
    { id: 'mt1-maquinas-motor', titulo: 'El motor térmico', fuente: D('6', '2 y 3'), html: r`
      <p>Un <b>motor térmico</b>, o planta de potencia, es el conjunto que obtiene energía mecánica a partir de un <b>estado térmico</b>. Ese estado nace de una combustión, una reacción nuclear, radiación solar concentrada o, en general, de un intercambio de calor.</p>
      <p>El motor lleva máquinas térmicas y también otros elementos: bombas, intercambiadores o cámaras de combustión.</p>
      ${MOT.dosMotores}
      <h3>No basta con que esté caliente</h3>
      <p>El estado térmico es un fluido a alta temperatura. Para que dé trabajo en una máquina motora necesita, además, <b>más presión que en la descarga</b>. Un gas caliente a presión atmosférica no se puede expandir hasta la atmósfera.</p>
      <h3>Ejemplo: una central de vapor</h3>
      <p>La turbina de vapor es la máquina térmica. La planta completa es el motor: caldera, turbina, condensador y bomba. La bomba mueve agua líquida, así que es una máquina hidráulica.</p>`,
      confusion: 'Turbina y motor no son lo mismo. La turbina es una máquina; el motor es todo lo que hace falta para sacar trabajo del estado térmico.',
      comprueba: [
        una('c4', 2, 'En una central de vapor, ¿qué es la bomba que devuelve el agua a la caldera?', [['Una máquina térmica generadora.', 'Sube la presión de un líquido, que casi no cambia de densidad.'], ['Una máquina hidráulica dentro del motor.', 0], ['Un motor térmico auxiliar.', 'No produce trabajo a partir de un estado térmico.']], 'Trabaja con agua líquida, casi incompresible. Es hidráulica, aunque la planta sea un motor térmico.'),
        una('c5', 2, 'Un depósito guarda gas a 900 ºC y a presión atmosférica. ¿Mueve una turbina que descarga a la atmósfera?', [['Sí, porque tiene mucha energía térmica.', 'La tiene, pero sin salto de presión no se expande.'], ['No, porque le falta presión.', 0], ['Sí, si la turbina es adiabática.', 'Ser adiabática no crea un salto de presión.']], 'Hace falta que el fluido tenga más presión que en la descarga. Por eso los motores comprimen antes de calentar.')] }],
  cierre: ['Una máquina de fluido intercambia trabajo en un eje cambiando la energía de un fluido.', 'Es hidráulica si la densidad casi no cambia y térmica si cambia de forma apreciable.', 'La energía térmica se mide con la entalpía y la energía cinética.', 'El motor térmico es la planta completa: máquinas térmicas y otros elementos.', 'Para dar trabajo, el fluido caliente necesita más presión que en la descarga.'] });
test('mt1-maquinas',
  una('q1', 1, '¿Qué distingue a una máquina térmica de una hidráulica?', [['Que el fluido se comporta como compresible.', 0], ['Que gira en lugar de moverse de forma alternativa.', 'Las dos pueden girar.'], ['Que siempre produce trabajo.', 'Un compresor es térmico y lo consume.'], ['Que trabaja por encima de 100 ºC.', 'No hay una temperatura mínima en la definición.']], 'En la térmica, el cambio de densidad es apreciable y forma parte del intercambio de energía.', D('4', '2')),
  una('q2', 2, '¿Cuál de estas es una máquina térmica?', [['Un ventilador.', 'El aire casi no cambia de densidad: hidráulica.'], ['Una turbina Pelton.', 'Trabaja con agua: hidráulica.'], ['Un compresor de aire.', 0], ['Una bomba de engranajes.', 'Trabaja con líquido: hidráulica.']], 'El compresor reduce mucho el volumen del aire. En las demás, el fluido se comporta como incompresible.', D('4', '2')),
  una('q3', 1, '¿Con qué se mide la energía térmica de un fluido en este tema?', [['Solo con su temperatura.', 'La presión y la velocidad también cuentan.'], ['Con la entalpía y la energía cinética.', 0], ['Con su poder calorífico.', 'Eso mide la energía química de un combustible.']], 'La entalpía recoge la temperatura y la presión, y se le suma la energía cinética.', X(2)),
  una('q4', 2, '¿Qué afirmación es correcta?', [['Toda máquina térmica es adiabática.', 'Pueden serlo o no.'], ['Todo motor térmico quema combustible.', 'Puede usar una reacción nuclear o radiación solar.'], ['Un motor térmico puede incluir una máquina hidráulica.', 0], ['Toda máquina térmica es un motor.', 'Un compresor no lo es.']], 'La bomba de una central de vapor es una máquina hidráulica que forma parte del motor.', D('5 y 6', '2')),
  num('q5', 2, 'Un compresor adiabático mueve 4 kg/s de aire. La entalpía sube de 290 a 540 kJ/kg. ¿Qué potencia consume?', 1000, 'kW', () => 4 * (540 - 290), 'Sin pérdidas de calor, todo el trabajo pasa al aire: 4 · (540 − 290) = 1.000 kW.', D('5', '2')),
  una('q6', 3, 'En el balance de una turbina se dobla el calor perdido y nada más cambia en el fluido. ¿Qué le pasa al trabajo?', [['Se queda en la mitad.', 'Baja justo lo que aumenta la pérdida, no a la mitad.'], ['No cambia, porque la entalpía es la misma.', 'El calor extra tiene que salir de algún sitio.'], ['Baja tanto como aumenta la pérdida.', 0]], 'Con las mismas entalpías, el fluido cede la misma energía. Lo que se va como calor deja de salir por el eje.', D(5)));

/* ---------- 2. De dónde sale la energía ---------- */
L.push({ id: 'mt1-energia', titulo: 'De dónde sale la energía', minutos: 10, bloque: 'Energía', fuente: D('8', '2 a 4'),
  objetivo: 'Seguir el camino de la energía hasta el eje y clasificar las fuentes que usan los motores térmicos.',
  pasos: [
    { id: 'mt1-energia-formas', titulo: 'Cuatro formas de energía', fuente: D('8', '2 y 3'), montar: MOT.cuadro, html: r`
      <div class="esquema"><div class="tono-c"><b>De la materia</b><strong>Química y nuclear</strong><p>La que guardan las moléculas y los núcleos.</p></div><div class="tono-a"><b>Electromagnética</b><strong>Corriente y radiación</strong><p>La electricidad y la luz del sol.</p></div><div class="tono-p"><b>Mecánica</b><strong>Un eje que gira</strong><p>También la de un salto de agua.</p></div><div class="tono-g"><b>Térmica</b><strong>Un fluido caliente</strong><p>Con temperatura y presión.</p></div></div>
      <p>El <b>cuadro de transformaciones</b> une estas cuatro formas con los aparatos que pasan de una a otra. Una batería va de la materia a la corriente; un alternador, del eje a la corriente.</p>
      <p>No confundas la fotovoltaica con el efecto Seebeck, que va de térmica a eléctrica. Un panel no necesita ese paso: convierte la radiación directamente.</p>`,
      comprueba: una('c6', 1, '¿Qué aparato pasa energía térmica a mecánica?', [['Un colector solar.', 'Pasa de radiación a térmica.'], ['Una máquina térmica motora.', 0], ['Un termopar.', 'Pasa de térmica a eléctrica, por efecto Seebeck.'], ['Un alternador.', 'Pasa de mecánica a eléctrica.']], 'Una turbina o un expansor baja el estado térmico del fluido y da trabajo.') },
    { id: 'mt1-energia-camino', titulo: 'El camino del motor térmico', fuente: D('8', '3'), html: r`
      <div class="esquema flujo"><div class="tono-c"><b>Fuente</b><strong>Materia</strong><p>Combustible o núcleo.</p></div><div class="tono-g"><b>Reacción</b><strong>Estado térmico</strong><p>Fluido caliente y a presión.</p></div><div class="tono-p"><b>Máquina motora</b><strong>Trabajo</strong><p>El eje gira.</p></div></div>
      <p>El motor térmico hace dos tramos. Primero crea el estado térmico con una reacción química o nuclear, casi siempre con ayuda de una máquina generadora que sube la presión. Después, una máquina motora lo convierte en trabajo.</p>
      <p>La reacción no es la única entrada. La radiación solar concentrada y la geotermia de alta temperatura llegan a la energía térmica por otro camino.</p>
      ${MOT.bandas('Una central imaginaria: de 100 unidades de combustible', ['Combustible', 100, 'c'], [['Trabajo en el eje', 40, 'p'], ['Calor al ambiente', 60, 'a']], { d: 0, alt: 110 })}`,
      comprueba: una('c7', 2, 'En el cuadro, ¿por qué el motor térmico necesita dos tramos?', [['Porque la electricidad siempre está en medio.', 'La electricidad viene después, si hay alternador.'], ['Porque pasa por la energía térmica.', 0], ['Porque usa dos combustibles.', 'Le basta con una fuente.']], 'De la materia no se va directo al eje: primero se crea un estado térmico y después se aprovecha.') },
    { id: 'mt1-energia-fuentes', titulo: 'Fósil, renovable y nuclear', fuente: X('3 y 4'), html: r`
      <p>Los motores térmicos usan tres grupos de fuentes. Fíjate en que el grupo lo marca el <b>origen</b>, no el aspecto del combustible.</p>
      <div class="esquema"><div class="tono-c"><b>Fósil</b><strong>Carbón, petróleo y gas</strong><p>Gasolina, gasóleo, fuelóleo, GLP, gas natural y sus derivados.</p></div><div class="tono-c"><b>Renovable</b><strong>Sol, tierra y biomasa</strong><p>Solar y geotérmica de alta temperatura, alcoholes, ésteres, biogás.</p></div><div class="tono-c"><b>Nuclear</b><strong>Fisión</strong><p>En el futuro, también fusión.</p></div></div>
      <h3>El hidrógeno puede estar en los tres</h3>
      <p>Es fósil si sale de petróleo o gas natural, renovable si se obtiene con electricidad eólica o hidráulica, y nuclear si se obtiene con energía nuclear.</p>
      <h3>La biomasa no es solo leña</h3>
      <p>La biomasa sólida se quema en motores de combustión externa. Pero de ella también salen alcoholes, ésteres y biogás, que son líquidos o gases y sirven en motores de combustión interna.</p>
      <h3>GNC, GNL, GTL y BTL</h3>
      <p>GNC es gas natural comprimido y GNL, licuado. GTL y BTL son líquidos fabricados a partir de gas y de biomasa. Por eso GTL es fósil y BTL, renovable.</p>`,
      comprueba: una('c8', 2, 'Una fábrica obtiene hidrógeno a partir de gas natural. ¿En qué grupo entra?', [['Renovable, porque al quemarlo no sale CO₂.', 'El grupo depende del origen, no de los humos.'], ['Fósil, porque sale del gas natural.', 0], ['Nuclear, porque es un elemento ligero.', 'No interviene ninguna reacción nuclear.']], 'El texto clasifica el hidrógeno por su origen. El que sale de gas natural es fósil.') }],
  cierre: ['El cuadro une cuatro formas de energía: de la materia, electromagnética, mecánica y térmica.', 'El motor térmico va de la materia a la térmica y de la térmica a la mecánica.', 'Las fuentes son fósiles, renovables o nucleares, según su origen.', 'El hidrógeno puede estar en los tres grupos.'] });
test('mt1-energia',
  una('q7', 1, '¿Qué cambio de energía hace un termopar?', [['De mecánica a eléctrica.', 'Ese es el generador.'], ['De térmica a eléctrica.', 0], ['De radiación a térmica.', 'Ese es el colector solar.'], ['De química a eléctrica.', 'Esa es la batería.']], 'Aprovecha el efecto Seebeck: una diferencia de temperatura crea una tensión.', D(8)),
  una('q8', 2, 'Un panel fotovoltaico y un colector solar reciben la misma luz. ¿Qué los diferencia?', [['El panel da electricidad y el colector, calor.', 0], ['El panel da calor y el colector, electricidad.', 'Es al revés.'], ['Los dos dan calor, a distinta temperatura.', 'El panel da corriente de forma directa.']], 'El panel convierte la radiación en electricidad sin pasar por la térmica. El colector calienta un fluido.', X(3)),
  una('q9', 2, '¿Cuál de estos combustibles es renovable?', [['GNL.', 'Es gas natural licuado, fósil.'], ['GTL.', 'Se fabrica con gas natural.'], ['Biometano.', 0], ['Fuelóleo.', 'Sale del petróleo.']], 'El biometano sale de la biomasa. Los otros tres vienen de gas natural o de petróleo.', X('3 y 4')),
  una('q10', 2, '¿Qué fuente llega a la energía térmica sin reacción dentro de la central?', [['El carbón.', 'Se quema en la caldera.'], ['El uranio.', 'Se fisiona en el reactor.'], ['La geotermia.', 0], ['El biogás.', 'Se quema en el motor.']], 'La geotermia aporta calor ya disponible. Su origen último son reacciones en el interior de la Tierra, pero no ocurren en la planta.', X('2 y 3')),
  una('q11', 3, '¿Qué cadena describe una central solar de concentración con turbina de vapor y alternador?', [['Radiación, térmica, mecánica y eléctrica.', 0], ['Radiación, eléctrica, térmica y mecánica.', 'La electricidad aparece al final.'], ['Química, térmica, mecánica y eléctrica.', 'No hay combustible.'], ['Radiación, mecánica, térmica y eléctrica.', 'Antes del trabajo hace falta el calor.']], 'El sol calienta el fluido, la turbina da trabajo y el alternador lo pasa a electricidad.', D('8 y 21', 3)));

/* ---------- 3. Clases de máquinas térmicas ---------- */
L.push({ id: 'mt1-tipos-maquina', titulo: 'Clases de máquinas térmicas', minutos: 15, bloque: 'Máquinas térmicas', fuente: D('10 a 13', '4 y 5'),
  objetivo: 'Clasificar una máquina térmica por el sentido de la energía y por cómo trabaja el fluido.',
  pasos: [
    { id: 'mt1-tipos-maquina-sentido', titulo: '¿Da o consume trabajo?', fuente: D('10', '4'), html: r`
      <div class="esquema"><div class="tono-p"><b>Motora o expansor</b><strong>Da trabajo</strong><p>El fluido entra con más energía de la que tiene al salir. Baja su estado térmico.</p></div><div class="tono-g"><b>Generadora o compresor</b><strong>Consume trabajo</strong><p>El fluido sale con más energía. Sube su estado térmico.</p></div></div>
      <p>«Generadora» se refiere al estado térmico: lo genera. No tiene que ver con generar electricidad.</p>
      <p>En una turbina de gas conviven las dos: el compresor es la generadora y la turbina, la motora. Lo que sobra sale por el eje.</p>
      ${GRAF.cascada('Trabajo en una turbina de gas inventada', [['Da la turbina', 100], ['Pide el compresor', -55], ['Queda en el eje', 0, 'total']], { u: 'MW', mas: 'p', menos: 'g', total: 'p' })}`,
      confusion: 'Un compresor es una máquina generadora aunque consuma trabajo. Lo que genera es estado térmico en el fluido.',
      comprueba: una('c9', 1, '¿Qué le ocurre al fluido en una máquina generadora?', [['Baja su energía y da trabajo.', 'Eso ocurre en una motora.'], ['Sube su energía a costa de un trabajo.', 0], ['Mantiene su energía y solo se calienta.', 'Calentarse ya es ganar energía.']], 'La generadora, o compresor, recibe trabajo y aumenta el estado térmico del fluido.') },
    { id: 'mt1-tipos-maquina-volumetrica', titulo: 'Volumétricas', fuente: D('10 y 11', '4 y 5'), montar: MOT.piston, html: r`
      <p>Una máquina <b>volumétrica</b> encierra una porción de fluido y cambia el volumen que ocupa. Trabaja por tandas: carga, cambia el volumen y descarga. Por eso su flujo es <b>discontinuo</b>.</p>
      <p>Mueve el fluido despacio y con caudales pequeños. Hay poco rozamiento, pero tiempo de sobra para ceder calor: <b>no son adiabáticas</b>.</p>
      <div class="esquema"><div class="tono-p"><b>Alternativas</b><strong>Un pistón va y viene</strong><p>Compresor de pistón, máquina de vapor, motor de coche.</p></div><div class="tono-x"><b>Rotativas</b><strong>El volumen cambia al girar</strong><p>Scroll, tornillo, paletas, Roots.</p></div></div>
      <p>El dibujo del simulador es propio: supone un espacio muerto del 6 %, una relación de presiones de 5 y un exponente de 1,3. El giro sirve para ver que el gas entra y sale a tandas.</p>`,
      comprueba: una('c10', 2, 'Un compresor de tornillo gira sin parar. ¿Es una turbomáquina?', [['Sí, porque es rotativo.', 'Hay volumétricas rotativas.'], ['No, porque encierra el gas y reduce su volumen.', 0], ['Sí, porque comprime un gas.', 'Las volumétricas también comprimen.']], 'Girar no define a la turbomáquina. El tornillo atrapa el gas entre sus lóbulos: es volumétrico y rotativo.') },
    { id: 'mt1-tipos-maquina-turbo', titulo: 'Turbomáquinas', fuente: D('10 y 13', '4'), html: r`
      <p>En una <b>turbomáquina</b>, o máquina dinámica, el fluido corre entre álabes. El hueco entre ellos se ensancha o se estrecha, y eso cambia su velocidad y su presión. Siempre es rotativa y de <b>flujo continuo</b>.</p>
      <p>Se construye con uno o más <b>escalonamientos</b>. Cada uno tiene una corona que gira, el <b>rotor</b>, y otra fija, el <b>estátor</b>.</p>
      ${MOT.turbos}
      <h3>Por dónde va el flujo</h3>
      <p>Si es motora se llama <b>turbina</b>; si es generadora, <b>turbocompresor</b>. El nombre se completa con el camino del fluido:</p>
      <table><thead><tr><th>Camino</th><th>Qué hace el fluido</th></tr></thead><tbody><tr><td><b>Axial</b></td><td>Sigue el eje: turbocompresor o turbina</td></tr><tr><td><b>Axio-radial</b></td><td>Sale hacia fuera: turbocompresor centrífugo</td></tr><tr><td><b>Radio-axial</b></td><td>Entra hacia dentro: turbina centrípeta</td></tr><tr><td><b>Radial</b></td><td>Perpendicular al eje: turbina radial</td></tr></tbody></table>`,
      comprueba: una('c11', 2, 'En un turbocompresor centrífugo, ¿por dónde sale el aire?', [['En la dirección del eje.', 'Así entra; sale hacia fuera.'], ['Hacia fuera, lejos del eje.', 0], ['Hacia el centro.', 'Eso es una turbina centrípeta, al entrar.']], 'Es axio-radial: el aire entra en la dirección del eje y sale en dirección radial, hacia fuera.') },
    { id: 'mt1-tipos-maquina-comparar', titulo: 'En qué se diferencian', fuente: D('10', '4 y 8'), montar: MOT.velocidad, html: r`
      <p>Casi todas las diferencias salen de la <b>velocidad del fluido</b>. No hace falta memorizarlas por separado:</p>
      <table><thead><tr><th></th><th>Volumétrica</th><th>Turbomáquina</th></tr></thead><tbody><tr><td><b>Flujo</b></td><td>Discontinuo</td><td>Continuo</td></tr><tr><td><b>Velocidad y caudal</b></td><td>Bajos</td><td>Altos</td></tr><tr><td><b>Rozamiento</b></td><td>Bajo</td><td>Alto</td></tr><tr><td><b>Calor cedido</b></td><td>Importante</td><td>Casi nulo: adiabática</td></tr><tr><td><b>Movimiento</b></td><td>Alternativo o rotativo</td><td>Siempre rotativo</td></tr></tbody></table>
      <h3>Cómo se deduce</h3>
      <p>Si el fluido va deprisa, roza mucho con las paredes y los álabes. A cambio, está tan poco tiempo dentro que apenas cede calor. Si va despacio, pasa lo contrario.</p>`,
      comprueba: una('c12', 2, '¿Por qué una turbina suele tratarse como adiabática?', [['Porque sus paredes no conducen el calor.', 'Son metálicas y sí lo conducen.'], ['Porque trabaja a temperatura ambiente.', 'Trabaja con gases muy calientes.'], ['Porque el fluido pasa muy deprisa por ella.', 0]], 'El calor cedido es pequeño comparado con el trabajo, porque el fluido está muy poco tiempo dentro.') },
    { id: 'mt1-tipos-maquina-interna', titulo: 'Compresión interna', fuente: D('11 y 12', '4'), html: r`
      <p>Los compresores volumétricos se dividen en dos grupos. Los de pistón, scroll, tornillo y paletas tienen <b>compresión interna</b>. El <b>Roots</b> no la tiene.</p>
      <p>La diferencia es esta: con compresión interna, el gas atrapado ya se ha comprimido cuando se abre la descarga. En el Roots, el gas viaja a volumen constante y se comprime al llegar a la zona de alta presión.</p>
      ${GRAF.fig('Presión del gas mientras avanza por la máquina', MOT.svg(210, 'Con compresión interna la presión sube poco a poco; en el Roots sube de golpe al abrir la descarga', '<path d="M50 24V170H540" fill="none" stroke="#8a94ab"/><path d="M400 30V170" stroke="#8a94ab" stroke-dasharray="5 5"/><path d="M50 150C220 146 320 110 400 50H530" fill="none" stroke="#9a55d0" stroke-width="4"/><path d="M50 156H400V56H530" fill="none" stroke="#d64a7b" stroke-width="4"/>' + MOT.txt(58, 20, 'Presión', 'start') + MOT.txt(540, 192, 'Giro', 'end') + MOT.txt(394, 192, 'se abre la descarga') + MOT.txt(196, 92, 'Con compresión interna') + MOT.txt(312, 146, 'Roots')))}`,
      comprueba: una('c13', 1, '¿Qué compresor volumétrico no tiene compresión interna?', [['Scroll.', 'La tiene.'], ['Roots.', 0], ['Tornillo.', 'La tiene.'], ['Paletas.', 'La tiene.']], 'El Roots traslada el gas sin reducir antes su volumen.') }],
  cierre: ['Motora: el fluido pierde energía y da trabajo. Generadora: recibe trabajo y gana energía.', 'Las volumétricas encierran el fluido y trabajan por tandas; pueden ser alternativas o rotativas.', 'Las turbomáquinas son siempre rotativas y de flujo continuo, con rotor y estátor.', 'Más velocidad significa más caudal y rozamiento, y menos calor cedido.', 'El Roots es el volumétrico sin compresión interna.'] });
test('mt1-tipos-maquina',
  una('q12', 1, '¿Cómo se llama una turbomáquina generadora?', [['Turbina.', 'Es la motora.'], ['Turbocompresor.', 0], ['Expansor.', 'Es otro nombre de la motora.'], ['Alternador.', 'Es una máquina eléctrica.']], 'Las turbomáquinas generadoras son turbocompresores; las motoras, turbinas.', X(4)),
  una('q13', 2, '¿Qué afirmación es verdadera?', [['Toda máquina rotativa es una turbomáquina.', 'El scroll y el tornillo son volumétricos.'], ['Toda turbomáquina es rotativa.', 0], ['Toda volumétrica es alternativa.', 'También las hay rotativas.'], ['Toda turbomáquina es generadora.', 'Las turbinas son motoras.']], 'Las turbomáquinas giran siempre, pero girar no basta para serlo.', D('10', '4')),
  una('q14', 2, 'Hay que comprimir un caudal muy grande de aire. ¿Qué tipo encaja mejor?', [['Un compresor de pistón, por su poco rozamiento.', 'Las volumétricas son de caudales pequeños.'], ['Un turbocompresor axial, por su flujo continuo.', 0], ['Un compresor Roots, porque gira.', 'También es volumétrico.']], 'La alta velocidad y el flujo continuo de las turbomáquinas permiten grandes caudales.', D(10)),
  una('q15', 1, '¿Qué dos coronas forman un escalonamiento?', [['Un rotor y un estátor.', 0], ['Dos rotores.', 'Falta la corona fija.'], ['Un pistón y un cilindro.', 'Son piezas de una volumétrica.'], ['Un difusor y una tobera.', 'No son las dos coronas del escalonamiento.']], 'El rotor lleva los álabes móviles y el estátor, los fijos.', D(13)),
  una('q16', 2, 'Una máquina tiene poco rozamiento del fluido y cede bastante calor. ¿Cuál puede ser?', [['Una turbina axial.', 'Roza mucho y casi no cede calor.'], ['Un turbocompresor centrífugo.', 'Es una turbomáquina: adiabática.'], ['Un expansor de paletas.', 0]], 'Son rasgos de una volumétrica: fluido lento, poco rozamiento y tiempo para ceder calor.', D('10 y 11', '8')),
  una('q17', 3, 'En el compresor de pistón, ¿por qué la admisión no empieza justo al bajar el pistón?', [['Porque antes se expande el gas del espacio muerto.', 0], ['Porque la válvula de descarga sigue abierta.', 'Se cierra al acabar la descarga.'], ['Porque el gas nuevo está a más presión.', 'Está a la presión baja.']], 'Al terminar la descarga queda gas a presión alta. Hasta que se expande a la presión de admisión, no entra gas nuevo.', 'Desarrollo propio a partir de ' + D(11)));

/* ---------- 4. Clases de motores térmicos ---------- */
L.push({ id: 'mt1-tipos-motor', titulo: 'Clases de motores térmicos', minutos: 14, bloque: 'Motores térmicos', fuente: D('15 a 19', '5 a 8'),
  objetivo: 'Clasificar cualquier motor con tres preguntas: ¿se renueva el fluido?, ¿dónde se genera el calor? y ¿cómo sale la potencia?',
  pasos: [
    { id: 'mt1-tipos-motor-ciclo', titulo: '¿Se renueva el fluido?', fuente: D('16', '6'), html: r`
      <p>En un motor de <b>ciclo cerrado</b>, el mismo fluido repite el ciclo una y otra vez. En uno de <b>ciclo abierto</b>, el fluido entra, trabaja una vez y se expulsa.</p>
      <p>El cerrado cede calor en un intercambiador. El abierto no lo necesita: los gases se enfrían fuera, después de salir.</p>
      ${MOT.ciclos}
      <h3>Qué manda desde fuera</h3>
      <p>El cerrado cede calor al ambiente, así que su temperatura mínima no puede bajar de la <b>temperatura atmosférica</b>. El abierto descarga al aire, así que su presión de escape tiene que ser la <b>presión atmosférica</b>.</p>
      <h3>El fluido tiene que ser gratis</h3>
      <p>Un motor abierto tira el fluido en cada ciclo. Por eso trabaja con aire o, en casos excepcionales, con un fluido de coste nulo o despreciable.</p>`,
      comprueba: una('c14', 2, 'El día es más caluroso, con la misma presión. Según los apuntes, ¿qué ciclo queda condicionado por esa variable?', [['El abierto, porque toma aire de fuera.', 'Su condición externa es la presión atmosférica.'], ['El cerrado, porque cede calor al ambiente.', 0], ['Ninguno, porque la presión no cambia.', 'La temperatura limita al cerrado.']], 'La temperatura atmosférica marca el mínimo del ciclo cerrado. En el abierto, la que condiciona el ciclo es la presión atmosférica.', undefined, { matiz: 'En la práctica, el aire caliente también empeora un motor abierto. Aquí se pregunta por la variable que los apuntes asocian a cada ciclo.' }) },
    { id: 'mt1-tipos-motor-combustion', titulo: '¿Dónde se genera el calor?', fuente: D('17', '6 y 7'), html: r`
      <p>En la <b>combustión externa</b>, el calor nace en otro fluido y cruza la pared de un intercambiador. En la <b>combustión interna</b>, se quema el propio fluido de trabajo.</p>
      <p>Que el calor cruce una pared exige superficie y tiempo. De ahí salen las diferencias:</p>
      <table><thead><tr><th></th><th>Externa</th><th>Interna</th></tr></thead><tbody><tr><td><b>T máxima</b></td><td>Limitada</td><td>Muy alta</td></tr><tr><td><b>Potencia específica</b></td><td>Baja</td><td>Alta</td></tr><tr><td><b>Calidad del combustible</b></td><td>Vale baja</td><td>Alta</td></tr><tr><td><b>Química del fluido</b></td><td>No cambia</td><td>Cambia</td></tr></tbody></table>
      <h3>«Externa» no obliga a quemar</h3>
      <p>El calor puede venir de una reacción nuclear, del sol o de la geotermia. Las diapositivas lo llaman también aporte de calor externo.</p>`,
      comprueba: una('c15', 2, '¿Por qué un motor de combustión externa suele ser más voluminoso?', [['Porque necesita superficie para transmitir el calor.', 0], ['Porque su fluido de trabajo se transforma.', 'Es justo lo que no le pasa.'], ['Porque alcanza temperaturas más altas.', 'Su temperatura máxima está limitada.']], 'El calor tiene que cruzar una pared. Eso pide calderas y condensadores grandes, y baja la potencia específica.') },
    { id: 'mt1-tipos-motor-encaje', titulo: 'Cómo encajan los dos criterios', fuente: D('16 y 17', '6 y 7'), html: r`
      <p>Hay dos reglas que se cumplen siempre y dos costumbres. Conviene no mezclarlas:</p>
      <table><thead><tr><th>Si es…</th><th>entonces…</th></tr></thead><tbody><tr><td><b>Interna</b></td><td><b>debe</b> ser abierto: los gases quemados no vuelven a arder</td></tr><tr><td><b>Cerrado</b></td><td><b>debe</b> ser externa: el calor solo entra por una pared</td></tr><tr><td><b>Externa</b></td><td><b>suele</b> ser cerrado: el fluido sale intacto</td></tr><tr><td><b>Abierto</b></td><td><b>suele</b> ser interna: es el uso normal del aire</td></tr></tbody></table>
      <p>Las dos primeras filas dicen lo mismo de dos maneras. No existe un motor cerrado de combustión interna.</p>
      <p>Las dos últimas dejan un hueco: un motor abierto de combustión externa es posible. Por ejemplo, uno que caliente aire a través de una pared y lo expulse. Este ejemplo es propio.</p>`,
      confusion: '«Debe» y «suele» no son lo mismo. Cerrado obliga a externa, pero externa no obliga a cerrado.',
      comprueba: una('c16', 3, '¿Qué combinación es imposible?', [['Abierto y externa.', 'Es rara, pero posible.'], ['Cerrado e interna.', 0], ['Abierto e interna.', 'Es lo habitual en un coche.'], ['Cerrado y externa.', 'Es una central de vapor.']], 'La combustión interna gasta el oxígeno del fluido y lo transforma. No se puede repetir el ciclo con los mismos gases.') },
    { id: 'mt1-tipos-motor-potencia', titulo: '¿Cómo sale la potencia?', fuente: D('15, 18 y 19', '8'), montar: MOT.explorador, html: r`
      <div class="esquema"><div class="tono-p"><b>En un eje</b><strong>Par por velocidad de giro</strong><p>Mueve alternadores, bombas, ruedas o hélices. Puede ser volumétrico o de flujo continuo.</p></div><div class="tono-g"><b>De reacción</b><strong>Un chorro muy rápido</strong><p>Solo sirve para propulsar. Siempre es de flujo continuo.</p></div></div>
      <p>Los motores de reacción se separan por el <b>comburente</b>. Un <b>cohete</b> lleva consigo el combustible y el oxidante, así que funciona en el vacío. Un <b>aerorreactor</b> toma el aire de la atmósfera.</p>
      <p>Los aerorreactores <b>sin compresor</b> no arrancan parados. Los que llevan <b>compresor</b>, sí.</p>`,
      comprueba: una('c17', 1, '¿Qué motor puede funcionar en el vacío?', [['El turborreactor.', 'Necesita aire.'], ['El estatorreactor.', 'Necesita aire y velocidad.'], ['El cohete.', 0], ['El turbofán.', 'Necesita aire.']], 'El cohete lleva también el comburente. Los demás dependen del aire atmosférico.') }],
  cierre: ['Cerrado: el fluido se repite y manda la temperatura atmosférica. Abierto: se renueva y manda la presión atmosférica.', 'Externa: el calor cruza una pared. Interna: arde el propio fluido.', 'Interna obliga a abierto; cerrado obliga a externa. Al revés solo es lo habitual.', 'La potencia sale por un eje o por un chorro.', 'El cohete lleva su comburente; el aerorreactor usa aire.'] });
test('mt1-tipos-motor',
  una('q18', 1, '¿Cómo cede calor un motor de ciclo cerrado?', [['Expulsando los gases a la atmósfera.', 'Eso hace el abierto.'], ['En un intercambiador de calor.', 0], ['Solo por las paredes del motor.', 'Necesita un intercambiador que enfríe el fluido.']], 'El fluido no sale: hay que enfriarlo dentro del ciclo.', D('16', '6')),
  una('q19', 2, 'Se quiere un motor con helio como fluido de trabajo. ¿Qué ciclo conviene?', [['Abierto, porque el helio no arde.', 'Se tiraría un gas caro en cada ciclo.'], ['Cerrado, porque el helio tiene coste.', 0], ['Abierto, porque el helio es ligero.', 'La densidad no lo hace gratis.']], 'Un ciclo abierto solo tiene sentido con un fluido sin coste. Con helio hay que recuperarlo.', D('16', '6')),
  una('q20', 2, 'Una turbina de gas industrial que quema gas natural es…', [['cerrada, externa y de flujo continuo.', 'Quema dentro del aire de trabajo y lo expulsa.'], ['abierta, interna y de flujo continuo.', 0], ['abierta, interna y volumétrica.', 'Se basa en turbomáquinas.'], ['cerrada, interna y de flujo continuo.', 'Esa combinación no existe.']], 'Toma aire, quema en él el combustible y expulsa los gases. Usa turbomáquinas.', D('17 y 23', '7 y 15')),
  una('q21', 2, 'Un motor Stirling se calienta con sol concentrado. ¿Es de combustión externa?', [['No, porque no quema nada.', 'El nombre incluye cualquier aporte de calor externo.'], ['Sí, porque el calor entra desde fuera.', 0], ['No, porque es alternativo.', 'El tipo de máquina no decide este criterio.']], 'La clase se llama también «de aporte de calor externo». Lo que cuenta es que el calor cruza una pared.', D('17 y 37', '6 y 7')),
  una('q22', 3, 'De un motor solo sabes que es de ciclo abierto. ¿Qué puedes asegurar?', [['Que es de combustión interna.', 'Es lo habitual, no una obligación.'], ['Que su escape está a presión atmosférica.', 0], ['Que da potencia en un eje.', 'Podría ser de reacción.'], ['Que usa turbomáquinas.', 'Podría ser alternativo.']], 'El escape va al ambiente, así que la presión del ciclo en ese punto es la atmosférica. Lo demás no se deduce.', D('16', '6')),
  una('q23', 2, 'Un avión con turbohélice, ¿qué motor lleva según su forma de dar potencia?', [['De reacción, porque es un avión.', 'La reacción se define por el chorro, no por el vehículo.'], ['De eje, porque mueve una hélice.', 0], ['Un cohete, porque lleva combustible.', 'Un cohete lleva también el comburente.']], 'La turbina de gas entrega su potencia a un eje que mueve la hélice.', D('18 y 35')));

/* ---------- 5. Rendimiento, potencia y empuje ---------- */
L.push({ id: 'mt1-potencia', titulo: 'Rendimiento, potencia y empuje', minutos: 14, bloque: 'Potencia y rendimiento', fuente: D('17 y 18', '6 a 8'),
  objetivo: 'Calcular el rendimiento de un motor, la potencia de un eje y el empuje de un motor de reacción.',
  pasos: [
    { id: 'mt1-potencia-rendimiento', titulo: 'Rendimiento térmico', fuente: D('17', '6 y 7'), montar: MOT.etaInt, html: r`
      <p>El rendimiento térmico es la potencia mecánica obtenida entre la potencia que aportas. Lo que cambia es cómo se mide el aporte:</p>
      <table><thead><tr><th>Motor</th><th>Aporte</th><th>Rendimiento</th></tr></thead><tbody><tr><td><b>Externa</b></td><td>Calor que recibe</td><td>\( \eta_t = \dfrac{\dot W_e}{\dot Q_h} \)</td></tr><tr><td><b>Interna</b></td><td>Energía del combustible</td><td>\( \eta_t = \dfrac{\dot W_e}{\dot m_f H_c} \)</td></tr></tbody></table>
      <p>\(H_c\) es el poder calorífico. En motores se usa el <b>inferior</b>, que no cuenta la condensación del vapor de agua de los gases.</p>
      <h3>Adónde va el resto</h3>
      <p>En un motor de combustión interna, lo que no sale por el eje se va en tres partes: gases calientes, calor por las paredes y combustible sin quemar del todo.</p>`,
      comprueba: num('c18', 2, 'Un motor de gas gasta 0,02 kg/s de metano (Hc = 50.000 kJ/kg) y da 420 kW. ¿Cuál es su rendimiento, en %?', 42, '%', () => 100 * 420 / (.02 * 50000), 'El combustible aporta 0,02 · 50.000 = 1.000 kW. El rendimiento es 420 / 1.000 = 42 %.') },
    { id: 'mt1-potencia-eje', titulo: 'Potencia en un eje', fuente: D('18', '8'), montar: MOT.parmotor, html: r`
      <p>La potencia de un eje es el par por la velocidad angular:</p>
      <p class="formula">\[ \dot W_e = M_e\,\omega = M_e\,2\pi n \]</p>
      <p>Con el par en N·m y \( \omega \) en rad/s, sale en vatios. En la fórmula, \(n\) va en <b>vueltas por segundo</b>. Si te lo dan en rpm, divide entre 60.</p>
      <h3>Ejemplo</h3>
      <p>Un motor da 250 N·m a 3.000 rpm. Son 50 vueltas por segundo, es decir, 314,2 rad/s. La potencia es 250 · 314,2 = 78.540 W, unos <b>78,5 kW</b>.</p>`,
      confusion: 'Poner las rpm directamente en la fórmula da un resultado 60 veces mayor.',
      comprueba: num('c19', 1, 'Un motor da 400 N·m a 1.500 rpm. ¿Qué potencia tiene, en kW?', 62.83, 'kW', () => 400 * 2 * Math.PI * 1500 / 60 / 1000, 'ω = 2π · 1.500 / 60 = 157,1 rad/s. La potencia es 400 · 157,1 = 62.832 W, unos 62,8 kW.') },
    { id: 'mt1-potencia-empuje', titulo: 'Empuje de reacción', fuente: D('18', '8'), html: r`
      <p>Un motor de reacción acelera un caudal de fluido desde la velocidad de entrada \(V_e\) hasta la de salida \(V_s\). Hay tres magnitudes distintas:</p>
      <table><thead><tr><th>Magnitud</th><th>Fórmula</th></tr></thead><tbody><tr><td><b>Potencia que gana el fluido</b></td><td>\( \dot W_e = \tfrac12 \dot m\,(V_s^2 - V_e^2) \)</td></tr><tr><td><b>Empuje</b></td><td>\( F_p = \dot m\,(V_s - V_e) \)</td></tr><tr><td><b>Potencia propulsiva</b></td><td>\( \dot W_p = F_p\,V_0 \)</td></tr></tbody></table>
      <p>\(V_0\) es la velocidad del vehículo. La potencia propulsiva es la que de verdad lo mueve, y siempre es menor que \( \dot W_e \): el chorro que queda atrás conserva energía cinética.</p>
      <h3>Ejemplo: un avión a 250 m/s</h3>
      <p>El motor toma 60 kg/s de aire a 250 m/s y lo expulsa a 650 m/s. El empuje es 60 · 400 = 24.000 N. El fluido gana 10,8 MW y el avión aprovecha 24.000 · 250 = 6 MW.</p>
      ${GRAF.cascada('Los 10,8 MW del chorro', [['Gana el aire', 10.8], ['Queda atrás', -4.8], ['Mueve el avión', 0, 'total']], { u: 'MW', mas: 'g', menos: 'a', total: 'p' })}`,
      confusion: 'Con el avión parado puede haber mucho empuje y la potencia propulsiva es cero, porque V₀ = 0.',
      comprueba: num('c20', 2, 'Un motor toma 40 kg/s de aire a 200 m/s y lo expulsa a 700 m/s. El avión va a 200 m/s. ¿Qué potencia propulsiva da, en MW?', 4, 'MW', () => 40 * 500 * 200 / 1e6, 'El empuje es 40 · (700 − 200) = 20.000 N. Por 200 m/s son 4 MW.') },
    { id: 'mt1-potencia-aire', titulo: 'Más aire, menos chorro', fuente: 'Desarrollo propio a partir de ' + D('18 y 35', 8), montar: MOT.empuje, html: r`
      <p>El mismo empuje se consigue de dos maneras: acelerar mucho un caudal pequeño o acelerar poco uno grande.</p>
      <p>La segunda deja menos energía en el aire. Si el aire entra a la velocidad del avión, la parte aprovechada es:</p>
      <p class="formula">\[ \frac{\dot W_p}{\dot W_e} = \frac{2V_0}{V_s + V_0} \]</p>
      <p>Este cociente no está en los apuntes: sale de dividir las dos fórmulas del paso anterior con \(V_e = V_0\). Explica por qué el turbofán, que mueve mucho aire, gasta menos que el turborreactor a velocidades intermedias.</p>`,
      comprueba: una('c21', 3, 'Dos motores dan el mismo empuje a la misma velocidad. El A mueve el triple de aire que el B. ¿Cuál aprovecha mejor la energía?', [['El A, porque acelera menos el aire.', 0], ['El B, porque su chorro sale más deprisa.', 'Un chorro más rápido deja más energía atrás.'], ['Igual, porque el empuje es el mismo.', 'La energía gastada no es la misma.']], 'El empuje depende de ṁ·ΔV, pero la energía crece con el cuadrado de la velocidad. Sale mejor mover más aire y acelerarlo menos.') }],
  cierre: ['Rendimiento: trabajo entre calor recibido (externa) o entre ṁf·Hc (interna).', 'En motores se usa el poder calorífico inferior.', 'Eje: par por velocidad angular, con las rpm divididas entre 60.', 'Reacción: el empuje es ṁ·(Vs − Ve) y la potencia propulsiva, empuje por velocidad.', 'Mover más aire y acelerarlo menos aprovecha mejor la energía.'] });
test('mt1-potencia',
  num('q24', 2, 'Una planta de vapor recibe 500 MW de calor en la caldera y cede 300 MW en el condensador. Sin otras pérdidas, ¿qué rendimiento tiene, en %?', 40, '%', () => 100 * 200 / 500, 'El trabajo es 500 − 300 = 200 MW. El rendimiento, 200 / 500 = 40 %.', D('17', '6 y 7')),
  una('q25', 1, '¿Qué poder calorífico se usa en motores térmicos?', [['El superior, porque es el mayor.', 'Cuenta un calor de condensación que no se aprovecha.'], ['El inferior, sin condensar el agua.', 0], ['La media de los dos.', 'No es lo que se usa.']], 'El inferior no incluye el calor de condensación del vapor de agua de los gases.', X('7 y 22')),
  num('q26', 2, 'Un motor da 90 kW a 3.600 rpm. ¿Qué par tiene en el eje, en N·m?', 238.73, 'N·m', () => 90000 / (2 * Math.PI * 60), '3.600 rpm son 60 vueltas por segundo: 377 rad/s. El par es 90.000 / 377 = 238,7 N·m.', D('18', '8')),
  una('q27', 2, 'Un avión está frenado en la pista con los motores a tope. ¿Qué vale cero?', [['El empuje.', 'El motor acelera aire y empuja.'], ['La potencia propulsiva.', 0], ['El caudal de aire.', 'El compresor lo aspira.'], ['La potencia que gana el aire.', 'El aire sale más rápido de lo que entra.']], 'La potencia propulsiva es empuje por velocidad del avión. Con V₀ = 0 es nula.', D('18', '8')),
  num('q28', 3, 'Un motor de reacción da 30 kN acelerando el aire de 200 a 500 m/s. ¿Qué caudal de aire mueve, en kg/s?', 100, 'kg/s', () => 30000 / 300, 'El caudal es el empuje entre el aumento de velocidad: 30.000 / (500 − 200) = 100 kg/s.', D('18', '8')),
  una('q29', 3, 'Si se dobla el caudal de aire y se mantienen las velocidades de entrada y salida, ¿qué pasa?', [['Se doblan el empuje y la potencia.', 0], ['Se dobla el empuje y se cuadruplica la potencia.', 'La potencia es lineal con el caudal; el cuadrado va en las velocidades.'], ['No cambia el empuje.', 'El empuje es proporcional al caudal.']], 'Las dos fórmulas son proporcionales al caudal.', D('18', '8')));

/* ---------- 6. Los cuatro grandes ---------- */
L.push({ id: 'mt1-plantas', titulo: 'Turbinas, ciclo combinado y alternativos', minutos: 18, bloque: 'Campos de aplicación', fuente: D('21 a 31 y 40', '14 a 17'),
  objetivo: 'Conocer los cuatro motores más usados y saber cuál encaja en cada aplicación.',
  pasos: [
    { id: 'mt1-plantas-vapor', titulo: 'Turbina de vapor', fuente: D('21 y 40', '14 y 15'), html: r`
      <p>Es un motor de <b>combustión externa</b> basado en turbomáquinas. Sigue un ciclo de Rankine: el agua se evapora en la caldera, se expande en la turbina y se condensa.</p>
      <p>La caldera lo explica casi todo: admite <b>cualquier combustible</b>, pero ocupa mucho y tarda en calentarse.</p>
      ${MOT.planta}
      <h3>Su ficha</h3>
      <div class="esquema"><div class="tono-a"><b>Potencia</b><strong>1 a 1.600 MW</strong><p>Baja potencia específica.</p></div><div class="tono-a"><b>Rendimiento</b><strong>35 a 45 %</strong><p>Pérdidas moderadas a carga parcial.</p></div><div class="tono-a"><b>Arranque</b><strong>Lento</strong><p>Necesita mucho personal y mantenimiento.</p></div></div>
      <p>Se usa en centrales nucleares, de carbón, biomasa, solares y geotérmicas, en cogeneración y en grandes buques de propulsión nuclear. Es la que se usa siempre con combustible nuclear.</p>`,
      comprueba: una('c22', 2, '¿Por qué una central nuclear usa turbina de vapor?', [['Porque arranca más rápido.', 'Es la de arranque lento.'], ['Porque el calor tiene que llegar desde fuera.', 0], ['Porque tiene la mayor potencia específica.', 'La tiene baja.']], 'Los residuos de la reacción no se pueden retirar sobre la marcha, así que el combustible nuclear no puede mezclarse con el fluido de trabajo.', D('21', '15 y 22')) },
    { id: 'mt1-plantas-gas', titulo: 'Turbina de gas', fuente: D('23 y 40', '15 y 16'), html: r`
      <p>Es un motor de <b>combustión interna</b> basado en turbomáquinas. Sigue un ciclo de Brayton: comprime aire, quema el combustible dentro de él y expande los gases.</p>
      <p>No lleva caldera ni condensador. Por eso da mucha potencia en poco tamaño, arranca muy rápido y no necesita agua.</p>
      ${MOT.tgas}
      <h3>Su ficha</h3>
      <div class="esquema"><div class="tono-g"><b>Potencia</b><strong>100 kW a 600 MW</strong><p>Potencia específica muy alta.</p></div><div class="tono-g"><b>Rendimiento</b><strong>25 a 40 %</strong><p>Pérdidas altas a carga parcial.</p></div><div class="tono-g"><b>Combustible</b><strong>De alta calidad</strong><p>Líquido o gas. Poco personal.</p></div></div>
      <p>Sirve para puntas de demanda, base en zonas desérticas, plataformas marinas, barcos rápidos, aviones, bombeo en gasoductos y emergencias. El texto de apoyo baja el mínimo a 75 kW.</p>`,
      comprueba: una('c23', 2, '¿Por qué se usa la turbina de gas para generación de base en el desierto?', [['Porque su rendimiento es el mayor.', 'La superan el ciclo combinado y el alternativo.'], ['Porque no necesita agua.', 0], ['Porque quema cualquier combustible.', 'Pide combustible de alta calidad.']], 'No tiene condensador que refrigerar. En una región sin acceso al agua, eso pesa más que el rendimiento.') },
    { id: 'mt1-plantas-combinado', titulo: 'Combinado', fuente: D('25, 40 y 42', '16'), html: r`
      <p>Une una turbina de gas y una de vapor. El escape caliente de la primera produce el vapor de la segunda en una caldera de recuperación.</p>
      <p>A veces lo verás clasificado como motor de combustión interna. En rigor junta los dos tipos: la turbina de gas es interna y la de vapor, externa.</p>
      ${GRAF.barras('Un combustible, dos turbinas: rendimiento máximo', [['Vapor sola', 45, 'a', '45 %'], ['Gas sola', 40, 'g', '40 %'], ['Combinado', 63, 'n', '63 %']])}
      <h3>Su ficha</h3>
      <div class="esquema"><div class="tono-n"><b>Potencia</b><strong>40 a 1.200 MW</strong><p>El máximo, con tres turbinas de gas y una de vapor (3x1).</p></div><div class="tono-n"><b>Rendimiento</b><strong>48 a 63 %</strong><p>El mayor de todos. Pérdidas moderadas a carga parcial.</p></div><div class="tono-n"><b>Arranque</b><strong>Relativamente lento</strong><p>Baja potencia específica, por la parte de vapor.</p></div></div>
      <p>Se usa en generación de base y en cogeneración de la industria química. Necesita combustible de alta calidad, porque la turbina de gas manda.</p>`,
      confusion: 'Los rendimientos no se suman: 40 + 45 no da 63. La turbina de vapor solo trabaja con el calor que deja la de gas.',
      comprueba: una('c24', 1, '¿Qué significa una configuración 3x1?', [['Tres turbinas de vapor y una de gas.', 'Es al revés.'], ['Tres turbinas de gas y una de vapor.', 0], ['Tres calderas por turbina.', 'La cifra cuenta turbinas.']], 'Los escapes de tres turbinas de gas alimentan una sola turbina de vapor.') },
    { id: 'mt1-plantas-alternativo', titulo: 'Alternativos', fuente: D('26 a 31 y 40', '16 y 17'), html: r`
      <p>Son los motores de combustión interna de pistón: gasolina, diésel y gas. Es el tipo con más unidades en el mundo, de motosierras a buques.</p>
      <p>Su punto fuerte es la <b>carga parcial</b>: a media carga casi no pierden rendimiento.</p>
      ${GRAF.barras('Rendimiento máximo a plena carga y a media carga', [['Alternativo, plena', 52, 'c', '52 %'], ['Alternativo, media', 52, 'c', '52 %'], ['Turbina de gas, plena', 40, 'g', '40 %'], ['Turbina de gas, media', 33, 'g', '33 %']])}
      <p>Las barras de media carga salen de multiplicar el máximo por el factor de la diapositiva 40: 1,0 y, para la turbina de gas, 0,825 de media.</p>
      <h3>Su ficha</h3>
      <div class="esquema"><div class="tono-c"><b>Potencia</b><strong>1 kW a 80 MW</strong><p>Potencia específica muy alta, aunque menor que la de una turbina de gas.</p></div><div class="tono-c"><b>Rendimiento</b><strong>20 a 52 %</strong><p>Factor 1,0 a media carga.</p></div><div class="tono-c"><b>Coste</b><strong>Barato de comprar</strong><p>Caro de mantener. Arranque muy rápido.</p></div></div>
      <p>La tabla de la diapositiva 40 da como potencia usual menos de 10 MW en cogeneración y menos de 40 MW en «g.e.»; los 80 MW son el máximo. En cogeneración, el texto llega a 20 MW.</p>`,
      comprueba: una('c25', 2, 'Un generador trabaja casi siempre a media carga. ¿Qué motor pierde menos rendimiento?', [['La turbina de gas.', 'Es la que más pierde.'], ['El alternativo.', 0], ['La turbina de vapor.', 'Pierde algo: factor entre 0,91 y 0,96.'], ['El ciclo combinado.', 'Factor entre 0,84 y 0,88.']], 'El alternativo tiene factor 1,0 a media carga, el mayor de la tabla.') },
    { id: 'mt1-plantas-comparar', titulo: 'Comparar', fuente: D(40), montar: MOT.compara, html: r`
      <p>Estas dos tablas resumen lo que más cambia de un motor a otro:</p>
      <table><thead><tr><th>Motor</th><th>Tamaño por kW</th><th>Media carga</th><th>Mantenimiento</th></tr></thead><tbody><tr><td><b>Vapor</b></td><td>Muy alto</td><td>0,91 a 0,96</td><td>Diario</td></tr><tr><td><b>Gas</b></td><td>Bajo</td><td>0,8 a 0,85</td><td>Mensual y anual</td></tr><tr><td><b>Combinado</b></td><td>Alto</td><td>0,84 a 0,88</td><td>Diario</td></tr><tr><td><b>Alternativo</b></td><td>Medio</td><td>1,0</td><td>Semanal y mensual</td></tr></tbody></table>
      <h3>Lo que pide cada instalación</h3>
      <table><thead><tr><th>Motor</th><th>Requisitos</th><th>Combustible</th></tr></thead><tbody><tr><td><b>Vapor</b></td><td>Cenizas, agua y limpieza de gases</td><td>Calidad media a baja; sólido también</td></tr><tr><td><b>Gas</b></td><td>Filtros de aire y silenciadores</td><td>Alta a media</td></tr><tr><td><b>Combinado</b></td><td>Filtros de aire y agua</td><td>Alta a media</td></tr><tr><td><b>Alternativo</b></td><td>Cimentación, vibraciones y ruido</td><td>Alta a media; líquido o gas</td></tr></tbody></table>`,
      confusion: 'Rendimiento máximo y factor a media carga son cosas distintas. El ciclo combinado gana en el primero y el alternativo en el segundo.',
      comprueba: una('c26', 2, '¿Qué motor necesita manejar cenizas?', [['La turbina de gas.', 'No quema sólidos.'], ['La turbina de vapor.', 0], ['El alternativo.', 'Usa combustible líquido o gas.']], 'Puede quemar sólidos en la caldera, y los sólidos dejan ceniza.') },
    { id: 'mt1-plantas-elegir', titulo: 'Cuál elegir', fuente: D('21 a 27 y 40', '14 a 17'), montar: MOT.elige, html: r`
      <p>En una pregunta de elegir motor, busca primero el dato que descarta. Este orden funciona bien:</p>
      <ol><li><b>Fuente de energía.</b> Nuclear, sólido o sol: hace falta combustión externa.</li><li><b>Tamaño y peso.</b> Si manda la potencia específica, turbina de gas.</li><li><b>Horas de uso.</b> Base con gas: ciclo combinado. Puntas: turbina de gas.</li><li><b>Carga variable y potencia media.</b> Motor alternativo.</li></ol>
      <p>Este orden es una ayuda propia; los datos sí son de los apuntes.</p>`,
      comprueba: una('c27', 3, 'Una fragata necesita mucha potencia en muy poco espacio. ¿Qué motor encaja?', [['Turbina de vapor.', 'Ocupa mucho por la caldera.'], ['Ciclo combinado.', 'Tiene baja potencia específica.'], ['Turbina de gas.', 0]], 'Los barcos rápidos son un uso típico de la turbina de gas, por su potencia específica.') }],
  cierre: ['Vapor: externa, cualquier combustible, hasta 1.600 MW, lenta y voluminosa.', 'Gas: interna, muy compacta y rápida, sin agua, pero pierde mucho a media carga.', 'Combinado: el mayor rendimiento, hasta el 63 %.', 'Alternativo: hasta 80 MW, el mejor a media carga, barato de comprar y caro de mantener.', 'Para elegir, mira primero la fuente de energía y después el tamaño y las horas de uso.'] });
test('mt1-plantas',
  una('q30', 1, '¿Qué planta alcanza el mayor rendimiento?', [['Turbina de vapor.', 'Hasta el 45 %.'], ['Ciclo combinado.', 0], ['Motor alternativo.', 'Hasta el 52 %.'], ['Turbina de gas.', 'Hasta el 40 %.']], 'Llega al 63 % porque aprovecha el escape de la turbina de gas.', D(40)),
  una('q31', 2, 'Una red eléctrica necesita cubrir picos de una hora. ¿Qué motor conviene?', [['Turbina de vapor.', 'Arranca despacio.'], ['Turbina de gas.', 0], ['Central nuclear.', 'Es de base.'], ['Ciclo combinado 3x1.', 'Su arranque es relativamente lento.']], 'Arranca y para muy rápido y necesita poco personal.', D(23)),
  una('q32', 2, '¿Qué afirmación sobre los motores alternativos es falsa?', [['Arrancan muy rápido.', 'Es verdadera.'], ['Su mantenimiento es el más barato.', 0], ['Son modulares.', 'Es verdadera.'], ['Llegan a 80 MW.', 'Es verdadera.']], 'Son baratos de fabricar e instalar, pero su mantenimiento es caro.', D('26', '17')),
  una('q33', 2, '¿Qué planta única puede superar los 1.200 MW?', [['Una turbina de vapor.', 0], ['Una turbina de gas.', 'Llega a 600 MW.'], ['Un ciclo combinado.', 'Su máximo es 1.200 MW.'], ['Un motor alternativo.', 'Llega a 80 MW.']], 'La turbina de vapor llega a 1.600 MW por unidad.', D(40)),
  num('q34', 2, 'Una turbina de gas tiene un 38 % a plena carga y un factor de 0,82 a media carga. ¿Qué rendimiento tiene a media carga, en %?', 31.16, '%', () => 38 * .82, 'El factor multiplica al rendimiento a plena carga: 38 · 0,82 = 31,2 %.', D(40)),
  una('q35', 2, '¿Qué requisito es propio de un motor alternativo estacionario?', [['Limpieza de cenizas.', 'Es de la turbina de vapor.'], ['Cimentación contra vibraciones.', 0], ['Gran suministro de agua.', 'Es del vapor y del combinado.']], 'Las masas que van y vienen producen vibraciones y ruido.', D('40', '17')),
  una('q36', 3, 'Una planta de biomasa sólida quiere usar una turbina de gas normal. ¿Cuál es el problema?', [['El sólido no puede arder dentro del aire de trabajo.', 0], ['La potencia sería demasiado baja.', 'No es lo que lo impide.'], ['La turbina de gas no puede generar electricidad.', 'Sí puede.']], 'La turbina de gas pide combustible líquido o gaseoso de calidad. El sólido arde despacio y deja ceniza: necesita combustión externa.', D('23', '22')));

/* ---------- 7. Motores de reacción ---------- */
L.push({ id: 'mt1-reaccion', titulo: 'Motores de reacción', minutos: 14, bloque: 'Reacción', fuente: D('19 y 32 a 35', '8 y 17'),
  objetivo: 'Reconocer cohetes y aerorreactores, y saber qué aplicación corresponde a cada uno.',
  pasos: [
    { id: 'mt1-reaccion-tipos', titulo: 'Cohete o aerorreactor', fuente: D('19 y 32', '8 y 17'), montar: MOT.arranque, html: r`
      <p>Todos los motores de reacción expulsan un chorro rápido y solo sirven para propulsar. La primera pregunta es de dónde sale el <b>comburente</b>.</p>
      <div class="esquema"><div class="tono-c"><b>Cohete</b><strong>Lo lleva consigo</strong><p>Funciona en el vacío. Propulsante sólido o líquido.</p></div><div class="tono-a"><b>Aerorreactor sin compresor</b><strong>Aire, a gran velocidad</strong><p>Estatorreactor y pulsorreactor. No arrancan parados.</p></div><div class="tono-p"><b>Aerorreactor con compresor</b><strong>Aire, también parado</strong><p>Turborreactor y turbofán.</p></div></div>
      <p>Tienen una potencia específica altísima. Su rendimiento solo es bueno a gran velocidad y su mantenimiento es caro, porque necesitan mucha fiabilidad.</p>`,
      comprueba: una('c28', 1, '¿Qué necesita un estatorreactor para empezar a funcionar?', [['Un depósito de oxígeno.', 'Usa el aire de fuera.'], ['Que otro motor lo acelere antes.', 0], ['Un motor eléctrico que gire su compresor.', 'No tiene compresor.']], 'Comprime el aire gracias a su velocidad. Parado no hay compresión.') },
    { id: 'mt1-reaccion-cohetes', titulo: 'Cohetes químicos', fuente: D('32 y 33', '8 y 17'), html: r`
      <p>La diferencia práctica es el <b>control</b>. El propulsante sólido, una vez encendido, arde hasta el final. El líquido se puede regular.</p>
      <table><thead><tr><th></th><th>Sólido</th><th>Líquido</th></tr></thead><tbody><tr><td><b>Combustible</b></td><td>Polvo de aluminio</td><td>Queroseno, H₂ o CH₄</td></tr><tr><td><b>Comburente</b></td><td>Perclorato de amonio</td><td>Oxígeno líquido</td></tr><tr><td><b>Control</b></td><td>Un arranque, sin regular</td><td>Empuje regulable</td></tr><tr><td><b>Empuje</b></td><td>1 kN a 2 MN en misiles; 5 a 15 MN en boosters</td><td>mN a 100 N en satélites; 1 kN a 10 MN en lanzadores</td></tr></tbody></table>
      <p>El sólido es más sencillo. Se usa en misiles y como <b>booster</b>, el cohete auxiliar que ayuda al despegue. El líquido mueve lanzadores y naves, y corrige la posición de satélites.</p>
      <h3>¿El sólido es solo militar?</h3>
      <p>No. Los misiles son su uso militar, pero también van en lanzadores espaciales, como boosters.</p>`,
      comprueba: una('c29', 2, 'Un lanzador tiene que reducir el empuje para aterrizar. ¿Qué propulsante usa?', [['Sólido, porque es más sencillo.', 'No permite regular la combustión.'], ['Líquido, porque regula el empuje.', 0], ['Cualquiera de los dos.', 'El sólido arde sin regulación.']], 'Los propulsantes líquidos permiten variar el caudal y, con él, el empuje.') },
    { id: 'mt1-reaccion-sincompresor', titulo: 'Sin compresor', fuente: D(34), html: r`
      <p>El <b>estatorreactor</b> comprime el aire frenándolo: ondas de choque oblicuas en la entrada y un difusor detrás. No tiene piezas giratorias.</p>
      <p>Se usa en misiles (2 a 50 kN) y en el SR-71 (más de 100 kN). Para arrancar necesita que algo lo acelere antes.</p>
      ${MOT.rampa}
      <h3>Pulsorreactor</h3>
      <p>Quema a pulsos. Unos modelos llevan válvulas de láminas para que los gases no vuelvan hacia la entrada; otros lo consiguen con la forma del escape.</p>
      <p>Fue el motor de la bomba V1, con 2,7 kN. Es ruidoso y muy poco eficiente, y hoy no tiene aplicación.</p>`,
      comprueba: una('c30', 2, '¿Cómo comprime el aire un estatorreactor?', [['Con un compresor axial.', 'No tiene piezas giratorias.'], ['Con válvulas de láminas.', 'Son del pulsorreactor, y no comprimen.'], ['Frenando el aire que entra a gran velocidad.', 0]], 'Es compresión dinámica: la velocidad del aire se convierte en presión.') },
    { id: 'mt1-reaccion-concompresor', titulo: 'Con compresor', fuente: D(35), montar: MOT.derivacion, html: r`
      <p>Los dos llevan dentro una turbina de gas. En el <b>turborreactor</b>, todo el aire pasa por la cámara de combustión. Es más barato, tiene más potencia específica y rinde bien a velocidades muy altas.</p>
      ${MOT.turborreactor}
      <h3>Turbofán</h3>
      <p>Una parte del aire rodea la cámara: es el caudal <b>derivado</b>. El grado de derivación es el caudal derivado entre el que pasa por la cámara. Va de 0,3 a 2 en cazas y de 5 a 12 en aviones comerciales.</p>
      ${MOT.turbofan}
      <h3>Tamaños</h3>
      <p>Turborreactor: 9 a 95 kN en cazas antiguos y menos de 7 kN en misiles. Turbofán: de 10 a más de 500 kN en comerciales y de 80 a 180 kN en cazas modernos.</p>`,
      confusion: 'El aire derivado del turbofán no se quema, pero también empuja: el ventilador lo acelera.',
      comprueba: num('c31', 2, 'Un turbofán mueve 600 kg/s de aire y su grado de derivación es 5. ¿Cuánto aire pasa por la cámara, en kg/s?', 100, 'kg/s', () => 600 / 6, 'Por cada kilo de la cámara, 5 la rodean: son 6 partes. 600 / 6 = 100 kg/s.') },
    { id: 'mt1-reaccion-turbohelice', titulo: 'El turbohélice', fuente: D('32 y 35', '8 y 17'), html: r`
      <p>El turbohélice <b>no es un aerorreactor</b>. Una turbina de gas mueve una hélice a través de una transmisión: es un motor de potencia en eje.</p>
      <p>La hélice es de geometría variable, lo que da un gran empuje en el arranque.</p>
      ${MOT.helice}
      <h3>Dónde se usa</h3>
      ${GRAF.barras('Potencia máxima por uso', [['Avionetas', 2, 'p', '0,5 a 2 MW'], ['Regionales', 4, 'p', '2 a 4 MW'], ['Militar', 8, 'p', '3 a 8 MW']])}`,
      confusion: 'Su potencia se da en MW y no en kN, porque lo que entrega el motor es potencia en un eje.',
      comprueba: una('c32', 2, '¿Por qué el turbohélice no se considera motor de reacción?', [['Porque no usa aire.', 'La turbina de gas toma aire.'], ['Porque su potencia sale por un eje.', 0], ['Porque no tiene compresor.', 'Su turbina de gas sí lo tiene.']], 'El empuje lo da la hélice, movida por el eje. El chorro de gases no es su forma principal de propulsar.') }],
  cierre: ['Cohete: lleva el comburente y funciona en el vacío. Aerorreactor: usa aire.', 'Sólido: sencillo, un arranque y sin regular. Líquido: regulable.', 'Estatorreactor y pulsorreactor no llevan compresor; el primero no arranca parado.', 'Turborreactor: todo el aire pasa por la cámara. Turbofán: una parte se deriva.', 'Turbohélice: motor de eje, no aerorreactor.'] });
test('mt1-reaccion',
  una('q37', 1, '¿Qué motor lleva un avión comercial grande actual?', [['Turborreactor.', 'Todo su aire pasa por la cámara y gasta más.'], ['Turbofán.', 0], ['Estatorreactor.', 'No puede despegar solo.'], ['Pulsorreactor.', 'Sin aplicación actual.']], 'El turbofán de alta derivación es el de los aviones comerciales.', D('32 y 35')),
  una('q38', 2, '¿Qué afirmación sobre los cohetes de propulsante sólido es correcta?', [['Se apagan y encienden varias veces.', 'Tienen un solo arranque.'], ['Regulan el empuje con una válvula.', 'No permiten regulación.'], ['Llevan el comburente en la mezcla.', 0], ['Toman oxígeno de la atmósfera.', 'Eso es un aerorreactor.']], 'La mezcla lleva aluminio como combustible y perclorato de amonio como comburente.', D(33)),
  una('q39', 2, 'Dos motores tienen grados de derivación de 0,5 y 10. ¿Cuál es de un caza?', [['El de 0,5.', 0], ['El de 10.', 'Es propio de aviones comerciales.'], ['Los dos podrían serlo.', 'Los cazas están entre 0,3 y 2.']], 'Los cazas usan derivaciones de 0,3 a 2; los comerciales, de 5 a 12.', D(35)),
  num('q40', 2, 'Por la cámara de un turbofán pasan 80 kg/s y lo rodean 640 kg/s. ¿Cuál es su grado de derivación?', 8, '', () => 640 / 80, 'Es el caudal derivado entre el que pasa por la cámara: 640 / 80 = 8.', D(35)),
  una('q41', 2, '¿Qué tienen en común el estatorreactor y el cohete?', [['Los dos funcionan en el vacío.', 'El estatorreactor necesita aire.'], ['Los dos arrancan parados.', 'El estatorreactor no puede.'], ['Ninguno necesita un compresor de aire.', 0]], 'Al estatorreactor le basta con su velocidad y el cohete no usa aire.', D('19 y 34')),
  una('q42', 3, '¿Por qué un turbofán gasta menos que un turborreactor con el mismo empuje a velocidad de crucero?', [['Porque acelera más aire, pero menos.', 0], ['Porque quema todo el aire que mueve.', 'Justo una parte no pasa por la cámara.'], ['Porque su chorro es más rápido.', 'Es más lento, y por eso deja menos energía atrás.']], 'A igual empuje, mover más aire y acelerarlo menos deja menos energía cinética en la estela.', D('18 y 35')));

/* ---------- 8. Otros motores ---------- */
L.push({ id: 'mt1-otros', titulo: 'Otros motores', minutos: 9, bloque: 'Otros motores', fuente: D('36 a 39', '14 y 15'),
  objetivo: 'Situar cinco motores menos comunes por su clase, su uso y su rendimiento.',
  pasos: [
    { id: 'mt1-otros-vapor', titulo: 'La máquina de vapor', fuente: D('36', '4 y 14'), html: r`
      <p>Fue el <b>primer motor térmico</b> y el único durante 150 años. Es de combustión externa, así que admite cualquier combustible, y mueve un pistón con vapor.</p>
      <p>Su rendimiento llega solo al <b>5 %</b>. Hoy se usa en casos muy puntuales, como vapores residuales o energía solar de baja potencia.</p>
      ${GRAF.barras('Rendimiento máximo', [['Máquina de vapor', 5, 'x', '5 %'], ['Turbina de vapor', 45, 'a', '45 %'], ['Alternativo', 52, 'c', '52 %'], ['Ciclo combinado', 63, 'n', '63 %']])}`,
      confusion: 'Máquina de vapor y turbina de vapor no son lo mismo. La primera es volumétrica, de pistón; la segunda, una turbomáquina.',
      comprueba: una('c33', 1, '¿Qué tienen en común la máquina de vapor y la turbina de vapor?', [['Las dos son turbomáquinas.', 'La máquina de vapor es de pistón.'], ['Las dos son de combustión externa.', 0], ['Las dos rinden cerca del 45 %.', 'La máquina de vapor no pasa del 5 %.']], 'En las dos, el calor llega al agua a través de una pared.') },
    { id: 'mt1-otros-stirling', titulo: 'Stirling y Wankel', fuente: D('37 y 38', '14'), html: r`
      <p>Se confunden porque son motores raros con apellido, pero no se parecen en casi nada:</p>
      <table><thead><tr><th></th><th>Stirling</th><th>Wankel</th></tr></thead><tbody><tr><td><b>Combustión</b></td><td>Externa</td><td>Interna</td></tr><tr><td><b>Máquina</b></td><td>Alternativa</td><td>Volumétrica rotativa</td></tr><tr><td><b>A favor</b></td><td>Rendimiento que podría ser muy alto</td><td>Alta potencia específica</td></tr><tr><td><b>Uso</b></td><td>Micro-CHP, disco solar, submarinos</td><td>Automoción puntual, extensores de autonomía</td></tr></tbody></table>
      <p>El freno del Stirling es el coste. <b>Micro-CHP</b> es cogeneración muy pequeña. Un <b>extensor de autonomía</b> (<i>range extender</i>) es un motor pequeño que recarga la batería de un híbrido.</p>`,
      comprueba: una('c34', 2, 'Quieres aprovechar el calor de un disco solar pequeño. ¿Cuál sirve?', [['Wankel.', 'Es de combustión interna: necesita quemar dentro.'], ['Stirling.', 0], ['Los dos.', 'Solo el de aporte externo admite calor solar.']], 'El Stirling recibe el calor desde fuera, venga de donde venga.') },
    { id: 'mt1-otros-orc', titulo: 'Ciclos ORC y sCO₂', fuente: D('39', '14 y 15'), montar: MOT.temperatura, html: r`
      <div class="esquema"><div class="tono-a"><b>ORC: Rankine orgánico</b><strong>Menos de 300 ºC</strong><p>Como una turbina de vapor con un fluido orgánico. Geotermia y calor recuperado. Hasta el 25 %.</p></div><div class="tono-g"><b>sCO₂: CO₂ supercrítico</b><strong>Más de 550 ºC</strong><p>Como una turbina de gas de ciclo cerrado. Nuclear avanzada y solar. Hasta el 50 % previsto.</p></div></div>
      <p>Los ORC pequeños pueden cambiar la turbina por un expansor volumétrico. El CO₂ supercrítico está en desarrollo.</p>
      <p>La turbina de gas normal es abierta e interna. La de CO₂ es <b>cerrada y externa</b>: el CO₂ da vueltas y recibe el calor en un intercambiador.</p>`,
      comprueba: una('c35', 2, 'Una industria tiene gases residuales a 180 ºC. ¿Qué ciclo encaja?', [['sCO₂, por su mayor rendimiento.', 'Está pensado para más de 550 ºC.'], ['ORC, pensado para baja temperatura.', 0], ['Turbina de gas de ciclo abierto.', 'Necesita quemar combustible.']], 'El ORC está ideado para fuentes por debajo de 300 ºC, como el calor recuperado.') }],
  cierre: ['Máquina de vapor: el primer motor, de pistón y con un 5 % como mucho.', 'Stirling: externa, para micro-CHP y disco solar; el freno es el coste.', 'Wankel: interna, volumétrico y rotativo.', 'ORC: fluido orgánico, menos de 300 ºC, hasta el 25 %.', 'sCO₂: ciclo cerrado, más de 550 ºC, hasta el 50 % previsto.'] });
test('mt1-otros',
  una('q43', 1, '¿Qué motor es de combustión interna, volumétrico y rotativo?', [['Stirling.', 'Es de combustión externa.'], ['Wankel.', 0], ['Turbina de gas.', 'No es volumétrica.'], ['Diésel de camión.', 'Es alternativo.']], 'En el Wankel, el volumen encerrado cambia al girar el rotor.', D(38)),
  una('q44', 2, '¿Qué ciclo se parece a una turbina de gas, pero cerrada?', [['ORC.', 'Se parece a una turbina de vapor.'], ['CO₂ supercrítico.', 0], ['Rankine con agua.', 'Es el de la turbina de vapor.']], 'El fluido es CO₂ supercrítico y no se renueva.', D(39)),
  una('q45', 2, '¿Qué frena el uso del motor Stirling?', [['Su coste, muy alto.', 0], ['Que no puede usar calor solar.', 'El disco Stirling es uno de sus usos.'], ['Que solo quema gasolina.', 'Admite calor de cualquier origen.']], 'Podría rendir mucho, pero a un coste muy alto.', D(37)),
  una('q46', 2, '¿Cuál de estos rendimientos es una previsión y no un dato actual?', [['5 % de la máquina de vapor.', 'Es un dato histórico.'], ['25 % de los ORC.', 'Es un valor de equipos existentes.'], ['50 % del CO₂ supercrítico.', 0]], 'El ciclo de CO₂ supercrítico está en desarrollo.', D('36 y 39')));

/* ---------- 9. Ciclo combinado y cogeneración ---------- */
L.push({ id: 'mt1-calor', titulo: 'Ciclo combinado y cogeneración', minutos: 16, bloque: 'Ciclo combinado y cogeneración', fuente: D('42 y 43', '17 a 19'),
  objetivo: 'Calcular qué se gana al aprovechar el calor de un motor, para dar más trabajo o para dar calor útil.',
  pasos: [
    { id: 'mt1-calor-combinado', titulo: 'Ciclo combinado', fuente: D('42', '18'), html: r`
      <p>Los gases que salen de un motor de combustión interna aún están muy calientes. En un <b>ciclo combinado</b>, ese calor alimenta un motor de combustión externa. Los dos dan trabajo.</p>
      <p>Lo normal es unir una turbina de gas y una de vapor mediante una <b>caldera de recuperación</b> (CRC). No quema nada: pasa el calor de los gases al agua.</p>
      ${MOT.combinado}
      <h3>Rendimiento</h3>
      <p>Se suman los dos trabajos y se divide entre el único combustible que entra:</p>
      <p class="formula">\[ \eta_t = \frac{\dot W_{MCI} + \dot W_{MCE}}{\dot m_f H_c} \]</p>
      <p>Es alto porque junta un foco caliente a mucha temperatura, la combustión de la turbina de gas, con un foco frío a poca, el condensador de la de vapor.</p>`,
      comprueba: una('c36', 1, '¿Qué combustible quema la caldera de recuperación de un ciclo combinado?', [['Gas natural.', 'Lo quema la turbina de gas.'], ['Ninguno: usa los gases de escape.', 0], ['Carbón.', 'No hay hogar en esa caldera.']], 'Es un intercambiador: enfría los gases de la turbina de gas y evapora agua.', undefined, { matiz: 'Hay plantas reales con quemadores de apoyo en la caldera, pero no salen en los apuntes.' }) },
    { id: 'mt1-calor-cuentas', titulo: 'Las cuentas', fuente: 'Desarrollo propio a partir de ' + D('42 y 43', '18 y 19'), montar: MOT.recupera, html: r`
      <p>Todos los problemas siguen la misma cadena. Supón que entran 200 MW de combustible en una turbina de gas del 38 %:</p>
      <ol><li><b>Trabajo de la TG:</b> 0,38 · 200 = 76 MW.</li><li><b>Escape</b>, si es adiabática: 200 − 76 = 124 MW.</li><li><b>Vapor</b>, si la caldera recupera el 85 %: 105,4 MW.</li><li><b>Trabajo de la TV</b>, con un 33 %: 34,8 MW.</li><li><b>Total:</b> 110,8 / 200 = 55,4 %.</li></ol>
      ${MOT.bandas('Los 200 MW de combustible', ['Combustible', 200, 'c'], [['Trabajo TG', 76, 'p'], ['Trabajo TV', 34.782, 'p'], ['Condensador', 70.618, 'a'], ['Chimenea', 18.6, 'a']], { u: 'MW', alt: 130 })}
      <p>El simulador usa la misma cadena con el escape a 560 ºC, el ambiente a 20 ºC, una turbina de vapor del 32 % y una caldera de referencia del 90 %.</p>
      <h3>La temperatura de los gases</h3>
      <p>Con el caudal y el calor específico, la energía del escape da su temperatura. Se mide desde la del ambiente:</p>
      <p class="formula">\[ \dot Q_{esc} = \dot m\,c_p\,(T_{esc} - T_{amb}) \]</p>
      <h3>Rendimiento de la caldera</h3>
      <p>La caldera enfría los gases hasta la temperatura de chimenea. Recupera esta parte de lo que se podría aprovechar:</p>
      <p class="formula">\[ \eta_{CRC} = \frac{T_{esc} - T_{chim}}{T_{esc} - T_{amb}} \]</p>`,
      confusion: 'La turbina de vapor no recibe todo el escape: primero pasa por la caldera, que tiene su rendimiento.',
      comprueba: num('c37', 2, 'Los gases salen de la turbina a 520 ºC y de la caldera a 120 ºC. El ambiente está a 20 ºC. ¿Qué rendimiento tiene la caldera, en %?', 80, '%', () => 100 * 400 / 500, 'Se enfrían 400 grados de los 500 posibles: 400 / 500 = 80 %.') },
    { id: 'mt1-calor-cogeneracion', titulo: 'Cogeneración', fuente: D('43', '18 y 19'), html: r`
      <p><b>Cogenerar</b> es producir a la vez energía mecánica y calor útil, para una industria, calefacción o sistemas de frío. De dónde sale el calor depende del motor:</p>
      <table><thead><tr><th>Motor</th><th>Calor que se aprovecha</th></tr></thead><tbody><tr><td><b>Alternativo</b></td><td>\( \dot m_{a+f}(h_{esc} - h_{amb}) + \dot Q_{ref} \)</td></tr><tr><td><b>Turbina de gas</b></td><td>\( \dot m_{a+f}(h_4 - h_1) \)</td></tr><tr><td><b>Turbina de vapor</b></td><td>\( \dot m_v(h_6 - h_1) \), en el condensador</td></tr></tbody></table>
      <p>En los de <b>combustión interna</b> el calor es residual: ya se iba por el escape o la refrigeración. Aprovecharlo no quita trabajo.</p>
      <h3>En la turbina de vapor sí cuesta</h3>
      <p>Para dar calor útil hay que condensar a más presión y temperatura. La expansión se queda corta y la turbina da <b>menos trabajo</b>.</p>
      ${GRAF.columnas('100 de calor en una planta de vapor inventada', [['Solo electricidad', [['Trabajo', 40, 'p'], ['Al ambiente', 60, 'a']]], ['Cogeneración', [['Trabajo', 25, 'p'], ['Calor útil', 65, 'n'], ['Pérdidas', 10, 'a']]]], { alto: 170 })}`,
      confusion: 'En un ciclo combinado, el calor recuperado se convierte en más trabajo. En cogeneración, se entrega como calor.',
      comprueba: una('c38', 2, '¿En qué planta baja el trabajo al empezar a cogenerar?', [['En una turbina de gas.', 'El calor sale del escape, que ya se perdía.'], ['En un motor diésel.', 'Usa el calor del escape y de la refrigeración.'], ['En una turbina de vapor.', 0]], 'Hay que condensar a mayor presión y temperatura, y la expansión se acorta.') },
    { id: 'mt1-calor-rendimientos', titulo: 'Dos rendimientos', fuente: D('43', '19'), montar: MOT.equivalente, html: r`
      <p>El <b>rendimiento global</b> suma trabajo y calor. Sale muy alto porque trata igual dos energías de distinto valor: con trabajo se puede hacer casi todo; con calor, no.</p>
      <p class="formula">\[ \eta_t = \frac{\dot W_t + \dot Q_{pi}}{\dot m_f H_c} \]</p>
      <p>El <b>rendimiento eléctrico equivalente</b> descuenta el combustible que habría gastado una caldera para dar ese mismo calor. Así se compara con una central normal:</p>
      <p class="formula">\[ \eta_{tee} = \frac{\dot W_t}{\dot m_f H_c - \dfrac{\dot Q_{pi}}{\eta_c}} \]</p>
      <h3>Ejemplo</h3>
      <p>Un motor recibe 5.000 kW de combustible, da 2.100 kW de electricidad y 2.000 kW de calor útil. El global es 4.100 / 5.000 = 82 %.</p>
      <p>Con una caldera de referencia del 90 %, ese calor habría costado 2.222 kW. El equivalente es 2.100 / (5.000 − 2.222) = <b>75,6 %</b>.</p>`,
      confusion: 'ηc es el rendimiento de una caldera convencional imaginaria. No es el de la caldera de recuperación de la planta. Si el enunciado no lo da, dilo y supón uno.',
      comprueba: num('c39', 3, 'Una planta gasta 1.000 kW de combustible, da 350 kW eléctricos y 450 kW de calor útil. Con ηc = 0,9, ¿cuál es su rendimiento eléctrico equivalente, en %?', 70, '%', () => 100 * 350 / (1000 - 450 / .9), 'El calor habría gastado 450 / 0,9 = 500 kW. Quedan 500 kW para la electricidad: 350 / 500 = 70 %.') }],
  cierre: ['Ciclo combinado: el escape de un motor interno alimenta uno externo y se suman los trabajos.', 'Cadena de cálculo: combustible, trabajo, escape, vapor y segundo trabajo.', 'Cogeneración: trabajo y calor útil a la vez.', 'En motores internos el calor es residual; en la turbina de vapor cuesta trabajo.', 'El global suma trabajo y calor; el eléctrico equivalente descuenta el combustible del calor.'] });
test('mt1-calor',
  num('q47', 2, 'Una turbina de gas rinde el 35 %. La caldera recupera el 80 % del escape y la turbina de vapor rinde el 30 %. ¿Qué rendimiento tiene el conjunto, en %?', 50.6, '%', () => 100 * (.35 + .65 * .8 * .3), 'De 100: 35 de la TG; escape, 65; vapor, 52; TV, 15,6. Suman 50,6 %.', D(42)),
  una('q48', 2, '¿Por qué el rendimiento global de una cogeneración puede pasar del 80 %?', [['Porque cuenta el calor útil como si fuera trabajo.', 0], ['Porque la turbina gira más rápido.', 'No tiene relación.'], ['Porque no gasta combustible.', 'Sí lo gasta: está en el denominador.']], 'Suma dos energías de distinta calidad, así que no sirve para comparar con una central eléctrica.', D('43', '19')),
  una('q49', 2, 'Si baja el rendimiento supuesto de la caldera de referencia, ¿qué hace el rendimiento eléctrico equivalente?', [['Baja.', 'El denominador disminuye, no aumenta.'], ['Sube.', 0], ['No cambia.', 'ηc está en la fórmula.']], 'Una caldera peor habría gastado más combustible. Se descuenta más y el cociente sube.', D('43', '19')),
  una('q50', 1, '¿Qué fuente de calor extra tiene un motor alternativo que cogenera?', [['El condensador.', 'Es de la turbina de vapor.'], ['La refrigeración del motor.', 0], ['El intercambiador de helio.', 'No forma parte de este motor.']], 'Suma el calor de los gases y el del circuito de refrigeración.', D(43)),
  num('q51', 2, 'De una turbina salen 80 kg/s de gases (cp = 1 kJ/(kg·K)) con 40 MW sobre el ambiente, que está a 20 ºC. ¿A qué temperatura salen, en ºC?', 520, 'ºC', () => 20 + 40000 / 80, 'El salto es 40.000 / (80 · 1) = 500 grados. Sobre 20 ºC, salen a 520 ºC.', 'Problema propio a partir de ' + D(43)),
  una('q52', 3, 'Una planta da 40 de electricidad y otra 40 de electricidad y 30 de calor, con el mismo combustible. ¿Cuál tiene mayor rendimiento eléctrico equivalente?', [['La primera, porque solo produce electricidad.', 'La segunda da lo mismo y además calor.'], ['La segunda, porque parte del combustible se asigna al calor.', 0], ['Las dos igual, porque dan 40.', 'El denominador es distinto.']], 'En la segunda, el denominador es menor: se resta el combustible que habría gastado una caldera.', D('43', '19')));

/* ---------- 10. Combustión y dosado ---------- */
L.push({ id: 'mt1-dosado', titulo: 'Combustión y dosado', minutos: 18, bloque: 'Combustión', fuente: D('45 a 47', '19 a 21'),
  objetivo: 'Reconocer los tipos de combustión y calcular dosados, caudales y CO₂.',
  pasos: [
    { id: 'mt1-dosado-tipos', titulo: 'Maneras de arder', fuente: D('45', '19 y 20'), html: r`
      <p>Para arder, el combustible tiene que estar en fase gaseosa y mezclado con el aire. La primera división es <b>cuándo se mezclan</b>: antes de arder (premezclada) o a la vez (difusión).</p>
      <p>Con la mezcla hecha antes, la combustión puede avanzar con un frente de llama o empezar en muchos puntos por <b>autoinflamación</b>.</p>
      ${MOT.llamas}
      <h3>Dos frentes de llama</h3>
      <table><thead><tr><th></th><th>Deflagración</th><th>Detonación</th></tr></thead><tbody><tr><td><b>Velocidad</b></td><td>Subsónica</td><td>Supersónica</td></tr><tr><td><b>Avanza por</b></td><td>Difusión térmica y molecular</td><td>Onda de choque</td></tr><tr><td><b>Presión a los dos lados</b></td><td>La misma</td><td>Distinta</td></tr><tr><td><b>Uso</b></td><td>Encendido provocado y turbinas modernas</td><td>Ninguno en motores térmicos</td></tr></tbody></table>`,
      confusion: 'Autoinflamación y detonación no son sinónimos. La primera empieza en muchos puntos sin frente de llama; la segunda es un frente que avanza con una onda de choque.',
      comprueba: una('c40', 2, 'Un motor de gasolina con bujía quema una mezcla ya preparada. ¿Qué combustión es?', [['De difusión.', 'La mezcla ya estaba hecha.'], ['Una deflagración.', 0], ['Una detonación.', 'No se usa en motores: es supersónica.']], 'La chispa inicia un frente de llama subsónico que recorre la mezcla.') },
    { id: 'mt1-dosado-reaccion', titulo: 'La reacción completa', fuente: D('46 y 47', '20 y 21'), html: r`
      <p>Un hidrocarburo sin oxígeno arde así, si no falta ni sobra nada:</p>
      <p class="formula">\[ C_xH_y + a\,(O_2 + 3{,}76\,N_2) \rightarrow x\,CO_2 + \tfrac{y}{2}\,H_2O + 3{,}76a\,N_2 \]</p>
      <p>El oxígeno se reparte entre el carbono y el hidrógeno, y de ahí sale \( a = x + \dfrac{y}{4} \). El 3,76 son los moles de nitrógeno que acompañan a cada mol de oxígeno en el aire.</p>
      <h3>Ejemplo: un mol de metano</h3>
      <p>En CH₄, x = 1 e y = 4, así que a = 2. Entran 16 g de metano y 2 · 137,28 = 274,56 g de aire. Salen 44 g de CO₂, 36 g de agua y 210,56 g de nitrógeno. A los dos lados hay 290,56 g.</p>
      ${GRAF.columnas('La masa no cambia, solo se reordena', [['Entra: 290,56 g', [['CH₄', 16, 'c'], ['O₂', 64, 'a'], ['N₂', 210.56, 'x']]], ['Sale: 290,56 g', [['CO₂', 44, 'g'], ['H₂O', 36, 'a'], ['N₂', 210.56, 'x']]]], { u: 'g', alto: 230 })}`,
      comprueba: num('c41', 2, '¿Cuántos moles de O₂ hacen falta para quemar un mol de propano, C₃H₈?', 5, 'mol', () => 3 + 8 / 4, 'a = x + y/4 = 3 + 8/4 = 5.') },
    { id: 'mt1-dosado-relativo', titulo: 'Los dosados', fuente: D('46 y 47', '20 y 21'), montar: MOT.dosado, html: r`
      <p>El <b>dosado</b> compara masas de combustible y de aire. Hay cuatro formas de darlo:</p>
      <table><thead><tr><th>Nombre</th><th>Qué es</th></tr></thead><tbody><tr><td><b>Absoluto</b></td><td>\( F = \dot m_f / \dot m_a \), el que tienes</td></tr><tr><td><b>Estequiométrico</b></td><td>\( F_e \), el justo: no sobra nada</td></tr><tr><td><b>Relativo</b></td><td>\( F_R = F / F_e \)</td></tr><tr><td><b>Lambda</b></td><td>\( \lambda = 1 / F_R \)</td></tr></tbody></table>
      <p>El estequiométrico sale de la reacción:</p>
      <p class="formula">\[ F_e = \frac{12x + y}{137{,}28\,\left(x + \dfrac{y}{4}\right)} \]</p>
      <div class="esquema"><div class="tono-a"><b>Mezcla pobre</b><strong>Sobra aire</strong><p>FR menor que 1; λ mayor que 1.</p></div><div class="tono-c"><b>Mezcla rica</b><strong>Sobra combustible</strong><p>FR mayor que 1; λ menor que 1.</p></div></div>`,
      confusion: 'Pobre y rica se refieren al combustible. λ va al revés que FR: con λ = 2 la mezcla es pobre.',
      comprueba: num('c42', 2, 'Una turbina quema metano (Fe = 0,0583) con 25 kg de aire por cada 0,4 kg de combustible. ¿Cuál es el dosado relativo?', 0.2744, '', () => (.4 / 25) / .0583, 'F = 0,4 / 25 = 0,016. Entre 0,0583 da 0,27: mezcla pobre.') },
    { id: 'mt1-dosado-caudales', titulo: 'Caudales', fuente: 'Desarrollo propio a partir de ' + D('17, 46 y 47', '20 y 21'), montar: MOT.caudales, html: r`
      <p>Es el remate de casi todos los problemas del tema. Siempre se va en este orden:</p>
      <ol><li><b>Combustible:</b> \( \dot m_f = \dfrac{\dot W_e}{\eta_t H_c} \).</li><li><b>Dosado absoluto:</b> \( F = F_R \cdot F_e \).</li><li><b>Aire en masa:</b> \( \dot m_a = \dot m_f / F \).</li><li><b>Aire en volumen:</b> \( \rho = \dfrac{p}{R\,T} \) y \( \dot V = \dot m_a / \rho \).</li></ol>
      <h3>Ejemplo: turbina de 20 MW con metano</h3>
      <p>Rinde el 36 % y trabaja con FR = 0,3. Necesita 20.000 / (0,36 · 50.000) = 1,11 kg/s de metano.</p>
      <p>El dosado es 0,3 · 0,0583 = 0,0175, así que toma 1,11 / 0,0175 = 63,6 kg/s de aire. A 15 ºC y 1 bar, la densidad es 1,209 kg/m³ y son <b>52,6 m³/s</b>.</p>`,
      confusion: 'En ρ = p/(R·T), la temperatura va en kelvin y la presión en pascales: 1 bar son 100.000 Pa.',
      comprueba: num('c43', 2, 'Un motor gasta 0,05 kg/s de combustible con F = 0,04. ¿Cuánto aire toma, en kg/s?', 1.25, 'kg/s', () => .05 / .04, 'El aire es el combustible entre el dosado: 0,05 / 0,04 = 1,25 kg/s.') },
    { id: 'mt1-dosado-co2', titulo: 'El CO₂', fuente: D('47', '21'), montar: MOT.co2, html: r`
      <p>Si el combustible lleva carbono, al arder da CO₂. La cantidad por kilo solo depende de su composición:</p>
      <p class="formula">\[ E_{CO_2} = \frac{44}{12 + y/x} \quad \text{kg de CO}_2 \text{ por kg de combustible} \]</p>
      <p>En una central se da por <b>kWh producido</b>, y ahí sí cuenta el rendimiento del motor.</p>
      <h3>Ejemplo con metano</h3>
      <p>Cada kilo da 44 / 16 = 2,75 kg de CO₂. En un motor del 40 %, un kilo produce 0,4 · 50.000 = 20.000 kJ, que son 5,56 kWh. Resultado: 2,75 / 5,56 = <b>0,495 kg por kWh</b>.</p>`,
      confusion: 'Mejorar el rendimiento no cambia el CO₂ de cada kilo quemado. Lo que baja son los kilos que hacen falta para cada kWh.',
      comprueba: una('c44', 2, 'Dos motores queman metano. El A rinde el 30 % y el B, el 60 %. ¿Qué emite el A por kWh?', [['Lo mismo que el B.', 'Por kilo sí, por kWh no.'], ['El doble que el B.', 0], ['La mitad que el B.', 'Es al revés.']], 'El A quema el doble de metano para el mismo trabajo.') }],
  cierre: ['Premezclada: frente de llama o autoinflamación. Difusión: se mezcla y arde a la vez.', 'Deflagración, subsónica; detonación, supersónica.', 'a = x + y/4 y Fe = (12x + y) / (137,28·a).', 'FR = F/Fe; pobre si es menor que 1; λ es su inverso.', 'Orden de cálculo: combustible, dosado, aire en masa y aire en volumen.'] });
test('mt1-dosado',
  una('q53', 1, 'Una mezcla tiene λ = 2,5. ¿Cómo es?', [['Rica, con FR = 2,5.', 'λ es el inverso de FR.'], ['Pobre, con FR = 0,4.', 0], ['Estequiométrica.', 'Sería λ = 1.'], ['Rica, con FR = 0,4.', 'Con FR menor que 1 es pobre.']], 'FR = 1 / 2,5 = 0,4. Es menor que 1: sobra aire.', D('46', '20 y 21')),
  num('q54', 2, '¿Cuál es el dosado estequiométrico del butano, C₄H₁₀?', 0.0650, '', () => 58 / (137.28 * 6.5), 'a = 4 + 10/4 = 6,5. Fe = 58 / (137,28 · 6,5) = 58 / 892,3 = 0,0650.', D('47', '21')),
  una('q55', 2, '¿Qué frente de llama tiene la misma presión a los dos lados?', [['La detonación.', 'La onda de choque crea un salto de presión.'], ['La deflagración.', 0], ['Ninguno.', 'La deflagración es subsónica y la presión se iguala.']], 'Avanza por debajo de la velocidad del sonido, así que la presión se reparte.', X(20)),
  num('q56', 1, '¿Cuántos kilos de CO₂ da un kilo de propano, C₃H₈?', 3, 'kg', () => 44 / (12 + 8 / 3), '44 / (12 + 8/3) = 44 / 14,67 = 3 kg.', D('47', '21')),
  una('q57', 2, 'En una llama de difusión, ¿cuándo se mezclan combustible y aire?', [['Antes de entrar en la cámara.', 'Sería premezclada.'], ['Mientras arden.', 0], ['Después de arder.', 'Sin mezcla no hay combustión.']], 'La mezcla y la combustión ocurren a la vez.', D('45', '20')),
  num('q58', 3, 'Un motor de 300 kW rinde el 40 % con un combustible de Hc = 42.500 kJ/kg y F = 0,05. ¿Cuánto aire toma, en kg/s?', 0.3529, 'kg/s', () => 300 / (.4 * 42500) / .05, 'Combustible: 300 / (0,4 · 42.500) = 0,01765 kg/s. Aire: 0,01765 / 0,05 = 0,353 kg/s.', D('17 y 46')),
  una('q59', 3, 'Se cambia el dosado relativo de una turbina de 0,3 a 0,4 sin tocar el combustible. ¿Qué pasa con el aire?', [['Sube un tercio.', 'Más dosado es menos aire por kilo de combustible.'], ['Baja a tres cuartos.', 0], ['Se queda igual.', 'El combustible es lo que no cambia.']], 'El aire es ṁf/(FR·Fe). Al pasar de 0,3 a 0,4 se multiplica por 0,3/0,4 = 0,75.', D('46', '20')));

/* ---------- 11. Combustibles y emisiones ---------- */
L.push({ id: 'mt1-emisiones', titulo: 'Combustibles y emisiones', minutos: 17, bloque: 'Combustibles y emisiones', fuente: D('48 a 52', '21 a 24'),
  objetivo: 'Relacionar cada combustible con su motor y cada contaminante con su origen y su alcance.',
  pasos: [
    { id: 'mt1-emisiones-propiedades', titulo: 'Propiedades', fuente: D('48', '22 y 23'), montar: MOT.propiedad, html: r`
      <p>Cada motor pide un combustible con unas propiedades. Se dividen en dos grupos:</p>
      <div class="esquema"><div class="tono-c"><b>Físicas</b><strong>Cómo se maneja y se mezcla</strong><p>Densidad, viscosidad, lubricidad, volatilidad y entalpía de vaporización.</p></div><div class="tono-g"><b>Químicas</b><strong>Cómo arde</strong><p>Poder calorífico, dosado estequiométrico, límites de inflamabilidad y temperaturas de autoinflamación, inflamación y llama.</p></div></div>
      <h3>Superior o inferior</h3>
      <p>El poder calorífico <b>superior</b> cuenta también el calor que da el vapor de agua de los gases al condensar. El <b>inferior</b> no, así que es menor. En motores se usa siempre el inferior.</p>
      <h3>Temperatura adiabática de llama</h3>
      <p>Es la que alcanzaría una llama que no perdiera calor.</p>`,
      comprueba: una('c45', 2, '¿Qué temperatura hace falta para que una mezcla arda sin chispa?', [['La de inflamación o flash point.', 'Necesita una chispa o llama cercana.'], ['La de autoinflamación.', 0], ['La adiabática de llama.', 'Es la que alcanza la llama, no la que la inicia.']], 'Al llegar a ella, la mezcla se enciende por sí misma.') },
    { id: 'mt1-emisiones-destilacion', titulo: 'Del petróleo al motor', fuente: X('21 y 22'), html: r`
      <p>El petróleo se separa por <b>destilación fraccionada</b>. Lo más pesado condensa abajo, a más temperatura. Lo más volátil sube y condensa arriba, a menos temperatura; los gases no llegan a condensar.</p>
      <p>En la figura, la barra más larga es la fracción más pesada. Las barras solo indican el orden, no temperaturas:</p>
      ${MOT.columnaDest}
      <h3>El estado decide el motor</h3>
      <p>Los <b>líquidos y gases</b> sirven para motores de combustión interna. El líquido se atomiza y se evapora para mezclarse con el aire.</p>
      <p>Los <b>sólidos</b>, como el carbón o la biomasa, arden mucho más despacio y necesitan combustión externa. Con el combustible <b>nuclear</b> pasa lo mismo por otro motivo: no se pueden retirar sus residuos sobre la marcha.</p>`,
      comprueba: una('c46', 1, '¿Qué fracción condensa más arriba en la torre?', [['El fuelóleo.', 'Es pesado: condensa abajo.'], ['El gasóleo.', 'Condensa por debajo de la gasolina.'], ['La gasolina.', 0]], 'De las tres es la más volátil, así que condensa a menor temperatura y más arriba.') },
    { id: 'mt1-emisiones-niveles', titulo: 'Tipos y alcance', fuente: D('49 y 50', '23'), montar: MOT.contaminante, html: r`
      <p>Un contaminante <b>primario</b> sale directamente del motor. Uno <b>secundario</b> se forma después en la atmósfera, muchas veces con ayuda del sol. El CO₂ no se cuenta como contaminante: es un <b>gas de efecto invernadero</b>.</p>
      <p>Lo que los separa por alcance es cuánto duran en el aire y cuánto viajan:</p>
      ${GRAF.tiempo('Hasta dónde llega cada uno', [['Local', 'garaje, túnel', 'CO', 'g'], ['Zonal', 'gran ciudad', 'HC, PM, NOx, O₃, SO₂', 'g'], ['Transfronterizo', 'otro país', 'SO₂, NOx, PM2,5', 'g'], ['Planetario', 'clima', 'CO₂', 'x']])}
      <h3>Lluvia ácida</h3>
      <p>El SO₂ y los NOx reaccionan con el agua y forman ácido sulfúrico (H₂SO₄) y ácido nítrico (HNO₃). Fíjate en las fórmulas, que se confunden con facilidad.</p>
      <h3>¿El NO₂ es primario o secundario?</h3>
      <p>Los NOx se cuentan juntos como primarios, pero el NO₂ también se da como secundario. Encajan así: del motor sale sobre todo <b>NO</b>, primario, que después se oxida a <b>NO₂</b>.</p>`,
      comprueba: una('c47', 1, '¿Cuál de estos es un contaminante secundario?', [['CO.', 'Sale directamente del motor.'], ['O₃.', 0], ['Partículas.', 'Salen directamente del motor.'], ['CO₂.', 'No se clasifica como contaminante.']], 'El ozono se forma en la atmósfera a partir de NOx y radiación solar.') },
    { id: 'mt1-emisiones-conox', titulo: 'CO y NOx', fuente: D('51', '23 y 24'), montar: MOT.emisiones, html: r`
      <div class="esquema"><div class="tono-g"><b>CO</b><strong>Falta oxígeno</strong><p>Producto intermedio de la combustión. Asfixia: es la «muerte dulce».</p></div><div class="tono-p"><b>NOx</b><strong>Sobran calor y oxígeno</strong><p>El N₂ del aire reacciona a unos 1.550 ºC. El NO asfixia; el NO₂ irrita y daña los pulmones.</p></div></div>
      <p>El máximo de NOx está en un dosado relativo de <b>0,9</b>: la llama aún está muy caliente y ya sobra algo de oxígeno. En el simulador las curvas son cualitativas: respetan lo que dicen los apuntes, pero no son medidas.</p>
      <h3>Reacciones congeladas</h3>
      <p>A temperatura ambiente, el equilibrio no dejaría apenas CO ni NO. Pero en la expansión los gases se enfrían muy deprisa y la reacción no tiene tiempo de deshacerlos. Se quedan <b>congelados</b> con la composición de alta temperatura.</p>
      <h3>Hacia dónde se desplaza</h3>
      <p>En 2CO + O₂ ⇌ 2CO₂, a alta temperatura y con poco oxígeno, el equilibrio va hacia el <b>CO</b>.</p>`,
      confusion: 'El nitrógeno del NOx viene del aire, no del combustible. Por eso también lo produce un motor de hidrógeno.',
      comprueba: una('c48', 2, '¿Con qué dosado relativo se forma más NOx?', [['0,5', 'Sobra aire, pero la llama está poco caliente.'], ['0,9', 0], ['1,3', 'Falta oxígeno.']], 'En 0,9 coinciden temperatura alta y algo de oxígeno sobrante.') },
    { id: 'mt1-emisiones-hcpm', titulo: 'HC y partículas', fuente: D('52', '24'), html: r`
      <p>Los <b>hidrocarburos sin quemar</b> aparecen donde la llama se apaga o no llega: mezclas muy ricas o muy pobres, zonas frías y rincones entre el pistón, el cilindro y el segmento.</p>
      <p>Algunos irritan, como el benceno, y otros son cancerígenos. Los compuestos orgánicos volátiles reaccionan con el NO₂ y forman oxidantes. El grupo –CO– que llevan muchos se llama <b>carbonilo</b>; no lo confundas con el carboxilo, –COOH.</p>
      <h3>Cómo nace una partícula</h3>
      <p>Las <b>partículas</b> salen de zonas muy calientes sin oxígeno, típicas de la combustión por difusión. El combustible pierde hidrógeno y queda hollín:</p>
      ${GRAF.tiempo('De la llama al escape', [['Nucleación', 'nace el esqueleto de carbono', '', 'g'], ['Crecimiento', 'engorda en la llama', '', 'g'], ['Agregación', 'se unen en el escape', '', 'x'], ['Condensación', 'se les pegan HC', '', 'x']])}
      <h3>El tamaño manda</h3>
      <p>Las mayores de 5 µm se quedan en las vías respiratorias o caen al suelo. Las menores de <b>2,5 µm</b> llegan a los alvéolos y su efecto se acumula.</p>`,
      confusion: 'El humo negro se ve más, pero las partículas peligrosas son las pequeñas, que apenas se ven.',
      comprueba: una('c49', 2, '¿Qué partículas son más dañinas para la salud?', [['Las mayores de 5 µm.', 'Se retienen antes o caen.'], ['Las menores de 2,5 µm.', 0], ['Todas por igual.', 'El tamaño decide hasta dónde llegan.']], 'Llegan a los alvéolos pulmonares y su efecto es acumulativo.') }],
  cierre: ['En motores se usa el poder calorífico inferior.', 'Líquidos y gases, combustión interna; sólidos y nuclear, externa.', 'Primarios: salen del motor. Secundarios: se forman en la atmósfera. El CO₂ es de efecto invernadero.', 'CO y HC suben en mezclas ricas; el NOx es máximo con FR = 0,9.', 'Las partículas menores de 2,5 µm llegan a los alvéolos.'] });
test('mt1-emisiones',
  una('q60', 1, '¿Qué relación hay entre los dos poderes caloríficos de un combustible con hidrógeno?', [['El inferior es menor que el superior.', 0], ['El inferior es mayor que el superior.', 'El superior suma el calor de condensación.'], ['Son siempre iguales.', 'Solo si no se formara agua.']], 'La diferencia es el calor que daría el vapor de agua al condensar.', X(22)),
  una('q61', 2, '¿Qué contaminante causa la muerte en un garaje cerrado con un motor en marcha?', [['El CO₂.', 'No es el que los apuntes asocian a este caso.'], ['El CO.', 0], ['El O₃.', 'Se forma en la atmósfera con el sol.'], ['El SO₂.', 'Su efecto es zonal y transfronterizo.']], 'Es muy asfixiante y se acumula en espacios cerrados. Es la «muerte dulce».', D('50 y 51', 23)),
  una('q62', 2, 'Un motor quema hidrógeno con aire. ¿Qué contaminante puede emitir?', [['CO.', 'No hay carbono en el combustible.'], ['Hollín.', 'Es carbono.'], ['NOx.', 0], ['SO₂.', 'El hidrógeno no lleva azufre.']], 'El nitrógeno y el oxígeno vienen del aire: basta con que haya mucha temperatura.', 'Deducción propia a partir de ' + D(51)),
  una('q63', 2, '¿Qué dos efectos tiene enriquecer una mezcla de 0,9 a 1,2?', [['Baja el NOx y sube el CO.', 0], ['Suben el NOx y el CO.', 'Sin oxígeno sobrante, el NOx baja.'], ['Bajan el NOx y el CO.', 'Con falta de oxígeno, el CO sube.']], 'Falta oxígeno: se forma menos NO y queda CO sin oxidar.', D('51', '24')),
  una('q64', 2, '¿Qué combustible exige siempre un motor de combustión externa?', [['El gasóleo.', 'Se usa en motores diésel.'], ['El uranio.', 0], ['El queroseno.', 'Se usa en aviación.'], ['El biogás.', 'Se quema en motores de gas.']], 'Sus residuos no se pueden eliminar en tiempo real.', X(22)),
  una('q65', 3, '¿Por qué sale CO por el escape si a baja temperatura el equilibrio va hacia el CO₂?', [['Porque los gases se enfrían demasiado rápido.', 0], ['Porque el CO₂ se descompone en la atmósfera.', 'En la atmósfera es el CO el que pasa a CO₂.'], ['Porque el equilibrio no depende de la temperatura.', 'Sí depende.']], 'La reacción queda congelada: necesitaría horas para llegar al equilibrio.', D('51', '24')),
  una('q66', 2, '¿Qué contaminantes viajan de un país a otro?', [['CO y HC.', 'Son de alcance local o zonal.'], ['SO₂, NOx y PM2,5.', 0], ['Solo el CO₂.', 'Es de nivel planetario y no se cuenta como contaminante.']], 'Son los del nivel transfronterizo; los dos primeros causan la lluvia ácida.', D('50', '23')));

/* ---------- Problemas propios: mismo tipo que el de clase, con otros datos ---------- */
const FP = 'Problema propio, del mismo tipo que el de clase';
const ap = (texto, valor, unidad, calc) => ({ texto, valor, unidad, calc, tol: .015 });
const prob = (n, leccion, nivel, titulo, texto, apartados, pasos, error, pista) => ({ id: 'mot-t1-p' + n, tipo: 'num', leccion, nivel, titulo, texto: texto.map(t => `<p>${t}</p>`).join(''), apartados, pista, propuesta: true, fuente: FP, explica: `<ol>${pasos.map(p => `<li>${p}</li>`).join('')}</ol><p>${error}</p>` });
const problemas = [
  prob(1, 'mt1-calor', 2, 'Turbina de gas con caldera para una fábrica', ['Una turbina de gas da 30 MW de potencia efectiva con un rendimiento del 33 %. Por el escape salen 106 kg/s de gases, con cp = 1,05 kJ/(kg·K). Una caldera de recuperación los enfría hasta 110 ºC y el vapor va a una fábrica.', 'El ambiente está a 25 ºC. Turbina y caldera son adiabáticas. Para el rendimiento equivalente, usa una caldera de referencia del 90 %.'],
    [ap('Energía térmica de los gases de escape', 60.91, 'MW', () => 30 / .33 - 30), ap('Temperatura de escape', 572.3, 'ºC', () => 25 + (30 / .33 - 30) * 1000 / (106 * 1.05)), ap('Potencia térmica del vapor', 51.45, 'MW', () => 106 * 1.05 * (25 + (30 / .33 - 30) * 1000 / (106 * 1.05) - 110) / 1000), ap('Rendimiento de la caldera de recuperación', 84.5, '%', () => { const T = (30 / .33 - 30) * 1000 / (106 * 1.05); return 100 * (T - 85) / T; }), ap('Rendimiento global', 89.6, '%', () => 100 * (30 + 60.909 - 111.3 * .085) / (30 / .33)), ap('Rendimiento eléctrico equivalente', 88.9, '%', () => 100 * 30 / (90.909 - 51.449 / .9))],
    ['<b>Combustible:</b> 30 / 0,33 = 90,91 MW. Como no hay pérdidas, al escape van 90,91 − 30 = <b>60,91 MW</b>.', '<b>Temperatura:</b> \\( \\dot m c_p \\) = 106 · 1,05 = 111,3 kW/K. El salto es 60.909 / 111,3 = 547,3 grados, así que salen a 25 + 547,3 = <b>572,3 ºC</b>.', '<b>Vapor:</b> 111,3 · (572,3 − 110) = 51.450 kW = <b>51,45 MW</b>.', '<b>Caldera:</b> 51,45 / 60,91 = <b>84,5 %</b>.', '<b>Global:</b> (30 + 51,45) / 90,91 = <b>89,6 %</b>.', '<b>Equivalente:</b> el vapor habría gastado 51,45 / 0,9 = 57,17 MW. Quedan 33,74 MW para la electricidad: 30 / 33,74 = <b>88,9 %</b>.'], 'Si te sale 547 ºC, has olvidado sumar la temperatura ambiente.', 'Empieza por el combustible: potencia entre rendimiento. Lo que no es trabajo está en el escape.'),
  prob(2, 'mt1-calor', 2, 'Ciclo combinado de dos turbinas de gas', ['Un ciclo combinado tiene dos turbinas de gas iguales, de 250 MW cada una y un rendimiento del 39 %. Sus gases van a dos calderas que recuperan el 86 % de la energía del escape. El vapor alimenta una sola turbina, con un rendimiento del 34 %.', 'Queman metano, con Hc = 50.000 kJ/kg. Las turbinas de gas son adiabáticas.'],
    [ap('Potencia de la turbina de vapor', 228.7, 'MW', () => 500 * (1 / .39 - 1) * .86 * .34), ap('Rendimiento del ciclo combinado', 56.8, '%', () => 100 * (.39 + .61 * .86 * .34)), ap('Caudal total de metano', 25.64, 'kg/s', () => 500000 / .39 / 50000), ap('CO₂ por kWh producido', 0.348, 'kg/kWh', () => 2.75 * 3600 / (50000 * (.39 + .61 * .86 * .34)))],
    ['<b>Combustible:</b> 500 / 0,39 = 1.282 MW.', '<b>Escape:</b> 1.282 − 500 = 782 MW. <b>Vapor:</b> 0,86 · 782 = 672,6 MW.', '<b>Turbina de vapor:</b> 0,34 · 672,6 = <b>228,7 MW</b>.', '<b>Rendimiento:</b> (500 + 228,7) / 1.282 = <b>56,8 %</b>.', '<b>Metano:</b> 1.282.000 / 50.000 = <b>25,64 kg/s</b>.', '<b>CO₂:</b> cada kilo de metano da 2,75 kg. Son 70,5 kg/s para 728,7 MW, es decir, 70,5 · 3.600 / 728.700 = <b>0,348 kg/kWh</b>.'], 'Si te sale un 73 %, has sumado los dos rendimientos. La turbina de vapor no recibe todo el combustible, solo lo que recupera la caldera.', 'Por cada 100 de combustible, sigue la cadena: trabajo, escape, vapor y segundo trabajo.'),
  prob(3, 'mt1-dosado', 2, 'Motor diésel de un camión', ['El motor de un camión da un par de 850 N·m a 2.400 rpm con un rendimiento del 42 %. El gasóleo tiene Hc = 42.500 kJ/kg y un dosado estequiométrico de 0,0669. Trabaja con un dosado relativo de 0,7.'],
    [ap('Potencia efectiva', 213.6, 'kW', () => 850 * 2 * Math.PI * 40 / 1000), ap('Consumo de combustible en una hora', 43.1, 'kg', () => 850 * 80 * Math.PI / 1000 / .42 / 42500 * 3600), ap('Dosado absoluto', 0.0468, '', () => .7 * .0669), ap('Caudal de aire', 0.2556, 'kg/s', () => 850 * 80 * Math.PI / 1000 / .42 / 42500 / (.7 * .0669))],
    ['<b>Velocidad angular:</b> 2π · 2.400 / 60 = 251,3 rad/s.', '<b>Potencia:</b> 850 · 251,3 = 213.600 W = <b>213,6 kW</b>.', '<b>Combustible:</b> 213,6 / (0,42 · 42.500) = 0,01197 kg/s, que en 3.600 s son <b>43,1 kg</b>.', '<b>Dosado:</b> 0,7 · 0,0669 = <b>0,0468</b>.', '<b>Aire:</b> 0,01197 / 0,0468 = <b>0,256 kg/s</b>.'], 'Si te salen 2.040 kW, has multiplicado el par por las rpm sin pasarlas a rad/s.', 'Pasa las rpm a rad/s antes de multiplicar por el par.'),
  prob(4, 'mt1-calor', 3, 'Motor de gas en un hospital', ['Un motor alternativo de gas recibe 4.000 kW de combustible. El 43 % sale como electricidad. Del escape se aprovecha un 22 % y de la refrigeración un 17 %, siempre sobre el combustible. El calor sirve para agua caliente y calefacción. La caldera de referencia rinde el 90 %.'],
    [ap('Potencia eléctrica', 1720, 'kW', () => .43 * 4000), ap('Calor útil total', 1560, 'kW', () => .39 * 4000), ap('Rendimiento global', 82, '%', () => 100 * (.43 + .22 + .17)), ap('Rendimiento eléctrico equivalente', 75.9, '%', () => 100 * .43 / (1 - .39 / .9))],
    ['<b>Electricidad:</b> 0,43 · 4.000 = <b>1.720 kW</b>.', '<b>Calor útil:</b> (0,22 + 0,17) · 4.000 = <b>1.560 kW</b>.', '<b>Global:</b> (1.720 + 1.560) / 4.000 = <b>82 %</b>.', '<b>Combustible que habría gastado una caldera:</b> 1.560 / 0,9 = 1.733 kW.', '<b>Equivalente:</b> 1.720 / (4.000 − 1.733) = <b>75,9 %</b>.'], 'Si te sale un 70,5 %, has restado el calor útil sin dividirlo entre el rendimiento de la caldera.', 'El motor alternativo tiene dos fuentes de calor residual. Súmalas.'),
  prob(5, 'mt1-reaccion', 3, 'Dos motores con el mismo empuje', ['Un avión vuela a 250 m/s. El motor A mueve 75 kg/s de aire y lo expulsa a 810 m/s. El motor B mueve 420 kg/s y lo expulsa a 350 m/s. Desprecia la masa de combustible y supón que el chorro sale a la presión ambiente.'],
    [ap('Empuje de A', 42, 'kN', () => 75 * 560 / 1000), ap('Empuje de B', 42, 'kN', () => 420 * 100 / 1000), ap('Potencia propulsiva de cada uno', 10.5, 'MW', () => 42 * .25), ap('Parte de la energía cinética añadida que propulsa, en A', 47.2, '%', () => 100 * 10.5e6 / (.5 * 75 * (810 ** 2 - 250 ** 2))), ap('La misma parte, en B', 83.3, '%', () => 100 * 10.5e6 / (.5 * 420 * (350 ** 2 - 250 ** 2)))],
    ['<b>Empujes:</b> A, 75 · (810 − 250) = <b>42.000 N</b>. B, 420 · (350 − 250) = <b>42.000 N</b>.', '<b>Potencia propulsiva:</b> 42.000 · 250 = <b>10,5 MW</b> en los dos.', '<b>Energía cinética añadida:</b> ½·ṁ·(Vs² − Ve²). En A, 22,26 MW; en B, 12,6 MW.', '<b>Parte útil:</b> A, 10,5 / 22,26 = <b>47,2 %</b>. B, 10,5 / 12,6 = <b>83,3 %</b>.'], 'Es la idea del turbofán: más aire con un chorro más lento. El cociente final no aparece en los apuntes; sale de comparar dos potencias que sí se ven en clase.', 'El empuje usa la diferencia de velocidades; la energía cinética, la diferencia de sus cuadrados.'),
  prob(6, 'mt1-calor', 3, 'Central de vapor que empieza a cogenerar', ['Una central de vapor recibe 900 MW de combustible y rinde el 40 %. Para dar calefacción a una ciudad sube la presión del condensador. Ahora da el 27 % como trabajo y el 62 % como calor útil, con el mismo combustible. La caldera de referencia rinde el 90 %.'],
    [ap('Potencia que deja de producir', 117, 'MW', () => 900 * .13), ap('Calor útil', 558, 'MW', () => 900 * .62), ap('Rendimiento global', 89, '%', () => 100 * .89), ap('Rendimiento eléctrico equivalente', 86.8, '%', () => 100 * .27 / (1 - .62 / .9))],
    ['<b>Antes:</b> 0,40 · 900 = 360 MW. <b>Ahora:</b> 0,27 · 900 = 243 MW. Pierde <b>117 MW</b>.', '<b>Calor útil:</b> 0,62 · 900 = <b>558 MW</b>.', '<b>Global:</b> (243 + 558) / 900 = <b>89 %</b>.', '<b>Equivalente:</b> 243 / (900 − 558 / 0,9) = 243 / 280 = <b>86,8 %</b>.'], 'El trabajo baja porque el vapor deja de expandirse antes. Aun así, el conjunto aprovecha mucho mejor el combustible.', 'Calcula los dos estados por separado y compáralos.'),
  prob(7, 'mt1-dosado', 2, 'Cambiar una turbina de gas por un ciclo combinado', ['Una compañía produce 400 MWh al día con una turbina de gas del 38 %. Quiere sustituirla por un ciclo combinado del 60 %. Los dos queman metano, con Hc = 50.000 kJ/kg.'],
    [ap('CO₂ por kWh con la turbina', 0.521, 'kg/kWh', () => 2.75 * 3600 / (50000 * .38)), ap('CO₂ por kWh con el ciclo combinado', 0.33, 'kg/kWh', () => 2.75 * 3600 / (50000 * .6)), ap('CO₂ que se evita en un día', 76.4, 't', () => 400 * 2.75 * 3600 / 50000 * (1 / .38 - 1 / .6)), ap('Reducción', 36.7, '%', () => 100 * (1 - .38 / .6))],
    ['<b>Metano:</b> cada kilo da 44 / 16 = 2,75 kg de CO₂.', '<b>Turbina:</b> un kilo produce 0,38 · 50.000 / 3.600 = 5,28 kWh. Son 2,75 / 5,28 = <b>0,521 kg/kWh</b>.', '<b>Ciclo combinado:</b> 2,75 / 8,33 = <b>0,330 kg/kWh</b>.', '<b>En un día:</b> 400.000 · (0,521 − 0,330) = 76.400 kg = <b>76,4 t</b>.', '<b>Reducción:</b> 1 − 0,38 / 0,60 = <b>36,7 %</b>.'], 'La reducción solo depende de los dos rendimientos, porque el combustible es el mismo. No es la resta de 60 y 38.', 'Calcula cuántos kWh saca cada motor de un kilo de metano.'),
  prob(8, 'mt1-dosado', 2, 'Motor de gasolina con mezcla rica', ['Un motor quema isooctano, C₈H₁₈. Se miden 12,2 kg de aire por cada 0,9 kg de combustible.'],
    [ap('Dosado estequiométrico', 0.0664, '', () => 114 / (137.28 * 12.5)), ap('Dosado relativo', 1.11, '', () => .9 / 12.2 * 137.28 * 12.5 / 114), ap('Lambda', 0.9, '', () => 12.2 / .9 * 114 / (137.28 * 12.5)), ap('Aire que falta para quemar todo el combustible', 1.35, 'kg', () => .9 * 137.28 * 12.5 / 114 - 12.2)],
    ['<b>Oxígeno:</b> a = 8 + 18/4 = 12,5.', '<b>Estequiométrico:</b> (12·8 + 18) / (137,28 · 12,5) = 114 / 1.716 = <b>0,0664</b>.', '<b>Dosado real:</b> 0,9 / 12,2 = 0,0738. <b>Relativo:</b> 0,0738 / 0,0664 = <b>1,11</b>.', '<b>Lambda:</b> 1 / 1,11 = <b>0,90</b>.', '<b>Aire necesario:</b> 0,9 / 0,0664 = 13,55 kg. Faltan 13,55 − 12,2 = <b>1,35 kg</b>.'], 'La mezcla es rica: saldrán CO e hidrocarburos sin quemar y poco NOx.', 'Primero el dosado de la reacción y después el que has medido.'),
  prob(9, 'mt1-dosado', 3, 'Turbina de gas al revés: del escape al rendimiento', ['De una turbina de gas adiabática se miden 110 MW de potencia, 300 kg/s de gases en el escape a 590 ºC y cp = 1,1 kJ/(kg·K). El aire ambiente está a 15 ºC. Quema metano, con Hc = 50.000 kJ/kg.'],
    [ap('Energía térmica del escape', 189.8, 'MW', () => 330 * 575 / 1000), ap('Rendimiento térmico', 36.7, '%', () => 100 * 110 / (110 + 189.75)), ap('Caudal de combustible', 6, 'kg/s', () => 299750 / 50000), ap('Dosado absoluto', 0.0204, '', () => 5.995 / (300 - 5.995)), ap('Dosado relativo', 0.35, '', () => 5.995 / (300 - 5.995) * 17.16)],
    ['<b>Escape:</b> 300 · 1,1 · (590 − 15) = 189.750 kW = <b>189,8 MW</b>.', '<b>Combustible:</b> 110 + 189,8 = 299,8 MW. <b>Rendimiento:</b> 110 / 299,8 = <b>36,7 %</b>.', '<b>Caudal:</b> 299.750 / 50.000 = <b>6,0 kg/s</b>.', '<b>Aire:</b> los gases son aire más combustible: 300 − 6 = 294 kg/s. <b>Dosado:</b> 6 / 294 = <b>0,0204</b>.', '<b>Relativo:</b> 0,0204 / 0,0583 = <b>0,35</b>: mezcla pobre, lo normal en una turbina de gas.'], 'Los 300 kg/s ya incluyen el combustible. Si no lo restas, el dosado sale 0,0200, casi igual, pero el planteamiento no es correcto.', 'Sin pérdidas de calor, el combustible es la suma del trabajo y del escape.'),
  prob(10, 'mt1-maquinas', 1, 'Turbina de vapor: caudal y potencia', ['A una turbina entran 12 kg/s de vapor con una entalpía de 3.250 kJ/kg y salen con 2.350 kJ/kg. Pierde 300 kW de calor. Desprecia la energía cinética.'],
    [ap('Potencia que da', 10.5, 'MW', () => (12 * 900 - 300) / 1000), ap('Caudal para dar 20 MW con el mismo salto y las mismas pérdidas', 22.56, 'kg/s', () => 20300 / 900)],
    ['<b>Energía que cede el vapor:</b> 12 · (3.250 − 2.350) = 10.800 kW.', '<b>Potencia:</b> 10.800 − 300 = <b>10.500 kW</b>.', '<b>Para 20 MW:</b> el vapor tiene que ceder 20.000 + 300 = 20.300 kW. Son 20.300 / 900 = <b>22,56 kg/s</b>.'], 'Si te salen 11,1 MW, has sumado el calor perdido en vez de restarlo.', 'Balance: lo que cede el vapor es trabajo más calor perdido.')
];

/* ---------- Tarjetas ---------- */
const K = [
  ['mt1-maquinas', '¿Qué separa una máquina térmica de una hidráulica?', 'Si la densidad del fluido cambia de forma apreciable. No depende de que sea líquido o gas.'],
  ['mt1-maquinas', '¿Por qué un ventilador es una máquina hidráulica?', 'Mueve aire, pero la densidad apenas cambia al atravesarlo.'],
  ['mt1-maquinas', '¿Qué diferencia a un motor térmico de una máquina térmica?', 'El motor es la planta completa: parte de una fuente de energía y da energía mecánica. La máquina es una pieza de esa planta.'],
  ['mt1-maquinas', '¿Con qué se mide la energía térmica de un fluido en movimiento?', 'Con la entalpía de parada: la entalpía más la energía cinética.'],
  ['mt1-energia', '¿Qué dos transformaciones hace un motor térmico?', 'De la energía de la materia a térmica y de térmica a mecánica.'],
  ['mt1-energia', '¿Qué origen puede tener el hidrógeno?', 'Fósil, renovable o nuclear, según cómo se obtenga.'],
  ['mt1-tipos-maquina', '¿Qué hace una máquina generadora?', 'Consume trabajo y sube la energía del fluido. Por ejemplo, un compresor.'],
  ['mt1-tipos-maquina', '¿Volumétrica o turbomáquina para mucho caudal?', 'Turbomáquina: flujo continuo y velocidades altas. La volumétrica da más relación de compresión por etapa con menos caudal.'],
  ['mt1-tipos-maquina', '¿Por qué se considera adiabática una turbomáquina?', 'El fluido pasa muy deprisa y apenas tiene tiempo de ceder calor.'],
  ['mt1-tipos-maquina', '¿Qué compresor volumétrico no tiene compresión interna?', 'El Roots: traslada el gas y la presión sube al abrirse a la descarga.'],
  ['mt1-tipos-motor', 'Ciclo abierto y cerrado: ¿qué variable del ambiente manda en cada uno?', 'En el abierto, la presión atmosférica. En el cerrado, la temperatura.'],
  ['mt1-tipos-motor', '¿Qué obliga a qué entre combustión y ciclo?', 'Combustión interna obliga a ciclo abierto. Ciclo cerrado obliga a combustión externa.'],
  ['mt1-tipos-motor', '¿Por qué un motor de combustión interna alcanza más temperatura?', 'El calor nace en el propio fluido y no tiene que cruzar una pared.'],
  ['mt1-potencia', 'Rendimiento térmico de un motor de combustión interna', '\\( \\eta_t = \\dfrac{\\dot W_e}{\\dot m_f H_c} \\), con el poder calorífico inferior.'],
  ['mt1-potencia', 'De par y rpm a potencia', '\\( \\dot W = M\\,\\dfrac{2\\pi n}{60} \\), con n en rpm.'],
  ['mt1-potencia', 'Empuje de un motor de reacción', '\\( F = \\dot m\\,(V_s - V_e) \\), si el chorro sale a la presión ambiente y se desprecia el combustible.'],
  ['mt1-plantas', '¿Qué motor llega a más potencia por unidad?', 'La turbina de vapor: hasta 1.600 MW.'],
  ['mt1-plantas', '¿Qué motor llega a más rendimiento?', 'El ciclo combinado: hasta el 63 %.'],
  ['mt1-plantas', '¿Quién aguanta mejor la media carga?', 'El motor alternativo. La turbina de gas pierde entre un 15 y un 20 % de su rendimiento.'],
  ['mt1-plantas', '¿Por qué se usa la turbina de gas en aviación?', 'Por su potencia específica: mucha potencia con poco peso.'],
  ['mt1-reaccion', '¿Qué motor de reacción funciona en el vacío?', 'El cohete: lleva también el comburente.'],
  ['mt1-reaccion', '¿Por qué un estatorreactor no despega solo?', 'No tiene compresor. Necesita velocidad para comprimir el aire al frenarlo.'],
  ['mt1-reaccion', 'Turborreactor y turbofán', 'En el turborreactor todo el aire pasa por la cámara. En el turbofán una parte rodea el núcleo y mejora el rendimiento.'],
  ['mt1-reaccion', '¿Es de reacción un turbohélice?', 'No: es un motor de potencia en el eje que mueve una hélice.'],
  ['mt1-otros', '¿Qué tienen en común el Stirling y la máquina de vapor?', 'Son motores volumétricos alternativos de combustión externa.'],
  ['mt1-otros', '¿Para qué sirve un ciclo ORC?', 'Para aprovechar calor a menos de 300 ºC con un fluido orgánico.'],
  ['mt1-calor', 'Rendimiento de un ciclo combinado', '\\( \\eta_t = \\dfrac{\\dot W_{MCI} + \\dot W_{MCE}}{\\dot m_f H_c} \\)'],
  ['mt1-calor', 'Rendimiento de una caldera de recuperación con temperaturas', '\\( \\dfrac{T_{esc} - T_{chim}}{T_{esc} - T_{amb}} \\), con el mismo caudal y cp.'],
  ['mt1-calor', 'Rendimiento global de una cogeneración', '\\( \\dfrac{\\dot W_t + \\dot Q_{pi}}{\\dot m_f H_c} \\)'],
  ['mt1-calor', 'Rendimiento eléctrico equivalente', '\\( \\dfrac{\\dot W_t}{\\dot m_f H_c - \\dot Q_{pi}/\\eta_c} \\). ηc es una caldera de referencia, no la de recuperación.'],
  ['mt1-calor', '¿En qué motor cuesta trabajo cogenerar?', 'En la turbina de vapor: hay que condensar a más presión.'],
  ['mt1-dosado', 'Deflagración y detonación', 'La deflagración es subsónica y se usa. La detonación es supersónica, con onda de choque, y no se usa.'],
  ['mt1-dosado', 'Moles de O₂ para quemar CₓHᵧ', '\\( a = x + \\dfrac{y}{4} \\)'],
  ['mt1-dosado', 'Dosado estequiométrico de CₓHᵧ', '\\( F_e = \\dfrac{12x + y}{137{,}28\\,(x + y/4)} \\)'],
  ['mt1-dosado', 'FR = 0,5: ¿qué mezcla es y cuánto vale λ?', 'Pobre, con λ = 2. Hay el doble del aire necesario.'],
  ['mt1-dosado', 'kg de CO₂ por kg de CₓHᵧ', '\\( \\dfrac{44}{12 + y/x} \\). Para el metano, 2,75.'],
  ['mt1-emisiones', '¿Qué poder calorífico se usa en motores?', 'El inferior: el agua sale como vapor y su calor de condensación no se aprovecha.'],
  ['mt1-emisiones', 'Autoinflamación y punto de inflamación', 'En la autoinflamación arde solo por la temperatura. En el punto de inflamación hace falta una chispa.'],
  ['mt1-emisiones', '¿Con qué dosado relativo es máximo el NOx?', 'Con 0,9: llama muy caliente y algo de oxígeno sobrante.'],
  ['mt1-emisiones', 'Dos contaminantes secundarios', 'El O₃ y el NO₂ que se forma en la atmósfera a partir del NO.'],
  ['mt1-emisiones', '¿Cuáles son las partículas peligrosas?', 'Las menores de 2,5 µm: llegan a los alvéolos y se acumulan.']
];

/* ---------- Diferenciar ---------- */
const diferenciar = [
  { id: 'mot-t1-d1', tipo: 'clasificar', titulo: 'Hidráulica, máquina térmica o motor', categorias: ['Máquina hidráulica', 'Máquina térmica', 'Motor térmico'], items: [['Ventilador de techo', 0, 'El aire apenas cambia de densidad.'], ['Compresor de una nevera', 1, 'Comprime un gas consumiendo trabajo.'], ['Bomba de agua de una caldera', 0, 'El agua líquida es casi incompresible.'], ['Turbina de vapor suelta', 1, 'Solo expande un fluido que ya llega caliente y a presión.'], ['Motor diésel de un barco', 2, 'Parte de un combustible y da trabajo.'], ['Aerogenerador', 0, 'El aire que lo cruza casi no cambia de densidad.'], ['Central con caldera, turbina y condensador', 2, 'Es la planta completa.'], ['Compresor de una turbina de gas', 1, 'Es una pieza del motor.']] },
  { id: 'mot-t1-d2', tipo: 'clasificar', titulo: 'Combustión interna o externa', categorias: ['Interna', 'Externa'], items: [['Motor de gasolina', 0, 'Arde el propio fluido.'], ['Turbina de vapor', 1, 'El calor cruza los tubos de la caldera.'], ['Turborreactor', 0, 'Se quema combustible en el aire que pasa.'], ['Motor Stirling', 1, 'El gas encerrado recibe calor por una pared.'], ['Motor Wankel', 0, 'Quema la mezcla en sus cámaras.'], ['Ciclo ORC', 1, 'El fluido orgánico se calienta en un intercambiador.'], ['Cohete de propulsante sólido', 0, 'Los gases de la combustión son el fluido.'], ['Central nuclear', 1, 'El calor pasa del reactor al agua.']] },
  { id: 'mot-t1-d3', tipo: 'clasificar', titulo: 'Volumétrica o turbomáquina', categorias: ['Volumétrica', 'Turbomáquina'], items: [['Encierra el fluido y cambia su volumen', 0, 'Es su definición.'], ['Trabaja con flujo continuo', 1, 'El fluido la atraviesa sin parar.'], ['Compresor de tornillo', 0, 'Rotativa, pero encierra volúmenes.'], ['Compresor centrífugo', 1, 'Acelera el fluido con un rodete.'], ['Se suele considerar adiabática', 1, 'El fluido pasa muy deprisa.'], ['Compresor scroll', 0, 'Dos espirales encierran el gas.'], ['Da grandes caudales', 1, 'Por la velocidad del fluido.'], ['Puede ser alternativa', 0, 'Las turbomáquinas son siempre rotativas.']] },
  { id: 'mot-t1-d4', tipo: 'relacionar', titulo: 'Cada necesidad, su motor', pregunta: '¿Qué motor encaja mejor?', pares: [['Central nuclear de 1.000 MW', 'Turbina de vapor'], ['Mucha potencia con el mínimo peso', 'Turbina de gas'], ['Electricidad con gas y el mayor rendimiento', 'Ciclo combinado'], ['Camión que va casi siempre a carga parcial', 'Motor diésel'], ['Etapa que tiene que funcionar en el vacío', 'Cohete'], ['Calor residual a 200 ºC', 'Ciclo ORC']] },
  { id: 'mot-t1-d5', tipo: 'relacionar', titulo: 'Rendimientos que se confunden', pregunta: '¿Qué divide cada uno?', pares: [['Térmico en combustión interna', 'Trabajo entre ṁf·Hc'], ['Térmico en combustión externa', 'Trabajo entre calor que recibe el fluido'], ['Global de cogeneración', 'Trabajo más calor útil entre ṁf·Hc'], ['Eléctrico equivalente', 'Trabajo entre combustible menos el de una caldera de referencia'], ['Caldera de recuperación', 'Calor del vapor entre energía del escape']] },
  { id: 'mot-t1-d6', tipo: 'clasificar', titulo: 'Mezcla pobre o rica', categorias: ['Pobre', 'Rica'], items: [['FR = 0,3', 0, 'Menor que 1.'], ['λ = 0,9', 1, 'FR = 1,11.'], ['Sobra oxígeno en el escape', 0, 'Hay más aire del necesario.'], ['Sube mucho el CO', 1, 'Falta oxígeno.'], ['λ = 3', 0, 'FR = 0,33.'], ['F mayor que Fe', 1, 'Más combustible del justo.'], ['El máximo de NOx, en FR = 0,9', 0, 'Es ligeramente pobre.']] },
  { id: 'mot-t1-d7', tipo: 'relacionar', titulo: 'De dónde sale cada emisión', pregunta: '¿Cuál es su origen?', pares: [['CO', 'Falta oxígeno en la combustión'], ['NOx', 'Nitrógeno del aire a mucha temperatura'], ['SO₂', 'Azufre del combustible'], ['O₃', 'NOx y sol en la atmósfera'], ['Partículas', 'Zonas muy calientes sin oxígeno'], ['CO₂', 'Carbono bien quemado']] }
];

TEMA({
  asignatura: 'mot', id: 'mt1', numero: '1', titulo: 'Fundamentos de máquinas y motores térmicos', corto: 'Fundamentos',
  lecciones: L, preguntas: P, problemas, diferenciar,
  tarjetas: K.map(([leccion, a, b], i) => ({ id: 'mot-t1-k' + (i + 1), leccion, a, b: `<p>${b}</p>` })),
  resumen: [
    'Una <b>máquina de fluido</b> intercambia trabajo en un eje con un fluido. Es <b>térmica</b> si la densidad cambia de forma apreciable; si no, hidráulica.',
    'El <b>motor térmico</b> es la planta completa. Convierte la energía de la materia en térmica y esta en mecánica.',
    'Las máquinas térmicas son <b>motoras o generadoras</b>, y <b>volumétricas o turbomáquinas</b>. Las turbomáquinas dan más caudal; las volumétricas, más relación de compresión por etapa.',
    'Los motores se clasifican por ciclo (<b>abierto o cerrado</b>), por combustión (<b>interna o externa</b>) y por salida (<b>eje o reacción</b>). Interna obliga a abierto; cerrado obliga a externa.',
    'Rendimiento térmico: \\( \\eta_t = \\dot W/(\\dot m_f H_c) \\) en combustión interna. En externa, trabajo entre calor recibido.',
    'Potencia en eje: \\( \\dot W = M\\omega \\). Empuje: \\( F = \\dot m (V_s - V_e) \\).',
    '<b>Vapor</b>: más potencia y cualquier combustible. <b>Gas</b>: poco peso y arranque rápido. <b>Combinado</b>: más rendimiento, hasta el 63 %. <b>Alternativo</b>: el mejor a media carga.',
    'Los <b>cohetes</b> llevan su comburente; los <b>aerorreactores</b> usan aire. El turbofán deriva parte del aire. El turbohélice es un motor de eje.',
    '<b>Ciclo combinado</b>: el escape de la turbina de gas produce vapor para otra turbina. <b>Cogeneración</b>: el calor se entrega como calor.',
    'Rendimiento global: \\( (\\dot W_t + \\dot Q_{pi})/(\\dot m_f H_c) \\). Eléctrico equivalente: \\( \\dot W_t/(\\dot m_f H_c - \\dot Q_{pi}/\\eta_c) \\).',
    'Dosado: \\( F = \\dot m_f/\\dot m_a \\), \\( F_R = F/F_e \\) y \\( \\lambda = 1/F_R \\). Es pobre si FR es menor que 1.',
    'El <b>NOx</b> es máximo con FR = 0,9. El <b>CO</b> y los HC suben en mezclas ricas. El CO₂ por kWh baja si sube el rendimiento.'],
  confusiones: [
    '<b>Máquina térmica y motor térmico.</b> La turbina sola es una máquina; la turbina de gas, con compresor y cámara, es un motor.',
    '<b>Turbina de gas y turbina.</b> El nombre del motor coincide con el de una de sus piezas.',
    '<b>Rotativa y turbomáquina.</b> Toda turbomáquina es rotativa, pero un compresor de tornillo es rotativo y volumétrico.',
    '<b>Potencia específica y potencia efectiva.</b> La primera es por kilo de motor. La turbina de gas gana en la primera; la de vapor, en la segunda.',
    '<b>Ciclo combinado y cogeneración.</b> En el primero el calor recuperado da más trabajo; en la segunda se usa como calor.',
    '<b>Caldera de recuperación y caldera de referencia.</b> La de recuperación existe en la planta. La de referencia es imaginaria y solo sale en el rendimiento equivalente.',
    '<b>Dosado absoluto y relativo.</b> El absoluto siempre es pequeño, unas centésimas. Lo que se compara con 1 es el relativo.',
    '<b>Poder calorífico y temperatura de llama.</b> El primero es energía por kilo; la segunda, hasta dónde se calienta la llama.',
    '<b>Contaminante y gas de efecto invernadero.</b> El CO₂ no se cuenta como contaminante: su efecto es global.'],
  definiciones: [
    ['Máquina de fluido', 'La que da o recibe trabajo en un eje a cambio de quitarle o darle energía al fluido que pasa por ella.'],
    ['Máquina térmica', 'Máquina de fluido en la que la densidad cambia de forma apreciable.'],
    ['Motor térmico', 'Conjunto de elementos que obtiene energía mecánica a partir de la energía térmica de un fluido, generada desde una fuente de energía.'],
    ['Máquina volumétrica', 'La que encierra una cantidad de fluido y cambia su volumen. Trabaja por tandas.'],
    ['Turbomáquina', 'Máquina rotativa de flujo continuo que intercambia energía con el fluido mediante álabes en movimiento.'],
    ['Combustión interna', 'La que ocurre en el propio fluido de trabajo.'],
    ['Combustión externa', 'La que calienta el fluido de trabajo a través de una pared.'],
    ['Potencia específica', 'Potencia por unidad de masa del motor.'],
    ['Aerorreactor', 'Motor de reacción que toma el oxígeno del aire.'],
    ['Caldera de recuperación', 'Intercambiador que produce vapor con los gases de escape de otro motor.'],
    ['Cogeneración', 'Producción conjunta de energía mecánica y calor útil.'],
    ['Dosado', 'Cociente entre la masa de combustible y la de aire.'],
    ['Mezcla estequiométrica', 'La que tiene el aire justo para quemar todo el combustible.'],
    ['Deflagración', 'Frente de llama subsónico, con la misma presión a los dos lados.'],
    ['Detonación', 'Frente de llama supersónico, unido a una onda de choque.'],
    ['Poder calorífico inferior', 'Calor que da cada kilo de combustible si el agua de los gases sale como vapor.'],
    ['Temperatura de autoinflamación', 'La que hace que una mezcla arda sin chispa.'],
    ['Contaminante secundario', 'El que se forma en la atmósfera a partir de otros.']]
});
})();
