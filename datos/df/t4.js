/* Dirección Financiera, Tema 4. Lecciones, preguntas y problemas propios a partir de las diapositivas del tema.
   Las empresas y las cifras son inventadas. Los interactivos están en comun4.js y los casos de clase, en privado/t4.js. */
(() => {
const r = String.raw, p = x => x.startsWith('<') ? x : `<p>${x}</p>`;
/* O: pregunta de opciones, con la buena primero (la web las baraja). M: pregunta numérica */
const O = (id, texto, buena, malas, explica, mas = {}) => ({ id, tipo: 'una', correcta: 0, texto, opciones: [buena, ...malas.map(x => x[0])], porque: ['', ...malas.map(x => x[1])], explica: p(explica), ...mas });
const M = (id, texto, valor, unidad, calc, explica, mas = {}) => ({ id, tipo: 'num', texto, valor, unidad, calc, explica: p(explica), ...mas });
const B = { 't4-mapa': 'Leer ratios', 't4-margenes': 'EBITDA y márgenes', 't4-roa': 'Rentabilidad', 't4-roe': 'Rentabilidad', 't4-apalancamiento': 'Apalancamiento', 't4-roic': 'Rentabilidad', 't4-riesgo': 'Apalancamiento', 't4-liquidez': 'Liquidez', 't4-rotacion': 'Rotación', 't4-endeudamiento': 'Endeudamiento', 't4-diagnostico': 'Leer ratios' };
const Q = (leccion, paso, nivel, q) => ({ ...q, leccion, paso: `${leccion}-paso-${paso}`, bloque: B[leccion], nivel, fuente: 'Pregunta propia' });
const K = (n, leccion, a, b) => ({ id: 'df-t4-k' + n, leccion, a, b: p(b) });
/* P: problema por apartados; la solución es una lista de pasos */
const P = (n, leccion, nivel, titulo, texto, pista, ap, pasos) => ({ id: 'df-t4-p' + n, leccion, bloque: B[leccion], titulo, tipo: 'num', nivel, fuente: 'Ejercicio propio', texto, pista, apartados: ap.map(([texto, valor, unidad, calc]) => ({ texto, valor, unidad, calc, ...(unidad === '%' ? { tolAbs: 0.05 } : {}) })), explica: '<ol>' + pasos.map(x => '<li>' + x + '</li>').join('') + '</ol>' });
const c = n => 'df-t4-c' + n;

TEMA({
  asignatura: 'df', id: 't4', numero: '4', titulo: 'Los ratios financieros', corto: 'Ratios',

  lecciones: [
    { id: 't4-mapa', titulo: 'Qué es un ratio y para qué sirve', minutos: 10, bloque: B['t4-mapa'], fuente: 'Diapositivas T4, pp. 2–3',
      objetivo: 'Entender por qué se divide una cifra entre otra y qué pregunta contesta cada familia de ratios.',
      cierre: ['Un ratio compara dos cifras y permite medir empresas de distinto tamaño.', 'Solo dice algo si se compara: con el sector, con otros años o con un objetivo.', 'Cuatro familias: rentabilidad, liquidez, rotación y endeudamiento.'],
      pasos: [
      { id: 't4-mapa-paso-1', titulo: 'Una cifra sola no dice nada', montar: DF4.sector, html: r`
        <p>Un quiosco gana 20.000 € al año. Una cadena de tiendas gana 200.000 €. ¿Cuál es mejor negocio? No lo sabes: falta saber cuánto hizo falta para ganarlos.</p>
        <p>En el quiosco se han invertido 100.000 €. En la cadena, 4 millones. Al dividir lo ganado entre lo invertido, el quiosco sale ganando:</p>
        ${GRAF.barras('Beneficio por cada 100 € invertidos', [['Quiosco', 20, 'n'], ['Cadena', 5, 'n']], { u: '€' })}
        <p>Eso es un <b>ratio</b>: una cifra dividida entre otra con la que tiene relación. Quita el efecto del tamaño y deja comparar.</p>
        <h3>¿Con qué se compara?</h3>
        <p>El resultado de la división tampoco basta. Se compara con tres cosas:</p>
        <table><thead><tr><th>Comparas con</th><th>Averiguas</th></tr></thead><tbody><tr><td>Empresas de su sector</td><td>Si va mejor o peor que las demás</td></tr><tr><td>Los años anteriores</td><td>Si mejora o empeora</td></tr><tr><td>Un valor orientativo</td><td>Si está en una zona razonable</td></tr></tbody></table>
        <p>También sirven para mirar hacia fuera: entender qué hace un competidor o decidir si te fías de un cliente que quiere pagar a 90 días.</p>`,
        confusion: 'Los valores orientativos no son leyes. Un supermercado sano puede tener ratios que serían una alarma en una fábrica.',
        comprueba: [
          O(c(1), 'El ratio de liquidez de una empresa es 1,1. ¿Qué te falta para saber si es preocupante?', 'Compararlo con su sector y con sus otros años', [['Saber cuántos empleados tiene', 'El tamaño ya no cuenta: el ratio lo elimina.'], ['Pasarlo a porcentaje', 'Sería el mismo dato escrito de otra forma.'], ['Nada: por encima de 1 siempre está bien', 'Depende de lo rápido que cobre y venda.']], 'Un ratio se entiende al compararlo. Lo normal en un supermercado puede ser poco en una fábrica.'),
          M(c(2), 'Una cafetería gana 18.000 € con 120.000 € invertidos. ¿Cuánto gana por cada 100 € invertidos?', 15, '€', () => 100 * 18000 / 120000, '18.000 / 120.000 = 0,15. Son 15 € por cada 100 €.')] },
      { id: 't4-mapa-paso-2', titulo: 'Cuatro preguntas, cuatro familias', montar: DF4.familias, html: r`
        <p>Hay decenas de ratios, pero casi todos contestan a una de estas cuatro preguntas:</p>
        <div class="esquema"><div class="tono-n"><b>Rentabilidad</b><strong>¿Gana bastante?</strong><p>Beneficio frente a ventas o inversión.</p></div><div class="tono-c"><b>Liquidez</b><strong>¿Podrá pagar pronto?</strong><p>Activo corriente frente a pasivo corriente.</p></div><div class="tono-a"><b>Rotación</b><strong>¿Aprovecha lo que tiene?</strong><p>Ventas frente a activos.</p></div><div class="tono-p"><b>Endeudamiento</b><strong>¿Debe demasiado?</strong><p>Deudas frente a activo o beneficio.</p></div></div>
        <p>No te aprendas cada fórmula por separado. Pregunta primero <b>qué quieres saber</b> y saldrán el numerador y el denominador.</p>`,
        confusion: 'El balance es una foto de un día y la cuenta de resultados, la película de un año. Un ratio que mezcla las dos cambia según el día de la foto.',
        comprueba: [
          O(c(3), 'Quieres saber si una empresa tiene demasiadas máquinas para lo que vende. ¿Qué familia miras?', 'Rotación', [['Liquidez', 'Habla de pagar pronto, no de aprovechar las máquinas.'], ['Endeudamiento', 'Dice quién las pagó, no si se usan bien.'], ['Rentabilidad', 'Se verá el efecto, pero mezclado con precios y costes.']], 'La rotación divide las ventas entre un activo. Si sale baja, sobra activo o faltan ventas.'),
          O(c(4), 'Un proveedor va a darte 30 días para pagar. ¿Qué ratio tuyo le interesa más?', 'La liquidez', [['La rotación de las máquinas', 'No le dice si tendrás dinero en 30 días.'], ['El margen neto', 'Ganar dinero no asegura tenerlo a tiempo.'], ['La rentabilidad de los socios', 'Le importa a quien ha puesto capital.']], 'Cobrará dentro de un mes. Le importa lo que podrás pagar en ese plazo.')] },
      { id: 't4-mapa-paso-3', titulo: 'Una empresa para todo el tema', html: r`
        <p>En las lecciones siguientes se usa muchas veces esta fábrica de bicicletas. Aquí tienes su balance, en miles de euros. Vuelve a él cuando lo necesites:</p>
        ${GRAF.columnas('Balance de la fábrica de bicicletas', [['Activo: 800', [['No corriente', 480, 'a'], ['Existencias', 150, 'a'], ['Clientes', 120, 'a'], ['Caja', 50, 'c']]], ['Financiación: 800', [['Patrimonio neto', 400, 'n'], ['Deuda a largo', 240, 'p'], ['Pasivo corriente', 160, 'p']]]], { alto: 270 })}
        <p>Del pasivo corriente, 120 se deben a proveedores y 40 al banco. La <b>deuda con coste</b>, la que paga intereses, es 240 + 40 = 280.</p>
        <h3>Lo que gana en un año</h3>
        <p>El impuesto es del 25 %. También en miles de euros:</p>
        ${GRAF.cascada('Resultados de la fábrica de bicicletas', [['Ventas', 1000], ['Coste de ventas', -620], ['Personal y otros', -220], ['Amortización', -60], ['BAII', 0, 'total'], ['Intereses', -20], ['Impuesto', -20], ['Beneficio neto', 0, 'total']], { d: 0, total: 'n' })}`,
        confusion: 'No todo el pasivo cuesta intereses. Los proveedores financian gratis, y algunos ratios los dejan fuera.',
        comprueba: [
          M(c(55), '¿Cuánto suma el activo corriente de la fábrica de bicicletas, en miles de euros?', 320, '', () => 150 + 120 + 50, 'Existencias, clientes y caja: 150 + 120 + 50 = 320.'),
          O(c(56), '¿Qué parte de la financiación de la fábrica no paga intereses, sin contar a los socios?', 'Los 120 de proveedores', [['Todo el pasivo corriente, 160', 'De esos 160, el banco ha puesto 40 y cobra intereses.'], ['La deuda a largo plazo, 240', 'Es un préstamo: paga intereses.'], ['Ninguna: toda deuda paga intereses', 'Los proveedores esperan unas semanas sin cobrar por ello.']], 'Los proveedores dan unas semanas para pagar sin pedir intereses. Es financiación espontánea.')] }] },

    { id: 't4-margenes', titulo: 'Los márgenes: cuánto queda de cada venta', minutos: 13, bloque: B['t4-margenes'], fuente: 'Diapositivas T4, pp. 5–10',
      objetivo: 'Calcular los tres márgenes y decidir si un beneficio es de buena calidad.',
      cierre: ['De explotación: BAII / ventas. Operativo: BAI / ventas. Neto: beneficio neto / ventas.', 'La diferencia entre un margen y el siguiente dice quién se lleva el dinero.', 'Un beneficio es bueno si nace del negocio y se repite.'],
      pasos: [
      { id: 't4-margenes-paso-1', titulo: 'Tres márgenes, tres escalones', montar: DF4.margenes, html: r`
        <p>Un margen dice cuánto queda de cada 100 € vendidos. Como en la cuenta de resultados hay varios beneficios, hay varios márgenes:</p>
        <table><thead><tr><th>Margen</th><th>Fórmula</th><th>Bicicletas</th></tr></thead><tbody><tr><td>De explotación</td><td>BAII / ventas</td><td>100 / 1.000 = 10 %</td></tr><tr><td>Operativo</td><td>BAI / ventas</td><td>80 / 1.000 = 8 %</td></tr><tr><td>Neto</td><td>Beneficio neto / ventas</td><td>60 / 1.000 = 6 %</td></tr></tbody></table>
        <p>Entre el primero y el segundo están los intereses. Entre el segundo y el tercero, el impuesto.</p>
        ${GRAF.cascada('De cada 100 € de bicicletas vendidas', [['Ventas', 100], ['Costes de explotación', -90], ['Intereses', -2], ['Impuesto', -2], ['Beneficio neto', 0, 'total']], { u: '€', total: 'n' })}
        <p>También se usa mucho EBITDA / ventas, el que publican las empresas. Va un escalón antes, porque no resta la amortización. Aquí es 160 / 1.000 = 16 %.</p>`,
        confusion: 'En la asignatura, el margen operativo usa el BAI. En muchos libros y noticias, «margen operativo» es BAII / ventas. Mira siempre qué beneficio hay arriba.',
        comprueba: [
          M(c(5), 'Una imprenta vende 400.000 €. Su BAII es de 48.000 €, paga 8.000 € de intereses y 10.000 € de impuesto. ¿Cuál es su margen neto?', 7.5, '%', () => 100 * (48000 - 8000 - 10000) / 400000, 'Beneficio neto: 48.000 − 8.000 − 10.000 = 30.000 €. Entre 400.000 €: 7,5 %. Si te sale 12 %, has usado el BAII.', { tolAbs: 0.05 }),
          O(c(6), 'El margen de explotación no cambia y el margen BAI / ventas baja. ¿Qué ha pasado?', 'Paga más intereses', [['Han subido los costes de fabricar', 'Bajaría también el margen de explotación.'], ['Ha subido el impuesto', 'Afecta al margen neto, un escalón más abajo.'], ['Amortiza más', 'La amortización se resta antes del BAII.']], 'Entre el BAII y el BAI solo está el resultado financiero.')] },
      { id: 't4-margenes-paso-2', titulo: '¿De dónde sale el beneficio?', montar: DF4.calidad, html: r`
        <p>Dos empresas tienen el mismo margen neto, un 6 %. ¿Son igual de buenas? Mira los escalones de arriba:</p>
        <table><thead><tr><th>Margen</th><th>Empresa A</th><th>Empresa B</th></tr></thead><tbody><tr><td>BAII / ventas</td><td>11 %</td><td>−4 %</td></tr><tr><td>BAI / ventas, sin extraordinarios</td><td>8 %</td><td>−7 %</td></tr><tr><td>Neto</td><td>6 %</td><td>6 %</td></tr></tbody></table>
        <p>A gana con lo que hace cada día. B pierde trabajando y se salva porque este año ha vendido un edificio. El año que viene ya no tendrá edificio que vender.</p>
        <p>Por eso se habla de la <b>calidad</b> del beneficio. Es buena si se cumplen dos cosas:</p>
        <div class="esquema"><div class="tono-n"><b>Origen</b><strong>Viene del negocio</strong><p>El margen de explotación es positivo y suficiente.</p></div><div class="tono-n"><b>Duración</b><strong>Se repite</strong><p>Se mantiene de un año a otro.</p></div></div>
        <p>En una empresa que no es un banco, lo normal es que los intereses resten un poco. Si suman, pregunta de dónde sale ese dinero.</p>`,
        confusion: 'Un margen neto alto no prueba que el negocio vaya bien. Puede venir de vender lo que la empresa tenía.',
        comprueba: [
          O(c(7), 'Una naviera tiene un BAII negativo y un beneficio neto positivo. ¿Qué es lo más probable?', 'Ha vendido algún activo con ganancia', [['Ha amortizado muy poco', 'Eso mejoraría el BAII, y es negativo.'], ['Ha pagado muchos intereses', 'Empeoraría aún más el resultado.'], ['Ha vendido más barato a más clientes', 'Se vería en el BAII.']], 'Algo ajeno al negocio de cada día ha tapado la pérdida. Vender un barco es un ejemplo.'),
          O(c(8), '¿Qué beneficio tiene mejor calidad?', 'El que da el negocio cada año', [['El más alto de los últimos diez años', 'Puede ser fruto de una sola operación.'], ['El que viene de vender una filial', 'Esa filial ya no volverá a venderse.'], ['El que sube al cambiar un criterio contable', 'No ha entrado más dinero ni se vende mejor.']], 'Interesa lo que se puede repetir. Un golpe de suerte no dice nada del año siguiente.')] },
      { id: 't4-margenes-paso-3', titulo: 'Compararse con el sector', html: r`
        <p>Una fábrica de helados logra 18 € de EBITDA por cada 100 € vendidos. Sus tres competidoras hacen esto:</p>
        ${GRAF.barras('EBITDA por cada 100 € vendidos', [['Tu fábrica', 18, 'n'], ['Competidora 1', 10, 'x'], ['Competidora 2', 15, 'x'], ['Competidora 3', 14, 'x'], ['Media del sector', 13, 'x']], { u: '€' })}
        <p>Gana 5 € más que la media por cada 100. Puede ser que venda más caro porque su marca lo permite, que gaste menos o que venda productos distintos.</p>
        <p>El margen no dice cuál de las tres es. Señala dónde mirar.</p>
        <h3>Tres cosas antes de sacar conclusiones</h3>
        <ul><li>¿Están las dos en el mismo negocio? Un hotel que es dueño del edificio y otro que lo alquila no tienen el mismo EBITDA.</li><li>¿Es un año normal? Una sola cifra buena puede ser casualidad.</li><li>¿Se ha calculado igual? Cada empresa puede llegar a su EBITDA de una forma.</li></ul>
        <p>Y un margen mayor no siempre significa ganar más. Con 10 € por venta y mil ventas se gana más que con 30 € y cien ventas. Eso lo cuenta la rotación, en la lección siguiente.</p>`,
        confusion: 'Tener más margen que la competencia no es lo mismo que ganar más dinero. Falta saber cuánto vende cada una.',
        comprueba: [
          O(c(9), 'Tu margen de EBITDA es del 18 % y el de tu sector, del 13 %. ¿Qué sabes seguro?', 'Que de cada 100 € vendidos te quedan 5 € más', [['Que ganas más dinero que tus competidoras', 'Falta saber cuánto vende cada una.'], ['Que vendes más caro', 'También podría ser que gastes menos.'], ['Que tienes menos deudas', 'El EBITDA se calcula antes de los intereses.']], 'El margen compara con las ventas. El motivo y el dinero total hay que buscarlos aparte.'),
          M(c(10), 'Una empresa vende 250.000 € con un margen de EBITDA del 16 %. Su sector está en el 12 %. ¿Cuántos euros de EBITDA gana por encima de lo que daría la media?', 10000, '€', () => 250000 * (0.16 - 0.12), '250.000 × (16 % − 12 %) = 10.000 €.')] }] },

    { id: 't4-roa', titulo: 'ROA: lo que rinde el negocio', minutos: 14, bloque: B['t4-roa'], fuente: 'Diapositivas T4, pp. 11–20',
      objetivo: 'Calcular la rentabilidad económica, partirla en margen y rotación y saber cómo mejorarla.',
      cierre: ['ROA = BAII / activo total. No mira quién paga las inversiones.', 'ROA = margen × rotación.', 'Se mejora vendiendo más, gastando menos o usando menos activo.'],
      pasos: [
      { id: 't4-roa-paso-1', titulo: 'La rentabilidad económica', html: r`
        <p>La fábrica de bicicletas tiene 800.000 € metidos en naves, máquinas, almacén, clientes y caja. Con eso logra 100.000 € de BAII. ¿Es mucho o poco? Se divide:</p>
        \[ ROA = \frac{\text{BAII}}{\text{Activo total}} = \frac{100}{800} = 12{,}5\ \% \]
        <p>Cada 100 € invertidos en la empresa dan 12,50 € al año. Se llama <b>rentabilidad económica</b>, y también verás las siglas RE, ROA o ROI.</p>
        <h3>¿Por qué el BAII?</h3>
        <p>Porque mide el negocio, sin que importe cómo se ha pagado. Piensa en dos fábricas iguales, una con préstamo y otra sin él. Producen y venden lo mismo, así que su ROA debe ser la misma:</p>
        ${GRAF.barras('Dos fábricas iguales, de 800.000 €', [['BAII, sin préstamo', 100000, 'n'], ['BAII, con préstamo', 100000, 'n'], ['B.º neto, sin préstamo', 75000, 'x'], ['B.º neto, con préstamo', 60000, 'x']], { u: '€', d: 0 })}
        <p>Si usaras el beneficio neto, la del préstamo parecería peor fábrica. No lo es: solo reparte lo que gana con un banco.</p>`,
        confusion: 'Muchas publicaciones calculan el ROA con el beneficio neto. Hazlo así solo para compararte con datos ya publicados de esa forma. Si no te dicen nada, usa el BAII.',
        comprueba: [
          M(c(11), 'Una granja tiene un activo de 350.000 €. Su BAII es de 42.000 €, sus intereses de 6.000 € y su beneficio neto de 27.000 €. ¿Cuál es su ROA?', 12, '%', () => 100 * 42000 / 350000, '42.000 / 350.000 = 12 %. Si te sale 7,7 %, has usado el beneficio neto.', { tolAbs: 0.05 }),
          O(c(12), 'Una empresa cambia un préstamo caro por otro más barato, del mismo importe. ¿Qué pasa con su ROA?', 'No cambia', [['Sube, porque paga menos intereses', 'Los intereses se restan después del BAII.'], ['Baja, porque la deuda es la misma', 'Ni la deuda ni sus intereses entran en el ROA.'], ['Sube solo si también baja el impuesto', 'El impuesto tampoco entra.']], 'Ni el BAII ni el activo cambian. Quien lo nota es la rentabilidad de los socios.')] },
      { id: 't4-roa-paso-2', titulo: 'Margen por rotación', montar: DF4.margenRotacion, html: r`
        <p>Un supermercado gana 3 € de cada 100 que vende. Una joyería, 24. Y pueden tener la misma rentabilidad. ¿Cómo? El supermercado vende su mercancía muchas veces al año, y la joyería, muy pocas.</p>
        <p>Si multiplicas y divides por las ventas, el ROA se parte en dos:</p>
        \[ \frac{\text{BAII}}{\text{Activo}} = \frac{\text{BAII}}{\text{Ventas}} \cdot \frac{\text{Ventas}}{\text{Activo}} \]
        <p class="formula"><span>ROA = margen × rotación</span></p>
        <p>El margen dice cuánto ganas en cada venta. La <b>rotación</b> dice cuántos euros vendes al año por cada euro invertido.</p>
        <table><thead><tr><th>Negocio</th><th>Margen</th><th>Rotación</th><th>ROA</th></tr></thead><tbody><tr><td>Supermercado</td><td>3 %</td><td>4</td><td>12 %</td></tr><tr><td>Joyería</td><td>24 %</td><td>0,5</td><td>12 %</td></tr><tr><td>Bicicletas</td><td>10 %</td><td>1,25</td><td>12,5 %</td></tr></tbody></table>
        <p>La rotación también se puede contar en días: 365 / 1,25 = 292 días para vender por un importe igual a todo el activo.</p>`,
        confusion: 'La rotación se mide en veces, no en porcentaje. Un 1,25 significa 1,25 € de ventas por cada euro de activo.',
        comprueba: [
          M(c(13), 'Un hotel tiene un margen de explotación del 15 % y vende 0,6 € por cada euro de activo. ¿Cuál es su ROA?', 9, '%', () => 15 * 0.6, 'ROA es margen por rotación: 15 % × 0,6 = 9 %.', { tolAbs: 0.05 }),
          O(c(14), 'Una tienda baja los precios. Su margen pasa del 10 al 8 % y su rotación, de 1,5 a 2. ¿Ha acertado?', 'Sí: su ROA sube del 15 al 16 %', [['No: gana menos en cada venta', 'Es cierto, pero vende bastante más con lo mismo.'], ['No: su ROA baja del 15 al 12 %', 'Multiplica el margen nuevo por la rotación antigua.'], ['Da igual: su ROA no cambia', 'Compara los productos: 10 × 1,5 y 8 × 2.']], 'Antes: 10 × 1,5 = 15 %. Después: 8 × 2 = 16 %. Lo que pierde en margen lo recupera en ventas.', { cuenta: () => [15, 16] })] },
      { id: 't4-roa-paso-3', titulo: 'El árbol: dónde tocar para mejorar', montar: DF4.arbol, html: r`
        <p>Cada mitad del ROA se puede seguir abriendo hasta llegar a cosas que alguien puede cambiar el lunes:</p>
        ${DF4.arbolSvg({ V: 1000000, C: 900000, AC: 320000, AF: 480000 })}
        <p>La rama verde y rosa es el margen: vender más caro o más cantidad, y gastar menos en fabricar, vender y administrar. La rama azul es la rotación: conseguir las mismas ventas con menos activo.</p>
        <table><thead><tr><th>Quieres subir</th><th>Puedes</th></tr></thead><tbody><tr><td>El margen</td><td>Subir precios, negociar compras, recortar gastos comerciales o de administración</td></tr><tr><td>La rotación, por el corriente</td><td>Tener menos almacén, cobrar antes, no guardar caja de más</td></tr><tr><td>La rotación, por el no corriente</td><td>Vender naves sin uso, alquilar, usar las máquinas más horas</td></tr></tbody></table>
        <p>Las ramas se tocan entre sí. Recortar el almacén sube la rotación, pero si te quedas sin producto pierdes ventas.</p>`,
        confusion: 'Amortizar reduce el activo cada año, así que el ROA puede subir solo porque las máquinas son viejas, sin que el negocio mejore.',
        comprueba: [
          O(c(15), '¿Qué medida mejora la rotación sin tocar el margen?', 'Vender una nave que no se usa', [['Subir los precios un 5 %', 'Cambia lo que se gana en cada venta: es el margen.'], ['Comprar la materia prima más barata', 'Baja el coste: mejora el margen.'], ['Despedir a un comercial', 'Baja un gasto: es el margen.']], 'Al vender lo que no se usa baja el activo, y con él el denominador.'),
          M(c(16), 'La fábrica de bicicletas logra las mismas ventas y el mismo BAII, 100.000 €, con 50.000 € menos de almacén, y los usa para pagar deudas. Su activo era de 800.000 €. ¿Cuál es su nuevo ROA?', 13.33, '%', () => 100 * 100 / 750, '100 / 750 = 13,33 %. Ha subido desde el 12,5 % sin vender ni un euro más.', { tolAbs: 0.05 })] }] },

    { id: 't4-roe', titulo: 'ROE: lo que ganan los socios', minutos: 10, bloque: B['t4-roe'], fuente: 'Diapositivas T4, pp. 11, 13, 21 y 22',
      objetivo: 'Calcular la rentabilidad financiera y distinguirla de la económica.',
      cierre: ['ROE = beneficio neto / fondos propios.', 'ROA mira el negocio; ROE, el dinero de los socios.', 'Di siempre qué patrimonio neto has usado.'],
      pasos: [
      { id: 't4-roe-paso-1', titulo: 'La rentabilidad financiera', montar: DF4.dosMiradas, html: r`
        <p>Los socios de la fábrica de bicicletas tienen allí 400.000 €. Los otros 400.000 € son de bancos y proveedores. ¿Cuánto les rinde a ellos? Hay que usar lo que les queda después de pagar a todos los demás:</p>
        \[ ROE = \frac{\text{Beneficio neto}}{\text{Fondos propios}} = \frac{60}{400} = 15\ \% \]
        <p>Es la <b>rentabilidad financiera</b>, RF o ROE. Un socio la compara con lo que ganaría poniendo su dinero en otro sitio con un riesgo parecido.</p>
        <h3>En qué se diferencia del ROA</h3>
        <table><thead><tr><th></th><th>ROA</th><th>ROE</th></tr></thead><tbody><tr><td>Arriba</td><td>BAII</td><td>Beneficio neto</td></tr><tr><td>Abajo</td><td>Todo el activo</td><td>Fondos propios</td></tr><tr><td>Pregunta</td><td>¿Es bueno el negocio?</td><td>¿Les compensa a los socios?</td></tr><tr><td>¿Mira la deuda?</td><td>No</td><td>Sí</td></tr></tbody></table>
        <p>En los dos, arriba y abajo hablan de lo mismo. El BAII se reparte entre todos los que han puesto dinero; el beneficio neto es solo de los socios.</p>`,
        confusion: 'Dividir el BAII entre los fondos propios, o el beneficio neto entre el activo, mezcla las dos ideas.',
        comprueba: [
          M(c(17), 'Una clínica tiene un activo de 900.000 € y unas deudas de 540.000 €. Su beneficio neto es de 45.000 €. ¿Cuál es su ROE?', 12.5, '%', () => 100 * 45 / (900 - 540), 'Fondos propios: 900.000 − 540.000 = 360.000 €. ROE: 45 / 360 = 12,5 %. Si te sale 5 %, has dividido entre el activo.', { tolAbs: 0.05 }),
          O(c(18), 'El ROA de una empresa no cambia y su ROE baja. ¿Qué lo explica?', 'Paga más intereses por la misma deuda', [['Ha subido el precio de la materia prima', 'Bajaría el BAII, y con él el ROA.'], ['Tiene más almacén para vender lo mismo', 'Subiría el activo y bajaría el ROA.'], ['Vende menos con las mismas máquinas', 'Bajaría la rotación y con ella el ROA.']], 'El negocio rinde igual. Lo que cambia está entre el BAII y el beneficio neto: intereses o impuesto.')] },
      { id: 't4-roe-paso-2', titulo: 'Un mismo nombre, varias cuentas', montar: DF4.roeDef, html: r`
        <p>Dos personas calculan el ROE de la misma empresa y les sale 15 % y 17,6 %. Ninguna se ha equivocado al dividir. Han puesto cosas distintas debajo.</p>
        <p>El patrimonio neto del cierre ya incluye el beneficio del año. Hay quien lo deja dentro y hay quien lo quita, porque ese dinero no estaba al empezar:</p>
        <table><thead><tr><th>Debajo se pone</th><th>Bicicletas</th><th>ROE</th></tr></thead><tbody><tr><td>Todo el patrimonio neto del cierre</td><td>60 / 400</td><td>15 %</td></tr><tr><td>Capital y reservas, sin el beneficio del año</td><td>60 / 340</td><td>17,6 %</td></tr></tbody></table>
        <p>En la asignatura verás las dos. La definición habla de fondos propios. En algunos balances el beneficio sale en una línea aparte, y entonces a veces se divide solo entre el capital y las reservas.</p>
        <h3>Qué hacer en un ejercicio</h3>
        <ul><li>Si te dan un solo dato de patrimonio neto o «no exigible», úsalo.</li><li>Si el beneficio está en otra línea, escribe qué has puesto debajo antes de dividir.</li><li>En un test, mira si las opciones distinguen los dos casos.</li></ul>
        <p>Para comparar dos años o dos empresas da casi igual cuál elijas, pero tiene que ser siempre la misma.</p>`,
        confusion: 'Fondos propios y patrimonio neto se usan aquí como si fueran lo mismo. En rigor, el patrimonio neto suma además subvenciones y ajustes por cambios de valor.',
        comprueba: [
          M(c(19), 'Un balance muestra capital y reservas de 200.000 €, beneficio del año de 20.000 € y deudas de 180.000 €. Calcula el ROE con todo el patrimonio neto del cierre.', 9.09, '%', () => 100 * 20 / 220, '20.000 / (200.000 + 20.000) = 9,09 %. Sin el beneficio del año saldría el 10 %.', { tolAbs: 0.05 }),
          O(c(20), 'Comparas tu ROE con el de una competidora y el suyo es un punto mayor. ¿Qué compruebas antes?', 'Que los dos se han calculado igual', [['Que las dos tienen el mismo activo', 'El ratio ya quita el efecto del tamaño.'], ['Que las dos tienen el mismo capital social', 'No hace falta: se divide precisamente por eso.'], ['Nada: un ROE mayor siempre es mejor', 'Puede venir de otra fórmula o de más deuda.']], 'Un punto puede deberse solo a contar o no el beneficio del año.')] }] },

    { id: 't4-apalancamiento', titulo: 'Apalancamiento: cuándo ayuda la deuda', minutos: 16, bloque: B['t4-apalancamiento'], fuente: 'Diapositivas T4, pp. 21–24',
      objetivo: 'Entender por qué pedir prestado puede subir o hundir la rentabilidad de los socios.',
      cierre: ['La deuda ayuda si el negocio rinde más de lo que ella cuesta.', 'ROE = [ROA + (ROA − i) · P / FP] · (1 − t).', 'Positivo: ROE > ROA. Negativo: ROE < ROA. Pero el impuesto también empuja la ROE hacia abajo.'],
      pasos: [
      { id: 't4-apalancamiento-paso-1', titulo: 'El efecto palanca', montar: DF4.reparto, html: r`
        <p>Encuentras una máquina de helados de 100.000 € que rinde 12.000 € al año, un 12 %. Si la pagas entera, ganas un 12 %.</p>
        <p>Ahora pon la mitad y pide 50.000 € al 6 %. El banco se lleva 3.000 € y a ti te quedan 9.000 €. Pero solo has puesto 50.000 €: ganas un 18 %.</p>
        ${GRAF.barras('Lo que rinde cada euro tuyo', [['Pagas todo', 12, 'n'], ['Pides la mitad al 6 %', 18, 'n'], ['Pides la mitad al 15 %', 9, 'g']], { u: '%' })}
        <p>El dinero del banco rinde un 12 % dentro del negocio y cuesta un 6 %. Los seis puntos de diferencia son para ti. Usar deuda para mover más inversión se llama <b>apalancamiento</b>, porque funciona como una palanca.</p>
        <p>La palanca también va al revés. Si el banco cobrara un 15 %, tendrías que poner de tu parte lo que falta y acabarías con un 9 %.</p>`,
        confusion: 'Con deuda no se gana más dinero en total: 9.000 € son menos que 12.000 €. Se gana más por cada euro propio.',
        comprueba: [
          M(c(21), 'Un puesto de 40.000 € rinde un 15 % al año. Lo pagas con 10.000 € tuyos y 30.000 € prestados al 5 %. ¿Qué rentabilidad obtienes, sin impuestos?', 45, '%', () => 100 * (6000 - 1500) / 10000, 'Rinde 6.000 €. El banco se lleva 1.500 €. Quedan 4.500 € para tus 10.000 €: un 45 %.', { tolAbs: 0.1 }),
          O(c(22), '¿Cuándo aumenta la deuda la rentabilidad de los socios?', 'Cuando el negocio rinde más de lo que cuesta la deuda', [['Siempre que la empresa tenga beneficios', 'Puede tener beneficios y pagar una deuda más cara que lo que rinde.'], ['Cuando la deuda es a largo plazo', 'El plazo no decide: decide el coste.'], ['Cuando la deuda es menor que los fondos propios', 'La proporción hace más fuerte el efecto, pero no dice si es bueno o malo.']], 'La diferencia entre lo que rinde y lo que cuesta se la quedan los socios.')] },
      { id: 't4-apalancamiento-paso-2', titulo: 'La fórmula que une ROA y ROE', html: r`
        <p>Lo de la máquina de helados se escribe en una sola línea:</p>
        \[ ROE = \left[ ROA + (ROA - i)\,\frac{P}{FP} \right] (1 - t) \]
        <table><thead><tr><th>Símbolo</th><th>Qué es</th><th>Bicicletas</th></tr></thead><tbody><tr><td>i</td><td>Coste medio del pasivo: intereses / pasivo</td><td>20 / 400 = 5 %</td></tr><tr><td>P / FP</td><td>Euros de deuda por cada euro propio</td><td>400 / 400 = 1</td></tr><tr><td>t</td><td>Impuesto</td><td>25 %</td></tr></tbody></table>
        <p>Se lee por partes. Los socios reciben lo que rinde su dinero, el ROA. Además, se quedan con la diferencia entre lo que rinde y lo que cuesta cada euro prestado. Al final, Hacienda se lleva su parte.</p>
        <h3>Con la fábrica de bicicletas</h3>
        <p>Se sustituye y sale lo mismo que al dividir el beneficio neto entre los fondos propios:</p>
        \[ 12{,}5 + (12{,}5 - 5) \cdot 1 = 20 \]
        \[ ROE = 20 \cdot 0{,}75 = 15\ \% \]
        ${GRAF.cascada('De la ROA a la ROE, en puntos', [['ROA', 12.5], ['Palanca', 7.5], ['Impuesto', -5], ['ROE', 0, 'total']], { u: '%', total: 'n' })}
        <p>La fórmula enseña cuatro caminos para subir la ROE: más margen, más rotación, más palanca o menos impuesto. Los dos primeros están dentro del ROA.</p>`,
        confusion: 'Si P es todo el pasivo, i es el coste medio de todo el pasivo, con los proveedores incluidos. No uses el tipo del préstamo: aquí es un 7,1 % y daría un resultado falso.',
        comprueba: [
          M(c(23), 'Una empresa tiene un ROA del 10 %, un coste medio de la deuda del 4 %, 1,5 € de deuda por cada euro propio y un impuesto del 25 %. ¿Cuál es su ROE?', 14.25, '%', () => (10 + (10 - 4) * 1.5) * 0.75, '[10 + 6 × 1,5] × 0,75 = 19 × 0,75 = 14,25 %. Si te sale 19 %, has olvidado el impuesto.', { tolAbs: 0.05 }),
          M(c(24), 'Una empresa debe 200.000 € al banco y 100.000 € a proveedores, que no cobran intereses. Paga 12.000 € de intereses. ¿Qué coste medio del pasivo usas en la fórmula si P es todo el pasivo?', 4, '%', () => 100 * 12000 / 300000, '12.000 / 300.000 = 4 %. El 6 % es el coste de la deuda del banco sola.', { tolAbs: 0.05 })] },
      { id: 't4-apalancamiento-paso-3', titulo: 'Positivo, negativo y el papel del impuesto', montar: DF4.palanca, html: r`
        <p>En la asignatura se clasifica comparando los dos ratios:</p>
        <div class="esquema"><div class="tono-n"><b>Positivo</b><strong>ROE > ROA</strong><p>La deuda cuesta menos de lo que rinde el negocio.</p></div><div class="tono-g"><b>Negativo</b><strong>ROE &lt; ROA</strong><p>La deuda cuesta más de lo que rinde.</p></div><div class="tono-x"><b>Nulo</b><strong>ROE = ROA</strong><p>No hay deuda.</p></div></div>
        <p>Es una regla rápida, y funciona sin problemas si no hay impuestos. Con impuestos hay que mirar un poco más, porque el BAII se mide antes de Hacienda y el beneficio neto, después.</p>
        <h3>Un caso en el que la regla rápida engaña</h3>
        <p>Una empresa tiene un ROA del 10 %, deuda al 8 %, un euro de deuda por cada euro propio y un impuesto del 25 %:</p>
        ${GRAF.barras('Rentabilidad', [['ROA', 10, 'x'], ['ROE sin deuda', 7.5, 'n'], ['ROE con deuda', 9, 'n']], { u: '%' })}
        <p>La ROE, 9 %, es menor que el ROA. Por la regla rápida, el apalancamiento sería negativo. Pero sin deuda los socios ganarían solo un 7,5 %: la deuda les ha ayudado.</p>
        <p>Para saber si la deuda ayuda, compara <b>el ROA con su coste i</b>. Para clasificar como en la asignatura, compara <b>ROE con ROA</b>. Si no coinciden, el motivo es el impuesto.</p>`,
        confusion: 'Sin deuda, ROE y ROA solo son iguales si no se pagan impuestos. Con un impuesto del 25 %, la ROE es tres cuartas partes del ROA.',
        comprueba: [
          O(c(25), 'Una empresa tiene un ROA del 9 % y una ROE del 13 %. ¿Cómo es su apalancamiento?', 'Positivo: la deuda favorece a los socios', [['Negativo: la deuda perjudica a los socios', 'Lo sería si la ROE quedara por debajo.'], ['Nulo: no tiene deuda', 'Sin deuda la ROE no podría superar al ROA.'], ['No se puede saber sin el impuesto', 'Si la ROE supera al ROA incluso después del impuesto, la palanca es positiva seguro.']], 'La ROE supera al ROA. Eso solo ocurre si la deuda cuesta menos de lo que rinde el negocio.'),
          O(c(26), 'El ROA es del 7 % y la deuda cuesta un 9 %. La empresa pide más deuda igual de cara. ¿Qué pasa con su ROE?', 'Baja', [['Sube, porque hay menos fondos propios', 'Cada euro prestado rinde un 7 % y cuesta un 9 %.'], ['No cambia, porque el ROA es el mismo', 'La ROE depende también de cuánta deuda hay.'], ['Sube, porque los intereses ahorran impuesto', 'Ahorran una parte, pero se paga más de lo que se gana.']], 'ROA − i es negativo. Cuanta más deuda, más resta.')] }] },

    { id: 't4-roic', titulo: 'ROIC: ¿rinde más de lo que cuesta?', minutos: 8, bloque: B['t4-roic'], fuente: 'Diapositivas T4, pp. 11 y 25',
      objetivo: 'Calcular el ROIC y compararlo con lo que cuesta el dinero.',
      cierre: ['NOPAT = BAII · (1 − t).', 'ROIC = NOPAT / (fondos propios + deuda con coste).', 'Se crea valor si el ROIC supera al coste de la financiación.'],
      pasos: [
      { id: 't4-roic-paso-1', titulo: 'El rendimiento del capital invertido', montar: DF4.roic, html: r`
        <p>Socios y bancos han puesto dinero en la fábrica de bicicletas y esperan algo a cambio. Los proveedores también financian, pero no cobran por ello. ¿Cuánto rinde solo el dinero que pide rentabilidad? Eso mide el <b>ROIC</b>.</p>
        <p>Arriba va lo que gana el negocio después de impuestos, como si no hubiera deuda. Se llama <b>NOPAT</b>:</p>
        \[ NOPAT = \text{BAII} \cdot (1 - t) = 100 \cdot 0{,}75 = 75 \]
        <p>Abajo, el dinero de los socios y la deuda que paga intereses:</p>
        \[ ROIC = \frac{NOPAT}{\text{Fondos propios} + \text{deuda con coste}} \]
        \[ ROIC = \frac{75}{400 + 280} = 11{,}0\ \% \]
        ${GRAF.partido('Quién pone los 800 del activo', [['Fondos propios', 400, 'n'], ['Deuda con coste', 280, 'p'], ['Proveedores', 120, 'x']], {})}
        <h3>Con qué se compara</h3>
        <p>Con lo que cuesta ese dinero. Si bancos y socios piden de media un 8 %, la fábrica rinde 3 puntos más: <b>crea valor</b>. Si pidieran un 12 %, tendría beneficios y aun así estaría rindiendo menos de lo que le exigen.</p>
        <p>Cómo se calcula ese coste medio es el Tema 6.</p>`,
        confusion: 'El impuesto del NOPAT se calcula sobre el BAII. No uses el impuesto que sale en la cuenta de resultados, porque ese ya descuenta los intereses.',
        comprueba: [
          M(c(27), 'Un gimnasio tiene un BAII de 80.000 € y un impuesto del 25 %. Sus fondos propios son 300.000 €, debe 200.000 € al banco y 50.000 € a proveedores. ¿Cuál es su ROIC?', 12, '%', () => 100 * 80 * 0.75 / 500, 'NOPAT: 60.000 €. Capital invertido: 500.000 €, sin los proveedores. ROIC: 12 %. Si te sale 10,9 %, los has incluido.', { tolAbs: 0.05 }),
          O(c(28), 'Una empresa tiene un beneficio neto positivo y un ROIC del 5 %. Su financiación cuesta un 9 %. ¿Qué significa?', 'Que rinde menos de lo que piden quienes ponen el dinero', [['Que está perdiendo dinero', 'Tiene beneficio neto positivo.'], ['Que debe pedir más deuda', 'El problema es lo que rinde el negocio.'], ['Que su liquidez es mala', 'El ROIC no habla de pagos próximos.']], 'Gana, pero ese dinero rendiría más en otro sitio con el mismo riesgo.')] }] },

    { id: 't4-riesgo', titulo: 'El riesgo de la deuda', minutos: 15, bloque: B['t4-riesgo'], fuente: 'Diapositivas T4, pp. 26–32',
      objetivo: 'Ver qué hace la deuda con los socios en los años buenos y en los malos.',
      cierre: ['La deuda baja el beneficio total y puede subir el beneficio por acción.', 'Hace mejores los años buenos y peores los malos.', 'A partir de cierto punto, el riesgo de no poder pagar quita valor.'],
      pasos: [
      { id: 't4-riesgo-paso-1', titulo: 'Menos beneficio, pero entre menos socios', html: r`
        <p>Una empresa de 100.000 € de activo no tiene deudas. Sus 10.000 acciones valen 10 € cada una. Pide 50.000 € al 8 % y con ellos <b>recompra la mitad de las acciones</b>. El negocio no cambia: sigue dando un BAII de 14.000 €.</p>
        <table><thead><tr><th></th><th>Sin deuda</th><th>Con deuda</th></tr></thead><tbody><tr><td>BAII</td><td>14.000</td><td>14.000</td></tr><tr><td>Intereses</td><td>0</td><td>4.000</td></tr><tr><td>Beneficio neto (25 %)</td><td>10.500</td><td>7.500</td></tr><tr><td>Acciones</td><td>10.000</td><td>5.000</td></tr><tr><td>Beneficio por acción</td><td>1,05 €</td><td>1,50 €</td></tr><tr><td>ROE</td><td>10,5 %</td><td>15 %</td></tr></tbody></table>
        <p>El beneficio neto baja, porque hay que pagar al banco. Pero se reparte entre la mitad de acciones, y a cada una le toca más. Ese reparto es el <b>beneficio por acción</b>, o BPA:</p>
        <p class="formula"><span>BPA = beneficio neto / número de acciones</span></p>
        <p>Cuando oigas que la deuda «mejora los resultados», piensa en esto: mejora el BPA y la ROE, no el beneficio de la empresa.</p>`,
        confusion: 'La comparación solo vale si la deuda no cambia el negocio ni su riesgo, y si el dinero se usa para recomprar acciones.',
        comprueba: [
          M(c(29), 'Una empresa tiene un BAII de 30.000 €, paga 6.000 € de intereses y un impuesto del 25 %. Hay 12.000 acciones. ¿Cuál es su BPA?', 1.5, '€', () => (30000 - 6000) * 0.75 / 12000, 'Beneficio neto: 24.000 × 0,75 = 18.000 €. Entre 12.000 acciones: 1,50 €.'),
          O(c(30), 'Una empresa pide un préstamo y recompra acciones. Su BAII no cambia. ¿Qué le pasa seguro a su beneficio neto?', 'Baja, por los intereses', [['Sube, porque hay menos acciones', 'Puede subir el beneficio por acción, no el total.'], ['No cambia, porque el BAII es el mismo', 'Entre el BAII y el neto están los intereses.'], ['Sube, porque paga menos impuesto', 'Ahorra solo una parte de lo que paga de intereses.']], 'Los intereses se restan. El ahorro en el impuesto compensa solo una parte.')] },
      { id: 't4-riesgo-paso-2', titulo: 'Años buenos y años malos', montar: DF4.escenarios, html: r`
        <p>Hasta ahora el año ha sido bueno. ¿Y si no lo es? Es la misma empresa, con tres años posibles:</p>
        <table><thead><tr><th>BAII</th><th>ROE sin deuda</th><th>ROE con deuda</th></tr></thead><tbody><tr><td>4.000 € (malo)</td><td>3 %</td><td>0 %</td></tr><tr><td>8.000 € (normal)</td><td>6 %</td><td>6 %</td></tr><tr><td>14.000 € (bueno)</td><td>10,5 %</td><td>15 %</td></tr></tbody></table>
        ${GRAF.barras('Distancia entre el año malo y el bueno', [['Sin deuda', 7.5, 'n'], ['Con deuda', 15, 'p']], { u: 'puntos' })}
        <p>Los intereses se pagan igual en un año malo que en uno bueno. Por eso la deuda estira los resultados: sube los altos y hunde los bajos. Ese vaivén añadido es el <b>riesgo financiero</b>.</p>
        <p>En el año normal, tener deuda o no da lo mismo. Ese punto está donde el ROA es igual al coste de la deuda: 8.000 / 100.000 = 8 %. Por encima, la deuda ayuda; por debajo, estorba.</p>`,
        confusion: 'El riesgo del negocio, vender más o menos, ya estaba. La deuda no lo crea: lo amplifica para los socios.',
        comprueba: [
          M(c(31), 'Una empresa con 500.000 € de activo puede financiar la mitad con deuda al 6 %. ¿Con qué BAII le da igual a los socios tener deuda o no?', 30000, '€', () => 500000 * 0.06, 'Da igual cuando el ROA iguala al coste de la deuda: 6 % de 500.000 = 30.000 €. La proporción de deuda no influye en ese punto.'),
          O(c(32), 'Dos hoteles iguales, uno con mucha deuda y otro sin ninguna. Llega un año de pocas reservas. ¿Qué pasa con sus ROE?', 'Cae más la del que tiene deuda', [['Cae más la del que no tiene deuda', 'No paga intereses: amortigua mejor el golpe.'], ['Caen lo mismo, porque el negocio es igual', 'Cae lo mismo el ROA, no la ROE.'], ['Solo cae la del que no tiene deuda', 'Las dos caen: las dos venden menos.']], 'El que debe tiene que pagar los intereses aunque las habitaciones estén vacías.')] },
      { id: 't4-riesgo-paso-3', titulo: '¿Cuánta deuda conviene?', montar: DF4.cuanta, html: r`
        <p>Si la deuda ahorra impuestos y sube la ROE, ¿por qué no pedir todo prestado? Porque hay dos fuerzas que empujan en sentido contrario:</p>
        <div class="esquema"><div class="tono-n"><b>A favor</b><strong>Ahorro de impuestos</strong><p>Los intereses son gasto y reducen el beneficio que tributa.</p></div><div class="tono-g"><b>En contra</b><strong>Miedo a no poder pagar</strong><p>Los bancos cobran más, los proveedores desconfían y los clientes dudan.</p></div></div>
        <p>Con poca deuda gana la primera. Con mucha, la segunda. En medio hay un punto en el que la empresa vale más: la <b>estructura óptima</b> de financiación.</p>
        <h3>Cuánto ahorra el impuesto</h3>
        <p>La empresa anterior paga 4.000 € de intereses. Con un impuesto del 25 % deja de pagar 1.000 € a Hacienda. Los intereses le cuestan en realidad 3.000 €:</p>
        ${GRAF.partido('Quién paga los 4.000 € de intereses', [['La empresa', 3000, 'g'], ['Menos impuesto', 1000, 'n']], { u: '€' })}
        <p>El punto óptimo no se calcula con una fórmula exacta. Una eléctrica, con ingresos muy seguros, aguanta más deuda que una empresa de videojuegos.</p>`,
        confusion: 'El dividendo no ahorra impuesto a la empresa: se reparte después de tributar. Los intereses, sí.',
        comprueba: [
          M(c(33), 'Una empresa paga 20.000 € de intereses y tributa al 25 %. Tiene beneficios de sobra. ¿Cuánto le cuestan de verdad, contando el ahorro de impuesto?', 15000, '€', () => 20000 * 0.75, '20.000 × (1 − 0,25) = 15.000 €.'),
          O(c(34), '¿Por qué deja de subir el valor de una empresa cuando acumula mucha deuda?', 'Crece la probabilidad de no poder pagarla', [['Los intereses dejan de ser un gasto', 'Siguen siéndolo, con algún límite fiscal.'], ['Los bancos bajan el tipo', 'Lo suben: prestan con más riesgo.'], ['El BAII pasa a repartirse entre más acciones', 'La deuda no crea acciones.']], 'El ahorro de impuesto sigue ahí, pero el riesgo encarece el dinero y aleja a proveedores y clientes.')] }] },

    { id: 't4-liquidez', titulo: 'Liquidez: ¿podrá pagar pronto?', minutos: 13, bloque: B['t4-liquidez'], fuente: 'Diapositivas T4, p. 33',
      objetivo: 'Calcular los ratios de liquidez y saber cuál de ellos no te engaña.',
      cierre: ['Liquidez: todo el activo corriente. Tesorería: sin existencias. Disponibilidad: solo caja.', 'Orientativo: 1,5 a 2, 1 y 0,3.', 'Demasiada liquidez también es un problema: es dinero parado.'],
      pasos: [
      { id: 't4-liquidez-paso-1', titulo: 'Tres ratios, cada vez más exigentes', montar: DF4.liquidez, html: r`
        <p>A la fábrica de bicicletas le vencen 160.000 € este año. ¿Con qué los pagará? Tiene almacén, clientes y caja, pero no todo se convierte en dinero igual de rápido. Por eso hay tres ratios, y cada uno se fía de menos cosas:</p>
        <table><thead><tr><th>Ratio</th><th>Arriba</th><th>Bicicletas</th><th>Orientativo</th></tr></thead><tbody><tr><td>Liquidez</td><td>Todo el activo corriente</td><td>320 / 160 = 2</td><td>1,5 a 2</td></tr><tr><td>Tesorería</td><td>Disponible y realizable</td><td>170 / 160 = 1,06</td><td>1</td></tr><tr><td>Disponibilidad</td><td>Solo el disponible</td><td>50 / 160 = 0,31</td><td>0,3</td></tr></tbody></table>
        <p>Abajo va siempre lo mismo: el pasivo corriente.</p>
        ${GRAF.partido('Con qué se pagan los 160 que vencen', [['Caja (disponible)', 50, 'c'], ['Clientes (realizable)', 120, 'a'], ['Existencias', 150, 'a']], {})}
        <p>El <b>realizable</b> es lo que ya está vendido y falta por cobrar. Las existencias aún hay que venderlas, y quizá haya que rebajarlas. Por eso el ratio de tesorería las deja fuera.</p>`,
        confusion: 'El ratio de tesorería también se llama prueba ácida. Y ojo con el nombre: incluye a los clientes, no solo la tesorería. El que mira solo la caja es el de disponibilidad.',
        comprueba: [
          M(c(35), 'Una zapatería tiene existencias de 90.000 €, clientes de 10.000 € y caja de 20.000 €. Su pasivo corriente es de 60.000 €. ¿Cuál es su ratio de tesorería?', 0.5, '', () => (10 + 20) / 60, '(10.000 + 20.000) / 60.000 = 0,5. Si te sale 2, has contado las existencias.'),
          O(c(36), 'Una empresa tiene una liquidez de 2,1 y una tesorería de 0,4. ¿Qué indica?', 'Que para pagar depende de vender su almacén', [['Que le sobra dinero en el banco', 'Sin existencias solo cubre el 40 % de lo que vence.'], ['Que sus clientes le deben mucho', 'Los clientes cuentan en la tesorería, que es baja.'], ['Que tiene demasiada deuda a largo plazo', 'Ninguno de los dos ratios la mira.']], 'La diferencia entre los dos ratios son las existencias.')] },
      { id: 't4-liquidez-paso-2', titulo: 'Qué los mueve y dos ratios más', montar: DF4.movimientos, html: r`
        <p>Otros dos ratios completan la foto. El primero mide el colchón frente a lo que vence. El segundo, cuántos días aguantaría la caja si no entrara nada:</p>
        <table><thead><tr><th>Ratio</th><th>Fórmula</th><th>Bicicletas</th></tr></thead><tbody><tr><td>Fondo de maniobra sobre deudas a corto</td><td>Fondo de maniobra / pasivo corriente</td><td>160 / 160 = 1</td></tr><tr><td>Días de disponible</td><td>Disponible × 365 / pagos del año</td><td>50 × 365 / 860 = 21 días</td></tr></tbody></table>
        <p>Los 860 son lo que paga en el año: coste de ventas, personal e intereses, sin la amortización, que no es un pago. Es una aproximación. El primero se considera razonable entre 0,5 y 1.</p>
        <h3>Un truco que conviene entender</h3>
        <p>El primero no aporta nada nuevo: es la liquidez menos 1. Si la liquidez es 2, el colchón es 1:</p>
        \[ \frac{AC - PC}{PC} = \frac{AC}{PC} - 1 \]
        <h3>¿Y si es muy alta?</h3>
        <p>Una liquidez de 5 da tranquilidad, pero significa caja que no rinde, clientes que no pagan o un almacén que no se vende. Es <b>activo ocioso</b>, y baja la rotación y el ROA.</p>`,
        confusion: 'Una liquidez mayor que 1 no asegura los pagos de esta semana. Los clientes pueden pagar en marzo y las nóminas vencer en enero.',
        comprueba: [
          O(c(37), 'Una empresa tiene una liquidez de 2 y paga a un proveedor con dinero del banco. ¿Qué le pasa a ese ratio?', 'Sube', [['Baja, porque tiene menos dinero', 'Baja lo de arriba, pero lo de abajo baja en mayor proporción.'], ['No cambia, porque bajan los dos lo mismo', 'Bajan los mismos euros, no la misma proporción.'], ['Pasa a ser 1', 'Solo si pagara con todo lo que tiene.']], 'Con 200 y 100, pagar 50 deja 150 y 50: el ratio pasa de 2 a 3. Si partiera de menos de 1, bajaría.'),
          M(c(38), 'Un restaurante tiene 18.000 € en el banco. Paga 219.000 € al año. ¿Cuántos días aguantaría sin cobrar nada?', 30, 'días', () => 18000 * 365 / 219000, '18.000 × 365 / 219.000 = 30 días.')] }] },

    { id: 't4-rotacion', titulo: 'Rotación: ¿aprovecha lo que tiene?', minutos: 11, bloque: B['t4-rotacion'], fuente: 'Diapositivas T4, pp. 14 y 34',
      objetivo: 'Medir cuántas ventas saca la empresa de cada activo y pasarlo a días.',
      cierre: ['Rotación = ventas / activo.', 'Con las existencias se usa el coste de ventas.', 'Días = 365 / rotación.'],
      pasos: [
      { id: 't4-rotacion-paso-1', titulo: 'Ventas por cada euro de activo', montar: DF4.sobraActivo, html: r`
        <p>Dos panaderías venden 300.000 € al año. Una lo hace con hornos por 100.000 € y la otra con hornos por 300.000 €. La primera saca tres veces más partido a cada euro. Eso es la <b>rotación</b>, y se puede medir para cada activo:</p>
        <table><thead><tr><th>Rotación de</th><th>Fórmula</th><th>Bicicletas</th></tr></thead><tbody><tr><td>Activo no corriente</td><td>Ventas / activo no corriente</td><td>1.000 / 480 = 2,08</td></tr><tr><td>Activo corriente</td><td>Ventas / activo corriente</td><td>1.000 / 320 = 3,13</td></tr><tr><td>Existencias</td><td>Coste de ventas / existencias</td><td>620 / 150 = 4,13</td></tr><tr><td>Clientes</td><td>Ventas / clientes</td><td>1.000 / 120 = 8,33</td></tr></tbody></table>
        <p>En todas interesa un número alto: más ventas con menos dinero parado.</p>
        <h3>¿Por qué cambian las existencias?</h3>
        <p>Porque el almacén está valorado a lo que costó. Si pusieras arriba las ventas, mezclarías precio de venta y precio de coste, y parecería que se vacía más veces. Con las ventas saldría 1.000 / 150 = 6,67 en lugar de 4,13.</p>`,
        confusion: 'A veces verás la rotación del almacén calculada con las ventas. Sirve para comparar dos años de la misma empresa, pero no da las vueltas reales.',
        comprueba: [
          M(c(39), 'Una ferretería vende 500.000 € al año. Lo vendido le costó 320.000 €. Tiene 80.000 € de existencias. ¿Cuántas veces rota su almacén?', 4, 'veces', () => 320 / 80, '320.000 / 80.000 = 4 veces. Si te sale 6,25, has usado las ventas.'),
          O(c(40), 'Una fábrica acaba de estrenar una nave enorme y aún vende lo mismo. ¿Qué verás en sus ratios?', 'Una rotación del activo no corriente más baja', [['Una rotación de clientes más baja', 'Ni las ventas ni los clientes han cambiado.'], ['Una rotación del almacén más alta', 'La nave no cambia lo que hay en el almacén.'], ['Una rotación del activo no corriente más alta', 'Ha crecido lo de abajo, no las ventas.']], 'El denominador ha crecido de golpe. Si las ventas llegan después, el ratio se recupera.')] },
      { id: 't4-rotacion-paso-2', titulo: 'De veces a días', montar: DF4.vueltas, html: r`
        <p>«El almacén rota 4,13 veces» cuesta imaginarlo. «La mercancía pasa 88 días en el almacén» se entiende. Es el mismo dato:</p>
        \[ \text{Días} = \frac{365}{\text{rotación}} \]
        <table><thead><tr><th>Bicicletas</th><th>Rotación</th><th>Días</th></tr></thead><tbody><tr><td>Existencias</td><td>4,13</td><td>88 días en el almacén</td></tr><tr><td>Clientes</td><td>8,33</td><td>44 días en cobrar</td></tr></tbody></table>
        ${GRAF.partido('Desde que entra la pieza hasta que se cobra', [['Almacén', 88, 'a'], ['Cobro', 44, 'c']], { u: 'días' })}
        <p>Estos días son los del ciclo de maduración del Tema 3. Rotar más deprisa es lo mismo que acortar el ciclo: se libera dinero.</p>
        <h3>Dos avisos al comparar</h3>
        <p>Algunos cálculos usan años de 360 días. Y si el negocio es de temporada, el almacén del 31 de diciembre puede no parecerse al de junio: es mejor usar un saldo medio.</p>`,
        confusion: 'Más rotación son menos días. Si un ratio sube, el otro baja: no los sumes como si fueran dos mejoras distintas.',
        comprueba: [
          M(c(41), 'Los clientes de una empresa le deben 45.000 €. Vende 365.000 € al año. ¿Cuántos días tarda en cobrar?', 45, 'días', () => 45000 / 365000 * 365, 'Rotación: 365 / 45 = 8,11 veces. Días: 365 / 8,11 = 45.'),
          O(c(42), 'La rotación de clientes baja de 12 a 6 veces. ¿Qué ha ocurrido?', 'Los clientes tardan el doble en pagar', [['Los clientes pagan en la mitad de tiempo', 'Menos vueltas significa más días.'], ['Las ventas han bajado a la mitad', 'Puede ser que los saldos hayan subido.'], ['Hay la mitad de clientes', 'El ratio mide euros pendientes, no personas.']], 'De 365 / 12 = 30 días a 365 / 6 = 61 días.')] }] },

    { id: 't4-endeudamiento', titulo: 'Endeudamiento: cuánto debe y si puede con ello', minutos: 15, bloque: B['t4-endeudamiento'], fuente: 'Diapositivas T4, pp. 35–36',
      objetivo: 'Medir la cantidad, la calidad y el peso de la deuda.',
      cierre: ['Endeudamiento = pasivo / activo. Orientativo: 0,4 a 0,6.', 'Autonomía y garantía dicen lo mismo de otra forma.', 'Además de cuánto se debe, importa cuándo vence y si se gana bastante para pagarlo.'],
      pasos: [
      { id: 't4-endeudamiento-paso-1', titulo: '¿Cuánto debe?', montar: DF4.deuda, html: r`
        <p>La fábrica de bicicletas tiene 800.000 € de activo y debe 400.000 €. Hay tres formas de contarlo, y todas usan los mismos datos:</p>
        <table><thead><tr><th>Ratio</th><th>Fórmula</th><th>Bicicletas</th><th>Orientativo</th></tr></thead><tbody><tr><td>Endeudamiento</td><td>Pasivo / activo</td><td>0,50</td><td>0,4 a 0,6</td></tr><tr><td>Autonomía</td><td>Fondos propios / pasivo</td><td>1</td><td>0,7 a 1,5</td></tr><tr><td>Garantía</td><td>Activo / pasivo</td><td>2</td><td>Bastante más de 1</td></tr></tbody></table>
        <p>El primero dice qué parte de la empresa es de los acreedores. El segundo, cuántos euros ponen los socios por cada euro que se debe. El tercero, cuánto activo hay detrás de cada euro de deuda.</p>
        ${GRAF.columnas('Los mismos datos, tres ratios', [['Activo', [['Activo', 800, 'a']]], ['Financiación', [['Patrimonio neto', 400, 'n'], ['Pasivo', 400, 'p']]]], { alto: 170 })}
        <p>Una garantía por debajo de 1 significa que ni vendiéndolo todo por su valor en libros se podría pagar. El patrimonio neto sería negativo.</p>`,
        confusion: 'En libros y noticias, «endeudamiento» o «apalancamiento» puede ser pasivo / fondos propios. Aquí daría 1 en lugar de 0,50. La asignatura divide entre el activo.',
        comprueba: [
          M(c(43), 'Una empresa tiene un activo de 600.000 € y unos fondos propios de 240.000 €. ¿Cuál es su ratio de endeudamiento?', 0.6, '', () => (600 - 240) / 600, 'Pasivo: 360.000 €. 360 / 600 = 0,6. Si te sale 1,5, has dividido entre los fondos propios.'),
          O(c(44), 'El ratio de garantía de una empresa es 0,9. ¿Qué sabes de su patrimonio neto?', 'Que es negativo', [['Que es el 90 % del activo', 'El 0,9 compara el activo con las deudas.'], ['Que es el 10 % del activo', 'Las deudas superan al activo: no queda nada para los socios.'], ['Que es pequeño, pero positivo', 'Para eso la garantía tendría que pasar de 1.']], 'El activo es menor que las deudas. La diferencia es un patrimonio neto negativo.')] },
      { id: 't4-endeudamiento-paso-2', titulo: '¿Qué clase de deuda es?', html: r`
        <p>Deber 400.000 € a diez años no es lo mismo que deberlos para marzo. Tres ratios miran cómo es la deuda, no cuánta hay:</p>
        <table><thead><tr><th>Ratio</th><th>Fórmula</th><th>Interesa</th></tr></thead><tbody><tr><td>Calidad de la deuda</td><td>Pasivo corriente / pasivo</td><td>Bajo</td></tr><tr><td>Coste de la deuda</td><td>Gastos financieros / deuda con coste</td><td>Bajo</td></tr><tr><td>Inmuebles libres de cargas</td><td>Inmuebles sin hipoteca / inmuebles</td><td>Alto</td></tr></tbody></table>
        <p>En las bicicletas, la calidad es 160 / 400 = 0,40: cuatro de cada diez euros vencen este año. El coste es 20 / 280 = 7,1 %.</p>
        ${GRAF.partido('La deuda de la fábrica', [['A largo plazo', 240, 'p'], ['Banco, a corto', 40, 'p'], ['Proveedores', 120, 'x']], {})}
        <p>El último es una reserva para emergencias. Un local sin hipoteca se puede ofrecer como garantía para conseguir un préstamo.</p>`,
        confusion: 'En la calidad de la deuda, un número alto es malo: significa que casi todo vence pronto.',
        comprueba: [
          O(c(45), 'Dos empresas deben lo mismo. La calidad de la deuda de una es 0,3 y la de la otra, 0,9. ¿Cuál está más apurada?', 'La de 0,9: casi todo vence en un año', [['La de 0,3: su deuda es de peor calidad', 'El número bajo es el bueno.'], ['La de 0,3: pagará durante más años', 'Tener más tiempo da margen.'], ['Las dos igual: deben lo mismo', 'El importe es igual, el calendario no.']], 'El ratio mide qué parte de la deuda es a corto plazo.'),
          M(c(46), 'Una empresa paga 15.000 € de intereses. Debe 250.000 € a bancos y 90.000 € a proveedores. ¿Cuánto le cuesta su deuda con coste?', 6, '%', () => 100 * 15 / 250, '15.000 / 250.000 = 6 %. Los proveedores no cobran intereses, así que no cuentan.', { tolAbs: 0.05 })] },
      { id: 't4-endeudamiento-paso-3', titulo: '¿Gana bastante para pagarla?', montar: DF4.cobertura, html: r`
        <p>Los ratios anteriores comparan la deuda con lo que la empresa tiene. Falta compararla con lo que <b>gana</b>, porque las deudas se pagan con dinero que entra:</p>
        <table><thead><tr><th>Ratio</th><th>Fórmula</th><th>Bicicletas</th></tr></thead><tbody><tr><td>Cobertura de intereses</td><td>BAII / gastos financieros</td><td>100 / 20 = 5</td></tr><tr><td>Gastos financieros sobre ventas</td><td>Gastos financieros / ventas</td><td>20 / 1.000 = 0,02</td></tr><tr><td>Capacidad de devolución</td><td>(Beneficio neto + amortización) / préstamos</td><td>120 / 280 = 0,43</td></tr></tbody></table>
        <p>La cobertura dice cuántas veces podría pagar los intereses con lo que gana el negocio. Interesa alta. Los gastos financieros sobre ventas conviene que no pasen de 0,02, dos céntimos por euro vendido.</p>
        <h3>¿Por qué se suma la amortización?</h3>
        <p>Porque es un gasto que no sale del banco. El beneficio neto más la amortización se acerca al dinero que deja el año. En la fábrica, 60 + 60 = 120. Con 280 de préstamos, tardaría algo más de dos años en devolverlos si no usara el dinero en nada más.</p>
        <p>Queda uno: el <b>coste medio de toda la financiación</b>. Suma intereses y dividendos y los divide entre el pasivo más el patrimonio neto. Si la fábrica repartiera 28 de dividendo: (20 + 28) / 800 = 6 %.</p>`,
        confusion: 'La cobertura de intereses no dice si se puede devolver el principal. Una empresa puede pagar bien los intereses y no poder con las cuotas.',
        comprueba: [
          M(c(47), 'Una empresa tiene un beneficio neto de 35.000 €, amortiza 25.000 € y debe 240.000 € en préstamos. ¿Cuál es su capacidad de devolución?', 0.25, '', () => (35 + 25) / 240, '(35.000 + 25.000) / 240.000 = 0,25. Al año genera la cuarta parte de lo que debe.'),
          O(c(48), 'La cobertura de intereses de una empresa es 0,8. ¿Qué significa?', 'Que su BAII no llega para pagar los intereses', [['Que los intereses son el 0,8 % de las ventas', 'Eso sería otro ratio, con las ventas debajo.'], ['Que puede devolver el 80 % de su deuda', 'No compara con la deuda, sino con los intereses.'], ['Que paga un 0,8 % de interés', 'Eso sería el coste de la deuda.']], 'Gana 80 céntimos por cada euro de intereses. Antes de impuestos, pierde.')] }] },

    { id: 't4-diagnostico', titulo: 'Hacer un diagnóstico completo', minutos: 15, bloque: B['t4-diagnostico'], fuente: 'Diapositivas T4, pp. 3–36. Caso propio',
      objetivo: 'Juntar los ratios para explicar qué le pasa a una empresa y qué hacer.',
      cierre: ['Orden: crecimiento, márgenes, rentabilidad, liquidez, rotación y deuda.', 'Busca la causa que explica varios síntomas a la vez.', 'Cada recomendación debe atacar una causa y decir qué ratio moverá.'],
      pasos: [
      { id: 't4-diagnostico-paso-1', titulo: 'El orden para no perderse', html: r`
        <p>Con veinte ratios delante es fácil hacer una lista y no decir nada. Un diagnóstico cuenta una historia: qué ha pasado, por qué y qué hacer. Este orden ayuda:</p>
        <table><thead><tr><th>Pregunta</th><th>Miras</th></tr></thead><tbody><tr><td>¿Vende más o menos?</td><td>Crecimiento de las ventas</td></tr><tr><td>¿Gana en cada venta?</td><td>Márgenes, y de dónde vienen</td></tr><tr><td>¿Compensa lo invertido?</td><td>ROA, margen y rotación</td></tr><tr><td>¿Les compensa a los socios?</td><td>ROE y apalancamiento</td></tr><tr><td>¿Puede pagar pronto?</td><td>Liquidez, tesorería, fondo de maniobra</td></tr><tr><td>¿Puede con su deuda?</td><td>Endeudamiento, calidad y cobertura</td></tr></tbody></table>
        <h3>Del ratio a la causa</h3>
        <p>Un ratio es un síntoma, como la fiebre. Pregunta «¿por qué?» hasta llegar a una decisión que alguien tomó:</p>
        <div class="esquema flujo"><div class="tono-c"><b>Síntoma</b><strong>Falta caja</strong><p>La tesorería ha caído.</p></div><div class="tono-a"><b>Por qué</b><strong>Hay más clientes sin cobrar</strong><p>La rotación de clientes baja.</p></div><div class="tono-g"><b>Causa</b><strong>Se vende a 90 días</strong><p>Antes eran 45.</p></div></div>
        <p>Si dos ratios empeoran, busca si hay un motivo común. Lo más habitual es que varios síntomas salgan de una sola decisión.</p>`,
        confusion: 'Decir «la liquidez ha bajado de 2 a 1,4» es describir. Diagnosticar es decir por qué y qué pasará si nadie hace nada.',
        comprueba: [
          O(c(49), 'El ROA de una empresa baja. Su margen de explotación es el mismo. ¿Dónde sigues buscando?', 'En la rotación: almacén, clientes e inmovilizado', [['En los precios de venta', 'Se verían en el margen, que no ha cambiado.'], ['En los intereses', 'No entran en el ROA.'], ['En el tipo de impuesto', 'Tampoco entra en el ROA.']], 'ROA es margen por rotación. Si el margen no cambia, el motivo está en la rotación.'),
          O(c(50), '¿Cuál de estas frases es un diagnóstico y no una descripción?', 'Le falta caja porque vende a 90 días y paga a 30', [['El ratio de tesorería ha pasado de 1,1 a 0,6', 'Dice qué ha pasado, no por qué.'], ['El endeudamiento está por encima del valor orientativo', 'Compara, pero no explica.'], ['La rotación de clientes es de 4 veces', 'Es solo el dato.']], 'Une un síntoma con la decisión que lo causa. Con eso ya se puede actuar.')] },
      { id: 't4-diagnostico-paso-2', titulo: 'Un caso: vende más y no puede pagar', html: r`
        <p>Una editorial de cómics ha tenido su mejor año de ventas. Aun así, llama al banco para poder pagar las nóminas. Estas son sus cuentas, en miles de euros:</p>
        <table><thead><tr><th></th><th>Año 1</th><th>Año 2</th></tr></thead><tbody><tr><td>Activo no corriente</td><td>200</td><td>210</td></tr><tr><td>Existencias</td><td>60</td><td>190</td></tr><tr><td>Clientes</td><td>70</td><td>130</td></tr><tr><td>Caja</td><td>70</td><td>10</td></tr><tr><td>Patrimonio neto</td><td>220</td><td>240</td></tr><tr><td>Pasivo a largo plazo</td><td>80</td><td>70</td></tr><tr><td>Pasivo corriente</td><td>100</td><td>230</td></tr></tbody></table>
        <table><thead><tr><th></th><th>Año 1</th><th>Año 2</th></tr></thead><tbody><tr><td>Ventas</td><td>600</td><td>780</td></tr><tr><td>Coste de ventas</td><td>360</td><td>507</td></tr><tr><td>BAII</td><td>60</td><td>50</td></tr><tr><td>Intereses</td><td>4</td><td>14</td></tr><tr><td>Beneficio neto</td><td>42</td><td>27</td></tr></tbody></table>
        <p>Antes de seguir, compara los dos años. ¿En qué se ha ido el dinero?</p>`,
        confusion: 'Crecer en ventas no significa ganar más. Aquí las ventas suben un 30 % y el BAII baja.',
        comprueba: [
          M(c(51), '¿Cuál es el ratio de tesorería de la editorial en el año 2?', 0.609, '', () => (130 + 10) / 230, '(130 + 10) / 230 = 0,61. El año anterior era 140 / 100 = 1,40.', { tolAbs: 0.01 }),
          M(c(52), '¿Cuántos días tarda en salir la mercancía en el año 2, con el coste de ventas?', 137, 'días', () => 190 / 507 * 365, '190 / 507 × 365 = 137 días. El año anterior eran 61.', { tolAbs: 1 })] },
      { id: 't4-diagnostico-paso-3', titulo: 'La respuesta que daría una buena analista', montar: DF4.editorial, html: r`
        <p><b>Qué ha pasado.</b> Las ventas suben un 30 %, pero el coste de ventas sube más, un 41 %. El margen de explotación cae del 10 al 6,4 %. El ROA pasa del 15 al 9,3 % y la ROE, del 19,1 al 11,3 %.</p>
        <p><b>Por qué falta dinero.</b> El almacén se ha triplicado y los clientes pagan más tarde. Entre los dos se han llevado 190.000 €. La caja no llegaba, y se han pedido créditos a corto plazo:</p>
        ${GRAF.cascada('Qué ha hecho con el dinero, en miles de €', [['Más almacén', -130], ['Más clientes sin cobrar', -60], ['Más activo no corriente', -10], ['Más pasivo corriente', 130], ['Sube el patrimonio neto', 20], ['Menos deuda a largo', -10], ['Cambio de caja', 0, 'total']], { d: 0, total: 'c' })}
        <p><b>La causa común.</b> Ha imprimido mucho más de lo que vende y ha dado más plazo para colocarlo. Ha pagado con deuda a corto algo que tarda meses en ser dinero.</p>
        <h3>Qué recomendar</h3>
        <table><thead><tr><th>Medida</th><th>Ratio que mejora</th></tr></thead><tbody><tr><td>Hacer tiradas más cortas y vender lo que sobra</td><td>Rotación del almacén y tesorería</td></tr><tr><td>Volver al plazo de cobro anterior</td><td>Rotación de clientes</td></tr><tr><td>Pasar parte de la deuda a largo plazo</td><td>Liquidez y calidad de la deuda</td></tr><tr><td>Revisar precios y coste de impresión</td><td>Margen y ROA</td></tr></tbody></table>
        <p>El orden importa. Pasar la deuda a largo plazo da tiempo, pero si se sigue imprimiendo de más, el problema vuelve.</p>`,
        confusion: 'Pedir más crédito alivia el síntoma. Si la causa sigue ahí, el año que viene hará falta otro crédito mayor.',
        comprueba: [
          O(c(53), 'La editorial pide un crédito nuevo a corto plazo y no cambia nada más. ¿Qué pasará con su liquidez, que ahora es de 1,43?', 'Bajará, acercándose a 1', [['Subirá, porque entra dinero', 'Entra dinero, pero también sube lo que vence en un año.'], ['No cambiará, porque suben los dos lo mismo', 'Suben los mismos euros; la proporción baja.'], ['Bajará de 1', 'Sumar lo mismo arriba y abajo la acerca a 1, sin cruzarlo.']], 'Si pide 100: (330 + 100) / (230 + 100) = 1,30.'),
          O(c(54), '¿Qué medida ataca la causa del problema de la editorial?', 'Imprimir según lo que se va vendiendo', [['Ampliar la póliza de crédito', 'Tapa el agujero, pero sigue entrando más papel del que sale.'], ['Retrasar el pago a la imprenta', 'Gana unas semanas y no reduce el almacén.'], ['Repartir menos dividendo', 'Ayuda algo, pero solo se repartieron 7.000 €.']], 'El dinero está en el almacén. Mientras se imprima de más, seguirá allí.')] }] }],

  resumen: [
    'Un ratio solo dice algo si se compara: con el sector, con otros años o con un objetivo.',
    'Márgenes sobre ventas: de explotación con el BAII, operativo con el BAI y neto con el beneficio neto.',
    'ROA = BAII / activo total. Mide el negocio sin mirar quién lo paga.',
    'ROA = margen × rotación. Se puede ganar mucho en pocas ventas o poco en muchas.',
    'ROE = beneficio neto / fondos propios. Mide lo que ganan los socios.',
    'ROE = [ROA + (ROA − i) · P / FP] · (1 − t). La deuda ayuda si cuesta menos de lo que rinde el negocio.',
    'La deuda mejora los años buenos y empeora los malos.',
    'ROIC = BAII · (1 − t) / (fondos propios + deuda con coste). Se compara con el coste de la financiación.',
    'Liquidez con todo el activo corriente, tesorería sin existencias y disponibilidad solo con la caja.',
    'Rotación = ventas / activo. Con las existencias se usa el coste de ventas. Días = 365 / rotación.',
    'Endeudamiento = pasivo / activo. Mira también cuándo vence la deuda y si se gana bastante para pagarla.',
    'Diagnosticar es encontrar la causa que explica varios síntomas y proponer algo que la ataque.'],

  confusiones: [
    '<b>ROA y ROE.</b> El ROA divide el BAII entre todo el activo. La ROE divide el beneficio neto entre los fondos propios.',
    '<b>Margen operativo.</b> En la asignatura usa el BAI. En muchos otros sitios es el BAII entre las ventas.',
    '<b>Margen y rotación.</b> El margen es lo que ganas en cada venta. La rotación, lo que vendes por cada euro invertido.',
    '<b>ROA con BAII o con beneficio neto.</b> La definición usa el BAII. El beneficio neto se usa solo para comparar con datos publicados así.',
    '<b>Tesorería y disponibilidad.</b> El ratio de tesorería incluye a los clientes. El de disponibilidad mira solo la caja.',
    '<b>Endeudamiento.</b> Aquí es pasivo / activo. Otros lo calculan como pasivo / fondos propios.',
    '<b>Coste medio del pasivo y tipo del préstamo.</b> El primero reparte los intereses entre todo el pasivo, también entre los proveedores que no cobran.',
    '<b>ROA y ROIC.</b> El ROIC se calcula después de impuestos y deja fuera la financiación que no cuesta dinero.',
    '<b>Más rotación y más días.</b> Van al revés: si la rotación sube, los días bajan.',
    '<b>Calidad de la deuda.</b> Un número alto es malo: casi todo vence pronto.'],

  definiciones: [
    ['Ratio', 'División entre dos cifras relacionadas que permite comparar empresas o años.'],
    ['Margen de explotación', 'BAII entre ventas.'],
    ['Margen operativo', 'BAI entre ventas, tal como se define en la asignatura.'],
    ['Margen neto', 'Beneficio neto entre ventas.'],
    ['Rentabilidad económica (ROA)', 'BAII entre activo total. Lo que rinde el negocio.'],
    ['Rentabilidad financiera (ROE)', 'Beneficio neto entre fondos propios. Lo que ganan los socios.'],
    ['Rotación del activo', 'Ventas entre activo total. Euros vendidos por cada euro invertido.'],
    ['Apalancamiento financiero', 'Efecto de la deuda en la rentabilidad de los socios.'],
    ['NOPAT', 'BAII después de impuestos, como si la empresa no tuviera deuda.'],
    ['ROIC', 'NOPAT entre fondos propios más deuda con coste.'],
    ['Beneficio por acción (BPA)', 'Beneficio neto entre número de acciones.'],
    ['Estructura óptima', 'Proporción de deuda y fondos propios con la que la empresa vale más.'],
    ['Realizable', 'Activo corriente que solo falta cobrar, sobre todo clientes.'],
    ['Ratio de tesorería', 'Disponible más realizable entre pasivo corriente. También se llama prueba ácida.'],
    ['Autonomía financiera', 'Fondos propios entre pasivo.'],
    ['Ratio de garantía', 'Activo total entre pasivo. Por debajo de 1, el patrimonio neto es negativo.'],
    ['Cobertura de intereses', 'BAII entre gastos financieros.'],
    ['Activo ocioso', 'Activo que no ayuda a vender: caja de más, mercancía parada o naves vacías.']],

  tarjetas: [
    K(1, 't4-mapa', '¿Con qué tres cosas se compara un ratio?', 'Con el sector, con otros años de la empresa y con un valor orientativo.'),
    K(2, 't4-mapa', '¿Cuáles son las cuatro familias de ratios?', 'Rentabilidad, liquidez, rotación y endeudamiento.'),
    K(3, 't4-margenes', '¿Qué beneficio lleva cada margen?', 'De explotación, BAII. Operativo, BAI. Neto, beneficio neto. Los tres se dividen entre las ventas.'),
    K(4, 't4-margenes', '¿Cuándo es de buena calidad un beneficio?', 'Cuando viene del negocio y se repite cada año.'),
    K(5, 't4-margenes', 'BAII negativo y beneficio neto positivo. ¿Qué sospechas?', 'Que se ha salvado con algo que no se repetirá, como vender un edificio.'),
    K(6, 't4-roa', '¿Cómo se calcula el ROA?', 'BAII entre activo total.'),
    K(7, 't4-roa', '¿En qué dos factores se parte el ROA?', 'Margen (BAII / ventas) por rotación (ventas / activo).'),
    K(8, 't4-roa', '¿Por qué el ROA usa el BAII y no el beneficio neto?', 'Porque mide el negocio, sin que importe cómo se paga. Los intereses dependen de la deuda.'),
    K(9, 't4-roe', '¿Cómo se calcula la ROE?', 'Beneficio neto entre fondos propios.'),
    K(10, 't4-roe', '¿Qué hace que dos personas obtengan ROE distintas con el mismo balance?', 'Contar o no el beneficio del año dentro de los fondos propios.'),
    K(11, 't4-apalancamiento', '¿Cuándo sube la deuda la rentabilidad de los socios?', 'Cuando el ROA es mayor que el coste medio de la deuda.'),
    K(12, 't4-apalancamiento', 'Escribe la fórmula que une ROA y ROE.', 'ROE = [ROA + (ROA − i) · P / FP] · (1 − t).'),
    K(13, 't4-apalancamiento', '¿Puede ayudar la deuda y aun así ser ROE menor que ROA?', 'Sí. El impuesto puede quitar más de lo que suma la palanca.'),
    K(14, 't4-roic', '¿Qué va arriba y abajo en el ROIC?', 'Arriba, BAII · (1 − t). Abajo, fondos propios más deuda con coste.'),
    K(15, 't4-roic', '¿Cuándo crea valor una empresa?', 'Cuando su ROIC supera lo que cuesta su financiación.'),
    K(16, 't4-riesgo', 'Se pide deuda y se recompran acciones. ¿Qué pasa con el beneficio neto y con el BPA?', 'El beneficio neto baja por los intereses. El BPA puede subir, porque hay menos acciones.'),
    K(17, 't4-riesgo', '¿Con qué BAII da igual tener deuda o no?', 'Con el que hace que el ROA sea igual al coste de la deuda.'),
    K(18, 't4-liquidez', '¿Qué deja fuera el ratio de tesorería?', 'Las existencias, porque todavía hay que venderlas.'),
    K(19, 't4-liquidez', 'Valores orientativos de liquidez, tesorería y disponibilidad', 'De 1,5 a 2; 1; y 0,3.'),
    K(20, 't4-rotacion', '¿Qué se pone arriba en la rotación de existencias?', 'El coste de ventas, porque el almacén está valorado a coste.'),
    K(21, 't4-rotacion', '¿Cómo pasas una rotación a días?', '365 entre la rotación.'),
    K(22, 't4-endeudamiento', '¿Cómo se calculan endeudamiento, autonomía y garantía?', 'Pasivo / activo; fondos propios / pasivo; activo / pasivo.'),
    K(23, 't4-endeudamiento', '¿Qué mide la calidad de la deuda?', 'La parte del pasivo que vence en un año. Interesa baja.'),
    K(24, 't4-endeudamiento', '¿Por qué se suma la amortización en la capacidad de devolución?', 'Porque es un gasto que no saca dinero del banco.'),
    K(25, 't4-diagnostico', '¿Qué diferencia hay entre describir y diagnosticar?', 'Describir es decir que un ratio ha bajado. Diagnosticar es explicar por qué y qué pasará.')],

  diferenciar: [
    { id: 'df-t4-d1', tipo: 'relacionar', titulo: 'Cada ratio y su fórmula', pregunta: '¿Cómo se calcula?',
      pares: [['ROA', 'BAII / activo total'], ['ROE', 'Beneficio neto / fondos propios'], ['ROIC', 'BAII · (1 − t) / (fondos propios + deuda con coste)'], ['Margen de explotación', 'BAII / ventas'], ['Endeudamiento', 'Pasivo / activo'], ['Cobertura de intereses', 'BAII / gastos financieros']] },
    { id: 'df-t4-d2', tipo: 'clasificar', titulo: '¿Qué mueve primero: margen, rotación o deuda?', categorias: ['El margen', 'La rotación', 'Solo la ROE'],
      items: [
        ['Se negocia un precio más bajo por la harina', 0, 'Baja un coste: queda más de cada venta.'],
        ['Se suben los precios y se vende lo mismo', 0, 'Queda más de cada unidad.'],
        ['Se despide a una agencia de publicidad que no servía', 0, 'Baja un gasto de explotación.'],
        ['Se vende una nave vacía por su valor en libros', 1, 'Baja el activo y las ventas siguen igual.'],
        ['Los clientes pagan en 30 días y no en 60', 1, 'Hay menos saldo de clientes.'],
        ['Se vacía un almacén de piezas que sobran', 1, 'Hay menos existencias para las mismas ventas.'],
        ['El banco rebaja el tipo del préstamo', 2, 'Los intereses se restan después del BAII.'],
        ['El Gobierno baja el impuesto de sociedades', 2, 'Cambia el beneficio neto, no el BAII.']],
      tabla: '<table><tr><th></th><th>Dónde actúa</th></tr><tr><td>Margen</td><td>Precios y costes de explotación</td></tr><tr><td>Rotación</td><td>Activo necesario para vender</td></tr><tr><td>Solo la ROE</td><td>Intereses, deuda e impuesto</td></tr></table>' },
    { id: 'df-t4-d3', tipo: 'clasificar', titulo: '¿Sube, baja o no cambia el ratio de liquidez?', categorias: ['Sube', 'Baja', 'No cambia'],
      items: [
        ['Cobras a un cliente', 2, 'Un activo corriente se cambia por otro.'],
        ['Compras género al contado', 2, 'La caja pasa a ser existencias.'],
        ['Compras género a crédito', 1, 'Suben lo mismo arriba y abajo, y partías de más de 1.'],
        ['Pagas a un proveedor', 0, 'Bajan lo mismo arriba y abajo, y partías de más de 1.'],
        ['Los socios aportan dinero', 0, 'Entra caja y no vence nada nuevo.'],
        ['Pagas una furgoneta al contado', 1, 'La caja pasa a ser activo no corriente.'],
        ['Cambias un crédito a tres meses por otro a cinco años', 0, 'Baja lo que vence este año.'],
        ['Anotas la amortización del año', 2, 'Baja el activo no corriente, que aquí no cuenta.']],
      tabla: '<p>La empresa parte de una liquidez de 1,8. Si partiera de menos de 1, comprar a crédito la subiría y pagar a un proveedor la bajaría.</p>' },
    { id: 'df-t4-d4', tipo: 'relacionar', titulo: 'Síntoma y causa', pregunta: '¿Cuál es la explicación más probable?',
      pares: [['Liquidez alta y tesorería baja', 'Demasiado almacén'], ['ROA igual y ROE más baja', 'Deuda más cara'], ['BAII negativo y beneficio neto positivo', 'Se ha vendido un inmueble con ganancia'], ['Margen igual y ROA más bajo', 'Hay más activo para vender lo mismo'], ['Endeudamiento normal y calidad de 0,95', 'Casi toda la deuda vence en un año'], ['Ventas al alza y BAII a la baja', 'Los costes crecen más que las ventas']] },
    { id: 'df-t4-d5', tipo: 'clasificar', titulo: '¿Cómo es el apalancamiento?', categorias: ['Positivo', 'Negativo', 'Nulo'],
      items: [
        ['ROA del 8 % y ROE del 12 %', 0, 'La ROE supera al ROA.'],
        ['ROA del 11 % y ROE del 11,5 %', 0, 'Por poco, pero la ROE es mayor.'],
        ['ROA del 6 % y ROE del 2 %', 1, 'La ROE queda por debajo.'],
        ['Sin impuestos, el negocio rinde un 5 % y la deuda cuesta un 7 %', 1, 'Cada euro prestado hace perder dos céntimos.'],
        ['Sin impuestos, el negocio rinde un 9 % y la deuda cuesta un 4 %', 0, 'Los socios se quedan con la diferencia.'],
        ['Una empresa sin deudas ni impuestos', 2, 'ROE y ROA son iguales.']],
      tabla: '<table><tr><th></th><th>ROE y ROA</th><th>Sin impuestos</th></tr><tr><td>Positivo</td><td>ROE mayor</td><td>ROA mayor que i</td></tr><tr><td>Negativo</td><td>ROE menor</td><td>ROA menor que i</td></tr><tr><td>Nulo</td><td>Iguales</td><td>Sin deuda</td></tr></table>' }],

  problemas: [
    P(1, 't4-margenes', 1, 'Los tres márgenes de una pastelería', '<p>Una pastelería vende 240.000 €. Sus costes de explotación son 204.000 €, amortización incluida. Paga 4.000 € de intereses y un impuesto del 25 %.</p>', 'Baja por la cuenta de resultados y divide cada escalón entre las ventas.', [
      ['Margen de explotación', 15, '%', () => 100 * 36 / 240], ['Margen operativo (BAI / ventas)', 13.33, '%', () => 100 * 32 / 240], ['Margen neto', 10, '%', () => 100 * 24 / 240]],
      ['BAII: 240.000 − 204.000 = 36.000 €. Margen: 15 %.', 'BAI: 32.000 €. Margen: 13,33 %.', 'Beneficio neto: 32.000 × 0,75 = 24.000 €. Margen: 10 %.']),
    P(2, 't4-margenes', 2, '¿Quién ganará el año que viene?', '<p>Dos teatros venden 500.000 € cada uno. El primero tiene un BAII de 45.000 € y paga 5.000 € de intereses. El segundo tiene un BAII de −20.000 €, paga 10.000 € y ha ganado 70.000 € al vender un local. El impuesto es del 25 %.</p>', 'Calcula el beneficio neto de los dos. Después quita la venta del local.', [
      ['Margen neto del primer teatro', 6, '%', () => 100 * 40 * 0.75 / 500], ['Margen neto del segundo teatro', 6, '%', () => 100 * (-20 - 10 + 70) * 0.75 / 500], ['Resultado antes de impuestos del segundo sin vender el local', -30000, '€', () => -20000 - 10000]],
      ['Primero: 40.000 × 0,75 = 30.000 €, un 6 %.', 'Segundo: −20.000 − 10.000 + 70.000 = 40.000 €. Neto: 30.000 €, también un 6 %.', 'Sin el local perdería 30.000 €. Su beneficio es de mala calidad: ese local ya no se puede volver a vender.']),
    P(3, 't4-roa', 1, 'Margen y rotación de una copistería', '<p>Una copistería tiene un activo de 160.000 €. Vende 400.000 € y su BAII es de 24.000 €.</p>', 'ROA es margen por rotación. Comprueba que también sale dividiendo directamente.', [
      ['Margen de explotación', 6, '%', () => 100 * 24 / 400], ['Rotación del activo', 2.5, 'veces', () => 400 / 160], ['ROA', 15, '%', () => 6 * 2.5]],
      ['Margen: 24 / 400 = 6 %.', 'Rotación: 400 / 160 = 2,5 veces.', 'ROA: 6 % × 2,5 = 15 %. Directo: 24 / 160 = 15 %.']),
    P(4, 't4-roa', 2, 'Dos planes para un vivero', '<p>Un vivero vende 900.000 € con un BAII de 54.000 € y un activo de 600.000 €. El plan A recorta 12.000 € de gastos. El plan B vende un terreno sin uso por su valor en libros, 120.000 €, y devuelve deuda.</p>', 'El plan A cambia el numerador. El plan B, el denominador.', [
      ['ROA actual', 9, '%', () => 100 * 54 / 600], ['ROA con el plan A', 11, '%', () => 100 * 66 / 600], ['ROA con el plan B', 11.25, '%', () => 100 * 54 / 480], ['ROA con los dos', 13.75, '%', () => 100 * 66 / 480]],
      ['Hoy: 54 / 600 = 9 %.', 'Plan A, mejora el margen: 66 / 600 = 11 %.', 'Plan B, mejora la rotación: 54 / 480 = 11,25 %.', 'Juntos: 66 / 480 = 13,75 %. No se estorban.']),
    P(5, 't4-roe', 2, 'ROA y ROE de una academia', '<p>Una academia tiene un activo de 250.000 € y unas deudas de 150.000 €. Su BAII es de 30.000 €, paga 6.000 € de intereses y un impuesto del 25 %. El patrimonio neto ya incluye el beneficio del año.</p>', 'Saca antes el beneficio neto y el patrimonio neto.', [
      ['ROA', 12, '%', () => 100 * 30 / 250], ['Beneficio neto', 18000, '€', () => 24000 * 0.75], ['ROE con todo el patrimonio neto', 18, '%', () => 100 * 18 / 100], ['ROE sin contar el beneficio del año', 21.95, '%', () => 100 * 18 / 82]],
      ['ROA: 30 / 250 = 12 %.', 'Beneficio neto: (30.000 − 6.000) × 0,75 = 18.000 €.', 'Patrimonio neto: 100.000 €. ROE: 18 %.', 'Sin el beneficio quedan 82.000 €: 18 / 82 = 21,95 %. Es la misma empresa; cambia lo que pones debajo.']),
    P(6, 't4-apalancamiento', 2, 'La palanca de una lavandería', '<p>Una lavandería tiene un activo de 300.000 €, con 120.000 € de fondos propios. Su BAII es de 33.000 € y paga 9.000 € de intereses. El impuesto es del 25 %.</p>', 'El coste medio se calcula sobre todo el pasivo.', [
      ['ROA', 11, '%', () => 100 * 33 / 300], ['Coste medio del pasivo', 5, '%', () => 100 * 9 / 180], ['Deuda por cada euro propio', 1.5, '', () => 180 / 120], ['ROE con la fórmula', 15, '%', () => (11 + (11 - 5) * 1.5) * 0.75]],
      ['ROA: 33 / 300 = 11 %.', 'Pasivo: 180.000 €. Coste: 9 / 180 = 5 %.', 'P / FP: 180 / 120 = 1,5.', 'ROE: [11 + 6 × 1,5] × 0,75 = 15 %. Comprobación: beneficio neto 18.000 € entre 120.000 € = 15 %.']),
    P(7, 't4-apalancamiento', 3, '¿Conviene pedir más?', '<p>Una empresa tiene un ROA del 8 %, un euro de deuda por cada euro propio y un impuesto del 25 %. Su deuda cuesta un 6 %. Podría subir a dos euros de deuda por cada euro propio, pero entonces el banco cobraría un 9 % por toda la deuda.</p>', 'Aplica la fórmula en los dos casos. Mira el signo de ROA − i.', [
      ['ROE actual', 7.5, '%', () => (8 + 2 * 1) * 0.75], ['ROE con más deuda', 4.5, '%', () => (8 - 1 * 2) * 0.75], ['ROE sin ninguna deuda', 6, '%', () => 8 * 0.75]],
      ['Hoy: [8 + (8 − 6) × 1] × 0,75 = 7,5 %.', 'Con más: [8 + (8 − 9) × 2] × 0,75 = 4,5 %.', 'Sin deuda: 8 × 0,75 = 6 %.', 'La deuda actual ayuda, porque 7,5 supera a 6. La nueva es tan cara que hace perder.']),
    P(8, 't4-roic', 2, '¿Crea valor esta cadena de peluquerías?', '<p>Una cadena tiene un BAII de 120.000 €. Sus fondos propios son 450.000 €, debe 300.000 € a bancos y 150.000 € a proveedores. El impuesto es del 25 %. Bancos y socios piden, de media, un 9 %.</p>', 'Los proveedores no cuentan en el capital invertido.', [
      ['NOPAT', 90000, '€', () => 120000 * 0.75], ['Capital invertido', 750000, '€', () => 450000 + 300000], ['ROIC', 12, '%', () => 100 * 90 / 750], ['Valor creado en el año', 22500, '€', () => 90000 - 0.09 * 750000]],
      ['NOPAT: 120.000 × 0,75 = 90.000 €.', 'Capital: 450.000 + 300.000 = 750.000 €.', 'ROIC: 12 %, tres puntos más de lo que piden.', 'Piden 9 % de 750.000 = 67.500 €. Sobran 22.500 €.']),
    P(9, 't4-riesgo', 3, 'Una empresa de barcos, con deuda y sin ella', '<p>Hace falta un activo de 200.000 €. Se puede pagar con 20.000 acciones de 10 €, o con 8.000 acciones de 10 € y 120.000 € de deuda al 5 %. El impuesto es del 25 %. El BAII será de 24.000 € en un año bueno y de 4.000 € en uno malo.</p>', 'Resta los intereses antes del impuesto y divide entre las acciones de cada caso. Con pérdidas, supón que no hay impuesto.', [
      ['BPA sin deuda en el año bueno', 0.9, '€', () => 24000 * 0.75 / 20000], ['BPA con deuda en el año bueno', 1.6875, '€', () => (24000 - 6000) * 0.75 / 8000], ['BPA sin deuda en el año malo', 0.15, '€', () => 4000 * 0.75 / 20000], ['BPA con deuda en el año malo', -0.25, '€', () => (4000 - 6000) / 8000], ['BAII con el que da igual tener deuda', 10000, '€', () => 200000 * 0.05]],
      ['Sin deuda, año bueno: 18.000 / 20.000 = 0,90 €.', 'Con deuda, los intereses son 6.000 €: 13.500 / 8.000 = 1,6875 €.', 'Sin deuda, año malo: 3.000 / 20.000 = 0,15 €.', 'Con deuda, año malo: faltan 2.000 €, que son −0,25 € por acción.', 'Da igual si el ROA es del 5 %: BAII de 10.000 €.']),
    P(10, 't4-liquidez', 2, 'Una juguetería en enero', '<p>Una juguetería tiene existencias de 84.000 €, clientes de 6.000 € y caja de 15.000 €. Vencen 60.000 € este año. En enero liquida 50.000 € de juguetes por 35.000 €, que cobra al contado, y con ese dinero paga a proveedores.</p>', 'Tras la liquidación, la caja queda igual: entra y sale el mismo dinero.', [
      ['Ratio de liquidez antes', 1.75, '', () => 105 / 60], ['Ratio de tesorería antes', 0.35, '', () => 21 / 60], ['Ratio de liquidez después', 2.2, '', () => (34 + 6 + 15) / 25], ['Ratio de tesorería después', 0.84, '', () => 21 / 25]],
      ['Antes: 105 / 60 = 1,75 y 21 / 60 = 0,35.', 'Quedan existencias de 34.000 € y vencen 25.000 €.', 'Después: 55 / 25 = 2,2 y 21 / 25 = 0,84.', 'Ha perdido 15.000 € al rebajar, pero ahora puede pagar. Es el precio de haber comprado de más.']),
    P(11, 't4-rotacion', 2, 'El almacén de una tienda de sofás', '<p>Una tienda vende 730.000 € al año. Lo vendido le costó 438.000 €. Tiene 109.500 € en existencias y 60.000 € pendientes de cobrar.</p>', 'Usa el coste para el almacén y las ventas para los clientes.', [
      ['Rotación de existencias', 4, 'veces', () => 438 / 109.5], ['Días de almacén', 91.25, 'días', () => 365 / 4], ['Días de cobro', 30, 'días', () => 60 / 730 * 365], ['Dinero que se libera si el almacén rota 6 veces', 36500, '€', () => 109500 - 438000 / 6]],
      ['Rotación: 438.000 / 109.500 = 4 veces.', 'Días: 365 / 4 = 91,25.', 'Cobro: 60.000 / 730.000 × 365 = 30 días.', 'Con 6 vueltas bastan 438.000 / 6 = 73.000 €. Se liberan 36.500 €.']),
    P(12, 't4-endeudamiento', 2, '¿Le prestarías a este camping?', '<p>Un camping tiene un activo de 500.000 €. Debe 210.000 € a largo plazo al banco y 90.000 € a corto, todos a proveedores. Su BAII es de 45.000 €, paga 15.000 € de intereses, gana 22.500 € netos y amortiza 30.000 €.</p>', 'La deuda con coste es solo la del banco.', [
      ['Endeudamiento', 0.6, '', () => 300 / 500], ['Calidad de la deuda', 0.3, '', () => 90 / 300], ['Coste de la deuda con coste', 7.14, '%', () => 100 * 15 / 210], ['Cobertura de intereses', 3, 'veces', () => 45 / 15], ['Capacidad de devolución', 0.25, '', () => (22.5 + 30) / 210]],
      ['Endeudamiento: 300 / 500 = 0,60, en el límite del tramo orientativo.', 'Calidad: 90 / 300 = 0,30. Poca deuda urgente.', 'Coste: 15 / 210 = 7,14 %.', 'Cobertura: 45 / 15 = 3 veces.', 'Devolución: 52,5 / 210 = 0,25. Tardaría unos cuatro años en devolver el préstamo con lo que genera. Puede con lo que debe, pero le queda poco margen para más.']),
    P(13, 't4-diagnostico', 3, 'Diagnóstico de una cervecería', '<p>Datos de dos años, en miles de euros:</p><table><tr><th></th><th>Año 1</th><th>Año 2</th></tr><tr><td>Ventas</td><td>400</td><td>420</td></tr><tr><td>BAII</td><td>40</td><td>42</td></tr><tr><td>Intereses</td><td>4</td><td>18</td></tr><tr><td>Activo total</td><td>250</td><td>420</td></tr><tr><td>Fondos propios</td><td>150</td><td>168</td></tr></table><p>El impuesto es del 25 %. Ha comprado una segunda fábrica con un préstamo.</p>', 'Compara margen, rotación y ROE de los dos años. Una sola decisión lo explica todo.', [
      ['Margen de explotación del año 2', 10, '%', () => 100 * 42 / 420], ['Rotación del año 1', 1.6, 'veces', () => 400 / 250], ['Rotación del año 2', 1, 'veces', () => 420 / 420], ['ROA del año 2', 10, '%', () => 100 * 42 / 420], ['ROE del año 1', 18, '%', () => 100 * 36 * 0.75 / 150], ['ROE del año 2', 10.71, '%', () => 100 * 24 * 0.75 / 168]],
      ['El margen no cambia: 10 % los dos años. El problema no está en precios ni costes.', 'La rotación baja de 1,6 a 1: hay mucho más activo y casi las mismas ventas.', 'El ROA pasa del 16 al 10 %.', 'La ROE pasa del 18 al 10,71 %: además de rendir menos, paga más intereses.', 'La segunda fábrica aún no se nota en las ventas. Hay que llenarla, usarla para otras marcas o vender la antigua.']),
    P(14, 't4-diagnostico', 3, 'Reconstruir un balance con ratios', '<p>De una empresa sabes que vende 1.200.000 €, que su activo rota 1,5 veces, que su endeudamiento es 0,55, que la calidad de su deuda es 0,4 y que su liquidez es 1,5.</p>', 'Empieza por la rotación, que te da el activo total.', [
      ['Activo total', 800000, '€', () => 1200000 / 1.5], ['Patrimonio neto', 360000, '€', () => 800000 * 0.45], ['Pasivo corriente', 176000, '€', () => 440000 * 0.4], ['Activo corriente', 264000, '€', () => 176000 * 1.5], ['Fondo de maniobra', 88000, '€', () => 264000 - 176000]],
      ['Activo: 1.200.000 / 1,5 = 800.000 €.', 'Pasivo: 0,55 × 800.000 = 440.000 €. Patrimonio neto: 360.000 €.', 'Pasivo corriente: 0,4 × 440.000 = 176.000 €.', 'Activo corriente: 1,5 × 176.000 = 264.000 €.', 'Fondo de maniobra: 88.000 €.'])],

  preguntas: [
    Q('t4-mapa', 1, 1, O('df-t4-q1', 'Una empresa grande gana 2 millones y otra pequeña, 50.000 €. ¿Qué necesitas para saber cuál es más rentable?', 'Lo que se ha invertido en cada una', [['El número de empleados', 'Dice el tamaño, no lo que rinde el dinero.'], ['Sus ventas del año anterior', 'Dicen si crecen, no cuánto se ha invertido.'], ['Nada más: gana la de 2 millones', 'Puede haber necesitado cien veces más dinero.']], 'La rentabilidad compara lo ganado con lo invertido.')),
    Q('t4-mapa', 2, 1, O('df-t4-q2', 'Un ratio divide las ventas del año entre el activo del 31 de diciembre. ¿Qué precaución conviene tener?', 'El activo de ese día puede no parecerse al del resto del año', [['No se pueden mezclar balance y resultados', 'Se hace en muchos ratios; solo hay que saber leerlo.'], ['Hay que restar antes los intereses', 'No tienen que ver con las ventas ni con el activo.'], ['El resultado debe quedar entre 0 y 1', 'Una rotación puede ser 0,3 o 5.']], 'El balance es una foto. Si ese día es raro, el ratio también. Un saldo medio lo suaviza.')),
    Q('t4-margenes', 1, 2, O('df-t4-q3', 'El margen de explotación sube del 8 al 10 % y el neto baja del 5 al 3 %. ¿Qué ha pasado?', 'El negocio va mejor, pero pesan más los intereses o el impuesto', [['El negocio va peor y el banco lo compensa', 'El margen de explotación ha mejorado.'], ['Han subido los costes de personal', 'Bajaría el margen de explotación.'], ['Han bajado los precios de venta', 'También se notaría en el margen de explotación.']], 'Lo que separa un margen del otro es el resultado financiero, el impuesto y lo extraordinario.')),
    Q('t4-margenes', 2, 2, O('df-t4-q4', 'Una empresa industrial gana 8.000 € con su negocio, 60.000 € con inversiones en bolsa y paga 17.000 € de impuesto. ¿Qué destacarías?', 'Casi todo el beneficio no viene de su actividad', [['Que el impuesto es demasiado alto', 'Es el 25 % de 68.000 €, lo normal.'], ['Que su margen de explotación es excelente', 'El negocio solo aporta 8.000 €.'], ['Que tiene un beneficio de muy buena calidad', 'Depende de la bolsa, que puede caer mañana.']], 'Si la bolsa baja, queda un negocio que casi no gana.', { cuenta: () => 0.25 * 68000 })),
    Q('t4-roa', 1, 2, M('df-t4-q5', 'Una empresa tiene fondos propios de 180.000 €, deudas de 220.000 €, un beneficio neto de 21.000 €, un impuesto de 7.000 € y unos intereses de 8.000 €. ¿Cuál es su ROA?', 9, '%', () => 100 * (21 + 7 + 8) / 400, 'BAII: 21.000 + 7.000 + 8.000 = 36.000 €. Activo: 400.000 €. ROA: 9 %. Hay que subir por la cuenta de resultados.', { tolAbs: 0.05 })),
    Q('t4-roa', 2, 2, M('df-t4-q6', 'Una empresa quiere un ROA del 14 %. Su margen de explotación es del 7 %. ¿Cuántas veces debe rotar su activo?', 2, 'veces', () => 14 / 7, '14 % / 7 % = 2 veces: 2 € vendidos por cada euro de activo.')),
    Q('t4-roa', 3, 2, O('df-t4-q7', 'Una empresa no compra ni vende activos y repite ventas y BAII. Cada año amortiza y usa ese dinero para devolver deuda. ¿Qué le pasa a su ROA?', 'Sube, aunque el negocio no mejore', [['Baja, porque las máquinas son más viejas', 'El valor en libros baja, y eso sube el ratio.'], ['No cambia, porque el BAII es el mismo', 'El denominador sí cambia: el activo es menor.'], ['Baja, porque la amortización es un gasto', 'Ya está restada en un BAII que se repite.']], 'El activo pierde valor en libros. El mismo BAII entre menos activo da más.')),
    Q('t4-roe', 1, 2, O('df-t4-q8', '¿Qué división da la rentabilidad financiera?', 'Beneficio neto / fondos propios', [['BAII / activo total', 'Es la rentabilidad económica.'], ['Beneficio neto / ventas', 'Es el margen neto.'], ['Ventas / fondos propios', 'Dice cuánto se vende por cada euro propio, no cuánto se gana.']], 'Arriba, lo que queda para los socios. Abajo, lo que han puesto los socios.')),
    Q('t4-roe', 1, 3, M('df-t4-q9', 'Una empresa tiene un ROE del 16 % y unos fondos propios de 150.000 €. Su impuesto es del 25 % y paga 8.000 € de intereses. ¿Cuál es su BAII?', 40000, '€', () => 0.16 * 150000 / 0.75 + 8000, 'Beneficio neto: 24.000 €. Antes de impuestos: 24.000 / 0,75 = 32.000 €. BAII: 40.000 €.')),
    Q('t4-apalancamiento', 2, 3, M('df-t4-q10', 'Una empresa sin impuestos tiene un ROA del 9 % y una ROE del 15 %. Debe 2 € por cada euro propio. ¿Cuánto le cuesta la deuda?', 6, '%', () => 9 - (15 - 9) / 2, '15 = 9 + (9 − i) × 2. Entonces 9 − i = 3 e i = 6 %.', { tolAbs: 0.05 })),
    Q('t4-apalancamiento', 3, 3, O('df-t4-q11', 'Una empresa tiene un ROA del 12 %, deuda al 9 %, medio euro de deuda por cada euro propio y un impuesto del 25 %. ¿Qué es verdad?', 'La ROE queda por debajo del ROA, pero la deuda ayuda a los socios', [['La ROE supera al ROA y la deuda ayuda a los socios', 'La ROE es 10,1 %: menor que 12 %.'], ['La ROE queda por debajo del ROA porque la deuda es cara', 'La deuda cuesta menos de lo que rinde el negocio. Es el impuesto.'], ['La deuda no influye, porque es pequeña', 'Suma 1,1 puntos a la ROE.']], 'ROE: [12 + 3 × 0,5] × 0,75 = 10,1 %. Sin deuda sería 12 × 0,75 = 9 %.', { cuenta: () => (12 + 3 * 0.5) * 0.75 })),
    Q('t4-apalancamiento', 1, 2, O('df-t4-q12', 'El negocio rinde un 10 % y el banco presta al 10 %. ¿Qué hace la deuda con la rentabilidad de los socios, sin impuestos?', 'Nada: ni la sube ni la baja', [['La sube, porque ponen menos dinero', 'Ponen menos, pero también reciben menos en la misma proporción.'], ['La baja, porque pagan intereses', 'Los intereses salen justos de lo que rinde el dinero prestado.'], ['La duplica si la mitad es deuda', 'Solo lo haría con una deuda gratis.']], 'ROA − i es cero, así que la palanca no mueve nada.')),
    Q('t4-roic', 1, 2, O('df-t4-q13', '¿Por qué el ROIC deja fuera a los proveedores?', 'Porque no piden rentabilidad por el dinero que dejan', [['Porque su deuda vence en menos de un año', 'Un crédito del banco a seis meses sí cuenta.'], ['Porque no aparecen en el balance', 'Están en el pasivo corriente.'], ['Porque se pagan con el beneficio neto', 'Se pagan con la caja, y son un coste anterior al BAII.']], 'El ratio mide lo que rinde el dinero que hay que remunerar: el de los socios y el de los bancos.')),
    Q('t4-roic', 1, 2, O('df-t4-q14', 'Dos empresas iguales solo se diferencian en que una tiene más deuda bancaria y menos fondos propios. ¿Cómo son sus ROIC?', 'Iguales', [['Mayor el de la que tiene más deuda', 'Eso puede pasar con la ROE.'], ['Menor el de la que tiene más deuda', 'Los intereses no entran en el NOPAT.'], ['No se puede saber sin el tipo de interés', 'El tipo de interés no aparece en el ROIC.']], 'El NOPAT sale del BAII, y el capital invertido suma los dos tipos de dinero. El reparto no importa.')),
    Q('t4-riesgo', 2, 2, O('df-t4-q15', '¿Qué le hace la deuda a la ROE de una empresa con ventas muy variables?', 'La hace subir y bajar más', [['La hace más estable, porque los intereses son fijos', 'Al ser fijos, pesan más en los años malos.'], ['La sube siempre', 'En los años malos la baja.'], ['No le afecta: solo cambia el ROA', 'Es al revés: el ROA no nota la deuda.']], 'Los intereses no bajan cuando bajan las ventas. Por eso los negocios inestables aguantan menos deuda.')),
    Q('t4-riesgo', 1, 3, M('df-t4-q16', 'Una empresa de 300.000 € tiene 30.000 acciones y ninguna deuda. Pide 100.000 € al 6 % y recompra 10.000 acciones. Su BAII es de 36.000 € y el impuesto, del 25 %. ¿Cuánto sube el beneficio por acción?', 0.225, '€', () => (36000 - 6000) * 0.75 / 20000 - 36000 * 0.75 / 30000, 'Antes: 27.000 / 30.000 = 0,90 €. Después: 22.500 / 20.000 = 1,125 €. Sube 0,225 €.', { tolAbs: 0.003 })),
    Q('t4-riesgo', 3, 2, O('df-t4-q17', '¿Qué empresa puede soportar más deuda sin asustar a los bancos?', 'Una distribuidora de agua con contratos a 25 años', [['Una productora de cine independiente', 'Sus ingresos dependen de cada estreno.'], ['Una empresa nueva de aplicaciones', 'Aún no se sabe si tendrá ingresos.'], ['Una tienda de moda de temporada', 'Sus ventas cambian mucho de un año a otro.']], 'Los ingresos seguros permiten comprometerse a pagos fijos.')),
    Q('t4-liquidez', 1, 2, O('df-t4-q18', 'Una empresa tiene una liquidez de 0,8 y cobra al contado. ¿Va a dejar de pagar?', 'No necesariamente: si cobra antes de pagar, puede funcionar así', [['Sí: por debajo de 1 no puede pagar', 'El ratio no tiene en cuenta el dinero que entra cada día.'], ['No: la liquidez solo importa a largo plazo', 'Es justo un ratio de corto plazo.'], ['Sí, salvo que tenga muchas existencias', 'Las existencias ya están contadas en ese 0,8.']], 'Es el caso de muchos supermercados. En una fábrica que cobra a 90 días sería una alarma.')),
    Q('t4-liquidez', 2, 3, M('df-t4-q19', 'Una empresa tiene un activo corriente de 90.000 € y un pasivo corriente de 60.000 €. ¿Cuánto debe pagar a proveedores con su caja para que la liquidez llegue a 2?', 30000, '€', () => 2 * 60000 - 90000, '(90 − x) / (60 − x) = 2, de donde x = 30. Comprueba: 60 / 30 = 2.')),
    Q('t4-rotacion', 1, 2, O('df-t4-q20', 'Una librería calcula la rotación del almacén con las ventas en vez de con su coste. ¿Qué error comete?', 'Le sale una rotación más alta de la real', [['Le sale una rotación más baja de la real', 'Las ventas son mayores que el coste: el ratio sube.'], ['Ninguno: el resultado es el mismo', 'Solo si vendiera sin ganar nada.'], ['Le salen días en vez de veces', 'Las dos cuentas dan veces.']], 'Las ventas incluyen la ganancia, y el almacén está valorado a coste.')),
    Q('t4-rotacion', 2, 2, M('df-t4-q21', 'La rotación de clientes de una empresa es de 7,3 veces y vende 511.000 €. ¿Cuánto le deben sus clientes?', 70000, '€', () => 511000 / 7.3, '511.000 / 7,3 = 70.000 €. Son 50 días de ventas.')),
    Q('t4-endeudamiento', 1, 2, M('df-t4-q22', 'Una empresa tiene una autonomía (fondos propios / pasivo) de 0,25. ¿Cuál es su endeudamiento (pasivo / activo)?', 0.8, '', () => 1 / 1.25, 'Por cada euro de deuda hay 0,25 € propios: el activo es 1,25. Endeudamiento: 1 / 1,25 = 0,8. Muy alto.')),
    Q('t4-endeudamiento', 2, 2, O('df-t4-q23', 'Una empresa cambia un crédito de 50.000 € a tres meses por un préstamo de 50.000 € a seis años. ¿Qué ratios mejoran?', 'La liquidez y la calidad de la deuda', [['El endeudamiento y la garantía', 'Debe lo mismo y tiene el mismo activo.'], ['El ROA y el margen de explotación', 'El negocio no ha cambiado.'], ['La autonomía y la rotación', 'No cambian ni los fondos propios, ni el pasivo, ni el activo.']], 'Solo cambia el vencimiento. Mejoran los ratios que miran el corto plazo.')),
    Q('t4-endeudamiento', 3, 3, O('df-t4-q24', 'La cobertura de intereses es de 6 veces y la capacidad de devolución, de 0,05. ¿Cómo lo lees?', 'Paga bien los intereses, pero genera poco para devolver el principal', [['No puede pagar ni los intereses', 'El BAII es seis veces los intereses.'], ['Devolverá la deuda en pocos meses', 'Con 0,05 tardaría unos 20 años.'], ['Su deuda es muy cara', 'Con esa cobertura, los intereses pesan poco.']], 'Son dos preguntas distintas: pagar el alquiler del dinero y devolver el dinero.', { cuenta: () => 1 / 0.05 })),
    Q('t4-diagnostico', 1, 2, O('df-t4-q25', 'Una empresa compra una fábrica de 2 millones con créditos a un año. ¿Qué ratio avisa antes del problema?', 'La liquidez', [['El margen de explotación', 'No dice nada sobre cuándo vencen las deudas.'], ['La rotación de clientes', 'La compra no cambia lo que deben los clientes.'], ['La cobertura de intereses', 'Avisa de si gana para los intereses, no de que hay que devolver todo en un año.']], 'Sube mucho lo que vence en un año, y el activo corriente no. La fábrica tardará años en dar ese dinero.')),
    Q('t4-diagnostico', 3, 3, O('df-t4-q26', 'El ROA de una empresa cae porque el almacén ha crecido mucho. ¿Qué propuesta es la más directa?', 'Comprar menos y dar salida a lo que sobra', [['Negociar un tipo de interés más bajo', 'No toca ni el BAII ni el activo.'], ['Ampliar capital', 'Entra dinero, sube el activo y el ROA baja más.'], ['Alargar el plazo de los préstamos', 'Da tiempo para pagar, pero el almacén sigue lleno.']], 'La recomendación tiene que atacar la causa: activo que no ayuda a vender.'))].concat(DF_EXAMEN.t4)
});
})();
