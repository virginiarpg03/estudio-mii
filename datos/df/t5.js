/* Dirección Financiera, Tema 5. Lecciones, preguntas y problemas propios a partir de las diapositivas del tema.
   Las empresas y las cifras son inventadas. Los interactivos están en comun5.js y los ejercicios de clase, en privado/t5.js. */
(() => {
const r = String.raw, p = x => x.startsWith('<') ? x : `<p>${x}</p>`, { va, bono, tir, cuota } = DF5;
/* O: pregunta de opciones, con la buena primero (la web las baraja). M: pregunta numérica */
const O = (id, texto, buena, malas, explica, mas = {}) => ({ id, tipo: 'una', correcta: 0, texto, opciones: [buena, ...malas.map(x => x[0])], porque: ['', ...malas.map(x => x[1])], explica: p(explica), ...mas });
const M = (id, texto, valor, unidad, calc, explica, mas = {}) => ({ id, tipo: 'num', texto, valor, unidad, calc, explica: p(explica), ...mas });
const B = { 't5-mapa': 'Fuentes de financiación', 't5-credito': 'Financiación bancaria', 't5-leasing': 'Leasing y renting', 't5-publica': 'Fuentes de financiación', 't5-bonos': 'Bonos', 't5-tir': 'Bonos', 't5-acciones': 'Acciones y capital', 't5-dividendos': 'Valoración de acciones', 't5-per': 'Valoración de acciones', 't5-elegir': 'Fuentes de financiación' };
const Q = (leccion, paso, nivel, q) => ({ ...q, leccion, paso: `${leccion}-paso-${paso}`, bloque: B[leccion], nivel, fuente: 'Pregunta propia' });
const K = (n, leccion, a, b) => ({ id: 'df-t5-k' + n, leccion, a, b: p(b) });
/* P: problema por apartados; la solución es una lista de pasos. El quinto dato de un apartado es su margen */
const P = (n, leccion, nivel, titulo, texto, pista, ap, pasos) => ({ id: 'df-t5-p' + n, leccion, bloque: B[leccion], titulo, tipo: 'num', nivel, fuente: 'Ejercicio propio', texto, pista, apartados: ap.map(([texto, valor, unidad, calc, tol]) => ({ texto, valor, unidad, calc, ...(tol || unidad === '%' ? { tolAbs: tol || 0.05 } : {}) })), explica: '<ol>' + pasos.map(x => '<li>' + x + '</li>').join('') + '</ol>' });
const c = n => 'df-t5-c' + n;

TEMA({
  asignatura: 'df', id: 't5', numero: '5', titulo: 'Fuentes de financiación', corto: 'Financiación',

  lecciones: [
    { id: 't5-mapa', titulo: 'De dónde puede salir el dinero', minutos: 13, bloque: B['t5-mapa'], fuente: 'Diapositivas T5, pp. 4–7',
      objetivo: 'Ordenar las fuentes de financiación y elegir una según para qué hace falta el dinero.',
      cierre: ['Lo que dura mucho se paga con dinero a largo plazo. Lo del día a día, en parte a corto.', 'Internas: beneficios y capital. Externas: proveedores, bancos y ayudas.', 'Cuanto más joven y arriesgada es la empresa, más depende del capital y menos de los bancos.'],
      pasos: [
      { id: 't5-mapa-paso-1', titulo: 'Primero, para qué hace falta', montar: DF5.situacion, html: r`
        <p>Pagar una nave con una póliza que vence en un año es peligroso: la nave tardará veinte en dar su dinero. Y pedir un préstamo a veinte años para un apuro de tres semanas es caro y lento. La primera pregunta no es quién presta, sino <b>para qué y cuánto tiempo</b>.</p>
        <table><thead><tr><th>Necesidad</th><th>Dura</th><th>Se suele pagar con</th></tr></thead><tbody><tr><td>El día a día: las NOF</td><td>Se repite cada ciclo</td><td>Fondo de maniobra y crédito a corto</td></tr><tr><td>Empezar un negocio</td><td>Años, con mucho riesgo</td><td>Capital</td></tr><tr><td>Aguantar una mala racha</td><td>No se sabe</td><td>Capital o deuda a largo, difícil de conseguir</td></tr><tr><td>Crecer</td><td>Años</td><td>Beneficios, deuda a largo y capital</td></tr></tbody></table>
        <p>Conviene pedir antes de que falte. Una empresa que crece con beneficios encuentra dinero con más facilidad que otra que ya no puede pagar.</p>`,
        confusion: 'Las NOF se renuevan sin parar. Por eso una parte es, en la práctica, permanente, y conviene cubrirla con dinero a largo plazo.',
        comprueba: [
          O(c(1), 'Una bodega necesita 400.000 € para barricas que usará doce años. ¿Qué encaja mejor?', 'Un préstamo a diez años', [['Una póliza de crédito a un año', 'Vencería mucho antes de que las barricas den ese dinero.'], ['Descontar las facturas de sus clientes', 'Sirve para cobrar antes unas semanas, no para una inversión larga.'], ['Retrasar el pago a los proveedores', 'Da unas semanas y estropea la relación.']], 'La deuda debe durar algo parecido a lo que paga.'),
          O(c(2), '¿Con qué se financian normalmente las NOF?', 'Una parte con fondo de maniobra y otra con crédito a corto', [['Todas con capital nuevo cada año', 'Sería lento y caro para algo que cambia cada mes.'], ['Todas con préstamos a veinte años', 'Pagarías intereses también cuando no hiciera falta el dinero.'], ['Con la venta de inmovilizado', 'Eso se hace una vez, y las NOF se repiten.']], 'La parte estable se cubre con dinero a largo plazo. Los picos, con una póliza.')] },
      { id: 't5-mapa-paso-2', titulo: 'El mapa: internas y externas', html: r`
        <p>Las fuentes se ordenan por dos preguntas: de dónde viene el dinero y cuándo hay que devolverlo.</p>
        <table><thead><tr><th>Origen</th><th>Plazo</th><th>Fuentes</th></tr></thead><tbody><tr><td>Interno</td><td>No se devuelve</td><td>Beneficios que se quedan y capital de los socios</td></tr><tr><td>Externo, espontáneo</td><td>Corto</td><td>Proveedores, impuestos y nóminas pendientes</td></tr><tr><td>Externo, negociado</td><td>Corto</td><td>Póliza de crédito, factoring, confirming</td></tr><tr><td>Externo, negociado</td><td>Largo</td><td>Préstamo, leasing, renting, bonos, ayudas</td></tr></tbody></table>
        <p>Así se financia una cadena de panaderías, en miles de euros:</p>
        ${GRAF.partido('De dónde vienen 900', [['Beneficios guardados', 180, 'n'], ['Capital', 220, 'n'], ['Préstamos', 300, 'p'], ['Póliza', 60, 'p'], ['Proveedores', 140, 'x']], {})}
        <h3>¿Y vender una nave que sobra?</h3>
        <p>También da dinero, y sale de la propia empresa. No aumenta la financiación: cambia un activo por otro. Es una forma interna de conseguir caja, pero solo se puede usar una vez.</p>`,
        confusion: 'En la asignatura, ampliar capital va con las fuentes internas, porque el dinero es de los socios. Otros libros lo llaman externo, porque entra de fuera. En los dos casos son fondos propios.',
        comprueba: [
          O(c(3), '¿Cuál de estas es una fuente interna?', 'El beneficio que no se reparte', [['El plazo que da un proveedor', 'Es dinero de otra empresa: externo y espontáneo.'], ['Una póliza de crédito', 'Es externa y hay que negociarla.'], ['Un leasing', 'Lo da una entidad financiera: es externo.']], 'Lo ha generado la propia empresa con su actividad.'),
          O(c(4), 'Una imprenta vende un local vacío para comprar una máquina. ¿Qué pasa con su financiación total?', 'Nada: ha cambiado un activo por otro', [['Aumenta, porque entra dinero', 'Entra dinero, pero sale un local del mismo valor.'], ['Aumenta la deuda', 'No ha pedido nada prestado.'], ['Baja el patrimonio neto', 'Solo bajaría si vendiera con pérdida.']], 'Pasivo y patrimonio neto siguen igual, si vende por su valor contable.')] },
      { id: 't5-mapa-paso-3', titulo: 'La edad de la empresa cuenta', montar: DF5.etapas, html: r`
        <p>Un banco presta a quien puede demostrar que devolverá. Una empresa de tres meses no puede demostrar nada. Por eso, al principio, el dinero llega de quien asume el riesgo a cambio de una parte del negocio.</p>
        <p>Entre la primera inversión y las primeras ganancias se gasta más de lo que entra. A ese tramo se le llama <b>valle de la muerte</b>, porque muchas empresas se quedan sin caja ahí.</p>
        <h3>Cuando ya es grande: los mercados</h3>
        <p>Una empresa conocida puede saltarse al banco y pedir dinero directamente a los inversores:</p>
        <table><thead><tr><th>Mercado</th><th>Qué se negocia</th></tr></thead><tbody><tr><td>Bolsa</td><td>Acciones de empresas grandes</td></tr><tr><td>BME Growth</td><td>Acciones de empresas medianas en crecimiento</td></tr><tr><td>AIAF</td><td>Deuda de empresas</td></tr><tr><td>MARF</td><td>Deuda de empresas medianas</td></tr><tr><td>MEFF</td><td>Futuros y opciones</td></tr></tbody></table>
        <p>Dos vigilantes que conviene no mezclar: la <b>CNMV</b> supervisa los mercados de valores y el <b>Banco de España</b>, a los bancos.</p>`,
        confusion: 'BME Growth y MARF suenan parecido. En el primero se venden acciones; en el segundo, deuda.',
        comprueba: [
          O(c(5), 'Una empresa de dos meses, sin ventas, busca 50.000 €. ¿Quién es más probable que se los dé?', 'Un inversor particular, a cambio de una parte', [['Un banco, con un préstamo a diez años', 'No tiene historial ni ingresos con los que pagar cuotas.'], ['Los compradores de bonos en el MARF', 'Ese mercado es para empresas con años de cuentas.'], ['La bolsa, vendiendo acciones', 'Pide un tamaño y unos requisitos que aún no cumple.']], 'Quien entra al principio puede perderlo todo. Por eso pide una parte del negocio, no intereses.'),
          O(c(6), '¿Quién vigila que una empresa cotizada informe bien a sus inversores?', 'La CNMV', [['El Banco de España', 'Vigila a los bancos.'], ['El ICO', 'Da financiación: no supervisa mercados.'], ['El MARF', 'Es un mercado, no un supervisor.']], 'Es la Comisión Nacional del Mercado de Valores.')] }] },

    { id: 't5-credito', titulo: 'Póliza y préstamo: cuánto cuestan de verdad', minutos: 13, bloque: B['t5-credito'], fuente: 'Diapositivas T5, pp. 9–13',
      objetivo: 'Calcular el coste real de una póliza y de un préstamo, con sus comisiones.',
      cierre: ['Póliza: pagas intereses por lo que usas y una comisión por lo que no usas.', 'Préstamo: recibes todo el primer día y lo devuelves con un calendario.', 'Compara siempre el coste efectivo, no el tipo que anuncian.'],
      pasos: [
      { id: 't5-credito-paso-1', titulo: 'La póliza: un límite que usas cuando quieres', montar: DF5.poliza, html: r`
        <p>Una floristería cobra casi todo en febrero y mayo, pero paga nóminas todo el año. No necesita 100.000 € fijos: unos meses usa 90.000 y otros, nada. Para eso existe la <b>póliza</b> o cuenta de crédito. El banco pone un límite y ella saca y devuelve lo que quiere.</p>
        <table><thead><tr><th>Concepto</th><th>Se paga por</th></tr></thead><tbody><tr><td>Interés deudor</td><td>Lo que has usado</td></tr><tr><td>Comisión de no disposición</td><td>Lo que podrías usar y no usas</td></tr><tr><td>Interés de excedido</td><td>Lo que pasa del límite; es muy caro</td></tr><tr><td>Interés acreedor</td><td>Lo que tienes a favor; te lo pagan a ti y suele ser mínimo</td></tr><tr><td>Apertura y estudio</td><td>Abrir la póliza, una sola vez</td></tr></tbody></table>
        <h3>Un año de la floristería</h3>
        <p>Límite de 100.000 €, saldo medio usado de 60.000 € al 7 %, un 0,5 % por lo no usado y otro 0,5 % de apertura:</p>
        ${GRAF.cascada('Lo que paga en un año', [['Intereses: 60.000 × 7 %', 4200], ['No usado: 40.000 × 0,5 %', 200], ['Apertura: 100.000 × 0,5 %', 500], ['Total', 0, 'total']], { u: '€', d: 0, mas: 'g', total: 'g' })}
        <p>Son 4.900 € por usar 60.000 €: un 8,17 %, no un 7 %.</p>`,
        confusion: 'La asignatura llama también «crédito comercial» a esta póliza. En muchos libros, crédito comercial es el plazo que te da un proveedor. Lee bien de cuál se habla.',
        comprueba: [
          M(c(7), 'Una póliza de 50.000 € cobra un 8 % por lo usado y un 1 % por lo no usado. El saldo medio usado es de 20.000 €. ¿Cuánto se paga en un año, sin apertura?', 1900, '€', () => 20000 * 0.08 + 30000 * 0.01, '20.000 × 8 % = 1.600 €. 30.000 × 1 % = 300 €. Total: 1.900 €.'),
          O(c(8), 'Una empresa abre una póliza de 200.000 € y no la usa en todo el año. ¿Qué paga?', 'La apertura y la comisión por lo no usado', [['Nada, porque no ha usado dinero', 'El banco cobra por tenerlo reservado.'], ['Intereses por los 200.000 €', 'Los intereses solo se pagan por lo usado.'], ['El interés de excedido', 'Se paga al pasar del límite.']], 'Tener una reserva disponible también cuesta. Por eso no conviene pedir un límite enorme.')] },
      { id: 't5-credito-paso-2', titulo: 'El préstamo y sus comisiones', montar: DF5.comisiones, html: r`
        <p>En un préstamo recibes todo el dinero el primer día y lo devuelves con un calendario. El Tema 3 explica cómo se calculan las cuotas. Aquí falta una pregunta: ¿cuánto cuesta <b>de verdad</b>?</p>
        <p>Pides 50.000 € al 6 % a tres años. La cuota es de 18.705,49 €. Pero el banco se queda 1.000 € de comisión el primer día: recibes 49.000 €. El coste efectivo es el tipo que iguala lo que recibes con lo que pagas:</p>
        \[ 49\,000 = \frac{18\,705{,}49}{1+i} + \frac{18\,705{,}49}{(1+i)^2} + \frac{18\,705{,}49}{(1+i)^3} \]
        <p>Sale un <b>7,10 %</b>. No se puede despejar: se prueba con distintos tipos, o se usa la función TIR de una hoja de cálculo.</p>
        ${GRAF.barras('El mismo préstamo', [['Tipo anunciado', 6, 'x', '6 %'], ['Coste efectivo', 7.1, 'g', '7,10 %']], {})}
        <p>El banco mira sobre todo dos cosas: si la empresa genera dinero para pagar y qué garantías ofrece. También puede pedir que se contrate un seguro. Todo lo que te obliguen a pagar cuenta en el coste.</p>`,
        confusion: 'Una comisión de apertura del 2 % no sube el coste un 2 % al año. Se paga una vez y se reparte entre los años que dura el préstamo.',
        comprueba: [
          O(c(9), 'Dos préstamos al 5 % tienen la misma comisión de apertura. Uno dura un año y otro, diez. ¿Cuál tiene un coste efectivo mayor?', 'El de un año', [['El de diez años', 'La comisión se reparte entre muchos más años.'], ['Los dos igual, porque el tipo es el mismo', 'La comisión pesa distinto según el plazo.'], ['Ninguno: los dos cuestan un 5 %', 'Los dos cuestan más, porque recibes menos dinero.']], 'La misma comisión pesa mucho más si solo hay un año para repartirla.'),
          M(c(10), 'Pides 10.000 € a un año al 6 %. Te cobran 200 € al darte el dinero. ¿Cuál es el coste efectivo?', 8.16, '%', () => 100 * (10600 / 9800 - 1), 'Recibes 9.800 € y devuelves 10.600 €. 10.600 / 9.800 − 1 = 8,16 %.', { tolAbs: 0.05 })] },
      { id: 't5-credito-paso-3', titulo: 'Cuatro formas de cubrir unas semanas', html: r`
        <p>El factoring y el confirming ya salieron en el Tema 3. Aquí se comparan con la póliza y el descuento, porque los cuatro sirven para lo mismo: que no falte dinero mientras cobras o pagas.</p>
        <table><thead><tr><th>Herramienta</th><th>La usa</th><th>Punto fuerte</th></tr></thead><tbody><tr><td>Póliza</td><td>Quien tiene picos de caja</td><td>Pagas por lo que usas</td></tr><tr><td>Descuento</td><td>Quien vende a crédito</td><td>Cobras hoy una factura concreta</td></tr><tr><td>Factoring</td><td>Quien vende a muchos o fuera de España</td><td>Otro cobra por ti; sin recurso, asume el impago</td></tr><tr><td>Confirming</td><td>Quien compra a muchos</td><td>El banco paga a tus proveedores y te puede dar más plazo</td></tr></tbody></table>
        <h3>Un ejemplo con números</h3>
        <p>Te deben 90.000 € a 60 días. La póliza cobra un 8 % anual. El factoring sin recurso, un 6 % anual más un 0,8 % de la factura:</p>
        ${GRAF.barras('Coste de tener el dinero hoy', [['Póliza', 1200, 'g'], ['Factoring sin recurso', 1620, 'g']], { u: '€', d: 0 })}
        <p>El factoring cuesta 420 € más. A cambio, si el cliente no paga, el problema ya no es tuyo y tampoco tienes que perseguirlo. Con un cliente desconocido puede compensar.</p>`,
        confusion: 'El factoring adelanta lo que te deben a ti. El confirming se ocupa de lo que debes tú.',
        comprueba: [
          O(c(11), 'Una empresa exporta a diez países y no conoce bien a sus clientes. ¿Qué le conviene mirar primero?', 'El factoring sin recurso', [['El confirming', 'Sirve para pagar a proveedores.'], ['Una póliza de crédito', 'Da dinero, pero el riesgo de que no paguen sigue siendo suyo.'], ['El descuento de facturas', 'Si el cliente no paga, debe devolver el dinero.']], 'Cobra antes, traspasa el riesgo de impago y otro se ocupa de reclamar.'),
          M(c(12), 'Adelantas 48.000 € durante 90 días al 7 % anual, contando años de 360 días. ¿Cuánto pagas de intereses?', 840, '€', () => 48000 * 0.07 * 90 / 360, '48.000 × 0,07 × 90 / 360 = 840 €.')] }] },

    { id: 't5-leasing', titulo: 'Leasing y renting: usar sin comprar', minutos: 13, bloque: B['t5-leasing'], fuente: 'Diapositivas T5, pp. 14–20',
      objetivo: 'Distinguir leasing, renting y préstamo, y calcular una cuota de leasing.',
      cierre: ['Leasing = alquiler + opción de compra.', 'Renting = alquiler con servicios incluidos. Al acabar, se devuelve.', 'El leasing está en el balance, con su deuda. El renting es un gasto.'],
      pasos: [
      { id: 't5-leasing-paso-1', titulo: 'Tres empresas y un bien', html: r`
        <p>Un taller necesita una fresadora de 30.000 € y no quiere gastar su caja. En un <b>leasing</b>, o arrendamiento financiero, intervienen tres:</p>
        <div class="esquema flujo"><div class="tono-x"><b>Proveedor</b><strong>Vende la máquina</strong><p>La entrega al taller.</p></div><div class="tono-p"><b>Entidad de leasing</b><strong>La compra</strong><p>Es la dueña durante el contrato.</p></div><div class="tono-a"><b>El taller</b><strong>La usa y paga cuotas</strong><p>Al final decide.</p></div></div>
        <p>Al terminar puede <b>comprarla</b> por un precio pactado desde el principio, renovar el contrato o devolverla. Por eso se resume así:</p>
        <p class="formula"><span>Leasing = alquiler + opción de compra</span></p>
        <p>La ventaja es que financia el 100 % del bien. Con un préstamo, el banco suele pedir que pongas una parte.</p>
        <h3>Impuestos</h3>
        <p>Los intereses de la cuota reducen el beneficio que tributa. La parte que devuelve el coste del bien también, con un límite anual, salvo que el bien no se amortice, como un terreno. Así se puede deducir el bien antes que con la amortización normal.</p>`,
        confusion: 'Durante el contrato la máquina es de la entidad de leasing, aunque esté en tu taller y la uses como tuya.',
        comprueba: [
          O(c(13), '¿Qué tiene un leasing que no tiene un alquiler normal?', 'Una opción de compra con el precio fijado', [['Que se pagan cuotas periódicas', 'También se pagan en un alquiler.'], ['Que el bien es tuyo desde el primer día', 'Es de la entidad hasta que ejerces la opción.'], ['Que incluye siempre las averías', 'Eso es propio del renting.']], 'Esa opción lo convierte en una forma de financiar una compra.'),
          O(c(14), 'Una empresa hace un leasing de un terreno. ¿Qué parte de la cuota puede deducir?', 'Solo los intereses', [['Toda la cuota', 'El terreno no se amortiza, y su coste no se deduce.'], ['Solo la parte que devuelve el coste', 'Es justo al revés.'], ['Nada, porque no es suyo', 'Los intereses son un gasto que se puede deducir.']], 'La recuperación del coste solo se deduce si el bien se puede amortizar.')] },
      { id: 't5-leasing-paso-2', titulo: 'Cómo sale la cuota', montar: DF5.cuotaLeasing, html: r`
        <p>La entidad quiere recuperar los 30.000 € con sus intereses. Una parte la cobrará con las cuotas y otra, si compras, con la opción final. Así que la cuota financia el precio menos lo que vale hoy esa opción.</p>
        <p>Con cuatro años, un 6 % y una opción de compra de 3.000 €:</p>
        <p class="formula"><span>Opción, a precio de hoy: 3.000 / 1,06⁴ = 2.376,28 €</span><span>Por financiar: 30.000 − 2.376,28 = 27.623,72 €</span></p>
        <p>Sobre esa cantidad se usa la fórmula de la cuota francesa del Tema 3, y salen <b>7.971,97 €</b> al año:</p>
        \[ \text{Cuota} = \frac{27\,623{,}72 \cdot 0{,}06}{1 - 1{,}06^{-4}} \]
        ${GRAF.partido('Todo lo que pagas si compras: 34.888 €', [['Cuatro cuotas', 31888, 'c'], ['Opción de compra', 3000, 'c']], { u: '€', d: 0 })}
        <p>Los 4.888 € que pasan de 30.000 son los intereses.</p>`,
        confusion: 'No restes la opción de compra tal cual. Se paga dentro de cuatro años, así que hay que llevarla a hoy.',
        comprueba: [
          M(c(15), 'Un leasing de 20.000 € a dos años, al 5 %, tiene una opción de compra de 2.205 €. ¿Cuánto vale hoy esa opción?', 2000, '€', () => 2205 / 1.05 ** 2, '2.205 / 1,05² = 2.000 €. Las cuotas financian los otros 18.000 €.'),
          O(c(16), 'En un leasing subes la opción de compra y no cambias nada más. ¿Qué pasa con las cuotas?', 'Bajan', [['Suben', 'Queda más para el final, así que se paga menos cada año.'], ['No cambian', 'Las cuotas financian lo que no cubre la opción.'], ['Desaparecen', 'Solo si la opción cubriera todo el bien con sus intereses.']], 'Lo que se deja para el final no se paga durante el contrato. En total se pagan más intereses.')] },
      { id: 't5-leasing-paso-3', titulo: 'Renting: pagar por usar', montar: DF5.tresFormas, html: r`
        <p>El renting, o arrendamiento operativo, es un alquiler con servicios: la empresa de renting entrega el bien, lo mantiene, lo asegura y al final se lo lleva. Se usa mucho con coches, ordenadores y fotocopiadoras.</p>
        <table><thead><tr><th></th><th>Leasing</th><th>Renting</th></tr></thead><tbody><tr><td>Quién lo contrata</td><td>Sobre todo empresas</td><td>Empresas y particulares</td></tr><tr><td>Al terminar</td><td>Comprar, renovar o devolver</td><td>Lo normal es devolver</td></tr><tr><td>Mantenimiento</td><td>Lo paga quien lo usa</td><td>Incluido</td></tr><tr><td>Cuota</td><td>Más baja, no depende del uso</td><td>Más alta, depende del uso</td></tr><tr><td>En las cuentas</td><td>Activo y deuda</td><td>Gasto</td></tr></tbody></table>
        <h3>¿Cuándo interesa cada uno?</h3>
        <p>El renting encaja con lo que se queda viejo pronto y no es el corazón del negocio. El leasing, con lo que quieres acabar comprando.</p>
        <p>Los dos contratos atan: salir antes de tiempo se paga caro. Y como el renting no aparece en el balance, dos empresas iguales pueden mostrar un endeudamiento distinto solo por eso.</p>`,
        confusion: 'Que el renting no esté en el pasivo no significa que no haya obligación. Las cuotas hay que pagarlas hasta el final del contrato.',
        comprueba: [
          O(c(17), 'Una consultora necesita 40 portátiles y los cambia cada tres años. ¿Qué encaja mejor?', 'Renting', [['Leasing', 'Tiene sentido si al final los quiere comprar, y estarán viejos.'], ['Préstamo a diez años', 'Seguiría pagando portátiles que ya no usa.'], ['Ampliar capital', 'Es una fuente cara para algo corriente y de poco valor.']], 'Se quedan viejos pronto, necesitan soporte y no los quiere conservar.'),
          O(c(18), 'Una empresa cambia el leasing de sus furgonetas por un renting. ¿Qué se ve en su ratio de endeudamiento?', 'Baja, porque la deuda sale del balance', [['Sube, porque las cuotas son más altas', 'Las cuotas son un gasto; no aparecen en el pasivo.'], ['No cambia, porque debe lo mismo', 'La obligación existe, pero en el renting no se registra como deuda.'], ['Sube, porque pierde un activo', 'Se va el activo y también la deuda que lo pagaba.']], 'La empresa sigue teniendo que pagar cuotas. Por eso conviene leer también la memoria.')] }] },

    { id: 't5-publica', titulo: 'Dinero público', minutos: 6, bloque: B['t5-publica'], fuente: 'Diapositivas T5, p. 21',
      objetivo: 'Saber qué organismo ayuda a cada tipo de proyecto.',
      cierre: ['ICO: préstamos. CDTI: I+D. ENISA: pymes innovadoras.', 'Una subvención no se devuelve si se cumplen sus condiciones.', 'Muchas ayudas llegan tarde: hace falta caja mientras tanto.'],
      pasos: [
      { id: 't5-publica-paso-1', titulo: 'Quién da qué', html: r`
        <p>El Estado y las comunidades también financian empresas. Lo hacen cuando interesa a todos: crear empleo, investigar o abrir negocios donde faltan.</p>
        <table><thead><tr><th>Ayuda</th><th>Para quién</th><th>Qué da</th></tr></thead><tbody><tr><td>ICO</td><td>Autónomos, pymes y entidades</td><td>Préstamos</td></tr><tr><td>CDTI</td><td>Empresas con I+D+i</td><td>Dinero para investigar</td></tr><tr><td>ENISA</td><td>Pymes con ideas nuevas</td><td>Préstamos</td></tr><tr><td>Subvenciones</td><td>Según sector o comunidad</td><td>Dinero que no se devuelve si cumples</td></tr><tr><td>Pago único del paro</td><td>Quien monta su negocio</td><td>El paro pendiente, de una vez</td></tr></tbody></table>
        <h3>Cuánto abarata una subvención</h3>
        <p>Un proyecto cuesta 100.000 €. Consigues 25.000 € de subvención y pides el resto al 6 %. Los intereses del primer año son 4.500 €, un 4,5 % del proyecto:</p>
        ${GRAF.partido('Quién paga el proyecto', [['Subvención', 25000, 'n'], ['Préstamo', 75000, 'p']], { u: '€', d: 0 })}
        <p>Casi siempre hay que gastar primero, justificarlo y esperar el cobro. Si no tienes caja para ese tiempo, la ayuda no te salva.</p>`,
        confusion: 'Un préstamo ICO se devuelve con intereses. Que sea público no lo convierte en una subvención.',
        comprueba: [
          O(c(19), 'Un laboratorio quiere investigar un plástico que se degrade en el mar. ¿A qué organismo se dirige primero?', 'Al CDTI', [['A la CNMV', 'Supervisa los mercados: no da ayudas.'], ['Al MARF', 'Es un mercado de deuda para empresas medianas.'], ['Al Banco de España', 'No presta a empresas.']], 'Es el que canaliza las ayudas a proyectos de investigación, desarrollo e innovación.'),
          M(c(20), 'Una obra de 80.000 € recibe una subvención del 40 %. El resto se pide al 5 %. ¿Cuántos intereses se pagan el primer año?', 2400, '€', () => 80000 * 0.6 * 0.05, 'Se piden 48.000 €. 48.000 × 5 % = 2.400 €.')] }] },

    { id: 't5-bonos', titulo: 'Bonos: qué son y cuánto valen', minutos: 15, bloque: B['t5-bonos'], fuente: 'Diapositivas T5, pp. 23–27',
      objetivo: 'Calcular el precio de un bono y entender por qué se mueve al revés que los tipos.',
      cierre: ['Un bono paga cupones y, al final, el nominal.', 'Precio = valor de hoy de todos esos cobros.', 'Si sube la rentabilidad que pide el mercado, baja el precio.'],
      pasos: [
      { id: 't5-bonos-paso-1', titulo: 'Partir un préstamo en trocitos', html: r`
        <p>Una eléctrica necesita 200 millones. En vez de pedirlos a un banco, los divide en 200.000 trozos de 1.000 € y los vende a miles de inversores. Cada trozo es un <b>bono</b>. Quien lo compra presta 1.000 € y recibe intereses cada año y sus 1.000 € al final.</p>
        ${GRAF.tiempo('Un bono de 1.000 € al 5 %, a tres años, para quien lo compra', [['Hoy', 'Paga el bono', '−1.000 €', 'g'], ['Año 1', 'Cobra el cupón', '+50 €', 'c'], ['Año 2', 'Cobra el cupón', '+50 €', 'c'], ['Año 3', 'Cupón y devolución', '+1.050 €', 'c']])}
        <p>Los 1.000 € son el <b>nominal</b>. El 5 % es el <b>cupón</b>, que se fija al emitirlo y no cambia.</p>
        <h3>Los nombres de la renta fija</h3>
        <p>Todos son deuda dividida en títulos. El nombre cambia según el plazo, quién los emite y cómo pagan. Las letras y los pagarés no dan cupones: se compran más baratos de lo que se cobra al final.</p>
        <table><thead><tr><th>Título</th><th>Plazo</th><th>Quién y cómo</th></tr></thead><tbody><tr><td>Letra</td><td>Hasta un año</td><td>El Estado; se vende por menos y se cobra el nominal</td></tr><tr><td>Pagaré</td><td>Corto</td><td>Empresas; funciona como la letra</td></tr><tr><td>Bono</td><td>De 3 a 10 años</td><td>Paga cupones</td></tr><tr><td>Obligación</td><td>10 años o más</td><td>Paga cupones</td></tr><tr><td>Convertible</td><td>Medio o largo</td><td>Se puede cambiar por acciones</td></tr></tbody></table>`,
        confusion: 'Se llama renta fija porque los cobros están fijados. El precio del bono sí cambia cada día.',
        comprueba: [
          O(c(21), 'Compras una letra por 975 € y en un año cobras 1.000 €. ¿Dónde está tu interés?', 'En la diferencia entre lo que pagas y lo que cobras', [['En un cupón de 25 € que cobras cada trimestre', 'Las letras no pagan cupones.'], ['No hay interés: es una devolución', 'Has pagado 975 € y recibes 25 € más.'], ['En el nominal, que sube cada año', 'El nominal no cambia.']], 'Se emite al descuento. La rentabilidad es 25 / 975 = 2,56 %.', { cuenta: () => 2500 / 975 }),
          O(c(22), '¿Qué diferencia hay entre un bono y una obligación?', 'El plazo: la obligación dura más', [['El bono es deuda y la obligación, capital', 'Los dos son deuda.'], ['El bono lo emite el Estado y la obligación, una empresa', 'Los dos pueden emitir cualquiera de ellos.'], ['Solo el bono paga cupones', 'Los dos los pagan.']], 'Funcionan igual. La costumbre es llamar obligación a la que dura diez años o más.')] },
      { id: 't5-bonos-paso-2', titulo: 'El precio: traer cada cobro a hoy', montar: DF5.flujosBono, html: r`
        <p>Ese bono paga un 5 %. Pero hoy salen al mercado bonos parecidos que pagan un 7 %. ¿Pagarías 1.000 € por el tuyo? No: pedirías un descuento. ¿Cuánto? Se calcula lo que vale hoy cada cobro, exigiendo ese 7 %:</p>
        \[ P = \frac{50}{1{,}07} + \frac{50}{1{,}07^2} + \frac{1\,050}{1{,}07^3} = 947{,}51 \]
        ${GRAF.barras('Valor de hoy de cada cobro', [['Año 1: 50 €', 46.73, 'c'], ['Año 2: 50 €', 43.67, 'c'], ['Año 3: 1.050 €', 857.11, 'c']], { u: '€' })}
        <p>En la prensa, el precio va en porcentaje del nominal: este bono cotiza al <b>94,75 %</b>.</p>
        <h3>Con muchos años, una fórmula</h3>
        <p>Los cupones son pagos iguales, así que se pueden sumar de una vez. Después se añade el nominal:</p>
        \[ P = C\left[\frac{1}{y} - \frac{1}{y(1+y)^n}\right] + \frac{N}{(1+y)^n} \]
        <p>C es el cupón en euros, N el nominal, n los años e y la rentabilidad que pide el mercado.</p>`,
        confusion: 'El cupón sirve para saber cuánto cobras. El tipo del mercado, para descontarlo. No los mezcles.',
        comprueba: [
          M(c(23), 'Un bono de 1.000 € paga un cupón anual del 3 % y vence en dos años. El mercado pide un 5 %. ¿Cuánto vale?', 962.81, '€', () => va(bono(1000, 0.03, 2), 0.05), '30 / 1,05 + 1.030 / 1,05² = 28,57 + 934,24 = 962,81 €.', { tolAbs: 0.05 }),
          O(c(24), 'Un bono de 500 € de nominal cotiza al 102 %. ¿Cuánto cuesta?', '510 €', [['102 €', 'Es un porcentaje, no un precio en euros.'], ['1.020 €', 'Usa un nominal de 1.000 €.'], ['602 €', 'Suma 102 € al nominal.']], '500 × 1,02 = 510 €. Cuesta más que su nominal porque paga más que el mercado.', { cuenta: () => 510 })] },
      { id: 't5-bonos-paso-3', titulo: 'Suben los tipos, baja el precio', montar: DF5.curvaBono, html: r`
        <p>El cupón está escrito y no puede cambiar. Si el mercado empieza a pagar más, lo único que se puede ajustar es el precio. Por eso los dos van en sentido contrario:</p>
        <table><thead><tr><th>Comparación</th><th>Precio</th><th>Se dice que cotiza</th></tr></thead><tbody><tr><td>El cupón es mayor que lo que pide el mercado</td><td>Más que el nominal</td><td>Sobre la par</td></tr><tr><td>Son iguales</td><td>El nominal</td><td>A la par</td></tr><tr><td>El cupón es menor</td><td>Menos que el nominal</td><td>Bajo la par</td></tr></tbody></table>
        <h3>Los bonos largos se mueven más</h3>
        <p>Dos bonos de 1.000 € pagan un 4 %, y el mercado pasa a pedir un 5 %. Esto es lo que pierde cada uno:</p>
        ${GRAF.barras('Caída del precio', [['Quedan 2 años', 18.59, 'g'], ['Quedan 10 años', 77.22, 'g']], { u: '€' })}
        <p>El bono de diez años va a cobrar de menos durante mucho más tiempo. Por eso prestar a largo plazo tiene más riesgo, aunque el Estado o la empresa paguen siempre.</p>`,
        confusion: 'Que baje el precio de tus bonos no cambia lo que cobrarás si esperas hasta el final. Solo pierdes si vendes antes.',
        comprueba: [
          O(c(25), 'El Banco Central baja los tipos y los bonos nuevos pagan menos. ¿Qué pasa con los que ya tenías?', 'Suben de precio', [['Bajan de precio', 'Tus cupones son mejores que los nuevos: valen más.'], ['Sube su cupón', 'El cupón se fijó al emitirlos.'], ['Nada, porque la renta es fija', 'Son fijos los cobros, no el precio.']], 'Pagan más que los nuevos, así que otros darán más dinero por ellos.'),
          O(c(26), 'Crees que los tipos van a subir mucho. ¿Qué bono prefieres tener?', 'Uno al que le quede un año', [['Uno al que le queden 30 años', 'Es el que más caería.'], ['Da igual: todos caen lo mismo', 'Cuanto más largo, más cae.'], ['Uno sin cupón a 30 años', 'Cobra todo al final: es el que más sufre.']], 'Recuperarás pronto el dinero y podrás prestarlo al tipo nuevo.')] }] },

    { id: 't5-tir', titulo: 'TIR: cuánto ganas con un bono', minutos: 13, bloque: B['t5-tir'], fuente: 'Diapositivas T5, p. 27, y ejercicios de bonos',
      objetivo: 'Distinguir cupón y TIR, y calcular lo que se gana al vender antes de tiempo.',
      cierre: ['TIR: el tipo que iguala el precio con el valor de hoy de los cobros.', 'Compras barato: TIR mayor que el cupón. Compras caro: menor.', 'Si vendes antes, tu rentabilidad depende del precio de ese día.'],
      pasos: [
      { id: 't5-tir-paso-1', titulo: 'El cupón no es lo que ganas', montar: DF5.tirCompra, html: r`
        <p>Un bono de 1.000 € al 4 % vence en tres años y lo encuentras a 960 €. Ganas por dos sitios: los cupones de 40 € y los 40 € de diferencia al final. La <b>TIR</b>, o rendimiento al vencimiento, junta las dos cosas en un solo número:</p>
        \[ 960 = \frac{40}{1+y} + \frac{40}{(1+y)^2} + \frac{1\,040}{(1+y)^3} \]
        <p>Aquí se conoce el precio y se busca el tipo. No se puede despejar: se prueba. Con un 5 % sale 972,77 €, demasiado. Con un 6 %, 946,54 €, poco. Está en medio: <b>5,48 %</b>.</p>
        ${GRAF.linea('Buscar la TIR probando', { x: [4, 7, 'tipo que pruebas (%)'], y: [900, 1020, 'Valor (€)'], series: [['Valor de los cobros', 'p', Array.from({ length: 13 }, (_, k) => [4 + k / 4, va(bono(1000, 0.04, 3), (4 + k / 4) / 100)])], ['Precio: 960 €', 'x', [[4, 960], [7, 960]]]], punto: [5.48, 960, '5,48 %', 'p'] })}
        <h3>En un examen sin hoja de cálculo</h3>
        <p>Si te dan opciones, prueba cada una y quédate con la que devuelva el precio. Si no, prueba dos tipos que dejen el precio en medio y reparte la diferencia.</p>`,
        confusion: 'La TIR supone que guardas el bono hasta el final y que te pagan todo. No es una promesa.',
        comprueba: [
          O(c(27), 'Un bono paga un cupón del 6 % y cotiza al 108 %. ¿Cómo es su TIR?', 'Menor que el 6 %', [['Igual al 6 %', 'Lo sería si costara su nominal.'], ['Mayor que el 6 %', 'Lo sería si costara menos que su nominal.'], ['El 108 %', 'Eso es el precio en porcentaje del nominal.']], 'Pagas 1.080 € y al final te devuelven 1.000 €. Esa pérdida se come parte de los cupones.'),
          M(c(28), 'Un bono sin cupones se compra por 907,03 € y paga 1.000 € dentro de dos años. ¿Cuál es su TIR?', 5, '%', () => 100 * (Math.sqrt(1000 / 907.03) - 1), '√(1.000 / 907,03) − 1 = 5 %. Con un solo cobro sí se puede despejar.', { tolAbs: 0.05 })] },
      { id: 't5-tir-paso-2', titulo: 'Vender antes de que venza', montar: DF5.venderAntes, html: r`
        <p>Compras por 1.000 € un bono al 5 % a cinco años. Dos años después necesitas el dinero. Al bono le quedan tres años, y su precio depende de lo que pida el mercado <b>ese día</b>:</p>
        <table><thead><tr><th>El mercado pide</th><th>Lo vendes por</th><th>Has ganado al año</th></tr></thead><tbody><tr><td>3 %</td><td>1.056,57 €</td><td>7,72 %</td></tr><tr><td>5 %</td><td>1.000 €</td><td>5 %</td></tr><tr><td>8 %</td><td>922,69 €</td><td>1,16 %</td></tr></tbody></table>
        <p>Se hace en dos partes. Primero, el precio de venta: el valor de los cobros que quedan. Después, tu rentabilidad: la TIR de lo que <b>tú</b> pagaste y cobraste.</p>
        ${GRAF.tiempo('Tus movimientos si el mercado pide un 3 %', [['Hoy', 'Compras', '−1.000 €', 'g'], ['Año 1', 'Cupón', '+50 €', 'c'], ['Año 2', 'Cupón y venta', '+1.106,57 €', 'c']])}`,
        confusion: 'Para el precio de venta cuentan solo los cupones que faltan. Los que ya has cobrado son tuyos y van en tu rentabilidad.',
        comprueba: [
          M(c(29), 'Un bono de 1.000 € al 6 % vence dentro de un año. El mercado pide un 4 %. ¿Por cuánto lo vendes hoy, justo después de cobrar el cupón?', 1019.23, '€', () => 1060 / 1.04, '1.060 / 1,04 = 1.019,23 €. Solo queda un cobro.', { tolAbs: 0.05 }),
          O(c(30), 'Compraste un bono a la par y lo vendes un año después. Los tipos han bajado. ¿Cómo ha sido tu rentabilidad?', 'Mayor que el cupón', [['Igual que el cupón', 'Lo sería si el precio no hubiera cambiado.'], ['Menor que el cupón', 'Pasaría si los tipos hubieran subido.'], ['Cero, porque no esperaste al final', 'Has cobrado un cupón y una ganancia al vender.']], 'Cobras el cupón y además vendes más caro de lo que compraste.')] },
      { id: 't5-tir-paso-3', titulo: 'Cupones semestrales y bonos mal valorados', html: r`
        <p>Muchos bonos pagan dos veces al año. Un cupón anual del 6 % son entonces 30 € cada seis meses. La prensa da la rentabilidad anual, y se reparte igual: un 5 % anual son 2,5 % por semestre.</p>
        <p>Un bono de 1.000 € al 6 %, con dos años por delante, tiene cuatro cobros:</p>
        \[ P = \frac{30}{1{,}025} + \frac{30}{1{,}025^2} + \frac{30}{1{,}025^3} + \frac{1\,030}{1{,}025^4} = 1\,018{,}81 \]
        <p>Es un acuerdo del mercado. Un 2,5 % cada seis meses equivale en realidad a un 5,06 % anual, porque el primer cobro también rinde.</p>
        <h3>¿Barato o caro?</h3>
        <p>Calculas que un bono vale 965,35 € y lo venden por 940 €. Está <b>infravalorado</b>: conviene comprarlo.</p>
        ${GRAF.barras('Valor calculado y precio', [['Lo que vale', 965.35, 'n'], ['Lo que cuesta', 940, 'x']], { u: '€' })}
        <p>Si muchos hacen la misma cuenta, lo comprarán y el precio subirá hasta 965,35 €. Dicho con tipos: si su TIR es mayor que la de bonos con el mismo riesgo y plazo, está barato.</p>`,
        confusion: 'Con cupones semestrales cambian tres cosas a la vez: el cupón se divide entre dos, el tipo también, y los periodos se duplican.',
        comprueba: [
          O(c(31), 'Un bono al 4 % con pagos semestrales vence en tres años. ¿Cuántos cobros quedan y de cuánto, con un nominal de 1.000 €?', 'Seis de 20 €, y 1.000 € más con el último', [['Tres de 40 €, y 1.000 € más con el último', 'Eso sería con pagos anuales.'], ['Seis de 40 €, y 1.000 € más con el último', 'El 4 % es anual: cada semestre se paga la mitad.'], ['Seis de 20 €, y 500 € más con el último', 'El nominal se devuelve entero.']], 'Dos pagos al año durante tres años. Cada uno es la mitad de 40 €.'),
          O(c(32), 'Bonos con el mismo riesgo y plazo rinden un 6 %. Uno ofrece una TIR del 7 %. ¿Qué harías?', 'Comprarlo: está barato', [['Venderlo: está caro', 'Una TIR mayor quiere decir un precio menor.'], ['Nada: el precio ya es el correcto', 'Debería rendir como los demás.'], ['Esperar a que su TIR suba al 8 %', 'Lo esperable es que lo compren y su TIR baje al 6 %.']], 'Por el mismo riesgo da más. Al comprarlo, su precio sube y la TIR baja.')] }] },

    { id: 't5-acciones', titulo: 'Acciones: nominal, valor contable y ampliaciones', minutos: 12, bloque: B['t5-acciones'], fuente: 'Diapositivas T5, pp. 29–33',
      objetivo: 'Distinguir los tres valores de una acción y ver qué cambia al emitir más.',
      cierre: ['Nominal: lo escrito. Contable: patrimonio neto / acciones. De mercado: lo que se paga.', 'Al emitir por debajo del valor contable, los socios de siempre pierden.', 'Aunque el precio sea justo, quien no compra baja su porcentaje.'],
      pasos: [
      { id: 't5-acciones-paso-1', titulo: 'Tres valores para la misma acción', html: r`
        <p>Una cooperativa de surf se hace sociedad con 20.000 acciones de 5 €. Con los años guarda 50.000 € de beneficios. ¿Cuánto vale una acción? Depende de a quién preguntes:</p>
        <table><thead><tr><th>Valor</th><th>Cómo se calcula</th><th>Aquí</th></tr></thead><tbody><tr><td>Nominal</td><td>Capital / número de acciones</td><td>100.000 / 20.000 = 5 €</td></tr><tr><td>Contable</td><td>Patrimonio neto / número de acciones</td><td>150.000 / 20.000 = 7,50 €</td></tr><tr><td>De mercado</td><td>Lo que alguien paga</td><td>Por ejemplo, 11 €</td></tr></tbody></table>
        <p>El contable mira lo que ya hay en el balance. El de mercado mira lo que la empresa ganará en el futuro. Por eso casi nunca coinciden.</p>
        <h3>No todas las acciones dan lo mismo</h3>
        <p>Una acción suele dar dos derechos: votar y cobrar dividendo. Hay tipos que cambian alguno de los dos.</p>
        <table><thead><tr><th>Tipo</th><th>Particularidad</th></tr></thead><tbody><tr><td>Ordinarias</td><td>Voto y dividendo normales</td></tr><tr><td>Privilegiadas</td><td>Alguna ventaja, como más dividendo</td></tr><tr><td>Sin voto</td><td>No votan y a cambio reciben otra ventaja</td></tr><tr><td>Rescatables</td><td>La empresa puede recuperarlas más adelante</td></tr><tr><td>Liberadas</td><td>El socio no paga, o paga solo una parte</td></tr></tbody></table>`,
        confusion: 'Valor contable no es valor de liquidación. Si la empresa cerrara, sus activos podrían venderse por más o por menos.',
        comprueba: [
          M(c(33), 'Una empresa tiene un activo de 800.000 €, debe 560.000 € y tiene 30.000 acciones de 4 €. ¿Cuál es el valor contable de cada acción?', 8, '€', () => (800000 - 560000) / 30000, 'Patrimonio neto: 240.000 €. Entre 30.000 acciones: 8 €. Los 4 € son el nominal.'),
          O(c(34), 'Una acción tiene un valor contable de 6 € y se vende por 20 €. ¿Qué explica la diferencia?', 'Que se espera que gane mucho en el futuro', [['Que las cuentas están mal', 'El balance no recoge los beneficios futuros.'], ['Que su nominal es de 20 €', 'El nominal no fija el precio de mercado.'], ['Que tiene muchas deudas', 'Las deudas ya están restadas en el patrimonio neto.']], 'El comprador paga por lo que vendrá, no solo por lo que ya hay.')] },
      { id: 't5-acciones-paso-2', titulo: 'Ampliar capital: a la par o con prima', montar: DF5.ampliar, html: r`
        <p>La empresa de surf vende 5.000 acciones nuevas. ¿A qué precio? Cada acción de siempre tiene detrás 7,50 €. Si las nuevas se venden por su nominal, 5 €, los recién llegados pagan menos de lo que reciben:</p>
        <table><thead><tr><th></th><th>A la par: 5 €</th><th>Con prima: 7,50 €</th></tr></thead><tbody><tr><td>Dinero que entra</td><td>25.000 €</td><td>37.500 €</td></tr><tr><td>Va a capital</td><td>25.000 €</td><td>25.000 €</td></tr><tr><td>Va a prima de emisión</td><td>0 €</td><td>12.500 €</td></tr><tr><td>Valor contable después</td><td>175.000 / 25.000 = 7 €</td><td>187.500 / 25.000 = 7,50 €</td></tr></tbody></table>
        <p>La <b>prima de emisión</b> protege a quien ya estaba: iguala lo que paga el nuevo con lo que hay detrás de cada acción.</p>
        <h3>El porcentaje baja igual</h3>
        <p>Una socia tenía 2.000 acciones, el 10 %. Si no compra, tendrá 2.000 de 25.000: un 8 %. La prima cuida el valor, pero no el peso en las votaciones. Para eso existe el derecho a comprar acciones nuevas antes que nadie.</p>`,
        confusion: 'También se puede ampliar capital subiendo el nominal de las acciones que ya hay. En ese caso no cambia el número de acciones ni los porcentajes.',
        comprueba: [
          M(c(35), 'Una empresa tiene 8.000 acciones y un patrimonio neto de 96.000 €. Emite 4.000 acciones a 9 €. ¿Cuál es el nuevo valor contable?', 11, '€', () => (96000 + 36000) / 12000, '(96.000 + 36.000) / 12.000 = 11 €. Antes era de 12 €: los socios de siempre han perdido 1 € por acción.'),
          O(c(36), '¿Qué precio de emisión deja igual el valor contable de las acciones que ya existen?', 'Su valor contable actual', [['Su valor nominal', 'Si hay reservas, el valor contable es mayor y se reduciría.'], ['Cualquiera, si hay prima', 'Una prima pequeña no basta.'], ['El doble del nominal', 'Solo si por casualidad coincide con el valor contable.']], 'Cada nuevo pone justo lo mismo que hay detrás de cada acción antigua.')] },
      { id: 't5-acciones-paso-3', titulo: 'Reducir capital', html: r`
        <p>El capital también puede bajar. Hay cuatro motivos habituales, y solo en uno sale dinero:</p>
        <table><thead><tr><th>Para qué</th><th>Qué baja</th><th>¿Sale dinero?</th></tr></thead><tbody><tr><td>Devolver aportaciones a los socios</td><td>Capital y caja</td><td>Sí</td></tr><tr><td>Perdonar lo que aún debían aportar</td><td>Capital y ese derecho de cobro</td><td>No</td></tr><tr><td>Crear o aumentar reservas</td><td>Capital; suben las reservas</td><td>No</td></tr><tr><td>Limpiar pérdidas</td><td>Capital; desaparecen pérdidas</td><td>No</td></tr></tbody></table>
        <p>Los dos últimos solo cambian unas partidas por otras dentro del patrimonio neto. Una empresa con 100.000 € de capital y 40.000 € de pérdidas acumuladas puede dejar el capital en 60.000 €:</p>
        ${GRAF.columnas('El patrimonio neto es 60 en los dos casos (miles de €)', [['Antes: capital de 100', [['Queda', 60, 'n'], ['Perdido', 40, 'g']]], ['Después: capital de 60', [['Queda', 60, 'n']]]], { alto: 170 })}
        <p>¿Para qué sirve? Unas pérdidas acumuladas impiden repartir dividendos. Al limpiar el balance, los beneficios nuevos se podrán repartir.</p>`,
        confusion: 'Reducir capital para compensar pérdidas no arregla el negocio ni trae dinero. Solo ordena el balance.',
        comprueba: [
          O(c(37), 'Una sociedad reduce capital en 30.000 € para compensar pérdidas. ¿Qué pasa con su patrimonio neto?', 'No cambia', [['Baja 30.000 €', 'Baja el capital, pero también desaparecen pérdidas por el mismo importe.'], ['Sube 30.000 €', 'No ha entrado dinero ni ha ganado nada.'], ['Baja 60.000 €', 'Los dos movimientos se compensan, no se suman.']], 'Capital y pérdidas están los dos dentro del patrimonio neto, con signos contrarios.'),
          O(c(38), '¿En qué reducción de capital baja la caja?', 'Al devolver aportaciones a los socios', [['Al compensar pérdidas', 'Es un movimiento dentro del patrimonio neto.'], ['Al pasar capital a reservas', 'Cambia de nombre, no de dueño.'], ['Al perdonar aportaciones pendientes', 'Se renuncia a cobrar, pero no se paga nada.']], 'Es la única en que la empresa entrega dinero.')] }] },

    { id: 't5-dividendos', titulo: 'Cuánto vale una acción: los dividendos', minutos: 16, bloque: B['t5-dividendos'], fuente: 'Diapositivas T5, pp. 34–42, y ejercicios de acciones',
      objetivo: 'Valorar una acción con sus dividendos y saber cuándo sirve la fórmula del crecimiento constante.',
      cierre: ['Precio = (dividendo + precio de dentro de un año) / (1 + r).', 'Con crecimiento constante: P₀ = DIV₁ / (r − g), solo si g es menor que r.', 'g = parte del beneficio que se guarda × ROE.'],
      pasos: [
      { id: 't5-dividendos-paso-1', titulo: 'Un año: dividendo y venta', montar: DF5.unAnio, html: r`
        <p>Una acción de una empresa de cometas pagará 2 € dentro de un año, y crees que entonces se podrá vender por 52 €. Con ese riesgo, exiges un 8 %. ¿Cuánto pagarías hoy?</p>
        \[ P_0 = \frac{DIV_1 + P_1}{1 + r} = \frac{2 + 52}{1{,}08} = 50 \]
        <p>Si te la venden por 50 €, ganarás justo el 8 % que pides. Se puede hacer al revés y calcular lo que ganarás según lo que pagues:</p>
        \[ r = \frac{DIV_1 + P_1 - P_0}{P_0} \]
        ${GRAF.partido('Pagando 50 €, ganas 4 € en un año', [['Dividendo', 2, 'c'], ['Subida del precio', 2, 'n']], { u: '€' })}
        <h3>¿De dónde sale el 8 %?</h3>
        <p>De lo que rinden otras acciones con el <b>mismo riesgo</b>. Se llama también coste del capital propio. Si la acción cotizara a 45 €, daría un 20 %: todos querrían comprarla y el precio subiría hasta dar lo mismo que las demás.</p>`,
        confusion: 'El precio y el dividendo de dentro de un año son previsiones. La fórmula hace bien la cuenta, pero no adivina el futuro.',
        comprueba: [
          M(c(39), 'Compras una acción por 40 €. En un año cobras 1 € de dividendo y la vendes por 43 €. ¿Qué rentabilidad has tenido?', 10, '%', () => 100 * (1 + 43 - 40) / 40, '(1 + 43 − 40) / 40 = 10 %.', { tolAbs: 0.05 }),
          M(c(40), 'Una acción cuesta 25 € y pagará 0,50 € dentro de un año. ¿A qué precio tendrías que venderla ese día para ganar un 12 %?', 27.5, '€', () => 25 * 1.12 - 0.5, 'Necesitas 25 × 1,12 = 28 €. Como 0,50 € llegan del dividendo, faltan 27,50 €.')] },
      { id: 't5-dividendos-paso-2', titulo: 'Y si no la vendes nunca', montar: DF5.horizonte, html: r`
        <p>El precio del año que viene lo pagará alguien que hará tu misma cuenta: su dividendo y el precio del año siguiente. Y así una y otra vez. Al final, detrás de cada precio solo hay <b>dividendos futuros</b>:</p>
        \[ P_0 = \frac{DIV_1}{1+r} + \frac{DIV_2}{(1+r)^2} + \dots \]
        <p>Por eso da igual cuánto tiempo pienses guardar la acción. Vale lo mismo para quien vende en un año que para quien la deja en herencia. Lo que cambia es de dónde saldrá tu dinero.</p>
        ${GRAF.barras('Una acción de 40 €: lo que aportan los dividendos si la guardas…', [['5 años', 8.37, 'n'], ['20 años', 24.36, 'n'], ['50 años', 36.18, 'n'], ['Siempre', 40, 'n']], { u: '€' })}`,
        confusion: 'Una empresa que hoy no reparte también puede valer mucho. Se supone que repartirá algún día, con lo que está guardando.',
        comprueba: [
          O(c(41), 'Ana venderá en dos años y Leo no venderá nunca. Los dos esperan los mismos dividendos y exigen lo mismo. ¿Cuánto debería pagar cada uno?', 'Lo mismo', [['Más Leo, porque cobrará más dividendos', 'Ana cobrará esos dividendos dentro del precio de venta.'], ['Más Ana, porque recupera antes el dinero', 'Los cobros se traen a hoy: el tiempo ya está contado.'], ['Depende de quién tenga más dinero', 'El valor sale de los cobros esperados, no del comprador.']], 'El precio al que venderá Ana es el valor de los dividendos que vienen después.'),
          O(c(42), 'Los tipos de interés suben y los inversores exigen más. Los dividendos previstos no cambian. ¿Qué pasa con el precio?', 'Baja', [['Sube', 'Al exigir más, cada dividendo futuro vale menos hoy.'], ['No cambia, porque los dividendos son los mismos', 'Cambia lo que se exige para comprarlos.'], ['Baja solo si la empresa tiene deuda', 'Baja en cualquier caso, porque r es mayor.']], 'r está abajo en todas las fracciones. Si sube, todas bajan.')] },
      { id: 't5-dividendos-paso-3', titulo: 'Dividendos que crecen siempre igual', montar: DF5.gordon, html: r`
        <p>Sumar infinitos dividendos parece imposible, pero hay dos casos en los que sale una fórmula corta. Si el dividendo no cambia nunca, es una renta perpetua. Si crece cada año al mismo ritmo g, se resta ese ritmo:</p>
        <div class="esquema"><div class="tono-x"><b>Sin crecimiento</b><strong>P₀ = DIV₁ / r</strong><p>2 / 0,09 = 22,22 €</p></div><div class="tono-n"><b>Con crecimiento g</b><strong>P₀ = DIV₁ / (r − g)</strong><p>2 / (0,09 − 0,04) = 40 €</p></div></div>
        <p>El mismo dividendo de 2 € vale casi el doble si crece un 4 % al año.</p>
        <h3>Tres cuidados</h3>
        <ul><li>Arriba va el dividendo del <b>próximo</b> año. Si te dan el que se acaba de pagar, súbelo: DIV₁ = DIV₀ · (1 + g).</li><li>Solo vale si <b>g es menor que r</b>. Si no, el resultado no tiene sentido.</li><li>El precio crece al mismo ritmo que el dividendo: el año que viene, 40 × 1,04 = 41,60 €.</li></ul>
        <p>Dando la vuelta a la fórmula se obtiene lo que rinde una acción al precio de hoy: r = DIV₁ / P₀ + g. Aquí, 2 / 40 + 4 % = 9 %.</p>`,
        confusion: 'La fórmula es muy sensible. Pasar de g = 4 % a g = 5 % sube el precio de 40 a 50 €. Un error pequeño en g cambia mucho el resultado.',
        comprueba: [
          M(c(43), 'Una empresa acaba de pagar un dividendo de 3 €, que crecerá un 5 % al año. Exiges un 12 %. ¿Cuánto vale la acción?', 45, '€', () => 3 * 1.05 / (0.12 - 0.05), 'El próximo será 3 × 1,05 = 3,15 €. 3,15 / 0,07 = 45 €. Con 3 € saldrían 42,86 €, y sería un error.'),
          O(c(44), 'Una acción pagará 4 € el año que viene, crece un 3 % y se le exige un 11 %. Cotiza a 60 €. ¿Qué haces?', 'No comprarla: vale 50 €', [['Comprarla: vale 133 €', 'Divide entre el 3 % y olvida la rentabilidad exigida.'], ['Comprarla: vale 60 €', 'Es lo que cuesta, no lo que vale según tus datos.'], ['No comprarla: vale 36 €', 'Divide entre el 11 % y olvida el crecimiento.']], '4 / (0,11 − 0,03) = 50 €. Cotiza más cara: está sobrevalorada.', { cuenta: () => 4 / 0.08 })] },
      { id: 't5-dividendos-paso-4', titulo: 'De dónde sale el crecimiento', montar: DF5.retener, html: r`
        <p>¿Quién dice que el dividendo crecerá un 4 %? Hay dos formas de estimarlo. Una es mirar cuánto ha crecido en los últimos años. La otra es preguntarse por qué crece: porque la empresa <b>guarda</b> parte de su beneficio y lo pone a trabajar.</p>
        <p class="formula"><span>b = 1 − dividendo / beneficio</span><span>g = b × ROE</span></p>
        <p>Una empresa gana 5 € por acción, reparte 3 € y guarda 2 €. Guarda el 40 %. Si su ROE es del 15 %, crecerá 0,40 × 15 % = 6 %:</p>
        <div class="esquema flujo"><div class="tono-n"><b>Gana</b><strong>5 € por acción</strong><p>Beneficio del año.</p></div><div class="tono-n"><b>Guarda</b><strong>2 €: el 40 %</strong><p>Los invierte dentro.</p></div><div class="tono-a"><b>Rinden</b><strong>Un 15 %</strong><p>Es la ROE.</p></div><div class="tono-n"><b>Crece</b><strong>6 % al año</strong><p>Beneficio y dividendo.</p></div></div>
        <p>Guardar más no siempre es mejor. Depende de si dentro de la empresa ese dinero rinde más de lo que los socios exigen.</p>`,
        confusion: 'b es lo que se guarda, no lo que se reparte. Si te dicen que reparte el 70 %, b es 0,30.',
        comprueba: [
          M(c(45), 'Una empresa reparte el 75 % de su beneficio y tiene una ROE del 12 %. ¿Cuánto crecerá?', 3, '%', () => 0.25 * 12, 'Guarda el 25 %: 0,25 × 12 % = 3 %. Si te sale 9 %, has usado lo que reparte.', { tolAbs: 0.02 }),
          O(c(46), 'Una empresa guarda beneficios para invertirlos al 5 %. Sus socios exigen un 10 %. ¿Qué pasa con el valor de la acción?', 'Baja: mejor sería repartirlos', [['Sube, porque la empresa crece', 'Crece, pero con inversiones que rinden poco.'], ['No cambia, porque el beneficio es el mismo', 'Cambia lo que se hace con él.'], ['Sube, porque paga menos impuestos', 'Guardar beneficios no reduce el impuesto de la empresa.']], 'Crecer no basta. Tiene que rendir más de lo que piden los socios.')] }] },

    { id: 't5-per', titulo: 'PER y otras formas de valorar', minutos: 13, bloque: B['t5-per'], fuente: 'Diapositivas T5, pp. 36 y 43–45, y ejercicios de acciones',
      objetivo: 'Separar el valor del crecimiento, usar el PER y elegir el método adecuado.',
      cierre: ['Precio = valor sin crecer + valor del crecimiento (VANOC).', 'PER = precio / beneficio por acción. Sirve para comparar.', 'Dividendos para empresas estables; flujos de caja para las demás.'],
      pasos: [
      { id: 't5-per-paso-1', titulo: 'Cuánto vale el crecimiento', html: r`
        <p>Vuelve a la empresa que gana 5 € por acción, con una rentabilidad exigida del 10 %. Tiene dos caminos: repartirlo todo y no crecer, o guardar el 40 % para crecer un 6 %.</p>
        <table><thead><tr><th></th><th>Reparte todo</th><th>Guarda el 40 %</th></tr></thead><tbody><tr><td>Dividendo</td><td>5 €</td><td>3 €</td></tr><tr><td>Crecimiento</td><td>0 %</td><td>6 %</td></tr><tr><td>Precio</td><td>5 / 0,10 = 50 €</td><td>3 / (0,10 − 0,06) = 75 €</td></tr></tbody></table>
        <p>Crecer añade 25 €. Esa diferencia se llama <b>VANOC</b>: valor actualizado neto de las oportunidades de crecimiento.</p>
        ${GRAF.partido('Los 75 € de la acción', [['Lo que ya gana: BPA / r', 50, 'n'], ['VANOC', 25, 'a']], { u: '€', d: 0 })}
        \[ P_0 = \frac{BPA_1}{r} + VANOC \]
        <p>En una empresa de agua, casi todo el precio es lo que ya gana. En una tecnológica joven, casi todo es VANOC: se paga por algo que aún no ha pasado.</p>`,
        confusion: 'El VANOC solo es positivo si lo que se guarda rinde más de lo que se exige. Si rinde menos, crecer resta valor y es negativo.',
        comprueba: [
          M(c(47), 'Una acción gana 4 € y cotiza a 65 €. Se le exige un 8 %. ¿Cuánto vale su crecimiento?', 15, '€', () => 65 - 4 / 0.08, 'Sin crecer valdría 4 / 0,08 = 50 €. El resto, 15 €, es el VANOC.'),
          O(c(48), 'La ROE de una empresa es igual a la rentabilidad que piden sus socios. ¿Cuánto vale el VANOC si guarda la mitad del beneficio?', 'Cero', [['La mitad del precio', 'Crece, pero sin crear valor.'], ['Lo mismo que el beneficio guardado', 'Ese dinero vale lo mismo dentro que fuera: no añade nada.'], ['Es negativo', 'Lo sería si la ROE fuera menor.']], 'El dinero guardado rinde justo lo que se le pide. Crece, pero el precio es el mismo que si lo repartiera.')] },
      { id: 't5-per-paso-2', titulo: 'PER: cuántos años de beneficio pagas', montar: DF5.per, html: r`
        <p>Un kiosco gana 10.000 € al año y piden 120.000 € por él. Pagas doce años de beneficio. Eso es el <b>PER</b>:</p>
        <p class="formula"><span>PER = precio de la acción / beneficio por acción</span></p>
        <p>Da igual hacerlo por acción o con la empresa entera: valor en bolsa entre beneficio neto. En el ejemplo anterior, sin crecer es 50 / 5 = 10 y creciendo, 75 / 5 = 15.</p>
        <table><thead><tr><th>Caso</th><th>El PER es</th></tr></thead><tbody><tr><td>Sin crecimiento</td><td>1 / r</td></tr><tr><td>Con crecimiento</td><td>1 / r + VANOC / BPA, o bien (1 − b) / (r − g)</td></tr></tbody></table>
        <h3>Para qué sirve</h3>
        <p>Para comparar con empresas <b>parecidas</b>. Si las cafeterías cotizadas tienen un PER de 14 y una lo tiene de 9, hay que mirar por qué. No dice cuál es el precio correcto.</p>
        <p>Un PER alto puede ser una acción cara, o una empresa que crecerá mucho. Los que se publican usan el último beneficio conocido, no el que viene.</p>`,
        confusion: 'Si te dan el dividendo, pasa primero al beneficio. Una empresa que reparte el 60 % y paga 3 € gana 5 € por acción.',
        comprueba: [
          M(c(49), 'Una empresa vale en bolsa 24 millones. Ha ganado 2 millones y ha repartido la mitad. ¿Cuál es su PER?', 12, '', () => 24 / 2, '24 / 2 = 12. Lo que reparta no cuenta: el PER usa todo el beneficio.'),
          O(c(50), 'Una acción no crece y se le exige un 5 %. ¿Qué PER le corresponde?', '20', [['5', 'Es la rentabilidad exigida, no su inversa.'], ['0,05', 'Hay que dividir 1 entre 0,05.'], ['Depende de su nominal', 'El nominal no aparece en la fórmula.']], '1 / 0,05 = 20. Pagas veinte años de beneficio, y eso te rinde un 5 %.', { cuenta: () => 20 })] },
      { id: 't5-per-paso-3', titulo: 'Qué método usar', html: r`
        <p>Muchas empresas no reparten dividendos o los cambian cada año. Entonces se valora el dinero que <b>podrían</b> repartir, el flujo de caja disponible:</p>
        <p class="formula"><span>Flujo disponible = beneficio después de impuestos + amortización − inversiones</span></p>
        <p>Se suma la amortización porque no es un pago. Se restan las inversiones porque ese dinero ya no está. En una empresa sin deudas:</p>
        ${GRAF.cascada('Flujo de caja de un año, en miles de €', [['Beneficio', 80], ['Amortización', 30], ['Inversiones', -50], ['Disponible', 0, 'total']], { d: 0, total: 'c' })}
        <p>Se prevén unos años con detalle y al último se le suma un <b>valor terminal</b>, que resume todo lo que viene después.</p>
        <table><thead><tr><th>Método</th><th>Funciona bien con</th></tr></thead><tbody><tr><td>Dividendos</td><td>Empresas grandes y estables que reparten siempre</td></tr><tr><td>Flujos de caja</td><td>Empresas pequeñas, o que no reparten</td></tr><tr><td>PER y comparables</td><td>Comprobar si un precio desentona</td></tr></tbody></table>
        <p>Si las hipótesis fueran las mismas, los métodos darían lo mismo. Cuando no coinciden, busca qué has supuesto distinto en cada uno.</p>`,
        confusion: 'El valor contable no sale en la tabla. Mira lo que costaron las cosas, y estos métodos miran lo que darán.',
        comprueba: [
          M(c(51), 'Una empresa gana 150.000 € después de impuestos, amortiza 40.000 € e invierte 90.000 €. ¿Qué flujo de caja disponible tiene?', 100000, '€', () => 150000 + 40000 - 90000, '150.000 + 40.000 − 90.000 = 100.000 €.'),
          O(c(52), 'Quieres valorar una clínica pequeña que nunca ha repartido dividendos. ¿Qué método es el más adecuado?', 'Descontar sus flujos de caja', [['La fórmula del dividendo creciente', 'No hay dividendo del que partir.'], ['Su valor contable', 'No recoge lo que ganará con sus pacientes.'], ['El nominal de sus acciones', 'Se fijó al crearla y no dice nada de lo que vale.']], 'Lo importante es el dinero que puede generar, lo reparta o no.')] }] },

    { id: 't5-elegir', titulo: 'Deuda o capital: cómo decidir', minutos: 10, bloque: B['t5-elegir'], fuente: 'Diapositivas T5, pp. 4–45. Caso propio',
      objetivo: 'Comparar fuentes con las mismas preguntas y justificar una elección.',
      cierre: ['La deuda se paga siempre; el capital, solo si hay beneficios.', 'La deuda no quita control; el socio nuevo, sí.', 'Pregunta siempre: plazo, coste, garantías, control y qué pasa si sale mal.'],
      pasos: [
      { id: 't5-elegir-paso-1', titulo: 'Las mismas preguntas para todas', html: r`
        <p>No hay una fuente mejor que las demás. Hay una que encaja con lo que necesitas. Hazles a todas las mismas preguntas:</p>
        <table><thead><tr><th></th><th>Deuda</th><th>Capital</th></tr></thead><tbody><tr><td>¿Hay que devolverlo?</td><td>Sí, con fechas</td><td>No</td></tr><tr><td>¿Qué cobra?</td><td>Intereses, gane o no</td><td>Dividendos, si los hay</td></tr><tr><td>¿Ahorra impuesto?</td><td>Sí: los intereses son gasto</td><td>No: el dividendo se paga tras tributar</td></tr><tr><td>¿Decide en la empresa?</td><td>No</td><td>Sí, con su voto</td></tr><tr><td>Si va muy mal</td><td>Puede llevar a la quiebra</td><td>El socio pierde lo que puso</td></tr></tbody></table>
        <h3>¿Quién exige más?</h3>
        <p>El socio. Cobra el último y puede perderlo todo, así que pide más rentabilidad que un banco. El capital parece gratis porque no tiene cuotas, pero suele ser la fuente <b>más cara</b>.</p>
        ${GRAF.barras('Lo que exige cada uno, en un ejemplo inventado', [['Banco, con garantía', 4, 'p'], ['Bonos de la empresa', 6, 'p'], ['Socios', 12, 'n']], { u: '%' })}
        <p>Mezclar bien las dos, y saber cuánto cuesta la mezcla, es el Tema 6.</p>`,
        confusion: 'Que nadie te obligue a pagar dividendos no significa que el capital no cueste. Si los socios no ganan lo que esperan, no volverán a poner dinero.',
        comprueba: [
          O(c(53), '¿Por qué un socio exige más rentabilidad que un banco a la misma empresa?', 'Porque cobra el último y puede perderlo todo', [['Porque pone siempre más dinero', 'No depende de la cantidad.'], ['Porque los dividendos ahorran impuesto', 'Los que ahorran impuesto a la empresa son los intereses.'], ['Porque la ley le garantiza un dividendo', 'Nadie se lo garantiza: ese es su riesgo.']], 'A más riesgo, más rentabilidad exigida.'),
          O(c(54), 'Los dueños de una bodega no quieren que nadie más decida, y tienen beneficios estables. ¿Qué les encaja?', 'Un préstamo', [['Un socio nuevo con el 40 %', 'Tendría voto en todas las decisiones importantes.'], ['Salir a BME Growth', 'Entrarían muchos accionistas nuevos.'], ['Un fondo de capital riesgo', 'Suele pedir una parte del capital y un sitio donde se decide.']], 'Con ingresos estables pueden pagar las cuotas, y el banco no vota.')] },
      { id: 't5-elegir-paso-2', titulo: 'Un caso: la segunda tienda', montar: DF5.elegir, html: r`
        <p>Dos hermanas tienen una tienda de bicis. Necesitan 200.000 € para abrir otra. El banco los presta al 6 %. Un inversor los pone a cambio del 30 % de la empresa. Con las dos tiendas esperan un BAII de 80.000 €. El impuesto es del 25 %.</p>
        <table><thead><tr><th>En euros</th><th>Préstamo</th><th>Socio nuevo</th></tr></thead><tbody><tr><td>BAII</td><td>80.000</td><td>80.000</td></tr><tr><td>Intereses</td><td>12.000</td><td>0</td></tr><tr><td>Beneficio neto</td><td>51.000</td><td>60.000</td></tr><tr><td>Parte del socio nuevo (30 %)</td><td>0</td><td>18.000</td></tr><tr><td>Queda para ellas</td><td>51.000</td><td>42.000</td></tr></tbody></table>
        <h3>¿Cuándo da lo mismo?</h3>
        <p>Cuando los intereses se llevan lo mismo que el socio: 12.000 = 30 % del BAII. Es decir, con un BAII de 40.000 €. Por encima ganan más con el préstamo; por debajo, con el socio.</p>
        <p><b>Una respuesta razonable.</b> El préstamo, si confían en pasar de 40.000 € con holgura y tienen caja para las cuotas, que además de intereses devuelven los 200.000 €. Si la segunda tienda es una apuesta dudosa, el socio reparte el riesgo.</p>`,
        confusion: 'El beneficio no basta para decidir. Un préstamo puede dejar más beneficio y, aun así, ahogar la caja con sus cuotas.',
        comprueba: [
          M(c(55), 'Una empresa puede pedir 100.000 € al 8 % o dar el 20 % a un socio. ¿Con qué BAII ganan lo mismo los dueños actuales?', 40000, '€', () => 100000 * 0.08 / 0.2, 'Los intereses son 8.000 €. El socio se lleva el 20 % del BAII, antes de impuestos en los dos casos. 8.000 / 0,20 = 40.000 €.'),
          O(c(56), 'Las hermanas eligen el préstamo y el primer año el BAII es de 10.000 €. ¿Qué ocurre?', 'No cubren los intereses y además tienen que pagar la cuota', [['No pasa nada: el banco espera a que haya beneficios', 'Los pagos tienen fecha, gane o no la empresa.'], ['El banco se queda con el 30 % de la empresa', 'El banco no es socio. Puede reclamar la deuda y las garantías.'], ['Pagan solo una parte de los intereses, según el BAII', 'Los intereses no dependen del BAII.']], 'Los intereses son 12.000 €. Con el socio habrían ganado poco, pero no deberían nada.')] }] }],

  resumen: [
    'Empareja plazos: lo que dura mucho se paga con dinero a largo plazo.',
    'Fuentes internas: beneficios guardados y capital. Externas: proveedores, bancos, mercados y ayudas.',
    'En una póliza pagas intereses por lo que usas y una comisión por lo que no usas.',
    'El coste efectivo de un préstamo iguala lo que recibes, ya sin comisiones, con todo lo que pagas.',
    'Leasing: alquiler con opción de compra, en el balance con su deuda. Renting: alquiler con servicios, como gasto.',
    'El precio de un bono es el valor de hoy de sus cupones y su nominal.',
    'Si sube la rentabilidad que pide el mercado, baja el precio del bono. Los largos caen más.',
    'La TIR es lo que ganas si compras a ese precio y esperas al final.',
    'Valor contable de una acción = patrimonio neto / número de acciones. La prima de emisión lo protege.',
    'P₀ = (DIV₁ + P₁) / (1 + r). Con crecimiento constante, P₀ = DIV₁ / (r − g), si g es menor que r.',
    'g = b × ROE. Guardar beneficios solo crea valor si rinden más de lo que exigen los socios.',
    'PER = precio / beneficio por acción. Sin crecimiento es 1 / r. Sirve para comparar empresas parecidas.',
    'La deuda se paga siempre y ahorra impuesto. El capital no obliga, pero cuesta más y reparte el control.'],

  confusiones: [
    '<b>Póliza y préstamo.</b> En la póliza usas lo que necesitas dentro de un límite. En el préstamo recibes todo el primer día.',
    '<b>Crédito comercial.</b> En la asignatura es la póliza del banco. En muchos libros, el plazo que da un proveedor.',
    '<b>Leasing y renting.</b> El leasing lleva a una compra y es deuda en el balance. El renting incluye servicios, suele acabar en devolución y es gasto.',
    '<b>Cupón y TIR.</b> El cupón es lo que paga el bono sobre su nominal. La TIR, lo que ganas tú según el precio que pagaste.',
    '<b>Precio y tipo.</b> Van en sentido contrario. Una TIR alta significa un bono barato.',
    '<b>Nominal, contable y mercado.</b> Lo escrito, lo que hay en el balance y lo que alguien paga.',
    '<b>Dividendo pagado y dividendo próximo.</b> En la fórmula va el próximo. Si te dan el pagado, multiplícalo por (1 + g).',
    '<b>b y lo que se reparte.</b> b es la parte que se guarda. Si reparte el 70 %, b es 0,30.',
    '<b>r y r − g.</b> El precio se divide entre la diferencia. Al despejar, no olvides sumar g para llegar a r.',
    '<b>PER alto y acción cara.</b> Puede ser cara, o puede ser una empresa que crecerá mucho.',
    '<b>BME Growth y MARF.</b> Acciones en el primero, deuda en el segundo.'],

  definiciones: [
    ['Póliza de crédito', 'Límite de dinero que un banco pone a disposición de la empresa. Se pagan intereses por lo usado.'],
    ['Comisión de no disposición', 'Lo que cobra el banco por la parte de la póliza que no se usa.'],
    ['Coste efectivo', 'Tipo que iguala lo que se recibe con todo lo que se paga, comisiones incluidas.'],
    ['Leasing', 'Arrendamiento financiero: alquiler de un bien con opción de compra al final.'],
    ['Renting', 'Arrendamiento operativo: alquiler que incluye mantenimiento y seguro.'],
    ['Business angel', 'Particular que invierte su dinero en una empresa que empieza, a cambio de una parte.'],
    ['Capital riesgo', 'Fondos que entran en el capital de empresas en crecimiento para vender su parte años después.'],
    ['BME Growth', 'Mercado español de acciones para empresas medianas en crecimiento.'],
    ['MARF', 'Mercado Alternativo de Renta Fija: deuda de empresas medianas.'],
    ['Bono', 'Título de deuda que paga cupones y devuelve el nominal al vencer.'],
    ['Cupón', 'Interés que paga un bono, calculado sobre su nominal.'],
    ['TIR o rendimiento al vencimiento', 'Tipo que iguala el precio de un bono con el valor de hoy de sus cobros.'],
    ['Valor contable de una acción', 'Patrimonio neto entre número de acciones. También se llama teórico contable.'],
    ['Acción liberada', 'Acción que el socio recibe sin pagarla, o pagando solo una parte.'],
    ['Coste del capital propio', 'Rentabilidad que exigen los socios según el riesgo de la empresa.'],
    ['Tasa de retención (b)', 'Parte del beneficio que no se reparte.'],
    ['VANOC', 'Valor actualizado neto de las oportunidades de crecimiento: lo que añade al precio el crecimiento rentable.'],
    ['PER', 'Precio de una acción entre su beneficio por acción.'],
    ['Flujo de caja disponible', 'Beneficio después de impuestos más amortización menos inversiones.'],
    ['Valor terminal', 'Valor, al final de los años previstos con detalle, de todo lo que viene después.']],

  tarjetas: [
    K(1, 't5-mapa', '¿Cuál es la primera pregunta antes de buscar dinero?', 'Para qué hace falta y durante cuánto tiempo.'),
    K(2, 't5-mapa', '¿Qué fuentes son internas?', 'Los beneficios que no se reparten y, en la asignatura, el capital de los socios.'),
    K(3, 't5-mapa', '¿Qué se negocia en BME Growth y qué en el MARF?', 'En BME Growth, acciones. En el MARF, deuda de empresas.'),
    K(4, 't5-mapa', '¿A quién supervisan la CNMV y el Banco de España?', 'La CNMV, a los mercados de valores. El Banco de España, a los bancos.'),
    K(5, 't5-credito', '¿Qué se paga en una póliza de crédito?', 'Intereses por lo usado, comisión por lo no usado, apertura y, si pasas del límite, excedidos.'),
    K(6, 't5-credito', '¿Por qué el coste efectivo es mayor que el tipo anunciado?', 'Porque las comisiones hacen que recibas menos dinero y pagues lo mismo.'),
    K(7, 't5-leasing', 'Define leasing en cinco palabras.', 'Alquiler más opción de compra.'),
    K(8, 't5-leasing', '¿Qué incluye el renting que no suele incluir el leasing?', 'El mantenimiento y el seguro.'),
    K(9, 't5-leasing', '¿Cómo se ven leasing y renting en las cuentas?', 'El leasing, como activo y deuda. El renting, como gasto.'),
    K(10, 't5-publica', '¿Qué organismo mira la I+D y cuál da préstamos a pymes en general?', 'El CDTI, la I+D. El ICO, los préstamos.'),
    K(11, 't5-bonos', '¿Cómo se calcula el precio de un bono?', 'Se traen a hoy los cupones y el nominal con la rentabilidad que pide el mercado.'),
    K(12, 't5-bonos', 'Suben los tipos. ¿Qué pasa con el precio de los bonos?', 'Baja, y más cuantos más años les queden.'),
    K(13, 't5-bonos', '¿Cuándo cotiza un bono sobre la par?', 'Cuando su cupón es mayor que lo que pide el mercado.'),
    K(14, 't5-tir', 'Compras un bono por menos de su nominal. ¿Cómo es su TIR?', 'Mayor que el cupón.'),
    K(15, 't5-tir', '¿Qué cambia con cupones semestrales?', 'El cupón y el tipo se dividen entre dos, y los periodos se multiplican por dos.'),
    K(16, 't5-acciones', '¿Cómo se calcula el valor contable de una acción?', 'Patrimonio neto entre número de acciones.'),
    K(17, 't5-acciones', '¿Qué protege la prima de emisión y qué no?', 'Protege el valor contable de cada acción. No evita que baje el porcentaje de quien no compra.'),
    K(18, 't5-dividendos', '¿Cuánto pagarías por una acción que venderás en un año?', '(DIV₁ + P₁) / (1 + r).'),
    K(19, 't5-dividendos', 'Escribe la fórmula del dividendo creciente y su condición.', 'P₀ = DIV₁ / (r − g). Solo vale si g es menor que r.'),
    K(20, 't5-dividendos', '¿Cómo se estima g con la ROE?', 'g = b × ROE, donde b es la parte del beneficio que se guarda.'),
    K(21, 't5-per', '¿Qué mide el VANOC?', 'Lo que añade el crecimiento al precio: P₀ menos BPA / r.'),
    K(22, 't5-per', '¿Cuánto vale el PER si la empresa no crece?', '1 / r.'),
    K(23, 't5-per', 'Te dan el dividendo y no el beneficio. ¿Cómo sacas el PER?', 'Divide el dividendo entre la parte que se reparte. Así tienes el beneficio por acción.'),
    K(24, 't5-per', '¿Cuándo es mejor valorar con flujos de caja que con dividendos?', 'En empresas pequeñas, o que no reparten de forma estable.'),
    K(25, 't5-elegir', '¿Por qué el capital suele costar más que la deuda?', 'Porque el socio cobra el último y puede perderlo todo. Además, el dividendo no ahorra impuesto.')],

  diferenciar: [
    { id: 'df-t5-d1', tipo: 'relacionar', titulo: 'Cada necesidad y su fuente', pregunta: '¿Qué encaja mejor?',
      pares: [['Picos de caja que no sabes cuándo llegan', 'Póliza de crédito'], ['Una máquina que quieres acabar comprando', 'Leasing'], ['Coches con mantenimiento incluido', 'Renting'], ['Una nave para 25 años', 'Préstamo a largo plazo'], ['Cobrar hoy facturas de clientes desconocidos', 'Factoring sin recurso'], ['Una idea arriesgada que empieza', 'Capital de los socios']] },
    { id: 'df-t5-d2', tipo: 'clasificar', titulo: '¿Leasing o renting?', categorias: ['Leasing', 'Renting'],
      items: [
        ['Al final se compra por un precio pactado al firmar', 0, 'La opción de compra es lo que define al leasing.'],
        ['La cuota incluye las revisiones y el seguro', 1, 'Es un alquiler con servicios.'],
        ['Aparece en el pasivo de la empresa que lo usa', 0, 'Se registra el bien y su deuda.'],
        ['Se paga más si se hacen más kilómetros', 1, 'La cuota depende del uso.'],
        ['Se registra solo como gasto', 1, 'No aparece ni el bien ni la deuda.'],
        ['Lo contrata una persona para su coche', 1, 'Está abierto a particulares.'],
        ['Una prensa que se usará quince años', 0, 'Interesa quedársela al acabar.'],
        ['Impresoras que se cambian cada tres años', 1, 'Se quedan viejas pronto.']],
      tabla: '<table><tr><th></th><th>Leasing</th><th>Renting</th></tr><tr><td>Idea</td><td>Financiar una compra</td><td>Pagar por usar</td></tr><tr><td>Al final</td><td>Comprar, renovar o devolver</td><td>Devolver</td></tr><tr><td>Cuentas</td><td>Activo y deuda</td><td>Gasto</td></tr></table>' },
    { id: 'df-t5-d3', tipo: 'clasificar', titulo: '¿Qué hace el precio del bono?', categorias: ['Sube', 'Baja', 'No cambia'],
      items: [
        ['El mercado pasa a pedir menos rentabilidad', 0, 'Sus cupones fijos valen más.'],
        ['El Banco Central sube los tipos', 1, 'Los bonos nuevos pagan más.'],
        ['La empresa que lo emitió entra en apuros', 1, 'El mercado pide más por el riesgo.'],
        ['Mejora mucho la solvencia de quien lo emitió', 0, 'Se le exige menos rentabilidad.'],
        ['Sus dueños cambian de banco', 2, 'No afecta ni a los cobros ni a los tipos.'],
        ['Cotiza a la par, pasa un año y los tipos son iguales', 2, 'Con el cupón ya cobrado, sigue a la par.'],
        ['Cotiza sobre la par, pasa un año y los tipos son iguales', 1, 'Se acerca a su nominal: queda un cupón bueno menos.']],
      tabla: '<p>Pregunta qué rentabilidad pide ahora el mercado. Si pide más, el precio baja. Si pide menos, sube.</p>' },
    { id: 'df-t5-d4', tipo: 'relacionar', titulo: 'Cada valor y su cálculo', pregunta: '¿Cómo se obtiene?',
      pares: [['Valor nominal', 'Capital social / número de acciones'], ['Valor contable', 'Patrimonio neto / número de acciones'], ['Precio con crecimiento constante', 'DIV₁ / (r − g)'], ['Precio sin crecimiento', 'DIV₁ / r'], ['PER', 'Precio / beneficio por acción'], ['Crecimiento (g)', 'Parte que se guarda × ROE']] },
    { id: 'df-t5-d5', tipo: 'clasificar', titulo: '¿Deuda o capital?', categorias: ['Deuda', 'Capital'],
      items: [
        ['Un bono de la empresa', 0, 'Hay que pagar cupones y devolver el nominal.'],
        ['Una acción sin voto', 1, 'No vota, pero es parte de la empresa.'],
        ['Un préstamo del ICO', 0, 'Es público, pero se devuelve.'],
        ['Los beneficios que no se reparten', 1, 'Son de los socios.'],
        ['Una prima de emisión', 1, 'La pagan los socios nuevos y no se devuelve.'],
        ['Un pagaré', 0, 'Es deuda a corto plazo.'],
        ['Lo que pone un fondo de capital riesgo por el 20 %', 1, 'Compra una parte de la empresa.'],
        ['Un bono convertible, antes de convertirse', 0, 'Es deuda hasta que se cambia por acciones.']],
      tabla: '<table><tr><th>Pregunta</th><th>Deuda</th><th>Capital</th></tr><tr><td>¿Se devuelve?</td><td>Sí</td><td>No</td></tr><tr><td>¿Cobra aunque haya pérdidas?</td><td>Sí</td><td>No</td></tr></table>' }],

  problemas: [
    P(1, 't5-credito', 2, 'La póliza de un camping', '<p>Un camping tiene una póliza de 80.000 €. De octubre a marzo usa 70.000 €. De abril a septiembre no usa nada. Paga un 9 % anual por lo usado, un 1 % anual por lo no usado y 400 € de apertura.</p>', 'Cada tramo dura medio año. Calcula el saldo medio.', [
      ['Intereses', 3150, '€', () => 70000 * 0.09 / 2], ['Comisión por lo no usado', 450, '€', () => 10000 * 0.01 / 2 + 80000 * 0.01 / 2], ['Coste total del año', 4000, '€', () => 3150 + 450 + 400], ['Coste sobre el saldo medio usado', 11.43, '%', () => 100 * 4000 / 35000]],
      ['Intereses: 70.000 × 9 % × 6 / 12 = 3.150 €.', 'No usado: 10.000 € durante medio año y 80.000 € durante el otro medio: 50 + 400 = 450 €.', 'Total: 3.150 + 450 + 400 = 4.000 €.', 'El saldo medio es de 35.000 €: 4.000 / 35.000 = 11,43 %. Es más que el 9 % anunciado.']),
    P(2, 't5-credito', 3, 'Dos ofertas para el mismo préstamo', '<p>Una academia pide 40.000 € a dos años, con cuotas anuales iguales. El banco A cobra un 5 % y una comisión inicial de 1.200 €. El banco B cobra un 6,5 % sin comisión.</p>', 'El coste efectivo del B es su tipo. Para el A, busca el tipo que iguala 38.800 € con las dos cuotas.', [
      ['Cuota del banco A', 21512.20, '€', () => cuota(40000, 0.05, 2), 1], ['Cuota del banco B', 21970.94, '€', () => cuota(40000, 0.065, 2), 1], ['Coste efectivo del banco A', 7.18, '%', () => tir(38800, [cuota(40000, 0.05, 2), cuota(40000, 0.05, 2)])]],
      ['Cuota A: 40.000 × 0,05 / (1 − 1,05⁻²) = 21.512,20 €.', 'Cuota B: 21.970,94 €.', 'En el A recibes 38.800 €. El tipo que iguala esa cantidad con dos cuotas de 21.512,20 € es el 7,18 %.', 'El B cuesta un 6,5 %: es más barato, aunque su cuota sea mayor.']),
    P(3, 't5-leasing', 3, 'El leasing de un horno', '<p>Un obrador contrata un leasing para un horno de 24.000 €: tres cuotas anuales al 5 % y una opción de compra de 2.778,30 €.</p>', 'Trae la opción a hoy y réstala antes de calcular la cuota.', [
      ['Valor de hoy de la opción', 2400, '€', () => 2778.3 / 1.05 ** 3], ['Cuota anual', 7931.71, '€', () => cuota(21600, 0.05, 3), 1], ['Intereses totales si compra', 2573.42, '€', () => 3 * cuota(21600, 0.05, 3) + 2778.3 - 24000, 3]],
      ['Opción: 2.778,30 / 1,05³ = 2.400 €.', 'Por financiar: 21.600 €. Cuota: 21.600 × 0,05 / (1 − 1,05⁻³) = 7.931,71 €.', 'Total: 3 × 7.931,71 + 2.778,30 = 26.573,42 €. Intereses: 2.573,42 €.']),
    P(4, 't5-bonos', 2, 'Un bono con tres mercados', '<p>Un bono de 1.000 € paga un cupón anual del 4 % y vence en cinco años.</p>', 'Usa el cupón para saber cuánto cobras y el tipo del mercado para descontar.', [
      ['Precio si el mercado pide un 3 %', 1045.80, '€', () => va(bono(1000, 0.04, 5), 0.03), 0.5], ['Precio si pide un 4 %', 1000, '€', () => va(bono(1000, 0.04, 5), 0.04)], ['Precio si pide un 6 %', 915.75, '€', () => va(bono(1000, 0.04, 5), 0.06), 0.5]],
      ['Cobros: 40 € durante cuatro años y 1.040 € el quinto.', 'Al 3 %: 1.045,80 €, sobre la par.', 'Al 4 %: 1.000 €, a la par.', 'Al 6 %: 915,75 €, bajo la par.']),
    P(5, 't5-tir', 3, 'Comprar barato y vender a tiempo', '<p>Un bono de 1.000 € paga un 7 % anual y vence en seis años. Lo compras cuando el mercado pide un 9 %. Dos años después, tras cobrar el segundo cupón, el mercado pide un 7 % y lo vendes.</p>', 'Primero los dos precios. Después, la TIR de tus tres movimientos.', [
      ['Precio de compra', 910.28, '€', () => va(bono(1000, 0.07, 6), 0.09), 0.5], ['Precio de venta', 1000, '€', () => va(bono(1000, 0.07, 4), 0.07)], ['Rentabilidad anual', 12.33, '%', () => tir(910.28, [70, 1070])]],
      ['Compra: 70 € durante seis años y 1.000 € al final, al 9 %: 910,28 €.', 'Venta: el cupón es igual a lo que pide el mercado, así que vale 1.000 €.', '910,28 = 70 / (1 + r) + 1.070 / (1 + r)². Sale un 12,33 %.', 'Es más que el 9 % que daba el bono al comprarlo, porque los tipos han bajado.']),
    P(6, 't5-tir', 3, 'Calcular el cupón que falta', '<p>Un bono de 1.000 € cotiza al 102 %, vence en tres años y su TIR es del 5 %.</p>', 'Resta al precio el valor de hoy del nominal. Lo que queda lo pagan los cupones.', [
      ['Valor de hoy del nominal', 863.84, '€', () => 1000 / 1.05 ** 3, 0.5], ['Cupón anual', 57.34, '€', () => (1020 - 1000 / 1.05 ** 3) / ((1 - 1.05 ** -3) / 0.05), 0.1], ['Cupón sobre el nominal', 5.73, '%', () => 100 * (1020 - 1000 / 1.05 ** 3) / ((1 - 1.05 ** -3) / 0.05) / 1000]],
      ['Precio: 1.020 €. Nominal a hoy: 1.000 / 1,05³ = 863,84 €.', 'Los cupones valen 156,16 €. El factor de tres pagos al 5 % es 2,7232.', '156,16 / 2,7232 = 57,34 €: un 5,73 %. Es mayor que el 5 %, y por eso cotiza sobre la par.']),
    P(7, 't5-tir', 2, 'Un bono con pagos cada seis meses', '<p>Un bono de 1.000 € paga un 6 % anual en dos veces. Le quedan dos años. El mercado pide un 5 % anual, que se reparte a partes iguales entre los dos semestres.</p>', 'Son cuatro periodos de seis meses.', [
      ['Cupón de cada semestre', 30, '€', () => 1000 * 0.06 / 2], ['Tipo por semestre', 2.5, '%', () => 5 / 2], ['Precio', 1018.81, '€', () => va([30, 30, 30, 1030], 0.025), 0.5], ['Rentabilidad anual equivalente', 5.06, '%', () => 100 * (1.025 ** 2 - 1), 0.02]],
      ['30 € cada seis meses.', '5 / 2 = 2,5 %.', '30 / 1,025 + 30 / 1,025² + 30 / 1,025³ + 1.030 / 1,025⁴ = 1.018,81 €.', '1,025² − 1 = 5,06 %.']),
    P(8, 't5-acciones', 2, 'Ampliar capital en una editorial', '<p>Una editorial tiene 50.000 acciones de 2 €, reservas de 150.000 € y deudas de 80.000 €. Emite 10.000 acciones a 6 €. Un socio tenía 5.000 acciones y no compra.</p>', 'Las deudas no entran en el patrimonio neto.', [
      ['Valor contable antes', 5, '€', () => (100000 + 150000) / 50000], ['Prima de emisión total', 40000, '€', () => 10000 * (6 - 2)], ['Valor contable después', 5.17, '€', () => (250000 + 60000) / 60000, 0.01], ['Porcentaje del socio después', 8.33, '%', () => 100 * 5000 / 60000]],
      ['Patrimonio neto: 100.000 + 150.000 = 250.000 €. Por acción: 5 €.', 'Prima: 10.000 × 4 = 40.000 €.', 'Después: 310.000 / 60.000 = 5,17 €. Sube, porque los nuevos pagan más de 5 €.', 'El socio pasa del 10 al 8,33 %.']),
    P(9, 't5-dividendos', 2, 'Tres precios de una acción', '<p>Una empresa pagará 6 € de dividendo el año que viene. Crecerá un 4 % al año para siempre y sus socios exigen un 10 %.</p>', 'El precio crece al mismo ritmo que el dividendo.', [
      ['Precio hoy', 100, '€', () => 6 / 0.06], ['Precio dentro de un año', 104, '€', () => 6 * 1.04 / 0.06], ['Precio dentro de dos años', 108.16, '€', () => 6 * 1.04 ** 2 / 0.06], ['Rentabilidad si compras hoy y vendes en un año', 10, '%', () => 100 * (6 + 104 - 100) / 100]],
      ['Hoy: 6 / (0,10 − 0,04) = 100 €.', 'En un año: 6,24 / 0,06 = 104 €.', 'En dos: 108,16 €.', '(6 + 104 − 100) / 100 = 10 %: justo lo que exigen.']),
    P(10, 't5-dividendos', 3, 'La rentabilidad de tres años', '<p>Compraste una acción por 30 €. Cobraste 1 € el primer año, 1,20 € el segundo y 1,30 € el tercero. Ese mismo día la vendiste por 36 €. Otra acción con el mismo riesgo ha rendido un 8 % anual.</p>', 'Es una TIR: el último año cobras el dividendo y la venta.', [
      ['Cobro total del tercer año', 37.3, '€', () => 1.3 + 36], ['Rentabilidad anual', 9.91, '%', () => tir(30, [1, 1.2, 37.3])]],
      ['Tercer año: 1,30 + 36 = 37,30 €.', '30 = 1 / (1 + r) + 1,20 / (1 + r)² + 37,30 / (1 + r)³. Probando: con un 10 % sale 29,93 € y con un 9,5 %, 30,32 €.', 'La rentabilidad es del 9,91 %: mejor que el 8 % de la otra.']),
    P(11, 't5-per', 3, '¿Repartir todo o crecer?', '<p>Una empresa ganará 8 € por acción el año que viene. Sus socios exigen un 12 %. Puede repartirlo todo, o guardar el 50 % e invertirlo con una ROE del 16 %.</p>', 'Calcula los dos precios. Su diferencia es el VANOC.', [
      ['Precio si reparte todo', 66.67, '€', () => 8 / 0.12, 0.05], ['Crecimiento si guarda la mitad', 8, '%', () => 50 * 0.16], ['Precio si guarda la mitad', 100, '€', () => 4 / (0.12 - 0.08)], ['VANOC', 33.33, '€', () => 100 - 8 / 0.12, 0.05], ['PER con crecimiento', 12.5, '', () => 100 / 8]],
      ['Sin crecer: 8 / 0,12 = 66,67 €.', 'g = 0,50 × 16 % = 8 %.', 'Dividendo: 4 €. Precio: 4 / (0,12 − 0,08) = 100 €.', 'VANOC: 33,33 €. Es positivo, porque 16 % supera a 12 %.', 'PER: 100 / 8 = 12,5. Sin crecer sería 8,33.']),
    P(12, 't5-per', 3, 'Averiguar la ROE que hay detrás', '<p>Una empresa ganará 6 € por acción y se le exige un 10 %. Guarda el 30 % de lo que gana. Su acción cotiza a 70 €, un precio que el mercado considera correcto.</p>', 'Primero despeja r − g. Después resta para encontrar g.', [
      ['Dividendo', 4.2, '€', () => 6 * 0.7], ['VANOC', 10, '€', () => 70 - 6 / 0.1], ['Crecimiento (g)', 4, '%', () => 100 * (0.1 - 4.2 / 70)], ['ROE', 13.33, '%', () => 100 * (0.1 - 4.2 / 70) / 0.3]],
      ['Dividendo: 6 × 0,70 = 4,20 €.', 'VANOC: 70 − 6 / 0,10 = 10 €.', 'r − g = 4,20 / 70 = 6 %. Entonces g = 10 − 6 = 4 %. Quien se queda con el 6 % se ha olvidado de restar.', 'ROE = g / b = 4 / 0,30 = 13,33 %. Tiene sentido: el VANOC es positivo y la ROE supera al 10 %.']),
    P(13, 't5-per', 2, 'Valorar con flujos de caja', '<p>Un laboratorio sin deudas ganará 260.000 € después de impuestos, amortizará 90.000 € e invertirá 150.000 €. Se espera que su flujo crezca un 2 % al año y se le exige un 10 %. Tiene 50.000 acciones.</p>', 'El flujo hace el papel del dividendo en la fórmula del crecimiento.', [
      ['Flujo de caja disponible', 200000, '€', () => 260000 + 90000 - 150000], ['Valor de la empresa', 2500000, '€', () => 200000 / 0.08], ['Valor por acción', 50, '€', () => 2500000 / 50000]],
      ['Flujo: 260.000 + 90.000 − 150.000 = 200.000 €.', 'Valor: 200.000 / (0,10 − 0,02) = 2.500.000 €.', 'Por acción: 50 €.']),
    P(14, 't5-elegir', 3, 'Un hotel busca 500.000 €', '<p>Un hotel puede pedir 500.000 € al 7 % o dar el 25 % de su capital a un fondo. El impuesto es del 25 %. Espera un BAII de 180.000 € al año.</p>', 'Con el fondo no hay intereses, pero solo queda el 75 % para los dueños de siempre.', [
      ['Beneficio para los dueños con el préstamo', 108750, '€', () => (180000 - 35000) * 0.75], ['Beneficio para los dueños con el fondo', 101250, '€', () => 180000 * 0.75 * 0.75], ['BAII con el que da lo mismo', 140000, '€', () => 35000 / 0.25], ['Beneficio para los dueños con préstamo si el BAII baja a 60.000 €', 18750, '€', () => 25000 * 0.75], ['Y con el fondo, con ese mismo BAII', 33750, '€', () => 60000 * 0.75 * 0.75]],
      ['Intereses: 35.000 €. Préstamo: 145.000 × 0,75 = 108.750 €.', 'Fondo: 180.000 × 0,75 = 135.000 €; el 75 % son 101.250 €.', 'Da lo mismo si 35.000 € son el 25 % del BAII: 140.000 €.', 'En un mal año, 25.000 × 0,75 = 18.750 € con préstamo y 33.750 € con el fondo.', 'El préstamo gana si las cosas van bien y no quita control. Además hay que devolver los 500.000 €, así que hace falta mirar también la caja.'])],

  preguntas: [
    Q('t5-mapa', 1, 2, O('df-t5-q1', 'Una fábrica compra una línea de montaje para quince años con una póliza que vence en uno. ¿Qué riesgo corre?', 'Que el banco no renueve y tenga que devolverlo todo de golpe', [['Que la póliza no le deje comprar máquinas', 'El dinero de una póliza se puede usar para eso, aunque no convenga.'], ['Que la máquina pase a ser del banco', 'La máquina es suya.'], ['Ninguno, si paga los intereses', 'Al vencer hay que devolver también el dinero usado.']], 'La máquina tardará años en dar ese dinero y la deuda vence en uno.')),
    Q('t5-mapa', 2, 1, O('df-t5-q2', '¿Qué fuente es externa y no hay que negociarla con un banco?', 'El plazo que dan los proveedores', [['Un leasing', 'Se negocia con una entidad financiera.'], ['Los beneficios guardados', 'No se negocian, pero son internos.'], ['Un préstamo a cinco años', 'Hay que pedirlo y ofrecer garantías.']], 'Nace sola al comprar a crédito. Por eso se llama financiación espontánea.')),
    Q('t5-mapa', 3, 2, O('df-t5-q3', 'Una empresa mediana quiere pedir dinero a inversores sin darles una parte de la empresa. ¿A qué mercado va?', 'Al MARF', [['A BME Growth', 'Ahí vendería acciones: entrarían socios.'], ['Al mercado de divisas', 'Ahí se cambian monedas.'], ['Al MEFF', 'Ahí se negocian futuros y opciones.']], 'Es el mercado de deuda pensado para empresas medianas.')),
    Q('t5-mapa', 3, 2, O('df-t5-q4', '¿Qué es el «valle de la muerte» de una empresa nueva?', 'El tiempo en que gasta más de lo que ingresa y puede quedarse sin caja', [['El momento en que cierra por falta de ideas', 'Suele pasar con buenas ideas y poco dinero.'], ['La fase final, cuando bajan las ventas', 'Eso es el declive.'], ['El primer año de cotización en bolsa', 'Llega mucho antes.']], 'Hay que cruzarlo con dinero de fundadores e inversores, porque los bancos aún no entran.')),
    Q('t5-credito', 1, 2, M('df-t5-q5', 'Una póliza de 120.000 € cobra un 6 % por lo usado y un 0,5 % por lo no usado. El saldo medio usado es de 100.000 €. ¿Cuánto se paga en un año, sin otras comisiones?', 6100, '€', () => 100000 * 0.06 + 20000 * 0.005, '6.000 € de intereses y 100 € por los 20.000 € no usados.')),
    Q('t5-credito', 2, 2, O('df-t5-q6', 'Un banco ofrece un 4 % con una comisión del 3 % y otro, un 5 % sin comisión. El préstamo es a un año. ¿Cuál es más barato?', 'El del 5 %', [['El del 4 %', 'Por cada 97 € que recibes devuelves 104 €: un 7,2 %.'], ['Los dos cuestan lo mismo', 'Serían iguales con una comisión de cerca del 1 %.'], ['No se puede saber sin el importe', 'Todo va en porcentaje: el importe no cambia la comparación.']], '104 / 97 − 1 = 7,2 %, frente al 5 %. A un año, una comisión pesa mucho.', { cuenta: () => 100 * (104 / 97 - 1) })),
    Q('t5-credito', 3, 2, O('df-t5-q7', 'Una cadena de supermercados quiere que sus proveedores puedan cobrar antes si lo piden. ¿Qué contrata?', 'Confirming', [['Factoring', 'Lo contrata quien vende y quiere cobrar.'], ['Descuento de letras', 'También es para quien tiene que cobrar.'], ['Renting', 'Es un alquiler de bienes.']], 'Lo organiza quien compra: el banco gestiona sus pagos y puede adelantarlos.')),
    Q('t5-leasing', 1, 2, O('df-t5-q8', 'Durante un leasing de una grúa, ¿de quién es la grúa?', 'De la entidad de leasing', [['De la constructora que la usa', 'Lo será si ejerce la opción de compra.'], ['Del fabricante', 'La vendió a la entidad de leasing.'], ['De nadie, hasta el final', 'Siempre tiene un dueño: quien la compró.']], 'La entidad la compra y se la cede a la constructora a cambio de las cuotas.')),
    Q('t5-leasing', 2, 3, M('df-t5-q9', 'Un leasing de 11.000 € tiene dos cuotas anuales al 10 % y una opción de compra de 1.210 €. ¿Cuál es la cuota?', 5761.90, '€', () => cuota(11000 - 1210 / 1.21, 0.1, 2), 'La opción vale hoy 1.210 / 1,1² = 1.000 €. Se financian 10.000 €. Cuota: 10.000 × 0,1 / (1 − 1,1⁻²) = 5.761,90 €.', { tolAbs: 1 })),
    Q('t5-leasing', 3, 2, O('df-t5-q10', '¿Por qué suele ser más alta la cuota de un renting que la de un leasing del mismo coche?', 'Porque incluye mantenimiento y seguro', [['Porque al final te quedas el coche', 'Eso es propio del leasing, si ejerces la opción.'], ['Porque el coche es peor', 'Es el mismo coche.'], ['Porque pagas un impuesto especial', 'No es el motivo: son los servicios.']], 'Parte de lo que pagas no es financiación, sino servicios que en el leasing pagarías aparte.')),
    Q('t5-publica', 1, 2, O('df-t5-q28', 'A una empresa le conceden una subvención de 60.000 €, que cobrará al justificar los gastos, dentro de un año. ¿Qué necesita mientras tanto?', 'Otra fuente que adelante ese dinero', [['Nada: ya tiene la subvención concedida', 'Concedida no es cobrada: las facturas se pagan antes.'], ['Devolver la subvención con intereses', 'No se devuelve si se cumplen las condiciones.'], ['Repartir la subvención como dividendo', 'El dinero está ligado al proyecto, y además aún no ha llegado.']], 'Una póliza o un préstamo puente cubren el hueco. Su coste también forma parte del proyecto.')),
    Q('t5-publica', 1, 2, O('df-t5-q29', '¿Qué diferencia hay entre un préstamo ICO y una subvención?', 'El préstamo se devuelve y la subvención, si se cumplen las condiciones, no', [['El préstamo es privado y la subvención, pública', 'El ICO también es público.'], ['Ninguna: las dos se devuelven sin intereses', 'El préstamo lleva intereses y la subvención no se devuelve.'], ['La subvención es deuda y el préstamo, capital', 'El préstamo es deuda. La subvención se registra en el patrimonio neto o como ingreso.']], 'Los dos vienen del sector público, pero solo uno añade deuda a la empresa.')),
    Q('t5-bonos', 1, 1, O('df-t5-q11', '¿Qué le da a un inversor un bono convertible?', 'La posibilidad de cambiarlo por acciones', [['La posibilidad de cambiarlo por otra moneda', 'Se convierte en acciones, no en divisas.'], ['Un cupón que sube con la inflación', 'Eso es otro tipo de bono.'], ['El derecho a votar desde el primer día', 'Mientras no lo convierta es un acreedor.']], 'Cobra como acreedor y, si la empresa va muy bien, puede hacerse socio.')),
    Q('t5-bonos', 2, 2, M('df-t5-q12', 'Un bono de 1.000 € paga un 6 % anual y vence en dos años. El mercado pide un 8 %. ¿Cuánto vale?', 964.33, '€', () => va(bono(1000, 0.06, 2), 0.08), '60 / 1,08 + 1.060 / 1,08² = 55,56 + 908,78 = 964,33 €.', { tolAbs: 0.05 })),
    Q('t5-bonos', 2, 2, M('df-t5-q13', 'Un título paga 1.000 € dentro de cinco años y no da cupones. El mercado pide un 4 %. ¿Cuánto vale hoy?', 821.93, '€', () => 1000 / 1.04 ** 5, '1.000 / 1,04⁵ = 821,93 €. Toda la rentabilidad está en la diferencia de precio.', { tolAbs: 0.05 })),
    Q('t5-bonos', 3, 2, O('df-t5-q14', 'Un bono con cupón del 5 % cotiza al 91 %. ¿Qué sabes de la rentabilidad que pide el mercado?', 'Que es mayor que el 5 %', [['Que es menor que el 5 %', 'Entonces cotizaría por encima de 100.'], ['Que es del 5 %', 'Entonces cotizaría al 100 %.'], ['Que es del 9 %', 'El 9 % es el descuento sobre el nominal, no un tipo anual.']], 'Cotiza bajo la par: su cupón se queda corto para lo que se pide hoy.')),
    Q('t5-tir', 1, 2, O('df-t5-q15', 'Un bono de 1.000 € al 6 % vence en un año y cuesta 1.010 €. ¿Cuál es su TIR?', '4,95 %', [['6 %', 'Es el cupón, y has pagado más de 1.000 €.'], ['5,94 %', 'Divide el cupón entre el precio, pero olvida que pierdes 10 € al final.'], ['7 %', 'Suma el 1 % que has pagado de más, en vez de restarlo.']], '1.060 / 1.010 − 1 = 4,95 %.', { cuenta: () => 100 * (1060 / 1010 - 1) })),
    Q('t5-tir', 2, 3, M('df-t5-q16', 'Compras a la par un bono de 1.000 € al 4 % que vence en tres años. Tras cobrar el primer cupón, el mercado pide un 6 % y lo vendes. ¿Cuál ha sido tu rentabilidad?', 0.333, '%', () => 100 * (40 + va(bono(1000, 0.04, 2), 0.06) - 1000) / 1000, 'Lo vendes por 40 / 1,06 + 1.040 / 1,06² = 963,33 €. (40 + 963,33 − 1.000) / 1.000 = 0,33 %.', { tolAbs: 0.02 })),
    Q('t5-acciones', 1, 1, O('df-t5-q17', 'Una sociedad gana dinero y lo guarda en reservas. No emite acciones. ¿Qué valor de la acción sube seguro?', 'El contable', [['El nominal', 'Solo cambia si se modifica el capital.'], ['El de mercado', 'Suele subir, pero depende de lo que esperen los inversores.'], ['Ninguno', 'Crece el patrimonio neto con las mismas acciones.']], 'Patrimonio neto mayor entre el mismo número de acciones.')),
    Q('t5-acciones', 2, 3, M('df-t5-q18', 'Una empresa tiene 60.000 acciones de 1 € y reservas de 120.000 €. Quiere emitir 20.000 acciones sin que baje el valor contable. ¿Qué prima mínima debe pedir por acción?', 2, '€', () => (60000 + 120000) / 60000 - 1, 'Valor contable: 180.000 / 60.000 = 3 €. El nominal es 1 €: la prima debe ser de 2 €.')),
    Q('t5-dividendos', 1, 2, O('df-t5-q19', 'Una acción pagará 2 € y valdrá 38 € dentro de un año. Cotiza a 35 €. Las de su mismo riesgo rinden un 10 %. ¿Qué pasará con su precio?', 'Subirá: vale 36,36 €', [['Bajará: vale 34,55 €', 'Olvida el dividendo: 38 / 1,1.'], ['Nada: el precio ya es correcto', 'A 35 € rinde un 14,3 %, más que las parecidas.'], ['Subirá hasta 40 €', 'Suma los cobros sin traerlos a hoy.']], '(2 + 38) / 1,10 = 36,36 €. Está barata, y las compras harán subir su precio.', { cuenta: () => 40 / 1.1 })),
    Q('t5-dividendos', 3, 2, O('df-t5-q20', '¿Cuándo no se puede usar P₀ = DIV₁ / (r − g)?', 'Cuando el crecimiento es igual o mayor que la rentabilidad exigida', [['Cuando la empresa tiene deudas', 'La fórmula mira los dividendos de los socios: puede haber deuda.'], ['Cuando el dividendo no crece', 'Entonces g es cero y sigue funcionando.'], ['Cuando la empresa cotiza en bolsa', 'Es justo donde más se usa.']], 'El denominador sería cero o negativo. Ninguna empresa crece siempre más deprisa que lo que se le exige.')),
    Q('t5-dividendos', 3, 2, M('df-t5-q21', 'Una acción cotiza a 80 €. Pagará 4 € el año que viene y se espera que crezca un 3 % al año. ¿Qué rentabilidad exige el mercado?', 8, '%', () => 100 * 4 / 80 + 3, '4 / 80 + 3 % = 5 % + 3 % = 8 %.', { tolAbs: 0.02 })),
    Q('t5-dividendos', 4, 3, M('df-t5-q22', 'Una empresa gana 10 € por acción, reparte 6 € y su ROE es del 15 %. Se le exige un 14 %. ¿Cuánto vale la acción?', 75, '€', () => 6 / (0.14 - 0.4 * 0.15), 'g = 0,40 × 15 % = 6 %. Precio: 6 / (0,14 − 0,06) = 75 €.')),
    Q('t5-per', 1, 3, O('df-t5-q23', 'Dos empresas ganan 3 € por acción y a las dos se les exige un 10 %. Una cotiza a 30 € y la otra, a 54 €. ¿Qué paga de más quien compra la segunda?', '24 € por su crecimiento futuro', [['24 € por sus activos actuales', 'Las dos ganan lo mismo con lo que ya tienen.'], ['54 € por su crecimiento futuro', '30 € corresponden a lo que ya gana.'], ['Nada: son dos precios casuales', 'La diferencia refleja lo que espera el mercado.']], '3 / 0,10 = 30 € sin crecer. El resto es VANOC.', { cuenta: () => 54 - 30 })),
    Q('t5-per', 2, 2, O('df-t5-q24', 'Una empresa tiene un PER de 25 y sus parecidas, de 14. ¿Qué conclusión es la más prudente?', 'Está cara, o se espera que crezca más que las otras', [['Está cara, sin ninguna duda', 'Antes hay que mirar su crecimiento y su riesgo.'], ['Gana más dinero que las otras', 'El PER no dice cuánto gana.'], ['Tiene más deuda que las otras', 'No se puede saber con el PER.']], 'El PER señala una diferencia. La explicación hay que buscarla.')),
    Q('t5-per', 3, 3, M('df-t5-q25', 'Una empresa reparte el 40 % de su beneficio, crece un 6 % al año y se le exige un 11 %. ¿Qué PER le corresponde?', 8, '', () => 0.4 / 0.05, 'PER = (1 − b) / (r − g) = 0,40 / 0,05 = 8.')),
    Q('t5-elegir', 1, 2, O('df-t5-q26', 'Una empresa paga 10.000 € de intereses y 10.000 € de dividendos, con un impuesto del 25 %. ¿Qué le ahorra impuesto?', 'Los intereses: 2.500 €', [['Los dividendos: 2.500 €', 'Se reparten después de pagar el impuesto.'], ['Los dos: 5.000 €', 'Solo los intereses son un gasto.'], ['Ninguno', 'Los intereses reducen el beneficio que tributa.']], 'Con 10.000 € menos de beneficio se pagan 2.500 € menos de impuesto.', { cuenta: () => 2500 })),
    Q('t5-elegir', 2, 2, O('df-t5-q27', 'Una empresa ya debe mucho y sus ventas cambian cada año. Necesita dinero para crecer. ¿Qué le recomendarías mirar primero?', 'Una ampliación de capital', [['Otro préstamo a largo plazo', 'Añade pagos fijos a una empresa que ya va justa.'], ['Una póliza mayor', 'Crecer dura años y la póliza vence en uno.'], ['Repartir un dividendo', 'Saca dinero justo cuando hace falta.']], 'No añade cuotas y baja el endeudamiento. Tiene un precio: se reparte la propiedad.'))].concat(DF_EXAMEN.t5)
});
})();
