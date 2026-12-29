/* Dirección Financiera, Tema 3. Lecciones, preguntas y problemas propios a partir de las diapositivas del tema.
   Las empresas y las cifras son inventadas. Los interactivos están en comun3.js y los ejercicios de clase, en privado/t3.js. */
(() => {
const r = String.raw, P = 'Pregunta propia. Teoría: Diapositivas T3, p. ';

TEMA({
  asignatura: 'df', id: 't3', numero: '3', titulo: 'El balance', corto: 'Balance',

  lecciones: [
    { id: 't3-leer', titulo: 'Leer un balance como quien decide', minutos: 12, bloque: 'Leer el balance', fuente: 'Diapositivas T3, pp. 4–14',
      objetivo: 'Pasar de saber qué es cada masa a sacar conclusiones de un balance.',
      cierre: [
        'El balance responde a preguntas de gestión: si se puede pagar, cuánto se debe y dónde está el dinero.',
        'El activo dice en qué se invierte; el patrimonio neto y el pasivo, quién lo paga.',
        'Un recurso es activo si la empresa lo controla por algo que ya ha pasado y espera beneficios de él.',
        'La forma del balance depende del negocio: compara siempre empresas del mismo sector.'],
      pasos: [
      { id: 't3-leer-paso-1', titulo: 'Qué le preguntas a un balance', montar: DF3.senales, html: r`
        <p>En el Tema 1, en la lección «Cuentas anuales y estructura del balance», viste qué va en cada lado. Ahora toca usarlo. Quien dirige una empresa mira el balance para responder preguntas: ¿puedo pagar lo que vence pronto?, ¿debo demasiado?, ¿en qué está metido el dinero?</p>
        <div class="esquema"><div class="tono-c"><b>Capacidad de pago</b><strong>¿Llego a fin de mes?</strong><p>Compara el activo corriente con el pasivo corriente.</p></div><div class="tono-p"><b>Endeudamiento</b><strong>¿Cuánto debo?</strong><p>Compara el pasivo con el total del balance.</p></div><div class="tono-n"><b>Capitalización</b><strong>¿Cuánto es mío?</strong><p>Mira el peso del patrimonio neto.</p></div></div>
        <p>También se mira si la inversión está bien repartida. Un almacén que crece más que las ventas o unos clientes que tardan cada vez más en pagar se ven aquí antes que en el banco.</p>
        <h3>Ejemplo. Una papelería</h3>
        <p>Tiene 60.000 € de activo: 24.000 € corriente y 36.000 € no corriente. Debe 16.000 € a corto y 14.000 € a largo plazo.</p>
        ${GRAF.columnas('El balance de la papelería', [['Activo', [['No corriente', 36000, 'a'], ['Corriente', 24000, 'a']]], ['Financiación', [['Patrimonio neto', 30000, 'n'], ['No corriente', 14000, 'p'], ['Corriente', 16000, 'p']]]], { u: '€', alto: 200 })}
        <p>Por cada euro que vence pronto tiene 24.000 / 16.000 = 1,50 € de activo corriente. Debe la mitad de lo que tiene invertido: 30.000 de 60.000 €.</p>`,
        confusion: 'Tener más activo corriente que pasivo corriente no asegura poder pagar mañana: el activo puede ser un almacén que se vende despacio.',
        comprueba: [
          { id: 'df-t3-c1', tipo: 'una', correcta: 0,
            texto: 'Quieres saber si una empresa podrá pagar lo que le vence en los próximos meses. ¿Qué miras primero?',
            opciones: ['El activo corriente frente al pasivo corriente', 'El inmovilizado frente al patrimonio neto', 'El capital social frente a las reservas', 'El activo total frente a las ventas del año'],
            porque: ['', 'Eso habla de cómo se pagan las inversiones duraderas, no de los pagos próximos.', 'Las dos son patrimonio neto: ninguna vence.', 'Eso mide cuánto se vende con lo invertido.'],
            explica: '<p>Lo que vence pronto es el pasivo corriente, y se paga con lo que pronto será dinero: el activo corriente.</p>' },
          { id: 'df-t3-c2', tipo: 'num', valor: 60, unidad: '%', tolAbs: 0.1, calc: () => 100 * (90000 + 150000) / 400000,
            texto: 'Una empresa tiene un activo de 400.000 €, un pasivo no corriente de 150.000 € y un pasivo corriente de 90.000 €. ¿Qué porcentaje de lo invertido son deudas?',
            explica: r`<p>Se suman las dos deudas y se comparan con el total:</p>\[ \frac{150\,000 + 90\,000}{400\,000} = 0{,}60 \]<p>El 60 % son deudas y el 40 % es patrimonio neto.</p>` }] },
      { id: 't3-leer-paso-2', titulo: 'Qué es un activo de verdad', html: r`
        <p>No todo lo valioso está en el balance. Para que un recurso sea un activo tienen que cumplirse tres cosas a la vez:</p>
        <div class="esquema"><div class="tono-a"><b>Control</b><strong>Decides sobre él</strong><p>La empresa puede usarlo e impedir que otros lo hagan.</p></div><div class="tono-a"><b>Pasado</b><strong>Ya ha ocurrido</strong><p>Viene de una compra, una donación u otro hecho anterior.</p></div><div class="tono-a"><b>Futuro</b><strong>Dará beneficios</strong><p>Es probable que ayude a ganar o a ahorrar dinero.</p></div></div>
        <p>Además, hay que poder valorarlo con fiabilidad. Por eso los presupuestos y los planes no aparecen: todavía no ha pasado nada.</p>
        <p>Controlar no es lo mismo que ser dueño con todos los papeles pagados. Una máquina comprada a plazos es un activo desde que la empresa la controla, aunque deba casi todo su precio.</p>
        <h3>Ejemplo. Cuatro recursos de un taller</h3>
        <p>Pregunta por cada uno si el taller lo controla, si ya ha ocurrido y si le ayudará a ganar dinero:</p>
        <table><thead><tr><th>Recurso</th><th>¿Activo?</th><th>Por qué</th></tr></thead><tbody><tr><td>Torno comprado a plazos</td><td>Sí</td><td>Lo controla y lo usa</td></tr><tr><td>Torno que comprará en marzo</td><td>No</td><td>Aún no ha ocurrido</td></tr><tr><td>Experiencia de su encargada</td><td>No</td><td>No la controla el taller</td></tr><tr><td>Factura pendiente de cobro</td><td>Sí</td><td>Es un derecho por un trabajo hecho</td></tr></tbody></table>`,
        confusion: 'Una compra prevista no es un activo ni un pasivo hasta que ocurre.',
        comprueba: [
          { id: 'df-t3-c3', tipo: 'una', correcta: 0,
            texto: 'Una empresa ha firmado hoy el presupuesto para comprar una nave el año que viene. ¿Cómo aparece en su balance de hoy?',
            opciones: ['No aparece todavía', 'Como inmovilizado material', 'Como un pasivo no corriente', 'Como un gasto anticipado'],
            porque: ['', 'La nave no se controla aún.', 'No se debe nada hasta comprarla.', 'No se ha pagado nada por adelantado.'],
            explica: '<p>Un activo nace de algo que ya ha ocurrido. Un plan de compra no cambia lo que la empresa tiene ni lo que debe.</p>' },
          { id: 'df-t3-c4', tipo: 'una', correcta: 0,
            texto: '¿Qué condición le falta a una buena plantilla de personal para ser un activo del balance?',
            opciones: ['Que la empresa la controle', 'Que ayude a ganar dinero', 'Que lleve años en la empresa', 'Que cobre un salario fijo'],
            porque: ['', 'Eso sí lo cumple, pero no basta.', 'El tiempo no es una condición.', 'El salario es un gasto y no cambia la respuesta.'],
            explica: '<p>Las personas pueden marcharse. La empresa no controla ese recurso, por muy valioso que sea.</p>' }] },
      { id: 't3-leer-paso-3', titulo: 'Cada negocio tiene su balance', montar: DF3.negocios, html: r`
        <p>El modelo del Plan General de Contabilidad ordena igual los balances de todas las empresas, pero su forma cambia mucho. La razón es sencilla: cada negocio necesita invertir en cosas distintas.</p>
        <p>El activo se puede ver como el <b>capital en funcionamiento</b>. Una parte es duradera, como naves y máquinas. La otra da vueltas: el dinero se convierte en mercancía, la mercancía en clientes y los clientes otra vez en dinero.</p>
        <p>Dentro del activo corriente, la norma pone primero lo que más tarda en ser dinero y al final la caja. En el patrimonio neto distingue tres grupos:</p>
        <table><thead><tr><th>Grupo del patrimonio neto</th><th>Qué recoge</th></tr></thead><tbody><tr><td>Fondos propios</td><td>Capital, prima, reservas y resultados</td></tr><tr><td>Ajustes por cambios de valor</td><td>Cambios de valor de algunas inversiones que aún no van a resultados</td></tr><tr><td>Subvenciones</td><td>Ayudas que no hay que devolver, hasta que pasan a ingresos</td></tr></tbody></table>
        <p>Por eso un almacén que pesa el 70 % es normal en una promotora y sería una alarma en una consultora.</p>`,
        confusion: 'Un porcentaje no es bueno ni malo por sí solo: se compara con empresas del mismo sector o con otros años.',
        comprueba: [
          { id: 'df-t3-c5', tipo: 'una', correcta: 0,
            texto: 'Una promotora tiene 80 pisos terminados que quiere vender. ¿En qué parte del balance están?',
            opciones: ['Existencias, en el activo corriente', 'Inmovilizado material, en el no corriente', 'Inversiones inmobiliarias, en el no corriente', 'Fondos propios, en el patrimonio neto'],
            porque: ['', 'No los usa para su actividad: los vende.', 'Serían eso si los tuviera para alquilarlos.', 'Son algo que tiene, no una fuente de financiación.'],
            explica: '<p>Importa para qué se tienen. Lo que se compra o se construye para venderlo es una existencia, aunque sea un edificio.</p>' },
          { id: 'df-t3-c6', tipo: 'una', correcta: 0,
            texto: 'En un balance, el 85 % del activo es no corriente y casi la mitad de la financiación es deuda a largo plazo. ¿Qué empresa encaja mejor?',
            opciones: ['Una compañía de autopistas', 'Una agencia de traducción', 'Una frutería de barrio', 'Una tienda de ropa por internet'],
            porque: ['', 'Apenas necesita inmovilizado.', 'Su inversión principal rota cada pocos días.', 'Su dinero está sobre todo en el almacén.'],
            explica: '<p>Una autopista cuesta mucho y dura décadas. Lo lógico es pagarla con dinero que también tarde en vencer.</p>' }] }
      ] },

    { id: 't3-inmovilizado', titulo: 'La vida de un inmovilizado', minutos: 13, bloque: 'Activo no corriente', fuente: 'Diapositivas T3, pp. 15–19',
      objetivo: 'Seguir una máquina en el balance desde que se compra hasta que se vende.',
      cierre: [
        'Al comprar, el activo recoge el precio y lo necesario para que funcione.',
        'En cada cierre se resta la amortización y se mira si el valor se puede recuperar.',
        'El valor recuperable es el mayor entre seguir usándolo y venderlo.',
        'Al vender, al resultado solo va la diferencia con el valor contable.'],
      pasos: [
      { id: 't3-inmovilizado-paso-1', titulo: 'Tres momentos: comprar, cerrar y vender', montar: DF3.compra, html: r`
        <p>Un inmovilizado pasa por tres momentos y en cada uno se hace una pregunta distinta:</p>
        <div class="esquema flujo"><div class="tono-a"><b>Compra</b><strong>¿Cuánto cuesta?</strong><p>Precio más lo necesario para usarlo.</p></div><div class="tono-g"><b>Cada cierre</b><strong>¿Cuánto vale aún?</strong><p>Se amortiza y se busca deterioro.</p></div><div class="tono-n"><b>Venta</b><strong>¿Gano o pierdo?</strong><p>Precio menos valor contable.</p></div></div>
        <p>El coste inicial incluye el precio, ya con sus descuentos restados, y los gastos necesarios para dejar la máquina lista: transporte, montaje o pruebas. Si la empresa la fabrica, se usa el coste de producción.</p>
        <p>Lo que no hace falta para que funcione es un gasto del año. Un curso para el personal o el seguro anual no forman parte de la máquina.</p>
        <h3>Ejemplo. Una cámara frigorífica</h3>
        <p>Cuesta 18.000 €, con un descuento de 600 €. Traerla y montarla cuesta 1.100 €. El seguro del primer año, 400 €. El activo entra por 18.500 € y el seguro es un gasto.</p>
        ${GRAF.cascada('Coste de la cámara', [['Precio', 18000], ['Descuento', -600], ['Transporte y montaje', 1100], ['Activo', 0, 'total']], { u: '€', mas: 'a', menos: 'x' })}`,
        confusion: 'Pagar algo a la vez que la máquina no lo convierte en parte de la máquina.',
        comprueba: [
          { id: 'df-t3-c7', tipo: 'num', valor: 53200, unidad: '€', tol: 0.001, calc: () => 50000 - 1500 + 3000 + 1700,
            texto: 'Una impresora industrial cuesta 50.000 € con un descuento de 1.500 €. Se pagan 3.000 € de montaje, 1.700 € de pruebas necesarias y 900 € de seguro anual. ¿Por cuánto entra en el activo?',
            explica: '<p>50.000 − 1.500 + 3.000 + 1.700 = 53.200 €. El seguro protege durante un año: es un gasto, no una parte de la impresora.</p>' },
          { id: 'df-t3-c8', tipo: 'una', correcta: 0,
            texto: '¿Cuál de estos pagos se suma al coste de un horno nuevo?',
            opciones: ['La instalación eléctrica que necesita para funcionar', 'La publicidad del pan que se hará con él', 'La primera factura de la luz del horno', 'La limpieza semanal del obrador'],
            porque: ['', 'Es un gasto comercial.', 'Es un gasto de usarlo, no de tenerlo listo.', 'Es mantenimiento ordinario.'],
            explica: '<p>Sin esa instalación el horno no puede trabajar. Todo lo necesario para dejarlo listo se suma a su coste.</p>' }] },
      { id: 't3-inmovilizado-paso-2', titulo: 'Al cierre: ¿sigue valiendo lo que pone?', montar: DF3.recuperable, html: r`
        <p>Cada año se resta la cuota de amortización, que viste en el Tema 2. Es el desgaste previsto. Pero a veces pasa algo que no estaba previsto: la máquina se queda anticuada o su producto deja de venderse.</p>
        <p>Entonces se compara el valor contable con el <b>valor recuperable</b>. Una empresa puede hacer dos cosas con la máquina: seguir usándola o venderla. Elegiría la que más le diera, y por eso se toma la mayor:</p>
        <p class="formula"><span>Valor recuperable = el mayor entre valor en uso y venta menos sus costes</span></p>
        <p>Si el valor contable es más alto que el recuperable, sobra valor en el balance. Esa diferencia es el deterioro: baja el activo y es una pérdida del año, aunque no se pague nada.</p>
        <h3>Ejemplo. Una línea de envasado</h3>
        <p>Su valor contable es 90.000 €. Usándola se espera obtener un valor actual de 74.000 €; vendiéndola, 68.000 € netos.</p>
        ${GRAF.barras('Se compara con el mayor de los dos', [['Valor contable', 90000, 'a'], ['Valor en uso', 74000, 'x'], ['Venta neta', 68000, 'x'], ['Deterioro', 16000, 'g']], { u: '€' })}
        <p>El valor recuperable es 74.000 €, así que hay un deterioro de 16.000 €.</p>`,
        confusion: 'Se toma el mayor de los dos valores, no el menor: la empresa haría lo que más le conviniera.',
        comprueba: [
          { id: 'df-t3-c9', tipo: 'num', valor: 5000, unidad: '€', tol: 0.001, calc: () => Math.max(0, 48000 - Math.max(43000, 39000)),
            texto: 'Un equipo tiene un valor contable de 48.000 €. Su valor en uso es 43.000 € y se podría vender por 39.000 € netos. ¿Qué deterioro se reconoce?',
            explica: '<p>El valor recuperable es el mayor: 43.000 €. Deterioro: 48.000 − 43.000 = 5.000 €.</p>' },
          { id: 'df-t3-c10', tipo: 'una', correcta: 0,
            texto: 'Una máquina tiene un valor contable de 20.000 €, un valor en uso de 12.000 € y una venta neta de 23.000 €. ¿Qué haces al cierre?',
            opciones: ['No reconocer deterioro', 'Reconocer un deterioro de 8.000 €', 'Subir su valor en 3.000 €', 'Dejar de amortizarla'],
            porque: ['', 'Compara con el menor de los dos valores.', 'No se sube el valor solo porque el mercado pague más.', 'Mientras se use, se sigue amortizando.'],
            explica: '<p>Vendiéndola se recuperan 23.000 €, más que los 20.000 € del balance. No sobra valor y no hay pérdida.</p>' }] },
      { id: 't3-inmovilizado-paso-3', titulo: 'La venta: solo cuenta la diferencia', montar: DF3.venta, html: r`
        <p>Cuando se vende un inmovilizado, sale del balance por su valor contable y entra dinero o un derecho de cobro. Si lo que entra es más que lo que sale, hay ganancia; si es menos, pérdida.</p>
        <p class="formula"><span>Resultado de la venta = precio neto − valor contable</span></p>
        <p>Antes de calcularlo, amortiza hasta el día de la venta. Si se te olvida, el valor contable queda demasiado alto y el resultado sale mal.</p>
        <h3>Ejemplo. Una furgoneta a mitad de año</h3>
        <p>Costó 30.000 €, dura 5 años y no tiene valor residual: 6.000 € al año. Se vende a los dos años y medio por 17.000 €.</p>
        ${GRAF.barras('Dos años y medio después', [['Valor contable', 15000, 'a'], ['Precio', 17000, 'c'], ['Ganancia', 2000, 'n']], { u: '€' })}
        <p>Se han amortizado 15.000 € y quedan 15.000 €. La ganancia es 17.000 − 15.000 = 2.000 €. En caja entran 17.000 €, pero al resultado solo van 2.000 €.</p>`,
        confusion: 'El precio de venta es un cobro; el beneficio es solo lo que supera al valor contable.',
        comprueba: [
          { id: 'df-t3-c11', tipo: 'num', valor: -3000, unidad: '€', tol: 0.001, calc: () => 11000 - (56000 - 7000 * 6),
            texto: 'Un equipo costó 56.000 € y se amortiza en 8 años sin valor residual. Tras 6 años completos se vende por 11.000 €. ¿Qué resultado da? Pon signo negativo si es una pérdida.',
            explica: '<p>Cuota: 56.000 / 8 = 7.000 € al año. Tras 6 años quedan 56.000 − 42.000 = 14.000 €. Resultado: 11.000 − 14.000 = −3.000 €.</p>' },
          { id: 'df-t3-c12', tipo: 'una', correcta: 0,
            texto: 'Una empresa vende por 9.000 € una máquina ya amortizada del todo y sin valor residual. ¿Qué pasa?',
            opciones: ['Gana 9.000 € y cobra 9.000 €', 'No gana nada, porque ya estaba amortizada', 'Pierde 9.000 €, porque sale un activo', 'Gana 9.000 €, pero no cobra nada'],
            porque: ['', 'Su valor contable es cero, así que todo el precio es ganancia.', 'Sale un activo con valor contable cero.', 'Vender al contado sí mueve la caja.'],
            explica: '<p>El valor contable es 0 €. El precio completo supera ese valor y es ganancia.</p>' }] }
      ] },

    { id: 't3-intangibles', titulo: 'Intangibles y fondo de comercio', minutos: 12, bloque: 'Activo no corriente', fuente: 'Diapositivas T3, pp. 20–22',
      objetivo: 'Decidir qué intangibles entran en el balance y de dónde sale el fondo de comercio.',
      cierre: [
        'Un intangible entra si se puede separar o nace de un derecho legal, y se conoce su coste.',
        'Lo que se crea en casa, como la marca propia, no se reconoce.',
        'Los intangibles también se amortizan y se deterioran.',
        'El fondo de comercio solo aparece al comprar una empresa.'],
      pasos: [
      { id: 't3-intangibles-paso-1', titulo: 'Valioso no siempre es reconocible', montar: DF3.entra, html: r`
        <p>Un intangible no se puede tocar, pero ayuda a ganar dinero: una patente, una concesión, un programa informático o un derecho de traspaso.</p>
        <p>Para entrar en el balance tiene que ser <b>identificable</b>. Lo es si cumple una de estas dos condiciones:</p>
        <div class="esquema"><div class="tono-a"><b>Es separable</b><strong>Se puede vender aparte</strong><p>Por ejemplo, una licencia que se cede a otra empresa.</p></div><div class="tono-a"><b>Nace de un derecho</b><strong>Lo dice un contrato o la ley</strong><p>Por ejemplo, una concesión para explotar un aparcamiento.</p></div></div>
        <p>La marca, la lista de clientes o la buena fama que la empresa ha ido creando no se reconocen. No hay manera fiable de saber qué parte del gasto de tantos años fue para crearlas.</p>
        <p>Si esa misma marca se compra a otra empresa, la cosa cambia: hay un precio pagado y sí entra.</p>
        <h3>Ejemplo. Investigar y desarrollar</h3>
        <p>Una empresa busca una batería nueva. Mientras solo investiga, normalmente es gasto. Cuando ya sabe que el proyecto es posible, que lo terminará y que se venderá, el coste de desarrollo puede entrar en el activo.</p>
        ${GRAF.tiempo('Un proyecto de batería', [['Año 1', 'investiga sin saber si funcionará', 'Gasto', 'g'], ['Año 2', 'el prototipo funciona y hay comprador', 'Activo', 'a'], ['Año 3', 'se vende la batería y el activo se amortiza', 'Gasto', 'g']])}`,
        confusion: 'La misma marca puede no estar en el balance de quien la creó y sí en el de quien la compró.',
        comprueba: [
          { id: 'df-t3-c13', tipo: 'una', correcta: 0,
            texto: 'Una empresa ha gastado durante años en publicidad y su marca es muy conocida. ¿Cómo aparece esa marca en su balance?',
            opciones: ['No aparece', 'Por el total gastado en publicidad', 'Por lo que alguien pagaría por ella', 'Como una reserva del patrimonio neto'],
            porque: ['', 'La publicidad fue gasto en su momento.', 'Ese valor solo contaría si se comprara.', 'Las reservas son beneficios retenidos.'],
            explica: '<p>Es una marca creada dentro de la empresa. Tiene valor, pero su coste no se puede medir con fiabilidad.</p>' },
          { id: 'df-t3-c14', tipo: 'varias', correcta: [0, 1],
            texto: '¿Qué recursos pueden reconocerse como inmovilizado intangible? Marca todos los que valgan.',
            opciones: ['Una patente comprada a un laboratorio', 'Una concesión municipal pagada para 20 años', 'La formación que ha recibido la plantilla', 'La fama que se ha ganado un restaurante'],
            porque: ['', '', 'La empresa no controla a las personas.', 'Es un valor creado dentro y sin coste separable.'],
            explica: '<p>La patente y la concesión nacen de derechos legales y tienen un coste conocido. Las otras dos no cumplen las condiciones.</p>' }] },
      { id: 't3-intangibles-paso-2', titulo: 'También se gastan', html: r`
        <p>Un intangible no se oxida, pero deja de servir: la patente caduca, el programa queda viejo y la concesión se acaba. Por eso se amortiza durante su vida útil.</p>
        <p>La vida útil no puede pasar de lo que dura el derecho. Si dentro de ese límite se espera usarlo menos tiempo, manda el tiempo menor. Es más prudente y se parece más a la realidad.</p>
        <p>El Plan General de Contabilidad vigente añade una regla que no sale en las diapositivas: si la vida útil no se puede estimar con fiabilidad, el intangible se amortiza en diez años.</p>
        <p>Y si hay señales de que vale menos, se hace la misma prueba de deterioro que con una máquina.</p>
        <h3>Ejemplo. Una patente con un límite legal</h3>
        <p>Se compra por 48.000 € una patente a la que le quedan 12 años de protección. La empresa cree que en 6 años habrá una tecnología mejor.</p>
        ${GRAF.barras('Cuota anual según la vida útil', [['En 6 años', 8000, 'g'], ['En 12 años', 4000, 'g']], { u: '€' })}
        <p>Se amortiza en 6 años: 48.000 / 6 = 8.000 € al año. Con 12 años, el balance enseñaría un valor que la empresa no espera recuperar.</p>`,
        confusion: 'El plazo legal es el máximo, no la vida útil obligatoria.',
        comprueba: [
          { id: 'df-t3-c15', tipo: 'num', valor: 15000, unidad: '€', tol: 0.001, calc: () => 75000 / Math.min(8, 5),
            texto: 'Una licencia cuesta 75.000 €. El contrato dura 8 años, pero la empresa solo espera usarla 5. No tiene valor residual. ¿Cuál es la cuota anual lineal?',
            explica: '<p>Se toma el plazo menor, 5 años: 75.000 / 5 = 15.000 € al año.</p>' },
          { id: 'df-t3-c16', tipo: 'una', correcta: 0,
            texto: 'Un competidor lanza un producto que deja casi inútil la patente de la empresa. ¿Qué toca hacer al cierre?',
            opciones: ['Comprobar si hay deterioro', 'Seguir con la cuota y no mirar nada más', 'Quitarla del balance sin calcular nada', 'Subir la vida útil para repartir mejor el coste'],
            porque: ['', 'Hay una señal clara de que vale menos.', 'Primero hay que estimar lo que se puede recuperar.', 'Va a servir menos tiempo, no más.'],
            explica: '<p>La amortización recoge el desgaste previsto. Un competidor inesperado es una señal de deterioro y obliga a comparar con el valor recuperable.</p>' }] },
      { id: 't3-intangibles-paso-3', titulo: 'El fondo de comercio aparece al comprar', montar: DF3.comercio, html: r`
        <p>A veces se paga por una empresa más de lo que valen sus bienes menos sus deudas. Ese exceso compra lo que no estaba en su balance: clientes fieles, buena organización o una marca conocida. Se llama <b>fondo de comercio</b>:</p>
        <p class="formula"><span>Fondo de comercio = precio pagado − (activos a valor razonable − deudas)</span></p>
        <p>Solo aparece en el balance de quien compra. Nadie puede apuntarse su propio fondo de comercio, porque nadie ha pagado por él.</p>
        <p>En la bolsa se ve la misma idea. Si una acción cotiza por encima de su valor contable, quien la compra paga también lo que espera ganar en el futuro.</p>
        <h3>Ejemplo. Compra de una clínica</h3>
        <p>Los activos de la clínica valen 520.000 € y sus deudas son 180.000 €. Una cadena paga 430.000 € por ella.</p>
        ${GRAF.partido('Qué compran los 430.000 €', [['Activos netos', 340000, 'n'], ['Fondo de comercio', 90000, 'a']], { u: '€' })}
        <p>Los activos netos valen 340.000 €. El fondo de comercio es 430.000 − 340.000 = 90.000 €.</p>
        <p>Según el Plan General de Contabilidad vigente, el fondo de comercio se amortiza, en principio en diez años, y si se deteriora esa pérdida ya no se recupera. Este dato tampoco sale en las diapositivas.</p>`,
        confusion: 'Se comparan los activos netos a valor razonable, no el activo total: hay que restar las deudas.',
        comprueba: [
          { id: 'df-t3-c17', tipo: 'num', valor: 140000, unidad: '€', tol: 0.001, calc: () => 600000 - (750000 - 290000),
            texto: 'Una empresa paga 600.000 € por otra. Los activos de la comprada valen 750.000 € y sus deudas son 290.000 €. ¿Cuánto es el fondo de comercio?',
            explica: '<p>Activos netos: 750.000 − 290.000 = 460.000 €. Fondo de comercio: 600.000 − 460.000 = 140.000 €.</p>' },
          { id: 'df-t3-c18', tipo: 'una', correcta: 0,
            texto: 'Una panadería tiene una clientela muy fiel. ¿Cuándo aparecerá un fondo de comercio por esa clientela?',
            opciones: ['Cuando otra empresa la compre pagando un exceso', 'Cuando la panadería gane dinero tres años seguidos', 'Cuando un experto calcule lo que vale la clientela', 'Cuando la panadería amplíe su capital social'],
            porque: ['', 'El beneficio va a reservas o dividendos.', 'Una valoración no es una compra.', 'Ampliar capital solo suma aportaciones.'],
            explica: '<p>Hace falta una compra que ponga precio. Y el fondo de comercio estará en el balance de quien compra, no en el de la panadería.</p>' }] }
      ] },

    { id: 't3-existencias', titulo: 'El almacén en el balance', minutos: 12, bloque: 'Existencias y CMV', fuente: 'Diapositivas T3, pp. 24–29',
      objetivo: 'Interpretar si una empresa tiene demasiadas existencias y qué pasa cuando pierden valor.',
      cierre: [
        'El almacén es dinero parado: compáralo con lo que se vende.',
        'Los días de almacén se calculan con el coste de ventas, no con las ventas.',
        'Un ciclo largo de producción obliga a financiar durante más tiempo.',
        'Si lo que se espera cobrar no cubre el coste, hay deterioro.'],
      pasos: [
      { id: 't3-existencias-paso-1', titulo: 'Muchas o pocas, según lo que se venda', montar: DF3.almacen, html: r`
        <p>En el Tema 2 calculaste cuánto valen las existencias con FIFO o precio medio. Ahora la pregunta es otra: ¿son demasiadas? La cifra sola no lo dice. Hay que compararla con el ritmo al que salen.</p>
        <p>Una medida fácil son los <b>días de almacén</b>: cuánto tarda en venderse lo que hay. Como las existencias están valoradas al coste, se comparan con el coste de ventas:</p>
        \[ \text{Días} = \frac{\text{existencias medias}}{\text{coste de ventas del año}} \cdot 365 \]
        <h3>Ejemplo. Más existencias, ¿peor?</h3>
        <p>Una tienda de deporte pasa de 60.000 a 72.000 € de existencias. Parece mala señal, pero su coste de ventas ha subido de 365.000 a 511.000 €.</p>
        ${GRAF.barras('Días de almacén', [['Año pasado', 60, 'x', '60 días'], ['Este año', 51.43, 'a', '51 días']])}
        <p>Este año el almacén se vacía antes: 72.000 / 511.000 × 365 ≈ 51 días. Hay más existencias y, aun así, se gestionan mejor.</p>`,
        confusion: 'Que suban las existencias no es malo por sí mismo: puede que las ventas hayan subido más.',
        comprueba: [
          { id: 'df-t3-c19', tipo: 'num', valor: 73, unidad: 'días', tolAbs: 0.5, calc: () => 50000 / 250000 * 365,
            texto: 'Una ferretería tiene unas existencias medias de 50.000 € y un coste de ventas anual de 250.000 €. ¿Cuántos días tarda en vaciar el almacén?',
            explica: r`<p>Se divide lo que hay entre lo que sale y se pasa a días:</p>\[ \frac{50\,000}{250\,000} \cdot 365 = 73\ \text{días} \]` },
          { id: 'df-t3-c20', tipo: 'una', correcta: 0,
            texto: 'Las ventas de una cadena bajan un 10 % y sus existencias suben un 20 %. ¿Qué es lo primero que hay que sospechar?',
            opciones: ['Que hay producto que no se está vendiendo', 'Que la empresa ha mejorado su almacén', 'Que los clientes pagan más tarde', 'Que ha subido el patrimonio neto'],
            porque: ['', 'Vende menos y guarda más: tarda más en rotar.', 'Eso se vería en la cuenta de clientes.', 'Las existencias son activo y no dicen nada de eso.'],
            explica: '<p>Entra más de lo que sale. Hay dinero parado y riesgo de tener que rebajar el precio.</p>' }] },
      { id: 't3-existencias-paso-2', titulo: 'Cuando fabricar lleva años', html: r`
        <p>En una frutería, el dinero vuelve en pocos días. En una promotora de viviendas pueden pasar años entre comprar el suelo y cobrar los pisos. Mientras tanto, todo está en existencias: primero el suelo, después la obra en curso y al final los pisos terminados.</p>
        ${GRAF.tiempo('Un edificio de viviendas', [['Año 1', 'compra el suelo', '−2 M€', 'c'], ['Año 2', 'construye', '−3 M€', 'c'], ['Año 3', 'termina la obra', '−1 M€', 'c'], ['Año 4', 'entrega y cobra los pisos', '+8 M€', 'c']])}
        <p>Aunque tarden años, esas existencias siguen en el activo corriente. La razón es que el ciclo normal de ese negocio es largo, y «corriente» se refiere al ciclo, no solo a doce meses.</p>
        <p>El problema es de caja: hay que poner 6 millones antes de recibir el primer euro. Por eso las promotoras se endeudan mucho y sufren cuando el banco deja de prestar o los pisos no se venden.</p>
        <h3>Qué se mira en estas empresas</h3>
        <p>Cuánto suelo tienen, cuánta obra está ya vendida antes de acabarla y cuándo vence la deuda. Un beneficio alto este año puede venir de pisos empezados hace tres.</p>`,
        confusion: 'Un activo puede tardar tres años en venderse y ser corriente, si ese es el ciclo normal del negocio.',
        comprueba: [
          { id: 'df-t3-c21', tipo: 'una', correcta: 0,
            texto: 'Un astillero tarda dos años y medio en construir un barco para venderlo. ¿Dónde está el barco a medio hacer?',
            opciones: ['En existencias, en el activo corriente', 'En inmovilizado, porque pasa de un año', 'En la cuenta de resultados, como gasto', 'En clientes, porque ya está encargado'],
            porque: ['', 'No se fabrica para usarlo, sino para venderlo.', 'Se convierte en gasto cuando se entrega y se vende.', 'Clientes recoge lo que ya se puede cobrar.'],
            explica: '<p>El barco forma parte del ciclo normal del astillero, aunque ese ciclo dure más de un año.</p>' },
          { id: 'df-t3-c22', tipo: 'una', correcta: 0,
            texto: '¿Por qué una promotora suele necesitar más deuda que un supermercado, aunque gane lo mismo?',
            opciones: ['Porque paga mucho antes de cobrar', 'Porque sus gastos no se devengan', 'Porque no puede tener capital propio', 'Porque sus existencias no son un activo'],
            porque: ['', 'El devengo es igual para todas.', 'Lo tiene, pero no suele bastar.', 'Sí lo son: suelen ser su mayor activo.'],
            explica: '<p>El supermercado cobra al momento y paga más tarde. La promotora hace justo lo contrario, durante años.</p>' }] },
      { id: 't3-existencias-paso-3', titulo: 'Lo que ya no se venderá a su precio', montar: DF3.vaciar, html: r`
        <p>Un almacén parado envejece. La ropa pasa de moda y los móviles se quedan antiguos. Si al cierre se espera cobrar menos de lo que costaron, hay que reconocer la pérdida ya, sin esperar a venderlos.</p>
        <p>La regla es la que viste en el Tema 2: se compara el coste con el <b>valor neto realizable</b>, que es el precio esperado menos lo que cueste terminarlos y venderlos.</p>
        <p>La pérdida es de este año porque el valor se ha perdido este año. Esperar a la venta dejaría el balance demasiado alto y pasaría el problema al año siguiente. Es la prudencia puesta en práctica.</p>
        <h3>Ejemplo. Una temporada perdida</h3>
        <p>Una tienda guarda 1.200 bañadores que costaron 14 € cada uno. Espera venderlos a 9 €, con 1 € de gastos por unidad.</p>
        ${GRAF.partido('Los 16.800 € del almacén', [['Se recuperará', 9600, 'a'], ['Deterioro', 7200, 'g']], { u: '€' })}
        <p>Valor neto realizable: 9 − 1 = 8 €. Se pierden 14 − 8 = 6 € por bañador: 1.200 × 6 = 7.200 €. El dinero de la compra ya se había pagado, así que la caja no cambia ahora.</p>`,
        confusion: 'Primero se compara por unidad y después se multiplica: así no se compensan productos que ganan con otros que pierden.',
        comprueba: [
          { id: 'df-t3-c23', tipo: 'num', valor: 2000, unidad: '€', tol: 0.001, calc: () => 500 * Math.max(0, 25 - (24 - 3)),
            texto: 'Hay 500 lámparas que costaron 25 € cada una. Se venderán a 24 €, con 3 € de gastos de venta por unidad. ¿Qué deterioro hay?',
            explica: '<p>Valor neto realizable: 24 − 3 = 21 €. Pérdida por lámpara: 25 − 21 = 4 €. En total, 500 × 4 = 2.000 €.</p>' },
          { id: 'df-t3-c24', tipo: 'una', correcta: 0,
            texto: 'Una empresa reconoce en diciembre un deterioro de existencias de 5.000 €. ¿Qué cambia ese día?',
            opciones: ['Baja el activo y baja el resultado', 'Baja la caja y baja el resultado', 'Sube el pasivo y baja el resultado', 'Baja el activo y sube el pasivo'],
            porque: ['', 'No se paga nada al reconocerlo.', 'No se debe nada a nadie.', 'Falta la pérdida, y no nace ninguna deuda.'],
            explica: '<p>El almacén vale menos y esa pérdida va al resultado. No hay pago ni deuda.</p>' }] }
      ] },
    { id: 't3-clientes', titulo: 'Clientes: vender a crédito y cobrar antes', minutos: 13, bloque: 'Clientes y cobros', fuente: 'Diapositivas T3, pp. 30–40 y 53',
      objetivo: 'Elegir cómo convertir una factura en dinero y saber quién carga con el riesgo de impago.',
      cierre: [
        'Vender a crédito es prestar dinero al cliente.',
        'Descontar adelanta el cobro, pero el riesgo sigue siendo tuyo.',
        'En el factoring sin recurso vendes la factura con su riesgo, y cuesta más.',
        'El confirming lo contrata quien paga; el factoring, quien cobra.'],
      pasos: [
      { id: 't3-clientes-paso-1', titulo: 'Tu cliente se financia contigo', html: r`
        <p>Cuando vendes a 60 días, tu cliente usa la mercancía durante dos meses sin pagarla. Le has prestado dinero, aunque no lo llames préstamo. Por eso Clientes es una inversión de la empresa y necesita financiación.</p>
        <p>La factura se apunta por su importe si vence en menos de un año y no lleva intereses pactados, siempre que la diferencia sea pequeña. Si el plazo es largo, un euro de dentro de tres años vale menos que uno de hoy, y hay que descontarlo.</p>
        <p>El saldo medio de clientes se calcula con las ventas de un día y los días que tardan en pagar:</p>
        <p class="formula"><span>Saldo de clientes = ventas anuales / 365 × días de cobro</span></p>
        <h3>Ejemplo. Vender lo mismo y tener menos en el banco</h3>
        <p>Una imprenta vende 730.000 € al año, es decir, 2.000 € al día. Si pasa de cobrar a 30 días a cobrar a 75, sus clientes le deben mucho más:</p>
        ${GRAF.barras('Dinero prestado a los clientes', [['Cobrando a 30 días', 60000, 'a'], ['Cobrando a 75 días', 150000, 'a']], { u: '€' })}
        <p>Son 90.000 € más que alguien tiene que poner, aunque la imprenta venda y gane lo mismo.</p>`,
        confusion: 'Un cliente que tarda en pagar no cambia el beneficio, pero sí la caja.',
        comprueba: [
          { id: 'df-t3-c25', tipo: 'num', valor: 80000, unidad: '€', tol: 0.001, calc: () => 584000 / 365 * 50,
            texto: 'Una empresa vende 584.000 € al año, todo a crédito, y cobra a 50 días de media. ¿Cuánto le deben sus clientes de media?',
            explica: '<p>Vende 584.000 / 365 = 1.600 € al día. Con 50 días de espera, 1.600 × 50 = 80.000 €.</p>' },
          { id: 'df-t3-c26', tipo: 'una', correcta: 0,
            texto: 'Una empresa da a sus clientes 30 días más para pagar y no vende más por ello. ¿Qué ocurre?',
            opciones: ['Sube el saldo de clientes y baja la caja', 'Baja el beneficio por los días de retraso', 'Sube el pasivo con los proveedores', 'Baja el saldo de clientes y sube la caja'],
            porque: ['', 'El ingreso es el mismo; quizá suban los intereses si pide un préstamo.', 'Los proveedores no cambian por esto.', 'Es al revés: el dinero llega más tarde.'],
            explica: '<p>El dinero sigue siendo de la empresa, pero está en manos de los clientes durante un mes más.</p>' }] },
      { id: 't3-clientes-paso-2', titulo: 'Cobrar antes tiene un precio', montar: DF3.cobrar, html: r`
        <p>Si no puedes esperar al vencimiento, hay tres caminos. Cambian el coste y, sobre todo, <b>quién pierde si el cliente no paga</b>:</p>
        <table><thead><tr><th>Camino</th><th>Cuándo cobras</th><th>Quién asume el impago</th></tr></thead><tbody><tr><td>Esperar, o dar el efecto en gestión de cobro</td><td>Al vencimiento</td><td>Tú</td></tr><tr><td>Descontarlo en el banco</td><td>Hoy</td><td>Tú: devuelves el dinero</td></tr><tr><td>Factoring sin recurso</td><td>Hoy</td><td>Quien compra la factura</td></tr></tbody></table>
        <p>Al <b>descontar</b>, el banco te adelanta el dinero y se queda con unos intereses y una comisión. Es un préstamo apoyado en la factura. Por eso la deuda con el banco sigue en tu pasivo hasta que el cliente paga.</p>
        <p>En el <b>factoring sin recurso</b> vendes la factura. Como el riesgo ya no es tuyo, sale de tu balance. La otra parte cobra más, porque asume ese riesgo.</p>
        <h3>Ejemplo. Una letra de 10.000 € a 90 días</h3>
        <p>El banco cobra un 8 % anual y 50 € de comisión. Los intereses son 10.000 × 0,08 × 90 / 360 = 200 €. Hoy entran 9.750 €.</p>
        ${GRAF.partido('Qué pasa con los 10.000 €', [['Dinero hoy', 9750, 'c'], ['Intereses', 200, 'g'], ['Comisión', 50, 'g']], { u: '€' })}`,
        confusion: 'Descontar una factura no elimina el riesgo de impago: si el cliente falla, el banco te reclama a ti.',
        comprueba: [
          { id: 'df-t3-c27', tipo: 'una', correcta: 0,
            texto: 'Una empresa descuenta en el banco una letra de 6.000 € y el cliente no paga al vencimiento. ¿Quién pierde?',
            opciones: ['La empresa, que debe devolver el dinero al banco', 'El banco, porque ya es dueño de la letra', 'Los dos a medias, según la comisión pagada', 'Nadie, porque el descuento incluye un seguro'],
            porque: ['', 'El banco adelantó dinero, pero puede reclamarlo.', 'La comisión paga el servicio, no reparte la pérdida.', 'El descuento normal no lleva ese seguro.'],
            explica: '<p>El descuento es un adelanto. Mientras el cliente no paga, la empresa responde ante el banco.</p>' },
          { id: 'df-t3-c28', tipo: 'num', valor: 14700, unidad: '€', tol: 0.001, calc: () => 15000 - 15000 * 0.06 * 120 / 360,
            texto: 'Descuentas un efecto de 15.000 € que vence en 120 días al 6 % anual, sin comisión. Usa años de 360 días. ¿Cuánto recibes hoy?',
            explica: '<p>Intereses: 15.000 × 0,06 × 120 / 360 = 300 €. Recibes 15.000 − 300 = 14.700 €.</p>' }] },
      { id: 't3-clientes-paso-3', titulo: 'Factoring y confirming no son lo mismo', montar: DF3.quien, html: r`
        <p>Los dos sirven para adelantar cobros y los ofrecen los bancos, así que se confunden. La diferencia está en <b>quién los contrata</b>.</p>
        <div class="esquema"><div class="tono-a"><b>Factoring</b><strong>Lo pide quien vende</strong><p>Cede sus facturas de clientes para cobrarlas ya.</p></div><div class="tono-p"><b>Confirming</b><strong>Lo pide quien compra</strong><p>Encarga al banco que pague a sus proveedores.</p></div></div>
        <p>En el confirming, el banco avisa al proveedor de que la factura está aceptada. El proveedor elige: espera al vencimiento sin coste o cobra antes con un descuento.</p>
        <p>A quien compra le ahorra trabajo y puede ayudarle a negociar mejores plazos. A quien vende le da seguridad, porque sabe que la factura está reconocida.</p>
        <h3>Ejemplo. Un supermercado y su quesería</h3>
        <p>La quesería entrega una factura de 8.000 € que vence a 60 días. No quiere esperar y pide al banco el cobro anticipado.</p>
        ${GRAF.tiempo('Una factura con confirming', [['Día 0', 'la quesería entrega y el supermercado acepta la factura', '8.000 €', 'x'], ['Día 5', 'la quesería pide el cobro anticipado al banco', '7.900 €', 'c'], ['Día 60', 'el supermercado paga al banco', '8.000 €', 'c']])}
        <p>La quesería cobra 55 días antes y le cuesta 100 €. El supermercado paga en la fecha pactada.</p>`,
        confusion: 'Factoring: mis clientes me pagan antes. Confirming: mis proveedores cobran a través del banco.',
        comprueba: [
          { id: 'df-t3-c29', tipo: 'una', correcta: 0,
            texto: 'Una cadena de tiendas encarga a un banco que gestione los pagos a sus 200 proveedores, que podrán cobrar antes si quieren. ¿Qué ha contratado?',
            opciones: ['Confirming', 'Factoring', 'Descuento de efectos', 'Gestión de cobro'],
            porque: ['', 'Lo contrataría si quisiera cobrar sus propias ventas.', 'Eso adelanta cobros de clientes, no pagos.', 'Sirve para presentar al cobro lo que te deben.'],
            explica: '<p>Se trata de sus pagos y lo contrata la empresa que compra: es confirming.</p>' },
          { id: 'df-t3-c30', tipo: 'una', correcta: 0,
            texto: 'Una empresa vende sus facturas mediante factoring sin recurso. ¿Qué pasa con ellas en su balance?',
            opciones: ['Salen del activo y entra el dinero recibido', 'Siguen en el activo hasta que pague el cliente', 'Pasan al pasivo como deuda con el banco', 'Se convierten en existencias a precio de venta'],
            porque: ['', 'Eso ocurre si la empresa conserva el riesgo.', 'No hay deuda: ha vendido un activo.', 'Una factura nunca es una mercancía.'],
            explica: '<p>Al traspasar el riesgo, la factura deja de ser suya. Cambia un derecho por dinero, y la diferencia es un gasto.</p>' }] }
      ] },

    { id: 't3-insolvencias', titulo: 'Cuando el cliente quizá no pague', minutos: 12, bloque: 'Clientes y cobros', fuente: 'Diapositivas T3, pp. 41–47',
      objetivo: 'Distinguir una duda de cobro de una pérdida segura y saber qué cambia en cada caso.',
      cierre: [
        'Una duda razonable obliga a estimar la pérdida ya, por prudencia.',
        'El deterioro es reversible: si el cliente paga, se corrige.',
        'La pérdida definitiva elimina el crédito.',
        'Registrar un impago baja el resultado, pero no mueve la caja.'],
      pasos: [
      { id: 't3-insolvencias-paso-1', titulo: 'Dudar no es perder', montar: DF3.insolvencia, html: r`
        <p>Si hay señales de que un cliente no va a pagar, dejar su factura por el total sería engañarse. La prudencia pide reconocer la pérdida en cuanto es probable, sin esperar a que sea segura.</p>
        <p>Hay dos situaciones y cada una tiene su cuenta:</p>
        <table><thead><tr><th></th><th>Cobro dudoso</th><th>Pérdida segura</th></tr></thead><tbody><tr><td>Qué se sabe</td><td>Puede que no pague</td><td>Ya no va a pagar</td></tr><tr><td>El crédito</td><td>Pasa a 436 y se corrige con la 490</td><td>Desaparece</td></tr><tr><td>La pérdida</td><td>694, se puede revertir</td><td>650, es definitiva</td></tr></tbody></table>
        <p>Para apuntar un deterioro hacen falta pruebas: un retraso largo, un concurso de acreedores o un juicio. Una corazonada no vale, porque cada persona pondría una cifra distinta.</p>
        <h3>Ejemplo. Un cliente en concurso</h3>
        <p>Debe 9.000 € y, según el administrador, se cobrará un tercio. Se reconoce una pérdida de 6.000 €.</p>
        ${GRAF.partido('El crédito de 9.000 €', [['Se espera cobrar', 3000, 'a'], ['Deterioro', 6000, 'g']], { u: '€' })}`,
        confusion: 'Pasar un crédito a dudoso cobro solo cambia su nombre. La pérdida aparece cuando se registra el deterioro.',
        comprueba: [
          { id: 'df-t3-c31', tipo: 'una', correcta: 0,
            texto: 'Un juzgado confirma que un cliente ha cerrado y no pagará nada de los 4.000 € que debe. No había deterioro previo. ¿Qué se registra?',
            opciones: ['Una pérdida definitiva y la baja del crédito', 'Un deterioro reversible y el crédito a dudoso', 'Una provisión de 4.000 € en el pasivo', 'Nada, hasta que acabe el ejercicio siguiente'],
            porque: ['', 'Ya no hay duda: el importe está perdido.', 'La empresa no debe nada: es a ella a quien deben.', 'La pérdida es segura hoy.'],
            explica: '<p>El crédito ya no vale nada. Sale del activo y la pérdida, de 4.000 €, va al resultado.</p>' },
          { id: 'df-t3-c32', tipo: 'num', valor: 7000, unidad: '€', tol: 0.001, calc: () => 28000 * (1 - 0.75),
            texto: 'Un cliente debe 28.000 €. Hay pruebas de que solo se cobrará el 25 %. ¿Con qué valor neto queda el crédito en el activo?',
            explica: '<p>Se espera cobrar 28.000 × 0,25 = 7.000 €. El deterioro es el resto: 21.000 €.</p>' }] },
      { id: 't3-insolvencias-paso-2', titulo: 'Si al final paga, se corrige', html: r`
        <p>Una estimación puede fallar. Si el cliente paga más de lo esperado, la parte de pérdida que sobraba vuelve al resultado como ingreso. No es una venta nueva: solo deshace una pérdida que ya se había contado.</p>
        <p>Para no liarte, compara siempre lo que entra con el valor neto que quedaba en el balance:</p>
        <p class="formula"><span>Efecto en el resultado = lo cobrado − valor neto del crédito</span></p>
        <h3>Ejemplo. Tres finales para la misma factura</h3>
        <p>Una factura de 5.000 € tenía un deterioro de 3.000 €. Su valor neto es 2.000 €.</p>
        <table><thead><tr><th>El cliente paga</th><th>Caja</th><th>Resultado de este año</th></tr></thead><tbody><tr><td>5.000&nbsp;€</td><td>+5.000&nbsp;€</td><td>+3.000&nbsp;€</td></tr><tr><td>2.000&nbsp;€</td><td>+2.000&nbsp;€</td><td>0&nbsp;€</td></tr><tr><td>0&nbsp;€</td><td>0&nbsp;€</td><td>−2.000&nbsp;€</td></tr></tbody></table>
        <p>Suma los dos años y verás que todo cuadra. Si no paga nada, la pérdida total es 3.000 + 2.000 = 5.000 €, justo el importe de la factura.</p>`,
        confusion: 'El dinero que entra no es todo ingreso: una parte solo cancela el crédito que quedaba.',
        comprueba: [
          { id: 'df-t3-c33', tipo: 'num', valor: 1500, unidad: '€', tol: 0.001, calc: () => 5500 - (8000 - 4000),
            texto: 'Un crédito de 8.000 € tenía un deterioro de 4.000 €. El cliente acaba pagando 5.500 € y el resto se da por perdido. ¿Qué efecto tiene en el resultado de este año?',
            explica: '<p>El valor neto era 4.000 €. Entran 5.500 €: el resultado mejora 5.500 − 4.000 = 1.500 €.</p>' },
          { id: 'df-t3-c34', tipo: 'una', correcta: 0,
            texto: 'El año pasado se deterioró entero un crédito de 2.000 €. Este año el cliente paga los 2.000 €. ¿Qué ocurre este año?',
            opciones: ['Sube la caja y mejora el resultado', 'Sube la caja y el resultado no cambia', 'Sube la caja y aumentan las ventas', 'Se corrige el resultado del año pasado'],
            porque: ['', 'El crédito valía cero en el balance, así que hay una mejora.', 'La venta ya se contó cuando se hizo.', 'Un cambio de estimación se lleva al año en que ocurre.'],
            explica: '<p>Se revierte la pérdida que se había estimado: entran 2.000 € por un crédito que valía 0 € en libros.</p>' }] },
      { id: 't3-insolvencias-paso-3', titulo: 'Muchos clientes pequeños', montar: DF3.tramos, html: r`
        <p>Con cinco clientes grandes se estudia cada uno. Con cinco mil, no se puede. Entonces se agrupan las facturas por antigüedad y se aplica a cada grupo un porcentaje sacado de la experiencia.</p>
        <p>La idea es sencilla: cuanto más tarde alguien en pagar, menos probable es que pague. Una factura sin vencer casi siempre se cobra; una que lleva un año vencida, casi nunca.</p>
        <h3>Ejemplo. Una distribuidora</h3>
        <table><thead><tr><th>Facturas</th><th>Importe</th><th>Pérdida esperada</th><th>Deterioro</th></tr></thead><tbody><tr><td>Sin vencer</td><td>80.000&nbsp;€</td><td>1 %</td><td>800&nbsp;€</td></tr><tr><td>Hasta 90 días tarde</td><td>15.000&nbsp;€</td><td>12 %</td><td>1.800&nbsp;€</td></tr><tr><td>Más de 90 días tarde</td><td>5.000&nbsp;€</td><td>60 %</td><td>3.000&nbsp;€</td></tr></tbody></table>
        <p>Hacen falta 5.600 € de deterioro. Si el año anterior ya había 4.000 €, el gasto nuevo es solo la diferencia: 1.600 €.</p>
        ${GRAF.barras('Deterioro de la distribuidora', [['Ya registrado', 4000, 'x'], ['Gasto de este año', 1600, 'g'], ['Total necesario', 5600, 'x']], { u: '€' })}`,
        confusion: 'Lo que calculas es el deterioro total que hace falta, no el gasto del año: resta lo que ya había.',
        comprueba: [
          { id: 'df-t3-c35', tipo: 'num', valor: 1900, unidad: '€', tol: 0.001, calc: () => 0.02 * 50000 + 0.3 * 8000 - 1500,
            texto: 'Hay 50.000 € sin vencer, con una pérdida esperada del 2 %, y 8.000 € vencidos, con el 30 %. Ya había un deterioro de 1.500 €. ¿Qué gasto se reconoce este año?',
            explica: '<p>Deterioro necesario: 1.000 + 2.400 = 3.400 €. Como ya había 1.500 €, el gasto es 1.900 €.</p>' },
          { id: 'df-t3-c36', tipo: 'una', correcta: 0,
            texto: 'El deterioro necesario baja de 9.000 a 6.500 € porque han pagado varios clientes atrasados. ¿Qué efecto tiene en el resultado?',
            opciones: ['Mejora 2.500 €', 'Empeora 6.500 €', 'Empeora 2.500 €', 'No cambia, porque es una estimación'],
            porque: ['', 'Ese es el total necesario, y ya estaba reconocido.', 'El signo es el contrario: sobra deterioro.', 'Las estimaciones también se llevan al resultado.'],
            explica: '<p>Sobraban 9.000 − 6.500 = 2.500 € de pérdidas ya reconocidas. Se revierten y mejoran el resultado.</p>' }] }
      ] },

    { id: 't3-caja', titulo: '¿Cuánta caja hace falta?', minutos: 10, bloque: 'Tesorería', fuente: 'Diapositivas T3, pp. 31 y 49–55',
      objetivo: 'Valorar si una empresa tiene poca caja, la justa o demasiada.',
      cierre: [
        'La caja da seguridad, pero renta poco.',
        'La cantidad adecuada depende de lo seguros que sean los cobros.',
        'La deuda neta descuenta la caja de la deuda financiera.',
        'El dinero que sobra se invierte a corto plazo, devuelve deuda o vuelve a los socios.'],
      pasos: [
      { id: 't3-caja-paso-1', titulo: 'Seguridad contra rentabilidad', montar: DF3.colchon, html: r`
        <p>Tener dinero en el banco permite pagar a tiempo, aguantar un mal mes y aprovechar una oportunidad. Pero ese dinero parado casi no gana nada, y los socios esperan más de lo que han invertido.</p>
        <div class="esquema"><div class="tono-g"><b>Muy poca</b><strong>Riesgo de no pagar</strong><p>Un cobro que se retrasa deja las nóminas sin fondos.</p></div><div class="tono-c"><b>La justa</b><strong>Cubre los pagos y un susto</strong><p>Depende de cada negocio.</p></div><div class="tono-x"><b>Demasiada</b><strong>Dinero sin trabajar</strong><p>Renta menos que el propio negocio.</p></div></div>
        <p>¿Cuánta es la justa? Menos si los cobros son diarios y seguros, como en una panadería. Más si dependen de pocos clientes o de una temporada, como en una estación de esquí.</p>
        <h3>Ejemplo. Dos empresas con 90.000 € en el banco</h3>
        <p>La primera paga 30.000 € al mes: aguanta tres meses sin cobrar. La segunda paga 180.000 € al mes: aguanta dos semanas. La misma cifra es cómoda para una y peligrosa para la otra.</p>
        ${GRAF.barras('Días que cubre la misma caja', [['Primera empresa', 90, 'c', '90 días'], ['Segunda empresa', 15, 'c', '15 días']])}`,
        confusion: 'La caja se juzga comparándola con los pagos, no por su tamaño.',
        comprueba: [
          { id: 'df-t3-c37', tipo: 'num', valor: 48, unidad: 'días', tolAbs: 0.5, calc: () => 40000 / 25000 * 30,
            texto: 'Una empresa tiene 40.000 € en caja y paga 25.000 € al mes. ¿Cuántos días podría pagar sin cobrar nada? Usa meses de 30 días.',
            explica: '<p>40.000 / 25.000 = 1,6 meses, que son 1,6 × 30 = 48 días.</p>' },
          { id: 'df-t3-c38', tipo: 'una', correcta: 0,
            texto: '¿Qué empresa necesita un colchón de caja más grande en relación con sus pagos?',
            opciones: ['Una que vive de tres clientes que pagan a 90 días', 'Un supermercado que cobra con tarjeta', 'Una cafetería de una estación de tren', 'Un gimnasio que cobra cada cuota por adelantado'],
            porque: ['', 'Cobra cada día de muchos clientes.', 'Cobra al momento.', 'Recibe el dinero antes de dar el servicio.'],
            explica: '<p>Con tres clientes, el retraso de uno solo deja un hueco enorme. Cuanto menos seguros son los cobros, más colchón hace falta.</p>' }] },
      { id: 't3-caja-paso-2', titulo: 'Deuda neta: lo que queda tras usar la caja', montar: DF3.deudaNeta, html: r`
        <p>Una empresa puede deber mucho y tener mucho dinero a la vez. Para verlo de un golpe se resta la caja a la deuda financiera:</p>
        <p class="formula"><span>Deuda neta = deuda financiera − caja e inversiones a corto plazo</span></p>
        <p>Si sale negativa, se dice que tiene <b>caja neta</b>: podría pagar toda su deuda y aún le sobraría.</p>
        <p>Cada sector tiene su costumbre. Una cadena de moda que cobra al contado suele tener caja neta. Una compañía de telecomunicaciones, con redes muy caras, suele tener mucha deuda. Ninguna de las dos está mal solo por eso.</p>
        <h3>Ejemplo. Dos deudas iguales</h3>
        <p>Dos empresas deben 400.000 € a los bancos. Una tiene 50.000 € en caja y la otra, 460.000 €.</p>
        <table><thead><tr><th></th><th>Primera</th><th>Segunda</th></tr></thead><tbody><tr><td>Deuda financiera</td><td>400.000&nbsp;€</td><td>400.000&nbsp;€</td></tr><tr><td>Caja</td><td>50.000&nbsp;€</td><td>460.000&nbsp;€</td></tr><tr><td>Deuda neta</td><td>350.000&nbsp;€</td><td>−60.000&nbsp;€</td></tr></tbody></table>`,
        confusion: 'La deuda neta usa la deuda financiera. Los proveedores no se incluyen, porque no cobran intereses.',
        comprueba: [
          { id: 'df-t3-c39', tipo: 'num', valor: 410000, unidad: '€', tol: 0.001, calc: () => 520000 + 60000 - 170000,
            texto: 'Una empresa debe 520.000 € a bancos a largo plazo, 60.000 € a bancos a corto y 90.000 € a proveedores. Tiene 170.000 € en caja. ¿Cuál es su deuda neta?',
            explica: '<p>Deuda financiera: 520.000 + 60.000 = 580.000 €. Menos la caja: 410.000 €. Los proveedores quedan fuera.</p>' },
          { id: 'df-t3-c40', tipo: 'una', correcta: 0,
            texto: 'Una empresa usa 100.000 € de su caja para devolver un préstamo. ¿Qué pasa con su deuda neta?',
            opciones: ['No cambia', 'Baja 100.000 €', 'Sube 100.000 €', 'Pasa a ser caja neta'],
            porque: ['', 'Baja la deuda, pero también la caja que se le resta.', 'La deuda no aumenta al devolverla.', 'Eso solo ocurre si la caja supera a la deuda.'],
            explica: '<p>Bajan a la vez la deuda y la caja. La diferencia entre ambas se queda igual.</p>' }] },
      { id: 't3-caja-paso-3', titulo: 'Qué hacer cuando sobra dinero', html: r`
        <p>El dinero da vueltas: se paga a los proveedores, se vende, se cobra y vuelve a empezar. Si tras cubrir los pagos y el colchón queda un sobrante, hay que decidir qué hacer con él.</p>
        <div class="esquema"><div class="tono-c"><b>Lo necesitaré pronto</b><strong>Inversión a corto</strong><p>Fácil de vender y con poco riesgo.</p></div><div class="tono-p"><b>Tengo deuda cara</b><strong>Devolverla</strong><p>Se ahorran los intereses.</p></div><div class="tono-n"><b>Nada mejor que hacer</b><strong>Repartirlo</strong><p>Un dividendo o una recompra de acciones.</p></div></div>
        <p>Antes de repartir, la empresa mira si tiene proyectos que ganen más de lo que cuesta financiarlos. Si los tiene, lo lógico es invertir.</p>
        <h3>Ejemplo. ¿Depósito o préstamo?</h3>
        <p>A una empresa le sobran 50.000 € durante un año. El depósito da un 2 % y su préstamo cuesta un 7 %.</p>
        ${GRAF.barras('Qué consigue en un año', [['Con el depósito', 1000, 'n'], ['Devolviendo deuda', 3500, 'n']], { u: '€' })}
        <p>Devolver deuda le ahorra 3.500 €; el depósito le da 1.000 €. Pero si va a necesitar ese dinero en marzo, el préstamo ya devuelto no lo recupera. También cuenta poder usarlo a tiempo.</p>`,
        confusion: 'Lo que más renta no siempre conviene: una inversión que no puedes vender no paga las nóminas.',
        comprueba: [
          { id: 'df-t3-c41', tipo: 'una', correcta: 0,
            texto: 'Una heladería tiene mucho dinero en septiembre y lo necesitará en marzo para comprar material. ¿Dónde lo guarda mejor?',
            opciones: ['En una inversión segura a seis meses', 'En acciones de una empresa que empieza', 'En un local para alquilarlo', 'En un dividendo para los socios'],
            porque: ['', 'Podrían valer mucho menos en marzo.', 'No podrá convertirlo en dinero a tiempo.', 'En marzo tendría que pedir prestado.'],
            explica: '<p>El dinero tiene fecha de uso. Importa más tenerlo en marzo que ganar un poco más.</p>' },
          { id: 'df-t3-c42', tipo: 'num', valor: 3200, unidad: '€', tol: 0.001, calc: () => 80000 * (0.055 - 0.015),
            texto: 'Sobran 80.000 € durante un año. Un depósito da el 1,5 % y devolver un préstamo ahorra el 5,5 %. ¿Cuánto más se gana devolviendo el préstamo? No cuentes impuestos.',
            explica: '<p>La diferencia de tipos es 5,5 − 1,5 = 4 %. Sobre 80.000 €, son 3.200 €.</p>' }] }
      ] },

    { id: 't3-patrimonio', titulo: 'Capital, reservas y dividendos', minutos: 13, bloque: 'Balance y patrimonio', fuente: 'Diapositivas T3, pp. 59–64',
      objetivo: 'Seguir el dinero de los socios: lo que aportan, lo que dejan en la empresa y lo que cobran.',
      cierre: [
        'Capital es el número de acciones por su valor nominal; lo que se paga de más es la prima.',
        'Las reservas son beneficios que no se han repartido, no dinero guardado.',
        'La reserva legal recibe el 10 % del beneficio hasta llegar al 20 % del capital.',
        'Aprobar un dividendo baja el patrimonio neto; pagarlo baja la caja.'],
      pasos: [
      { id: 't3-patrimonio-paso-1', titulo: 'Lo que ponen los socios', montar: DF3.ampliacion, html: r`
        <p>El capital social se divide en acciones y cada una tiene un <b>valor nominal</b>, que es solo el que figura en los estatutos:</p>
        <p class="formula"><span>Capital social = número de acciones × valor nominal</span></p>
        <p>Cuando una empresa ya vale más que su capital, los socios nuevos pagan por encima del nominal. Ese exceso es la <b>prima de emisión</b>. Sin ella, quien llega se llevaría gratis parte de lo que ya habían ganado los demás.</p>
        <p>Una acción da derecho a votar, a cobrar dividendos si se reparten, a comprar antes que otros las acciones nuevas y a recibir información. A cambio, el socio puede perder lo que puso, pero no responde de las deudas con su casa ni con sus ahorros.</p>
        <h3>Ejemplo. Una ampliación</h3>
        <p>Una empresa emite 5.000 acciones de 1 € de nominal a 8 € cada una. Entran 40.000 €.</p>
        ${GRAF.partido('Los 40.000 € en el patrimonio neto', [['Capital', 5000, 'n'], ['Prima de emisión', 35000, 'n']], { u: '€' })}`,
        confusion: 'Hay tres valores distintos de una acción: el nominal, el contable y el que se paga en el mercado.',
        comprueba: [
          { id: 'df-t3-c43', tipo: 'num', valor: 54000, unidad: '€', tol: 0.001, calc: () => 6000 * (14 - 5),
            texto: 'Se emiten 6.000 acciones de 5 € de nominal a un precio de 14 €. ¿Cuánto aumenta la prima de emisión?',
            explica: '<p>La prima por acción es 14 − 5 = 9 €. En total, 6.000 × 9 = 54.000 €. El capital sube 30.000 €.</p>' },
          { id: 'df-t3-c44', tipo: 'una', correcta: 0,
            texto: 'Una sociedad anónima quiebra y debe 300.000 € que no puede pagar. ¿Qué arriesga un accionista normal?',
            opciones: ['Lo que invirtió en sus acciones', 'Su parte de los 300.000 € de deuda', 'Todo su patrimonio personal', 'Los dividendos cobrados en toda su vida'],
            porque: ['', 'Los socios no pagan las deudas de la sociedad.', 'La responsabilidad está limitada a lo aportado.', 'Los dividendos bien repartidos no se devuelven.'],
            explica: '<p>La sociedad responde con sus bienes. Quien tiene acciones puede perder su inversión, y nada más.</p>' }] },
      { id: 't3-patrimonio-paso-2', titulo: 'Reservas: beneficios que se quedan', montar: DF3.legal, html: r`
        <p>Al cerrar el año, la junta de socios decide qué hacer con el beneficio. Una parte se reparte y otra se queda en la empresa como <b>reservas</b>.</p>
        <p>La ley obliga a una de ellas. La <b>reserva legal</b> recibe el 10 % del beneficio hasta que alcanza el 20 % del capital social. Sirve de colchón: protege a quienes han prestado dinero a la empresa.</p>
        <table><thead><tr><th>Reserva</th><th>Quién la decide</th></tr></thead><tbody><tr><td>Legal</td><td>La ley</td></tr><tr><td>Estatutaria</td><td>Los estatutos de la empresa</td></tr><tr><td>Voluntaria</td><td>La junta de socios</td></tr></tbody></table>
        <h3>Ejemplo. Casi en el tope</h3>
        <p>Una empresa tiene un capital de 200.000 € y una reserva legal de 37.000 €. Gana 60.000 €. El 10 % serían 6.000 €, pero el tope es 40.000 € y solo faltan 3.000 €.</p>
        ${GRAF.partido('Reparto de los 60.000 €', [['Reserva legal', 3000, 'n'], ['Queda para decidir', 57000, 'n']], { u: '€' })}`,
        confusion: 'Las reservas no son una hucha: ese dinero puede estar ya en una máquina o en el almacén.',
        comprueba: [
          { id: 'df-t3-c45', tipo: 'num', valor: 9000, unidad: '€', tol: 0.001, calc: () => Math.min(0.1 * 90000, 0.2 * 150000 - 12000),
            texto: 'Una empresa gana 90.000 €. Su capital es 150.000 € y ya tiene 12.000 € de reserva legal. ¿Cuánto debe llevar a la reserva legal este año?',
            explica: '<p>El 10 % del beneficio son 9.000 €. El tope es el 20 % de 150.000 = 30.000 €, y faltan 18.000 €. Se dotan los 9.000 €.</p>' },
          { id: 'df-t3-c46', tipo: 'una', correcta: 0,
            texto: 'Una empresa tiene 500.000 € de reservas y solo 8.000 € en el banco. ¿Es posible?',
            opciones: ['Sí: esos beneficios se han invertido en otros activos', 'No: las reservas tienen que estar en el banco', 'Sí, pero entonces ha tenido pérdidas', 'No: habría que devolver las reservas a los socios'],
            porque: ['', 'Las reservas dicen de dónde salió la financiación, no dónde está.', 'Las reservas vienen de beneficios.', 'Los socios pueden dejarlas en la empresa.'],
            explica: '<p>Las reservas están en el lado de la financiación. En qué se ha usado ese dinero se ve en el activo.</p>' }] },
      { id: 't3-patrimonio-paso-3', titulo: 'Dividendos, acciones propias y subvenciones', montar: DF3.movPN, html: r`
        <p>Un dividendo tiene dos fechas. Cuando la junta lo <b>aprueba</b>, el patrimonio neto baja y nace una deuda con los socios. Cuando se <b>paga</b>, sale el dinero y desaparece esa deuda.</p>
        <p>Si se paga antes de acabar el año, es un dividendo a cuenta: un adelanto del beneficio que se espera. Resta en el patrimonio neto.</p>
        <p>Otra manera de devolver dinero es comprar acciones propias. La empresa no se convierte en dueña de una inversión: deshace parte de lo que aportaron los socios. Por eso las acciones propias restan en el patrimonio neto.</p>
        <p>Una subvención para comprar una máquina entra primero en el patrimonio neto. Después pasa a ingresos al mismo ritmo que se amortiza la máquina, para que el gasto y la ayuda coincidan en el tiempo.</p>
        <h3>Ejemplo. Una ayuda para un invernadero</h3>
        <p>Cuesta 100.000 €, dura 10 años y recibe 40.000 € de subvención. Cada año hay 10.000 € de amortización y 4.000 € de ingreso.</p>
        ${GRAF.cascada('Efecto de cada año en el resultado', [['Subvención', 4000], ['Amortización', -10000], ['Efecto neto', 0, 'total']], { u: '€', total: 'g' })}`,
        confusion: 'El dividendo no es un gasto: el beneficio ya estaba calculado cuando se reparte.',
        comprueba: [
          { id: 'df-t3-c47', tipo: 'una', correcta: 0,
            texto: 'La junta aprueba en junio un dividendo que se pagará en septiembre. ¿Qué pasa en junio?',
            opciones: ['Baja el patrimonio neto y sube el pasivo', 'Baja la caja y baja el patrimonio neto', 'Sube el gasto y sube el pasivo', 'No cambia nada hasta septiembre'],
            porque: ['', 'La caja baja al pagar, en septiembre.', 'Repartir beneficio no es un gasto.', 'La deuda con los socios nace al aprobarlo.'],
            explica: '<p>Los socios ya tienen derecho a cobrarlo. Lo que era suyo como dueños pasa a ser una deuda de la empresa.</p>' },
          { id: 'df-t3-c48', tipo: 'num', valor: 337000, unidad: '€', tol: 0.001, calc: () => 280000 + 70000 - 25000 + 30000 - 18000,
            texto: 'El patrimonio neto empieza en 280.000 €. En el año se ganan 70.000 €, se aprueba un dividendo de 25.000 €, los socios aportan 30.000 € y se recompran acciones propias por 18.000 €. ¿Cuánto queda?',
            explica: '<p>280.000 + 70.000 − 25.000 + 30.000 − 18.000 = 337.000 €.</p>' }] }
      ] },
    { id: 't3-pasivo', titulo: 'Deudas que nacen solas y deudas que se piden', minutos: 12, bloque: 'Pasivo y deuda', fuente: 'Diapositivas T3, pp. 66–78',
      objetivo: 'Clasificar el pasivo por su origen y entender por qué el IVA está en el balance.',
      cierre: [
        'La financiación espontánea nace de trabajar: proveedores, nóminas, Hacienda.',
        'La negociada se pide, tiene fecha y cobra intereses.',
        'Pagar más tarde financia, pero gasta confianza.',
        'El IVA que cobras no es tuyo: es una deuda con Hacienda desde que facturas.'],
      pasos: [
      { id: 't3-pasivo-paso-1', titulo: 'Dos orígenes muy distintos', html: r`
        <p>Las deudas se pueden ordenar por plazo, que es lo que hace el balance. Pero para dirigir una empresa importa también <b>cómo nacen</b>:</p>
        <div class="esquema"><div class="tono-p"><b>Espontánea</b><strong>Nace al trabajar</strong><p>Proveedores, salarios, impuestos y Seguridad Social pendientes. Normalmente no cobra intereses.</p></div><div class="tono-p"><b>Negociada</b><strong>Hay que pedirla</strong><p>Préstamos, pólizas de crédito, arrendamientos financieros. Tiene intereses y vencimientos pactados.</p></div></div>
        <p>La espontánea crece sola cuando creces: si compras el doble, tus proveedores te financian el doble. La negociada no llega si nadie la pide, y el banco puede decir que no.</p>
        <p>Dentro de la espontánea, <b>proveedores</b> son los que venden lo que tú revendes o transformas. <b>Acreedores</b> son los que prestan otros servicios, como la luz o la asesoría.</p>
        <h3>Ejemplo. El pasivo corriente de un vivero</h3>
        <p>Debe 56.000 € que vencen este año. Fíjate en qué deudas aparecieron solas y cuál tuvo que pedir:</p>
        ${GRAF.partido('56.000 € que vencen en menos de un año', [['Proveedores de plantas', 24000, 'p'], ['Acreedores por servicios', 6000, 'p'], ['Hacienda y Seguridad Social', 9000, 'p'], ['Póliza del banco', 17000, 'p']], { u: '€' })}
        <p>Son espontáneos 24.000 + 6.000 + 9.000 = 39.000 €. Los 17.000 € de la póliza son negociados. Más adelante verás que esta separación es la clave para calcular las necesidades operativas.</p>`,
        confusion: 'Una deuda a corto plazo no es siempre espontánea: la póliza del banco vence pronto, pero hubo que pedirla.',
        comprueba: [
          { id: 'df-t3-c49', tipo: 'varias', correcta: [0, 1, 2],
            texto: '¿Qué deudas son financiación espontánea? Marca todas.',
            opciones: ['Las nóminas de este mes, aún sin pagar', 'La factura de un proveedor de harina', 'Las cuotas pendientes a la Seguridad Social', 'El saldo dispuesto de una póliza de crédito'],
            porque: ['', '', '', 'Se negoció con el banco y cobra intereses.'],
            explica: '<p>Las tres primeras aparecen por trabajar, sin pedir un préstamo. La póliza es una deuda negociada, aunque venza pronto.</p>' },
          { id: 'df-t3-c50', tipo: 'una', correcta: 0,
            texto: 'Una pastelería debe 900 € a su proveedor de harina y 300 € a la gestoría. ¿Cómo se llaman estas deudas?',
            opciones: ['Proveedores la primera y acreedores la segunda', 'Acreedores la primera y proveedores la segunda', 'Proveedores las dos', 'Deudas financieras las dos'],
            porque: ['', 'Está al revés: la harina se transforma en lo que se vende.', 'La gestoría presta un servicio, no vende mercancía.', 'Ninguna procede de un banco ni cobra intereses.'],
            explica: '<p>La harina entra en los pasteles, así que es un proveedor. La gestoría da un servicio: es un acreedor.</p>' }] },
      { id: 't3-pasivo-paso-2', titulo: 'El proveedor también es un prestamista', montar: DF3.espontanea, html: r`
        <p>Mientras no pagas una factura, usas el dinero de tu proveedor. El saldo medio se calcula igual que el de clientes, pero con las compras:</p>
        <p class="formula"><span>Saldo de proveedores = compras anuales / 365 × días de pago</span></p>
        <p>Parece gratis, pero a veces no lo es. Si el proveedor ofrece un descuento por pagar pronto y no lo aprovechas, estás pagando por esperar.</p>
        <h3>Ejemplo. Renunciar a un 2 %</h3>
        <p>Una factura de 1.000 € se puede pagar hoy por 980 € o dentro de 30 días por 1.000 €. Esperar cuesta 20 € por usar 980 € durante 30 días.</p>
        ${GRAF.tiempo('Las dos opciones', [['Hoy', 'pagar con descuento', '980 €', 'c'], ['Día 30', 'pagar todo', '1.000 €', 'c']])}
        <p>En un mes es un 20 / 980 = 2,04 %. En un año, con doce meses así, pasa del 24 %. Casi cualquier póliza de crédito sale más barata.</p>`,
        confusion: 'Que una deuda no cobre intereses no significa que aplazarla sea gratis: mira el descuento que pierdes.',
        comprueba: [
          { id: 'df-t3-c51', tipo: 'num', valor: 36000, unidad: '€', tol: 0.001, calc: () => 292000 / 365 * 45,
            texto: 'Una empresa compra 292.000 € al año y paga a 45 días. ¿Qué saldo medio tiene con sus proveedores?',
            explica: '<p>Compra 292.000 / 365 = 800 € al día. Con 45 días, 800 × 45 = 36.000 €.</p>' },
          { id: 'df-t3-c52', tipo: 'una', correcta: 0,
            texto: 'Un proveedor ofrece un 3 % de descuento por pagar 30 días antes. Tu póliza de crédito cuesta un 6 % anual. ¿Qué conviene?',
            opciones: ['Usar la póliza y pagar pronto', 'Esperar, porque el 6 % es más que el 3 %', 'Esperar, porque el proveedor no cobra intereses', 'Da igual, porque el importe es el mismo'],
            porque: ['', 'El 3 % es por un mes y el 6 % es por un año entero.', 'Perder el descuento es un coste.', 'Pagar pronto cuesta un 3 % menos.'],
            explica: '<p>Un mes de póliza cuesta alrededor del 0,5 %. A cambio te ahorras un 3 %.</p>' }] },
      { id: 't3-pasivo-paso-3', titulo: 'El IVA pasa por tus manos, pero no es tuyo', montar: DF3.iva, html: r`
        <p>La empresa hace de recaudadora. Cobra IVA en sus ventas (<b>repercutido</b>) y lo paga en sus compras (<b>soportado</b>). A Hacienda le entrega la diferencia:</p>
        <p class="formula"><span>IVA a ingresar = IVA repercutido − IVA soportado deducible</span></p>
        <p>Por eso el IVA de las ventas no es un ingreso ni el de las compras, un gasto. Son una deuda y un derecho con Hacienda. El beneficio se calcula con los importes sin IVA.</p>
        <p>Lo delicado es la fecha. Con carácter general, el IVA se declara al facturar, <b>aunque el cliente todavía no haya pagado</b>. Una empresa que cobra tarde adelanta ese dinero a Hacienda.</p>
        <h3>Ejemplo. Una factura que se cobra tarde</h3>
        <p>Un taller factura 10.000 € más un 21 % de IVA. El cliente pagará en seis meses, pero el IVA se liquida antes.</p>
        ${GRAF.tiempo('Los 12.100 € de la factura', [['Marzo', 'factura: ingreso de 10.000 € y deuda de IVA', '12.100 €', 'a'], ['Abril', 'ingresa el IVA en Hacienda', '−2.100 €', 'c'], ['Septiembre', 'cobra al cliente', '+12.100 €', 'c']])}
        <p>Entre abril y septiembre el taller ha puesto 2.100 € de su bolsillo. Algunas empresas pequeñas pueden acogerse a un régimen que retrasa el IVA hasta el cobro.</p>`,
        confusion: 'Para saber lo que gana la empresa, quita siempre el IVA de las ventas y de las compras.',
        comprueba: [
          { id: 'df-t3-c53', tipo: 'num', valor: 6300, unidad: '€', tol: 0.001, calc: () => 0.21 * 80000 - 0.21 * 50000,
            texto: 'En un trimestre se facturan 80.000 € y se compra por 50.000 €, todo sin IVA y al 21 %. ¿Cuánto hay que ingresar en Hacienda?',
            explica: '<p>Repercutido: 16.800 €. Soportado: 10.500 €. Diferencia: 6.300 €.</p>' },
          { id: 'df-t3-c54', tipo: 'num', valor: 250, unidad: '€', tol: 0.001, calc: () => 302.5 / 1.21,
            texto: 'Un cliente paga 302,50 € por una silla, con un 21 % de IVA incluido. ¿Qué ingreso apunta la tienda?',
            explica: '<p>El precio con IVA es 1,21 veces la base: 302,50 / 1,21 = 250 €. Los 52,50 € restantes son una deuda con Hacienda.</p>' }] }
      ] },

    { id: 't3-provisiones', titulo: 'Provisiones y contingencias', minutos: 12, bloque: 'Pasivo y deuda', fuente: 'Diapositivas T3, pp. 80–86',
      objetivo: 'Decidir si un problema futuro va al pasivo, a la memoria o a ningún sitio.',
      cierre: [
        'Provisión: obligación de hoy, pago probable e importe que se puede estimar.',
        'Si falta una condición, es una contingencia y se explica en la memoria.',
        'La provisión se lleva al resultado cuando nace el problema, no cuando se paga.',
        'Si el pago está lejos, se apunta su valor actual.'],
      pasos: [
      { id: 't3-provisiones-paso-1', titulo: 'Tres preguntas en orden', montar: DF3.arbol, html: r`
        <p>Un juicio, una garantía o un suelo contaminado pueden costar dinero en el futuro, pero nadie sabe cuánto ni cuándo. Para decidir qué hacer hoy se responden tres preguntas:</p>
        <ol><li>¿Hay ya una obligación por algo que ha pasado?</li><li>¿Es probable que haya que pagar?</li><li>¿Se puede estimar el importe con fiabilidad?</li></ol>
        <p>Con tres síes, hay una <b>provisión</b>: un pasivo y un gasto. Si la obligación es solo posible o no se puede estimar, es una <b>contingencia</b>: se explica en la memoria, pero no toca las cifras.</p>
        <div class="esquema"><div class="tono-p"><b>Provisión</b><strong>En el pasivo</strong><p>Cambia el resultado de este año.</p></div><div class="tono-x"><b>Contingencia</b><strong>En la memoria</strong><p>Se avisa, sin cambiar ninguna cifra.</p></div></div>
        <h3>Ejemplo. Dos demandas en el mismo hotel</h3>
        <p>Una persona se cayó en la piscina en julio. El abogado cree probable una indemnización de unos 12.000 €: hay provisión. Otra pide 200.000 € por ruido y el abogado cree que no ganará: basta con explicarlo si la posibilidad no es remota.</p>`,
        confusion: 'La provisión tiene importe o fecha inciertos, pero la obligación ya existe. En la contingencia, ni eso está claro.',
        comprueba: [
          { id: 'df-t3-c55', tipo: 'una', correcta: 0,
            texto: 'Una fábrica ha contaminado un río este año. Es probable que tenga que pagar la limpieza, pero todavía no puede estimar cuánto costará. ¿Qué hace?',
            opciones: ['Lo explica en la memoria', 'Dota una provisión con la cifra más alta', 'No dice nada hasta que haya sentencia', 'Lo apunta como una deuda con proveedores'],
            porque: ['', 'Sin una estimación fiable no se puede reconocer el pasivo.', 'Quien lee las cuentas tiene que saber que existe el problema.', 'No es una compra de mercancía.'],
            explica: '<p>Falta la tercera condición. En cuanto pueda estimar el importe, dotará la provisión.</p>' },
          { id: 'df-t3-c56', tipo: 'una', correcta: 0,
            texto: '¿En cuál de estos casos se dota una provisión?',
            opciones: ['Garantías de aparatos ya vendidos que habrá que reparar', 'Una reforma de la oficina prevista para el año que viene', 'Las pérdidas que se esperan en los próximos dos años', 'La compra de un camión decidida en diciembre'],
            porque: ['', 'Se puede cancelar: no hay obligación.', 'Las pérdidas futuras no son una obligación de hoy.', 'Aún no se ha comprado nada.'],
            explica: '<p>La obligación nace al vender el aparato con garantía. Es probable que algunos fallen y la experiencia permite estimar el coste.</p>' }] },
      { id: 't3-provisiones-paso-2', titulo: 'De la estimación al pago', montar: DF3.juicio, html: r`
        <p>La provisión lleva la pérdida al año en que ocurre el problema. Así, quien lea las cuentas lo sabe a tiempo y no años después, cuando se pague.</p>
        <p>Al dotarla suben un gasto y un pasivo, y la caja no se mueve. Cuando llega el momento de pagar, sale el dinero y desaparece el pasivo. Al resultado solo va la diferencia con lo estimado.</p>
        <h3>Ejemplo. Una reparación en garantía</h3>
        <p>En 2027 una marca de bicicletas detecta un freno defectuoso y calcula que arreglarlo costará 45.000 €. En 2028 paga 41.000 €.</p>
        <table><thead><tr><th></th><th>2027</th><th>2028</th></tr></thead><tbody><tr><td>Resultado</td><td>−45.000&nbsp;€</td><td>+4.000&nbsp;€</td></tr><tr><td>Provisión en el pasivo</td><td>+45.000&nbsp;€</td><td>−45.000&nbsp;€</td></tr><tr><td>Caja</td><td>0&nbsp;€</td><td>−41.000&nbsp;€</td></tr></tbody></table>
        <p>En total se han perdido 41.000 €, que es lo pagado. La provisión no cambia el coste final: decide en qué año se cuenta.</p>`,
        confusion: 'Dotar una provisión no guarda dinero. La empresa tiene que asegurarse de tener caja cuando toque pagar.',
        comprueba: [
          { id: 'df-t3-c57', tipo: 'num', valor: -8000, unidad: '€', tol: 0.001, calc: () => 30000 - 38000,
            texto: 'El año pasado se dotó una provisión de 30.000 € por un juicio. Este año la sentencia obliga a pagar 38.000 €. ¿Cómo afecta al resultado de este año? Usa el signo menos si lo empeora.',
            explica: '<p>30.000 € ya se contaron como gasto. Faltan 8.000 €: el resultado baja 8.000 €, aunque la caja baje 38.000 €.</p>' },
          { id: 'df-t3-c58', tipo: 'una', correcta: 0,
            texto: '¿Qué ocurre el día en que se dota una provisión de 20.000 €?',
            opciones: ['Baja el resultado y sube el pasivo', 'Baja la caja y baja el resultado', 'Baja el activo y sube el pasivo', 'Sube el pasivo y sube la caja'],
            porque: ['', 'Todavía no se paga nada.', 'Ningún bien vale menos: nace una obligación.', 'Nadie ha prestado dinero.'],
            explica: '<p>Se reconoce un gasto y, enfrente, la obligación. El dinero saldrá más adelante.</p>' }] },
      { id: 't3-provisiones-paso-3', titulo: 'Tipos de provisión y pagos lejanos', html: r`
        <p>Los motivos más habituales son estos:</p>
        <table><thead><tr><th>Provisión para</th><th>Ejemplo</th></tr></thead><tbody><tr><td>Impuestos</td><td>Una inspección que probablemente se perderá</td></tr><tr><td>Desmantelar</td><td>Retirar una antena al acabar el alquiler</td></tr><tr><td>Medio ambiente</td><td>Limpiar un suelo contaminado</td></tr><tr><td>Reestructurar</td><td>Cerrar una planta ya anunciada</td></tr><tr><td>Litigios</td><td>Una demanda con mala pinta</td></tr></tbody></table>
        <p>Si el pago está lejos, se apunta su <b>valor actual</b>. Cada año la provisión crece un poco, porque la fecha se acerca, y ese aumento es un gasto financiero.</p>
        <h3>Ejemplo. Retirar una antena dentro de 3 años</h3>
        <p>Costará 10.000 € y se usa un tipo del 4 %. El valor actual es:</p>
        \[ \frac{10\,000}{1{,}04^3} = 8\,890\ \text{€} \]
        ${GRAF.barras('La provisión se acerca a lo que se pagará', [['Hoy', 8889.96, 'p'], ['Año 1', 9245.56, 'p'], ['Año 2', 9615.38, 'p'], ['Año 3', 10000, 'p']], { u: '€', d: 0 })}
        <p>El primer año sube 8.890 × 0,04 ≈ 356 €. Es el precio del tiempo, igual que en un préstamo.</p>`,
        confusion: 'El aumento anual por acercarse la fecha es un gasto financiero, no un error en la estimación.',
        comprueba: [
          { id: 'df-t3-c59', tipo: 'num', valor: 45351.47, unidad: '€', tol: 0.002, calc: () => 50000 / 1.05 ** 2,
            texto: 'Dentro de 2 años habrá que pagar 50.000 € por desmontar una planta. Con un tipo del 5 %, ¿por cuánto se apunta hoy la provisión?',
            explica: r`<p>Se trae el pago a hoy:</p>\[ \frac{50\,000}{1{,}05^2} = 45\,351{,}47\ \text{€} \]` },
          { id: 'df-t3-c60', tipo: 'una', correcta: 0,
            texto: 'Una provisión de 20.000 €, calculada con un tipo del 3 %, sube a 20.600 € al año siguiente sin cambiar la estimación. ¿Qué son esos 600 €?',
            opciones: ['Un gasto financiero', 'Un pago adelantado', 'Un gasto de personal', 'Una reserva voluntaria'],
            porque: ['', 'No ha salido dinero.', 'No tiene relación con los empleados.', 'Las reservas son beneficios, no obligaciones.'],
            explica: '<p>Ha pasado un año y el pago está más cerca: 20.000 × 0,03 = 600 €. Se comporta como los intereses de una deuda.</p>' }] }
      ] },

    { id: 't3-prestamos', titulo: 'Tres formas de devolver un préstamo', minutos: 14, bloque: 'Pasivo y deuda', fuente: 'Diapositivas T3, pp. 88–95',
      objetivo: 'Construir el cuadro de un préstamo y llevar cada parte a su sitio en el balance.',
      cierre: [
        'Los intereses de cada año se calculan sobre lo que se debía al empezar ese año.',
        'Francés: cuota igual. Alemán: devolución igual. Americano: todo al final.',
        'Cuanto más tarde se devuelve, más intereses se pagan.',
        'En cada cierre, el principal que vence en doce meses pasa a corto plazo.'],
      pasos: [
      { id: 't3-prestamos-paso-1', titulo: 'La misma deuda, tres calendarios', montar: DF3.sistemas, html: r`
        <p>Cada pago de un préstamo tiene dos partes: los <b>intereses</b>, que son el precio de usar el dinero, y el <b>principal</b>, que es la deuda que se devuelve. Los tres sistemas usan la misma regla para los intereses:</p>
        <p class="formula"><span>Intereses del año = deuda al empezar el año × tipo</span></p>
        <div class="esquema"><div class="tono-p"><b>Francés</b><strong>Cuota constante</strong><p>Al principio se pagan más intereses; al final, más principal.</p></div><div class="tono-p"><b>Alemán</b><strong>Principal constante</strong><p>La cuota baja cada año.</p></div><div class="tono-p"><b>Americano</b><strong>Todo al final</strong><p>Cada año solo se pagan intereses.</p></div></div>
        <p>En el sistema francés, la cuota se calcula para que el valor actual de todos los pagos sea igual al préstamo:</p>
        \[ C = \frac{P \cdot i}{1 - (1 + i)^{-n}} \]
        <p>Donde \( P \) es el préstamo, \( i \) el tipo por periodo y \( n \) el número de cuotas.</p>
        <h3>Ejemplo. 30.000 € a 3 años y 5 %</h3>
        <p>Esto es lo que se paga cada año, en euros. Mira la última fila: el americano es el más caro, porque la deuda no baja.</p>
        <table><thead><tr><th>Año</th><th>Francés</th><th>Alemán</th><th>Americano</th></tr></thead><tbody><tr><td>1</td><td>11.016</td><td>11.500</td><td>1.500</td></tr><tr><td>2</td><td>11.016</td><td>11.000</td><td>1.500</td></tr><tr><td>3</td><td>11.016</td><td>10.500</td><td>31.500</td></tr><tr><td>Intereses</td><td>3.049</td><td>3.000</td><td>4.500</td></tr></tbody></table>`,
        confusion: 'En el francés la cuota es constante, pero sus dos partes cambian cada año.',
        comprueba: [
          { id: 'df-t3-c61', tipo: 'num', valor: 12400, unidad: '€', tol: 0.001, calc: () => 10000 + (40000 - 10000) * 0.08,
            texto: 'Un préstamo alemán de 40.000 € se devuelve en 4 años al 8 % anual. ¿Cuánto se paga en total el segundo año?',
            explica: '<p>Cada año se devuelven 10.000 €. Al empezar el segundo se deben 30.000 €: intereses de 2.400 €. Pago: 12.400 €.</p>' },
          { id: 'df-t3-c62', tipo: 'una', correcta: 0,
            texto: 'Una empresa construye una planta que no dará dinero hasta dentro de 4 años. ¿Qué sistema le exige pagar menos durante la obra?',
            opciones: ['El americano', 'El alemán', 'El francés', 'Los tres exigen lo mismo cada año'],
            porque: ['', 'Tiene los pagos más altos al principio.', 'Devuelve principal desde el primer año.', 'Los calendarios son distintos.'],
            explica: '<p>Hasta el final solo paga intereses. A cambio, el último año tiene que devolver todo, así que debe tener el dinero preparado.</p>' }] },
      { id: 't3-prestamos-paso-2', titulo: 'Construir el cuadro paso a paso', montar: DF3.saldos, html: r`
        <p>El cuadro de un préstamo se hace siempre en el mismo orden, año a año:</p>
        <ol><li>Intereses: deuda inicial por el tipo.</li><li>Principal: cuota menos intereses.</li><li>Deuda final: deuda inicial menos principal.</li></ol>
        <p>La deuda final de un año es la inicial del siguiente. Si la última no da cero, hay un error.</p>
        <h3>Ejemplo. El cuadro francés de 30.000 €</h3>
        <p>Con el 5 % y una cuota de 11.016 €, el cuadro queda así, en euros:</p>
        <table><thead><tr><th>Año</th><th>Intereses</th><th>Principal</th><th>Deuda final</th></tr></thead><tbody><tr><td>1</td><td>1.500</td><td>9.516</td><td>20.484</td></tr><tr><td>2</td><td>1.024</td><td>9.992</td><td>10.492</td></tr><tr><td>3</td><td>525</td><td>10.492</td><td>0</td></tr></tbody></table>
        <p>A la cuenta de resultados solo van los intereses. El principal cancela deuda: baja la caja y baja el pasivo, sin ser un gasto.</p>`,
        confusion: 'El gasto del año son los intereses, no la cuota entera.',
        comprueba: [
          { id: 'df-t3-c63', tipo: 'num', valor: 4800, unidad: '€', tol: 0.001, calc: () => 80000 * 0.06,
            texto: 'Un préstamo francés de 80.000 € al 6 % tiene una cuota anual de 18.992 €. ¿Qué gasto financiero hay el primer año?',
            explica: '<p>Intereses: 80.000 × 0,06 = 4.800 €. El resto de la cuota, 14.192 €, devuelve principal y no es gasto.</p>' },
          { id: 'df-t3-c64', tipo: 'num', valor: 65808, unidad: '€', tol: 0.001, calc: () => 80000 - (18992 - 80000 * 0.06),
            texto: 'En ese mismo préstamo de 80.000 € al 6 %, con cuota de 18.992 €, ¿cuánto se debe después de la primera cuota?',
            explica: '<p>La cuota incluye 4.800 € de intereses y 14.192 € de principal. Deuda: 80.000 − 14.192 = 65.808 €.</p>' }] },
      { id: 't3-prestamos-paso-3', titulo: 'De largo a corto plazo', montar: DF3.reclasifica, html: r`
        <p>Un préstamo a cinco años no se queda cinco años en el pasivo no corriente. En cada cierre se mira qué parte de principal vence en los doce meses siguientes y se pasa al pasivo corriente.</p>
        <p>El total que se debe no cambia. Cambia el aviso que da el balance: esa parte hay que pagarla pronto.</p>
        <h3>Ejemplo. El préstamo de 30.000 € al firmarlo</h3>
        ${GRAF.partido('Cómo se reparte el primer día', [['No corriente: vence después', 20484, 'p'], ['Corriente: vence en un año', 9516, 'p']], { u: '€' })}
        <p>Se separa solo el principal del primer año, 9.516 €. Los 1.500 € de intereses todavía no se deben: irán apareciendo según pase el tiempo.</p>
        <h3>¿Por cuánto entra el préstamo?</h3>
        <p>Por el dinero recibido, una vez restadas las comisiones. Después se valora a coste amortizado: esas comisiones se reparten como más intereses durante la vida del préstamo.</p>
        <p>Por eso el coste real supera al tipo anunciado. Si pides 10.000 € a un año al 5 % y te cobran 200 € de comisión, recibes 9.800 € y devuelves 10.500 €. Pagas 700 / 9.800 = 7,1 %.</p>`,
        confusion: 'Al pasar a corto plazo no metas la cuota entera: solo el principal. Los intereses futuros todavía no son deuda.',
        comprueba: [
          { id: 'df-t3-c65', tipo: 'num', valor: 45000, unidad: '€', tol: 0.001, calc: () => 90000 - 90000 / 6 * 2 - 90000 / 6,
            texto: 'Un préstamo de 90.000 € se devuelve en 6 años, con el mismo principal cada año. Ya se han pagado 2 cuotas. ¿Cuánto queda en el pasivo no corriente al cierre?',
            explica: '<p>Se devuelven 15.000 € al año. Tras 2 cuotas se deben 60.000 €. Los 15.000 € del año siguiente son corrientes y quedan 45.000 € a largo plazo.</p>' },
          { id: 'df-t3-c66', tipo: 'num', valor: 9.18, unidad: '%', tolAbs: 0.06, calc: () => 100 * (20000 * 1.07 - 19600) / 19600,
            texto: 'Pides 20.000 € a un año al 7 %, con 400 € de comisión que te restan al empezar. ¿Qué tipo real pagas?',
            explica: '<p>Recibes 19.600 € y devuelves 21.400 €. Pagas 1.800 € por usar 19.600 €: 1.800 / 19.600 = 9,18 %.</p>' }] },
      { id: 't3-prestamos-paso-4', titulo: 'La garantía: cuánto presta el banco', html: r`
        <p>El banco no solo mira si podrás pagar. También mira qué puede vender si no pagas. Por eso casi nunca presta todo el precio de un inmueble y usa esta relación, llamada <b>LTV</b> (<i>loan to value</i>):</p>
        \[ LTV = \frac{\text{préstamo}}{\text{valor del bien}} \]
        <p>Con una LTV baja, el bien puede perder valor y seguir cubriendo la deuda. Cuanto más alta, más riesgo para el banco y peores condiciones para ti.</p>
        <h3>Ejemplo. Un local de 250.000 €</h3>
        ${GRAF.partido('Préstamo de 150.000 €: LTV del 60 %', [['Préstamo', 150000, 'p'], ['Pone la empresa', 100000, 'n']], { u: '€' })}
        <p>Si el local bajara a 180.000 €, seguiría valiendo más que la deuda. Si el préstamo fuera de 220.000 €, ya no.</p>`,
        confusion: 'La LTV mide la garantía, no si la empresa gana lo bastante para pagar las cuotas.',
        comprueba: [
          { id: 'df-t3-c67', tipo: 'num', valor: 280000, unidad: '€', tol: 0.001, calc: () => 0.7 * 400000,
            texto: 'Un banco presta con una LTV máxima del 70 %. Una nave vale 400.000 €. ¿Cuál es el préstamo máximo?',
            explica: '<p>0,70 × 400.000 = 280.000 €. La empresa tiene que poner los 120.000 € restantes.</p>' },
          { id: 'df-t3-c68', tipo: 'num', valor: 75, unidad: '%', tolAbs: 0.1, calc: () => 100 * 180000 / 240000,
            texto: 'Una empresa debe 180.000 € por un local que hoy vale 240.000 €. ¿Cuál es la LTV actual?',
            explica: '<p>180.000 / 240.000 = 0,75, es decir, el 75 %. Se usa el valor de hoy, no lo que costó.</p>' }] }
      ] },
    { id: 't3-ciclo', titulo: 'El ciclo de maduración', minutos: 14, bloque: 'Circulante y equilibrio', fuente: 'Diapositivas T3, pp. 97–110',
      objetivo: 'Medir cuántos días tarda en volver el dinero que se mete en el negocio.',
      cierre: [
        'Ganar dinero y tener dinero son cosas distintas: una mira el beneficio y otra las fechas.',
        'Cada etapa se mide como saldo medio entre flujo anual, por 365.',
        'Ciclo económico: almacén, fabricación, venta y cobro.',
        'Ciclo financiero: el económico menos los días que tardas en pagar.'],
      pasos: [
      { id: 't3-ciclo-paso-1', titulo: 'Dos problemas distintos: plantear y funcionar', html: r`
        <p>Una empresa puede ganar dinero y quedarse sin él. La <b>rentabilidad</b> dice si el negocio merece la pena. La <b>liquidez</b> dice si puede pagar el viernes. Hacen falta las dos.</p>
        <p>Cuando falta dinero, hay que saber de qué tipo es el problema:</p>
        <div class="esquema"><div class="tono-n"><b>Planteamiento</b><strong>Largo plazo</strong><p>¿Se pagaron las inversiones duraderas con dinero duradero? Lo mide el fondo de maniobra.</p></div><div class="tono-a"><b>Funcionamiento</b><strong>Día a día</strong><p>¿Cuánto dinero atrapan el almacén y los clientes? Lo miden las necesidades operativas.</p></div></div>
        <p>El remedio cambia. Un mal planteamiento se arregla con capital o con deuda a largo plazo. Un mal funcionamiento, cobrando antes o teniendo menos almacén.</p>
        <h3>Ejemplo. Dos bares sin dinero</h3>
        <p>Los dos ganan dinero y ninguno puede pagar este mes, pero por motivos distintos:</p>
        <table><thead><tr><th>Bar</th><th>Qué ha pasado</th><th>Tipo de problema</th></tr></thead><tbody><tr><td>A</td><td>Pagó la reforma con una póliza a un año</td><td>Planteamiento</td></tr><tr><td>B</td><td>Compró vino para tres años</td><td>Funcionamiento</td></tr></tbody></table>`,
        confusion: 'Pedir otro préstamo a corto plazo no arregla un problema de planteamiento: lo retrasa unos meses.',
        comprueba: [
          { id: 'df-t3-c69', tipo: 'una', correcta: 0,
            texto: 'Una clínica compra un equipo de rayos que durará 12 años con un préstamo que vence dentro de 10 meses. ¿Qué problema tiene?',
            opciones: ['De planteamiento: financia a corto algo que dura mucho', 'De funcionamiento: tiene demasiadas existencias', 'De rentabilidad: el equipo no da beneficio', 'Ninguno, porque el equipo es un activo'],
            porque: ['', 'El equipo no es una existencia.', 'Puede ser muy rentable y aun así no poder pagar a tiempo.', 'El plazo de la deuda no encaja con el del activo.'],
            explica: '<p>El equipo irá dando dinero durante 12 años, pero la deuda hay que pagarla en menos de uno.</p>' },
          { id: 'df-t3-c70', tipo: 'una', correcta: 0,
            texto: 'Una empresa tiene beneficio todos los años y no puede pagar las nóminas de este mes. ¿Qué lo explica?',
            opciones: ['Sus clientes le deben mucho y pagan tarde', 'El beneficio está mal calculado, porque eso no puede ocurrir', 'Las nóminas no son un gasto del periodo', 'Tiene un patrimonio neto demasiado alto'],
            porque: ['', 'Puede ocurrir: beneficio y caja no son lo mismo.', 'Sí lo son, se paguen o no.', 'Un patrimonio neto alto ayuda, no perjudica.'],
            explica: '<p>El beneficio cuenta las ventas al hacerlas. Si se cobran tarde, el dinero no está cuando hace falta.</p>' }] },
      { id: 't3-ciclo-paso-2', titulo: 'Una fórmula para todas las etapas', html: r`
        <p>Un euro que compra madera tarda un tiempo en volver: espera en el almacén, se convierte en mueble, espera a venderse y espera a cobrarse. Cada espera se mide igual:</p>
        \[ \text{Días} = \frac{\text{saldo medio}}{\text{flujo del año}} \cdot 365 \]
        <p>Lo único que cambia es qué flujo se compara con cada saldo. Tienen que hablar de lo mismo y estar valorados igual:</p>
        <table><thead><tr><th>Etapa</th><th>Saldo medio</th><th>Flujo del año</th></tr></thead><tbody><tr><td>Almacén</td><td>Materias primas</td><td>Consumo de materias primas</td></tr><tr><td>Fabricación</td><td>Productos en curso</td><td>Coste de producción</td></tr><tr><td>Venta</td><td>Productos terminados</td><td>Coste de ventas</td></tr><tr><td>Cobro</td><td>Clientes</td><td>Ventas</td></tr><tr><td>Pago</td><td>Proveedores</td><td>Compras</td></tr></tbody></table>
        <h3>Ejemplo. Una carpintería</h3>
        <p>Tiene 12.000 € de madera de media y consume 146.000 € al año: 12.000 / 146.000 × 365 = 30 días. Sus clientes le deben 60.000 € y vende 438.000 €: tarda 50 días en cobrar.</p>
        <p>Con las otras etapas, estas son sus esperas:</p>
        ${GRAF.partido('Los 110 días de un euro en la carpintería', [['Madera en el almacén', 30, 'a'], ['Fabricación', 10, 'a'], ['Mueble sin vender', 20, 'a'], ['Cobro', 50, 'c']])}
        <p>Una tienda no fabrica. Solo tiene dos etapas: el tiempo que la mercancía está en el almacén y el tiempo hasta el cobro.</p>`,
        confusion: 'Los clientes se comparan con las ventas; las existencias, con el coste. Si los mezclas, salen días de menos.',
        comprueba: [
          { id: 'df-t3-c71', tipo: 'num', valor: 40, unidad: 'días', tolAbs: 0.3, calc: () => 60000 / 547500 * 365,
            texto: 'El saldo medio de clientes es 60.000 €. La empresa vende 547.500 € al año a crédito, con un coste de ventas de 328.500 €. ¿A cuántos días cobra?',
            explica: '<p>Los clientes se comparan con las ventas: 60.000 / 547.500 × 365 = 40 días. El coste de ventas sobra.</p>' },
          { id: 'df-t3-c72', tipo: 'num', valor: 25, unidad: 'días', tolAbs: 0.3, calc: () => 15000 / 219000 * 365,
            texto: 'Una fábrica tiene 15.000 € de productos terminados de media. Su coste de ventas es 219.000 € y vende por 365.000 €. ¿Cuántos días tarda en vender un producto terminado?',
            explica: '<p>El producto está valorado al coste: 15.000 / 219.000 × 365 = 25 días.</p>' }] },
      { id: 't3-ciclo-paso-3', titulo: 'Quién pone el dinero mientras tanto', montar: DF3.ciclo, html: r`
        <p>La suma de todas las etapas es el <b>ciclo económico</b>: desde que entra la materia prima hasta que se cobra. Pero no todo ese tiempo lo financia la empresa, porque ella también tarda en pagar:</p>
        <p class="formula"><span>Ciclo económico = almacén + fabricación + venta + cobro</span><span>Ciclo financiero = ciclo económico − días de pago</span></p>
        <h3>Ejemplo. La carpintería paga a 40 días</h3>
        ${GRAF.tiempo('Un tablón, día a día', [['Día 0', 'llega la madera', '', 'a'], ['Día 40', 'se paga al proveedor', 'sale dinero', 'c'], ['Día 60', 'se vende el mueble', '', 'n'], ['Día 110', 'se cobra', 'entra dinero', 'c']])}
        <p>Entre el pago y el cobro pasan 110 − 40 = 70 días. Durante ese tiempo la carpintería necesita dinero propio o prestado.</p>
        <p>El ciclo financiero puede ser negativo. Le pasa a un supermercado: vende el yogur en una semana, lo cobra en el momento y lo paga un mes después.</p>`,
        confusion: 'Si pagas más tarde baja el ciclo financiero, pero el económico no cambia: el negocio va a la misma velocidad.',
        comprueba: [
          { id: 'df-t3-c73', tipo: 'num', valor: 65, unidad: 'días', tolAbs: 0.1, calc: () => 35 + 15 + 20 + 55 - 60,
            texto: 'Una empresa tiene la materia prima 35 días, fabrica en 15, vende en 20 y cobra en 55. Paga a 60 días. ¿Cuánto dura su ciclo financiero?',
            explica: '<p>Económico: 35 + 15 + 20 + 55 = 125 días. Financiero: 125 − 60 = 65 días.</p>' },
          { id: 'df-t3-c74', tipo: 'una', correcta: 0,
            texto: 'Una frutería vende en 4 días, cobra al momento y paga a 30 días. ¿Qué significa su ciclo financiero?',
            opciones: ['Sus proveedores le financian la actividad', 'Necesita un préstamo para 26 días', 'Vende por debajo del coste', 'Tarda 26 días en vender la fruta'],
            porque: ['', 'Es al revés: tiene el dinero 26 días antes de pagar.', 'El ciclo mide días, no márgenes.', 'Tarda 4 días.'],
            explica: '<p>4 + 0 − 30 = −26 días. Cobra 26 días antes de tener que pagar.</p>' }] },
      { id: 't3-ciclo-paso-4', titulo: 'Qué etapa merece la pena acortar', montar: DF3.etapa, html: r`
        <p>Dos empresas pueden tener el mismo ciclo y necesitar distinto dinero. No importa solo cuántos días dura una etapa, sino <b>cuánto dinero hay parado</b> en ella.</p>
        <p>Al principio solo se ha pagado la materia prima. Al fabricar se suman salarios y energía. Y en el cobro está ya todo el precio de venta. Por eso un día suele costar más cuanto más al final está.</p>
        <h3>Ejemplo. Mismo ciclo, distinto dinero</h3>
        <p>Dos queserías tardan 90 días en total y venden 1.000 € al día. La primera cura el queso rápido y cobra tarde; la segunda, al revés. En almacén, cada día tiene parados 400 €; en cobro, 1.000 €.</p>
        <table><thead><tr><th></th><th>Primera</th><th>Segunda</th></tr></thead><tbody><tr><td>Días de almacén</td><td>20</td><td>70</td></tr><tr><td>Días de cobro</td><td>70</td><td>20</td></tr><tr><td>Dinero parado</td><td>78.000&nbsp;€</td><td>48.000&nbsp;€</td></tr></tbody></table>
        <p>La primera tiene 30.000 € más atrapados. Si quiere mejorar, que empiece por cobrar antes.</p>`,
        confusion: 'Acortar la etapa más larga no siempre es lo mejor: mira dónde hay más dinero por día.',
        comprueba: [
          { id: 'df-t3-c75', tipo: 'num', valor: 18000, unidad: '€', tol: 0.001, calc: () => 657000 / 365 * 10,
            texto: 'Una empresa vende 657.000 € al año a crédito. Consigue cobrar 10 días antes. ¿Cuánto dinero libera?',
            explica: '<p>Vende 657.000 / 365 = 1.800 € al día. Diez días menos son 18.000 €.</p>' },
          { id: 'df-t3-c76', tipo: 'una', correcta: 0,
            texto: 'En una fábrica, cada día de almacén de materia prima inmoviliza 500 € y cada día de cobro, 2.000 €. Reducir 6 días de almacén cuesta lo mismo que reducir 2 de cobro. ¿Qué eliges?',
            opciones: ['Los 2 días de cobro: liberan 4.000 €', 'Los 6 días de almacén: son más días', 'Da igual, porque cuestan lo mismo', 'Ninguna, porque no cambia el beneficio'],
            porque: ['', 'Son más días, pero solo liberan 3.000 €.', 'Cuestan lo mismo y liberan distinto.', 'Liberar dinero también tiene valor.'],
            explica: '<p>Almacén: 6 × 500 = 3.000 €. Cobro: 2 × 2.000 = 4.000 €. Con el mismo esfuerzo se libera más en el cobro.</p>' }] }
      ] },

    { id: 't3-nof', titulo: 'Necesidades operativas y fondo de maniobra', minutos: 13, bloque: 'Circulante y equilibrio', fuente: 'Diapositivas T3, pp. 101–106 y 116–120',
      objetivo: 'Calcular las NOF y el fondo de maniobra y no confundirlos.',
      cierre: [
        'Las NOF son lo que hay que financiar para el día a día.',
        'NOF = caja necesaria + existencias + clientes − financiación espontánea.',
        'El fondo de maniobra es la financiación a largo plazo que sobra tras pagar lo duradero.',
        'Las NOF dependen de la actividad; el fondo de maniobra, de las decisiones a largo plazo.'],
      pasos: [
      { id: 't3-nof-paso-1', titulo: 'NOF: lo que cuesta estar abierto', montar: DF3.nof, html: r`
        <p>Para trabajar hace falta algo de caja, un almacén y dar crédito a los clientes. Parte de eso lo pagan los proveedores y las demás deudas espontáneas. Lo que falta son las <b>necesidades operativas de fondos</b>, NOF:</p>
        <p class="formula"><span>NOF = caja necesaria + existencias + clientes − proveedores − otras deudas espontáneas</span></p>
        <p>Quedan fuera los préstamos y las pólizas del banco. No son parte de la necesidad: son una manera de cubrirla.</p>
        <p>También queda fuera la caja que sobra. Solo cuenta la que hace falta para trabajar con normalidad.</p>
        <h3>Ejemplo. Una distribuidora de café</h3>
        ${GRAF.cascada('NOF de la distribuidora', [['Caja necesaria', 4000], ['Existencias', 26000], ['Clientes', 38000], ['Proveedores', -21000], ['Nóminas e impuestos', -7000], ['NOF', 0, 'total']], { u: '€', mas: 'a', menos: 'p', total: 'a' })}
        <p>Necesita 40.000 € para funcionar cada día. Alguien tiene que ponerlos: los socios o un banco.</p>`,
        confusion: 'No restes la póliza de crédito en las NOF: es financiación negociada, no espontánea.',
        comprueba: [
          { id: 'df-t3-c77', tipo: 'num', valor: 62000, unidad: '€', tol: 0.001, calc: () => 5000 + 48000 + 70000 - 52000 - 9000,
            texto: 'Una empresa necesita 5.000 € de caja y tiene existencias de 48.000 € y clientes de 70.000 €. Debe 52.000 € a proveedores, 9.000 € a Hacienda y 25.000 € en una póliza bancaria. ¿Cuánto son las NOF?',
            explica: '<p>5.000 + 48.000 + 70.000 − 52.000 − 9.000 = 62.000 €. La póliza no se resta, porque es negociada.</p>' },
          { id: 'df-t3-c78', tipo: 'una', correcta: 0,
            texto: '¿Qué cambio reduce las NOF?',
            opciones: ['Pactar con los proveedores pagar 15 días más tarde', 'Pedir un préstamo a 5 años', 'Dar a los clientes 15 días más para pagar', 'Ampliar el capital social'],
            porque: ['', 'Aumenta el fondo de maniobra, no reduce la necesidad.', 'Suben los clientes y con ellos las NOF.', 'Mejora la financiación a largo plazo, no la necesidad.'],
            explica: '<p>Si se paga más tarde, sube la financiación espontánea y hay que poner menos dinero.</p>' }] },
      { id: 't3-nof-paso-2', titulo: 'El fondo de maniobra visto desde arriba', montar: DF3.fmDos, html: r`
        <p>En el Tema 1 lo calculaste como activo corriente menos pasivo corriente. Hay otra manera de verlo, que explica mejor de dónde sale:</p>
        <p class="formula"><span>Fondo de maniobra = patrimonio neto + pasivo no corriente − activo no corriente</span></p>
        <p>El patrimonio neto y la deuda a largo plazo son la financiación que se queda: la <b>financiación básica</b>. Primero paga lo duradero. Lo que sobra es el fondo de maniobra, y sirve para el día a día.</p>
        <h3>Ejemplo. Una academia de baile</h3>
        <p>Tiene 70.000 € de patrimonio neto y debe 40.000 € a largo plazo. Su local y su equipo valen 85.000 €.</p>
        ${GRAF.barras('De dónde sale su fondo de maniobra', [['Patrimonio neto', 70000, 'n'], ['Deuda a largo', 40000, 'p'], ['Activo no corriente', 85000, 'a', '−85.000 €'], ['Fondo de maniobra', 25000, 'n']], { u: '€' })}
        <p>Le sobran 25.000 € para el día a día. Si sale negativo, una parte de lo duradero se está pagando con deudas que vencen pronto.</p>`,
        confusion: 'Las dos fórmulas dan siempre lo mismo. Si no coinciden, el balance no cuadra o has clasificado mal algo.',
        comprueba: [
          { id: 'df-t3-c79', tipo: 'num', valor: -20000, unidad: '€', tol: 0.001, calc: () => 130000 + 60000 - 210000,
            texto: 'Una empresa tiene un activo no corriente de 210.000 €, un patrimonio neto de 130.000 € y un pasivo no corriente de 60.000 €. ¿Cuál es su fondo de maniobra? Pon el signo.',
            explica: '<p>130.000 + 60.000 − 210.000 = −20.000 €. Hay 20.000 € de activo duradero pagados con deuda a corto plazo.</p>' },
          { id: 'df-t3-c80', tipo: 'una', correcta: 0,
            texto: 'Una empresa compra al contado una furgoneta de 20.000 €. ¿Qué le pasa a su fondo de maniobra?',
            opciones: ['Baja 20.000 €', 'Sube 20.000 €', 'No cambia, porque el activo total es el mismo', 'No cambia, porque no hay deuda nueva'],
            porque: ['', 'Ha gastado activo corriente, no lo ha ganado.', 'El total no cambia, pero sí el reparto entre corriente y no corriente.', 'El fondo de maniobra también depende del activo.'],
            explica: '<p>Sube el activo no corriente y baja la caja. La financiación básica es la misma y paga más cosas duraderas.</p>' }] },
      { id: 't3-nof-paso-3', titulo: 'Se parecen, pero responden a cosas distintas', html: r`
        <p>Es la confusión más frecuente del tema. Las NOF están en el lado del activo: son una <b>inversión</b> que el negocio exige. El fondo de maniobra está en el lado de la financiación: es el <b>dinero disponible</b> para esa inversión.</p>
        <table><thead><tr><th></th><th>NOF</th><th>Fondo de maniobra</th></tr></thead><tbody><tr><td>Pregunta</td><td>¿Cuánto hace falta?</td><td>¿Cuánto hay?</td></tr><tr><td>Depende de</td><td>Ventas, plazos y almacén</td><td>Capital, beneficios, deuda a largo e inversiones</td></tr><tr><td>Cambia</td><td>Cada semana</td><td>Con pocas decisiones al año</td></tr><tr><td>La decide</td><td>Compras, ventas, producción</td><td>Dirección y socios</td></tr></tbody></table>
        <p>Las NOF reales pueden ser mayores que las que harían falta si todo funcionara bien. Un almacén con producto que no sale o clientes que se retrasan las hinchan. Por eso conviene mirar primero si se pueden bajar, y después pedir dinero.</p>
        <h3>Ejemplo. Una juguetería</h3>
        <p>El fondo de maniobra se mantiene en 50.000 €. Las NOF son 20.000 € en marzo y 95.000 € en noviembre, cuando llena el almacén para Navidad:</p>
        ${GRAF.linea('Las NOF suben en otoño', { x: [0, 12, 'mes'], y: [0, 100000, '€'], series: [['NOF', 'a', [[1, 30000], [3, 20000], [6, 25000], [9, 60000], [11, 95000], [12, 45000]]], ['Fondo de maniobra', 'n', [[1, 50000], [12, 50000]]]] })}`,
        confusion: 'Subir el fondo de maniobra no baja las NOF: consigue dinero para cubrirlas, pero la necesidad sigue ahí.',
        comprueba: [
          { id: 'df-t3-c81', tipo: 'una', correcta: 0,
            texto: '¿Cuál de estas decisiones cambia el fondo de maniobra y no las NOF?',
            opciones: ['Ampliar el capital social', 'Reducir los días de cobro', 'Aumentar el almacén de seguridad', 'Pagar antes a los proveedores'],
            porque: ['', 'Cambia los clientes: es NOF.', 'Cambia las existencias: es NOF.', 'Cambia los proveedores: es NOF.'],
            explica: '<p>El capital es financiación a largo plazo. Las otras tres cambian el funcionamiento diario.</p>' },
          { id: 'df-t3-c82', tipo: 'una', correcta: 0,
            texto: 'Una heladería tiene unas NOF muy altas en mayo y casi nulas en octubre. ¿Qué financiación encaja con ese pico?',
            opciones: ['Una póliza de crédito que se usa solo unos meses', 'Un préstamo a 15 años por el importe máximo', 'Una venta de las máquinas cada mayo', 'Un dividendo extraordinario en abril'],
            porque: ['', 'Pagaría intereses todo el año por un dinero que usa dos meses.', 'Se quedaría sin poder fabricar.', 'Saca dinero justo cuando más falta hace.'],
            explica: '<p>La necesidad sube y baja. Una póliza se usa cuando hace falta y se devuelve al cobrar.</p>' }] }
      ] },

    { id: 't3-equilibrio', titulo: 'Cuando la financiación no llega', minutos: 14, bloque: 'Circulante y equilibrio', fuente: 'Diapositivas T3, pp. 111–124',
      objetivo: 'Comparar NOF y fondo de maniobra, encontrar la causa de un déficit y elegir el remedio.',
      cierre: [
        'Si las NOF superan al fondo de maniobra, falta dinero y se pide a corto plazo.',
        'Crecer aumenta las NOF: una empresa rentable puede ahogarse por crecer deprisa.',
        'Primero busca la causa y después el remedio: NOF, fondo de maniobra o negocio.',
        'Un fondo de maniobra negativo no es malo si las NOF también lo son.'],
      pasos: [
      { id: 't3-equilibrio-paso-1', titulo: 'Lo que hace falta contra lo que hay', montar: DF3.equilibrio, html: r`
        <p>Ya tienes las dos piezas. Al compararlas aparecen tres situaciones:</p>
        <div class="esquema"><div class="tono-n"><b>FM = NOF</b><strong>Equilibrio</strong><p>El dinero a largo plazo cubre justo el día a día.</p></div><div class="tono-g"><b>FM menor que NOF</b><strong>Déficit</strong><p>Falta dinero. Hay que pedirlo a corto plazo.</p></div><div class="tono-c"><b>FM mayor que NOF</b><strong>Superávit</strong><p>Sobra dinero. Está en caja o invertido a corto.</p></div></div>
        <p>La diferencia no es una idea abstracta: se ve en el balance. El déficit coincide con la deuda bancaria a corto plazo menos la caja que sobra.</p>
        <p class="formula"><span>Fondo de maniobra − NOF = caja sobrante − deuda negociada a corto plazo</span></p>
        <h3>Ejemplo. Una fábrica de velas</h3>
        <p>Sus NOF son 64.000 € y su fondo de maniobra, 46.000 €. Faltan 18.000 €, y eso es justo lo que debe en su póliza de crédito.</p>
        ${GRAF.partido('Quién paga los 64.000 € de NOF', [['Fondo de maniobra', 46000, 'n'], ['Póliza de crédito', 18000, 'p']], { u: '€' })}`,
        confusion: 'Un déficit pequeño y pasajero es normal. El problema es que crezca o que no se devuelva nunca.',
        comprueba: [
          { id: 'df-t3-c83', tipo: 'num', valor: 33000, unidad: '€', tol: 0.001, calc: () => (3000 + 40000 + 65000 - 30000) - (120000 + 55000 - 130000),
            texto: 'Una empresa necesita 3.000 € de caja y tiene existencias de 40.000 €, clientes de 65.000 € y proveedores de 30.000 €. Su activo no corriente es 130.000 €, el patrimonio neto 120.000 € y el pasivo no corriente 55.000 €. ¿Cuánto debe pedir a corto plazo?',
            explica: '<p>NOF: 3.000 + 40.000 + 65.000 − 30.000 = 78.000 €. Fondo de maniobra: 120.000 + 55.000 − 130.000 = 45.000 €. Faltan 33.000 €.</p>' },
          { id: 'df-t3-c84', tipo: 'una', correcta: 0,
            texto: 'El fondo de maniobra supera a las NOF en 50.000 € desde hace años. ¿Qué indica?',
            opciones: ['Sobra dinero que se podría invertir o repartir', 'Falta dinero para pagar a los proveedores', 'La empresa necesita una póliza de crédito', 'El activo no corriente se paga con deuda a corto'],
            porque: ['', 'Es lo contrario: sobra.', 'No le hace falta: ya cubre sus NOF.', 'Eso pasa con un fondo de maniobra negativo.'],
            explica: '<p>Hay más financiación a largo plazo de la necesaria. Si no hay proyectos, puede devolver deuda o repartir dividendos.</p>' }] },
      { id: 't3-equilibrio-paso-2', titulo: 'Morir de éxito', montar: DF3.crecer, html: r`
        <p>Si una empresa vende el doble con los mismos plazos, necesita más o menos el doble de almacén y de clientes. Las NOF crecen al mismo ritmo que las ventas.</p>
        <p>El fondo de maniobra no crece solo. Aumenta con los beneficios que se quedan en la empresa, con capital nuevo o con deuda a largo plazo. Si las ventas corren más que esas fuentes, aparece un hueco, y normalmente lo tapa el banco a corto plazo.</p>
        <h3>Ejemplo. Una tienda de patinetes que triunfa</h3>
        <p>Dobla sus ventas cada año. Estas son sus cifras en euros:</p>
        <table><thead><tr><th></th><th>Año 1</th><th>Año 2</th><th>Año 3</th></tr></thead><tbody><tr><td>Ventas</td><td>200.000</td><td>400.000</td><td>800.000</td></tr><tr><td>NOF</td><td>50.000</td><td>100.000</td><td>200.000</td></tr><tr><td>Fondo de maniobra</td><td>50.000</td><td>62.000</td><td>86.000</td></tr><tr><td>Póliza de crédito</td><td>0</td><td>38.000</td><td>114.000</td></tr></tbody></table>
        ${GRAF.columnas('Quién financia las NOF cada año', [['Año 1', [['FM', 50000, 'n']]], ['Año 2', [['FM', 62000, 'n'], ['Póliza', 38000, 'p']]], ['Año 3', [['FM', 86000, 'n'], ['Póliza', 114000, 'p']]]], { u: '€', alto: 200 })}
        <p>Gana dinero los tres años. Pero si el banco no renueva la póliza, no podrá pagar. En el Tema 1 esto tenía nombre: <i>overtrading</i>.</p>`,
        confusion: 'Más ventas no traen más caja enseguida. Primero hay que pagar el almacén y esperar a los clientes.',
        comprueba: [
          { id: 'df-t3-c85', tipo: 'num', valor: 27000, unidad: '€', tol: 0.001, calc: () => 0.15 * 900000 * 1.4 - 0.15 * 900000 - 27000,
            texto: 'Las NOF de una empresa son el 15 % de sus ventas, que pasan de 900.000 € a un 40 % más. Este año añade 27.000 € al fondo de maniobra con beneficios. ¿Cuánto dinero más necesita pedir?',
            explica: '<p>Las NOF pasan de 135.000 a 189.000 €: suben 54.000 €. Los beneficios ponen 27.000 € y faltan otros 27.000 €.</p>' },
          { id: 'df-t3-c86', tipo: 'una', correcta: 0,
            texto: 'Una empresa rentable crece un 80 % al año y su póliza de crédito no deja de subir. ¿Qué medida va a la raíz del problema?',
            opciones: ['Buscar capital o deuda a largo plazo para acompañar el crecimiento', 'Renovar la póliza cada tres meses sin cambiar nada más', 'Repartir más dividendos para animar a los socios', 'Dar más plazo a los clientes para vender aún más'],
            porque: ['', 'Sigue dependiendo de que el banco renueve.', 'Saca dinero y reduce el fondo de maniobra.', 'Aumenta más las NOF.'],
            explica: '<p>El hueco es permanente porque la empresa ya es más grande. Hace falta financiación que también se quede.</p>' }] },
      { id: 't3-equilibrio-paso-3', titulo: 'Diagnosticar antes de curar', montar: DF3.medidas, html: r`
        <p>El déficit es el síntoma. Para elegir bien, busca primero la causa:</p>
        <div class="esquema"><div class="tono-a"><b>Las NOF</b><strong>Suben los días de cobro o de almacén</strong><p>Remedio: cobrar antes, menos almacén, pagar más tarde.</p></div><div class="tono-n"><b>El fondo de maniobra</b><strong>Se invirtió mucho o hay poco capital</strong><p>Remedio: capital, retener beneficios, deuda a largo, vender lo que no se usa.</p></div><div class="tono-g"><b>El negocio</b><strong>Hay pérdidas</strong><p>Remedio: arreglar precios y costes. El dinero solo da tiempo.</p></div></div>
        <p>En la matriz del Tema 1 es lo mismo. Con buena posición económica y mala financiera, el negocio funciona y falta financiarlo bien. Si falla la económica, más préstamos solo hacen la caída más grande.</p>
        <h3>Ejemplo. ¿Qué le pasa a esta empresa?</h3>
        <p>En dos años las ventas apenas cambian, los días de cobro pasan de 40 a 85 y el almacén sigue igual. El fondo de maniobra no varía y la póliza se ha triplicado.</p>
        ${GRAF.barras('Días de cobro', [['Hace dos años', 40, 'x', '40 días'], ['Ahora', 85, 'a', '85 días']])}
        <p>La causa está en las NOF: los clientes pagan mucho más tarde. Ampliar capital taparía el hueco, pero lo primero es saber por qué no pagan.</p>`,
        confusion: 'Un préstamo nuevo quita el síntoma. Si la causa son las pérdidas, el hueco volverá, y con más intereses.',
        comprueba: [
          { id: 'df-t3-c87', tipo: 'una', correcta: 0,
            texto: 'Una empresa mantiene sus plazos y su almacén. El año pasado compró una nave de 300.000 € con una póliza a corto plazo y ahora le falta dinero. ¿Dónde está la causa?',
            opciones: ['En el fondo de maniobra', 'En las NOF', 'En el margen de sus ventas', 'En la política de dividendos'],
            porque: ['', 'Plazos y almacén no han cambiado.', 'No se dice nada de pérdidas.', 'No hay ningún reparto en el enunciado.'],
            explica: '<p>Subió el activo no corriente sin financiación a largo plazo. Lo lógico es pasar esa deuda a un préstamo largo.</p>' },
          { id: 'df-t3-c88', tipo: 'varias', correcta: [0, 1, 2],
            texto: '¿Qué medidas reducen un déficit de financiación? Marca todas.',
            opciones: ['Vender un local que no se usa', 'Rebajar un almacén que sobraba', 'Retener el beneficio en lugar de repartirlo', 'Devolver ahora un préstamo que vence en 6 años'],
            porque: ['', '', '', 'Baja la financiación básica y con ella el fondo de maniobra.'],
            explica: '<p>Vender el local y retener beneficios suben el fondo de maniobra. Un almacén menor baja las NOF.</p>' }] },
      { id: 't3-equilibrio-paso-4', titulo: 'Un fondo de maniobra negativo puede estar bien', html: r`
        <p>La regla «el fondo de maniobra tiene que ser positivo» falla en negocios que cobran antes de pagar. Un supermercado casi no tiene clientes que le deban y su mercancía sale en días. Sus proveedores cobran semanas después.</p>
        <p>Sus NOF son negativas: en lugar de necesitar dinero, la actividad se lo da. Con ese dinero puede pagar hasta una parte de sus tiendas.</p>
        <h3>Ejemplo. Una cadena de supermercados inventada</h3>
        ${GRAF.columnas('Balance en millones de euros', [['Activo', [['No corriente', 78, 'a'], ['Existencias y clientes', 13, 'a'], ['Caja', 9, 'c']]], ['Financiación', [['Patrimonio neto', 50, 'n'], ['No corriente', 10, 'p'], ['Proveedores y otros', 40, 'p']]]], { u: 'M€', alto: 220 })}
        <p>Su fondo de maniobra es 50 + 10 − 78 = −18 millones. Si necesita 2 millones de caja, sus NOF son 2 + 13 − 40 = −25 millones. El fondo de maniobra supera a las NOF en 7 millones, que son la caja que sobra.</p>
        <p>El peligro es otro: si las ventas bajan, los proveedores financian menos y hay que devolver ese dinero deprisa.</p>`,
        confusion: 'No juzgues el fondo de maniobra solo por su signo: compáralo con las NOF de ese negocio.',
        comprueba: [
          { id: 'df-t3-c89', tipo: 'una', correcta: 0,
            texto: 'Un supermercado tiene un fondo de maniobra de −30 M€ y unas NOF de −42 M€. ¿En qué situación está?',
            opciones: ['Tiene un superávit de 12 M€', 'Tiene un déficit de 12 M€', 'Tiene un déficit de 72 M€', 'Está en quiebra, porque el fondo es negativo'],
            porque: ['', 'Has restado al revés: −30 es mayor que −42.', 'Se restan, no se suman.', 'El signo solo no dice eso.'],
            explica: '<p>−30 − (−42) = 12 M€. Los proveedores le dan más dinero del que necesita para trabajar.</p>' },
          { id: 'df-t3-c90', tipo: 'una', correcta: 0,
            texto: 'Una fábrica de maquinaria cobra a 120 días y paga a 30. Su fondo de maniobra es negativo. ¿Por qué aquí sí es preocupante?',
            opciones: ['Porque sus NOF son positivas y nadie las cubre', 'Porque todas las fábricas deben tener caja neta', 'Porque cobra antes de pagar', 'Porque su activo no corriente es demasiado pequeño'],
            porque: ['', 'No es una regla general.', 'Es al contrario: paga mucho antes de cobrar.', 'Un fondo negativo apunta a lo contrario.'],
            explica: '<p>Necesita dinero durante meses y su financiación a largo plazo ni siquiera paga lo duradero. Depende por completo de deuda a corto.</p>' }] }
      ] }
  ],

  resumen: [
    'El activo dice en qué se invierte. El patrimonio neto y el pasivo dicen quién lo paga.',
    'Un inmovilizado entra por su coste, baja con la amortización y el deterioro, y al venderse solo deja en el resultado la diferencia con su valor contable.',
    'Valor recuperable: el mayor entre el valor en uso y la venta neta. Si el valor contable lo supera, hay deterioro.',
    'Un intangible creado dentro de la empresa, como su marca, no se reconoce. El fondo de comercio solo aparece al comprar otra empresa.',
    'Vender a crédito es financiar al cliente. Descontar adelanta el cobro sin quitar el riesgo; el factoring sin recurso también quita el riesgo.',
    'Provisión: obligación de hoy, pago probable e importe estimable. Si falta algo, es una contingencia y va a la memoria.',
    'En un préstamo, los intereses son gasto y el principal cancela deuda. Lo que vence en doce meses pasa a corto plazo.',
    'Ciclo financiero = almacén + fabricación + venta + cobro − pago.',
    'NOF = caja necesaria + existencias + clientes − financiación espontánea.',
    'Fondo de maniobra = patrimonio neto + pasivo no corriente − activo no corriente.',
    'Si las NOF superan al fondo de maniobra, falta dinero. Busca la causa: el funcionamiento, el planteamiento o el propio negocio.'],

  confusiones: [
    '<b>Valor recuperable y valor más bajo.</b> El recuperable es el mayor de los dos valores, porque la empresa elegiría lo que más le conviene.',
    '<b>Fondo de comercio y fondo de maniobra.</b> El primero es un intangible que nace al comprar una empresa. El segundo es financiación a largo plazo disponible para el día a día.',
    '<b>Descuento y factoring sin recurso.</b> En el descuento respondes si el cliente no paga. En el factoring sin recurso ya no.',
    '<b>Factoring y confirming.</b> El factoring lo contrata quien vende para cobrar. El confirming lo contrata quien compra para pagar.',
    '<b>Reservas y caja.</b> Las reservas dicen de dónde salió la financiación. El dinero puede estar ya invertido.',
    '<b>Provisión y contingencia.</b> La provisión cambia el pasivo y el resultado. La contingencia solo se explica en la memoria.',
    '<b>Cuota e interés.</b> Solo los intereses son un gasto. La parte de principal devuelve deuda.',
    '<b>NOF y fondo de maniobra.</b> Las NOF son lo que hace falta. El fondo de maniobra es lo que hay para cubrirlo.',
    '<b>Días de cobro y días de almacén.</b> Los clientes se dividen entre ventas. Las existencias, entre el coste.'],

  definiciones: [
    ['Valor recuperable', 'El mayor entre el valor en uso y el valor razonable menos los costes de venta.'],
    ['Valor en uso', 'Valor actual del dinero que se espera obtener usando un activo.'],
    ['Fondo de comercio', 'Exceso pagado por una empresa sobre el valor razonable de sus activos menos sus deudas.'],
    ['Descuento de efectos', 'Adelanto del banco sobre una factura o letra. Si el cliente no paga, responde la empresa.'],
    ['Factoring', 'Cesión de facturas de clientes para cobrarlas antes. Sin recurso, también se cede el riesgo de impago.'],
    ['Confirming', 'Servicio por el que un banco gestiona los pagos de una empresa a sus proveedores, que pueden cobrar antes.'],
    ['Deuda financiera neta', 'Deuda financiera menos caja e inversiones a corto plazo.'],
    ['Prima de emisión', 'Lo que pagan los socios por una acción nueva por encima de su valor nominal.'],
    ['Reserva legal', 'Reserva obligatoria: el 10 % del beneficio hasta alcanzar el 20 % del capital social.'],
    ['Financiación espontánea', 'Deudas que nacen de la actividad, como proveedores, nóminas o impuestos pendientes.'],
    ['Provisión (pasivo)', 'Obligación actual de importe o fecha inciertos, con pago probable y estimación fiable.'],
    ['Contingencia', 'Obligación solo posible, o que no se puede estimar bien. Se informa de ella en la memoria.'],
    ['Coste amortizado', 'Valor de una deuda que reparte comisiones e intereses durante toda su vida.'],
    ['LTV', 'Préstamo dividido entre el valor del bien que lo garantiza.'],
    ['Periodo medio de maduración económico', 'Días que pasan desde que entra la materia prima hasta que se cobra la venta.'],
    ['Periodo medio de maduración financiero', 'Periodo económico menos los días que se tarda en pagar a los proveedores.'],
    ['NOF', 'Necesidades operativas de fondos: activo corriente necesario para trabajar menos la financiación espontánea.'],
    ['Financiación básica', 'Patrimonio neto más pasivo no corriente.']],

  tarjetas: [
    { id: 'df-t3-k1', leccion: 't3-leer', a: '¿Qué tres condiciones cumple un activo?', b: '<p>La empresa lo controla, viene de algo que ya ha pasado y es probable que dé beneficios.</p>' },
    { id: 'df-t3-k2', leccion: 't3-inmovilizado', a: '¿Qué se incluye en el coste de una máquina?', b: '<p>El precio, ya con descuentos, y lo necesario para que funcione: transporte, montaje y pruebas. El seguro anual y la formación son gastos.</p>' },
    { id: 'df-t3-k3', leccion: 't3-inmovilizado', a: '¿Cómo se calcula el valor recuperable?', b: '<p>Es el mayor entre el valor en uso y lo que se obtendría al venderlo, menos los costes de venta.</p>' },
    { id: 'df-t3-k4', leccion: 't3-inmovilizado', a: '¿Qué va al resultado al vender un inmovilizado?', b: '<p>El precio neto menos el valor contable en el día de la venta.</p>' },
    { id: 'df-t3-k5', leccion: 't3-intangibles', a: '¿Por qué tu propia marca no está en tu balance?', b: '<p>Se ha creado dentro de la empresa y no se puede separar con fiabilidad lo que costó.</p>' },
    { id: 'df-t3-k6', leccion: 't3-intangibles', a: '¿Cómo se calcula el fondo de comercio?', b: '<p>Precio pagado menos activos a valor razonable, después de restarles las deudas.</p>' },
    { id: 'df-t3-k7', leccion: 't3-existencias', a: '¿Con qué comparas las existencias para saber si son muchas?', b: '<p>Con el coste de ventas. Existencias medias / coste de ventas × 365 da los días de almacén.</p>' },
    { id: 'df-t3-k8', leccion: 't3-clientes', a: '¿Quién pierde si el cliente no paga una letra descontada?', b: '<p>La empresa que la descontó: debe devolver el dinero al banco.</p>' },
    { id: 'df-t3-k9', leccion: 't3-clientes', a: 'Factoring o confirming: ¿quién contrata cada uno?', b: '<p>El factoring, quien vende y quiere cobrar. El confirming, quien compra y organiza sus pagos.</p>' },
    { id: 'df-t3-k10', leccion: 't3-insolvencias', a: '¿Qué diferencia hay entre las cuentas 694 y 650?', b: '<p>La 694 es un deterioro por una duda de cobro y se puede revertir. La 650 es una pérdida definitiva.</p>' },
    { id: 'df-t3-k11', leccion: 't3-caja', a: '¿Qué es tener caja neta?', b: '<p>Que la caja y las inversiones a corto plazo superan a toda la deuda financiera.</p>' },
    { id: 'df-t3-k12', leccion: 't3-patrimonio', a: '¿Cuándo dejas de dotar la reserva legal?', b: '<p>Cuando llega al 20 % del capital social. Hasta entonces recibe el 10 % del beneficio.</p>' },
    { id: 'df-t3-k13', leccion: 't3-patrimonio', a: '¿Qué cambia al aprobar un dividendo y qué cambia al pagarlo?', b: '<p>Al aprobarlo baja el patrimonio neto y sube el pasivo. Al pagarlo bajan el pasivo y la caja.</p>' },
    { id: 'df-t3-k14', leccion: 't3-pasivo', a: '¿Por qué una póliza de crédito no es financiación espontánea?', b: '<p>Porque hay que pedirla y negociarla, y cobra intereses.</p>' },
    { id: 'df-t3-k15', leccion: 't3-pasivo', a: 'Facturas 1.000 € más IVA. ¿Qué ingreso tienes?', b: '<p>1.000 €. El IVA es una deuda con Hacienda, aunque el cliente aún no te haya pagado.</p>' },
    { id: 'df-t3-k16', leccion: 't3-provisiones', a: '¿Qué tres condiciones exige una provisión?', b: '<p>Obligación actual por algo que ya ha pasado, pago probable e importe estimable con fiabilidad.</p>' },
    { id: 'df-t3-k17', leccion: 't3-prestamos', a: '¿Qué es constante en el préstamo francés y qué en el alemán?', b: '<p>En el francés, la cuota. En el alemán, el principal que se devuelve.</p>' },
    { id: 'df-t3-k18', leccion: 't3-prestamos', a: '¿Qué parte de un préstamo pasa a corto plazo al cierre?', b: '<p>El principal que vence en los doce meses siguientes. Los intereses futuros no, porque aún no se deben.</p>' },
    { id: 'df-t3-k19', leccion: 't3-ciclo', a: '¿Qué flujo se usa para los días de cobro y cuál para los de pago?', b: '<p>Las ventas para los de cobro y las compras para los de pago.</p>' },
    { id: 'df-t3-k20', leccion: 't3-ciclo', a: '¿Qué significa un ciclo financiero negativo?', b: '<p>Que la empresa cobra antes de pagar: sus proveedores financian la actividad.</p>' },
    { id: 'df-t3-k21', leccion: 't3-nof', a: '¿Cómo se calculan las NOF?', b: '<p>Caja necesaria + existencias + clientes − proveedores − otras deudas espontáneas.</p>' },
    { id: 'df-t3-k22', leccion: 't3-nof', a: '¿Cuáles son las dos fórmulas del fondo de maniobra?', b: '<p>Activo corriente − pasivo corriente. También patrimonio neto + pasivo no corriente − activo no corriente.</p>' },
    { id: 'df-t3-k23', leccion: 't3-equilibrio', a: '¿Qué pasa si las NOF son mayores que el fondo de maniobra?', b: '<p>Falta dinero para el día a día y hay que pedirlo a corto plazo.</p>' },
    { id: 'df-t3-k24', leccion: 't3-equilibrio', a: '¿Por qué crecer deprisa puede dejarte sin dinero?', b: '<p>Porque las NOF suben con las ventas y el fondo de maniobra no crece solo.</p>' }],

  diferenciar: [
    { id: 'df-t3-d1', tipo: 'clasificar', titulo: '¿Cambia las NOF o el fondo de maniobra?', categorias: ['Suben las NOF', 'Bajan las NOF', 'Sube el fondo de maniobra', 'Baja el fondo de maniobra'],
      items: [
        ['Los clientes tardan 20 días más en pagar', 0, 'Crece el saldo de clientes.'],
        ['Se guarda más mercancía por seguridad', 0, 'Crecen las existencias.'],
        ['Los proveedores aceptan cobrar más tarde', 1, 'Crece la financiación espontánea.'],
        ['Se liquida un almacén que no hacía falta', 1, 'Bajan las existencias.'],
        ['Los socios aportan dinero nuevo', 2, 'Crece el patrimonio neto.'],
        ['Se cambia una póliza por un préstamo a 8 años', 2, 'La deuda pasa a ser financiación básica.'],
        ['Se compra una nave al contado', 3, 'Crece el activo no corriente sin financiación nueva.'],
        ['Se aprueba un dividendo', 3, 'Baja el patrimonio neto y nace una deuda a corto.']],
      tabla: '<table><tr><th></th><th>NOF</th><th>Fondo de maniobra</th></tr><tr><td>Qué es</td><td>Inversión necesaria</td><td>Financiación disponible</td></tr><tr><td>Qué lo mueve</td><td>Almacén, clientes, proveedores</td><td>Capital, beneficios, deuda a largo, inversiones</td></tr></table>' },
    { id: 'df-t3-d2', tipo: 'clasificar', titulo: '¿Provisión, contingencia o nada?', categorias: ['Provisión', 'Contingencia: memoria', 'Ni provisión ni contingencia'],
      items: [
        ['Reparaciones en garantía de lo vendido, con coste conocido por experiencia', 0, 'Hay obligación, es probable y se puede estimar.'],
        ['Demanda que probablemente se perderá, por unos 30.000 €', 0, 'Cumple las tres condiciones.'],
        ['Obligación de retirar una grúa al acabar un alquiler, con presupuesto', 0, 'El contrato obliga y hay una cifra.'],
        ['Demanda que quizá se pierda, aunque es menos probable', 1, 'El pago es posible, pero no probable.'],
        ['Daño que habrá que pagar, sin manera de estimar cuánto', 1, 'Falta una estimación fiable.'],
        ['Plan para renovar el mobiliario el año próximo', 2, 'No hay obligación: se puede cancelar.'],
        ['Pérdidas que se esperan el año que viene', 2, 'Todavía no han ocurrido ni se deben a nadie.']],
      tabla: '<table><tr><th></th><th>Provisión</th><th>Contingencia</th></tr><tr><td>Obligación</td><td>Existe hoy</td><td>Solo posible, o no se puede medir</td></tr><tr><td>Dónde está</td><td>Pasivo y resultado</td><td>Memoria</td></tr></table>' },
    { id: 'df-t3-d3', tipo: 'relacionar', titulo: 'Cada plazo y su cálculo', pregunta: '¿Con qué se calcula?',
      pares: [['Días de materia prima', 'Materias primas / consumo × 365'], ['Días de fabricación', 'Productos en curso / coste de producción × 365'], ['Días de venta', 'Productos terminados / coste de ventas × 365'], ['Días de cobro', 'Clientes / ventas × 365'], ['Días de pago', 'Proveedores / compras × 365'], ['Ciclo financiero', 'Ciclo económico − días de pago']] },
    { id: 'df-t3-d4', tipo: 'relacionar', titulo: 'Necesidad y herramienta', pregunta: '¿Qué encaja mejor?',
      pares: [['Cobrar hoy una letra y seguir respondiendo por ella', 'Descuento de efectos'], ['Vender las facturas con su riesgo de impago', 'Factoring sin recurso'], ['Organizar los pagos a muchos proveedores', 'Confirming'], ['Cubrir un pico de NOF de tres meses', 'Póliza de crédito'], ['Pagar una nave que durará 30 años', 'Préstamo a largo plazo'], ['Usar un sobrante que hará falta en seis meses', 'Inversión a corto plazo']] },
    { id: 'df-t3-d5', tipo: 'clasificar', titulo: '¿Entra en el activo?', categorias: ['Sí, en el no corriente', 'Sí, en el corriente', 'No es un activo'],
      items: [
        ['Una patente comprada', 0, 'Es un intangible identificable y con precio.'],
        ['El fondo de comercio de una empresa adquirida', 0, 'Se ha pagado por él.'],
        ['Pisos construidos para alquilar', 0, 'Son inversiones inmobiliarias.'],
        ['Pisos construidos para vender', 1, 'Son existencias, aunque se tarde en venderlos.'],
        ['Un seguro pagado para los próximos meses', 1, 'Es un gasto anticipado.'],
        ['La marca propia, muy conocida', 2, 'Se ha creado dentro de la empresa.'],
        ['Una máquina que se comprará en mayo', 2, 'Todavía no ha ocurrido.'],
        ['La experiencia de la plantilla', 2, 'La empresa no la controla.']],
      tabla: '<table><tr><th>Pregunta</th><th>Si la respuesta es no</th></tr><tr><td>¿Ya ha ocurrido?</td><td>No es un activo</td></tr><tr><td>¿Lo controla la empresa?</td><td>No es un activo</td></tr><tr><td>¿Es para el ciclo normal o se tiene para vender?</td><td>Es no corriente</td></tr></table>' }],

  problemas: [
    { id: 'df-t3-p1', leccion: 't3-leer', bloque: 'Balance y patrimonio', titulo: 'Montar el balance de una floristería', tipo: 'num', nivel: 1, fuente: 'Ejercicio propio',
      texto: '<p>Una floristería tiene: local 95.000 €, furgoneta 14.000 €, flores y macetas 6.500 €, clientes 3.200 € y bancos 8.300 €. Debe 52.000 € de un préstamo, de los que 6.000 € vencen este año, y 5.000 € a proveedores. Ordena el balance.</p>',
      pista: 'El patrimonio neto es lo que queda al restar todas las deudas al activo.',
      apartados: [
        { texto: 'Activo total', valor: 127000, unidad: '€', calc: () => 95000 + 14000 + 6500 + 3200 + 8300 },
        { texto: 'Patrimonio neto', valor: 70000, unidad: '€', calc: () => 127000 - 52000 - 5000 },
        { texto: 'Pasivo corriente', valor: 11000, unidad: '€', calc: () => 6000 + 5000 },
        { texto: 'Fondo de maniobra', valor: 7000, unidad: '€', calc: () => 6500 + 3200 + 8300 - 11000 }],
      explica: '<ol><li>Activo: 95.000 + 14.000 + 6.500 + 3.200 + 8.300 = 127.000 €.</li><li>Deudas: 52.000 + 5.000 = 57.000 €. Patrimonio neto: 70.000 €.</li><li>Vencen pronto 6.000 € del préstamo y 5.000 € a proveedores: 11.000 €.</li><li>Activo corriente: 18.000 €. Fondo de maniobra: 18.000 − 11.000 = 7.000 €.</li></ol>' },
    { id: 'df-t3-p2', leccion: 't3-inmovilizado', bloque: 'Activo no corriente', titulo: 'Vida completa de una excavadora', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Una excavadora cuesta 88.000 € y se pagan 4.000 € por el transporte. Dura 8 años y tendrá un valor residual de 12.000 €. Se amortiza de forma lineal. Al final del año 3, su valor en uso es 55.000 € y la venta neta sería de 51.000 €.</p>',
      pista: 'Calcula primero el valor contable tras tres cuotas. Después compáralo con el mayor de los otros dos.',
      apartados: [
        { texto: 'Cuota anual', valor: 10000, unidad: '€', calc: () => (88000 + 4000 - 12000) / 8 },
        { texto: 'Valor contable al final del año 3, antes del deterioro', valor: 62000, unidad: '€', calc: () => 92000 - 3 * 10000 },
        { texto: 'Deterioro', valor: 7000, unidad: '€', calc: () => 62000 - Math.max(55000, 51000) },
        { texto: 'Cuota del año 4, con la misma vida y valor residual', valor: 8600, unidad: '€', calc: () => (55000 - 12000) / 5 }],
      explica: '<ol><li>Coste: 92.000 €. Cuota: (92.000 − 12.000) / 8 = 10.000 €.</li><li>Valor contable: 92.000 − 30.000 = 62.000 €.</li><li>Valor recuperable: 55.000 €, el mayor. Deterioro: 7.000 €.</li><li>Quedan 5 años y se parte de 55.000 €: (55.000 − 12.000) / 5 = 8.600 €.</li></ol>' },
    { id: 'df-t3-p3', leccion: 't3-intangibles', bloque: 'Activo no corriente', titulo: 'La compra de una cervecera', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Una empresa compra una cervecera pequeña por 910.000 €. En los libros de la cervecera hay activos por 800.000 €, pero su terreno vale 150.000 € más de lo que figura. Sus deudas son 260.000 €. El fondo de comercio se amortiza en 10 años.</p>',
      pista: 'Usa el valor razonable de los activos, no el de los libros.',
      apartados: [
        { texto: 'Activos netos a valor razonable', valor: 690000, unidad: '€', calc: () => 800000 + 150000 - 260000 },
        { texto: 'Fondo de comercio', valor: 220000, unidad: '€', calc: () => 910000 - 690000 },
        { texto: 'Amortización anual del fondo de comercio', valor: 22000, unidad: '€', calc: () => 220000 / 10 }],
      explica: '<ol><li>Activos a valor razonable: 950.000 €. Menos deudas: 690.000 €.</li><li>Fondo de comercio: 910.000 − 690.000 = 220.000 €.</li><li>Entre diez años: 22.000 € al año.</li></ol><p>Se han dejado fuera los efectos de los impuestos.</p>' },
    { id: 'df-t3-p4', leccion: 't3-existencias', bloque: 'Existencias y CMV', titulo: 'Tres productos en el almacén', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Al cierre hay 100 mochilas, 60 tiendas de campaña y 200 linternas. Una mochila costó 30 € y se venderá a 45 €. Una tienda costó 80 € y se venderá a 70 €. Una linterna costó 9 € y se venderá a 8 €. Vender cada artículo cuesta 2 €.</p>',
      pista: 'Compara producto a producto. Una mochila que gana no compensa una linterna que pierde.',
      apartados: [
        { texto: 'Deterioro de las tiendas', valor: 720, unidad: '€', calc: () => 60 * (80 - 68) },
        { texto: 'Deterioro de las linternas', valor: 600, unidad: '€', calc: () => 200 * (9 - 6) },
        { texto: 'Valor del almacén en el balance', valor: 8280, unidad: '€', calc: () => 100 * 30 + 60 * 68 + 200 * 6 }],
      explica: '<ol><li>Mochilas: se recuperan 43 € y costaron 30 €. No hay deterioro y siguen a su coste.</li><li>Tiendas: se recuperan 68 €. Pérdida: 60 × 12 = 720 €.</li><li>Linternas: se recuperan 6 €. Pérdida: 200 × 3 = 600 €.</li><li>Balance: 3.000 + 4.080 + 1.200 = 8.280 €.</li></ol>' },
    { id: 'df-t3-p5', leccion: 't3-clientes', bloque: 'Clientes y cobros', titulo: 'Descontar o vender la factura', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Una factura de 40.000 € vence dentro de 90 días. El banco la descuenta al 7 % anual más 60 € de comisión. Una empresa de factoring sin recurso ofrece 38.400 €. Usa años de 360 días.</p>',
      pista: 'El dinero no es lo único que cambia: piensa quién responde si el cliente no paga.',
      apartados: [
        { texto: 'Dinero que entra con el descuento', valor: 39240, unidad: '€', calc: () => 40000 - 40000 * 0.07 * 90 / 360 - 60 },
        { texto: 'Coste del factoring', valor: 1600, unidad: '€', calc: () => 40000 - 38400 },
        { texto: 'Cuánto pagas de más por quitarte el riesgo', valor: 840, unidad: '€', calc: () => 39240 - 38400 }],
      explica: '<ol><li>Descuento: 700 € de intereses y 60 € de comisión. Entran 39.240 €.</li><li>Factoring: 40.000 − 38.400 = 1.600 €.</li><li>La diferencia es 840 €. Compensa si crees que la pérdida esperada por impago es mayor que esa cifra.</li></ol>' },
    { id: 'df-t3-p6', leccion: 't3-insolvencias', bloque: 'Clientes y cobros', titulo: 'Un cliente dudoso en dos años', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>En 2027 un cliente que debe 15.000 € entra en concurso y se espera cobrar el 40 %. En 2028 paga 8.500 € y el resto se pierde para siempre. Usa el signo menos si el resultado baja.</p>',
      pista: 'En 2028 compara lo cobrado con el valor neto que quedaba.',
      apartados: [
        { texto: 'Efecto en el resultado de 2027', valor: -9000, unidad: '€', calc: () => -15000 * 0.6 },
        { texto: 'Valor neto del crédito al cierre de 2027', valor: 6000, unidad: '€', calc: () => 15000 * 0.4 },
        { texto: 'Efecto en el resultado de 2028', valor: 2500, unidad: '€', calc: () => 8500 - 6000 }],
      explica: '<ol><li>Se espera perder el 60 %: 9.000 €.</li><li>Queda un valor neto de 6.000 €.</li><li>Entran 8.500 €: el resultado mejora 2.500 €.</li></ol><p>Comprobación: −9.000 + 2.500 = −6.500 €, justo lo que no se ha cobrado.</p>' },
    { id: 'df-t3-p7', leccion: 't3-patrimonio', bloque: 'Balance y patrimonio', titulo: 'Ampliar, ganar y repartir', tipo: 'num', nivel: 3, fuente: 'Ejercicio propio',
      texto: '<p>Una sociedad empieza con un capital de 100.000 €, una reserva legal de 15.000 € y otras reservas de 45.000 €. En enero emite 10.000 acciones de 2 € de nominal a 5 € cada una. Al acabar el año ha ganado 80.000 €. La junta dota la reserva legal, reparte 30.000 € de dividendo y lleva el resto a reservas voluntarias.</p>',
      pista: 'La ampliación sube el capital y con él el tope de la reserva legal.',
      apartados: [
        { texto: 'Capital social tras la ampliación', valor: 120000, unidad: '€', calc: () => 100000 + 10000 * 2 },
        { texto: 'Prima de emisión', valor: 30000, unidad: '€', calc: () => 10000 * 3 },
        { texto: 'Dotación a la reserva legal', valor: 8000, unidad: '€', calc: () => Math.min(0.1 * 80000, 0.2 * 120000 - 15000) },
        { texto: 'Dotación a reservas voluntarias', valor: 42000, unidad: '€', calc: () => 80000 - 8000 - 30000 },
        { texto: 'Patrimonio neto tras el reparto', valor: 260000, unidad: '€', calc: () => 100000 + 15000 + 45000 + 50000 + 80000 - 30000 }],
      explica: '<ol><li>Capital: 100.000 + 20.000 = 120.000 €. Prima: 10.000 × 3 = 30.000 €.</li><li>El 10 % del beneficio son 8.000 €. El tope es 24.000 € y faltaban 9.000 €: se dotan los 8.000 €.</li><li>Voluntarias: 80.000 − 8.000 − 30.000 = 42.000 €.</li><li>Patrimonio neto: 160.000 + 50.000 + 80.000 − 30.000 = 260.000 €. Pasar beneficio a reservas no lo cambia; repartirlo, sí.</li></ol>' },
    { id: 'df-t3-p8', leccion: 't3-pasivo', bloque: 'Pasivo y deuda', titulo: 'El IVA de un trimestre', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>En un trimestre, una tienda de muebles factura 120.000 € sin IVA y compra por 70.000 € sin IVA. Todo lleva un 21 %. Al acabar el trimestre ha cobrado la mitad de lo facturado, con su IVA, y ha pagado todas las compras.</p>',
      pista: 'El IVA se liquida por lo facturado, no por lo cobrado.',
      apartados: [
        { texto: 'IVA a ingresar en Hacienda', valor: 10500, unidad: '€', calc: () => 0.21 * (120000 - 70000) },
        { texto: 'Ventas menos compras, sin IVA', valor: 50000, unidad: '€', calc: () => 120000 - 70000 },
        { texto: 'Dinero que entra menos el que sale, tras pagar el IVA (con signo)', valor: -22600, unidad: '€', calc: () => 0.5 * 120000 * 1.21 - 70000 * 1.21 - 10500 }],
      explica: '<ol><li>IVA: 25.200 − 14.700 = 10.500 €.</li><li>Ventas menos compras: 50.000 €. El IVA no cuenta.</li><li>Caja: cobra 72.600 €, paga 84.700 € a proveedores y 10.500 € a Hacienda: −22.600 €.</li></ol><p>Ha vendido más de lo que ha comprado y, aun así, tiene menos dinero.</p>' },
    { id: 'df-t3-p9', leccion: 't3-provisiones', bloque: 'Pasivo y deuda', titulo: 'Desmontar un parque de atracciones', tipo: 'num', nivel: 3, fuente: 'Ejercicio propio',
      texto: '<p>Un parque tendrá que limpiar un terreno que ya ha contaminado. Pagará 80.000 € dentro de 3 años y usa un tipo del 5 %. Al llegar el momento, la limpieza cuesta 77.000 €.</p>',
      pista: 'Trae el pago a hoy y hazlo crecer al 5 % cada año.',
      apartados: [
        { texto: 'Provisión que se dota hoy', valor: 69107.01, unidad: '€', tol: 0.001, calc: () => 80000 / 1.05 ** 3 },
        { texto: 'Gasto financiero del primer año', valor: 3455.35, unidad: '€', tol: 0.002, calc: () => 80000 / 1.05 ** 3 * 0.05 },
        { texto: 'Efecto en el resultado al pagar (con signo)', valor: 3000, unidad: '€', calc: () => 80000 - 77000 }],
      explica: r`<ol><li>Valor actual: \( 80\,000 / 1{,}05^3 = 69\,107{,}01 \) €.</li><li>Primer año: 69.107,01 × 0,05 = 3.455,35 €.</li><li>Al tercer año la provisión vale 80.000 € y se pagan 77.000 €. Sobran 3.000 €, que mejoran el resultado.</li></ol>` },
    { id: 'df-t3-p10', leccion: 't3-prestamos', bloque: 'Pasivo y deuda', titulo: 'Un préstamo francés, año a año', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Una empresa pide 100.000 € a 5 años al 7 % anual, con cuotas anuales iguales al final de cada año.</p>',
      pista: 'Primero la cuota. Después, intereses del año, principal y deuda que queda.',
      apartados: [
        { texto: 'Cuota anual', valor: 24389.07, unidad: '€', tol: 0.0005, calc: () => 100000 * 0.07 / (1 - 1.07 ** -5) },
        { texto: 'Principal devuelto el primer año', valor: 17389.07, unidad: '€', tol: 0.0005, calc: () => 100000 * 0.07 / (1 - 1.07 ** -5) - 7000 },
        { texto: 'Intereses del segundo año', valor: 5782.77, unidad: '€', tol: 0.001, calc: () => 0.07 * (100000 - (100000 * 0.07 / (1 - 1.07 ** -5) - 7000)) },
        { texto: 'Intereses totales', valor: 21945.35, unidad: '€', tol: 0.002, calc: () => 5 * 100000 * 0.07 / (1 - 1.07 ** -5) - 100000 }],
      explica: r`<p>La cuota sale de la fórmula:</p>\[ C = \frac{100\,000 \cdot 0{,}07}{1 - 1{,}07^{-5}} = 24\,389{,}07\ \text{€} \]<ol><li>Primer año: 7.000 € de intereses y 17.389,07 € de principal.</li><li>Quedan 82.610,93 €. Intereses del segundo: 5.782,77 €.</li><li>Se pagan 5 cuotas: 121.945,35 €. Intereses totales: 21.945,35 €.</li></ol>` },
    { id: 'df-t3-p11', leccion: 't3-prestamos', bloque: 'Pasivo y deuda', titulo: 'El mismo dinero en tres sistemas', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Un préstamo de 50.000 € a 5 años al 6 % anual. Compara los intereses totales y mira cómo queda en el balance el alemán después del primer pago.</p>',
      pista: 'En el alemán se devuelven 10.000 € al año. En el americano, nada hasta el final.',
      apartados: [
        { texto: 'Intereses totales, alemán', valor: 9000, unidad: '€', calc: () => 0.06 * (50000 + 40000 + 30000 + 20000 + 10000) },
        { texto: 'Intereses totales, americano', valor: 15000, unidad: '€', calc: () => 5 * 0.06 * 50000 },
        { texto: 'Alemán: pasivo no corriente tras el primer pago', valor: 30000, unidad: '€', calc: () => 50000 - 10000 - 10000 }],
      explica: '<ol><li>Alemán: 6 % sobre 50.000, 40.000, 30.000, 20.000 y 10.000 €. En total, 9.000 €.</li><li>Americano: 3.000 € cada año durante 5 años: 15.000 €.</li><li>Tras el primer pago se deben 40.000 €. Vencen en un año 10.000 € y quedan 30.000 € a largo plazo.</li></ol>' },
    { id: 'df-t3-p12', leccion: 't3-ciclo', bloque: 'Circulante y equilibrio', titulo: 'El ciclo de una fábrica de zapatos', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Datos anuales: consumo de cuero 182.500 €, coste de producción 365.000 €, coste de ventas 365.000 €, ventas 547.500 €, compras 182.500 €. Saldos medios: cuero 15.000 €, zapatos en curso 8.000 €, zapatos terminados 25.000 €, clientes 90.000 € y proveedores 22.500 €.</p>',
      pista: 'Cada saldo con su flujo. Los clientes, con las ventas; los proveedores, con las compras.',
      apartados: [
        { texto: 'Días de cuero en almacén', valor: 30, unidad: 'días', tolAbs: 0.1, calc: () => 15000 / 182500 * 365 },
        { texto: 'Días de cobro', valor: 60, unidad: 'días', tolAbs: 0.1, calc: () => 90000 / 547500 * 365 },
        { texto: 'Ciclo económico', valor: 123, unidad: 'días', tolAbs: 0.2, calc: () => 30 + 8000 / 365000 * 365 + 25000 / 365000 * 365 + 60 },
        { texto: 'Ciclo financiero', valor: 78, unidad: 'días', tolAbs: 0.2, calc: () => 123 - 22500 / 182500 * 365 }],
      explica: '<ol><li>Cuero: 15.000 / 500 al día = 30 días.</li><li>Fabricación: 8.000 / 1.000 = 8 días. Venta: 25.000 / 1.000 = 25 días.</li><li>Cobro: 90.000 / 1.500 = 60 días.</li><li>Económico: 30 + 8 + 25 + 60 = 123 días.</li><li>Pago: 22.500 / 500 = 45 días. Financiero: 123 − 45 = 78 días.</li></ol>' },
    { id: 'df-t3-p13', leccion: 't3-nof', bloque: 'Circulante y equilibrio', titulo: 'NOF, fondo de maniobra y póliza', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Balance de una empresa de catering: activo no corriente 160.000 €, existencias 22.000 €, clientes 74.000 € y caja 4.000 €, toda necesaria. Patrimonio neto 118.000 €, préstamo a largo plazo 60.000 €, proveedores 31.000 €, impuestos y nóminas pendientes 11.000 € y póliza de crédito 40.000 €.</p>',
      pista: 'La póliza no entra en las NOF. Al final debe cuadrar con el déficit.',
      apartados: [
        { texto: 'NOF', valor: 58000, unidad: '€', calc: () => 4000 + 22000 + 74000 - 31000 - 11000 },
        { texto: 'Fondo de maniobra', valor: 18000, unidad: '€', calc: () => 118000 + 60000 - 160000 },
        { texto: 'Déficit de financiación', valor: 40000, unidad: '€', calc: () => 58000 - 18000 }],
      explica: '<ol><li>NOF: 100.000 − 42.000 = 58.000 €.</li><li>Fondo de maniobra: 178.000 − 160.000 = 18.000 €. También sale con activo corriente menos pasivo corriente: 100.000 − 82.000.</li><li>Déficit: 40.000 €, justo el importe de la póliza.</li></ol>' },
    { id: 'df-t3-p14', leccion: 't3-equilibrio', bloque: 'Circulante y equilibrio', titulo: 'Crecer un 50 % y buscar la salida', tipo: 'num', nivel: 3, fuente: 'Ejercicio propio',
      texto: '<p>Una empresa de baterías vende 730.000 € al año, todo a crédito, y cobra a 60 días. Tiene unas NOF de 150.000 € y un fondo de maniobra de 140.000 €. El año que viene venderá un 50 % más y las NOF crecerán igual. Retendrá 25.000 € de beneficio y no invertirá en activo no corriente.</p>',
      pista: 'Compara las NOF nuevas con el fondo de maniobra nuevo. Cada día de cobro equivale a las ventas de un día.',
      apartados: [
        { texto: 'NOF del año que viene', valor: 225000, unidad: '€', calc: () => 150000 * 1.5 },
        { texto: 'Déficit del año que viene', valor: 60000, unidad: '€', calc: () => 225000 - (140000 + 25000) },
        { texto: 'Días de cobro que habría que recortar para eliminarlo', valor: 20, unidad: 'días', tolAbs: 0.1, calc: () => 60000 / (730000 * 1.5 / 365) }],
      explica: '<ol><li>NOF: 150.000 × 1,5 = 225.000 €.</li><li>Fondo de maniobra: 140.000 + 25.000 = 165.000 €. Faltan 60.000 €.</li><li>Las ventas diarias serán 1.095.000 / 365 = 3.000 €. Hay que cobrar 60.000 / 3.000 = 20 días antes.</li></ol><p>Si los clientes no aceptan cobrar a 40 días, hará falta capital o deuda a largo plazo.</p>' }],

  preguntas: [
    { id: 'df-t3-q1', leccion: 't3-leer', bloque: 'Leer el balance', tipo: 'una', nivel: 2, correcta: 0, fuente: P + '4', texto: 'Dos empresas tienen el mismo activo. La primera se financia con un 20 % de patrimonio neto y la segunda con un 70 %. ¿Qué puedes asegurar?',
      opciones: ['La primera está más endeudada', 'La primera gana más dinero', 'La segunda tiene más caja', 'La segunda es más antigua'],
      porque: ['', 'El balance no da el beneficio con ese dato.', 'El patrimonio neto no dice en qué está invertido el dinero.', 'Puede haber recibido mucho capital recién creada.'],
      explica: '<p>Si el 20 % es patrimonio neto, el 80 % son deudas. En la segunda, solo el 30 %.</p>' },
    { id: 'df-t3-q2', leccion: 't3-leer', bloque: 'Leer el balance', tipo: 'una', nivel: 2, correcta: 0, fuente: P + '5–7', texto: 'Una empresa decide vender una nave que ya no usa y la venderá en los próximos meses. ¿Dónde se presenta?',
      opciones: ['En el activo corriente, como mantenida para la venta', 'En existencias, porque se va a vender', 'En el activo no corriente, hasta que se cobre', 'Fuera del balance, porque ya no se usa'],
      porque: ['', 'Las existencias son lo que la empresa vende en su actividad normal.', 'Si se cumplen las condiciones, cambia de sitio antes de venderse.', 'Sigue siendo suya y vale dinero.'],
      explica: '<p>El modelo oficial tiene un apartado del activo corriente para los activos no corrientes que se van a vender pronto.</p>' },
    { id: 'df-t3-q3', leccion: 't3-inmovilizado', bloque: 'Activo no corriente', tipo: 'num', nivel: 2, valor: 4500, unidad: '€', tol: 0.001, calc: () => 26500 - (40000 - (40000 - 4000) / 8 * 4), fuente: P + '17–19', texto: 'Un robot costó 40.000 €, con un valor residual de 4.000 € y 8 años de vida. Se vende a los 4 años por 26.500 €. ¿Qué ganancia da?',
      explica: '<p>Cuota: 36.000 / 8 = 4.500 €. Tras 4 años, valor contable 40.000 − 18.000 = 22.000 €. Ganancia: 26.500 − 22.000 = 4.500 €.</p>' },
    { id: 'df-t3-q4', leccion: 't3-inmovilizado', bloque: 'Activo no corriente', tipo: 'una', nivel: 2, correcta: 0, fuente: P + '17', texto: 'Una empresa reconoce un deterioro de 10.000 € en una máquina. ¿Qué ocurre con la amortización de los años siguientes, si no cambian la vida útil ni el valor residual?',
      opciones: ['Baja, porque queda menos valor por repartir', 'Sube, porque la máquina se gasta antes', 'No cambia, porque la cuota ya estaba fijada', 'Desaparece, porque ya hay una pérdida'],
      porque: ['', 'La vida útil no ha cambiado.', 'Se vuelve a calcular con el nuevo valor contable.', 'La máquina se sigue usando y gastando.'],
      explica: '<p>La nueva cuota reparte el valor contable tras el deterioro, menos el residual, entre los años que quedan.</p>' },
    { id: 'df-t3-q5', leccion: 't3-intangibles', bloque: 'Activo no corriente', tipo: 'una', nivel: 2, correcta: 0, fuente: P + '22', texto: 'Una empresa paga 300.000 € por otra cuyos activos valen 420.000 € y cuyas deudas son 170.000 €. ¿Qué fondo de comercio surge?',
      opciones: ['50.000 €', '120.000 €', '250.000 €', 'Ninguno, porque paga menos que sus activos'],
      porque: ['', 'Has comparado el precio con el activo total, sin restar las deudas.', 'Ese es el valor de los activos netos.', 'También asume las deudas: hay que restarlas.'],
      explica: '<p>Activos netos: 420.000 − 170.000 = 250.000 €. Fondo de comercio: 300.000 − 250.000 = 50.000 €.</p>' },
    { id: 'df-t3-q6', leccion: 't3-existencias', bloque: 'Existencias y CMV', tipo: 'una', nivel: 3, correcta: 0, fuente: P + '24–25', texto: 'Las existencias de una empresa pasan de 100.000 a 130.000 € y su coste de ventas, de 500.000 a 780.000 €. ¿Qué ha pasado con los días de almacén?',
      opciones: ['Han bajado de 73 a unos 61', 'Han subido un 30 %', 'Han subido de 73 a unos 95', 'No han cambiado, porque suben las dos cifras'],
      porque: ['', 'Eso es lo que suben las existencias, no los días.', 'Has dividido entre el coste de ventas del año anterior.', 'Suben las dos, pero no en la misma proporción.'],
      explica: '<p>Antes: 100 / 500 × 365 = 73 días. Ahora: 130 / 780 × 365 ≈ 61 días. El almacén rota más deprisa.</p>' },
    { id: 'df-t3-q7', leccion: 't3-clientes', bloque: 'Clientes y cobros', tipo: 'una', nivel: 2, correcta: 0, fuente: P + '34–40', texto: 'Una empresa quiere cobrar ya y no volver a preocuparse si su cliente no paga. ¿Qué le conviene?',
      opciones: ['Factoring sin recurso', 'Descuento de la factura', 'Gestión de cobro en el banco', 'Confirming para sus proveedores'],
      porque: ['', 'Cobra ya, pero sigue respondiendo del impago.', 'Ni adelanta el dinero ni quita el riesgo.', 'Organiza sus pagos, no sus cobros.'],
      explica: '<p>Es la única opción que adelanta el dinero y además traspasa el riesgo.</p>' },
    { id: 'df-t3-q8', leccion: 't3-insolvencias', bloque: 'Clientes y cobros', tipo: 'varias', nivel: 2, correcta: [0, 1], fuente: P + '41–47', texto: 'Se reconoce un deterioro de 3.000 € por un cliente dudoso. ¿Qué es cierto? Marca todas.',
      opciones: ['Baja el resultado del año', 'Baja el valor neto del activo', 'Baja la caja', 'Desaparece el derecho a cobrar'],
      porque: ['', '', 'No se paga ni se cobra nada.', 'El derecho sigue: solo se corrige su valor.'],
      explica: '<p>Es una pérdida estimada. El activo vale menos y el resultado baja, sin mover dinero ni renunciar al cobro.</p>' },
    { id: 'df-t3-q9', leccion: 't3-caja', bloque: 'Tesorería', tipo: 'una', nivel: 2, correcta: 0, fuente: P + '49–52', texto: 'Una empresa tiene una deuda financiera de 90 M€ y una caja de 130 M€. ¿Cómo se describe?',
      opciones: ['Tiene una caja neta de 40 M€', 'Tiene una deuda neta de 40 M€', 'Tiene una deuda neta de 220 M€', 'Tiene un fondo de maniobra de 40 M€'],
      porque: ['', 'El signo es el contrario: hay más caja que deuda.', 'La caja se resta, no se suma.', 'El fondo de maniobra necesita todo el activo y el pasivo corrientes.'],
      explica: '<p>90 − 130 = −40 M€ de deuda neta. Como es negativa, se habla de caja neta.</p>' },
    { id: 'df-t3-q10', leccion: 't3-patrimonio', bloque: 'Balance y patrimonio', tipo: 'num', nivel: 2, valor: 4000, unidad: '€', tol: 0.001, calc: () => Math.min(0.1 * 70000, 0.2 * 300000 - 56000), fuente: P + '59–61', texto: 'Una sociedad gana 70.000 €. Tiene un capital de 300.000 € y una reserva legal de 56.000 €. ¿Cuánto debe dotar?',
      explica: '<p>El 10 % serían 7.000 €, pero el tope es 60.000 € y solo faltan 4.000 €.</p>' },
    { id: 'df-t3-q11', leccion: 't3-patrimonio', bloque: 'Balance y patrimonio', tipo: 'una', nivel: 2, correcta: 0, fuente: P + '61–62', texto: 'Una empresa compra sus propias acciones por 50.000 €. ¿Qué efecto tiene?',
      opciones: ['Bajan la caja y el patrimonio neto', 'Baja la caja y sube el inmovilizado', 'Baja la caja y sube el gasto financiero', 'Sube el pasivo y baja el patrimonio neto'],
      porque: ['', 'No es una inversión en otra empresa.', 'No es un gasto: se devuelve dinero a socios.', 'Se paga con caja y no nace ninguna deuda.'],
      explica: '<p>Es una manera de devolver dinero a algunos socios. Las acciones propias restan en el patrimonio neto.</p>' },
    { id: 'df-t3-q12', leccion: 't3-pasivo', bloque: 'Pasivo y deuda', tipo: 'una', nivel: 2, correcta: 0, fuente: P + '74–78', texto: 'Una empresa factura en marzo 20.000 € más un 21 % de IVA y cobrará en octubre. No está en ningún régimen especial. ¿Qué aparece en marzo?',
      opciones: ['Un ingreso de 20.000 € y una deuda con Hacienda de 4.200 €', 'Un ingreso de 24.200 € y ninguna deuda con Hacienda', 'Un ingreso de 20.000 €, y el IVA cuando se cobre', 'Ningún ingreso hasta octubre, por no haber cobrado'],
      porque: ['', 'El IVA no es de la empresa.', 'En el régimen general se declara al facturar.', 'El ingreso se devenga al vender.'],
      explica: '<p>Clientes sube 24.200 €: 20.000 € son ingreso y 4.200 €, deuda con Hacienda.</p>' },
    { id: 'df-t3-q13', leccion: 't3-provisiones', bloque: 'Pasivo y deuda', tipo: 'una', nivel: 2, correcta: 0, fuente: P + '80–86', texto: 'Una sentencia obliga a pagar 18.000 €, justo lo que se había provisionado el año anterior. ¿Qué pasa al pagar?',
      opciones: ['Bajan la caja y la provisión; el resultado no cambia', 'Bajan la caja y el resultado; la provisión se mantiene', 'Baja la provisión y mejora el resultado', 'Baja la caja y sube el gasto del año'],
      porque: ['', 'El gasto ya se contó y la obligación desaparece.', 'Solo mejoraría si se pagara menos de lo previsto.', 'Se contaría dos veces el mismo gasto.'],
      explica: '<p>La pérdida ya estaba en el año anterior. Ahora solo se cancela la obligación con dinero.</p>' },
    { id: 'df-t3-q14', leccion: 't3-prestamos', bloque: 'Pasivo y deuda', tipo: 'una', nivel: 2, correcta: 0, fuente: P + '88–93', texto: 'Con el mismo importe, plazo y tipo, ¿por qué el préstamo americano paga más intereses en total?',
      opciones: ['Porque se debe todo el principal hasta el final', 'Porque su tipo de interés sube cada año', 'Porque se pagan más cuotas que en los otros', 'Porque los intereses se suman al principal'],
      porque: ['', 'El tipo es el mismo.', 'El número de pagos puede ser igual.', 'Los intereses se pagan cada año.'],
      explica: '<p>Los intereses se calculan sobre lo que se debe. Si no se devuelve nada hasta el final, la base no baja.</p>' },
    { id: 'df-t3-q15', leccion: 't3-prestamos', bloque: 'Pasivo y deuda', tipo: 'num', nivel: 2, valor: 3200, unidad: '€', tol: 0.001, calc: () => 0.05 * (80000 - 2 * 8000), fuente: P + '88–93', texto: 'Un préstamo de 80.000 € al 5 % devuelve 8.000 € de principal cada año. ¿Qué intereses se pagan el tercer año?',
      explica: '<p>Al empezar el tercer año se han devuelto 16.000 € y se deben 64.000 €. Intereses: 64.000 × 0,05 = 3.200 €.</p>' },
    { id: 'df-t3-q16', leccion: 't3-ciclo', bloque: 'Circulante y equilibrio', tipo: 'una', nivel: 2, correcta: 0, fuente: P + '107–108', texto: 'Una empresa consigue pagar a sus proveedores 15 días más tarde. ¿Qué pasa con sus ciclos?',
      opciones: ['Baja el financiero y el económico no cambia', 'Bajan los dos en 15 días', 'Baja el económico y el financiero no cambia', 'Sube el financiero en 15 días'],
      porque: ['', 'El económico solo mide almacén, fabricación, venta y cobro.', 'Está al revés.', 'Pagar más tarde acorta los días que hay que financiar.'],
      explica: '<p>El negocio tarda lo mismo en cobrar, pero la empresa pone el dinero durante 15 días menos.</p>' },
    { id: 'df-t3-q17', leccion: 't3-nof', bloque: 'Circulante y equilibrio', tipo: 'num', nivel: 2, valor: 34000, unidad: '€', tol: 0.001, calc: () => 2000 + 18000 + 45000 - 27000 - 4000, fuente: P + '105', texto: 'Una empresa necesita 2.000 € de caja, aunque tiene 12.000 €. Sus existencias son 18.000 €, sus clientes 45.000 €, sus proveedores 27.000 € y debe 4.000 € de impuestos. ¿Cuánto son sus NOF?',
      explica: '<p>Solo cuenta la caja necesaria: 2.000 + 18.000 + 45.000 − 27.000 − 4.000 = 34.000 €. Los otros 10.000 € son caja sobrante.</p>' },
    { id: 'df-t3-q18', leccion: 't3-nof', bloque: 'Circulante y equilibrio', tipo: 'una', nivel: 3, correcta: 0, fuente: P + '116–119', texto: 'Una empresa pasa a largo plazo 60.000 € que debía en una póliza a corto. ¿Qué cambia?',
      opciones: ['Sube el fondo de maniobra y las NOF no cambian', 'Bajan las NOF y el fondo de maniobra no cambia', 'Suben el fondo de maniobra y las NOF', 'No cambia nada, porque la deuda es la misma'],
      porque: ['', 'La póliza no formaba parte de las NOF.', 'Las NOF dependen de la actividad.', 'El total es el mismo, pero el plazo sí importa.'],
      explica: '<p>La financiación básica sube 60.000 € y con ella el fondo de maniobra. La necesidad del día a día es igual.</p>' },
    { id: 'df-t3-q19', leccion: 't3-equilibrio', bloque: 'Circulante y equilibrio', tipo: 'una', nivel: 3, correcta: 0, fuente: P + '122–124', texto: 'Una empresa lleva tres años con pérdidas. Sus plazos de cobro y pago no han cambiado y cada vez debe más al banco. ¿Dónde está el problema de fondo?',
      opciones: ['En el negocio: las pérdidas reducen el patrimonio neto', 'En las NOF: sus clientes pagan demasiado tarde', 'En el exceso de crecimiento de las ventas', 'En los intereses: con un tipo menor se resolvería'],
      porque: ['', 'Los plazos no han cambiado.', 'No hay ningún dato de crecimiento.', 'Ayudaría algo, pero no arregla un negocio que pierde dinero.'],
      explica: '<p>Cada pérdida resta patrimonio neto y fondo de maniobra. La deuda tapa el hueco, pero la causa es económica.</p>' },
    { id: 'df-t3-q20', leccion: 't3-equilibrio', bloque: 'Circulante y equilibrio', tipo: 'una', nivel: 2, correcta: 0, fuente: P + '113–114', texto: 'Un supermercado vende al contado, tiene poco almacén y paga a 45 días. ¿Por qué puede funcionar con un fondo de maniobra negativo?',
      opciones: ['Porque sus proveedores financian la actividad', 'Porque no tiene deudas a corto plazo', 'Porque su activo no corriente es muy pequeño', 'Porque los bancos le prestan sin intereses'],
      porque: ['', 'Tiene muchas: las de sus proveedores.', 'Sus tiendas y almacenes cuestan mucho.', 'No depende de un regalo del banco.'],
      explica: '<p>Cobra antes de pagar. Mientras las ventas sigan, siempre tiene dinero de sus proveedores.</p>' },
    { id: 'df-t3-x1', leccion: 't3-nof', paso: 't3-nof-paso-3', bloque: 'Circulante y equilibrio', tipo: 'una', nivel: 3, correcta: 0, fuente: 'Pregunta propia', texto: 'Una distribuidora tiene existencias de 26.000 €, clientes de 41.000 € y una caja de 9.000 €, toda necesaria. Debe 30.000 € a proveedores, 4.000 € a Hacienda y 12.000 € de una póliza a corto plazo. ¿Cuáles son sus NOF y su fondo de maniobra?',
      opciones: ['NOF 42.000 € y fondo de maniobra 30.000 €', 'NOF 30.000 € y fondo de maniobra 42.000 €', 'NOF 30.000 € y fondo de maniobra 30.000 €', 'NOF 46.000 € y fondo de maniobra 34.000 €'],
      porque: ['', 'Están cambiados: la póliza se resta en el fondo de maniobra, no en las NOF.', 'Resta la póliza en los dos, y es una deuda negociada.', 'Olvida la deuda con Hacienda.'],
      explica: '<p>Activo corriente: 76.000 €. NOF: 76.000 − 34.000 = 42.000 €. Fondo de maniobra: 76.000 − 46.000 = 30.000 €. La diferencia, 12.000 €, la cubre la póliza.</p>' },
    { id: 'df-t3-x2', leccion: 't3-inmovilizado', paso: 't3-inmovilizado-paso-3', bloque: 'Activo no corriente', tipo: 'una', nivel: 2, correcta: 0, fuente: 'Pregunta propia', texto: 'Una grúa costó 120.000 €, con un valor residual de 20.000 € y 10 años de vida. Se vende después de 4 años por 90.000 €. ¿Qué resultado da la venta?',
      opciones: ['Una ganancia de 10.000 €', 'Una pérdida de 30.000 €', 'Una ganancia de 70.000 €', 'Una ganancia de 18.000 €'],
      porque: ['', 'Compara el precio con el coste, sin contar lo amortizado.', 'Compara el precio con el valor residual.', 'Amortiza los 120.000 € enteros, sin quitar el valor residual.'],
      explica: '<p>Cuota: 100.000 / 10 = 10.000 €. En cuatro años, 40.000 €. Valor contable: 80.000 €. Ganancia: 90.000 − 80.000 = 10.000 €.</p>' },
    { id: 'df-t3-x3', leccion: 't3-inmovilizado', paso: 't3-inmovilizado-paso-1', bloque: 'Activo no corriente', tipo: 'num', nivel: 2, fuente: 'Pregunta propia', texto: 'Un restaurante compra un horno de 18.500 €, con un 5 % de descuento en la factura. Paga 380 € de transporte, 620 € de instalación y 450 € por el mantenimiento de su primer año. ¿Por cuánto entra el horno en el activo?',
      valor: 18575, unidad: '€', tol: 0.001, calc: () => 18500 * 0.95 + 380 + 620,
      explica: '<p>18.500 × 0,95 = 17.575 €. Con el transporte y la instalación, 18.575 €. El mantenimiento es un gasto: si lo sumas, te salen 19.025 €.</p>' },
    { id: 'df-t3-x4', leccion: 't3-clientes', paso: 't3-clientes-paso-2', bloque: 'Clientes y cobros', tipo: 'num', nivel: 2, fuente: 'Pregunta propia', texto: 'Una carpintería descuenta una letra de 24.000 € que vence dentro de 90 días. El banco cobra un 8 % anual, con años de 360 días, y una comisión del 0,4 %. ¿Cuánto dinero recibe?',
      valor: 23424, unidad: '€', tol: 0.001, calc: () => 24000 - 24000 * 0.08 * 90 / 360 - 24000 * 0.004,
      explica: '<p>Intereses: 24.000 × 0,08 × 90/360 = 480 €. Comisión: 96 €. Recibe 24.000 − 480 − 96 = 23.424 €.</p>' },
    { id: 'df-t3-x5', leccion: 't3-clientes', paso: 't3-clientes-paso-2', bloque: 'Clientes y cobros', tipo: 'una', nivel: 3, correcta: 0, fuente: 'Pregunta propia', texto: 'La carpintería descontó una letra de 24.000 €. Al vencer, su cliente no paga y el banco cobra 150 € por la devolución. ¿Qué ocurre en la cuenta de la carpintería?',
      opciones: ['Salen 24.150 €', 'Salen 150 €', 'No sale nada: el riesgo es del banco', 'Entran 24.000 €'],
      porque: ['', 'Eso sería si solo hubiera pedido al banco que cobrara la letra, sin adelantar el dinero.', 'Al descontar, la empresa responde si el cliente no paga.', 'El dinero ya entró al descontar la letra.'],
      explica: '<p>El banco adelantó el dinero y ahora lo recupera, con sus gastos. La carpintería sigue teniendo derecho a cobrar de su cliente.</p>' },
    { id: 'df-t3-x6', leccion: 't3-pasivo', paso: 't3-pasivo-paso-3', bloque: 'Pasivo y deuda', tipo: 'una', nivel: 2, correcta: 0, fuente: 'Pregunta propia', texto: 'En un trimestre una papelería vende por 28.000 € y compra por 16.000 €, sin IVA. Todo lleva un 21 %. ¿Qué tiene al cerrar el trimestre?',
      opciones: ['Una deuda con Hacienda de 2.520 €', 'Un derecho frente a Hacienda de 2.520 €', 'Un gasto de 2.520 €', 'Una deuda con Hacienda de 5.880 €'],
      porque: ['', 'Lo tendría si hubiera pagado más IVA del que ha cobrado.', 'El IVA pasa por sus manos, pero no es suyo ni reduce su beneficio.', 'Falta restar el IVA que ella ha pagado en sus compras.'],
      explica: '<p>Repercutido: 5.880 €. Soportado: 3.360 €. Debe la diferencia: 2.520 €.</p>' },
    { id: 'df-t3-x7', leccion: 't3-prestamos', paso: 't3-prestamos-paso-2', bloque: 'Pasivo y deuda', tipo: 'num', nivel: 3, fuente: 'Pregunta propia', texto: 'Un préstamo francés de 40.000 € al 6 % se devuelve en 4 cuotas anuales de 11.543,66 €. ¿Cuántos intereses lleva la segunda cuota?',
      valor: 1851.38, unidad: '€', tolAbs: 1, calc: () => (40000 - (11543.66 - 2400)) * 0.06,
      explica: '<p>Primera cuota: 2.400 € de intereses y 9.143,66 € de principal. Quedan 30.856,34 €. Segunda: 30.856,34 × 0,06 = 1.851,38 €. Si te salen 2.400 €, has usado la deuda inicial.</p>' },
    { id: 'df-t3-x8', leccion: 't3-patrimonio', paso: 't3-patrimonio-paso-1', bloque: 'Balance y patrimonio', tipo: 'num', nivel: 3, fuente: 'Pregunta propia', texto: 'Una empresa de juegos tiene un capital de 90.000 €. Una inversora aporta 120.000 € para quedarse con el 25 % de las participaciones. ¿Cuánto paga de prima?',
      valor: 90000, unidad: '€', calc: () => 120000 - (90000 / 0.75 - 90000),
      explica: '<p>Los 90.000 € antiguos serán el 75 %: el capital nuevo es 120.000 €. A ella le corresponden 30.000 €, y el resto, 90.000 €, es prima.</p>' },
    { id: 'df-t3-x9', leccion: 't3-intangibles', paso: 't3-intangibles-paso-2', bloque: 'Activo no corriente', tipo: 'una', nivel: 2, correcta: 0, fuente: 'Pregunta propia', texto: 'Una empresa compra una patente por 14.400 €. La ley la protege 20 años, pero la empresa cree que solo le será útil 8. ¿Cuánto amortiza al año, sin valor residual?',
      opciones: ['1.800 €', '720 €', '1.440 €', 'Nada, porque es intangible'],
      porque: ['', 'Reparte entre 20 años. Desde el noveno ya no le daría beneficios.', 'Los diez años se usan cuando la vida útil no se puede estimar bien. Aquí sí se puede.', 'Los intangibles también se gastan.'],
      explica: '<p>Se usa el tiempo en que será útil: 14.400 / 8 = 1.800 €.</p>' },
    { id: 'df-t3-x10', leccion: 't3-leer', paso: 't3-leer-paso-1', bloque: 'Leer el balance', tipo: 'una', nivel: 2, correcta: 0, fuente: 'Pregunta propia', texto: 'Una empresa tiene un activo de 500.000 € y debe 300.000 €. Usa 100.000 € de su caja para pagar deudas. ¿Qué pasa con su ratio deuda / activo?',
      opciones: ['Baja del 60 % al 50 %', 'No cambia, porque el patrimonio neto es el mismo', 'Baja del 60 % al 40 %', 'Sube, porque tiene menos activo'],
      porque: ['', 'El patrimonio neto no cambia, pero la deuda y el activo sí.', 'Resta la deuda, pero olvida que la caja también es activo.', 'Baja el activo, pero la deuda baja en mayor proporción.'],
      explica: '<p>Antes: 300 / 500 = 60 %. Después: 200 / 400 = 50 %. Los dos bajan 100.000 €, y el patrimonio neto sigue en 200.000 €.</p>' },
    { id: 'df-t3-x11', leccion: 't3-existencias', paso: 't3-existencias-paso-3', bloque: 'Existencias y CMV', tipo: 'num', nivel: 2, fuente: 'Pregunta propia', texto: 'Un taller tiene 150 lámparas que costaron 42 € cada una. Se venderán a 55 €, pero cada venta cuesta 9 € de comisión y 6 € de embalaje. ¿Qué deterioro reconoce?',
      valor: 300, unidad: '€', calc: () => 150 * (42 - (55 - 9 - 6)),
      explica: '<p>Valor neto realizable: 55 − 9 − 6 = 40 €. Es 2 € menos que el coste: 150 × 2 = 300 €. Si solo miras el precio de venta, parece que no hay pérdida.</p>' },
    { id: 'df-t3-x12', leccion: 't3-prestamos', paso: 't3-prestamos-paso-3', bloque: 'Pasivo y deuda', tipo: 'una', nivel: 3, correcta: 0, fuente: 'Pregunta propia', texto: 'El 1 de octubre una empresa recibe 72.000 € sin intereses. Los devuelve en 12 plazos trimestrales iguales, el primero el 1 de enero. ¿Cómo está la deuda a 31 de diciembre?',
      opciones: ['24.000 € a corto plazo y 48.000 € a largo', '6.000 € a corto plazo y 66.000 € a largo', '18.000 € a corto plazo y 54.000 € a largo', '72.000 € a largo plazo'],
      porque: ['', 'Cuenta solo el primer plazo. En los doce meses siguientes vencen cuatro.', 'Cuenta tres plazos: olvida enero u octubre.', 'Lo que vence en los doce meses siguientes va a corto.'],
      explica: '<p>Cada plazo es de 6.000 €. En los doce meses siguientes vencen cuatro: enero, abril, julio y octubre. Son 24.000 €.</p>' }].concat(DF_EXAMEN.t3)
});
})();
