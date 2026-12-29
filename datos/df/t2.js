/* Dirección Financiera, Tema 2. Las lecciones y sus comprobaciones vienen de la web anterior (Finanzas_MII.html),
   con los mismos textos. Las tarjetas, los ejercicios de diferenciar y las preguntas y problemas de este archivo son propios.
   Los bancos de preguntas que no se pueden publicar están en privado/t2.js. */
(() => {
const r = String.raw, P = 'Pregunta propia. Teoría: Apuntes T2, p. ';

TEMA({
  asignatura: 'df', id: 't2', numero: '2', titulo: 'La cuenta de resultados', corto: 'Resultados',

  lecciones: [
    { id: 't2-mapa', titulo: 'Qué cuenta la cuenta de resultados', minutos: 10, bloque: 'Resultado y PyG', fuente: 'Apuntes T2, pp. 2–3',
      objetivo: 'Leer la PyG por niveles y distinguir resultado, patrimonio y dinero.',
      cierre: [
        'La PyG mide ingresos y gastos de un periodo; el balance muestra saldos en una fecha.',
        'Resultado, facturación y tesorería son magnitudes distintas.',
        'Separa explotación, finanzas, impuesto y distribución a socios.',
        'BAII más resultado financiero conduce al BAI; después se descuenta el impuesto.'],
      pasos: [
      { id: 't2-step-resultado', titulo: 'Un periodo de actividad, no una foto del banco', html: r`
        <div class="esquema"><div class="tono-a"><b>Balance</b><strong>Una foto</strong><p>Importes que existen en la fecha de cierre.</p></div><div class="tono-n"><b>PyG</b><strong>Una película</strong><p>Actividad acumulada durante el ejercicio.</p></div><div class="tono-c"><b>Caja</b><strong>Otro calendario</strong><p>Entradas y salidas, que pueden ocurrir antes o después.</p></div></div>
        <p>La cuenta de pérdidas y ganancias recoge los ingresos y gastos que corresponden a un periodo. Si los ingresos superan los gastos, existe beneficio; si ocurre lo contrario, hay pérdida. El resultado se incorpora al patrimonio neto del balance, pero no coincide necesariamente con el aumento de bancos. La PyG explica una corriente de actividad; el balance muestra los saldos existentes en una fecha.</p>
        <p>Para resolver una operación, separa tres preguntas: ¿qué se ha generado o consumido?, ¿ha entrado o salido dinero?, ¿queda algún derecho u obligación al cierre? Una venta a crédito afecta al resultado aunque todavía no haya cobro. Un préstamo recibido aumenta la tesorería y la deuda, sin generar un ingreso. Por eso, la cifra de negocios, el beneficio y el efectivo disponible son magnitudes diferentes que deben conectarse, no sustituirse unas por otras.</p>
        <p>El resultado se calcula con lo devengado, no con lo cobrado:</p>
        <p class="formula"><span>Resultado del periodo = ingresos devengados − gastos devengados</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Una empresa reconoce ingresos de 60.000 € y gastos de 45.000 €. Su resultado es 15.000 €, aunque parte de las ventas siga pendiente de cobro. Para conocer el cambio de caja necesitas los cobros y pagos, además de las inversiones y la financiación.</p>
        ${GRAF.cascada('Resultado del periodo', [['Ingresos', 60000], ['Gastos', -45000], ['Resultado', 0, 'total']], { u: '€', total: 'n' })}`,
        confusion: 'No uses cobros menos pagos como fórmula del beneficio.',
        comprueba: [
          { id: 'df-t2-check-mapa-1', tipo: 'una', correcta: 3,
            texto: 'Hay ingresos devengados de 80.000 € y gastos devengados de 65.000 €. Solo se cobran 50.000 € y se pagan 40.000 €. ¿Cuál es el resultado?',
            opciones: ['10.000 €.', '30.000 €.', '40.000 €.', '15.000 €.'],
            explica: '<p>La PyG usa devengo: 80.000 − 65.000 = 15.000 €. Los 10.000 de cobros menos pagos son otra magnitud.</p>' },
          { id: 'df-t2-check-mapa-2', tipo: 'una', correcta: 2,
            texto: '¿Qué hecho puede aumentar el saldo bancario sin aumentar el resultado?',
            opciones: ['Reconocer amortización.', 'Registrar salarios pendientes de pago.', 'Recibir el principal de un préstamo.', 'Prestar un servicio a crédito.'],
            explica: '<p>Un préstamo recibido aumenta bancos y pasivo. No se reconoce como ingreso.</p>' }] },
      { id: 't2-step-naturaleza', titulo: 'Ingresos y gastos según su origen', html: r`
        <div class="esquema"><div><b>Explotación</b><strong>BAII / EBIT</strong><p>Actividad operativa y partidas que la norma agrupa en ella.</p></div><div><b>Financiero</b><strong>Resultado financiero</strong><p>Ingresos y gastos financieros.</p></div><div><b>Impuesto</b><strong>Resultado neto</strong><p>Gasto contable por impuesto sobre beneficios.</p></div></div>
        <p>El resultado de explotación reúne partidas vinculadas a la actividad: ventas, servicios, aprovisionamientos, personal, servicios exteriores, amortización y otras correcciones operativas. También puede incluir ingresos accesorios, imputación de subvenciones, excesos de provisiones y resultados de vender inmovilizado, según corresponda. No todo ingreso de explotación es una venta a clientes ni todos sus componentes tienen la misma recurrencia.</p>
        <p>El resultado financiero recoge rendimientos y costes de financiación o inversión financiera, además de otras partidas financieras que procedan. La clasificación depende de la naturaleza económica de la partida. Un dividendo recibido de una inversión es ingreso financiero; el dividendo que la empresa reparte a sus propios socios es distribución de patrimonio, no gasto. Clasificar bien evita atribuir a la actividad comercial una mejora que procede de la financiación o de una operación puntual.</p>
        <table><thead><tr><th>Bloque</th><th>Ejemplos</th></tr></thead><tbody><tr><td>Explotación</td><td>Ventas, consumo, personal, alquileres, amortización</td></tr><tr><td>Financiero</td><td>Intereses, dividendos recibidos y otros resultados financieros</td></tr><tr><td>Distribución a socios</td><td>Dividendos pagados: fuera de la PyG</td></tr></tbody></table>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Una papelería obtiene 86.000 € de ventas, 2.600 € de comisiones accesorias y 900 € de dividendos de sus inversiones. Las dos primeras partidas son de explotación; los dividendos recibidos son financieros. La cifra de negocios no se obtiene sumando automáticamente cualquier ingreso.</p>`,
        confusion: 'Los dividendos recibidos y los dividendos pagados no tienen el mismo tratamiento.',
        comprueba: [
          { id: 'df-t2-check-mapa-3', tipo: 'una', correcta: 1,
            texto: 'Una empresa comercial cobra intereses de un depósito bancario. ¿Dónde se sitúan en el esquema del tema?',
            opciones: ['Como reducción directa del coste de ventas.', 'En ingresos financieros.', 'En ventas de mercaderías.', 'Como aportación de socios.'],
            explica: '<p>El rendimiento de un depósito tiene naturaleza financiera, aunque el cobro llegue a la misma cuenta bancaria que las ventas.</p>' },
          { id: 'df-t2-check-mapa-4', tipo: 'una', correcta: 0,
            texto: 'La empresa paga dividendos a sus accionistas. ¿Qué ocurre con el beneficio del ejercicio por ese reparto?',
            opciones: ['El reparto no es un gasto de la PyG.', 'Se reduce por un gasto financiero.', 'Se reduce por un gasto de personal.', 'Se aumenta por una subvención.'],
            explica: '<p>Repartir dividendos distribuye beneficios o reservas. No genera un nuevo gasto del resultado.</p>' }] },
      { id: 't2-step-escalera', titulo: 'La escalera desde las ventas al beneficio neto', montar: DF.resultados, html: r`
        <p>EBITDA son las siglas inglesas de Earnings Before Interest, Taxes, Depreciation and Amortization: resultado antes de intereses, impuestos, depreciación y amortización. BAII significa Beneficio Antes de Intereses e Impuestos; su equivalente inglés es EBIT (Earnings Before Interest and Taxes). BAI es Beneficio Antes de Impuestos, también llamado EBT en inglés. BN es Beneficio Neto y BDI, Beneficio Después de Impuestos. Cada nombre indica qué gastos o bloques se han tenido en cuenta; no identifica un cobro ni el dinero disponible.</p>
        <p>Una presentación de análisis empieza por las ventas y descuenta el coste de lo vendido para obtener el margen bruto. Después incorpora los demás costes operativos. El EBITDA se sitúa antes de intereses, impuestos y amortizaciones, con los ajustes definidos por la fuente. Tras la amortización y los ajustes excluidos se llega al BAII o EBIT, que en el esquema del tema equivale al resultado de explotación.</p>
        <p>Al sumar el resultado financiero al BAII se obtiene el BAI: beneficio antes de impuestos. Descontando el impuesto contable se llega al resultado neto de operaciones continuadas. Cuando procede, las operaciones interrumpidas se presentan separadamente, netas de impuestos. Esta secuencia permite localizar por qué cambia el beneficio: ventas y margen, estructura operativa, consumo de activos, financiación o fiscalidad. No interpretes todos los escalones como si fueran la misma cifra ni presupongas que un resultado positivo se ha cobrado.</p>
        <p class="formula"><span>BAII + resultado financiero = BAI</span><span>BAI − impuesto = beneficio neto</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>BAII de 30.000 €, ingresos financieros de 1.000 € y gastos financieros de 6.000 €: BAI = 25.000 €. Con un impuesto del ejercicio de 5.000 €, el beneficio neto es 20.000 €.</p>
        ${DF.siglas}`,
        confusion: 'EBITDA, BAII, BAI y beneficio neto no son sinónimos.',
        comprueba: [
          { id: 'df-t2-check-mapa-5', tipo: 'una', correcta: 3,
            texto: 'El BAII es 40.000 €, los ingresos financieros 2.000 € y los gastos financieros 7.000 €. ¿Cuál es el BAI?',
            opciones: ['40.000 €.', '45.000 €.', '49.000 €.', '35.000 €.'],
            explica: '<p>El resultado financiero es 2.000 − 7.000 = −5.000. BAI = 40.000 − 5.000 = 35.000.</p>' },
          { id: 'df-t2-check-mapa-6', tipo: 'una', correcta: 2,
            texto: 'Si solo aumenta el gasto por intereses y todo lo demás permanece igual, ¿qué escalón se afecta directamente?',
            opciones: ['El coste de ventas.', 'El EBITDA de explotación.', 'El BAI, a través del resultado financiero.', 'Las ventas de mercaderías.'],
            explica: '<p>Los intereses se incorporan después del resultado de explotación, dentro del resultado financiero.</p>' }] }
      ] },

    { id: 't2-ingresos', titulo: 'Ingresos: prestar, facturar y cobrar', minutos: 11, bloque: 'Devengo y periodificación', fuente: 'Apuntes T2, pp. 3–4, 15–16',
      objetivo: 'Reconocer cada ingreso cuando se gana y localizar los anticipos y derechos pendientes.',
      cierre: [
        'El ingreso sigue la prestación o entrega que permite reconocerlo.',
        'Cobrar una venta antigua no repite el ingreso.',
        'Un cobro previo genera obligación hasta prestar el servicio.',
        'Capital y préstamos recibidos son financiación, no ingresos.',
        'En la venta de inmovilizado, ganancia es precio neto menos valor contable.'],
      pasos: [
      { id: 't2-step-credito', titulo: 'El ingreso puede aparecer antes que el cobro', montar: DF.relojes(0), html: r`
        <p>El ingreso se reconoce cuando se entrega el bien o se presta el servicio y se cumplen las condiciones correspondientes. Facturar, cobrar y realizar la actividad pueden ocurrir en fechas diferentes. Cuando el servicio ya se ha prestado y el cliente pagará después, nace un derecho de cobro en el activo y se reconoce el ingreso del periodo. No hace falta esperar al movimiento bancario para registrar la actividad realizada.</p>
        <p>Cuando finalmente se cobra, se sustituye un activo por otro: aumenta bancos y disminuye clientes o deudores. La segunda operación no vuelve a generar ingreso. Para comprobarlo, sigue la historia de una misma venta desde su prestación hasta el cobro, evitando contarla dos veces. En el análisis de una empresa inmobiliaria, una preventa, la entrega reconocida como ingreso y el calendario de cobros tampoco son hechos equivalentes: cada línea de negocio debe leerse según cuándo cumple su actividad.</p>
        <p class="formula"><span>Servicio prestado a crédito → ingreso + derecho de cobro</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>En mayo se termina la web de un cliente por 3.850 €, que se cobrará en junio. Mayo registra ingreso y cliente por 3.850 €. En junio, al cobrar, aumenta bancos y disminuye el cliente; ese cobro no es ingreso nuevo de junio.</p>`,
        confusion: 'La fecha del extracto bancario no decide por sí sola el ejercicio del ingreso.',
        comprueba: [
          { id: 'df-t2-check-ing-1', tipo: 'una', correcta: 0,
            texto: 'Un servicio se realiza en diciembre por 4.000 € y se cobra en enero. ¿Qué ingreso corresponde a diciembre?',
            opciones: ['4.000 €.', '0 €.', '2.000 €.', 'Depende solo del saldo de bancos.'],
            explica: '<p>El servicio se ha prestado en diciembre. Nace un derecho de cobro de 4.000 € y un ingreso por ese importe.</p>' },
          { id: 'df-t2-check-ing-2', tipo: 'una', correcta: 3,
            texto: 'En enero se cobra el servicio de diciembre que ya estaba correctamente contabilizado. ¿Qué asiento conceptual describe el cobro?',
            opciones: ['Aumenta bancos y vuelve a aumentar el ingreso.', 'Disminuye bancos y aumenta el ingreso.', 'Aumenta el pasivo por el importe cobrado.', 'Aumenta bancos y disminuye clientes.'],
            explica: '<p>Se transforma el derecho de cobro en efectivo. El ingreso ya se registró al prestar el servicio.</p>' }] },
      { id: 't2-step-anticipado', titulo: 'Cobrar por un servicio que todavía debes prestar', montar: DF.relojes(1), html: r`
        <p>Un cobro anterior a la prestación no significa que el ingreso ya se haya ganado. La empresa ha recibido dinero y mantiene una obligación: prestar el servicio pendiente o cumplir las condiciones del contrato. En la periodificación didáctica del tema esa obligación se representa mediante la cuenta 485, Ingresos anticipados. Conforme se presta el servicio, se reduce el pasivo y se reconoce el ingreso que corresponde.</p>
        <p>Si el servicio cubre varios meses de igual valor, divide el importe total entre los meses del contrato y cuenta los que pertenecen a cada ejercicio. El saldo final de ingresos anticipados representa la parte que queda por prestar, no una reserva ni un gasto. Puede registrarse primero todo como anticipo o ajustar un ingreso inicialmente reconocido: lo importante es que el cierre deje el ingreso devengado y el pasivo pendiente correctos.</p>
        <p class="formula"><span>Ingreso del periodo = cobro anticipado × parte del servicio ya prestada</span></p>
        <table><thead><tr><th>Magnitud del alquiler de 6.000 €</th><th>Año 1</th><th>Año 2</th></tr></thead><tbody><tr><td>Cobro</td><td>6.000 €</td><td>0 €</td></tr><tr><td>Ingreso</td><td>2.400 €</td><td>3.600 €</td></tr><tr><td>Anticipo pendiente al cierre</td><td>3.600 €</td><td>0 €</td></tr></tbody></table>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>El 1 de noviembre se cobran 6.000 € por cinco meses, de noviembre a marzo, a 1.200 €/mes. En el año 1 hay cobro de 6.000 €, ingreso de 2.400 € y pasivo final de 3.600 €. En el año 2 se reconocerán los 3.600 € restantes, sin nuevo cobro por ese contrato.</p>`,
        confusion: 'La cuenta 485 es pasivo: representa prestación pendiente, no patrimonio neto.',
        comprueba: [
          { id: 'df-t2-check-ing-3', tipo: 'una', correcta: 2,
            texto: 'Se cobran 12.000 € el 1 de noviembre por cuatro meses iguales de alquiler. ¿Qué ingreso corresponde al cierre de diciembre?',
            opciones: ['3.000 €.', '0 €.', '6.000 €.', '12.000 €.'],
            explica: '<p>Se han prestado dos de los cuatro meses: 12.000 × 2/4 = 6.000 €. Los otros 6.000 son ingreso anticipado.</p>' },
          { id: 'df-t2-check-ing-4', tipo: 'una', correcta: 1,
            texto: 'Al prestar en enero el servicio que se había cobrado por adelantado, ¿qué ocurre?',
            opciones: ['Disminuye patrimonio neto por un gasto.', 'Disminuye el pasivo anticipado y aumenta el ingreso.', 'Vuelve a cobrarse el mismo contrato necesariamente.', 'Aumenta el pasivo anticipado sin reconocer ingreso.'],
            explica: '<p>El cumplimiento consume la obligación previamente registrada y permite reconocer el ingreso de enero.</p>' }] },
      { id: 't2-step-otros-ingresos', titulo: 'Entradas de dinero y ganancias que no son ventas', montar: DF.ventaActivo, html: r`
        <div class="esquema"><div class="tono-n"><b>Venta o servicio</b><strong>Devengo</strong><p>Ingreso por la actividad cuando se cumple su reconocimiento.</p></div><div class="tono-p"><b>Préstamo recibido</b><strong>No es ingreso</strong><p>Entrada de caja con obligación de devolución.</p></div><div class="tono-a"><b>Venta de activo</b><strong>Solo la diferencia</strong><p>Resultado = precio neto obtenido − valor contable.</p></div></div>
        <p>Una aportación de capital aumenta el patrimonio neto, pero procede de los propietarios y no es ingreso de la actividad. Recibir un préstamo genera una deuda, tampoco ingreso. Cobrar un cliente de un periodo anterior solo cancela su derecho pendiente. Estas entradas pueden mejorar mucho la tesorería sin mejorar el resultado del mes, por lo que conviene clasificarlas antes de sumar los ingresos.</p>
        <p>En la venta de un inmovilizado, el resultado no coincide con todo el precio de venta: se compara el importe neto obtenido con el valor contable dado de baja. Si la venta queda a crédito, el derecho de cobro representa el precio completo, mientras la ganancia solo recoge la diferencia respecto al valor contable. Otros ingresos operativos, como trabajos para el propio activo o imputación de subvenciones, tampoco equivalen a ventas externas cobradas: hay que interpretar su naturaleza y el criterio que permite llevarlos a resultados.</p>
        <p class="formula"><span>Resultado por venta de inmovilizado = importe neto obtenido − valor contable</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Una máquina con valor contable de 8.000 € se vende a crédito por 10.000 €. El crédito es 10.000 €, la baja del activo es 8.000 € y la ganancia es 2.000 €. Si se vendiera por 7.000 €, habría pérdida de 1.000 €.</p>`,
        confusion: 'No sumes el precio íntegro de venta de una máquina como si todo fuera ganancia.',
        comprueba: [
          { id: 'df-t2-check-ing-5', tipo: 'una', correcta: 0,
            texto: 'Se vende por 15.000 € un equipo cuyo valor contable es 11.000 €. Sin costes de venta, ¿qué resultado genera?',
            opciones: ['Ganancia de 4.000 €.', 'Ingreso neto de 15.000 €.', 'Pérdida de 4.000 €.', 'Ganancia de 11.000 €.'],
            explica: '<p>Se da de baja un activo de 11.000 y se recibe o se obtiene derecho a 15.000. La diferencia es la ganancia.</p>' },
          { id: 'df-t2-check-ing-6', tipo: 'una', correcta: 3,
            texto: 'Una firma recibe 20.000 € de socios, 5.000 € por un préstamo y 3.000 € por un servicio prestado este mes. ¿Qué ingreso del mes identificas?',
            opciones: ['28.000 €.', '23.000 €.', '8.000 €.', '3.000 €.'],
            explica: '<p>Capital y principal de préstamo son financiación. Solo los 3.000 del servicio prestado son ingreso del mes.</p>' }] }
      ] },

    { id: 't2-gastos', titulo: 'Gastos: consumir, deber y pagar', minutos: 11, bloque: 'Devengo y periodificación', fuente: 'Apuntes T2, pp. 5, 14–16, 21–22, 37',
      objetivo: 'Calcular gastos del periodo sin confundirlos con compras, pagos o devolución de deuda.',
      cierre: [
        'Gasto y pago se asignan a fechas distintas cuando la operación lo exige.',
        'La deuda salarial aumenta al devengarse y disminuye al pagarse.',
        'La devolución del principal no es gasto; los intereses sí se devengan.',
        'El anticipo final representa servicio futuro, no consumo ya realizado.',
        '480 es gasto anticipado; 527 es interés bancario pendiente; 547 es interés a cobrar.'],
      pasos: [
      { id: 't2-step-gasto-pago', titulo: 'El gasto sigue al consumo y al servicio recibido', montar: DF.relojes(3), html: r`
        <p>Un gasto reduce el patrimonio neto por consumo de activos, servicios recibidos o pérdidas del periodo, sin ser una distribución a propietarios. Puede reconocerse aunque todavía no se haya pagado: junto al gasto aparece una obligación. También puedes pagar ahora una deuda por un gasto ya registrado en otro mes; ese pago cancela el pasivo, pero no genera un segundo gasto en el periodo actual.</p>
        <p>No toda compra es un gasto inmediato. Un equipo duradero se reconoce como inmovilizado y se irá consumiendo mediante amortización. Las mercaderías que siguen en almacén permanecen en el activo hasta su venta o consumo. Para distinguir las magnitudes, escribe cuatro columnas —gasto, pago, ingreso y cobro— y añade qué saldo queda en el balance. El propósito no es memorizar si una operación lleva dinero, sino identificar qué recurso se ha consumido y a qué periodo pertenece.</p>
        <p>El salario neto es el bruto menos la cuota del trabajador a la Seguridad Social y las retenciones de IRPF, si no hay otras deducciones. La cuota empresarial de Seguridad Social es un gasto adicional de la empresa, no una deducción del salario bruto del trabajador.</p>
        <p class="formula"><span>Deuda final = deuda inicial + gasto devengado − pagos</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>En abril se pagan 5.200 € por trabajo de marzo y 11.400 € por trabajo de abril; en mayo se pagan otros 6.300 € del trabajo de abril. Gasto salarial de abril: 17.700 €. Pagos de abril: 16.600 €. Deuda por abril al cierre del mes: 6.300 €.</p>`,
        confusion: 'Pagar una factura antigua no hace que el gasto pertenezca al mes del pago.',
        comprueba: [
          { id: 'df-t2-check-gas-1', tipo: 'una', correcta: 3,
            texto: 'Se devengan salarios de diciembre por 6.000 € que se pagarán en enero. ¿Qué cambia en diciembre?',
            opciones: ['Disminuye bancos inmediatamente en 6.000 €.', 'No se registra nada hasta enero.', 'Aumenta un ingreso de 6.000 €.', 'Aumenta el gasto y aumenta el pasivo en 6.000 €.'],
            explica: '<p>El trabajo ya se recibió. Se reconoce el gasto y la remuneración pendiente, sin movimiento de tesorería.</p>' },
          { id: 'df-t2-check-gas-2', tipo: 'una', correcta: 2,
            texto: 'Una empresa compra al contado un ordenador que utilizará varios años. ¿Qué afirmación es correcta?',
            opciones: ['La compra genera un ingreso financiero.', 'No cambia el activo porque se paga al contado.', 'La compra genera un activo; su consumo se reconoce mediante amortización.', 'El pago completo es siempre gasto del mes.'],
            explica: '<p>Se intercambia caja por un equipo. El gasto por su uso se distribuye a través de la amortización que corresponda.</p>' }] },
      { id: 't2-step-intereses', titulo: 'Principal e intereses: dos componentes distintos', montar: DF.intereses, html: r`
        <div class="esquema"><div class="tono-c"><b>Cuota pagada</b><strong>Separar</strong><p>Puede contener devolución de capital e intereses.</p></div><div class="tono-p"><b>Principal</b><strong>Balance</strong><p>Reduce la deuda: no es gasto financiero.</p></div><div class="tono-g"><b>Intereses</b><strong>PyG</strong><p>Gasto por financiación y tiempo, según devengo.</p></div></div>
        <p>El principal de un préstamo es el importe de financiación pendiente de devolver. Recibirlo o devolverlo modifica la deuda y la tesorería, pero no constituye ingreso ni gasto. Los intereses son el coste de utilizar esa financiación y sí se reconocen como gasto financiero conforme transcurre el tiempo, aunque el banco los cobre en una fecha posterior.</p>
        <p>En los ejercicios con interés simple y reparto mensual, utiliza el principal, el tipo anual y la fracción de año devengada. Antes de aplicar una cifra mensual, comprueba si el enunciado dice interés anual, trimestral o total del contrato. El saldo de intereses devengados pendientes es pasivo, separado del principal. Si se trata de una deuda bancaria, la referencia didáctica es 527; 547 se refiere a intereses a cobrar de créditos y no sirve para una deuda de intereses. Si el enunciado da el interés por trimestre, divídelo entre tres para tener el de un mes.</p>
        <p>Si la empresa es quien concede el préstamo, los intereses devengados son un ingreso financiero. Mientras estén pendientes de cobro generan un derecho en el activo, sin aumentar todavía el efectivo.</p>
        <p class="formula"><span>Interés simple del periodo = principal × tipo anual × meses / 12</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Préstamo de 6.000 € desde el 31 de octubre, a seis meses y al 8 % anual: cada mes devenga 40 €. Noviembre y diciembre suman 80 €; de enero a abril, otros 160 €. Al vencimiento se pagan 240 € de intereses y 6.000 € de principal; solo los 240 son gasto financiero del contrato.</p>`,
        confusion: 'No conviertas el pago del principal en un gasto financiero.',
        comprueba: [
          { id: 'df-t2-check-gas-3', tipo: 'una', correcta: 1,
            texto: 'Un préstamo de 12.000 € al 6 % anual devenga un mes completo. ¿Qué gasto por intereses corresponde, con el cálculo mensual simple?',
            opciones: ['12.060 €.', '60 €.', '720 €.', '120 €.'],
            explica: '<p>12.000 × 0,06 / 12 = 60 €. Los 720 serían los intereses de un año completo.</p>' },
          { id: 'df-t2-check-gas-4', tipo: 'una', correcta: 0,
            texto: 'Se pagan al vencimiento 5.000 € de principal y 200 € de intereses ya devengados. ¿Cuál es el gasto por intereses del contrato?',
            opciones: ['200 €.', '5.200 €.', '5.000 €.', '0 €, porque se pagan al contado.'],
            explica: '<p>El principal cancela financiación; el coste financiero son los 200 de intereses. El periodo del gasto se determina por el devengo.</p>' }] },
      { id: 't2-step-seguro', titulo: 'Pagos anticipados y reparto entre ejercicios', montar: DF.relojes(2), html: r`
        <p>Cuando pagas por un servicio que se consumirá en meses futuros, la parte pendiente es un activo: conservas el derecho a recibir ese servicio. La cuenta 480 representa gastos anticipados no financieros. Conforme se consume la cobertura, disminuye el activo y aumenta el gasto. Puede registrarse inicialmente el anticipo o llevar todo a gasto y ajustar al cierre; ambos procedimientos deben dejar los mismos saldos finales.</p>
        <p>El cálculo exige una línea temporal. Identifica la fecha inicial, la duración total y los meses que corresponden al ejercicio que se está cerrando. Si el servicio tiene valor uniforme, reparte proporcionalmente; si el enunciado no permite esa hipótesis, explica la información que falta. Al cierre distingue tres cifras: el pago total realizado, el gasto del ejercicio y el anticipo pendiente. Para intereses anticipados existen referencias específicas como 567 y 568; no confundas esas periodificaciones financieras con la cuenta 480 de un seguro.</p>
        <p class="formula"><span>Gasto uniforme = importe total × meses consumidos / meses cubiertos</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Seguro de 4.800 € pagado el 1 de junio por doce meses: coste mensual de 400 €. De junio a diciembre se consumen siete meses, por lo que el gasto es 2.800 € y el anticipo final es 2.000 €. El pago fue 4.800 €.</p>`,
        confusion: 'Contar meses bien importa más que recordar una cuenta: junio a diciembre son siete meses.',
        comprueba: [
          { id: 'df-t2-check-gas-5', tipo: 'una', correcta: 3,
            texto: 'Un seguro anual de 2.400 € empieza el 1 de octubre. ¿Qué gasto y qué anticipo corresponden al cierre de diciembre?',
            opciones: ['Gasto 2.400 €; anticipo 0 €.', 'Gasto 1.800 €; anticipo 600 €.', 'Gasto 0 €; anticipo 2.400 €.', 'Gasto 600 €; anticipo 1.800 €.'],
            explica: '<p>Se consumen tres de doce meses: 2.400 × 3/12 = 600. Los nueve meses futuros suman 1.800.</p>' },
          { id: 'df-t2-check-gas-6', tipo: 'una', correcta: 2,
            texto: 'Si al cierre se reconoce como anticipo la parte futura de un seguro que se había registrado toda como gasto, ¿qué efecto tiene el ajuste?',
            opciones: ['Vuelve a salir dinero del banco.', 'Aumenta el pasivo por el importe del anticipo.', 'Aumenta el activo anticipado y reduce el gasto.', 'Disminuye el activo y aumenta el gasto.'],
            explica: '<p>El ajuste retira del gasto la parte no consumida y la conserva como derecho en el activo. No es un nuevo pago.</p>' }] }
      ] },

    { id: 't2-consumo', titulo: 'Existencias: de la compra al coste de ventas', minutos: 12, bloque: 'Existencias y CMV', fuente: 'Apuntes T2, pp. 6–7, 33–35, 37–38',
      objetivo: 'Relacionar compras, almacén y margen sin errores de signo ni doble contabilización.',
      cierre: [
        'El consumo es EI más compras netas menos EF.',
        'Compras y ventas deben ajustarse por sus devoluciones y descuentos pertinentes.',
        'Perpetuo y periódico cambian el procedimiento, no la sustancia económica.',
        'El aumento del almacén reduce el consumo frente a las compras.',
        'Distingue EI − EF como gasto de EF − EI como ajuste al margen.'],
      pasos: [
      { id: 't2-step-cmv', titulo: 'La parte comprada que realmente se ha vendido o consumido', montar: DF.consumo, html: r`
        <div class="esquema"><div class="tono-a"><b>Lo que había</b><strong>Ei</strong><p>Existencias iniciales.</p></div><div class="tono-x"><b>Lo que entra</b><strong>+ Cn</strong><p>Compras netas del periodo.</p></div><div class="tono-a"><b>Lo que queda</b><strong>− Ef</strong><p>Existencias finales no consumidas.</p></div><div class="tono-g"><b>Lo consumido</b><strong>CMV</strong><p>Ei + Cn − Ef, sin otros ajustes.</p></div></div>
        <p>Las existencias son recursos que todavía pueden generar ingresos futuros. Comprar mercancía no significa haberla consumido toda: una parte puede seguir en el almacén al cierre. El coste de ventas o consumo del periodo se obtiene sumando lo que había al inicio y las compras netas, y restando lo que queda. Todas las cantidades deben estar valoradas con criterios coherentes y expresadas en euros para aplicar la fórmula.</p>
        <p>Las compras netas descuentan devoluciones y descuentos pertinentes e incluyen los costes atribuibles que indique el ejercicio, como el transporte necesario de adquisición. Las ventas netas también descuentan devoluciones o rappels correspondientes. El margen bruto compara ventas netas con el coste de lo vendido: no compara necesariamente cobros de clientes con pagos a proveedores. Antes de calcular, separa unidades físicas, precio de compra y precio de venta; usar el precio de venta para valorar el almacén convertiría una expectativa de beneficio en un activo contabilizado incorrectamente.</p>
        <p>Si el margen bruto se expresa como porcentaje de ventas, CMV = ventas × (1 − margen) y EF = EI + compras netas − CMV. Si un ejercicio pide una estimación por el método minorista, convierte el stock valorado a precio de venta en coste con la proporción coste/venta de la mercancía disponible; es una estimación bajo las hipótesis del enunciado.</p>
        <p>El coste de lo vendido y el margen se calculan así:</p>
        <p class="formula"><span>CMV = Ei + compras netas − Ef</span><span>Margen bruto = ventas netas − CMV</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>EI de 14.000 €, compras de 58.500 €, devoluciones de compras de 1.700 € y rappels de 800 €: compras netas 56.000 €. Con EF de 9.000 €, CMV = 61.000 €. Si las ventas netas son 92.000 €, el margen bruto es 31.000 €.</p>`,
        confusion: 'El precio de venta sirve para los ingresos, no para valorar directamente las existencias al coste.',
        comprueba: [
          { id: 'df-t2-check-stock-1', tipo: 'una', correcta: 2,
            texto: 'Hay EI de 2.000 €, compras netas de 9.000 € y EF de 3.500 €. ¿Cuál es el consumo?',
            opciones: ['10.500 €.', '14.500 €.', '7.500 €.', '9.000 €.'],
            explica: '<p>CMV = 2.000 + 9.000 − 3.500 = 7.500. Parte de lo disponible sigue almacenado.</p>' },
          { id: 'df-t2-check-stock-2', tipo: 'una', correcta: 1,
            texto: 'Las compras brutas son 20.000 €, las devoluciones 1.500 € y los rappels 500 €. Sin otros costes, ¿cuánto son las compras netas?',
            opciones: ['20.000 €.', '18.000 €.', '22.000 €.', '19.000 €.'],
            explica: '<p>Se descuentan ambos conceptos: 20.000 − 1.500 − 500 = 18.000 €.</p>' }] },
      { id: 't2-step-sistemas', titulo: 'Periódico y perpetuo: distinto momento, mismo objetivo', html: r`
        <div class="esquema"><div><b>Periódico</b><strong>Ajuste al cierre</strong><p>Calcula el consumo al cierre con el inventario final.</p></div><div><b>Permanente</b><strong>Seguimiento</strong><p>Actualiza inventario y coste con cada salida.</p></div><div><b>Misma conciliación</b><strong>Comprobar</strong><p>Coste disponible = coste vendido + stock final, salvo ajustes.</p></div></div>
        <p>En el inventario perpetuo se mantiene actualizado el almacén: al comprar aumenta existencias y, al vender, se registra tanto el ingreso a precio de venta como la salida del stock a coste. En el periódico se registran compras y ventas durante el periodo, y el inventario se regulariza al cierre a partir del recuento y valoración final. Son procedimientos de registro distintos que deben producir un consumo y resultado equivalentes si se aplican la misma asignación de costes y los mismos ajustes a los mismos datos. No confundas esta equivalencia de registro con comparar PMP periódico y PMP móvil: pueden asignar costes diferentes cuando hay compras y ventas intercaladas.</p>
        <p>En el procedimiento periódico del PGC se distinguen compras, cuenta 600, y variación de existencias, cuenta 610. Al cerrar se elimina el inventario inicial y se incorpora el final. En el sistema perpetuo el coste se reconoce con cada venta, así que no hace falta esa regularización. Si reconoces el coste en cada venta y después vuelves a reconocerlo íntegro mediante la regularización, duplicarás el gasto. Identifica el sistema antes de formular los asientos y comprueba el inventario final.</p>
        <p class="formula"><span>Mismo objetivo: medir el consumo. Distinto momento de registro</span></p>
        <table><thead><tr><th>Operación</th><th>Perpetuo</th><th>Periódico</th></tr></thead><tbody><tr><td>Compra</td><td>Aumenta existencias</td><td>Se registra en compras</td></tr><tr><td>Venta</td><td>Ingreso y salida a coste</td><td>Ingreso; coste mediante ajuste final</td></tr><tr><td>Almacén</td><td>Actualizado continuamente</td><td>Se regulariza al cierre</td></tr></tbody></table>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Se compran 80 unidades a 25 € y se venden 15 a 42 €. Las ventas son 630 €, el coste vendido es 375 € y quedan 1.625 € de stock. En periódico, si EI = 0, el gasto neto se obtiene con compras 2.000 menos aumento de existencias 1.625.</p>
        ${GRAF.partido('Compras de 2.000 €: en qué acaban', [['Vendido (gasto)', 375, 'g'], ['En el almacén (activo)', 1625, 'a']], { u: '€' })}`,
        confusion: 'No registres dos veces el coste de ventas por combinar perpetuo y periódico.',
        comprueba: [
          { id: 'df-t2-check-stock-3', tipo: 'una', correcta: 0,
            texto: 'Una empresa utiliza inventario perpetuo. Al vender mercaderías, además del ingreso, ¿qué debe reconocer?',
            opciones: ['La salida del almacén por el coste de las unidades vendidas.', 'La entrada de almacén por el precio de venta.', 'Un segundo ingreso por el coste de compra.', 'Solo una obligación con los socios.'],
            explica: '<p>El perpetuo actualiza el almacén con cada salida y reconoce el coste económico de lo vendido.</p>' },
          { id: 'df-t2-check-stock-4', tipo: 'una', correcta: 3,
            texto: 'Con EI cero, compras de 4.600 € y EF de 3.900 €, ¿qué gasto neto deja el sistema periódico?',
            opciones: ['4.600 €.', '3.900 €.', '8.500 €.', '700 €.'],
            explica: '<p>Las compras se ajustan por la mercancía no consumida: 0 + 4.600 − 3.900 = 700 €.</p>' }] },
      { id: 't2-step-variacion', titulo: 'La variación de existencias: nombra siempre el signo', montar: DF.variacion, html: r`
        <div class="esquema"><div class="tono-x"><b>Definición usada</b><strong>El signo importa</strong><p>Variación = Ef − Ei.</p></div><div class="tono-n"><b>Si aumenta stock</b><strong>CMV ↓</strong><p>Con compras iguales, queda más y se consume menos.</p></div><div class="tono-g"><b>Si disminuye stock</b><strong>CMV ↑</strong><p>Con compras iguales, se consume también stock inicial.</p></div></div>
        <p>El signo depende de cómo se haya definido la variación. Si se presenta como gasto, se utiliza EI menos EF y se suma a compras para calcular consumo. Si se presenta como ajuste positivo al margen, se utiliza EF menos EI. Las dos expresiones son equivalentes, pero no puedes cambiar el nombre de una y conservar el signo de la otra. Si el almacén crece 700 €, esos 700 € suman al margen: es EF menos EI.</p>
        <p>Si el almacén aumenta, el consumo es inferior a las compras del periodo porque una parte queda sin vender. Si el almacén disminuye, se consume también stock anterior y el consumo supera las compras. Este razonamiento permite detectar errores antes de hacer asientos. En registro periódico, un inventario final sobrevalorado reduce indebidamente el gasto y aumenta el beneficio. Si el error se arrastra como inventario inicial del año siguiente, sin corrección, produce el efecto contrario sobre ese siguiente resultado; no se trata de una regla para ocultar errores materiales.</p>
        <p class="formula"><span>Consumo = compras + (Ei − Ef)</span><span>Margen = ventas − compras + (Ef − Ei)</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Ventas 14.200 €, compras 8.600 € y aumento de existencias de 700 €: consumo 7.900 € y margen 6.300 €. El +700 que mejora el margen significa EF − EI.</p>`,
        confusion: 'No memorices que «variación positiva siempre aumenta el gasto»: primero mira su definición.',
        comprueba: [
          { id: 'df-t2-check-stock-5', tipo: 'una', correcta: 2,
            texto: 'Las existencias aumentan 800 € y las compras netas son 5.000 €. Sin otras variaciones, ¿cuál es el consumo?',
            opciones: ['5.000 €.', '800 €.', '4.200 €.', '5.800 €.'],
            explica: '<p>El aumento del almacén es parte de las compras no consumida: 5.000 − 800 = 4.200.</p>' },
          { id: 'df-t2-check-stock-6', tipo: 'una', correcta: 1,
            texto: 'Se sobrevalora el inventario final en 1.000 €, manteniendo lo demás constante. ¿Qué ocurre en ese ejercicio?',
            opciones: ['No afecta al resultado.', 'El coste de ventas queda 1.000 € por debajo y el beneficio 1.000 € por encima.', 'El coste y el beneficio suben ambos 1.000 €.', 'El coste sube 1.000 € y el beneficio baja 1.000 €.'],
            explica: '<p>Al restar un inventario final demasiado grande, se reconoce menos consumo y más resultado.</p>' }] }
      ] },

    { id: 't2-valoracion', titulo: 'FIFO, PMP y recuperación del stock', minutos: 9, bloque: 'Valoración de existencias', fuente: 'Apuntes T2, pp. 8, 37–38',
      objetivo: 'Asignar costes a salidas y existencias finales y entender el efecto sobre el resultado.',
      cierre: [
        'FIFO sigue el orden de entrada de los costes.',
        'PMP pondera cada precio por sus unidades.',
        'CMV más EF debe reconciliar con el coste disponible.',
        'Sistema de registro, asignación de costes y deterioro son decisiones distintas.',
        'LIFO se estudia solo para comparar: el PGC no lo admite.'],
      pasos: [
      { id: 't2-step-fifo', titulo: 'FIFO: salen primero los costes más antiguos', montar: DF.existencias(0), html: r`
        <p>Cuando se compran unidades intercambiables a precios distintos, hay que repartir el coste disponible entre lo vendido y lo que queda. FIFO asigna a las primeras salidas los costes de las entradas más antiguas. Las existencias finales conservan, por tanto, los costes de las compras más recientes. Es una asignación contable de costes: no exige demostrar que cada unidad física salió exactamente en ese orden.</p>
        <p>Resuelve por capas. Ordena las entradas por fecha, resta de cada lote las unidades vendidas hasta agotar la salida y valora el remanente al coste de su lote. La comprobación esencial es que coste de ventas más inventario final coincida con el coste total disponible, salvo otras correcciones explicadas. Con precios crecientes, FIFO suele dejar un stock final mayor y un coste vendido menor que una media de costes antiguos y nuevos. Para concluirlo en un caso concreto hay que mirar las entradas y salidas, no solo el nombre del método.</p>
        <p class="formula"><span>Coste disponible = coste de ventas + existencias finales</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Se compran 10 unidades a 10 € y 10 a 14 €, y después se venden 12. FIFO da CMV = 10 × 10 + 2 × 14 = 128 €. Quedan 8 a 14 = 112 €. Se comprueba 128 + 112 = 240 €.</p>`,
        confusion: 'No calcules FIFO ordenando los precios de menor a mayor: se usa el orden temporal de entrada.',
        comprueba: [
          { id: 'df-t2-check-val-1', tipo: 'una', correcta: 3,
            texto: 'Se compran primero 5 unidades a 20 € y después 5 a 30 €. Se venden 6 después de ambas compras. ¿Cuál es el CMV FIFO?',
            opciones: ['150 €.', '170 €.', '120 €.', '130 €.'],
            explica: '<p>Salen 5 del lote antiguo y 1 del nuevo: 5 × 20 + 1 × 30 = 130 €.</p>' },
          { id: 'df-t2-check-val-2', tipo: 'una', correcta: 2,
            texto: 'En ese mismo caso, ¿qué inventario final deja FIFO?',
            opciones: ['6 unidades a 20 €: 120 €.', 'Todo el coste comprado: 250 €.', '4 unidades a 30 €: 120 €.', '4 unidades a 20 €: 80 €.'],
            explica: '<p>Quedan cuatro de las cinco unidades del lote más reciente. CMV 130 + EF 120 = coste disponible 250.</p>' }] },
      { id: 't2-step-pmp', titulo: 'PMP y las tres decisiones de inventario', montar: DF.existencias(1), html: r`
        <p>El precio medio ponderado divide el coste total disponible entre el número de unidades disponibles. Debes ponderar por cantidades: la media simple de dos precios solo coincide si cada uno corresponde al mismo número de unidades. En PMP periódico se calcula la media del periodo; en PMP móvil se actualiza al incorporar nuevas entradas. Usa el procedimiento que establezca el ejercicio y evita redondear prematuramente el coste unitario.</p>
        <p>No mezcles tres decisiones: el sistema periódico o perpetuo determina cuándo se registra el consumo; FIFO o PMP decide qué coste se asigna a la salida; la prueba de deterioro revisa si el stock final puede recuperarse por el importe contabilizado. LIFO se ve solo para comparar, porque el PGC no lo permite. Una media o FIFO correctamente aplicados pueden dar resultados distintos sin que ninguno sea un error: cambia la distribución del coste entre el gasto del periodo y el activo final.</p>
        <p>La identificación específica conserva el coste individual de cada unidad identificable: se valora lo que queda y CMV = coste disponible − existencias finales. Como comparación teórica, LIFO asigna primero a las salidas los costes de las últimas entradas y deja los más antiguos en el almacén; no se admite en el PGC.</p>
        \[ PMP = \frac{\text{coste total disponible}}{\text{unidades disponibles}} \]
        <table><thead><tr><th>Decisión</th><th>Pregunta</th></tr></thead><tbody><tr><td>Sistema periódico/perpetuo</td><td>¿Cuándo registro el coste vendido?</td></tr><tr><td>FIFO/PMP</td><td>¿Qué coste asigno a las salidas?</td></tr><tr><td>Deterioro</td><td>¿Es recuperable el valor final?</td></tr></tbody></table>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>10 unidades a 10 € y 10 a 14 €: media 12 €/unidad. Si se venden 12, CMV = 144 € y EF = 96 €. Frente al FIFO anterior, el CMV sube 16 € y el resultado baja 16 €, si lo demás no cambia.</p>`,
        confusion: 'Pondera por cantidades y redondea al final. Un método permitido no es una revalorización libre.',
        comprueba: [
          { id: 'df-t2-check-val-3', tipo: 'una', correcta: 1,
            texto: 'Se compran 10 unidades a 10 € y 30 a 14 €. ¿Cuál es el PMP periódico?',
            opciones: ['11 €/unidad.', '13 €/unidad.', '12 €/unidad.', '14 €/unidad.'],
            explica: '<p>Coste total 100 + 420 = 520; unidades 40. PMP = 520/40 = 13. No se hace (10 + 14)/2.</p>' },
          { id: 'df-t2-check-val-4', tipo: 'una', correcta: 0,
            texto: '¿Qué pregunta responde la revisión de deterioro de existencias?',
            opciones: ['Si el valor contabilizado supera su valor neto realizable.', 'En qué fecha se registra cada compra.', 'Qué unidad física se vendió primero.', 'Qué importe se cobró a los clientes.'],
            explica: '<p>El deterioro es una decisión de recuperación del valor, distinta del sistema de registro y de la asignación FIFO/PMP.</p>' }] }
      ] },

    { id: 't2-amortizacion', titulo: 'Amortización: base, método y valor contable', minutos: 13, bloque: 'Amortización', fuente: 'Apuntes T2, pp. 9, 21–22, 33–38',
      objetivo: 'Distribuir el consumo del inmovilizado y distinguir cuota, acumulada y caja.',
      cierre: [
        'Base amortizable es coste menos residual.',
        'La cuota depende del método y del tiempo o uso del periodo.',
        'Los métodos distribuyen una misma base de forma temporal diferente.',
        'Cuota del año y acumulada no se vuelven a sumar como gasto.',
        'Amortizar no crea caja ni constituye una reserva de patrimonio neto.'],
      pasos: [
      { id: 't2-step-base-amort', titulo: 'Qué se reparte y desde cuándo', montar: DF.amortizacion, html: r`
        <p>La amortización distribuye de forma sistemática el importe amortizable de un activo a lo largo de su vida útil. La base es el coste menos el valor residual estimado. La vida útil responde al uso que se espera obtener y a factores físicos y técnicos, incluida la obsolescencia. El residual no es siempre cero: se utiliza el dato del ejercicio o una estimación justificada. La compra del inmovilizado y el gasto por su consumo son operaciones diferentes.</p>
        <p>Antes de calcular una cuota, identifica coste, residual, vida útil, método y periodo de utilización. Si el activo ha estado disponible para uso solo parte del año, el gasto temporal debe ajustarse según el criterio del problema. Distingue también la construcción del terreno que pueda acompañarla: no se aplica una amortización única a componentes de naturaleza distinta. Cuando cambian estimaciones de vida útil o residual, el cálculo futuro se apoya en el valor pendiente y el uso restante; no se registra otra vez toda la compra como gasto.</p>
        <p>Los terrenos con vida útil indefinida no se amortizan. Su valor se separa del de la construcción, que sí se amortiza según su vida útil.</p>
        <p class="formula"><span>Base amortizable = coste − residual</span></p>\[ \text{Cuota lineal anual} = \frac{\text{base}}{\text{vida útil}} \]
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Una máquina cuesta 12.000 €, tiene residual de 2.000 € y vida útil de cinco años. La base es 10.000 € y la cuota anual lineal 2.000 €. Si el enunciado indica uso durante seis meses, la cuota de ese periodo es 1.000 €.</p>`,
        confusion: 'No restes el residual dos veces: primero determina la base y después aplica tiempo y método.',
        comprueba: [
          { id: 'df-t2-check-am-1', tipo: 'una', correcta: 0,
            texto: 'Un equipo cuesta 25.000 €, tiene residual de 5.000 € y vida útil de cuatro años. ¿Cuál es la cuota lineal anual?',
            opciones: ['5.000 €.', '6.250 €.', '7.500 €.', '20.000 €.'],
            explica: '<p>Base = 25.000 − 5.000 = 20.000. Cuota = 20.000 / 4 = 5.000 €.</p>' },
          { id: 'df-t2-check-am-2', tipo: 'una', correcta: 3,
            texto: 'La cuota anual completa es 3.600 € y el ejercicio exige amortizar tres meses de uso uniforme. ¿Qué gasto corresponde?',
            opciones: ['3.600 €.', '1.200 €.', '300 €.', '900 €.'],
            explica: '<p>Cuota del periodo = 3.600 × 3/12 = 900 €.</p>' }] },
      { id: 't2-step-metodos-amort', titulo: 'Tres formas de distribuir la misma base', montar: DF.amortizacion, html: r`
        <p>El método lineal reparte la base de manera uniforme por años. La suma de dígitos decrecientes reconoce cuotas mayores al inicio: para n años, la suma de dígitos es n(n + 1)/2 y los coeficientes bajan de n hasta 1. El método por unidades producidas u horas distribuye la base según el uso del periodo respecto al uso total previsto. Cada método debe representar el patrón de consumo que se está modelizando.</p>
        <p>Son alternativas para un mismo activo, no gastos que se sumen. Con la misma base y sin cambios posteriores, todos terminan amortizando el mismo total; lo que cambia es cuándo se lleva a resultados. Un método acelerado reduce más el beneficio inicial, pero deja menos gasto para ejercicios posteriores. Al comprobar una tabla, suma las cuotas y verifica el valor contable de cada cierre. En producción, revisa que las unidades de cada año y las totales previstas sean coherentes; una cifra de ventas no sustituye automáticamente las unidades de uso.</p>
        \[ \text{Cuota por uso} = (\text{coste} - \text{residual})\,\frac{\text{uso del periodo}}{\text{uso total}} \]<p>El uso total es el esperado en toda la vida del activo.</p>
        <table><thead><tr><th>Año</th><th>Cuota lineal de base 1.500</th><th>Cuota por dígitos decrecientes</th></tr></thead><tbody><tr><td>1</td><td>300 €</td><td>500 €</td></tr><tr><td>2</td><td>300 €</td><td>400 €</td></tr><tr><td>3</td><td>300 €</td><td>300 €</td></tr><tr><td>4</td><td>300 €</td><td>200 €</td></tr><tr><td>5</td><td>300 €</td><td>100 €</td></tr></tbody></table>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Activo de 1.500 €, residual cero y cinco años: lineal 300 cada año; dígitos decrecientes 500, 400, 300, 200 y 100. Si se prevén 3.000 horas de uso y el primer año se usa 750, el gasto por uso es 1.500 × 750 / 3.000 = 375 €.</p>`,
        confusion: 'No sumes cuota lineal, acelerada y por uso: resuelven escenarios alternativos.',
        comprueba: [
          { id: 'df-t2-check-am-3', tipo: 'una', correcta: 2,
            texto: 'Una base de 10.000 € se amortiza por dígitos decrecientes en cuatro años. ¿Cuál es la primera cuota?',
            opciones: ['1.000 €.', '10.000 €.', '4.000 €.', '2.500 €.'],
            explica: '<p>Suma de dígitos 4 + 3 + 2 + 1 = 10. Primera cuota = 10.000 × 4/10 = 4.000 €.</p>' },
          { id: 'df-t2-check-am-4', tipo: 'una', correcta: 1,
            texto: 'Base amortizable de 24.000 €, producción total prevista de 12.000 unidades y producción del año de 3.000. ¿Qué cuota resulta por producción?',
            opciones: ['24.000 €.', '6.000 €.', '2.000 €.', '8.000 €.'],
            explica: '<p>Se consume una cuarta parte del uso esperado: 24.000 × 3.000/12.000 = 6.000 €.</p>' }] },
      { id: 't2-step-acumulada', titulo: 'Cuota del año, acumulada y dinero retenido', montar: DF.amortizacion, html: r`
        <p>La cuota del ejercicio es el gasto de ese periodo. La amortización acumulada suma las cuotas registradas hasta una fecha y se presenta restando del activo bruto. No es pasivo ni reserva de patrimonio neto. Para obtener el valor contable se descuentan del coste tanto la amortización como el deterioro acumulados que correspondan. Al vender el activo, esa cifra neta es la referencia para calcular la ganancia o pérdida.</p>
        <p>El tema explica tres funciones de la amortización: contable, reflejar consumo; económica, incorporarlo a los costes; y financiera, favorecer retención de recursos si la actividad los genera y cobra. Esa última función no significa que contabilizar una cuota fabrique efectivo o separe dinero en una cuenta bancaria. El pago de la inversión pudo ocurrir antes, a plazos o mediante financiación. Si ves beneficio distinto del movimiento de caja, la amortización puede explicar parte de la diferencia, pero también hay clientes, proveedores, anticipos, inversiones y deuda.</p>
        <p class="formula"><span>Valor contable = coste − amortización acumulada − deterioro acumulado</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Un barco turístico cuesta 320.000 € y acumula 64.000 € de amortización, sin deterioro. Su valor contable es 256.000 €. Si la cuota lineal ha sido siempre de 16.000 € al año, esa acumulada equivale a cuatro años de uso.</p>`,
        confusion: 'Llevar de nuevo toda la acumulada al gasto del año duplicaría cuotas de ejercicios anteriores.',
        comprueba: [
          { id: 'df-t2-check-am-5', tipo: 'una', correcta: 0,
            texto: 'Coste de 50.000 €, amortización acumulada de 18.000 € y deterioro acumulado de 2.000 €. ¿Cuál es el valor contable?',
            opciones: ['30.000 €.', '32.000 €.', '50.000 €.', '20.000 €.'],
            explica: '<p>Valor neto = 50.000 − 18.000 − 2.000 = 30.000 €.</p>' },
          { id: 'df-t2-check-am-6', tipo: 'una', correcta: 3,
            texto: 'Al registrar una amortización del año por 2.000 €, ¿qué afirmación es correcta?',
            opciones: ['Se ingresan automáticamente 2.000 € en bancos.', 'Se crea una reserva de patrimonio neto de 2.000 €.', 'Se devuelve una deuda bancaria de 2.000 €.', 'Se reconoce gasto y corrección del activo, sin pago simultáneo por ese registro.'],
            explica: '<p>El asiento de amortización no mueve caja. El consumo se reconoce como gasto y aumenta la amortización acumulada.</p>' }] }
      ] },

    { id: 't2-perdidas', titulo: 'Deterioro, insolvencia y provisiones', minutos: 11, bloque: 'Deterioro', fuente: 'Apuntes T2, pp. 8, 10, 33–37',
      objetivo: 'Identificar qué pérdida se reconoce y dónde queda su contrapartida.',
      cierre: [
        'Deterioro de stock: compara coste con VNR.',
        'Deterioro y amortización son gastos sin pago simultáneo por su registro.',
        'Cobro dudoso conserva el crédito identificado y su corrección; pérdida definitiva puede eliminarlo.',
        'Una provisión es pasivo; el deterioro corrige activo.',
        'Retener beneficio o registrar un gasto sin pago no prueba que haya caja.'],
      pasos: [
      { id: 't2-step-deterioro-stock', titulo: 'Cuando el stock no recupera su coste', montar: DF.vnr(7400, 7000, 400, 8000), html: r`
        <div class="esquema"><div class="tono-a"><b>Coste de stock</b><strong>900 €</strong><p>Importe previo al deterioro del ejemplo.</p></div><div class="tono-n"><b>VNR</b><strong>750 €</strong><p>Venta estimada menos costes pendientes de terminar y vender.</p></div><div class="tono-g"><b>Deterioro</b><strong>150 €</strong><p>Pérdida de 150 en PyG y reducción del activo neto.</p></div></div>
        <p>Además de repartir costes entre ventas y almacén, al cierre hay que revisar el valor recuperable de las existencias. La referencia general del tema es el valor neto realizable: importe estimado que puede obtenerse por la venta, descontando los costes necesarios para terminar y vender cuando correspondan. Si ese importe queda por debajo del coste contabilizado, la diferencia exige una corrección por deterioro.</p>
        <p>La pérdida reduce el resultado y el valor neto del activo, sin producir por su registro un pago de tesorería. No cambia la fórmula histórica de asignación FIFO o PMP: es una revisión adicional del valor final. Si desaparecen las causas, una reversión puede aumentar el resultado dentro de los límites aplicables; no es una autorización para revalorizar el stock libremente. Si el valor recuperable es mayor que el coste, no hay pérdida que reconocer.</p>
        <p>La pérdida es lo que falta para recuperar el coste:</p>
        <p class="formula"><span>Deterioro de existencias = máximo entre 0 y (coste − valor neto realizable)</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Existencias con coste de 7.400 € y VNR de 6.600 €: deterioro de 800 €. El balance muestra valor neto de 6.600 € y la PyG reconoce gasto de 800 €, aunque no se venda ni se pague nada en ese momento.</p>`,
        confusion: 'Para reconocer deterioro, el valor neto realizable es inferior al coste, no superior.',
        comprueba: [
          { id: 'df-t2-check-det-1', tipo: 'una', correcta: 1,
            texto: 'Un stock cuesta 5.200 € y su VNR es 4.650 €. Sin corrección previa, ¿qué deterioro corresponde?',
            opciones: ['0 €.', '550 €.', '4.650 €.', '5.200 €.'],
            explica: '<p>La diferencia no recuperable es 5.200 − 4.650 = 550 €.</p>' },
          { id: 'df-t2-check-det-2', tipo: 'una', correcta: 0,
            texto: 'Un stock de coste 8.000 € tiene VNR de 8.700 €. Bajo la comparación del tema, ¿qué deterioro se reconoce?',
            opciones: ['0 €.', '700 €.', '8.700 €.', 'Una pérdida de 8.000 €.'],
            explica: '<p>No hay pérdida por deterioro porque el VNR no es inferior al coste. Tampoco se reconoce por ello una revalorización libre de 700 €.</p>' }] },
      { id: 't2-step-clientes-dudosos', titulo: 'Cobro dudoso no es pérdida definitiva', html: r`
        <div class="esquema"><div class="tono-a"><b>Duda de cobro</b><strong>Estimación</strong><p>Evaluar reclasificación y deterioro con la evidencia disponible.</p></div><div class="tono-g"><b>Deterioro</b><strong>Activo neto ↓</strong><p>Reduce el valor neto; no equivale a que el cliente haya pagado menos.</p></div><div class="tono-g"><b>Pérdida definitiva</b><strong>Baja</strong><p>La baja del crédito es distinta de una mera estimación de impago.</p></div></div>
        <p>Un cliente de cobro dudoso mantiene un derecho de cobro cuyo valor recuperable se ha deteriorado. Se puede reclasificar el crédito para identificarlo y registrar una corrección de valor: el activo bruto sigue existiendo, pero se presenta neto de la pérdida estimada. Las cuentas son 436 para clientes dudosos, 490 para su corrección y 694 para el gasto por deterioro de créditos.</p>
        <p>La insolvencia definitiva exige reconocer la pérdida y eliminar el derecho que ya no se va a recuperar. La cuenta 650 recoge esa pérdida comercial definitiva en el ejemplo. Reclasificar un cliente como dudoso y deteriorarlo son operaciones diferentes: la primera identifica dónde se presenta el crédito y la segunda reduce su valor neto y el resultado. Ninguna implica una salida de caja en el instante de registrarla. Si ya existe deterioro previo, al actualizar la estimación separa el deterioro total necesario del gasto neto adicional para no corregir dos veces el mismo importe.</p>
        <p>En una estimación por antigüedad de saldos se aplica a cada tramo de créditos su porcentaje de pérdida estimada y se suman las pérdidas de todos los tramos. El ajuste del periodo se obtiene comparando la pérdida requerida al cierre con el deterioro ya contabilizado.</p>
        <p class="formula"><span>Crédito neto = crédito bruto − deterioro total que corresponda</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Créditos brutos de 20.000 € y deterioro final necesario de 3.000 €: valor neto 17.000 €. Si ya había corrección por 800 €, el gasto neto adicional es 2.200 €, no 3.000 € además de los 800 anteriores.</p>
        ${GRAF.partido('Créditos de 20.000 €', [['Valor neto', 17000, 'a'], ['Deterioro que ya había', 800, 'x'], ['Gasto nuevo', 2200, 'g']], { u: '€' })}`,
        confusion: 'La cuenta correctora del activo no es lo mismo que la cuenta de gasto que la origina.',
        comprueba: [
          { id: 'df-t2-check-det-3', tipo: 'una', correcta: 3,
            texto: 'Se estima dudoso el cobro de un crédito de 1.940 € y se corrige íntegramente. ¿Cuál es su valor neto después del ajuste?',
            opciones: ['1.940 €, porque no hay pago.', '3.880 €, por sumar crédito y corrección.', 'Siempre debe desaparecer de todas las cuentas, como pérdida definitiva.', '0 €, manteniendo el crédito bruto identificado y su corrección.'],
            explica: '<p>El derecho bruto y la corrección pueden mantenerse por separado. Su importe neto es cero, sin confundirlo con una baja definitiva.</p>' },
          { id: 'df-t2-check-det-4', tipo: 'una', correcta: 2,
            texto: 'El deterioro total necesario sube de 650 € a 2.900 €. ¿Cuánto reduce el resultado la actualización neta?',
            opciones: ['2.900 €.', '3.550 €.', '2.250 €.', '650 €.'],
            explica: '<p>La corrección total pasa a 2.900; como 650 ya estaban reconocidos, el gasto adicional neto es 2.250 €.</p>' }] },
      { id: 't2-step-provisiones', titulo: 'Provisión, deterioro y autofinanciación', html: r`
        <div class="esquema"><div class="tono-p"><b>Provisión</b><strong>Pasivo</strong><p>Obligación presente con incertidumbre de importe o fecha.</p></div><div class="tono-a"><b>Deterioro</b><strong>Menor activo</strong><p>Corrección del valor de un activo.</p></div><div class="tono-n"><b>Reserva</b><strong>PN</strong><p>Parte del patrimonio neto; no es provisión ni caja apartada.</p></div></div>
        <p>Una provisión es un pasivo estimado por una obligación cuyo importe o fecha de pago es incierto. El deterioro, en cambio, corrige el valor de un activo. La amortización reparte su consumo sistemático, y la pérdida definitiva puede dar lugar a su baja. Las cuatro ideas pueden producir gastos, pero representan realidades diferentes y no deben intercambiarse para hacer cuadrar un balance.</p>
        <p>El tema agrupa reservas, amortizaciones y provisiones al hablar de autofinanciación. Para interpretar esa clasificación, recuerda que las reservas retienen beneficio en el patrimonio neto, mientras las amortizaciones y dotaciones pueden ser gastos sin pago simultáneo. El registro contable no demuestra que haya caja disponible: primero deben generarse y cobrarse los recursos de la actividad. Además, una provisión puede convertirse en un pago futuro. Si deja de ser necesaria, el exceso puede revertirse como ingreso según corresponda, pero liberar una estimación tampoco equivale a cobrar dinero nuevo.</p>
        <table><thead><tr><th>Concepto</th><th>Qué representa</th></tr></thead><tbody><tr><td>Amortización</td><td>Consumo sistemático del inmovilizado</td></tr><tr><td>Deterioro</td><td>Pérdida de valor recuperable del activo</td></tr><tr><td>Pérdida definitiva</td><td>Importe que se da de baja cuando procede</td></tr><tr><td>Provisión</td><td>Obligación estimada de importe o fecha inciertos</td></tr></tbody></table>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Una obligación estimada de 4.000 € aumenta pasivo y gasto al reconocerse. Un deterioro de un equipo por 4.000 € reduce el valor neto del activo y el resultado. El importe coincide, pero el lugar de la contrapartida en el balance es distinto.</p>
        ${GRAF.efectos('Provisión de 4.000 €', [['Activo', 0, 'a'], ['Pasivo', 4000, 'p'], ['Resultado', -4000, 'g']]) + GRAF.efectos('Deterioro de 4.000 €', [['Activo', -4000, 'a'], ['Pasivo', 0, 'p'], ['Resultado', -4000, 'g']])}`,
        confusion: 'Una provisión no es una hucha de efectivo ni una cuenta de patrimonio neto.',
        comprueba: [
          { id: 'df-t2-check-det-5', tipo: 'una', correcta: 1,
            texto: 'La empresa tiene una obligación presente cuyo importe final es incierto y debe estimarla. ¿Qué concepto describe esa situación?',
            opciones: ['Un ingreso por ventas.', 'Una provisión de pasivo.', 'Una amortización acumulada.', 'Un deterioro de existencias.'],
            explica: '<p>La incertidumbre afecta a una obligación. No está describiendo una pérdida de valor de un activo.</p>' },
          { id: 'df-t2-check-det-6', tipo: 'una', correcta: 0,
            texto: '¿Qué diferencia correcta existe entre reservas y amortización?',
            opciones: ['Las reservas retienen beneficio en PN; la amortización reconoce gasto por consumo de activos.', 'Ambas son dinero separado en un banco.', 'La amortización es siempre una deuda con socios.', 'Las reservas son una cuenta correctora del inmovilizado.'],
            explica: '<p>Las dos pueden aparecer en el análisis de autofinanciación, pero su naturaleza contable es distinta. Ninguna cifra garantiza por sí sola caja disponible.</p>' }] }
      ] },

    { id: 't2-indicadores', titulo: 'EBITDA, márgenes y capacidad financiera', minutos: 12, bloque: 'EBITDA y márgenes', fuente: 'Apuntes T2, pp. 11–12, 38',
      objetivo: 'Interpretar los indicadores del tema sin convertirlos en promesas de caja.',
      cierre: [
        'Compara EBITDA bajo la misma definición y con ajustes identificados.',
        'Margen EBITDA es EBITDA sobre ventas, no beneficio neto sobre activo.',
        'Deuda/EBITDA no ofrece un plazo exacto de devolución.',
        'EBITDA cero o negativo exige explicar el límite del ratio.',
        'Cobertura de intereses compara resultados con gastos, no caja con pagos.',
        'Las alertas de la cascada localizan causas; no sustituyen un diagnóstico completo.'],
      pasos: [
      { id: 't2-step-margen-ebitda', titulo: 'El porcentaje importa tanto como la cifra absoluta', montar: DF.margen, html: r`
        <div class="esquema"><div class="tono-n"><b>Empresa A</b><strong>Margen 10 %</strong><p>Ventas 1.000; EBITDA 100.</p></div><div class="tono-n"><b>Empresa B</b><strong>Margen 7,5 %</strong><p>Ventas 2.000; EBITDA 150.</p></div><div class="tono-x"><b>Lee ambas cifras</b><strong>Importe ≠ porcentaje</strong><p>B tiene más EBITDA absoluto, pero menor margen.</p></div></div>
        <p>EBITDA son las siglas inglesas de Earnings Before Interest, Taxes, Depreciation and Amortization: resultado antes de intereses, impuestos, depreciación y amortización. BAII significa Beneficio Antes de Intereses e Impuestos; su equivalente inglés es EBIT (Earnings Before Interest and Taxes). BAI es Beneficio Antes de Impuestos, también llamado EBT en inglés. BN es Beneficio Neto y BDI, Beneficio Después de Impuestos. Cada nombre indica qué gastos o bloques se han tenido en cuenta; no identifica un cobro ni el dinero disponible.</p>
        <p>El EBITDA presenta resultado antes de intereses, impuestos, depreciación y amortización. A veces se calcula también antes de determinados deterioros; por eso debes revisar qué se ha excluido en cada fuente. Un EBITDA recurrente ajustado y un EBITDA sin ajustar pueden diferir. Antes de comparar empresas o ejercicios, utiliza la misma definición, periodo y perímetro de negocios.</p>
        <p>El margen EBITDA divide ese resultado entre las ventas y muestra cuánto resultado operativo previo a esos cargos queda por cada euro vendido. Una empresa puede vender más y obtener menos EBITDA si suben costes o cambia la mezcla de productos. Tampoco la diferencia entre el precio de un producto y su coste de fabricación equivale al beneficio neto: faltan investigación, comercialización, estructura, financiación e impuestos. Para analizar una mejora, observa conjuntamente ventas, EBITDA absoluto y margen; maximizar cuota de mercado no es lo mismo que maximizar rentabilidad sobre ingresos.</p>
        <p>El margen dice cuántos euros de EBITDA quedan de cada 100 de ventas:</p>
        \[ \text{Margen EBITDA} = \frac{\text{EBITDA}}{\text{ventas}} \cdot 100 \]
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Ventas de 100 y EBITDA de 20: margen 20 %. Al año siguiente, ventas de 120 y EBITDA de 18: ventas +20 %, pero EBITDA menor y margen de 15 %. El aumento comercial no ha mejorado el rendimiento operativo por euro vendido.</p>
        ${DF.siglas}`,
        confusion: 'No confundas crecimiento de ventas con mejora de márgenes ni EBITDA con efectivo.',
        comprueba: [
          { id: 'df-t2-check-ind-1', tipo: 'una', correcta: 3,
            texto: 'Ventas de 200.000 € y EBITDA de 30.000 €. ¿Cuál es el margen EBITDA?',
            opciones: ['6,67 %.', '30 %.', '85 %.', '15 %.'],
            explica: '<p>Margen = 30.000 / 200.000 × 100 = 15 %.</p>' },
          { id: 'df-t2-check-ind-2', tipo: 'una', correcta: 2,
            texto: 'Las ventas suben de 100 a 120 y EBITDA baja de 20 a 18. ¿Qué diagnóstico está respaldado?',
            opciones: ['EBITDA crece un 20 %.', 'El margen se mantiene porque las ventas aumentan.', 'Crece la facturación, pero cae el margen EBITDA del 20 % al 15 %.', 'Mejoran automáticamente todas las rentabilidades.'],
            explica: '<p>El margen anterior es 20/100 y el nuevo 18/120. Facturar más no evita una reducción del rendimiento operativo relativo.</p>' }] },
      { id: 't2-step-deuda-ebitda', titulo: 'Deuda/EBITDA: comparación, no calendario de devolución', montar: DF.deuda, html: r`
        <div class="esquema"><div class="tono-p"><b>Deuda del ejemplo</b><strong>600 €</strong><p>Usar la deuda definida en el indicador, bruta o neta.</p></div><div class="tono-n"><b>EBITDA anual</b><strong>200 €</strong><p>Usar un periodo y perímetro comparables.</p></div><div class="tono-x"><b>Cociente</b><strong>3×</strong><p>600 / 200 = 3 veces. No promete devolución en tres años.</p></div></div>
        <p>El cociente deuda/EBITDA relaciona una deuda definida con un resultado operativo anual comparable. Es útil para situar la carga de deuda respecto a la actividad, pero exige identificar qué deuda se utiliza, qué periodo cubre el EBITDA y qué ajustes incorpora. Si se comparan dos empresas, no mezcles deuda bruta de una con deuda neta de otra sin explicarlo.</p>
        <p>Un valor de tres no significa que la deuda se pagará exactamente en tres años. El EBITDA no descuenta todos los pagos necesarios: quedan intereses, impuestos, inversiones y necesidades de circulante, y una parte de las ventas puede no haberse cobrado. También importan vencimientos y disponibilidad de caja. Si el EBITDA es cero o negativo, el cociente pierde su interpretación habitual de capacidad de repago; escribir un número negativo sin explicar esa situación puede dar una imagen absurda. Un EBITDA persistentemente negativo es una señal fuerte para revisar precios, costes, actividad y financiación.</p>
        \[ \frac{\text{Deuda}}{\text{EBITDA}} = \frac{\text{deuda considerada}}{\text{EBITDA anual comparable}} \]
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Deuda de 600.000 € y EBITDA anual de 200.000 €: ratio 3 veces. Describe una relación de magnitudes, pero no demuestra que existan 200.000 € libres cada año para amortizar deuda ni que todos los vencimientos puedan atenderse.</p>
        ${DF.siglas}`,
        confusion: 'El ratio no es el número exacto de años de devolución y no funciona igual con EBITDA negativo.',
        comprueba: [
          { id: 'df-t2-check-ind-3', tipo: 'una', correcta: 1,
            texto: 'Una compañía tiene deuda de 900.000 € y EBITDA anual comparable de 300.000 €. ¿Qué significa el cociente?',
            opciones: ['Los intereses son necesariamente 3 %.', 'La deuda equivale a tres veces ese EBITDA anual.', 'La deuda quedará saldada obligatoriamente en tres años.', 'La empresa tiene 300.000 € de caja libre garantizada.'],
            explica: '<p>900.000/300.000 = 3. No proporciona por sí solo flujos libres, calendario de pagos ni tipos de interés.</p>' },
          { id: 'df-t2-check-ind-4', tipo: 'una', correcta: 0,
            texto: '¿Cómo interpretarías deuda/EBITDA si EBITDA es negativo?',
            opciones: ['Explicaría que pierde su lectura habitual de capacidad de repago y analizaría la causa.', 'Como un plazo negativo de devolución favorable.', 'Como deuda inexistente.', 'Como beneficio neto necesariamente positivo.'],
            explica: '<p>Un denominador negativo no genera un plazo de repago útil. Hay que estudiar la situación operativa y sus necesidades de caja.</p>' }] },
      { id: 't2-step-cobertura', titulo: 'BAII y cobertura de intereses: localizar la alerta', montar: DF.cobertura, html: r`
        <div class="esquema"><div class="tono-n"><b>BAII / EBIT</b><strong>120 €</strong><p>Resultado antes de intereses e impuesto del ejemplo.</p></div><div class="tono-g"><b>Intereses</b><strong>40 €</strong><p>Gasto financiero del mismo periodo.</p></div><div class="tono-x"><b>Cobertura</b><strong>3×</strong><p>120 / 40 = 3 veces. No equivale a caja disponible.</p></div></div>
        <p>El BAII o EBIT, equivalente al resultado de explotación en el esquema del tema, permite estudiar la actividad antes de su financiación y del impuesto. Al dividirlo por los gastos de intereses se obtiene la cobertura de intereses. El cociente indica cuántas veces el resultado operativo del periodo representa ese gasto financiero, sin demostrar por sí solo que se haya cobrado el efectivo necesario.</p>
        <p>Una forma práctica de leer la cascada usa alertas distintas según el escalón negativo: EBITDA, máxima alerta; BAII, alerta general; BAI, alerta especial; y beneficio neto, alerta menor dentro de ese esquema. Son pautas para localizar qué revisar, no una ley que permita ignorar cualquier pérdida neta. Un BAII positivo con BAI negativo dirige la atención hacia financiación y otros resultados financieros; un EBITDA negativo persistente obliga a revisar la operación desde su base. Si no hay intereses, el ratio de cobertura no se calcula con su interpretación ordinaria; si el BAII es negativo, debe explicarse la debilidad que muestra.</p>
        \[ \text{Cobertura de intereses} = \frac{\text{BAII}}{\text{gastos por intereses}} \]
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>BAII de 30.000 € y gasto por intereses de 10.000 €: cobertura de 3 veces. Si el BAII se mantiene y los intereses suben a 15.000 €, la cobertura baja a 2. Nada de esto determina cuándo se cobran los clientes.</p>
        ${DF.siglas}`,
        confusion: 'Un indicador de resultado no sustituye un presupuesto de tesorería.',
        comprueba: [
          { id: 'df-t2-check-ind-5', tipo: 'una', correcta: 3,
            texto: 'BAII de 80.000 € y gastos de intereses de 20.000 €. ¿Cuál es la cobertura?',
            opciones: ['25 %.', '60.000 veces.', '0,25 veces.', '4 veces.'],
            explica: '<p>80.000/20.000 = 4. El resultado operativo es cuatro veces el gasto de intereses del periodo.</p>' },
          { id: 'df-t2-check-ind-6', tipo: 'una', correcta: 2,
            texto: 'Si el BAII es positivo y el BAI negativo, ¿qué bloque examinas primero para explicar el cambio de signo?',
            opciones: ['El reparto de dividendos como gasto.', 'La cifra de compras del año siguiente.', 'El resultado financiero entre ambos escalones.', 'Solo el impuesto, que se descuenta después del BAI.'],
            explica: '<p>BAI = BAII + resultado financiero. Para cambiar de positivo a negativo, ese bloque tiene que ser suficientemente desfavorable en el esquema dado.</p>' }] }
      ] },

    { id: 't2-calidad', titulo: 'Del BAI al beneficio: impuesto y calidad del resultado', minutos: 12, bloque: 'Resultado y PyG', fuente: 'Apuntes T2, pp. 12–13, 35–38',
      objetivo: 'Separar carga fiscal, recurrencia, actividades interrumpidas y atribución a socios.',
      cierre: [
        'El impuesto contable puede quedar pendiente de pago.',
        'El tipo del ejercicio se toma del enunciado, sin sustituirlo por otro.',
        'NOPAT es operativo después de impuestos; no es BAI.',
        'Distingue resultado recurrente de hechos puntuales.',
        'Las actividades interrumpidas se separan netas del impuesto cuando procede.',
        'Resultado consolidado y atribuible a la dominante pueden diferir por minoritarios.'],
      pasos: [
      { id: 't2-step-impuesto-nopat', titulo: 'Impuesto contable, pago y NOPAT', montar: DF.nopat, html: r`
        <div class="esquema"><div class="tono-g"><b>Gasto por impuesto</b><strong>Devengo</strong><p>Importe reconocido en PyG según las reglas fiscales y contables.</p></div><div class="tono-c"><b>Pago de impuesto</b><strong>Caja</strong><p>Puede incluir anticipos y liquidaciones de otros periodos.</p></div><div class="tono-n"><b>NOPAT</b><strong>Resultado operativo</strong><p>EBIT × (1 − t), bajo hipótesis simplificadas expresas.</p></div></div>
        <p>NOPAT significa Net Operating Profit After Taxes: resultado operativo después de impuestos. En el modelo simplificado se calcula aplicando al BAII/EBIT el impuesto operativo teórico: NOPAT = BAII × (1 − t). Se mantiene antes del efecto de la financiación; por eso no equivale en general al beneficio neto, que sí incorpora el resultado financiero.</p>
        <p>El resultado financiero se suma al BAII para obtener el BAI. Incluye ingresos y gastos financieros y otras partidas de esa naturaleza que correspondan. Después se reconoce el impuesto sobre beneficios para llegar al resultado neto de operaciones continuadas. El impuesto contable no es necesariamente el impuesto pagado en ese momento: puede quedar una deuda que figure en el balance y se pague en el ejercicio siguiente.</p>
        <p>En los problemas, utiliza el tipo que indique el enunciado y sus simplificaciones. No lo reemplaces por un tipo legal actual ni supongas que una tasa efectiva deducida de dos cifras agregadas explica toda la fiscalidad de una multinacional. También distingue NOPAT de BAI: NOPAT es resultado operativo después de impuestos, y en el modelo simple se obtiene aplicando al BAII uno menos el tipo. NOPAT tampoco incorpora automáticamente el efecto de la financiación como el beneficio neto de la empresa.</p>
        <p class="formula"><span>BN = BAI − impuesto</span></p>\[ \text{NOPAT simple} = \text{BAII}\,(1 - t) \]
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>BAII 100.000 €, resultado financiero −20.000 € y tipo del ejercicio 25 %: BAI 80.000 €, impuesto 20.000 € y BN 60.000 €. NOPAT simple = 100.000 × 75 % = 75.000 €, diferente del beneficio neto.</p>
        ${DF.siglas}`,
        confusion: 'NOPAT no significa beneficio antes de impuestos. Y el gasto por impuesto no demuestra un pago simultáneo.',
        comprueba: [
          { id: 'df-t2-check-cal-1', tipo: 'una', correcta: 2,
            texto: 'BAI de 50.000 € y tipo del ejercicio de 20 %, sin ajustes. ¿Cuál es el beneficio neto?',
            opciones: ['50.000 €.', '60.000 €.', '40.000 €.', '10.000 €.'],
            explica: '<p>Impuesto = 50.000 × 20 % = 10.000. BN = 50.000 − 10.000 = 40.000 €.</p>' },
          { id: 'df-t2-check-cal-2', tipo: 'una', correcta: 1,
            texto: 'En el modelo simple, BAII de 40.000 € y tipo de 25 %. ¿Qué NOPAT resulta?',
            opciones: ['53.333,33 €.', '30.000 €.', '40.000 €.', '10.000 €.'],
            explica: '<p>NOPAT = 40.000 × (1 − 0,25) = 30.000. Es una magnitud operativa después de impuestos.</p>' }] },
      { id: 't2-step-recurrente', titulo: 'Lo que puede repetirse y lo que es puntual', html: r`
        <div class="esquema"><div><b>Recurrente</b><strong>Continuidad</strong><p>Analizar qué puede sostenerse con la actividad habitual.</p></div><div><b>Puntual</b><strong>Separar efecto</strong><p>Una venta de un edificio puede elevar el beneficio sin repetirse.</p></div><div><b>Ajustado</b><strong>Definición</strong><p>Revisar qué se excluye y cómo se concilia con el resultado publicado.</p></div></div>
        <p>La calidad del resultado exige identificar qué parte procede de operaciones que pueden repetirse y qué parte responde a hechos puntuales. Una ganancia por vender un activo puede ser contablemente correcta y mejorar el beneficio, pero no demuestra que el negocio habitual venda más o genere un margen sostenible. Lo recurrente y lo no recurrente son distinciones de análisis; las partidas de la PyG se presentan según su naturaleza.</p>
        <p>A veces se habla de resultados extraordinarios, pero la PyG actual no contiene un bloque general autónomo con ese nombre. Además, las actividades interrumpidas, cuando cumplen sus condiciones, se presentan separadas y netas del efecto impositivo. No son lo mismo que cualquier venta ocasional de una máquina. Si comparas el beneficio total de dos años con composiciones distintas, puedes atribuir indebidamente al negocio habitual una mejora puntual. Recorre la cascada y pregunta qué elementos seguirán existiendo en el siguiente periodo y cuáles necesitan explicarse por separado.</p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Un grupo inventado gana 260 millones, pero 85 vienen de actividades interrumpidas. La parte continuada es 175 millones. Si el año anterior ganó 190, todos de actividad continuada, el total ha subido y el negocio que sigue ha bajado.</p>
        ${GRAF.partido('Resultado de 260 millones', [['Actividad que continúa', 175, 'n'], ['Actividades interrumpidas', 85, 'x']], { u: 'millones' })}`,
        confusion: 'Un beneficio total mayor puede convivir con una evolución más débil de la actividad habitual.',
        comprueba: [
          { id: 'df-t2-check-cal-3', tipo: 'una', correcta: 0,
            texto: 'El resultado total es 300 y contiene 90 de actividades interrumpidas, netas de impuestos. ¿Qué resultado corresponde a operaciones continuadas?',
            opciones: ['210.', '390.', '90.', '300.'],
            explica: '<p>La parte continuada es 300 − 90 = 210, bajo el desglose dado.</p>' },
          { id: 'df-t2-check-cal-4', tipo: 'una', correcta: 3,
            texto: 'Una ganancia aislada por vender un local aumenta el beneficio. ¿Qué conclusión es prudente?',
            opciones: ['Demuestra que las ventas habituales han aumentado.', 'Garantiza la misma ganancia cada año.', 'Siempre debe llamarse actividad interrumpida.', 'Hay que separar su contribución antes de proyectar el beneficio recurrente.'],
            explica: '<p>Una operación puntual no prueba mejora recurrente ni cumple automáticamente la definición de actividad interrumpida.</p>' }] },
      { id: 't2-step-minoritarios', titulo: 'Consolidado no siempre significa atribuible a la dominante', html: r`
        <div class="esquema"><div><b>Resultado consolidado</b><strong>100 % del perímetro</strong><p>Resultado del conjunto incluido en la consolidación.</p></div><div><b>Dominante</b><strong>Una parte</strong><p>Parte atribuible a los propietarios de la matriz.</p></div><div><b>No dominantes</b><strong>Otra parte</strong><p>Parte atribuible a otros socios en dependientes.</p></div></div>
        <p>Cuando un grupo controla una filial, puede consolidar su resultado aunque no posea el cien por cien del capital. Si parte de la filial pertenece a otros socios, se separa el resultado atribuible a la sociedad dominante del que corresponde a participaciones no dominantes, también llamadas minoritarios. Que existan estos socios no significa que el grupo carezca de control.</p>
        <p>Para los accionistas de la dominante resulta relevante su beneficio atribuible: no deben apropiarse analíticamente de todo el resultado consolidado. Antes de comparar beneficios, mira si los dos datos hablan de resultado total del grupo o de la parte atribuible a su propietaria principal. También comprueba si se han separado operaciones continuadas e interrumpidas y si el perímetro de empresas es comparable. La lectura de una noticia financiera puede cambiar mucho cuando el titular usa una cifra agregada y el cuerpo del texto ofrece otra descomposición: no son necesariamente cifras contradictorias, sino niveles de atribución distintos.</p>
        <p class="formula"><span>Resultado consolidado = atribuible a la dominante + atribuible a no dominantes</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Un grupo inventado reparte 240 millones entre 222 atribuibles a la dominante y 18 a otros socios. El resultado consolidado es la suma; los accionistas de la dominante no tienen atribuida automáticamente toda la cifra de 240.</p>
        ${GRAF.partido('Resultado consolidado de 240 millones', [['Dominante', 222, 'n'], ['Otros socios', 18, 'x']], { u: 'millones' })}`,
        confusion: 'Control y propiedad del 100 % son condiciones diferentes.',
        comprueba: [
          { id: 'df-t2-check-cal-5', tipo: 'una', correcta: 2,
            texto: 'Un grupo obtiene resultado consolidado de 100 y atribuye 12 a participaciones no dominantes. ¿Cuánto corresponde a la dominante?',
            opciones: ['112.', '12.', '88.', '100.'],
            explica: '<p>El resultado total se reparte: 100 − 12 = 88 atribuibles a la dominante.</p>' },
          { id: 'df-t2-check-cal-6', tipo: 'una', correcta: 1,
            texto: '¿Puede una filial controlada tener socios externos al grupo?',
            opciones: ['Sí, pero todo su resultado pertenece automáticamente a la dominante.', 'Sí; control no exige necesariamente poseer el 100 %.', 'No; todo control equivale siempre a propiedad íntegra.', 'Solo si no se consolida nunca.'],
            explica: '<p>Las participaciones no dominantes reflejan precisamente que puede existir control junto a propiedad de otros socios.</p>' }] }
      ] },

    { id: 't2-metodo', titulo: 'Resolver y comentar sin inventar datos', minutos: 13, bloque: 'Registro contable', fuente: 'Apuntes T2, pp. 14, 27–38',
      objetivo: 'Conectar diario, ajustes, estados finales y noticia financiera con un procedimiento comprobable.',
      cierre: [
        'Clasifica cada operación antes de escoger el asiento.',
        'Cada asiento y el balance final deben cuadrar.',
        'Distingue beneficio, variación de caja y saldo final de caja.',
        'Si falta un dato, explica el supuesto o conserva la incógnita.',
        'En una noticia separa hechos, cálculos e hipótesis.',
        'Relaciona las decisiones financieras con liquidez, rentabilidad, financiación y riesgo.'],
      pasos: [
      { id: 't2-step-cierre', titulo: 'Del asiento al balance final', html: r`
        <div class="esquema flujo"><div class="tono-x"><b>Registrar y ajustar</b><strong>Datos</strong><p>Devengo, amortización, deterioro y existencias.</p></div><div class="tono-n"><b>Formar el resultado</b><strong>PyG</strong><p>Ingresos menos gastos del periodo.</p></div><div class="tono-a"><b>Cerrar el balance</b><strong>Comprobación</strong><p>Incluir el resultado en PN y comprobar A = PN + P.</p></div></div>
        <p>El diario registra operaciones por fecha; el mayor reúne los movimientos de cada cuenta. Activos y gastos aumentan normalmente en el Debe; pasivos, patrimonio neto e ingresos, en el Haber. Cada asiento debe equilibrarse. El balance de comprobación verifica sumas y saldos, pero sus totales no equivalen al activo del balance de situación: todavía pueden contener cuentas de ingresos y gastos y correcciones con saldo acreedor.</p>
        <p>Al cierre, aplica los ajustes de devengo, inventario, amortización, deterioro e impuesto que correspondan. Elabora después la PyG por naturaleza y comprueba que el beneficio calculado coincide con ingresos menos gastos. La regularización salda las cuentas de ingresos y gastos contra la cuenta 129, Resultado del ejercicio, que se incorpora al patrimonio neto. Presenta amortización acumulada y deterioros restando del activo que corrigen, no como deudas. El control final es Activo = Patrimonio neto + Pasivo; un asiento formal de cierre no crea otro beneficio ni cambia la situación económica ya calculada.</p>
        <p>Cargar significa anotar en el Debe y abonar, en el Haber. El saldo es deudor si el Debe supera al Haber y acreedor en el caso contrario: activos y gastos tienen normalmente saldo deudor; pasivos, PN e ingresos, acreedor, con excepciones como las cuentas correctoras del activo. Que el balance de comprobación cuadre no descarta omisiones completas ni errores de cuenta o importes equivocados anotados por igual en Debe y Haber.</p>
        <p>Al cerrar, estas dos igualdades tienen que cumplirse:</p>
        <p class="formula"><span>Ingresos − gastos = saldo de resultado</span><span>Activo = PN + pasivo</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Una tienda de bicicletas tiene ingresos de 252.000 € y gastos, con el impuesto incluido, de 207.000 €: gana 45.000 €. Su capital de 120.000 € más ese resultado dan un PN de 165.000 €. Con un pasivo de 135.000 €, el activo de 300.000 € cuadra.</p>
        ${GRAF.columnas('El balance de la tienda, a escala', [['Activo', [['Activo', 300000, 'a']]], ['Financiación', [['Capital', 120000, 'n'], ['Resultado', 45000, 'n'], ['Pasivo', 135000, 'p']]]], { u: '€' })}`,
        confusion: 'No clasifiques la amortización acumulada como pasivo solo porque tenga saldo acreedor.',
        comprueba: [
          { id: 'df-t2-check-met-1', tipo: 'una', correcta: 0,
            texto: 'Ingresos de 120.000 € y gastos totales de 95.000 €. Sin otros cambios de PN, ¿qué importe de resultado se incorpora al patrimonio neto?',
            opciones: ['25.000 €.', '120.000 €.', '95.000 €.', '215.000 €.'],
            explica: '<p>La cuenta de resultado recoge la diferencia 120.000 − 95.000 = 25.000.</p>' },
          { id: 'df-t2-check-met-2', tipo: 'una', correcta: 3,
            texto: '¿Por qué el total de saldos de un balance de comprobación puede no coincidir con el activo del balance de situación?',
            opciones: ['Porque un balance de situación no necesita cuadrar.', 'Porque todas las cuentas acreedoras son pasivos.', 'Porque los gastos se suman siempre como activos.', 'Porque incluye cuentas de resultados y correcciones, además de cuentas patrimoniales.'],
            explica: '<p>Son documentos distintos con objetivos y composición diferentes. Las cuentas correctoras y de resultados requieren presentación y regularización adecuadas.</p>' }] },
      { id: 't2-step-cuatro-columnas', titulo: 'Cuatro columnas y una hipótesis explícita', bloque: 'Devengo y periodificación', html: r`
        <div class="esquema"><div class="tono-n"><b>Ingreso / gasto</b><strong>Devengo</strong><p>¿Se ha prestado o consumido algo en este periodo?</p></div><div class="tono-c"><b>Cobro / pago</b><strong>Tesorería</strong><p>¿Se mueve dinero ahora?</p></div><div class="tono-a"><b>Balance</b><strong>Saldo</strong><p>¿Queda un derecho, recurso u obligación al cierre?</p></div></div>
        <p>Para cada operación, anota gasto, pago, ingreso y cobro. A continuación identifica el saldo que queda en el balance: cliente, proveedor, anticipo, interés pendiente u otro. Este procedimiento evita que una entrada o salida bancaria se convierta por automatismo en resultado. También obliga a diferenciar un flujo del periodo de un saldo acumulado: beneficio, aumento del banco y banco final pueden ser tres cifras distintas.</p>
        <p>Cuando el enunciado y la solución difieren, sigue los datos del enunciado que estés resolviendo y muestra los cálculos. Si una condición falta y afecta al resultado, no la escondas: indica una hipótesis o expresa la respuesta en función del dato desconocido. Fíjate también en qué se compra: los materiales se consumen y una máquina se amortiza, así que el gasto del año no es el mismo. Y comprueba el periodo de cada dato: un interés de 450 € al trimestre son 150 € al mes.</p>
        <p>El saldo del banco solo cambia con cobros y pagos:</p>
        <p class="formula"><span>Banco final = banco inicial + cobros − pagos</span></p>
        <table><thead><tr><th>Magnitud</th><th>Pregunta</th></tr></thead><tbody><tr><td>Ingreso</td><td>¿Qué he generado este periodo?</td></tr><tr><td>Cobro</td><td>¿Qué dinero ha entrado?</td></tr><tr><td>Gasto</td><td>¿Qué se ha consumido o perdido?</td></tr><tr><td>Pago</td><td>¿Qué dinero ha salido?</td></tr></tbody></table>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>La tienda de bicicletas del paso anterior gana 45.000 €, pero su banco aumenta 82.000 € y termina con 96.000 €. El banco inicial era 14.000 €. Las diferencias se explican por saldos iniciales, devengo, inversiones y financiación; no son un error por el mero hecho de ser distintas.</p>
        ${GRAF.barras('Tres cifras distintas de la misma empresa', [['Beneficio', 45000, 'n'], ['Aumento de bancos', 82000, 'c'], ['Banco final', 96000, 'c']], { u: '€' })}`,
        confusion: 'Si faltan consumo, fechas o saldo inicial, no inventes el dato para alcanzar una cifra única.',
        comprueba: [
          { id: 'df-t2-check-met-3', tipo: 'una', correcta: 2,
            texto: 'Banco inicial 10.000 €, cobros 30.000 € y pagos 18.000 €. ¿Cuál es el banco final?',
            opciones: ['30.000 €.', '58.000 €.', '22.000 €.', '12.000 €.'],
            explica: '<p>Banco final = 10.000 + 30.000 − 18.000 = 22.000. Los 12.000 son el aumento, no el saldo final.</p>' },
          { id: 'df-t2-check-met-4', tipo: 'una', correcta: 1,
            texto: 'Se compran materiales por 6.400 € y no se indica cuánto se consume. ¿Qué debes evitar?',
            opciones: ['Dejar el resultado como función del consumo desconocido.', 'Dar por hecho que todo es gasto o que todo es inmovilizado sin una condición adicional.', 'Separar compra y consumo.', 'Explicar el dato que falta.'],
            explica: '<p>La compra no determina por sí sola el consumo. Una respuesta rigurosa declara la información o hipótesis necesaria.</p>' }] },
      { id: 't2-step-noticia', titulo: 'De las cifras del titular a una explicación financiera', bloque: 'Análisis de noticias', html: r`
        <div class="esquema flujo"><div><b>Dato</b><strong>Qué dice</strong><p>Indica la cifra y su periodo.</p></div><div><b>Relación</b><strong>Qué significa</strong><p>Conéctala con resultado, patrimonio o caja.</p></div><div><b>Límite</b><strong>Qué no sabemos</strong><p>Separa lo demostrado de lo que requiere más información.</p></div></div>
        <p>Un comentario financiero empieza por localizar cifra, unidad, periodo y comparación. Después recorre la cuenta de resultados: ventas, coste y margen; EBITDA y BAII; resultado financiero; impuesto; beneficio neto y atribución. Identifica si cada afirmación es un dato del texto, un cálculo que puedes justificar o una hipótesis. La explicación debe poder entenderla alguien que no domina las siglas: traduce cada relación a su significado económico.</p>
        <p>Si el beneficio mejora más que el EBITDA, examina los escalones que están entre ambos: amortizaciones, partidas excluidas, financiación e impuesto, según la definición usada. Menos deuda podría reducir intereses, pero devolver el principal no es gasto y la noticia debe aportar más información para demostrar el ahorro exacto. Para valorar la situación completa también necesitas liquidez, vencimientos, inversión y conversión del beneficio en caja. Termina relacionando las decisiones de inversión, financiación, circulante y reparto con los datos disponibles, sin fijar importes que el artículo no permite calcular.</p>
        <p class="formula"><span>Dato → concepto → consecuencia condicionada → información que falta</span></p>
        <h3>Ejemplo. Un ejemplo resuelto</h3>
        <p>Una noticia dice que bajó la deuda y creció más el beneficio neto que el EBITDA. Explicación posible: una menor carga de intereses mejora el beneficio sin elevar el EBITDA. Límite: sin gasto financiero, tipos y calendario no se demuestra cuánto explica esa diferencia.</p>`,
        confusion: 'No transformes una explicación plausible en una causa probada ni confundas deuda financiera con todo el pasivo.',
        comprueba: [
          { id: 'df-t2-check-met-5', tipo: 'una', correcta: 0,
            texto: 'Una empresa reduce su deuda y el beneficio crece más que EBITDA. ¿Qué explicación es razonable si se presenta como hipótesis?',
            opciones: ['Podría haber disminuido el gasto financiero por intereses.', 'La devolución del principal es un gasto que mejora el beneficio.', 'Toda la diferencia se debe necesariamente a impuestos.', 'EBITDA y caja son iguales, así que sobra información.'],
            explica: '<p>Los intereses afectan al beneficio después del EBITDA. La noticia permite plantear la relación, pero no atribuirle causalidad completa sin un desglose.</p>' },
          { id: 'df-t2-check-met-6', tipo: 'una', correcta: 3,
            texto: 'Un artículo ofrece beneficio y ventas, pero no activo, pasivo corriente ni caja. ¿Qué conclusión sería indebida?',
            opciones: ['Calcular el margen neto como beneficio entre ventas.', 'Explicar que resultado y caja son distintos.', 'Pedir vencimientos y flujos de tesorería para completar el diagnóstico.', 'Asegurar que la empresa puede atender todos sus pagos próximos.'],
            explica: '<p>La capacidad inmediata de pago necesita información de liquidez y vencimientos. Un resultado positivo no la demuestra por sí solo.</p>' }] }
      ] }
  ],

  definiciones: [
    ['Ingreso anticipado (485)', 'Cobro por algo que todavía no has prestado. Es un pasivo.'],
    ['Gasto anticipado (480)', 'Pago por algo que todavía no has consumido. Es un activo.'],
    ['Coste de ventas (CMV)', 'Coste de la mercancía que ha salido del almacén: existencias iniciales más compras netas menos existencias finales.'],
    ['FIFO', 'Criterio que asigna a las salidas los costes de las primeras entradas.'],
    ['Precio medio ponderado (PMP)', 'Coste total disponible dividido entre las unidades disponibles.'],
    ['Base amortizable', 'Coste menos valor residual: lo que se reparte durante la vida útil.'],
    ['Deterioro', 'Pérdida de valor de un activo cuando no se espera recuperar el importe con el que figura en libros.'],
    ['Provisión', 'Pasivo por una obligación probable cuyo importe o fecha no se conocen con exactitud, pero se pueden estimar.'],
    ['Margen EBITDA', 'EBITDA dividido entre ventas.'],
    ['Cobertura de intereses', 'Resultado de explotación dividido entre gastos por intereses.'],
    ['NOPAT', r`Resultado de explotación después de un impuesto teórico: \(\text{BAII}\,(1-t)\).`],
    ['Resultado recurrente', 'Parte del resultado que cabe esperar que se repita, sin hechos puntuales.'],
    ['Socios minoritarios', 'Dueños de la parte de una filial que no pertenece a la empresa dominante.']],

  tarjetas: [
    { id: 'df-t2-k1', leccion: 't2-mapa', a: '¿Qué mide la cuenta de resultados y qué muestra el balance?', b: '<p>La cuenta de resultados mide un periodo: ingresos menos gastos. El balance muestra los saldos en una fecha.</p>' },
    { id: 'df-t2-k2', leccion: 't2-ingresos', a: 'Cobras hoy un curso que darás el mes que viene. ¿Qué registras?', b: '<p>Entra dinero en bancos y nace un pasivo, ingresos anticipados (485). Será ingreso cuando des el curso.</p>' },
    { id: 'df-t2-k3', leccion: 't2-gastos', a: '¿Cómo se obtiene el gasto salarial si conoces la deuda inicial, la final y lo pagado?', b: '<p>Gasto = deuda final − deuda inicial + pagos.</p>' },
    { id: 'df-t2-k4', leccion: 't2-gastos', a: '¿Dónde va cada cuenta: 480, 485, 527 y 547?', b: '<p>480, gastos anticipados: activo. 485, ingresos anticipados: pasivo. 527, intereses a pagar: pasivo. 547, intereses a cobrar: activo.</p>' },
    { id: 'df-t2-k5', leccion: 't2-consumo', a: 'Si el almacén crece durante el año, ¿el coste de ventas es mayor o menor que las compras?', b: '<p>Menor: parte de lo comprado sigue en el almacén.</p>' },
    { id: 'df-t2-k6', leccion: 't2-valoracion', a: 'Con precios que suben, ¿qué método deja más beneficio, FIFO o PMP?', b: '<p>FIFO. Asigna a las ventas los costes antiguos, que son los más bajos.</p>' },
    { id: 'df-t2-k7', leccion: 't2-amortizacion', a: '¿Qué diferencia hay entre la cuota del año y la amortización acumulada?', b: '<p>La cuota es el gasto de este año y va a la cuenta de resultados. La acumulada suma todas las cuotas y resta al activo en el balance.</p>' },
    { id: 'df-t2-k8', leccion: 't2-perdidas', a: '¿En qué se diferencian un deterioro y una provisión?', b: '<p>El deterioro corrige el valor de un activo. La provisión es un pasivo: una obligación probable que se puede estimar.</p>' },
    { id: 'df-t2-k9', leccion: 't2-indicadores', a: '¿Por qué Deuda/EBITDA = 3 no significa que la deuda se devuelva en tres años?', b: '<p>Porque el EBITDA no es caja libre: faltan intereses, impuestos, inversiones y cambios en clientes y existencias.</p>' },
    { id: 'df-t2-k10', leccion: 't2-calidad', a: '¿Por qué interesa separar lo recurrente de lo puntual?', b: '<p>Porque vender un edificio puede dar un gran beneficio un año y no repetirse. Para prever, importa lo que se mantiene.</p>' },
    { id: 'df-t2-k11', leccion: 't2-metodo', a: '¿Qué cuatro cosas separas al comentar una noticia financiera?', b: '<p>El dato, el concepto que representa, la consecuencia con sus condiciones y la información que falta.</p>' }],

  diferenciar: [
    { id: 'df-t2-d1', tipo: 'clasificar', titulo: 'Anticipo, deuda o derecho de cobro al cierre', categorias: ['Gasto anticipado (activo)', 'Ingreso anticipado (pasivo)', 'Deuda por un gasto devengado (pasivo)', 'Derecho de cobro (activo)'],
      items: [['Pagas en diciembre el alquiler de enero', 0, 'Has pagado algo que todavía no has usado.'], ['Un gimnasio cobra en diciembre la cuota de enero', 1, 'Debe un servicio que ya le han pagado.'], ['Los salarios de diciembre se pagarán en enero', 2, 'El trabajo ya se ha hecho: hay gasto y se debe.'], ['Terminas un trabajo en diciembre y lo cobrarás en febrero', 3, 'El ingreso ya es tuyo y falta cobrarlo.'], ['La parte de enero a junio de un seguro pagado en julio', 0, 'Es cobertura que se consumirá el año siguiente.'], ['La parte de enero a junio de un curso que la academia cobró en septiembre', 1, 'La academia todavía tiene que dar esas clases.'], ['La luz de diciembre, cuya factura llegará en enero', 2, 'Se consumió en diciembre, aunque la factura llegue después.']],
      tabla: '<table><tr><th></th><th>El dinero va antes</th><th>El dinero va después</th></tr><tr><td>Tú pagas</td><td>480, activo</td><td>Deuda, pasivo</td></tr><tr><td>Tú cobras</td><td>485, pasivo</td><td>Derecho de cobro, activo</td></tr></table>' },
    { id: 'df-t2-d2', tipo: 'relacionar', titulo: 'Cada indicador y su cuenta', pregunta: '¿Cómo se calcula?',
      pares: [['Margen bruto', 'Ventas − coste de ventas'], ['BAI', 'BAII + resultado financiero'], ['Beneficio neto', 'BAI − impuesto'], ['Margen EBITDA', 'EBITDA / ventas'], ['Cobertura de intereses', 'BAII / gastos por intereses'], ['NOPAT', 'BAII × (1 − tipo impositivo)']] },
    { id: 'df-t2-d3', tipo: 'clasificar', titulo: 'Amortización, deterioro o provisión', categorias: ['Amortización', 'Deterioro', 'Provisión'],
      items: [['El uso previsto de una máquina durante el año', 0, 'Es el reparto planificado de su coste.'], ['Ropa del almacén que ya solo se venderá por debajo de su coste', 1, 'El activo no recupera el importe con el que figura.'], ['Un juicio que probablemente habrá que pagar, con importe estimado', 2, 'Es una obligación probable: va al pasivo.'], ['Un cliente con retrasos cuyo cobro es dudoso', 1, 'Se corrige el valor del derecho de cobro.'], ['Las reparaciones en garantía de productos ya vendidos', 2, 'La obligación nace al vender, aunque el importe se estime.'], ['El reparto del coste de un ordenador en cuatro años', 0, 'Es una cuota sistemática, no una pérdida inesperada.']],
      tabla: '<table><tr><th></th><th>A qué afecta</th><th>Por qué</th></tr><tr><td>Amortización</td><td>Resta a un activo</td><td>Uso previsto</td></tr><tr><td>Deterioro</td><td>Resta a un activo</td><td>Pérdida de valor</td></tr><tr><td>Provisión</td><td>Suma al pasivo</td><td>Obligación probable</td></tr></table>' }],

  problemas: [
    { id: 'df-t2-p1', leccion: 't2-ingresos', paso: 't2-step-anticipado', bloque: 'Devengo y periodificación', titulo: 'Un curso cobrado por adelantado', tipo: 'num', nivel: 1, fuente: 'Ejercicio propio',
      texto: '<p>El 1 de septiembre una academia cobra 5.400 € por un curso de nueve meses, de septiembre a mayo. Todos los meses tienen el mismo valor. ¿Qué figura al 31 de diciembre?</p>',
      pista: 'Cuenta los meses de clase ya dados y los que faltan.',
      apartados: [
        { texto: 'Ingreso del año', valor: 2400, unidad: '€', calc: () => 5400 * 4 / 9 },
        { texto: 'Ingreso anticipado al cierre', valor: 3000, unidad: '€', calc: () => 5400 * 5 / 9 }],
      explica: '<ol><li>Cada mes vale 5.400 / 9 = 600 €.</li><li>De septiembre a diciembre se han dado cuatro meses: 4 × 600 = 2.400 € de ingreso.</li><li>Faltan cinco meses: 3.000 € siguen en el pasivo (485), porque la academia debe esas clases.</li></ol>' },
    { id: 'df-t2-p2', leccion: 't2-gastos', paso: 't2-step-gasto-pago', bloque: 'Devengo y periodificación', titulo: 'El gasto salarial a partir de la deuda', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Una empresa debía 4.200 € de salarios al empezar el año y debe 5.700 € al terminarlo. Durante el año ha pagado 61.000 € a sus empleados. ¿Qué gasto salarial se ha devengado?</p>',
      pista: 'Deuda final = deuda inicial + gasto − pagos.',
      apartados: [{ texto: 'Gasto salarial del año', valor: 62500, unidad: '€', calc: () => 5700 - 4200 + 61000 }],
      explica: '<p>La deuda sube con el gasto y baja con los pagos. Al despejar: gasto = 5.700 − 4.200 + 61.000 = 62.500 €. Es más que lo pagado, porque la deuda ha crecido 1.500 €.</p>' },
    { id: 'df-t2-p3', leccion: 't2-consumo', paso: 't2-step-cmv', bloque: 'Existencias y CMV', titulo: 'Coste de ventas y margen de una librería', tipo: 'num', nivel: 1, fuente: 'Ejercicio propio',
      texto: '<p>Una librería empieza el año con 8.000 € en libros, compra 52.000 €, devuelve al distribuidor 2.000 € y termina con 11.000 € en el almacén. Sus ventas netas son 90.000 €.</p>',
      pista: 'Las devoluciones de compras se restan antes de calcular el consumo.',
      apartados: [
        { texto: 'Compras netas', valor: 50000, unidad: '€', calc: () => 52000 - 2000 },
        { texto: 'Coste de ventas', valor: 47000, unidad: '€', calc: () => 8000 + 52000 - 2000 - 11000 },
        { texto: 'Margen bruto', valor: 43000, unidad: '€', calc: () => 90000 - (8000 + 52000 - 2000 - 11000) }],
      explica: '<ol><li>Compras netas: 52.000 − 2.000 = 50.000 €.</li><li>Coste de ventas: 8.000 + 50.000 − 11.000 = 47.000 €.</li><li>Margen bruto: 90.000 − 47.000 = 43.000 €.</li></ol><p>El almacén ha crecido 3.000 €, así que el coste de ventas es 3.000 € menor que las compras netas.</p>' },
    { id: 'df-t2-p4', leccion: 't2-valoracion', paso: 't2-step-pmp', bloque: 'Valoración de existencias', titulo: 'La misma venta con FIFO y con PMP', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Una tienda tiene 40 unidades compradas a 12 € y compra otras 60 a 15 €. Después vende 70 unidades. Calcula el coste de ventas y las existencias finales con cada método.</p>',
      pista: 'El coste total disponible es el mismo en los dos métodos. Úsalo para comprobar que coste de ventas y existencias finales cuadran.',
      apartados: [
        { texto: 'Coste de ventas con FIFO', valor: 930, unidad: '€', calc: () => 40 * 12 + 30 * 15 },
        { texto: 'Existencias finales con FIFO', valor: 450, unidad: '€', calc: () => 30 * 15 },
        { texto: 'Coste de ventas con PMP', valor: 966, unidad: '€', calc: () => 70 * (40 * 12 + 60 * 15) / 100 },
        { texto: 'Existencias finales con PMP', valor: 414, unidad: '€', calc: () => 30 * (40 * 12 + 60 * 15) / 100 }],
      explica: '<ol><li>Coste disponible: 40 × 12 + 60 × 15 = 1.380 €, para 100 unidades.</li><li>FIFO: salen las 40 antiguas y 30 de las nuevas, 480 + 450 = 930 €. Quedan 30 a 15 €: 450 €.</li><li>PMP: 1.380 / 100 = 13,80 €. Coste de ventas: 70 × 13,80 = 966 €. Existencias finales: 30 × 13,80 = 414 €.</li><li>Comprobación: 930 + 450 = 1.380 y 966 + 414 = 1.380.</li></ol><p>Como el precio ha subido, FIFO da menos coste de ventas y más valor al almacén.</p>' },
    { id: 'df-t2-p5', leccion: 't2-amortizacion', paso: 't2-step-base-amort', bloque: 'Amortización', titulo: 'Una máquina que empieza en abril', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Una máquina de 50.000 €, con valor residual de 5.000 € y vida útil de 5 años, empieza a funcionar el 1 de abril. Se amortiza linealmente por meses.</p>',
      pista: 'El primer año solo cuenta desde que la máquina está lista para usarse.',
      apartados: [
        { texto: 'Cuota de un año completo', valor: 9000, unidad: '€', calc: () => (50000 - 5000) / 5 },
        { texto: 'Gasto del primer año, a 31 de diciembre', valor: 6750, unidad: '€', calc: () => (50000 - 5000) / 5 * 9 / 12 },
        { texto: 'Valor contable al cierre del segundo año', valor: 34250, unidad: '€', calc: () => 50000 - (50000 - 5000) / 5 * 21 / 12 }],
      explica: '<ol><li>Base amortizable: 50.000 − 5.000 = 45.000 €. Cuota anual: 45.000 / 5 = 9.000 €.</li><li>De abril a diciembre hay nueve meses: 9.000 × 9 / 12 = 6.750 €.</li><li>Amortización acumulada tras el segundo año: 6.750 + 9.000 = 15.750 €. Valor contable: 50.000 − 15.750 = 34.250 €.</li></ol>' },
    { id: 'df-t2-p6', leccion: 't2-indicadores', paso: 't2-step-cobertura', bloque: 'EBITDA y márgenes', titulo: 'Tres indicadores de una misma empresa', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Una empresa tiene ventas de 800.000 €, EBITDA de 120.000 €, amortización de 40.000 €, gastos por intereses de 20.000 € y deuda financiera de 360.000 €. No hay más partidas entre el EBITDA y el BAII.</p>',
      pista: 'La cobertura usa el BAII, no el EBITDA.',
      apartados: [
        { texto: 'Margen EBITDA', valor: 15, unidad: '%', calc: () => 120000 / 800000 * 100 },
        { texto: 'Deuda/EBITDA', valor: 3, unidad: 'veces', calc: () => 360000 / 120000 },
        { texto: 'Cobertura de intereses', valor: 4, unidad: 'veces', calc: () => (120000 - 40000) / 20000 }],
      explica: '<ol><li>Margen EBITDA: 120.000 / 800.000 = 15 %.</li><li>Deuda/EBITDA: 360.000 / 120.000 = 3 veces.</li><li>BAII: 120.000 − 40.000 = 80.000 €. Cobertura: 80.000 / 20.000 = 4 veces.</li></ol><p>La deuda equivale a tres años de EBITDA, pero eso no dice en cuánto tiempo se devolverá.</p>' },
    { id: 'df-t2-p7', leccion: 't2-calidad', paso: 't2-step-impuesto-nopat', bloque: 'Resultado y PyG', titulo: 'Beneficio neto y NOPAT', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Una empresa tiene un BAII de 90.000 €, gastos financieros de 10.000 € y ningún ingreso financiero. El tipo impositivo es del 25 %.</p>',
      pista: 'El NOPAT responde a esta pregunta: ¿qué quedaría de la actividad si no hubiera deuda?',
      apartados: [
        { texto: 'Beneficio neto', valor: 60000, unidad: '€', calc: () => (90000 - 10000) * 0.75 },
        { texto: 'NOPAT', valor: 67500, unidad: '€', calc: () => 90000 * 0.75 }],
      explica: '<ol><li>BAI: 90.000 − 10.000 = 80.000 €. Impuesto: 20.000 €. Beneficio neto: 60.000 €.</li><li>NOPAT: 90.000 × (1 − 0,25) = 67.500 €.</li></ol><p>La diferencia, 7.500 €, son los intereses después de impuestos: 10.000 × 0,75.</p>' },
    { id: 'df-t2-p8', leccion: 't2-perdidas', paso: 't2-step-clientes-dudosos', bloque: 'Deterioro', titulo: 'Almacén y cliente que valen menos', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Al cierre, una empresa tiene 300 unidades que costaron 20 € cada una y cuyo valor neto realizable es 17,50 €. Además, un cliente le debe 4.000 € y solo espera cobrar 2.500 €. No había deterioros anteriores.</p>',
      pista: 'Calcula cada deterioro por separado y luego súmalos.',
      apartados: [
        { texto: 'Deterioro de las existencias', valor: 750, unidad: '€', calc: () => 300 * (20 - 17.5) },
        { texto: 'Deterioro del crédito', valor: 1500, unidad: '€', calc: () => 4000 - 2500 },
        { texto: 'Efecto en el resultado antes de impuestos', valor: -2250, unidad: '€', calc: () => -(300 * (20 - 17.5) + 4000 - 2500) }],
      explica: '<ol><li>Existencias: 300 × (20 − 17,50) = 750 €.</li><li>Cliente: 4.000 − 2.500 = 1.500 €.</li><li>El resultado baja 2.250 €. En ese momento no sale dinero de la caja.</li></ol>' },
    { id: 'df-t2-p9', leccion: 't2-metodo', paso: 't2-step-cuatro-columnas', bloque: 'Registro contable', titulo: 'Un mes completo, de las operaciones al balance', tipo: 'num', nivel: 3, fuente: 'Ejercicio propio',
      texto: '<p>Una consultora empieza el mes con 5.000 € en el banco, aportados como capital. Durante el mes:</p><ol><li>Presta un servicio y factura 4.000 €; cobra 1.500 €.</li><li>Se devengan salarios de 1.800 €; paga 1.000 €.</li><li>Paga 600 € por un seguro de seis meses que empieza este mes.</li></ol><p>No hay impuestos.</p>',
      pista: 'Apunta cada operación en cuatro columnas: ingreso, gasto, cobro y pago. Lo que no casa va al balance.',
      apartados: [
        { texto: 'Resultado del mes', valor: 2100, unidad: '€', calc: () => 4000 - 1800 - 600 / 6 },
        { texto: 'Dinero en el banco al final', valor: 4900, unidad: '€', calc: () => 5000 + 1500 - 1000 - 600 },
        { texto: 'Activo total', valor: 7900, unidad: '€', calc: () => (5000 + 1500 - 1000 - 600) + (4000 - 1500) + 600 * 5 / 6 },
        { texto: 'Patrimonio neto', valor: 7100, unidad: '€', calc: () => 5000 + 4000 - 1800 - 600 / 6 }],
      explica: '<ol><li>Resultado: 4.000 − 1.800 − 100 de seguro = 2.100 €.</li><li>Banco: 5.000 + 1.500 − 1.000 − 600 = 4.900 €.</li><li>Activo: banco 4.900 + clientes 2.500 + seguro anticipado 500 = 7.900 €.</li><li>Pasivo: 800 € de salarios pendientes. Patrimonio neto: 5.000 + 2.100 = 7.100 €.</li><li>Comprobación: 7.100 + 800 = 7.900 €.</li></ol><p>Gana 2.100 € y, sin embargo, tiene 100 € menos en el banco.</p>' }],

  preguntas: [
    { id: 'df-t2-q1', leccion: 't2-mapa', paso: 't2-step-resultado', bloque: 'Resultado y PyG', tipo: 'una', nivel: 1, fuente: P + '2–3', texto: '¿Cuál de estas operaciones cambia el resultado del ejercicio?',
      opciones: ['Devengar los intereses de diciembre de un préstamo', 'Comprar mercaderías que siguen en el almacén al cierre', 'Devolver 10.000 € del principal de un préstamo', 'Aprobar el reparto de un dividendo'], correcta: 0, explica: '<p>Los intereses son un gasto financiero del periodo en que se devengan, se hayan pagado o no.</p>', porque: ['', 'cambia dinero o deuda por existencias. Será gasto cuando se vendan.', 'bajan a la vez la caja y la deuda.', 'baja el patrimonio neto, pero es un reparto a los socios, no un gasto.'] },
    { id: 'df-t2-q2', leccion: 't2-ingresos', paso: 't2-step-otros-ingresos', bloque: 'Resultado y PyG', tipo: 'num', nivel: 2, unidad: '€', valor: 2500, calc: () => 9500 - (28000 - 21000), fuente: P + '3–4', texto: 'Una furgoneta costó 28.000 € y acumula una amortización de 21.000 €. Se vende por 9.500 € al contado. ¿Qué resultado da la venta?', explica: '<p>El valor contable es 28.000 − 21.000 = 7.000 €. El resultado es 9.500 − 7.000 = 2.500 € de beneficio, aunque el cobro sea de 9.500 €.</p>' },
    { id: 'df-t2-q3', leccion: 't2-gastos', paso: 't2-step-intereses', bloque: 'Devengo y periodificación', tipo: 'num', nivel: 2, unidad: '€', valor: 400, calc: () => 24000 * 0.05 * 4 / 12, fuente: P + '5', texto: 'El 1 de septiembre recibes un préstamo de 24.000 € al 5 % anual de interés simple. Los intereses se pagarán al año. ¿Qué gasto financiero hay al 31 de diciembre?', explica: r`<p>Han pasado cuatro meses:</p>\[ 24\,000 \cdot 0{,}05 \cdot \frac{4}{12} = 400\ \text{€} \]<p>Todavía no se han pagado, así que también aparece una deuda de 400 € por intereses.</p>` },
    { id: 'df-t2-q4', leccion: 't2-consumo', paso: 't2-step-sistemas', bloque: 'Existencias y CMV', tipo: 'una', nivel: 2, fuente: P + '6–7', texto: 'Una tienda usa el sistema periódico. ¿Cuándo conoce el coste de ventas del año?',
      opciones: ['Al contar el almacén en el cierre', 'Con cada venta, al pasar el producto por caja', 'Al pagar las compras a los proveedores', 'Al recibir cada factura de compra'], correcta: 0, explica: '<p>En el sistema periódico se registran las compras y, al final, se cuenta lo que queda. Con ese recuento se calcula: existencias iniciales más compras menos existencias finales.</p>', porque: ['', 'eso describe el sistema perpetuo, que registra el coste en cada salida.', 'el pago no dice qué parte de lo comprado se ha vendido.', 'la factura da el coste de la compra, no el de lo vendido.'] },
    { id: 'df-t2-q5', leccion: 't2-valoracion', paso: 't2-step-fifo', bloque: 'Valoración de existencias', tipo: 'una', nivel: 2, fuente: P + '8', texto: 'El precio de compra ha subido durante todo el año. Comparado con el PMP, el método FIFO da:',
      opciones: ['Menos coste de ventas y más existencias finales', 'Más coste de ventas y menos existencias finales', 'El mismo coste de ventas y las mismas existencias finales', 'Menos coste de ventas y menos existencias finales'], correcta: 0, explica: '<p>FIFO asigna a lo vendido los costes más antiguos, que aquí son los más bajos. En el almacén quedan los más recientes, que son los más altos.</p>', porque: ['', 'eso pasaría si los precios hubieran bajado.', 'se venden las mismas unidades, pero se les asignan costes distintos.', 'el coste disponible es el mismo en los dos métodos: si baja una parte, sube la otra.'] },
    { id: 'df-t2-q6', leccion: 't2-amortizacion', paso: 't2-step-acumulada', bloque: 'Amortización', tipo: 'num', nivel: 2, unidad: 'años', valor: 3, calc: () => 13500 / (45000 / 10), fuente: P + '9', texto: 'Una máquina de 45.000 €, sin valor residual, se amortiza linealmente en 10 años. Su amortización acumulada es 13.500 €. ¿Cuántos años lleva en uso?', explica: '<p>La cuota anual es 45.000 / 10 = 4.500 €. Entonces 13.500 / 4.500 = 3 años.</p>' },
    { id: 'df-t2-q7', leccion: 't2-perdidas', paso: 't2-step-provisiones', bloque: 'Deterioro', tipo: 'una', nivel: 2, fuente: P + '10', texto: 'Es probable que tengas que pagar una indemnización por algo ocurrido este año. No sabes la cantidad exacta, pero puedes estimarla bien. ¿Qué registras?',
      opciones: ['Un gasto y una provisión en el pasivo', 'Nada, hasta conocer la cantidad exacta', 'Un deterioro que resta en el activo', 'Una reserva en el patrimonio neto'], correcta: 0, explica: '<p>Hay una obligación por un hecho pasado, el pago es probable y se puede estimar. Se reconoce el gasto y, enfrente, un pasivo.</p>', porque: ['', 'no conocer el importe exacto no impide registrarla si se puede estimar.', 'un deterioro corrige el valor de un activo, y aquí lo que hay es una obligación.', 'las reservas son beneficio que no se reparte; no recogen obligaciones con otros.'] },
    { id: 'df-t2-q8', leccion: 't2-indicadores', paso: 't2-step-margen-ebitda', bloque: 'EBITDA y márgenes', tipo: 'una', nivel: 2, fuente: P + '11', texto: 'Las ventas suben un 12 % y el EBITDA, un 8 %. Los dos eran positivos. ¿Qué pasa con el margen EBITDA?',
      opciones: ['Baja', 'Sube', 'No cambia', 'No se sabe sin conocer las ventas en euros'], correcta: 0, explica: r`<p>El margen es EBITDA entre ventas. El nuevo es el antiguo multiplicado por</p>\[ \frac{1{,}08}{1{,}12} = 0{,}964 \]<p>así que baja, aunque el EBITDA en euros haya subido.</p>`, porque: ['', 'subiría si el EBITDA creciera más deprisa que las ventas.', 'solo se mantendría si los dos crecieran lo mismo.', 'basta con comparar los dos crecimientos.'] },
    { id: 'df-t2-q9', leccion: 't2-calidad', paso: 't2-step-minoritarios', bloque: 'Resultado y PyG', tipo: 'num', nivel: 3, unidad: '€', valor: 580000, calc: () => 500000 + 0.8 * 100000, fuente: P + '13', texto: 'Una empresa tiene el 80 % de una filial. Sin contar la filial, gana 500.000 €. La filial gana 100.000 €. No hay operaciones entre ellas ni otros ajustes. ¿Qué resultado se atribuye a la dominante?', explica: '<p>El resultado consolidado es 500.000 + 100.000 = 600.000 €. El 20 % del beneficio de la filial, 20.000 €, corresponde a los minoritarios. A la dominante le quedan 580.000 €.</p>' },
    { id: 'df-t2-q10', leccion: 't2-metodo', paso: 't2-step-noticia', bloque: 'Análisis de noticias', tipo: 'una', nivel: 2, fuente: P + '14', texto: 'Una noticia dice que una empresa ha reducido su deuda financiera en 200 millones. ¿Qué puedes afirmar solo con ese dato?',
      opciones: ['Que debe menos a sus financiadores, sin saber aún con qué lo ha pagado', 'Que ha tenido un gasto de 200 millones en la cuenta de resultados', 'Que su beneficio del año ha sido de 200 millones como mínimo', 'Que su pasivo total ha bajado exactamente en 200 millones'], correcta: 0, explica: '<p>La deuda pudo bajar gracias al beneficio, a la venta de un activo, a una ampliación de capital o a la caja que ya tenía. Falta esa información.</p>', porque: ['', 'devolver principal no es un gasto.', 'pudo pagarla con otros recursos.', 'la deuda financiera es solo una parte del pasivo; proveedores o provisiones pueden haber cambiado.'] },
    { id: 'df-t2-e1', leccion: 't2-gastos', paso: 't2-step-seguro', bloque: 'Devengo y periodificación', tipo: 'una', nivel: 2, correcta: 0, fuente: 'Pregunta propia', texto: 'Una bodega paga 2.880 € el 1 de septiembre por un seguro de un año. ¿Qué aparece en sus cuentas a 31 de diciembre?',
      opciones: ['Un gasto de 960 € y un activo de 1.920 €', 'Un gasto de 2.880 € y nada en el balance', 'Un gasto de 1.920 € y un activo de 960 €', 'Un gasto de 960 € y un pasivo de 1.920 €'],
      porque: ['', 'Lleva a este año los ocho meses que son del siguiente.', 'Cambia los meses usados por los que quedan.', 'La bodega no debe nada: es la aseguradora quien le debe la cobertura.'],
      explica: '<p>Son 240 € al mes. De septiembre a diciembre hay cuatro meses: 960 €. Los otros ocho, 1.920 €, son un gasto anticipado.</p>' },
    { id: 'df-t2-e2', leccion: 't2-ingresos', paso: 't2-step-anticipado', bloque: 'Devengo y periodificación', tipo: 'una', nivel: 2, correcta: 0, fuente: 'Pregunta propia', texto: 'Un gimnasio cobra 7.200 € el 1 de noviembre por las cuotas de seis meses. ¿Qué parte sigue en su balance a 31 de diciembre?',
      opciones: ['4.800 €, como pasivo', '4.800 €, como activo', '2.400 €, como pasivo', '7.200 €, como pasivo'],
      porque: ['', 'El importe es bueno, pero el gimnasio debe ese servicio.', 'Son los dos meses ya prestados: van a ingresos.', 'Noviembre y diciembre ya se han prestado.'],
      explica: '<p>Son 1.200 € al mes. Quedan cuatro meses por prestar: 4.800 €, un ingreso anticipado.</p>' },
    { id: 'df-t2-e3', leccion: 't2-gastos', paso: 't2-step-seguro', bloque: 'Devengo y periodificación', tipo: 'num', nivel: 3, fuente: 'Pregunta propia', texto: 'Una agencia pagó el 1 de junio la licencia anual de un programa, que empezó ese día. A 31 de diciembre le quedan 5.250 € en gastos anticipados. ¿Cuánto costó la licencia?',
      valor: 12600, unidad: '€', calc: () => 5250 / 5 * 12,
      explica: '<p>De junio a diciembre han pasado siete meses y quedan cinco. 5.250 / 5 = 1.050 € al mes. En doce meses, 12.600 €. Si te salen 9.000 €, has dividido entre los siete ya usados.</p>' },
    { id: 'df-t2-e4', leccion: 't2-valoracion', paso: 't2-step-pmp', bloque: 'Valoración de existencias', tipo: 'una', nivel: 3, correcta: 0, fuente: 'Pregunta propia', texto: 'Una tienda compra 20 tabletas a 300 € y después 40 a 260 €. Vende 45 al mismo precio. De los dos métodos que admite el PGC, ¿cuál da más beneficio?',
      opciones: ['El precio medio ponderado', 'FIFO', 'Los dos dan el mismo', 'No se puede saber sin el precio de venta'],
      porque: ['', 'Saca antes las caras: 20 × 300 + 25 × 260 = 12.500 €, más que con el precio medio.', 'Solo sería así si el precio no cambiara o se vendiera todo.', 'La venta es la misma con los dos. Decide el coste.'],
      explica: '<p>Los precios bajan. El precio medio es 16.400 / 60 = 273,33 €, y el coste, 12.300 €. Es menos que los 12.500 € de FIFO. Si los precios subieran, sería al revés.</p>' },
    { id: 'df-t2-e5', leccion: 't2-valoracion', paso: 't2-step-pmp', bloque: 'Valoración de existencias', tipo: 'num', nivel: 3, fuente: 'Pregunta propia', texto: '<p>Un almacén de cascos calcula el precio medio después de cada compra:</p><ul><li>Empieza con 50 unidades a 8 €.</li><li>Compra 150 a 10 €.</li><li>Vende 120.</li><li>Compra 120 a 12 €.</li><li>Vende 100.</li></ul><p>¿Cuál es el coste total de lo vendido?</p>',
      valor: 2240, unidad: '€', tolAbs: 2, calc: () => (() => { const a = (50 * 8 + 150 * 10) / 200, b = (80 * a + 120 * 12) / 200; return 120 * a + 100 * b; })(),
      explica: '<p>Primera media: 1.900 / 200 = 9,50 €, y salen 120: 1.140 €. Quedan 80, por 760 €. Segunda media: (760 + 1.440) / 200 = 11 €, y salen 100: 1.100 €. Total: 2.240 €.</p>' },
    { id: 'df-t2-e6', leccion: 't2-amortizacion', paso: 't2-step-metodos-amort', bloque: 'Amortización', tipo: 'una', nivel: 2, correcta: 0, fuente: 'Pregunta propia', texto: 'Una prensa cuesta 66.000 €, durará 5 años y tendrá un valor residual de 6.000 €. ¿Qué cuota le toca el segundo año con los números dígitos?',
      opciones: ['16.000 €', '20.000 €', '17.600 €', '12.000 €'],
      porque: ['', 'Es la del primer año: 5/15.', 'Olvida quitar el valor residual.', 'Es la cuota lineal.'],
      explica: '<p>Los dígitos suman 5 + 4 + 3 + 2 + 1 = 15. El segundo año: 60.000 × 4/15 = 16.000 €.</p>' },
    { id: 'df-t2-e7', leccion: 't2-indicadores', paso: 't2-step-margen-ebitda', bloque: 'EBITDA y márgenes', tipo: 'una', nivel: 2, correcta: 0, fuente: 'Pregunta propia', texto: 'Una conservera vende 6.000 cajas a 18 €, que le costaron 11 € cada una. Sus otros gastos de explotación, sin la amortización, son 25.000 €. Amortiza un camión de 24.000 € en 6 años y paga 1.500 € de intereses. ¿Cuál es su EBITDA?',
      opciones: ['17.000 €', '13.000 €', '11.500 €', '42.000 €'],
      porque: ['', 'Resta la amortización del camión: es el resultado de explotación.', 'Resta también los intereses: es el beneficio antes de impuestos.', 'Es el margen bruto. Faltan los otros gastos.'],
      explica: '<p>Margen bruto: 6.000 × 7 = 42.000 €. Menos 25.000 €: 17.000 €. La amortización y los intereses no se restan en el EBITDA.</p>' },
    { id: 'df-t2-e8', leccion: 't2-gastos', paso: 't2-step-gasto-pago', bloque: 'Devengo y periodificación', tipo: 'una', nivel: 2, correcta: 0, fuente: 'Pregunta propia', texto: 'Una empleada tiene un sueldo bruto de 2.400 €. Se le descuentan 156 € de Seguridad Social y 336 € de IRPF. La empresa paga además 744 € de Seguridad Social. ¿Cuánto es el gasto de personal?',
      opciones: ['3.144 €', '2.400 €', '1.908 €', '2.652 €'],
      porque: ['', 'Falta la Seguridad Social que paga la empresa.', 'Es lo que cobra la empleada.', 'Suma el neto y la cuota de la empresa. Los descuentos también son gasto: salen del bruto.'],
      explica: '<p>El gasto es el bruto más la cuota de la empresa: 2.400 + 744 = 3.144 €. Los descuentos se pagan a Hacienda y a la Seguridad Social en nombre de la empleada.</p>' },
    { id: 'df-t2-e9', leccion: 't2-consumo', paso: 't2-step-cmv', bloque: 'Existencias y CMV', tipo: 'num', nivel: 3, fuente: 'Pregunta propia', texto: 'Una zapatería nueva compra género por 9.000 € y al cierre le quedan 1.500 €. Vende a crédito, con un recargo del 40 % sobre el coste, y cobra 8.000 €. ¿Cuánto le deben sus clientes?',
      valor: 2500, unidad: '€', calc: () => (9000 - 1500) * 1.4 - 8000,
      explica: '<p>Coste de lo vendido: 7.500 €. Ventas: 7.500 × 1,40 = 10.500 €. Le deben 10.500 − 8.000 = 2.500 €. Si te salen 4.600 €, has aplicado el recargo a todo lo comprado.</p>' },
    { id: 'df-t2-e10', leccion: 't2-consumo', paso: 't2-step-variacion', bloque: 'Existencias y CMV', tipo: 'num', nivel: 2, fuente: 'Pregunta propia', texto: 'Un obrador empieza el año con 6.000 € de harina, compra 31.500 € y consume 34.000 €. ¿Cuánta harina le queda?',
      valor: 3500, unidad: '€', calc: () => 6000 + 31500 - 34000,
      explica: '<p>6.000 + 31.500 − 34.000 = 3.500 €. Ha consumido más de lo que ha comprado, así que el almacén baja.</p>' }].concat(DF_EXAMEN.t2)
});
})();
