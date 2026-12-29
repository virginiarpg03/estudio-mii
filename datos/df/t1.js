/* Dirección Financiera, Tema 1. Las lecciones y sus comprobaciones vienen de la web anterior (Finanzas_MII.html),
   con los mismos textos. Las tarjetas, los ejercicios de diferenciar y las preguntas y problemas de este archivo son propios.
   Los bancos de preguntas que no se pueden publicar están en privado/t1.js. */
(() => {
const r = String.raw, P = 'Pregunta propia. Teoría: Apuntes T1, p. ';

TEMA({
  asignatura: 'df', id: 't1', numero: '1', titulo: 'Contabilidad financiera', corto: 'Contabilidad',

  lecciones: [
    { id: 't1-posiciones', titulo: 'Las tres posiciones y la trayectoria de la empresa', minutos: 15, bloque: 'Las tres posiciones', fuente: 'Apuntes T1, pp. 2–3',
      objetivo: 'Distinguir resultado, situación financiera y caja, y explicar por qué crecer no garantiza poder pagar.',
      cierre: [
        'La PyG explica resultados; el balance, patrimonio y financiación; el EFE, efectivo.',
        'Liquidez, solvencia y rentabilidad son conceptos relacionados, pero distintos.',
        'En la matriz de dos signos el orden es (PE, PF); en planificación es (PC, PE, PF).',
        'El crecimiento puede requerir caja antes de producir cobros y causar overtrading.',
        'Las trayectorias y etiquetas no son diagnósticos jurídicos automáticos.'],
      pasos: [
      { id: 't1-posiciones-paso-1', titulo: 'Tres preguntas para mirar el mismo negocio', html: r`
        <div class="esquema"><div class="tono-n"><b>Económica</b><strong>PyG</strong><p>¿La actividad genera resultado?</p></div><div class="tono-a"><b>Financiera</b><strong>Balance</strong><p>¿Con qué recursos y obligaciones contamos?</p></div><div class="tono-c"><b>Tesorería</b><strong>EFE</strong><p>¿Cuándo entra y sale el efectivo?</p></div></div>
        <p>La posición económica estudia si la actividad genera riqueza: qué ingresos produce, qué recursos consume y qué resultado obtiene. La cuenta de pérdidas y ganancias es su documento principal. La posición financiera observa el patrimonio, sus fuentes de financiación y los vencimientos: pregunta si la empresa puede responder de sus obligaciones. Su fotografía básica es el balance. La posición de tesorería sigue el efectivo que entra y sale y se explica mediante el estado de flujos de efectivo.</p>
        <p>Las tres miradas se complementan. Rentabilidad relaciona resultados con los recursos empleados; liquidez se refiere a convertir recursos en efectivo y atender pagos próximos; solvencia exige valorar el respaldo patrimonial y la capacidad de responder de las obligaciones. Una empresa puede disponer de inmuebles valiosos y tener poco dinero para las nóminas. También puede tener caja hoy gracias a un préstamo aunque su actividad esté perdiendo dinero. Por eso una cifra aislada nunca responde a las tres preguntas.</p>
        <table><thead><tr><th>Mirada</th><th>Pregunta principal</th><th>Estado de referencia</th></tr></thead><tbody><tr><td>Económica</td><td>¿Genera resultado y rentabilidad?</td><td>Pérdidas y ganancias</td></tr><tr><td>Financiera</td><td>¿Cómo se financia y atiende obligaciones?</td><td>Balance</td></tr><tr><td>Tesorería</td><td>¿Qué efectivo entra, sale y queda?</td><td>Flujos de efectivo</td></tr></tbody></table>
        <h3>Ejemplo. Un edificio no paga una factura</h3>
        <p>Una empresa tiene un edificio valorado en 300.000 €, solo 2.000 € en bancos y una factura de 8.000 € que vence mañana. El inmueble aporta respaldo patrimonial, pero no resuelve por sí solo el pago inmediato: hace falta cobrar, vender, financiarse o negociar el vencimiento.</p>
        ${GRAF.barras('El problema de mañana', [['En el banco', 2000, 'c'], ['Factura', 8000, 'p']], { u: '€' })}`,
        confusion: 'No uses «rentable», «solvente» y «con liquidez» como sinónimos.',
        comprueba: [
          { id: 'df-t1-check-001', tipo: 'una', correcta: 3,
            texto: 'Una empresa registra beneficio, pero sus clientes pagan tarde y no puede atender la nómina. ¿Qué describe mejor el problema?',
            opciones: ['El beneficio demuestra que necesariamente hay dinero suficiente.', 'La falta de caja convierte automáticamente todas las ventas en pérdidas.', 'La empresa no tiene activos.', 'El buen resultado económico convive con una tensión de tesorería.'],
            explica: '<p>El devengo puede generar beneficio antes del cobro. La necesidad inmediata es de tesorería, aunque la situación financiera completa requiere más datos.</p>' },
          { id: 'df-t1-check-002', tipo: 'una', correcta: 2,
            texto: 'Un préstamo recién cobrado deja mucho dinero en bancos. ¿Qué conclusión es segura?',
            opciones: ['La empresa ha ganado como beneficio todo el préstamo.', 'La deuda ha desaparecido.', 'Ha aumentado la liquidez inmediata, pero el cobro del préstamo no prueba rentabilidad.', 'La posición económica siempre mejora en el mismo importe.'],
            explica: '<p>El préstamo aporta efectivo y crea una obligación. La rentabilidad depende de ingresos y gastos de la actividad, no de recibir financiación.</p>' }] },
      { id: 't1-posiciones-paso-2', titulo: 'Leer la matriz sin confundir sus ejes', montar: DF.posiciones, html: r`
        <div class="esquema"><div class="tono-n"><b>Beneficio + caja</b><strong>Dos señales</strong><p>La actividad gana y hay efectivo: aún hay que revisar vencimientos.</p></div><div class="tono-g"><b>Beneficio sin caja</b><strong>No son sinónimos</strong><p>Ventas pendientes de cobro pueden crear tensión de pagos.</p></div><div class="tono-c"><b>Caja sin beneficio</b><strong>Mira el origen</strong><p>Un préstamo puede dar liquidez mientras la actividad pierde.</p></div></div>
        <p>En la matriz del tema, el par siempre se lee como (posición económica, posición financiera): PE ocupa el eje vertical y PF el horizontal. (+,+) es el escenario deseable: se genera resultado y existe una situación financiera que lo sostiene. (+,−) advierte de una actividad económicamente positiva con dificultades financieras. (−,+) indica que aún existe respaldo financiero, pero las pérdidas pueden consumirlo. (−,−) reúne ambas debilidades.</p>
        <p>La tabla de planificación añade una tercera dimensión, la posición comercial. Aquí el orden cambia a (PC, PE, PF). PC significa posición comercial en esta tabla, no pasivo corriente. El objetivo es vender de una forma que deje margen y pueda financiarse. Una buena cartera comercial no compensa indefinidamente precios insuficientes o vencimientos imposibles de atender. Las etiquetas ayudan a recordar combinaciones, pero no equivalen a un diagnóstico jurídico ni sustituyen examinar balance, resultados, flujos y evolución temporal.</p>
        <table><thead><tr><th>(PC, PE, PF)</th><th>Etiqueta</th></tr></thead><tbody><tr><td>(+,+,+)</td><td>Óptima</td></tr><tr><td>(+,+,−)</td><td>Superable</td></tr><tr><td>(+,−,−)</td><td>Peligrosa</td></tr><tr><td>(−,+,+)</td><td>Amenaza</td></tr><tr><td>(−,−,+)</td><td>Colapso</td></tr><tr><td>(−,−,−)</td><td>Mortal</td></tr></tbody></table>
        <h3>Ejemplo. Vender mucho tampoco basta</h3>
        <p>La combinación comercial positiva, económica positiva y financiera negativa es (+,+,−), denominada «superable» en la tabla: hay actividad y resultado, pero debe corregirse la financiación que permite sostenerlos.</p>`,
        confusion: 'Comprueba primero si estás leyendo dos signos (PE, PF) o tres (PC, PE, PF).',
        comprueba: [
          { id: 'df-t1-check-003', tipo: 'una', correcta: 1,
            texto: 'En la matriz (PE, PF), una empresa genera beneficio pero tiene dificultades financieras. ¿Qué par le corresponde?',
            opciones: ['(−,+).', '(+,−).', '(+,+).', '(−,−).'],
            explica: '<p>El primer signo es económico y el segundo financiero: resultado favorable, situación financiera desfavorable.</p>' },
          { id: 'df-t1-check-004', tipo: 'una', correcta: 0,
            texto: 'En la tabla (PC, PE, PF), ¿qué significa PC?',
            opciones: ['Posición comercial.', 'Pasivo corriente.', 'Precio contable.', 'Patrimonio consolidado.'],
            explica: '<p>La misma abreviatura se utiliza para conceptos distintos según el contexto. En los ejercicios de balance, PC sí suele significar pasivo corriente.</p>' }] },
      { id: 't1-posiciones-paso-3', titulo: 'Expansión, overtrading y deterioro', montar: DF.trayectorias, html: r`
        <div class="esquema"><div class="tono-n"><b>Expansión</b><strong>Más recursos</strong><p>Más actividad puede exigir más existencias y crédito a clientes.</p></div><div class="tono-c"><b>Overtrading</b><strong>Tensión de caja</strong><p>El crecimiento supera la financiación disponible para el circulante.</p></div><div class="tono-g"><b>Deterioro económico</b><strong>Problema distinto</strong><p>La actividad pierde capacidad de generar resultados.</p></div></div>
        <p>Una fotografía favorable no garantiza una buena trayectoria. Para diagnosticar hay que comparar periodos, seguir las flechas del gráfico y preguntar qué decisiones explican cada movimiento. La expansión equilibrada mejora la actividad y el resultado junto con la financiación que los sostiene. La expansión rápida puede tensionar cobros y pagos. En el overtrading, el volumen de actividad supera lo que permiten financiar los recursos disponibles: se necesitan existencias, producción o crédito a clientes antes de recuperar el dinero mediante los cobros.</p>
        <p>Los esquemas de colapso describen recorridos: la «yema de huevo» representa deterioro progresivo; la «aleta de tiburón», auge previo y caída brusca; la «escalera», deterioro por etapas con intervalos de aparente estabilidad. No son fórmulas que permitan calcular una nota de salud empresarial. Tampoco existe una estructura de deuda óptima universal: sector, estabilidad de los flujos, riesgo y calendario de pagos condicionan cuánto endeudamiento puede sostenerse. La dirección debe coordinar previsiones comerciales, márgenes y financiación.</p>
        <h3>Ejemplo. El crecimiento exige dinero antes de cobrar</h3>
        <p>Una empresa consigue más pedidos y amplía almacenes y ventas a crédito. Aunque cada venta deje margen, puede necesitar financiar las compras y nóminas hasta que cobren los clientes. Si crece más deprisa que esa financiación, aparece el riesgo de overtrading.</p>`,
        confusion: 'No identifiques automáticamente aumento de ventas con mejora simultánea del beneficio y de la caja.',
        comprueba: [
          { id: 'df-t1-check-005', tipo: 'una', correcta: 3,
            texto: 'Las ventas aumentan y dejan margen, pero la empresa no puede financiar el almacén y el plazo de cobro de tantos pedidos. ¿Qué trayectoria ilustra?',
            opciones: ['Expansión equilibrada por definición.', 'Ausencia de actividad comercial.', 'Una subida automática del efectivo por el mismo importe que las ventas.', 'Expansión con overtrading.'],
            explica: '<p>El negocio puede tener demanda y margen y, aun así, crecer por encima de su capacidad de financiar el ciclo de explotación.</p>' },
          { id: 'df-t1-check-006', tipo: 'una', correcta: 2,
            texto: '¿Qué caracterización corresponde al esquema «aleta de tiburón» del tema?',
            opciones: ['Un deterioro exclusivamente gradual y sin auge previo.', 'Una evolución siempre favorable de caja y resultado.', 'Una mejora o auge previo seguido de una caída brusca.', 'Un tipo de interés aplicado a las ventas.'],
            explica: '<p>Los nombres describen formas de trayectoria. Hay que leer su recorrido y no tratarlos como fórmulas contables.</p>' }] }
      ] },

    { id: 't1-informacion-principios', titulo: 'Información contable y principios', minutos: 15, bloque: 'Principios contables', fuente: 'Apuntes T1, pp. 4–5 y 25',
      objetivo: 'Leer la contabilidad con sus límites y aplicar los seis principios sin convertirlos en reglas mecánicas.',
      cierre: [
        'Las cuentas deben leerse con memoria, criterios, estimaciones y contexto.',
        'La contabilidad no reconoce automáticamente todo lo que tiene valor económico o de mercado.',
        'Empresa en funcionamiento, devengo y uniformidad favorecen una representación coherente y comparable.',
        'Prudencia exige cautela, no manipulación ni pérdidas inventadas.',
        'No compensación y relevancia se aplican atendiendo a la imagen fiel y a las excepciones previstas.'],
      pasos: [
      { id: 't1-informacion-principios-paso-1', titulo: 'Qué informa la contabilidad y qué no puede prometer', html: r`
        <div class="esquema"><div><b>Relevancia</b><strong>Decisión</strong><p>Información útil para decidir.</p></div><div><b>Fiabilidad</b><strong>Representación</strong><p>Representar los hechos sin errores materiales ni sesgos.</p></div><div><b>Límites</b><strong>Juicio</strong><p>Las estimaciones no son certeza ni el valor contable es el precio de la empresa.</p></div></div>
        <p>La contabilidad recoge, clasifica y resume hechos de la empresa expresables en unidades monetarias. Permite conocer patrimonio, situación financiera y resultados, comparar periodos y apoyar decisiones. Para analizarla se utilizan cuentas anuales y memoria, información complementaria de la empresa, datos del sector y del entorno e informes de analistas cuando existan. Conviene separar siempre resultados históricos ya cerrados de previsiones futuras: una estimación de ventas no es una venta realizada ni una promesa de cobro garantizada.</p>
        <p>No todo lo relevante se convierte automáticamente en una partida contable. La reputación, el talento o un cambio de dirección pueden alterar las expectativas sin que aparezca un activo por su supuesto valor de mercado. Además, las cifras incorporan criterios y estimaciones. Las normas comunes buscan comparabilidad: PGC es el marco español; NIC/IAS y NIIF/IFRS designan normas internacionales; IASB es el organismo emisor internacional. El organismo anterior, el IASC, nació en 1973; el IASB lo sustituyó en 2001. El objetivo que importa es armonizar criterios y favorecer una lectura crítica.</p>
        <h3>Ejemplo. Expectativa frente a hecho reconocido</h3>
        <p>La cotización sube tras anunciarse una nueva directora. Eso muestra una reacción de mercado a expectativas; no autoriza por sí solo a registrar un ingreso equivalente a la subida ni un activo llamado «nueva dirección».</p>`,
        confusion: 'Una cifra publicada o una cotización no sustituyen comprobar el reconocimiento y el criterio contable aplicable.',
        comprueba: [
          { id: 'df-t1-check-007', tipo: 'una', correcta: 1,
            texto: 'Una previsión comercial estima vender 1 millón de euros el próximo año. ¿Qué permite afirmar?',
            opciones: ['Ya debe sumarse íntegramente al beneficio del ejercicio actual.', 'Es una estimación futura, no un ingreso ya devengado.', 'Ya ha entrado un millón de euros en bancos.', 'Debe reconocerse automáticamente como capital social.'],
            explica: '<p>La previsión sirve para planificar. El reconocimiento de ingresos exige que ocurra la operación económica y se cumplan sus condiciones.</p>' },
          { id: 'df-t1-check-008', tipo: 'una', correcta: 0,
            texto: '¿En qué año nació cada organismo de normas contables internacionales?',
            opciones: ['IASC: 1973; IASB: 2001.', 'IASC: 2001; IASB: 1973.', 'IASC e IASB se crearon ambos en 1973.', 'IASC e IASB son cuentas del balance y no organismos.'],
            explica: '<p>El IASC se creó en 1973 y el IASB lo sustituyó en 2001. La finalidad conceptual es la armonización y comparabilidad de las normas.</p>' }] },
      { id: 't1-informacion-principios-paso-2', titulo: 'Continuidad, devengo y uniformidad', html: r`
        <div class="esquema"><div><b>Continuidad</b><strong>Horizonte</strong><p>Se presume que la actividad continúa, salvo evidencia contraria.</p></div><div><b>Devengo</b><strong>Periodo</strong><p>Ingreso y gasto siguen al hecho económico, no al dinero.</p></div><div><b>Uniformidad</b><strong>Comparación</strong><p>Mantener criterios si no cambian sus circunstancias.</p></div></div>
        <p>Los principios persiguen que las cuentas expresen la imagen fiel del patrimonio, la situación financiera y los resultados. Empresa en funcionamiento presume que la actividad continuará: no se valoran todos los bienes como si hubiera que liquidarlos inmediatamente. Se aplican las reglas de valoración correspondientes al negocio en marcha. Esta presunción permite interpretar una máquina como un recurso que se utilizará durante varios ejercicios, aunque existan normas específicas que revisen su valor.</p>
        <p>Devengo sitúa ingresos y gastos en el periodo en que ocurre el hecho económico, con independencia de cobro o pago. Uniformidad exige mantener un criterio adoptado mientras no cambien las circunstancias que motivaron su elección, para poder comparar ejercicios. Un cambio justificado debe explicarse; no se cambia de método por conveniencia para fabricar un resultado. Estos principios se leen conjuntamente: cumplir el calendario del dinero no basta si se atribuye a un ejercicio un servicio que corresponde a otro. Si hay conflicto, la solución debe favorecer la imagen fiel.</p>
        <h3>Ejemplo. Servicio en diciembre, dinero en enero</h3>
        <p>Se presta y factura un servicio por 2.000 € en diciembre y el cliente paga en enero. El ingreso corresponde, en principio, a diciembre; al cierre queda el derecho de cobro. El cobro de enero no genera un segundo ingreso.</p>
        ${GRAF.tiempo('Un solo ingreso', [['Diciembre', 'se presta el servicio', 'Ingreso 2.000 €', 'n'], ['Cierre', 'queda pendiente', 'Clientes 2.000 €', 'a'], ['Enero', 'paga el cliente', 'Cobro 2.000 €', 'c']])}`,
        confusion: 'Uniformidad no significa que nunca se pueda cambiar; significa que el cambio necesita justificación y explicación.',
        comprueba: [
          { id: 'df-t1-check-009', tipo: 'una', correcta: 3,
            texto: 'Un servicio terminado en diciembre se cobra en enero. ¿En qué mes se reconoce normalmente el ingreso?',
            opciones: ['En enero, porque siempre manda el cobro.', 'Mitad en diciembre y mitad en enero sin más datos.', 'Nunca se reconoce porque se cobró después.', 'En diciembre, por devengo.'],
            explica: '<p>La prestación económica se realizó en diciembre. Enero transforma el derecho de cobro en dinero.</p>' },
          { id: 'df-t1-check-010', tipo: 'una', correcta: 2,
            texto: 'Una sociedad cambia de método de inventario solo para reducir el beneficio tras un buen año, sin cambio de circunstancias. ¿Qué principio compromete?',
            opciones: ['Empresa en funcionamiento, porque todo cambio cierra la empresa.', 'Devengo, porque no se han contado los billetes.', 'Uniformidad.', 'No compensación, porque todos los métodos son cuentas de deuda.'],
            explica: '<p>El criterio debe mantenerse mientras persistan las condiciones que lo motivaron. La conveniencia fiscal aislada no justifica manipular el resultado.</p>' }] },
      { id: 't1-informacion-principios-paso-3', titulo: 'Prudencia, no compensación e importancia relativa', html: r`
        <div class="esquema"><div><b>Prudencia</b><strong>Estimaciones</strong><p>Evaluar con cautela las incertidumbres, sin crear reservas ocultas.</p></div><div><b>No compensación</b><strong>Separación</strong><p>No ocultar activos con pasivos ni gastos con ingresos, salvo norma.</p></div><div><b>Importancia relativa</b><strong>Contexto</strong><p>Valorar el efecto material en la imagen fiel.</p></div></div>
        <p>Prudencia exige cautela al formular estimaciones bajo incertidumbre. Se reconocen riesgos y pérdidas cuando procede, sin anticipar beneficios meramente esperados. La frase habitual sobre beneficios realizados y pérdidas conocidas sirve de recordatorio, pero convive con reglas específicas, como determinados cambios de valor razonable que pueden afectar al resultado antes de la venta. Ser prudente no autoriza a crear pérdidas ficticias o a ignorar una regla de valoración para presentar el resultado que se desea.</p>
        <p>No compensación pide presentar por separado activos y pasivos, ingresos y gastos, salvo los supuestos permitidos. Si una persona debe dinero a la empresa y esta le debe por otra operación, no se netean ambas cifras automáticamente. Importancia relativa permite cierta flexibilidad si el efecto es poco significativo y no altera la imagen fiel; la relevancia depende tanto del importe como de la naturaleza y el contexto. No existe un umbral universal que transforme cualquier omisión pequeña en correcta. La imagen fiel es el objetivo común de los seis principios.</p>
        <h3>Ejemplo. Dos saldos frente a un tercero</h3>
        <p>Un tercero nos debe 1.000 € y nosotros le debemos 600 €. Como regla general se presentan un derecho de 1.000 y una obligación de 600, no simplemente un activo de 400, salvo que se cumplan las condiciones para compensar.</p>
        ${GRAF.barras('Se enseñan los dos saldos', [['Nos deben', 1000, 'a'], ['Debemos', 600, 'p']], { u: '€' })}`,
        confusion: 'Prudencia no significa infravalorar siempre los activos ni importancia relativa equivale a poder ocultar errores deliberados.',
        comprueba: [
          { id: 'df-t1-check-011', tipo: 'una', correcta: 1,
            texto: 'Una empresa espera vender muy bien un producto el año siguiente, pero aún no ha realizado las ventas. ¿Qué exige la prudencia en este supuesto?',
            opciones: ['Registrar siempre el máximo beneficio imaginado.', 'No registrar automáticamente ese beneficio esperado.', 'Crear una pérdida ficticia por el mismo importe.', 'Convertir la previsión en una deuda con los socios.'],
            explica: '<p>La expectativa comercial no es por sí sola un beneficio reconocible. La prudencia exige cautela y respetar las reglas de reconocimiento.</p>' },
          { id: 'df-t1-check-012', tipo: 'una', correcta: 0,
            texto: 'Si no hay una excepción que permita compensar, ¿cómo se muestran un crédito de 1.000 € y una deuda de 600 € con un tercero?',
            opciones: ['Activo de 1.000 € y pasivo de 600 €.', 'Un único ingreso de 400 €.', 'Un único pasivo de 400 €.', 'Se eliminan ambos saldos porque tienen el mismo tercero.'],
            explica: '<p>El principio de no compensación exige mostrar derechos y obligaciones por separado salvo los casos permitidos.</p>' }] }
      ] },

    { id: 't1-elementos-reconocimiento', titulo: 'Elementos patrimoniales y reconocimiento', minutos: 15, bloque: 'Balance y patrimonio', fuente: 'Apuntes T1, pp. 6 y 8',
      objetivo: 'Identificar activo, pasivo, patrimonio neto, ingreso y gasto antes de decidir su importe.',
      cierre: [
        'A = PN + P relaciona empleos y fuentes de financiación.',
        'Clientes son derechos del activo; proveedores y préstamos recibidos son obligaciones.',
        'PN, fondos propios y capital social pueden tener importes diferentes.',
        'Ingresos y gastos explican cambios del PN distintos de aportaciones y distribuciones de los socios.',
        'Reconocer una partida y valorarla son decisiones diferentes.'],
      pasos: [
      { id: 't1-elementos-reconocimiento-paso-1', titulo: 'Activo, pasivo y patrimonio neto', montar: DF.balance, html: r`
        <p>Un activo es un recurso controlado económicamente por la empresa, originado en hechos pasados y del que se esperan beneficios futuros. Incluye bienes materiales, dinero y derechos de cobro: un cliente pendiente no es dinero en caja, pero sí un recurso del activo. Un pasivo es una obligación actual procedente de hechos pasados, cuya cancelación exigirá entregar recursos. Préstamos recibidos, proveedores y salarios pendientes son ejemplos de obligaciones, aunque no se paguen de inmediato.</p>
        <p>El patrimonio neto es la parte residual de los activos después de deducir todos los pasivos. El activo explica dónde se han empleado los fondos; PN y pasivo explican cómo se financiaron. Capital social recoge las aportaciones reconocidas como capital; reservas, principalmente beneficios anteriores retenidos; resultado, el beneficio o pérdida del ejercicio. Los fondos propios del esquema incluyen capital, reservas y resultado. El PN puede contener además otras partidas, como ciertas subvenciones no reintegrables. Por eso capital, fondos propios y patrimonio neto no son siempre la misma cifra.</p>
        \[ A = PN + P \qquad PN = A - P \]
        <h3>Ejemplo. Puede haber activos y PN negativo</h3>
        <p>Si el activo suma 100 y las deudas 130, PN = 100 − 130 = −30. La existencia de bienes no garantiza que el patrimonio neto sea positivo.</p>`,
        confusion: 'No llames pasivo a toda la columna de financiación: en el uso actual del tema hay que separar PN y deudas.',
        comprueba: [
          { id: 'df-t1-check-013', tipo: 'una', correcta: 3,
            texto: 'Una empresa tiene activos de 85.000 € y pasivos de 60.000 €. ¿Cuál es su patrimonio neto?',
            opciones: ['145.000 €.', '60.000 €.', '85.000 €.', '25.000 €.'],
            explica: '<p>La parte residual es PN = A − P = 85.000 − 60.000 = 25.000 €.</p>' },
          { id: 'df-t1-check-014', tipo: 'una', correcta: 2,
            texto: 'Un balance incluye capital, reservas, resultado y una subvención no reintegrable reconocida directamente en PN. ¿Qué es correcto?',
            opciones: ['La subvención convierte todo el activo en efectivo.', 'Capital social y PN son necesariamente idénticos.', 'El PN puede ser mayor que los fondos propios definidos como capital + reservas + resultado.', 'Las reservas son siempre una deuda bancaria.'],
            explica: '<p>La subvención es una partida adicional del PN en el supuesto del tema. Los fondos propios son solo una parte de ese conjunto.</p>' }] },
      { id: 't1-elementos-reconocimiento-paso-2', titulo: 'Ingresos y gastos: cómo conectan con el PN', montar: DF.operaciones, html: r`
        <div class="esquema"><div class="tono-n"><b>Ingreso</b><strong>PN ↑</strong><p>Aumenta PN por la actividad; no es aportación del socio.</p></div><div class="tono-g"><b>Gasto</b><strong>PN ↓</strong><p>Reduce PN por consumo u obligaciones; no es dividendo.</p></div><div class="tono-x"><b>Socios</b><strong>Fuera de PyG</strong><p>Aportar o repartir modifica PN, pero no el resultado.</p></div></div>
        <p>Un ingreso aumenta el patrimonio neto mediante un aumento de activos o una disminución de pasivos, sin ser una aportación de propietarios. Un gasto disminuye el patrimonio neto mediante una disminución de activos o un aumento de pasivos, sin ser una distribución a los propietarios. Esta conexión explica por qué el resultado del ejercicio termina formando parte del PN del balance. No exige que haya entrado o salido efectivo al mismo tiempo.</p>
        <p>Por ejemplo, prestar un servicio a crédito crea un derecho frente al cliente y un ingreso. Reconocer un salario pendiente crea una obligación y un gasto. En cambio, una ampliación de capital puede aumentar banco y PN sin generar ingreso; un dividendo acordado aplica patrimonio a los socios sin ser gasto de la PyG. Para clasificar una operación conviene preguntar si procede de la actividad económica o de una relación con los propietarios como tales. Después se analizan por separado el movimiento de caja y el efecto en la ecuación patrimonial.</p>
        <p class="formula"><span>Resultado = ingresos − gastos</span></p>
        <h3>Ejemplo. Mismo aumento de banco, distinto significado</h3>
        <p>Entrar 10.000 € por un servicio prestado puede generar ingreso; entrar 10.000 € por capital aportado por los socios aumenta PN sin ingreso; entrar 10.000 € de un préstamo crea pasivo sin ingreso. La entrada de dinero no decide la clasificación.</p>`,
        confusion: 'Ni las aportaciones de socios son ingresos ni los dividendos distribuidos son gastos.',
        comprueba: [
          { id: 'df-t1-check-015', tipo: 'una', correcta: 1,
            texto: 'Los socios aportan 12.000 € en una ampliación de capital cobrada por banco. ¿Qué ocurre?',
            opciones: ['Aumenta el ingreso de explotación en 12.000 €.', 'Aumentan banco y PN; no se genera ingreso por la aportación.', 'Aumenta el gasto en 12.000 €.', 'Desaparecen todos los pasivos existentes.'],
            explica: '<p>Es una operación con propietarios como tales. Financia la empresa, pero no remunera una prestación de la actividad.</p>' },
          { id: 'df-t1-check-016', tipo: 'una', correcta: 0,
            texto: 'Se reconoce un salario devengado de 900 € pendiente de pago. ¿Qué pareja recoge el efecto inicial?',
            opciones: ['Aumenta el pasivo y disminuye el resultado y el PN.', 'Disminuye banco y no aparece gasto.', 'Aumenta un ingreso y desaparece una deuda.', 'Solo cambia la memoria, sin afectar al balance.'],
            explica: '<p>El trabajo ya recibido genera gasto y la obligación de pagarlo. No hay salida de dinero hasta que se abona.</p>' }] },
      { id: 't1-elementos-reconocimiento-paso-3', titulo: 'Primero reconocer; después valorar', html: r`
        <div class="esquema flujo"><div><b>¿Qué existe?</b><strong>Definición</strong><p>Identifica el recurso controlado o la obligación presente.</p></div><div><b>¿Se reconoce?</b><strong>Registro</strong><p>Comprueba los criterios aplicables y la valoración fiable.</p></div><div><b>¿Por cuánto?</b><strong>Valoración</strong><p>Aplica el criterio que corresponda al elemento.</p></div></div>
        <p>Reconocer es incorporar una partida a los estados; valorar es determinar por qué importe. El esquema del tema exige que la partida proceda de hechos pasados, encaje en la definición de un elemento, tenga efectos económicos probables y pueda medirse con fiabilidad. La expectativa de que algo será importante no permite saltarse estas condiciones. Un jugador formado en la cantera puede tener un gran valor de mercado y, aun así, no registrarse automáticamente por esa cifra estimada.</p>
        <p>El reconocimiento inicial corresponde a la primera incorporación. La valoración posterior revisa el importe por sucesos posteriores, conforme al criterio aplicable: amortización por consumo, deterioro por menor recuperación o cambios de valor cuando la norma los exige. Un desarrollo farmacéutico necesita identificar y medir costes y cumplir las condiciones de viabilidad; no se activa sin más el valor esperado de todas las ventas futuras. Un móvil que ya está en almacén sí puede requerir una corrección posterior si la aparición de nuevos modelos reduce lo que se espera recuperar vendiéndolo.</p>
        <h3>Ejemplo. Un activo reconocido puede necesitar revisión</h3>
        <p>Se compraron teléfonos por 15.000 €. Después aparecen nuevos modelos y su recuperación estimada disminuye. No desaparece el hecho pasado de la compra: se revisa el valor posterior y se reconoce el deterioro que corresponda.</p>`,
        confusion: 'Que algo tenga valor para el negocio no prueba que pueda registrarse contablemente por cualquier estimación.',
        comprueba: [
          { id: 'df-t1-check-017', tipo: 'una', correcta: 3,
            texto: '¿Qué orden de análisis es correcto ante una marca o un proyecto?',
            opciones: ['Elegir el mayor valor imaginable y registrarlo siempre.', 'Reconocerlo solo si se cobra todo por adelantado.', 'Suponer que todo valor de mercado es capital social.', 'Comprobar si puede reconocerse y, después, determinar la valoración aplicable.'],
            explica: '<p>Reconocimiento y valoración son decisiones distintas. Antes de cuantificar hay que comprobar definición y condiciones de reconocimiento.</p>' },
          { id: 'df-t1-check-018', tipo: 'una', correcta: 2,
            texto: 'Una máquina ya reconocida consume parte de su utilidad durante el año. ¿El registro de su amortización es un ejemplo de qué fase?',
            opciones: ['Reconocimiento por primera vez del capital social.', 'Cobro de una venta.', 'Valoración posterior.', 'Creación de una reserva bancaria obligatoria.'],
            explica: '<p>La máquina ya figuraba en el balance. La amortización ajusta su importe neto por el consumo posterior de su potencial económico.</p>' }] }
      ] },

    { id: 't1-devengo-caja', titulo: 'Devengo: separar beneficio y movimientos de dinero', minutos: 15, bloque: 'Devengo y periodificación', fuente: 'Apuntes T1, p. 7',
      objetivo: 'Interpretar las operaciones en resultado, tesorería y balance sin contarlas dos veces.',
      cierre: [
        'Ingreso no equivale a cobro y gasto no equivale a pago.',
        'La venta a crédito crea un derecho; cobrarlo después no repite el ingreso.',
        'Recibir o devolver principal de préstamos afecta a caja y deuda, no al resultado por ese principal.',
        'Los intereses sí generan gasto financiero cuando se devengan.',
        'Comprar un activo y reconocer su consumo son momentos distintos.'],
      pasos: [
      { id: 't1-devengo-caja-paso-1', titulo: 'Vender a crédito y cobrar después', montar: DF.relojes(0), html: r`
        <p>Una venta a crédito no consiste en vender un crédito: significa realizar una venta y permitir que el cliente la pague más adelante. Cuando se ha prestado el servicio y se cumplen las condiciones de la venta, nace el ingreso. Si no se cobra todavía, la contrapartida es un derecho frente al cliente. No cambia la tesorería porque no ha entrado dinero. En las ventas de bienes, además habrá que reconocer el coste de lo vendido, que aquí se separa para entender primero el ingreso.</p>
        <p>Cuando se cobra la factura, bancos aumenta y clientes disminuye por el mismo importe. Se sustituye un activo por otro y no aparece un ingreso nuevo por el mismo servicio. El total del activo no cambia por ese cobro aislado. El mismo razonamiento vale para salarios: recibir el trabajo genera gasto y deuda; pagar una deuda salarial ya reconocida reduce bancos y pasivo, sin repetir el gasto. La clave es distinguir el primer reconocimiento económico de la posterior liquidación de un saldo.</p>
        <h3>Ejemplo. Dos momentos, un solo ingreso</h3>
        <p>Diciembre: servicio a crédito de 1.000 € → ingreso +1.000, clientes +1.000 y caja 0. Enero: cobro de la factura → bancos +1.000, clientes −1.000 e ingreso nuevo 0.</p>`,
        confusion: 'No añadas al resultado el dinero cobrado por una venta que ya fue reconocida antes.',
        comprueba: [
          { id: 'df-t1-check-019', tipo: 'una', correcta: 1,
            texto: 'Se presta un servicio a crédito por 1.000 € que se cobrará el mes siguiente. Sin costes adicionales en este supuesto, ¿qué pasa hoy con tesorería?',
            opciones: ['Aumenta 1.000 € porque hay ingreso.', 'No cambia; aparece un derecho de cobro de 1.000 €.', 'Disminuye 1.000 € porque el cliente aún no paga.', 'Se anula el ingreso hasta cobrar.'],
            explica: '<p>El ingreso se ha generado, pero no ha habido entrada de dinero. Clientes representa el importe pendiente.</p>' },
          { id: 'df-t1-check-020', tipo: 'una', correcta: 0,
            texto: 'Un cliente paga una factura de 1.000 € cuyo ingreso se reconoció el año pasado. ¿Qué efecto tiene el cobro aislado en el resultado actual?',
            opciones: ['Ninguno: cambia clientes por bancos.', 'Un ingreso nuevo de 1.000 €.', 'Un gasto de 1.000 €.', 'Un beneficio igual al saldo total del banco.'],
            explica: '<p>El ingreso ya pertenecía al periodo anterior. Reconocerlo otra vez duplicaría el resultado.</p>' }] },
      { id: 't1-devengo-caja-paso-2', titulo: 'Préstamos: principal, intereses y tiempo', montar: DF.prestamo, html: r`
        <div class="esquema"><div class="tono-p"><b>Recibir principal</b><strong>A ↑ · P ↑</strong><p>Suben bancos y deuda. No nace ingreso.</p></div><div class="tono-g"><b>Devengar intereses</b><strong>Resultado ↓</strong><p>Gasto financiero por el tiempo transcurrido.</p></div><div class="tono-p"><b>Devolver principal</b><strong>A ↓ · P ↓</strong><p>Bajan bancos y deuda. No es gasto.</p></div></div>
        <p>El principal recibido de un préstamo aumenta la tesorería y el pasivo: la empresa dispone de recursos ajenos que debe devolver. No es un ingreso porque el aumento del activo queda acompañado de una obligación equivalente. Devolver ese principal reduce banco y deuda, sin ser un gasto de la PyG. Por ello, un periodo con mucha financiación recibida puede mostrar una entrada elevada de caja y, sin embargo, no registrar beneficio por ese concepto.</p>
        <p>Los intereses son diferentes: remuneran la financiación y se devengan durante el periodo al que corresponden. Su reconocimiento genera gasto financiero aunque se paguen después; si quedan pendientes, existirá un pasivo por intereses. Si se pagan intereses que ya se habían devengado, se liquida la deuda reconocida previamente. En una cuota que mezcla devolución de principal e intereses, cada parte tiene un significado distinto. El extracto bancario muestra la salida conjunta, pero para interpretar resultado y balance hay que descomponerla antes de clasificar.</p>
        <h3>Ejemplo. Una cuota no es todo gasto</h3>
        <p>Se reciben 5.000 €. Más adelante se pagan 1.100 €, de los que 1.000 son devolución de principal y 100 intereses del periodo. El pago es 1.100, pero el gasto financiero es 100; la deuda de principal disminuye 1.000.</p>`,
        confusion: 'Amortizar un préstamo significa devolver principal; amortizar una máquina significa distribuir su consumo como gasto.',
        comprueba: [
          { id: 'df-t1-check-021', tipo: 'una', correcta: 3,
            texto: 'Se recibe un préstamo bancario de 5.000 €. ¿Cuál es el efecto inicial sobre la PyG por recibir el principal?',
            opciones: ['Ingreso financiero de 5.000 €.', 'Gasto de explotación de 5.000 €.', 'Beneficio neto de 5.000 € después de impuestos.', 'No genera ingreso ni gasto por sí mismo.'],
            explica: '<p>Aumentan bancos y deuda por igual. La financiación recibida no es una venta ni una prestación.</p>' },
          { id: 'df-t1-check-022', tipo: 'una', correcta: 2,
            texto: 'Una cuota pagada de 1.100 € incluye 1.000 de principal y 100 de intereses devengados en el periodo. ¿Qué gasto financiero corresponde?',
            opciones: ['1.100 €.', '1.000 €.', '100 €.', '0 €, porque los intereses nunca son gasto.'],
            explica: '<p>Solo los 100 de intereses son gasto financiero en el supuesto. Los 1.000 restantes cancelan principal de deuda.</p>' }] },
      { id: 't1-devengo-caja-paso-3', titulo: 'Invertir, comprar existencias y consumir', montar: DF.inversion, html: r`
        <div class="esquema"><div class="tono-a"><b>Comprar equipo</b><strong>Inmovilizado</strong><p>Recurso duradero: inicialmente activo si cumple los criterios.</p></div><div class="tono-a"><b>Comprar existencias</b><strong>Almacén</strong><p>Recurso que queda pendiente de venta o consumo.</p></div><div class="tono-g"><b>Consumir</b><strong>Gasto</strong><p>El coste llega al resultado al consumirse o venderse.</p></div></div>
        <p>Una inversión aplica recursos a un bien o derecho que se mantendrá para obtener utilidad futura. Comprar una máquina no supone llevar todo su precio a gasto en la fecha de compra: se incorpora al activo y su consumo se reconoce durante su vida útil mediante amortización. Si se paga al contado, disminuye bancos; si se aplaza el pago, aparece una deuda. La forma de pagar no transforma una inversión en gasto ni elimina su incorporación al patrimonio.</p>
        <p>Las existencias requieren separar tres momentos: compra, pago y consumo o coste de lo vendido. Las unidades que siguen en almacén conservan naturaleza de activo, con su valoración y deterioro si procede. El consumo se conecta con el ingreso de las ventas o con la producción correspondiente. Por eso una compra al contado puede reducir caja sin reducir inmediatamente el resultado por todo el importe. Al analizar cada hecho, escribe tres respuestas independientes: qué sucede económicamente, qué dinero se mueve y qué recurso u obligación cambia en el balance.</p>
        <h3>Ejemplo. Máquina y amortización</h3>
        <p>Se compra una máquina por 6.000 € al contado. Inicialmente aumenta inmovilizado y disminuye bancos. Si después se registra amortización de 600 €, aparece un gasto y baja su valor neto en 600, pero registrar esa cuota no produce otro pago de caja.</p>`,
        confusion: 'No confundas una compra de inmovilizado con un gasto íntegro ni la compra de almacén con lo efectivamente consumido.',
        comprueba: [
          { id: 'df-t1-check-023', tipo: 'una', correcta: 1,
            texto: 'Se compra y paga una máquina de 6.000 € que se utilizará varios años. ¿Cuál es la lectura inicial correcta, sin otros costes?',
            opciones: ['El beneficio cae necesariamente 6.000 € en ese instante.', 'Se cambia dinero por inmovilizado; la compra no es un gasto íntegro del momento.', 'No se reconoce ningún activo porque ya está pagada.', 'El pago aumenta el pasivo en 6.000 €.'],
            explica: '<p>Se adquiere un recurso de utilidad futura. Su consumo se distribuirá mediante amortización conforme a su vida útil.</p>' },
          { id: 'df-t1-check-024', tipo: 'una', correcta: 0,
            texto: 'Registrar una cuota de amortización de 600 €, sin otras operaciones simultáneas, ¿qué efecto tiene sobre caja?',
            opciones: ['Ninguno en ese momento.', 'Sale automáticamente efectivo por 600 €.', 'Entra automáticamente efectivo por 600 €.', 'La amortización cancela cualquier préstamo existente.'],
            explica: '<p>Es un gasto contable sin pago simultáneo. El pago de la inversión y su consumo contable son hechos distintos.</p>' }] }
      ] },

    { id: 't1-valoracion-costes', titulo: 'Valoración I: coste, valor contable y mercado', minutos: 15, bloque: 'Principios y valoración', fuente: 'Apuntes T1, pp. 9–10',
      objetivo: 'Calcular y distinguir los criterios de coste, valor contable, residual, VNR y valor razonable.',
      cierre: [
        'Coste histórico y coste de reposición responden a fechas y preguntas distintas.',
        'Los descuentos reducen el coste de adquisición; los costes necesarios de puesta en uso pueden aumentarlo.',
        'Valor contable es neto de amortización y deterioro, no el precio obligatorio de venta.',
        'Residual y vida útil permiten determinar la base y el reparto de la amortización.',
        'En existencias se compara coste y VNR; el valor razonable se aplica conforme a la categoría y norma correspondiente.'],
      pasos: [
      { id: 't1-valoracion-costes-paso-1', titulo: 'Coste histórico frente a coste actual', montar: DF.adquisicion, html: r`
        <div class="esquema"><div><b>Precio neto</b><strong>Punto de partida</strong><p>Restar los descuentos del vendedor.</p></div><div><b>Costes necesarios</b><strong>Adquisición</strong><p>Añadir los directamente atribuibles hasta estar listo para uso.</p></div><div><b>Coste actual</b><strong>Otra pregunta</strong><p>Lo que costaría reponer hoy; no actualiza automáticamente el balance.</p></div></div>
        <p>El coste histórico de un activo comprado parte del precio de adquisición, resta descuentos y añade los costes directamente necesarios para comprarlo y ponerlo en condiciones de uso. Puede reconocerse aunque aún no se haya pagado: coste y pago responden a preguntas diferentes. Para un activo producido por la empresa se incorporan materiales consumidos, costes directamente imputables y una parte razonable de los costes indirectos de producción, conforme a las reglas aplicables. No se identifica con el precio al que se espera venderlo.</p>
        <p>En un pasivo, el coste inicial parte de la contrapartida recibida, con las precisiones del criterio de valoración correspondiente. El coste actual o de reposición pregunta cuánto costaría adquirir o producir hoy un activo equivalente, y no cuánto costó originalmente. Ambos importes pueden diferir por precios, tecnología o condiciones de mercado. La tabla de criterios ayuda a identificar la pregunta que responde cada cifra; no implica que todos los activos deban sustituir su coste histórico por el valor que más convenga cada cierre.</p>
        <p>Las mejoras que aumentan capacidad, productividad o vida útil y cumplen los criterios de reconocimiento se incorporan al activo; el mantenimiento ordinario es gasto. El IVA no recuperable se incorpora al coste correspondiente; el IVA deducible no forma parte de ese coste.</p>
        <p class="formula"><span>Coste de adquisición = precio − descuentos + costes directamente necesarios</span></p>
        <h3>Ejemplo. Cuánto cuesta un torno</h3>
        <p>Precio 18.500 €, descuento del 4 % y transporte y montaje necesarios por 640 €. Coste = 18.500 × 0,96 + 640 = 18.400 €. No son 19.140 porque primero se descuenta la rebaja comercial.</p>`,
        confusion: 'Un aumento del precio actual de reposición no autoriza por sí solo a revalorizar todos los activos del balance.',
        comprueba: [
          { id: 'df-t1-check-025', tipo: 'una', correcta: 3,
            texto: 'Un equipo tiene precio de 10.000 €, descuento del 10 % y transporte y puesta en funcionamiento necesarios por 500 €. ¿Cuál es su coste?',
            opciones: ['10.500 €.', '9.000 €.', '11.500 €.', '9.500 €.'],
            explica: '<p>10.000 × 0,90 + 500 = 9.500 €. Se resta el descuento y se añaden los costes necesarios indicados.</p>' },
          { id: 'df-t1-check-026', tipo: 'una', correcta: 2,
            texto: 'Una máquina costó 20.000 € y hoy un modelo equivalente cuesta 24.000 €. ¿Qué representa la segunda cifra?',
            opciones: ['Su coste histórico original.', 'Necesariamente el dinero que queda en bancos.', 'El coste actual o de reposición.', 'Su amortización acumulada.'],
            explica: '<p>El coste de reposición mira cuánto costaría reemplazar hoy el recurso. No modifica automáticamente su valor contable.</p>' }] },
      { id: 't1-valoracion-costes-paso-2', titulo: 'Valor contable, residual y vida útil', montar: DF.valorContable, html: r`
        <div class="esquema"><div class="tono-a"><b>Coste</b><strong>20.000 €</strong><p>Importe inicial reconocido.</p></div><div class="tono-g"><b>Acumulada</b><strong>−6.000 €</strong><p>Consumo contabilizado hasta hoy, supuesto sin deterioro.</p></div><div class="tono-a"><b>Valor contable</b><strong>14.000 €</strong><p>Importe neto que queda en el balance.</p></div></div>
        <p>El valor contable o en libros es el importe neto que figura en el balance. En el esquema de un activo a coste se obtiene restando al coste la amortización acumulada y el deterioro acumulado. No determina el precio al que debe venderse ni equivale necesariamente a su valor de mercado. Para calcular el resultado de una venta se compara el importe neto obtenido con el valor contable en la fecha de transmisión, sin restar dos veces los conceptos que ya lo redujeron.</p>
        <p>El valor residual estima lo que se recuperaría al final de la vida útil, una vez deducidos los costes de venta. Se utiliza para determinar la base amortizable. La vida útil es el tiempo o uso que la empresa espera aprovechar; la vida económica puede incluir la utilización por distintos usuarios y ser más larga. La amortización lineal reparte la base durante la vida útil y se ajusta al tiempo utilizado en el periodo. Una estimación residual no se suma a la caja actual: es una previsión para un momento futuro.</p>
        <p class="formula"><span>Valor contable = coste − amortización acumulada − deterioro acumulado</span></p>\[ \text{Cuota lineal} = \frac{\text{coste} - \text{residual}}{\text{vida útil}} \]
        <h3>Ejemplo. Medio año de uso</h3>
        <p>Una imprenta compra una máquina: coste 92.000 €, residual 12.000 € y vida útil 8 años. Base 80.000 y cuota anual 10.000. Si se utiliza medio año, se amortizan 5.000 y su valor contable final es 87.000, sin deterioro.</p>`,
        confusion: 'El valor residual no se vuelve a restar al valor contable si ya se conoce la amortización acumulada efectiva.',
        comprueba: [
          { id: 'df-t1-check-027', tipo: 'una', correcta: 1,
            texto: 'Un activo costó 50.000 €, acumula amortización de 12.000 y deterioro de 3.000. ¿Cuál es su valor contable?',
            opciones: ['38.000 €.', '35.000 €.', '47.000 €.', '65.000 €.'],
            explica: '<p>50.000 − 12.000 − 3.000 = 35.000 €. Ambas correcciones reducen el importe neto del activo.</p>' },
          { id: 'df-t1-check-028', tipo: 'una', correcta: 0,
            texto: 'Un equipo cuesta 12.000 €, tiene residual de 2.000 y vida útil de 5 años completos. ¿Cuál es la cuota lineal anual?',
            opciones: ['2.000 €.', '2.400 €.', '2.800 €.', '10.000 €.'],
            explica: '<p>La base amortizable es 12.000 − 2.000 = 10.000. Repartida entre 5 años da 2.000 € anuales.</p>' }] },
      { id: 't1-valoracion-costes-paso-3', titulo: 'VNR y valor razonable: parecidos, pero distintos', montar: DF.vnr(84, 90, 15, 120), html: r`
        <div class="esquema"><div class="tono-c"><b>Valor razonable</b><strong>Mercado</strong><p>Perspectiva de mercado entre participantes en una transacción ordenada.</p></div><div class="tono-n"><b>VNR</b><strong>Existencias</strong><p>Venta estimada menos costes de terminar y vender.</p></div><div class="tono-a"><b>Valor contable</b><strong>Balance</strong><p>Importe que figura en cuentas; puede diferir de ambos.</p></div></div>
        <p>El valor neto realizable, VNR, estima el importe que la empresa obtendría por una venta ordinaria, una vez restados los costes necesarios para terminar el producto y venderlo. En existencias, el esquema general compara coste y VNR y conserva el menor. Si VNR baja por debajo del coste, se reconoce la corrección correspondiente; si lo supera, no se convierte automáticamente la diferencia en beneficio ni se revalorizan esas existencias a su precio esperado de venta.</p>
        <p>El valor razonable utiliza una referencia de mercado en una operación independiente entre participantes informados. Si hay mercado activo, la cotización es una referencia fundamental; en otros casos se emplean técnicas de valoración. Su utilización depende del tipo de activo o pasivo y de la norma aplicable. En las acciones para negociar del ejemplo, la variación de cotización afecta al resultado aunque no se vendan. Esto no contradice mecánicamente la prudencia: es una regla específica. Antes de comparar importes, comprueba además que estén expresados en la misma moneda.</p>
        <p class="formula"><span>VNR = venta estimada − costes de terminación − costes de venta</span></p>
        <h3>Ejemplo. Dos aplicaciones distintas</h3>
        <p>Existencias con coste 84 y venta estimada 90 menos preparación de 15: VNR 75 y deterioro 9. Por otra parte, 600 acciones para negociar pasan de 14,20 a 14,75 €: su valor razonable pasa de 8.520 a 8.850 y aumenta 330.</p>`,
        confusion: 'VNR no es el precio bruto de venta; tampoco todo activo se actualiza cada año a su cotización o valor de mercado.',
        comprueba: [
          { id: 'df-t1-check-029', tipo: 'una', correcta: 3,
            texto: 'Un producto cuesta 62 €, se estima vender por 70 y requiere 14 de preparación para venderlo. ¿Qué valor neto corresponde al cierre con la regla coste/VNR?',
            opciones: ['62 €.', '70 €.', '76 €.', '56 €.'],
            explica: '<p>VNR = 70 − 14 = 56. Como es inferior al coste de 62, la corrección es 6 y el valor neto queda en 56.</p>' },
          { id: 'df-t1-check-030', tipo: 'una', correcta: 2,
            texto: 'En el supuesto de acciones para negociar, 800 títulos pasan de 9,30 a 9,85 €. ¿Cuál es el cambio de valoración?',
            opciones: ['Un aumento de 7.880 €.', 'Una pérdida de 440 €.', 'Un aumento de 440 €.', 'Ningún cambio puede reconocerse nunca antes de vender.'],
            explica: '<p>La diferencia es 0,55 por título; 800 × 0,55 = 440 €. En las acciones para negociar se refleja en resultados sin exigir una venta previa.</p>' }] }
      ] },

    { id: 't1-valoracion-financiera', titulo: 'Valoración II: el dinero en el tiempo', minutos: 15, bloque: 'Valoración financiera', fuente: 'Apuntes T1, pp. 11–12',
      objetivo: 'Capitalizar, descontar y diferenciar valor actual, valor en uso y coste amortizado.',
      cierre: [
        'Capitalizar traslada al futuro y descontar trae al presente.',
        'El tipo y el número de periodos deben estar expresados en unidades coherentes.',
        'Cada flujo se descuenta desde su propia fecha; el total se redondea al final.',
        'El valor en uso incluye flujos del aprovechamiento y, si procede, disposición final.',
        'El TIE incorpora costes de la operación; la cuota no equivale íntegramente a gasto financiero.'],
      pasos: [
      { id: 't1-valoracion-financiera-paso-1', titulo: 'Capitalizar y descontar: elegir una misma fecha', montar: DF.descuento, html: r`
        <p>Dos importes situados en fechas diferentes no se comparan directamente. Capitalizar lleva un capital presente al futuro aplicando un tipo durante un número de periodos. Con interés compuesto, cada periodo remunera el capital acumulado, incluidos los intereses anteriores. Descontar hace el camino inverso: calcula cuánto vale hoy un cobro o pago futuro. Utiliza el tipo en tanto por uno y periodos coherentes: un 6 % anual es 0,06 aplicado a años, no 6 ni 0,06 mensual.</p>
        <p>Si hay varios flujos futuros, se descuenta cada uno desde su propia fecha y después se suman sus valores presentes. No basta con sumar nominales ni descontar toda la suma como si se recibiera en la misma fecha. Imagina tres cobros de 2.500 € al final de cada año, al 6 %: cada flujo tiene una potencia diferente. Conviene conservar precisión durante el cálculo y redondear el total al final, porque sumar cifras ya redondeadas puede introducir una diferencia de un céntimo.</p>
        <p>Estas son las fórmulas para ir al futuro, volver al presente y sumar varios cobros:</p>
        \[ C_n = C_0\,(1+r)^n \qquad C_0 = \frac{C_n}{(1+r)^n} \]\[ VA = \sum_t \frac{C_t}{(1+r)^t} \]
        <h3>Ejemplo. Tres cobros en fechas distintas</h3>
        <p>2.500/1,06 + 2.500/1,06² + 2.500/1,06³ = 6.682,53 €. El nominal total es 7.500, pero su valor presente es menor al descontar a un tipo positivo.</p>`,
        confusion: 'No multipliques por (1+r)^n si te preguntan por el presente ni dividas si te piden el futuro.',
        comprueba: [
          { id: 'df-t1-check-031', tipo: 'una', correcta: 1,
            texto: 'Dispones de 1.000 € hoy y se capitalizan dos años al 10 % anual compuesto. ¿Qué capital resulta?',
            opciones: ['1.200 €.', '1.210 €.', '826,45 €.', '1.100 €.'],
            explica: '<p>1.000 × 1,10² = 1.210 €. El segundo año también genera intereses sobre los intereses acumulados del primero.</p>' },
          { id: 'df-t1-check-032', tipo: 'una', correcta: 0,
            texto: 'Se cobrará 1.100 € dentro de un año y el tipo de descuento anual es 10 %. ¿Cuál es su valor actual?',
            opciones: ['1.000 €.', '1.210 €.', '1.100 €.', '990 €.'],
            explica: '<p>Descontar consiste en dividir: 1.100 / 1,10 = 1.000 €. No se resta simplemente el 10 % al importe futuro.</p>' }] },
      { id: 't1-valoracion-financiera-paso-2', titulo: 'Valor en uso: flujos de un activo concreto', montar: DF.valorUso, html: r`
        <div class="esquema flujo"><div><b>Identificar flujos</b><strong>Fechas</strong><p>Cobros y pagos futuros atribuibles al uso y disposición.</p></div><div><b>Descontar cada uno</b><strong>Valor presente</strong><p>Cada flujo tiene su plazo y su factor de descuento.</p></div><div><b>Sumar</b><strong>VA de flujos</strong><p>El valor en uso no es necesariamente el valor de mercado.</p></div></div>
        <p>El valor en uso es el valor actual de los flujos que se espera obtener utilizando un activo y, cuando corresponda, al disponer de él al final. Toma como referencia el aprovechamiento previsto para la empresa, no la cotización de mercado de una operación actual. Se utiliza en el análisis de deterioro del inmovilizado, intangibles e inversiones inmobiliarias. Para plantearlo hay que identificar cada importe, su fecha y el tipo de descuento aplicable, antes de hacer ninguna suma.</p>
        <p>Cuando al final se prevé vender el activo, el último flujo incorpora tanto el rendimiento de ese periodo como el importe de disposición indicado en el caso. Omitir la venta final infravalora el valor en uso; colocarla en una fecha equivocada también altera el cálculo. No se debe confundir este valor con el coste histórico, con el valor contable neto ni con el precio que otro comprador pagaría hoy. Que el valor en uso supere el coste no supone, por sí solo, una revalorización contable automática del activo.</p>
        <p class="formula"><span>Valor en uso = suma de flujos esperados del uso y disposición, descontados a hoy</span></p>
        <h3>Ejemplo. La grúa alquilada</h3>
        <p>Alquileres previstos al final de tres años: 8.000, 7.500 y 7.000 €. Venta final del año 3: 21.000 €. Con descuento del 5 %, el flujo final es 28.000 y el valor en uso es 8.000/1,05 + 7.500/1,05² + 28.000/1,05³ = 38.609,22 €.</p>`,
        confusion: 'La venta final y el último alquiler se suman antes de descontar si ocurren en la misma fecha.',
        comprueba: [
          { id: 'df-t1-check-033', tipo: 'una', correcta: 3,
            texto: 'Una furgoneta generará 3.200 € de alquiler el año 3 y se venderá al final de ese mismo año por 9.500 €. ¿Qué flujo final se descuenta?',
            opciones: ['9.500 €.', '3.200 €.', '6.300 €.', '12.700 €.'],
            explica: '<p>El último flujo contiene alquiler y disposición: 3.200 + 9.500 = 12.700 €, ambos en el final del tercer año.</p>' },
          { id: 'df-t1-check-034', tipo: 'una', correcta: 2,
            texto: 'El valor en uso estimado de un activo supera su coste histórico. ¿Qué conclusión es correcta?',
            opciones: ['Se reconoce siempre como beneficio la diferencia completa.', 'Debe elevarse la caja por esa diferencia.', 'No se deduce una revalorización contable automática por ese hecho.', 'El activo deja de amortizarse necesariamente.'],
            explica: '<p>Los criterios responden a preguntas distintas. El valor en uso informa sobre recuperación mediante el uso, pero no permite actualizar libremente el balance al valor más alto.</p>' }] },
      { id: 't1-valoracion-financiera-paso-3', titulo: 'Coste amortizado y tipo de interés efectivo', montar: DF.costeAmortizado, html: r`
        <div class="esquema"><div class="tono-p"><b>Saldo inicial</b><strong>Inicio</strong><p>Importe reconocido según el criterio aplicable.</p></div><div class="tono-g"><b>Interés efectivo</b><strong>+ Interés</strong><p>Se calcula sobre el saldo contable pendiente.</p></div><div class="tono-c"><b>Cobro o pago</b><strong>− Flujo</strong><p>Reduce el saldo cuando corresponde.</p></div></div>
        <p>En el esquema del tema, el coste amortizado de un instrumento financiero se interpreta como el valor de los flujos pendientes descontados al tipo de interés efectivo, TIE. Ese tipo iguala el importe inicial neto con los pagos o cobros futuros e incorpora los costes relevantes de la operación. Por ello puede diferir del interés nominal anunciado. La palabra «amortizado» no significa aquí repartir el desgaste de una máquina: se refiere a la evolución contable de un instrumento financiero.</p>
        <p>Para la deuda del ejemplo, se parte del saldo contable inicial, se suma el interés efectivo devengado y se resta el pago. Los pagos incluyen tanto coste financiero como devolución del saldo, y el cuadro permite separar ambos. Un préstamo nominal de 200.000 € con gastos de formalización del 1,5 % deja un efectivo neto inicial de 197.000 €. Al comparar ese importe con las tres cuotas de 74.821,96 €, resulta un TIE aproximado del 6,8211 %, superior al nominal del 6 %. Los cálculos mantienen el tipo sin redondear para evitar diferencias acumuladas.</p>
        <p>Los créditos y débitos comerciales de hasta un año sin interés contractual pueden valorarse por su nominal si no actualizar no tiene un efecto significativo.</p>
        <p class="formula"><span>Saldo final = saldo inicial + interés efectivo devengado − pago</span></p>
        <h3>Ejemplo. Primer año del préstamo</h3>
        <p>Saldo inicial 197.000 €, interés efectivo 13.437,59 € y pago 74.821,96 €. Saldo final = 197.000 + 13.437,59 − 74.821,96 = 135.615,63 €. El gasto por interés no es toda la cuota.</p>`,
        confusion: 'No uses automáticamente el nominal como TIE cuando hay costes de formalización que cambian el importe neto de la operación.',
        comprueba: [
          { id: 'df-t1-check-035', tipo: 'una', correcta: 1,
            texto: 'Un préstamo nominal de 80.000 € tiene gastos de formalización de 1.200 €. ¿Qué efectivo neto inicial recibe la empresa?',
            opciones: ['80.000 €.', '78.800 €.', '81.200 €.', '1.200 €.'],
            explica: '<p>El importe neto es 80.000 − 1.200 = 78.800 €. Esa cifra se compara con los pagos futuros para hallar el TIE.</p>' },
          { id: 'df-t1-check-036', tipo: 'una', correcta: 0,
            texto: 'Saldo inicial 60.000 €, interés efectivo 3.900 € y pago 22.500 €. ¿Qué saldo final resulta?',
            opciones: ['41.400 €.', '37.500 €.', '86.400 €.', '3.900 €.'],
            explica: '<p>Se suma el gasto financiero efectivo al saldo y después se resta el pago: 60.000 + 3.900 − 22.500 = 41.400 €.</p>' }] }
      ] },

    { id: 't1-balance-cuentas', titulo: 'Cuentas anuales y estructura del balance', minutos: 15, bloque: 'Balance y patrimonio', fuente: 'Apuntes T1, pp. 13–14 y 18',
      objetivo: 'Relacionar los cinco documentos y clasificar las masas por función, ciclo y vencimiento.',
      cierre: [
        'El balance es una fotografía; PyG, ECPN y EFE explican cambios de un periodo.',
        'La memoria completa y amplía las cifras de los otros estados.',
        'La función del recurso distingue inmovilizado de existencias.',
        'El ciclo de explotación y el vencimiento ayudan a separar corriente y no corriente.',
        'Financiación externa propia, autofinanciación y financiación ajena no son sinónimos.'],
      pasos: [
      { id: 't1-balance-cuentas-paso-1', titulo: 'Cinco documentos que se leen juntos', html: r`
        <div class="esquema"><div class="tono-a"><b>Balance</b><strong>Situación</strong><p>Foto de activo, patrimonio neto y pasivo a una fecha.</p></div><div class="tono-n"><b>PyG</b><strong>Resultado</strong><p>Ingresos y gastos de un periodo.</p></div><div class="tono-x"><b>ECPN</b><strong>Cambios</strong><p>Explica los cambios del patrimonio neto.</p></div><div class="tono-c"><b>EFE y memoria</b><strong>Contexto</strong><p>Flujos de efectivo y explicaciones que completan las cifras.</p></div></div>
        <p>Las cuentas anuales reúnen cinco documentos en el conjunto completo del tema. El balance presenta activos, patrimonio neto y pasivos en una fecha. La cuenta de pérdidas y ganancias explica ingresos, gastos y resultado de un periodo. El estado de cambios en el PN muestra por qué varía ese patrimonio durante el ejercicio. El estado de flujos de efectivo clasifica cobros y pagos del periodo. La memoria amplía, completa y comenta la información de todos ellos.</p>
        <p>La diferencia entre fecha y periodo es esencial. Un saldo de caja al 31 de diciembre es una fotografía; el total cobrado durante el año es un movimiento. El resultado de la PyG se incorpora al PN del balance, pero no sustituye al saldo bancario. El EFE enlaza la caja inicial con la final, y la memoria permite interpretar criterios, desgloses y circunstancias que una cifra agregada no explica. Para resolver una pregunta, identifica primero si pide situación a una fecha, rendimiento del ejercicio, variación del patrimonio o movimiento efectivo de dinero.</p>
        <p>Para iniciar el registro de una empresa con patrimonio se identifica y valora su inventario de bienes, derechos y obligaciones y se forma el balance inicial. Las cuentas anuales se elaboran, con carácter general, con una periodicidad de doce meses.</p>
        <table><thead><tr><th>Documento</th><th>Qué explica</th></tr></thead><tbody><tr><td>Balance</td><td>Situación patrimonial en una fecha</td></tr><tr><td>PyG</td><td>Ingresos, gastos y resultado del periodo</td></tr><tr><td>Cambios en PN</td><td>Movimientos del patrimonio neto</td></tr><tr><td>Flujos de efectivo</td><td>Origen y aplicación del efectivo</td></tr><tr><td>Memoria</td><td>Criterios, desgloses y explicaciones</td></tr></tbody></table>
        <h3>Ejemplo. Tres cifras compatibles</h3>
        <p>Un taller de cerámica cierra su primer mes con un beneficio de 1.400 €, un flujo operativo de 1.550 € y una caja final de 11.950 €. No son cifras contradictorias: cada documento responde a una pregunta y el EFE incluye también inversión y financiación.</p>`,
        confusion: 'No compares el saldo final de caja con las ventas anuales como si fueran la misma clase de magnitud.',
        comprueba: [
          { id: 'df-t1-check-037', tipo: 'una', correcta: 3,
            texto: '¿Qué documento buscarías para conocer el activo y las deudas al 31 de diciembre?',
            opciones: ['Únicamente el total de cobros del año.', 'El presupuesto comercial del próximo ejercicio.', 'Solo el listado de dividendos pagados.', 'El balance de situación.'],
            explica: '<p>El balance es una fotografía patrimonial a una fecha concreta. Los otros documentos explican otros aspectos o periodos.</p>' },
          { id: 'df-t1-check-038', tipo: 'una', correcta: 2,
            texto: '¿Qué documento completa y comenta las cifras resumidas, las normas de valoración y los desgloses de partidas?',
            opciones: ['La factura de una única venta.', 'La cotización diaria de la acción.', 'La memoria.', 'El extracto de una cuenta bancaria por sí solo.'],
            explica: '<p>La memoria es parte de las cuentas anuales y permite comprender mejor los estados principales.</p>' }] },
      { id: 't1-balance-cuentas-paso-2', titulo: 'Activo corriente o no corriente: importa para qué sirve', html: r`
        ${DF.mapa}
        <div class="esquema"><div class="tono-a"><b>No corriente</b><strong>Uso duradero</strong><p>Ejemplo: máquina destinada al uso duradero. No basta con mirar su nombre.</p></div><div class="tono-a"><b>Corriente</b><strong>Ciclo o plazo</strong><p>Existencias y clientes del ciclo normal; también partidas realizables dentro del año siguiente.</p></div><div class="tono-c"><b>Efectivo</b><strong>Disponible</strong><p>Caja y bancos disponibles, con las precisiones de la norma.</p></div></div>
        <p>El activo no corriente comprende recursos destinados a servir de forma duradera a la empresa. Incluye inmovilizado material, intangibles reconocidos, inversiones inmobiliarias y financieras a largo plazo. El activo corriente reúne los recursos del ciclo normal de explotación, los que se espera realizar a corto plazo y el efectivo. La regla básica de los ejercicios sitúa el corto plazo hasta un año inclusive, pero la función y el ciclo normal también importan; no basta con mirar si el objeto es físico.</p>
        <p>Una mesa utilizada durante años en la oficina es inmovilizado; la misma mesa adquirida por una tienda para venderla es una existencia. Las existencias abarcan mercaderías, materias primas y productos en curso y terminados. El disponible es el dinero de caja y bancos a la vista. Los derechos de cobro forman parte de los recursos que se convertirán en dinero. El término «realizable» se usa a veces con un alcance amplio que incluye las existencias; conviene comprobar qué definición utiliza cada tabla antes de sumar conceptos y evitar contar el almacén dos veces.</p>
        <p>En el modelo español, el activo se ordena de menor a mayor liquidez: primero el no corriente y después el corriente, que termina normalmente con el efectivo.</p>
        <p class="formula"><span>Activo total = activo no corriente + activo corriente</span></p>
        <h3>Ejemplo. La función cambia la clasificación</h3>
        <p>Un concesionario compra un coche para venderlo: es existencia de activo corriente. Si adquiere otro coche para utilizarlo duraderamente como vehículo de empresa, ese coche pertenece al inmovilizado material.</p>`,
        confusion: 'No identifiques automáticamente «bien material» con «activo no corriente».',
        comprueba: [
          { id: 'df-t1-check-039', tipo: 'una', correcta: 1,
            texto: 'Una tienda de muebles compra mesas para vender a sus clientes. ¿Dónde se clasifican normalmente?',
            opciones: ['Inmovilizado material por ser objetos físicos.', 'Existencias del activo corriente.', 'Pasivo corriente.', 'Reservas del patrimonio neto.'],
            explica: '<p>La finalidad es venderlas dentro del ciclo comercial, no utilizarlas como medios duraderos de la propia tienda.</p>' },
          { id: 'df-t1-check-040', tipo: 'una', correcta: 0,
            texto: '¿Cuál es un ejemplo de disponible?',
            opciones: ['Dinero en caja y bancos a la vista.', 'Una máquina usada en fábrica.', 'Una factura de proveedor pendiente de pago.', 'Una patente reconocida.'],
            explica: '<p>Disponible se refiere al efectivo inmediato. Una factura a cobrar es un derecho, no dinero ya disponible.</p>' }] },
      { id: 't1-balance-cuentas-paso-3', titulo: 'Financiación: patrimonio, largo plazo y corto plazo', montar: DF.fondo, html: r`
        <div class="esquema"><div class="tono-n"><b>Patrimonio neto</b><strong>Financiación propia</strong><p>Capital, reservas, resultado y otras partidas; no es dinero apartado.</p></div><div class="tono-p"><b>Pasivo no corriente</b><strong>Vencimiento posterior</strong><p>Obligaciones que no cumplen los criterios de corriente.</p></div><div class="tono-p"><b>Pasivo corriente</b><strong>Incluye 12 meses</strong><p>Ciclo normal de explotación o vencimiento dentro del año siguiente.</p></div></div>
        <p>La financiación distingue PN, pasivo no corriente y pasivo corriente. El PN no es exigible como una deuda ordinaria y contiene aportaciones, beneficios retenidos y otras partidas. La financiación ajena son obligaciones: un préstamo recibido o una deuda por compras. Los socios aportan financiación externa propia mediante capital; los beneficios retenidos como reservas son autofinanciación. «Externa» y «ajena» no son equivalentes: el capital viene de fuera, pero no se convierte por ello en pasivo.</p>
        <p>El pasivo no corriente recoge obligaciones a largo plazo. El corriente incluye las del ciclo normal de explotación y las de vencimiento corto; en la regla temporal del tema, hasta un año inclusive. Una deuda inicialmente contratada a cinco años puede contener una parte que vence en los próximos doce meses y debe presentarse a corto. La clasificación se revisa al cierre. La igualdad ampliada del balance permite comprobar todas las masas: ANC + AC debe coincidir con PN + PNC + PC. Que cuadre es necesario, aunque no prueba por sí solo que cada cuenta esté bien clasificada.</p>
        <p>El fondo de maniobra se calcula como activo corriente menos pasivo corriente: FM = AC − PC. Por la igualdad del balance, también FM = PN + pasivo no corriente − activo no corriente: la parte de la financiación permanente que excede del activo no corriente.</p>
        \[ ANC + AC = PN + PNC + PC \]
        <h3>Ejemplo. Separar el próximo vencimiento</h3>
        <p>De un préstamo pendiente de 50.000 €, 12.000 vencen en los próximos doce meses y 38.000 después. En el esquema temporal del caso se clasifican 12.000 como pasivo corriente y 38.000 como no corriente.</p>`,
        confusion: 'No clasifiques toda la deuda a largo por el plazo original del contrato: comprueba qué parte vence desde la fecha del balance.',
        comprueba: [
          { id: 'df-t1-check-041', tipo: 'una', correcta: 3,
            texto: 'Un préstamo pendiente de 50.000 € tiene 12.000 que vencen durante los próximos doce meses. ¿Qué importe se presenta a corto en el supuesto temporal indicado?',
            opciones: ['50.000 €, sin considerar el resto de los vencimientos.', '38.000 €.', '0 €, porque el contrato original era a cinco años.', '12.000 €.'],
            explica: '<p>La parte exigible en los doce meses siguientes pasa al pasivo corriente; el resto continúa en no corriente.</p>' },
          { id: 'df-t1-check-042', tipo: 'una', correcta: 2,
            texto: '¿Qué operación representa financiación externa propia?',
            opciones: ['Un préstamo bancario recibido.', 'Una factura de proveedor pendiente.', 'Una aportación de capital de los socios.', 'El gasto por electricidad del mes.'],
            explica: '<p>El capital procede de los socios y forma parte del PN. Es externo en su origen, pero no financiación ajena exigible como una deuda ordinaria.</p>' }] }
      ] },

    { id: 't1-clasificacion', titulo: 'Cuadro de cuentas y método de clasificación', minutos: 15, bloque: 'Balance y patrimonio', fuente: 'Apuntes T1, pp. 15 y 19–21',
      objetivo: 'Reconocer los grupos y decidir quién debe a quién antes de clasificar una cuenta.',
      cierre: [
        'El primer dígito del código es una pista, no una clasificación completa.',
        'Nos deben implica derecho del activo; debemos implica obligación del pasivo.',
        'Clientes y proveedores nacen de operaciones de dirección opuesta.',
        'Un efecto a cobrar o pagar documenta un saldo y no invierte su naturaleza.',
        'Clasifica por quién debe, finalidad del bien, vencimiento, actividad y forma documental.'],
      pasos: [
      { id: 't1-clasificacion-paso-1', titulo: 'Los grupos de cuentas orientan, pero no lo resuelven todo', html: r`
        <div class="esquema"><div class="tono-a"><b>Grupos 1–5</b><strong>Balance</strong><p>Orientan a financiación, activos y cuentas de balance. Hay excepciones de clasificación.</p></div><div class="tono-x"><b>Grupos 6–7</b><strong>PyG</strong><p>Gastos e ingresos del ejercicio, según su naturaleza.</p></div><div class="tono-n"><b>Grupos 8–9</b><strong>PN</strong><p>Determinados gastos e ingresos imputados directamente al PN.</p></div></div>
        <p>El cuadro de cuentas permite ordenar las operaciones con códigos. El grupo 1 recoge financiación básica; el 2, activo no corriente; el 3, existencias; el 4, deudores y acreedores comerciales; el 5, cuentas financieras; el 6, compras y gastos; y el 7, ventas e ingresos. El esquema del PGC de pymes mostrado en clase utiliza los grupos 1 a 7. En el conjunto general también aparecen grupos 8 y 9 para gastos e ingresos imputados directamente al patrimonio neto.</p>
        <p>El primer dígito sirve como pista, pero para situar una cuenta hay que leer su significado y plazo. El grupo 4 puede contener derechos del activo y obligaciones del pasivo. El 5 incluye tanto dinero e inversiones como deudas, principalmente a corto. Una cuenta correctora puede reducir el valor de un activo sin ser una deuda. Además, que una compra se registre en el grupo de compras exige interpretar los ajustes de existencias para conocer el consumo; la clasificación de cuentas no sustituye el razonamiento económico del devengo.</p>
        <table><thead><tr><th>Grupo</th><th>Contenido principal</th></tr></thead><tbody><tr><td>1</td><td>Financiación básica</td></tr><tr><td>2</td><td>Activo no corriente</td></tr><tr><td>3</td><td>Existencias</td></tr><tr><td>4</td><td>Deudores y acreedores comerciales</td></tr><tr><td>5</td><td>Cuentas financieras</td></tr><tr><td>6</td><td>Compras y gastos</td></tr><tr><td>7</td><td>Ventas e ingresos</td></tr><tr><td>8 y 9</td><td>Imputaciones directas al PN, en el cuadro general</td></tr></tbody></table>
        <h3>Ejemplo. Una pista, no una respuesta automática</h3>
        <p>430 Clientes pertenece al grupo 4 y es un derecho del activo; 400 Proveedores también pertenece al grupo 4 y es una obligación del pasivo. El mismo grupo no obliga a que ambas cuentas estén en la misma masa.</p>`,
        confusion: 'No concluyas que todo el grupo 4 es pasivo o todo el grupo 5 es dinero.',
        comprueba: [
          { id: 'df-t1-check-043', tipo: 'una', correcta: 1,
            texto: '¿Qué afirmación sobre el grupo 4 es correcta?',
            opciones: ['Todas sus cuentas son gastos de personal.', 'Puede incluir derechos del activo y obligaciones del pasivo.', 'Todas sus cuentas son dinero en caja.', 'Solo contiene inmovilizado material.'],
            explica: '<p>El grupo 4 reúne deudores y acreedores por operaciones comerciales. Hay que leer quién debe a quién.</p>' },
          { id: 'df-t1-check-044', tipo: 'una', correcta: 0,
            texto: '¿Qué grupos corresponden principalmente a compras/gastos y ventas/ingresos?',
            opciones: ['6 y 7, respectivamente.', '2 y 3, respectivamente.', '4 y 5, respectivamente.', '8 y 9 como única regla del modelo de pymes.'],
            explica: '<p>En el esquema básico del curso, el grupo 6 recoge compras y gastos y el 7 ventas e ingresos.</p>' }] },
      { id: 't1-clasificacion-paso-2', titulo: 'Clientes, deudores, proveedores y acreedores', html: r`
        <div class="esquema"><div class="tono-a"><b>Clientes / deudores</b><strong>Activo</strong><p>La empresa tiene un derecho a cobrar.</p></div><div class="tono-p"><b>Proveedores</b><strong>Pasivo</strong><p>Deuda por compras de existencias.</p></div><div class="tono-p"><b>Acreedores</b><strong>Pasivo</strong><p>Deudas por servicios u otros conceptos según su naturaleza.</p></div></div>
        <p>Empieza por la dirección de la obligación. Si nos deben, tenemos un derecho del activo; si debemos, existe un pasivo. Cuando el derecho nace de la actividad habitual de ventas o servicios, el esquema utiliza Clientes (430). Si procede de una actividad accesoria, se distingue Deudores (440). Para las obligaciones, Proveedores (400) se vincula a bienes de existencias; Acreedores por prestaciones de servicios (410) recoge servicios recibidos pendientes de pagar. El nombre del tercero no basta: interesa la operación que origina el saldo.</p>
        <p>Un saldo formalizado en una letra o efecto no cambia de activo a pasivo por documentarse así. Los ejemplos distinguen clientes, efectos a cobrar (431), deudores, efectos a cobrar (441), proveedores, efectos a pagar (401), y acreedores con efectos (411). «A cobrar» orienta hacia derecho; «a pagar», hacia obligación. Primero reconoce la naturaleza y después el documento. Esta lección se limita a clasificar el saldo: no hace falta estudiar aquí descuentos bancarios ni la operativa especializada de los efectos para comprender qué representa cada cuenta.</p>
        <h3>Ejemplo. Bienes para vender frente a un servicio</h3>
        <p>Comprar mercaderías a crédito genera deuda con proveedores. Recibir una reparación de un local pendiente de pago genera deuda por un servicio. Vender mercancía a crédito genera clientes, aunque el cobro se documente después mediante un efecto.</p>`,
        confusion: 'No confundas proveedores con clientes ni el hecho de formalizar un efecto con la dirección del derecho o la obligación.',
        comprueba: [
          { id: 'df-t1-check-045', tipo: 'una', correcta: 3,
            texto: 'Una empresa compra mercaderías para venderlas y aplaza su pago al suministrador. ¿Qué saldo describe?',
            opciones: ['Un derecho frente a clientes.', 'Una reserva de beneficios.', 'Un ingreso financiero.', 'Una obligación con proveedores.'],
            explica: '<p>La empresa debe dinero por bienes de existencias. Es pasivo con origen en proveedores.</p>' },
          { id: 'df-t1-check-046', tipo: 'una', correcta: 2,
            texto: 'Una factura de un cliente se formaliza como efecto a cobrar. ¿Qué ocurre con su naturaleza patrimonial?',
            opciones: ['Pasa a ser una obligación de la empresa.', 'Se convierte automáticamente en gasto.', 'Sigue siendo un derecho del activo.', 'Se elimina sin cobro ni otra contraprestación.'],
            explica: '<p>La forma documental del crédito puede cambiar, pero la empresa continúa siendo acreedora del cliente.</p>' }] },
      { id: 't1-clasificacion-paso-3', titulo: 'Créditos concedidos y deudas recibidas: el método completo', html: r`
        <div class="esquema"><div class="tono-a"><b>Crédito concedido</b><strong>Derecho → activo</strong><p>Otro debe devolver dinero a nuestra empresa.</p></div><div class="tono-p"><b>Deuda recibida</b><strong>Obligación → pasivo</strong><p>Nuestra empresa debe devolver dinero a otro.</p></div><div class="tono-x"><b>Después, el plazo</b><strong>Clasificar</strong><p>Distingue corriente/no corriente según ciclo y vencimiento.</p></div></div>
        <p>Un crédito concedido por nuestra empresa representa dinero que otro debe devolvernos: es activo. El préstamo recibido representa dinero que nosotros debemos devolver: es pasivo. Los ejemplos utilizan 252 para créditos a largo plazo y 542 a corto, frente a 170 para deudas a largo con entidades de crédito y 520 a corto. Por la compra de inmovilizado se distinguen deudas a largo (173) y a corto (523). El vencimiento ayuda a elegir la masa y la cuenta, sin alterar quién es deudor y quién acreedor.</p>
        <p>Para clasificar, sigue una secuencia estable. Primero pregunta quién debe a quién. Si se trata de un bien, decide si se usará duraderamente o se venderá. Después verifica el plazo, distingue operación habitual, accesoria o compra de inmovilizado y observa si el saldo se formalizó en un efecto. Los códigos orientan la respuesta, pero el concepto debe justificarla. Una deuda a largo plazo con un banco va a la cuenta 170; la 171 recoge otras deudas a largo plazo.</p>
        <p>Un anticipo entregado a un proveedor para recibir mercancías es un derecho del activo: se carga el anticipo y se abona el efectivo. Una fianza recuperable es activo para quien la entrega y pasivo para quien debe devolverla.</p>
        <h3>Ejemplo. La palabra «préstamo» no decide el lado</h3>
        <p>Si la empresa presta 3.000 € a un empleado y espera recuperarlos, nace un activo financiero. Si un banco presta esos 3.000 € a la empresa, nace una obligación del pasivo. En ambos casos puede haber intereses, que se analizarán aparte.</p>`,
        confusion: 'Antes de clasificar un préstamo, identifica si la empresa lo concede o lo recibe y cuál es su vencimiento.',
        comprueba: [
          { id: 'df-t1-check-047', tipo: 'una', correcta: 1,
            texto: 'Nuestra empresa concede un crédito que recuperará dentro de dos años. ¿Cuál es su naturaleza?',
            opciones: ['Pasivo bancario corriente.', 'Activo financiero a largo plazo.', 'Gasto del ejercicio por todo el principal.', 'Patrimonio neto por aportación de socios.'],
            explica: '<p>El deudor es el tercero: la empresa tiene un derecho de cobro. Al vencer después de un año, se clasifica a largo en el supuesto temporal.</p>' },
          { id: 'df-t1-check-048', tipo: 'una', correcta: 0,
            texto: 'Se compra una máquina y queda una deuda de 4.000 € que vence dentro de ocho meses. ¿Qué describe esa deuda?',
            opciones: ['Un pasivo corriente por compra de inmovilizado.', 'Una existencia de activo corriente.', 'Un derecho de cobro a largo plazo.', 'Una reserva que nunca debe pagarse.'],
            explica: '<p>La máquina es el activo adquirido, pero el importe pendiente es una obligación. Su vencimiento en ocho meses la sitúa a corto.</p>' }] }
      ] },

    { id: 't1-resultados', titulo: 'La cuenta de resultados y el destino del beneficio', minutos: 15, bloque: 'Resultado y PyG', fuente: 'Apuntes T1, p. 16',
      objetivo: 'Recorrer los escalones de la PyG y conectar beneficio, financiación y patrimonio neto.',
      cierre: [
        'Cada escalón descuenta partidas distintas: margen bruto, EBITDA, BAII, BAI y beneficio neto.',
        'El resultado financiero puede ser negativo y coexistir con un beneficio total positivo.',
        'Mantén los signos al sumar explotación y resultado financiero.',
        'El impuesto como gasto no tiene por qué coincidir con el pago del periodo.',
        'Reservas y dividendos son destinos del resultado; no son cobros ni gastos nuevos de la actividad.'],
      pasos: [
      { id: 't1-resultados-paso-1', titulo: 'De las ventas al resultado de explotación', montar: DF.resultados, html: r`
        <p>EBITDA son las siglas inglesas de Earnings Before Interest, Taxes, Depreciation and Amortization: resultado antes de intereses, impuestos, depreciación y amortización. BAII significa Beneficio Antes de Intereses e Impuestos; su equivalente inglés es EBIT (Earnings Before Interest and Taxes). BAI es Beneficio Antes de Impuestos, también llamado EBT en inglés. BN es Beneficio Neto y BDI, Beneficio Después de Impuestos. Cada nombre indica qué gastos o bloques se han tenido en cuenta; no identifica un cobro ni el dinero disponible.</p>
        <p>La cuenta de pérdidas y ganancias reúne ingresos y gastos devengados durante un ejercicio. En el esquema analítico sencillo, ventas menos coste de las ventas da el margen bruto. Después se descuentan otros gastos operativos para llegar al EBITDA, antes de la amortización y de los ajustes que la definición del caso excluya. Al incorporar amortización y las demás partidas de explotación pertinentes se llega al BAII o EBIT, resultado antes de intereses e impuestos.</p>
        <p>El orden permite interpretar por qué el negocio mejora o empeora: pueden aumentar ventas sin mejorar el margen, o subir el margen y quedar absorbido por otros gastos. Explotación no se limita a la venta principal: también incluye ingresos accesorios, como alquilar una sala que sobra. Sueldos, suministros y amortización son gastos de explotación. En cuentas reales pueden existir deterioros y ajustes adicionales, por lo que no debe aplicarse una escalera incompleta de memoria. EBITDA y resultado de explotación no son sinónimos y el EBITDA tampoco representa dinero cobrado.</p>
        <p class="formula"><span>Ventas − coste de ventas = margen bruto</span><span>EBITDA − amortización y ajustes excluidos = BAII, en el esquema simple</span></p>
        <h3>Ejemplo. Recorrer una escalera sencilla</h3>
        <p>Ventas 10.000 €, coste de ventas 6.000 €, otros gastos operativos 1.000 € y amortización 500 €. Sin más ajustes, margen bruto 4.000, EBITDA 3.000 y BAII 2.500. Cada cifra descuenta conceptos distintos.</p>
        ${DF.siglas}`,
        confusion: 'Identifica la definición de EBITDA del enunciado antes de comparar compañías o periodos con ajustes diferentes.',
        comprueba: [
          { id: 'df-t1-check-049', tipo: 'una', correcta: 3,
            texto: 'Con ventas de 10.000 € y coste de ventas de 6.000 €, ¿cuál es el margen bruto?',
            opciones: ['10.000 €.', '6.000 €.', '16.000 €.', '4.000 €.'],
            explica: '<p>El margen bruto resta el coste de lo vendido: 10.000 − 6.000 = 4.000 €, antes de otros gastos.</p>' },
          { id: 'df-t1-check-050', tipo: 'una', correcta: 2,
            texto: 'En un caso sin otros ajustes, EBITDA 3.000 € y amortización 500 €. ¿Cuál es el BAII?',
            opciones: ['3.500 €.', '500 €.', '2.500 €.', '3.000 € por ser siempre idénticos.'],
            explica: '<p>BAII = EBITDA − amortización = 3.000 − 500 = 2.500 €. Los dos indicadores no son sinónimos.</p>' }] },
      { id: 't1-resultados-paso-2', titulo: 'Resultado financiero, BAI e impuesto', montar: DF.resultados, html: r`
        <p>Los ingresos y gastos financieros se separan de la explotación. Son ejemplos los intereses de préstamos recibidos, los rendimientos de depósitos, los dividendos recibidos de inversiones y los intereses de créditos concedidos. El resultado financiero es su diferencia. Puede ser negativo sin convertir necesariamente en pérdida el resultado total, porque una explotación positiva puede compensarlo. Hay que mantener los signos: sumar un resultado financiero negativo equivale a restar su importe absoluto, no a volver a restar una cifra que ya lleva signo menos.</p>
        <p>El resultado antes de impuestos, BAI, suma explotación y resultado financiero en el esquema del tema. Después se incorpora el gasto por impuesto sobre beneficios para obtener el beneficio neto, dentro del modelo simplificado de operaciones continuadas. Si un ejercicio proporciona un tipo sin ajustes, se aplica a la base que indique; si aporta el gasto fiscal ya calculado, utiliza ese dato. No deduzcas automáticamente que el tipo efectivo observado coincide con un tipo legal universal ni que el gasto fiscal coincide con lo pagado en efectivo durante ese periodo.</p>
        <p>Así se baja del resultado de explotación al beneficio neto:</p>
        <p class="formula"><span>BAI = resultado de explotación + resultado financiero</span><span>BN = BAI − impuesto</span></p>
        <h3>Ejemplo. Conservar el signo evita duplicar la pérdida</h3>
        <p>Una empresa tiene un resultado de explotación de 52.400 € y uno financiero de −6.900 €: BAI 45.500 €. Con impuesto de 11.375 €, el resultado neto es 34.125 €. Es 52.400 + (−6.900), no 52.400 − (−6.900).</p>
        ${DF.siglas}`,
        confusion: 'El gasto por impuesto afecta al resultado; su pago puede producirse en otro momento y dejar una obligación pendiente.',
        comprueba: [
          { id: 'df-t1-check-051', tipo: 'una', correcta: 1,
            texto: 'Explotación 28.300 € y resultado financiero −3.700 €. ¿Cuál es el BAI?',
            opciones: ['32.000 €.', '24.600 €.', '−24.600 €.', '28.300 €, porque el financiero siempre se omite.'],
            explica: '<p>Se suma el resultado financiero con su signo: 28.300 − 3.700 = 24.600 €.</p>' },
          { id: 'df-t1-check-052', tipo: 'una', correcta: 0,
            texto: 'El BAI de un caso sin ajustes es 25.000 € y el impuesto se calcula al 20 %. ¿Qué beneficio neto resulta?',
            opciones: ['20.000 €.', '5.000 €.', '25.000 €.', '30.000 €.'],
            explica: '<p>El impuesto del supuesto es 25.000 × 20 % = 5.000. Beneficio neto = 25.000 − 5.000 = 20.000 €.</p>' }] },
      { id: 't1-resultados-paso-3', titulo: 'Reservas y dividendos: aplicar el beneficio', montar: DF.reparto, html: r`
        <div class="esquema"><div class="tono-n"><b>Beneficio obtenido</b><strong>Origen</strong><p>Se incorpora al PN como resultado del ejercicio.</p></div><div class="tono-n"><b>Reserva</b><strong>Retención</strong><p>Se retiene dentro del PN al aplicar el beneficio. No se separa caja por ello.</p></div><div class="tono-c"><b>Dividendo</b><strong>Reparto</strong><p>Distribución a los socios: no es gasto de PyG. Al pagarlo sale caja.</p></div></div>
        <p>El beneficio neto del periodo se incorpora al PN como resultado del ejercicio. Después, el acuerdo correspondiente puede destinarlo a reservas o distribuirlo como dividendos. La reserva conserva beneficios dentro de la empresa; el dividendo los asigna a los propietarios. Ninguno es un gasto para calcular de nuevo el mismo beneficio. Cambiar la denominación interna de resultado a reservas tampoco crea por sí solo un activo nuevo ni aumenta dos veces el total del patrimonio.</p>
        <p>El estado de cambios en el PN permite separar resultado, aportaciones, distribuciones y otros movimientos reconocidos directamente en él. Una aportación de socios puede aumentar PN sin que exista beneficio, y una distribución puede reducirlo sin que exista un nuevo gasto de explotación. Al decidir repartir dividendos también importa la caja: disponer de reservas o presentar beneficio no garantiza que el dinero esté libre en el banco. Puede estar invertido en inmovilizado, existencias o derechos pendientes de cobro. Antes de fijar un reparto conviene valorar capacidad de pago, necesidades del negocio y financiación.</p>
        <p>Un beneficio presenta saldo acreedor en la cuenta 129, Resultado del ejercicio. Al aplicarlo a reservas o dividendos se carga esa cuenta: repartir el beneficio no genera un nuevo gasto.</p>
        <p>El patrimonio neto cambia de un cierre al siguiente así:</p>
        <p class="formula"><span>PN final = PN inicial + resultado + aportaciones − distribuciones ± otros cambios</span></p>
        <h3>Ejemplo. Resultado positivo con poco dinero</h3>
        <p>Una empresa obtiene 8.000 € de beneficio, pero la mayoría de las ventas continúa pendiente de cobro. Puede reconocer ese resultado y, a la vez, no disponer todavía de caja suficiente para pagarlo íntegramente a los socios.</p>`,
        confusion: 'No restes los dividendos dentro de la PyG para calcular el beneficio del que proceden.',
        comprueba: [
          { id: 'df-t1-check-053', tipo: 'una', correcta: 3,
            texto: 'Se decide destinar a reservas una parte del beneficio que ya figura en el PN. ¿Qué ocurre por esa reclasificación aislada?',
            opciones: ['Aumenta el ingreso de explotación por segunda vez.', 'Disminuye la amortización acumulada.', 'El banco debe ingresar automáticamente el mismo importe.', 'No cambia el total del PN ni se crea dinero en bancos.'],
            explica: '<p>Se cambia la distribución de partidas del patrimonio neto. No nace otro beneficio ni un cobro adicional.</p>' },
          { id: 'df-t1-check-054', tipo: 'una', correcta: 2,
            texto: '¿Cómo afecta un mayor dividendo distribuido al beneficio ya calculado de ese ejercicio?',
            opciones: ['Lo aumenta necesariamente.', 'Lo reduce como un gasto de personal.', 'No modifica ese beneficio: es aplicación del resultado.', 'Lo convierte por completo en flujo operativo.'],
            explica: '<p>El reparto corresponde a la relación con los propietarios y no es un gasto para obtener de nuevo el resultado del mismo periodo.</p>' }] }
      ] },

    { id: 't1-amortizacion-flujos', titulo: 'Amortización, flujos y conexión entre estados', minutos: 15, bloque: 'Flujos de efectivo', fuente: 'Apuntes T1, pp. 17–18',
      objetivo: 'Entender el gasto sin pago y comprobar los enlaces entre resultado, caja y balance.',
      cierre: [
        'La amortización reconoce consumo y reduce el valor neto; no crea efectivo automáticamente.',
        'Amortización acumulada es una corrección del activo, no reserva, deuda ni caja.',
        'El EFE separa explotación, inversión y financiación y solo registra movimientos efectivos.',
        'La caja final se obtiene sumando flujos netos a la inicial.',
        'El resultado enlaza con PN y el EFE con la caja del balance; beneficio y efectivo no tienen que coincidir.'],
      pasos: [
      { id: 't1-amortizacion-flujos-paso-1', titulo: 'Amortización: consumo, coste y retención de recursos', bloque: 'Amortización', html: r`
        <div class="esquema"><div class="tono-g"><b>Gasto de amortización</b><strong>PyG ↓</strong><p>Consumo económico del activo durante el periodo.</p></div><div class="tono-a"><b>Acumulada</b><strong>Activo neto ↓</strong><p>Corrección que reduce el valor contable del activo.</p></div><div class="tono-c"><b>Caja</b><strong>Sin flujo inmediato</strong><p>Registrar la cuota no genera por sí mismo un pago ni un fondo de dinero.</p></div></div>
        <p>La depreciación describe la pérdida de valor o consumo del potencial de un activo por uso, paso del tiempo u obsolescencia. La amortización distribuye contablemente de forma sistemática la base amortizable durante la vida útil. Tiene función contable, porque refleja el consumo y reduce el valor neto del activo; económica, porque incorpora a los costes el consumo del capital fijo utilizado; y una dimensión financiera, relacionada con la retención de recursos cuando la actividad genera y cobra fondos suficientes.</p>
        <p>Esa función financiera no significa que la amortización fabrique efectivo. Registrar una cuota genera gasto sin un pago simultáneo, pero no obliga a que aparezca dinero en una cuenta especial. El efectivo depende de los cobros, pagos y demás decisiones del periodo. La amortización acumulada corrige el valor del activo: no es un fondo de caja, una reserva del PN ni una deuda que deba pagarse a alguien. Además, los dos usos de «amortizar» deben separarse: en inmovilizado distribuye consumo; en préstamos significa devolver principal.</p>
        <p class="formula"><span>Valor neto del activo = coste − amortización acumulada − deterioro acumulado</span></p>
        <h3>Ejemplo. Lo que cambia y lo que no</h3>
        <p>Se registra una cuota de 600 € en una máquina. El gasto reduce resultado y PN y la amortización acumulada reduce el valor neto del activo. No hay, por ese registro aislado, una salida o entrada de 600 € en bancos.</p>
        ${DF.amortizar}`,
        confusion: 'No identifiques amortización acumulada con una hucha ni con beneficios retenidos como reservas.',
        comprueba: [
          { id: 'df-t1-check-055', tipo: 'una', correcta: 1,
            texto: '¿Qué naturaleza tiene la amortización acumulada de una máquina en este esquema?',
            opciones: ['Una deuda bancaria pendiente de pagar.', 'Una corrección que reduce el valor neto del activo.', 'Una reserva del patrimonio neto.', 'Una cuenta de efectivo necesariamente bloqueado.'],
            explica: '<p>La cuota del periodo es gasto; la acumulada recoge la corrección del valor del inmovilizado.</p>' },
          { id: 'df-t1-check-056', tipo: 'una', correcta: 0,
            texto: 'La empresa registra amortización, pero sus clientes no pagan. ¿Qué puede afirmarse?',
            opciones: ['El registro no crea por sí solo caja para atender pagos.', 'La amortización ingresa automáticamente dinero suficiente.', 'El gasto desaparece por falta de cobros.', 'Se amortiza necesariamente todo el préstamo bancario.'],
            explica: '<p>La dimensión financiera de la amortización exige que la actividad genere y cobre recursos. Un asiento sin cobro no produce efectivo por sí solo.</p>' }] },
      { id: 't1-amortizacion-flujos-paso-2', titulo: 'EFE: explotación, inversión y financiación', html: r`
        <div class="esquema"><div><b>Explotación</b><strong>Actividad</strong><p>Cobros de clientes y pagos operativos, entre otros.</p></div><div><b>Inversión</b><strong>Recursos duraderos</strong><p>Comprar o vender inmovilizado y determinadas inversiones.</p></div><div><b>Financiación</b><strong>Fondos</strong><p>Aportaciones de socios y obtención o devolución de deuda.</p></div></div>
        <p>El estado de flujos de efectivo clasifica movimientos reales de dinero en explotación, inversión y financiación. La explotación recoge los flujos de la actividad ordinaria del esquema, como cobrar servicios o pagar gastos operativos. La inversión incluye adquisiciones y ventas de inmovilizado y otros recursos de inversión. La financiación recoge entradas de capital y flujos vinculados a financiar la empresa, como recibir o devolver principal de préstamos. Solo existe flujo en ese momento si se mueve efectivo.</p>
        <p>Una compra de máquina aplazada puede modificar activo y deuda sin producir todavía un pago en el EFE. Una ampliación de capital cobrada aporta caja sin ser ingreso de la PyG. Para conectar los movimientos con el saldo final hay que sumar flujos netos de las tres categorías a la caja inicial. No se deben mezclar cobros brutos, flujos netos y saldos. Una empresa puede aumentar mucho su caja por financiación aunque su flujo operativo sea pequeño, como en el ejemplo. La fuente del dinero importa tanto como el saldo total.</p>
        <p class="formula"><span>Caja final = caja inicial + flujo de explotación + flujo de inversión + flujo de financiación</span></p>
        <h3>Ejemplo. El primer mes de un taller de cerámica</h3>
        <p>Cobra 3.600 por sus clases y paga 2.050 de gastos → explotación +1.550. Compra un horno por 18.000 y mesas por 4.500, y vende por 900 unas mesas que le sobran → inversión −21.600. Los socios ponen el capital → financiación +32.000. Con caja inicial 0, la final es 11.950.</p>
        ${GRAF.cascada('De la caja inicial a la final', [['Explotación', 1550], ['Inversión', -21600], ['Financiación', 32000], ['Caja final', 0, 'total']], { u: '€', total: 'c' })}`,
        confusion: 'Un flujo positivo de financiación no es beneficio, y una compra a crédito no genera un pago hasta que se liquide.',
        comprueba: [
          { id: 'df-t1-check-057', tipo: 'una', correcta: 3,
            texto: 'Se compra una máquina aplazando íntegramente su pago, sin movimiento de efectivo inicial. ¿Qué flujo de caja produce por la compra en ese momento?',
            opciones: ['Un pago de inversión por todo el precio ya realizado.', 'Un ingreso de explotación.', 'Una entrada de capital de los socios.', 'Ninguno todavía, aunque cambien activo y deuda.'],
            explica: '<p>El EFE recoge efectivo. La adquisición a crédito afecta al balance, pero el flujo de pago llegará al liquidar la deuda.</p>' },
          { id: 'df-t1-check-058', tipo: 'una', correcta: 2,
            texto: 'Con caja inicial 0, explotación +1.550, inversión −21.600 y financiación +32.000, ¿cuál es la caja final?',
            opciones: ['33.550 €.', '−20.050 €.', '11.950 €.', '55.150 €.'],
            explica: '<p>0 + 1.550 − 21.600 + 32.000 = 11.950 €. Deben conservarse los signos de las tres categorías.</p>' }] },
      { id: 't1-amortizacion-flujos-paso-3', titulo: 'Comprobar los enlaces, no buscar que todas las cifras sean iguales', html: r`
        <div class="esquema"><div class="tono-n"><b>PyG → balance</b><strong>Resultado</strong><p>El resultado se incorpora al patrimonio neto.</p></div><div class="tono-c"><b>EFE → bancos</b><strong>Caja</strong><p>El flujo neto concilia el efectivo inicial y final.</p></div><div class="tono-a"><b>Balance</b><strong>Control</strong><p>La igualdad A = PN + P debe mantenerse.</p></div></div>
        <p>Los estados se conectan mediante relaciones concretas. El resultado de la PyG se presenta dentro del PN del balance. La caja final obtenida en el EFE coincide con el efectivo de cierre del balance para el mismo perímetro y definición. El estado de cambios en el PN explica resultado, aportaciones y distribuciones, entre otros movimientos. La memoria aclara bases de elaboración, normas de valoración, desgloses y datos complementarios que permiten interpretar esos enlaces y las limitaciones de la información.</p>
        <p>En el taller de cerámica, ingresos de 4.300 y gastos de 2.900 producen beneficio de 1.400, mientras el flujo operativo es 1.550 y la caja final 11.950. Para simplificar, el primer mes no se ha amortizado nada. No hay que forzar que coincidan, sino explicar qué mide cada uno. El balance suma inmovilizado 21.600, clientes que aún deben 700 y caja 11.950: activo 34.250. Se financia con capital 32.000, resultado 1.400 y 850 de gastos sin pagar. Para revisar un caso completo, comprueba equilibrio patrimonial, resultado en PN y reconciliación de caja, sin deducir causas concretas de una diferencia si el enunciado no las aporta.</p>
        <p class="formula"><span>34.250 = 21.600 + 700 + 11.950 = 32.000 + 1.400 + 850</span></p>
        <h3>Ejemplo. Tres controles del mismo cierre</h3>
        <p>1) Ingresos 4.300 − gastos 2.900 = resultado 1.400. 2) Esos 1.400 están en PN. 3) La caja final del EFE es 11.950 y coincide con la caja del balance. Ninguna comprobación exige que beneficio y caja sean iguales.</p>
        ${GRAF.columnas('El balance del taller, a escala', [['Activo: 34.250 €', [['Inmovilizado', 21600, 'a'], ['Clientes', 700, 'a'], ['Caja', 11950, 'c']]], ['Financiación: 34.250 €', [['Capital', 32000, 'n'], ['Resultado', 1400, 'n'], ['Pasivo', 850, 'p']]]], { u: '€' })}`,
        confusion: 'Que el balance cuadre no prueba por sí solo la valoración o clasificación correcta de cada partida; hay que revisar también criterios y conexiones.',
        comprueba: [
          { id: 'df-t1-check-059', tipo: 'una', correcta: 1,
            texto: 'En el taller de cerámica, el beneficio es 1.400 €, el flujo operativo 1.550 € y la caja final 11.950 €. ¿Qué conclusión es correcta?',
            opciones: ['Debe cambiarse el beneficio a 11.950 € para que cuadre.', 'Pueden ser compatibles porque miden conceptos distintos.', 'Debe eliminarse la financiación del EFE.', 'Una diferencia entre las tres cifras demuestra siempre un error.'],
            explica: '<p>Resultado, flujo operativo y saldo de efectivo responden a preguntas distintas. El EFE también incorpora inversión, financiación y caja inicial.</p>' },
          { id: 'df-t1-check-060', tipo: 'una', correcta: 0,
            texto: 'Un balance muestra activo 46.500 €, capital 25.000 € y resultado 3.200 €. Si no hay otras partidas de PN, ¿qué pasivo total cuadra?',
            opciones: ['18.300 €.', '46.500 €.', '28.200 €.', '24.700 €.'],
            explica: '<p>PN = 25.000 + 3.200 = 28.200. Pasivo = activo − PN = 46.500 − 28.200 = 18.300 €.</p>' }] }
      ] }
  ],

  definiciones: [
    ['Activo', 'Recurso controlado por la empresa, originado en hechos pasados y del que espera beneficios futuros.'],
    ['Pasivo', 'Obligación actual, por hechos pasados, que exigirá entregar recursos.'],
    ['Patrimonio neto', r`Parte del activo que queda tras restar todos los pasivos: \(PN = A - P\).`],
    ['Devengo', 'Principio por el que ingresos y gastos se imputan cuando ocurre la operación, con independencia del cobro o el pago.'],
    ['Liquidez', 'Facilidad para convertir recursos en efectivo y atender los pagos próximos.'],
    ['Solvencia', 'Capacidad de responder de las obligaciones.'],
    ['Overtrading', 'Crecer en ventas más deprisa de lo que permite la caja: hay que pagar compras y salarios antes de cobrar a los clientes.'],
    ['Valor contable', 'Importe neto con el que un activo figura en libros: coste menos amortización acumulada y menos deterioro acumulado.'],
    ['Valor neto realizable (VNR)', 'Lo que se espera obtener al vender, menos lo que falta por gastar para terminar y vender.'],
    ['Valor razonable', 'Precio al que se intercambiaría un activo entre partes informadas e independientes.'],
    ['Fondo de maniobra', 'Activo corriente menos pasivo corriente.'],
    ['Amortización', 'Reparto del coste de un inmovilizado, descontado su valor residual, entre los periodos en que se usa.'],
    ['EBITDA', 'En el esquema simple, resultado de explotación antes de restar la amortización. No es el flujo de caja.']],

  tarjetas: [
    { id: 'df-t1-k1', leccion: 't1-posiciones', a: '¿En qué documento se ve cada posición: económica, financiera y de tesorería?', b: '<p>Económica: pérdidas y ganancias. Financiera: balance. Tesorería: estado de flujos de efectivo.</p>' },
    { id: 'df-t1-k2', leccion: 't1-posiciones', a: '¿Qué significa (−, +) en la matriz y por qué engaña?', b: '<p>Pierde dinero, pero aún tiene respaldo para pagar (colapso). Engaña porque hoy no se nota: las pérdidas van consumiendo ese respaldo.</p>' },
    { id: 'df-t1-k3', leccion: 't1-elementos-reconocimiento', a: '¿Cuándo es negativo el patrimonio neto?', b: '<p>Cuando el pasivo es mayor que el activo.</p>' },
    { id: 'df-t1-k4', leccion: 't1-elementos-reconocimiento', a: '¿En qué se diferencian fondos propios y patrimonio neto?', b: '<p>Los fondos propios son capital, reservas y resultado. El patrimonio neto puede sumar otras partidas, como subvenciones no reintegrables.</p>' },
    { id: 'df-t1-k5', leccion: 't1-devengo-caja', a: 'Pon un ejemplo de gasto sin pago y otro de pago sin gasto.', b: '<p>Gasto sin pago: la amortización. Pago sin gasto: devolver el principal de un préstamo.</p>' },
    { id: 'df-t1-k6', leccion: 't1-informacion-principios', a: '¿Qué permite la prudencia y qué no?', b: '<p>Permite estimar con cautela y reconocer riesgos en cuanto se conocen. No permite inventar pérdidas ni rebajar el resultado porque conviene.</p>' },
    { id: 'df-t1-k7', leccion: 't1-valoracion-costes', a: '¿Cómo se calcula el valor contable de una máquina?', b: '<p>Coste menos amortización acumulada y menos deterioro acumulado. No tiene por qué coincidir con lo que te darían al venderla.</p>' },
    { id: 'df-t1-k8', leccion: 't1-valoracion-costes', a: '¿Qué se resta al precio de venta para obtener el valor neto realizable?', b: '<p>Los costes que faltan para terminar el producto y los costes de venderlo.</p>' },
    { id: 'df-t1-k9', leccion: 't1-valoracion-financiera', a: '¿Cómo se trae a hoy un cobro de dentro de n años?', b: r`<p>Se divide entre \((1+r)^n\), con r y n en la misma unidad de tiempo.</p>\[ C_0 = \frac{C_n}{(1+r)^n} \]` },
    { id: 'df-t1-k10', leccion: 't1-balance-cuentas', a: '¿Cuáles son las dos formas de calcular el fondo de maniobra?', b: '<p>Activo corriente menos pasivo corriente. También, patrimonio neto más pasivo no corriente menos activo no corriente.</p>' },
    { id: 'df-t1-k11', leccion: 't1-clasificacion', a: '¿Cliente o deudor? ¿Proveedor o acreedor?', b: '<p>Cliente y proveedor nacen de la actividad habitual: vender y comprar mercancía. Deudor y acreedor, de otras operaciones y servicios. Cliente y deudor están en el activo; proveedor y acreedor, en el pasivo.</p>' },
    { id: 'df-t1-k12', leccion: 't1-resultados', a: 'Ordena de arriba abajo: BAI, margen bruto, beneficio neto, EBITDA, BAII.', b: '<p>Margen bruto, EBITDA, BAII, BAI y beneficio neto.</p>' },
    { id: 'df-t1-k13', leccion: 't1-amortizacion-flujos', a: '¿Qué tres flujos separa el estado de flujos de efectivo?', b: '<p>Explotación, inversión y financiación. Los tres, sumados a la caja inicial, dan la caja final.</p>' }],

  diferenciar: [
    { id: 'df-t1-d1', tipo: 'clasificar', titulo: 'Ingreso, cobro o las dos cosas', categorias: ['Solo ingreso', 'Solo cobro', 'Las dos cosas'],
      items: [['Vendes a crédito a 90 días', 0, 'Se devenga la venta, pero el dinero llegará después.'], ['El banco te concede y entrega un préstamo', 1, 'Entra dinero que debes: no es ingreso.'], ['Vendes un servicio y te lo pagan en el momento', 2, 'La operación y el dinero coinciden.'], ['Un cliente paga una factura del año pasado', 1, 'El ingreso se apuntó el año pasado.'], ['Los socios aportan más capital en efectivo', 1, 'Sube el patrimonio neto, pero una aportación de los dueños no es ingreso.'], ['Terminas un proyecto en diciembre y lo cobrarás en marzo', 0, 'Se devenga en diciembre.']],
      tabla: '<table><tr><th></th><th>Afecta al resultado</th><th>Afecta a la caja</th></tr><tr><td>Ingreso</td><td>Sí</td><td>Solo si se cobra</td></tr><tr><td>Cobro</td><td>Solo si además es ingreso</td><td>Sí</td></tr></table>' },
    { id: 'df-t1-d2', tipo: 'relacionar', titulo: 'Posición (PE, PF) y diagnóstico', pregunta: '¿Qué diagnóstico le corresponde?',
      pares: [['(+, +)', 'Objetivo: gana y puede pagar'], ['(+, −)', 'Suspensión de pagos: gana, pero le falta liquidez'], ['(−, +)', 'Colapso: pierde, pero aún tiene respaldo'], ['(−, −)', 'Quiebra: pierde y no puede pagar']] },
    { id: 'df-t1-d3', tipo: 'clasificar', titulo: 'A qué masa del balance pertenece', categorias: ['Activo no corriente', 'Activo corriente', 'Patrimonio neto', 'Pasivo no corriente', 'Pasivo corriente'],
      items: [['Mercaderías para vender', 1, 'Se venden dentro del ciclo de explotación.'], ['Furgoneta de reparto', 0, 'Se usa durante varios años; no se compra para venderla.'], ['Reservas', 2, 'Son beneficios de otros años que no se repartieron.'], ['Factura de un proveedor a 60 días', 4, 'Es una deuda del ciclo normal de la actividad.'], ['Préstamo que vence dentro de cinco años', 3, 'Vence después de un año.'], ['Factura que un cliente pagará en tres meses', 1, 'Es un derecho de cobro a corto plazo.'], ['Cuota del préstamo que vence este año', 4, 'La parte que vence en los próximos doce meses pasa a corto plazo.'], ['Beneficio del ejercicio', 2, 'Forma parte de los fondos propios.']] }],

  problemas: [
    { id: 'df-t1-p1', leccion: 't1-devengo-caja', paso: 't1-devengo-caja-paso-3', bloque: 'Devengo y periodificación', titulo: 'Beneficio y caja del primer año', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Un estudio empieza su actividad en enero. Durante el año factura 50.000 € y cobra 30.000 €. Los salarios devengados son 18.000 €, de los que paga 15.000 €. En enero compra al contado un equipo de 12.000 €, con amortización lineal en 4 años y sin valor residual. No hay más operaciones ni impuestos.</p><p>¿Qué beneficio obtiene y cuánto aumenta su caja?</p>',
      pista: 'Haz dos listas: lo que se devenga y lo que se cobra o se paga. El equipo aparece en las dos, pero con importes distintos.',
      apartados: [
        { texto: 'Beneficio', valor: 29000, unidad: '€', calc: () => 50000 - 18000 - 12000 / 4 },
        { texto: 'Aumento de la caja', valor: 3000, unidad: '€', calc: () => 30000 - 15000 - 12000 }],
      explica: r`<p>El beneficio compara ingresos y gastos <b>devengados</b>. La cuota de amortización es de 12.000 / 4 = 3.000 € al año, así que:</p>\[ 50\,000 - 18\,000 - 3\,000 = 29\,000\ \text{€} \]<p>En la caja solo cuenta el dinero que entra y sale:</p>\[ 30\,000 - 15\,000 - 12\,000 = 3\,000\ \text{€} \]<p>Gana 29.000 € y su caja solo sube 3.000 €. La diferencia está en 20.000 € que le deben, 3.000 € de salarios pendientes y 9.000 € de equipo sin amortizar:</p>\[ 29\,000 - 20\,000 + 3\,000 - 9\,000 = 3\,000\ \text{€} \]` },
    { id: 'df-t1-p2', leccion: 't1-balance-cuentas', paso: 't1-balance-cuentas-paso-3', bloque: 'Balance y patrimonio', titulo: 'El balance de una tienda', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Una tienda tiene un local de 80.000 €, mobiliario de 14.000 €, mercaderías de 9.000 €, clientes que le deben 6.000 € y 11.000 € en el banco. Debe 7.000 € a proveedores a 60 días y 40.000 € de un préstamo, de los que 5.000 € vencen este año. Los importes ya son netos de amortización.</p><p>Calcula el activo total, el pasivo corriente, el patrimonio neto y el fondo de maniobra.</p>',
      pista: 'Parte el préstamo en dos: lo que vence este año y lo que vence después.',
      apartados: [
        { texto: 'Activo total', valor: 120000, unidad: '€', calc: () => 80000 + 14000 + 9000 + 6000 + 11000 },
        { texto: 'Pasivo corriente', valor: 12000, unidad: '€', calc: () => 7000 + 5000 },
        { texto: 'Patrimonio neto', valor: 73000, unidad: '€', calc: () => 80000 + 14000 + 9000 + 6000 + 11000 - 7000 - 40000 },
        { texto: 'Fondo de maniobra', valor: 14000, unidad: '€', calc: () => 9000 + 6000 + 11000 - (7000 + 5000) }],
      explica: '<ol><li>Activo no corriente: 80.000 + 14.000 = 94.000 €. Activo corriente: 9.000 + 6.000 + 11.000 = 26.000 €. Total: 120.000 €.</li><li>Pasivo corriente: 7.000 de proveedores + 5.000 del préstamo = 12.000 €. Pasivo no corriente: 35.000 €.</li><li>Patrimonio neto: 120.000 − 12.000 − 35.000 = 73.000 €.</li><li>Fondo de maniobra: 26.000 − 12.000 = 14.000 €. Con la otra fórmula sale lo mismo: 73.000 + 35.000 − 94.000 = 14.000 €.</li></ol>' },
    { id: 'df-t1-p3', leccion: 't1-valoracion-financiera', paso: 't1-valoracion-financiera-paso-1', bloque: 'Valoración financiera', titulo: 'Llevar dinero de una fecha a otra', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Con interés compuesto anual, calcula:</p><ol><li>En cuánto se convierten 5.000 € al 4 % después de 3 años.</li><li>Cuánto valen hoy dos cobros, 6.000 € dentro de un año y 8.800 € dentro de dos, si el tipo es del 10 %.</li></ol>',
      pista: 'Cada cobro se descuenta desde su propia fecha. Redondea solo al final.',
      apartados: [
        { texto: 'Valor de los 5.000 € después de 3 años', valor: 5624.32, unidad: '€', tolAbs: 0.5, calc: () => 5000 * 1.04 ** 3 },
        { texto: 'Valor actual de los dos cobros', valor: 12727.27, unidad: '€', tolAbs: 0.5, calc: () => 6000 / 1.1 + 8800 / 1.1 ** 2 }],
      explica: r`\[ 5\,000 \cdot 1{,}04^3 = 5\,624{,}32\ \text{€} \]\[ \frac{6\,000}{1{,}10} + \frac{8\,800}{1{,}10^2} = 5\,454{,}55 + 7\,272{,}73 = 12\,727{,}27\ \text{€} \]<p>Las dos partes redondeadas sumarían 12.727,28 €. Por eso conviene redondear solo el total.</p>` },
    { id: 'df-t1-p4', leccion: 't1-resultados', paso: 't1-resultados-paso-2', bloque: 'Resultado y PyG', titulo: 'De las ventas al beneficio neto', tipo: 'num', nivel: 1, fuente: 'Ejercicio propio',
      texto: '<p>Una empresa vende 200.000 €. El coste de esas ventas es 110.000 €, los salarios y otros gastos de explotación son 48.000 €, la amortización es 12.000 € y los intereses de sus préstamos, 6.000 €. El impuesto es el 25 % del beneficio antes de impuestos.</p>',
      pista: 'Baja un escalón cada vez y no restes dos veces la misma partida.',
      apartados: [
        { texto: 'Margen bruto', valor: 90000, unidad: '€', calc: () => 200000 - 110000 },
        { texto: 'EBITDA', valor: 42000, unidad: '€', calc: () => 200000 - 110000 - 48000 },
        { texto: 'BAII', valor: 30000, unidad: '€', calc: () => 200000 - 110000 - 48000 - 12000 },
        { texto: 'BAI', valor: 24000, unidad: '€', calc: () => 200000 - 110000 - 48000 - 12000 - 6000 },
        { texto: 'Beneficio neto', valor: 18000, unidad: '€', calc: () => (200000 - 110000 - 48000 - 12000 - 6000) * 0.75 }],
      explica: '<ol><li>Margen bruto: 200.000 − 110.000 = 90.000 €.</li><li>EBITDA: 90.000 − 48.000 = 42.000 €.</li><li>BAII: 42.000 − 12.000 = 30.000 €.</li><li>BAI: 30.000 − 6.000 = 24.000 €.</li><li>Impuesto: 25 % de 24.000 = 6.000 €. Beneficio neto: 18.000 €.</li></ol>' },
    { id: 'df-t1-p5', leccion: 't1-amortizacion-flujos', paso: 't1-amortizacion-flujos-paso-2', bloque: 'Flujos de efectivo', titulo: 'Los tres flujos de caja', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Una empresa empieza el año con 8.000 € en caja. Durante el año cobra 95.000 € de clientes, paga 70.000 € a proveedores y empleados, compra maquinaria al contado por 30.000 €, vende una furgoneta usada por 4.000 € al contado, recibe un préstamo de 20.000 €, devuelve 6.000 € del principal de otro y paga 5.000 € de dividendos.</p>',
      pista: 'Pregunta por cada movimiento: ¿es la actividad de cada día, un activo duradero o dinero de socios y bancos?',
      apartados: [
        { texto: 'Flujo de explotación', valor: 25000, unidad: '€', calc: () => 95000 - 70000 },
        { texto: 'Flujo de inversión', valor: -26000, unidad: '€', calc: () => 4000 - 30000 },
        { texto: 'Flujo de financiación', valor: 9000, unidad: '€', calc: () => 20000 - 6000 - 5000 },
        { texto: 'Caja final', valor: 16000, unidad: '€', calc: () => 8000 + 95000 - 70000 + 4000 - 30000 + 20000 - 6000 - 5000 }],
      explica: '<ol><li>Explotación: 95.000 − 70.000 = 25.000 €.</li><li>Inversión: 4.000 − 30.000 = −26.000 €.</li><li>Financiación: 20.000 − 6.000 − 5.000 = 9.000 €.</li><li>Caja final: 8.000 + 25.000 − 26.000 + 9.000 = 16.000 €.</li></ol><p>Ninguna de estas cifras es el beneficio: para calcularlo harían falta los ingresos y gastos devengados.</p>' },
    { id: 'df-t1-p6', leccion: 't1-valoracion-costes', paso: 't1-valoracion-costes-paso-2', bloque: 'Principios y valoración', titulo: 'Coste y valor contable de una máquina', tipo: 'num', nivel: 2, fuente: 'Ejercicio propio',
      texto: '<p>Una máquina tiene un precio de 24.000 €, con un descuento en factura de 1.000 €. El transporte y la instalación, necesarios para usarla, cuestan 1.600 €. Se amortiza linealmente en 6 años y su valor residual es 3.000 €. Los importes no incluyen IVA.</p>',
      pista: 'Primero calcula el coste. El valor residual solo interviene al repartirlo.',
      apartados: [
        { texto: 'Coste de adquisición', valor: 24600, unidad: '€', calc: () => 24000 - 1000 + 1600 },
        { texto: 'Cuota anual de amortización', valor: 3600, unidad: '€', calc: () => (24000 - 1000 + 1600 - 3000) / 6 },
        { texto: 'Valor contable tras dos años completos', valor: 17400, unidad: '€', calc: () => 24600 - 2 * (24600 - 3000) / 6 }],
      explica: '<ol><li>Coste: 24.000 − 1.000 + 1.600 = 24.600 €.</li><li>Cuota: (24.600 − 3.000) / 6 = 3.600 € al año.</li><li>Valor contable: 24.600 − 2 × 3.600 = 17.400 €.</li></ol><p>El valor residual no se resta otra vez en el último paso: ya se tuvo en cuenta al calcular la cuota.</p>' }],

  preguntas: [
    { id: 'df-t1-q1', leccion: 't1-posiciones', paso: 't1-posiciones-paso-2', bloque: 'Las tres posiciones', tipo: 'una', nivel: 2, fuente: P + '2', texto: 'Una empresa tiene pérdidas desde hace dos años, pero paga puntualmente gracias a su efectivo acumulado. Según la matriz (PE, PF), está en:',
      opciones: ['(+, −): debe ajustar cobros y pagos', '(−, +): puede empeorar si siguen las pérdidas', '(−, −): coinciden las dos debilidades', '(+, +): la situación deseable'], correcta: 1, explica: '<p>Las pérdidas dan una posición económica negativa. Como puede pagar, la financiera es positiva. El riesgo es que las pérdidas agoten ese respaldo.</p>', porque: ['describe a una empresa que gana, pero no puede pagar.', '', 'todavía puede pagar, así que la financiera no es negativa.', 'tener pérdidas no es una posición económica positiva.'] },
    { id: 'df-t1-q2', leccion: 't1-posiciones', paso: 't1-posiciones-paso-1', bloque: 'Las tres posiciones', tipo: 'una', nivel: 1, fuente: P + '2', texto: '¿Cuál de estas frases describe la rentabilidad?',
      opciones: ['El dinero disponible para pagar a corto plazo', 'El resultado en relación con los recursos empleados', 'La garantía que ofrecen los bienes frente a las deudas', 'La diferencia entre los cobros y los pagos del año'], correcta: 1, explica: '<p>La rentabilidad siempre es una relación: cuánto se gana respecto a lo que se ha puesto para ganarlo.</p>', porque: ['eso es liquidez.', '', 'eso se acerca a la solvencia.', 'eso es la variación de la caja.'] },
    { id: 'df-t1-q3', leccion: 't1-elementos-reconocimiento', paso: 't1-elementos-reconocimiento-paso-2', bloque: 'Balance y patrimonio', tipo: 'una', nivel: 2, fuente: P + '6', texto: 'Los socios aportan 40.000 € en efectivo como capital. ¿Qué efecto tiene?',
      opciones: ['Sube el patrimonio neto y no hay ingreso', 'Hay un ingreso de 40.000 €', 'Sube el pasivo, porque se debe a los socios', 'No cambia el balance'], correcta: 0, explica: '<p>Entra dinero en el activo y sube el capital, que es patrimonio neto. Las aportaciones de los propietarios quedan fuera de la definición de ingreso.</p>', porque: ['', 'los ingresos excluyen las aportaciones de los propietarios.', 'el capital no es una deuda exigible como un préstamo: es patrimonio neto.', 'suben a la vez el activo y el patrimonio neto.'] },
    { id: 'df-t1-q4', leccion: 't1-elementos-reconocimiento', paso: 't1-elementos-reconocimiento-paso-1', bloque: 'Balance y patrimonio', tipo: 'una', nivel: 2, fuente: P + '6', texto: r`Una empresa tiene \(A = 500\,000\) € y \(P = 620\,000\) €. ¿Qué puedes afirmar?`,
      opciones: ['No tiene ningún bien', 'Su patrimonio neto es de −120.000 €', 'Hay un error, porque el patrimonio neto no puede ser negativo', 'Su capital social es negativo'], correcta: 1, explica: r`<p>\(PN = 500\,000 - 620\,000 = -120\,000\) €. Debe más de lo que tiene, aunque siga teniendo activos por 500.000 €.</p>`, porque: ['tiene activos por 500.000 €.', '', 'sí puede: ocurre cuando las deudas superan a los activos.', 'lo negativo es el patrimonio neto en conjunto, por ejemplo por las pérdidas acumuladas. El capital es lo que se aportó.'] },
    { id: 'df-t1-q5', leccion: 't1-elementos-reconocimiento', paso: 't1-elementos-reconocimiento-paso-1', bloque: 'Balance y patrimonio', tipo: 'num', nivel: 2, unidad: '€', valor: 185000, calc: () => 100000 + 45000 + 25000 + 15000, fuente: P + '6', texto: 'Capital 100.000 €, reservas 45.000 €, beneficio del ejercicio 25.000 € y una subvención no reintegrable de 15.000 €. ¿Cuánto suma el patrimonio neto?', explica: r`<p>Los fondos propios son \(100\,000 + 45\,000 + 25\,000 = 170\,000\) €. El patrimonio neto añade la subvención:</p>\[ 170\,000 + 15\,000 = 185\,000\ \text{€} \]` },
    { id: 'df-t1-q6', leccion: 't1-devengo-caja', paso: 't1-devengo-caja-paso-2', bloque: 'Devengo y periodificación', tipo: 'una', nivel: 2, fuente: P + '7', texto: 'Este mes pagas una cuota del préstamo: 900 € de principal y 100 € de intereses, devengados este mes. ¿Cuál es el gasto?',
      opciones: ['1.000 €', '900 €', '100 €', '0 €'], correcta: 2, explica: '<p>Devolver el principal reduce una deuda. Solo los intereses son gasto. El pago, en cambio, es de 1.000 €.</p>', porque: ['es el pago total, no el gasto.', 'es la parte que reduce la deuda.', '', 'los intereses sí son un gasto financiero.'] },
    { id: 'df-t1-q7', leccion: 't1-devengo-caja', paso: 't1-devengo-caja-paso-3', bloque: 'Devengo y periodificación', tipo: 'varias', nivel: 2, fuente: P + '7', texto: '¿Cuáles de estas operaciones reducen el resultado del ejercicio?',
      opciones: ['Registrar la amortización anual de una máquina', 'Comprar una máquina al contado', 'Devengar un salario que se pagará el mes que viene', 'Repartir un dividendo'], correcta: [0, 2], explica: '<p>La amortización y el salario devengado son gastos, aunque en ese momento no salga dinero.</p>', porque: ['', 'cambia dinero por otro activo.', '', 'baja el patrimonio neto, pero las distribuciones a los propietarios no son gasto.'] },
    { id: 'df-t1-q8', leccion: 't1-valoracion-costes', paso: 't1-valoracion-costes-paso-2', bloque: 'Principios y valoración', tipo: 'num', nivel: 1, unidad: '€', valor: 4500, calc: () => 36000 / 8, fuente: P + '9', texto: 'Una máquina cuesta 36.000 €, dura 8 años y no tiene valor residual. ¿Qué gasto anual genera con amortización lineal?', explica: r`\[ \frac{36\,000}{8} = 4\,500\ \text{€ al año} \]` },
    { id: 'df-t1-q9', leccion: 't1-informacion-principios', paso: 't1-informacion-principios-paso-3', bloque: 'Principios contables', tipo: 'una', nivel: 2, fuente: P + '5', texto: 'Debes 5.000 € a un proveedor que, por otra operación, te debe 3.000 €. Ninguna norma te permite juntar los saldos. ¿Cómo aparecen en el balance?',
      opciones: ['Un activo de 3.000 € y un pasivo de 5.000 €', 'Un único pasivo de 2.000 €', 'No aparecen hasta que se paguen', 'Un gasto de 2.000 € del ejercicio'], correcta: 0, explica: '<p>Es el principio de no compensación: activos y pasivos se muestran por separado, salvo que una norma permita juntarlos. Así quien lee el balance ve que existen las dos operaciones.</p>', porque: ['', 'eso sería compensar un derecho con una deuda.', 'el derecho y la deuda ya existen, aunque no se hayan pagado.', 'deber dinero por una compra no es, por sí mismo, un gasto de esa diferencia.'] },
    { id: 'df-t1-q10', leccion: 't1-clasificacion', paso: 't1-clasificacion-paso-2', bloque: 'Balance y patrimonio', tipo: 'una', nivel: 2, fuente: P + '19–21', texto: 'Una fábrica de muebles alquila media nave que le sobra. El inquilino le debe la renta de noviembre. ¿Dónde aparece ese saldo?',
      opciones: ['Deudores, en el activo', 'Acreedores, en el pasivo', 'Proveedores, en el pasivo', 'Ingresos anticipados, en el pasivo'], correcta: 0, explica: '<p>Le deben dinero, así que es un derecho y va al activo. Como alquilar no es su actividad habitual, se usa deudores y no clientes.</p>', porque: ['', 'un acreedor es alguien a quien la fábrica debe dinero.', 'un proveedor es alguien a quien la fábrica compra mercancía y le debe el importe.', 'eso sería haber cobrado antes de prestar el servicio; aquí ocurre lo contrario.'] },
    { id: 'df-t1-q11', leccion: 't1-resultados', paso: 't1-resultados-paso-2', bloque: 'Resultado y PyG', tipo: 'num', nivel: 1, unidad: '€', valor: 33000, calc: () => 40000 + 2000 - 9000, fuente: P + '16', texto: 'El resultado de explotación es 40.000 €, los ingresos financieros 2.000 € y los gastos financieros 9.000 €. ¿Cuál es el beneficio antes de impuestos?', explica: '<p>El resultado financiero es 2.000 − 9.000 = −7.000 €. Se suma con su signo: 40.000 + (−7.000) = 33.000 €.</p>' },
    { id: 'df-t1-q12', leccion: 't1-valoracion-costes', paso: 't1-valoracion-costes-paso-3', bloque: 'Principios y valoración', tipo: 'num', nivel: 2, unidad: '€', valor: 65, calc: () => 95 - 18 - 12, fuente: P + '10', texto: 'Un producto a medio fabricar lleva gastados 70 €. Se podrá vender por 95 €, pero antes hay que gastar 18 € en terminarlo y 12 € en venderlo. ¿Cuál es su valor neto realizable?', explica: '<p>95 − 18 − 12 = 65 €. Los 70 € ya gastados no entran en esta cuenta: se comparan después. Como 65 es menor que 70, habría un deterioro de 5 €.</p>' },
    { id: 'df-t1-q13', leccion: 't1-amortizacion-flujos', paso: 't1-amortizacion-flujos-paso-3', bloque: 'Flujos de efectivo', tipo: 'una', nivel: 2, fuente: P + '17–18', texto: 'En enero compras al contado una máquina de 30.000 € que usarás 10 años, sin valor residual. ¿Qué verás ese año?',
      opciones: ['Un pago de inversión de 30.000 € y un gasto de 3.000 €', 'Un pago de explotación de 30.000 € y un gasto de 30.000 €', 'Un pago de inversión de 3.000 € y un gasto de 3.000 €', 'Un pago de financiación de 30.000 € y ningún gasto'], correcta: 0, explica: '<p>El dinero sale de golpe y es un flujo de inversión. El gasto se reparte: 30.000 / 10 = 3.000 € de amortización cada año.</p>', porque: ['', 'la máquina no se consume en un año ni es un pago de la actividad diaria.', 'la cuota es de 3.000 €, pero el pago fue completo.', 'comprar un activo es inversión; y usarlo genera amortización.'] },
    { id: 'df-t1-e1', leccion: 't1-elementos-reconocimiento', paso: 't1-elementos-reconocimiento-paso-2', bloque: 'Balance y patrimonio', tipo: 'una', nivel: 3, correcta: 0, fuente: 'Pregunta propia', texto: 'El patrimonio neto de una granja pasa de 84.000 a 96.000 € en un año. En ese tiempo reparte 18.000 € de dividendos y sus socios aportan otros 10.000 €. ¿Cuánto ha ganado?',
      opciones: ['20.000 €', '12.000 €', '4.000 €', '30.000 €'],
      porque: ['', 'Es solo el cambio del patrimonio neto. Falta quitar lo que hacen los socios.', 'Tiene los signos al revés: suma la aportación y resta los dividendos.', 'Suma los dividendos, pero olvida restar la aportación.'],
      explica: '<p>84.000 + resultado − 18.000 + 10.000 = 96.000. El resultado es 20.000 €.</p>' },
    { id: 'df-t1-e2', leccion: 't1-elementos-reconocimiento', paso: 't1-elementos-reconocimiento-paso-3', bloque: 'Balance y patrimonio', tipo: 'una', nivel: 2, correcta: 0, fuente: 'Pregunta propia', texto: '¿Cuál de estos sucesos tiene que registrar una panadería?',
      opciones: ['Su horno principal se quema y no tiene arreglo', 'Firma un contrato para servir pan desde marzo', 'Uno de sus socios vende su parte a otra persona', 'El banco le ofrece un préstamo que todavía está pensando'],
      porque: ['', 'Aún no ha servido nada ni ha cobrado: no cambia su patrimonio.', 'El trato es entre los socios. La panadería no recibe ni entrega nada.', 'Una oferta no es una deuda.'],
      explica: '<p>Se registra lo que cambia los activos, las deudas o el patrimonio. El horno perdido reduce el activo y el resultado.</p>' },
    { id: 'df-t1-e3', leccion: 't1-valoracion-costes', paso: 't1-valoracion-costes-paso-2', bloque: 'Principios y valoración', tipo: 'una', nivel: 2, correcta: 0, fuente: 'Pregunta propia', texto: 'Un tractor costó 54.000 €. Durará 8 años y tendrá un valor residual de 6.000 €. ¿Cuál es su valor contable después de 3 años, con amortización lineal?',
      opciones: ['36.000 €', '33.750 €', '30.000 €', '18.000 €'],
      porque: ['', 'Reparte los 54.000 € enteros, sin quitar el valor residual.', 'Resta el valor residual dos veces: ya se tuvo en cuenta en la cuota.', 'Es la amortización acumulada.'],
      explica: '<p>Cuota: (54.000 − 6.000) / 8 = 6.000 €. En tres años, 18.000 €. Valor contable: 54.000 − 18.000 = 36.000 €.</p>' },
    { id: 'df-t1-e4', leccion: 't1-valoracion-costes', paso: 't1-valoracion-costes-paso-1', bloque: 'Principios y valoración', tipo: 'una', nivel: 2, correcta: 0, fuente: 'Pregunta propia', texto: 'Una cooperativa usa un almacén que compró por 90.000 €, sin contar el terreno. Un vecino le ofrece 140.000 €, pero ella no quiere vender. ¿Qué hace en sus cuentas?',
      opciones: ['Nada: sigue con el coste menos la amortización', 'Sube el valor a 140.000 € y reconoce la ganancia', 'Sube el valor, pero solo hasta la mitad de la diferencia', 'Deja de amortizarlo, porque ahora vale más'],
      porque: ['', 'La ganancia no se reconoce hasta que se vende.', 'No hay subidas parciales: la prudencia lo impide.', 'Lo sigue usando y gastando.'],
      explica: '<p>Una oferta no cambia el valor en libros. La ganancia aparecerá el día que lo venda.</p>' },
    { id: 'df-t1-e5', leccion: 't1-clasificacion', paso: 't1-clasificacion-paso-3', bloque: 'Balance y patrimonio', tipo: 'num', nivel: 2, fuente: 'Pregunta propia', texto: '<p>Una imprenta tiene estos saldos:</p><table class="tabla"><tbody><tr><td>Proveedores</td><td>3.400 €</td></tr><tr><td>Anticipos de clientes</td><td>900 €</td></tr><tr><td>Clientes</td><td>5.200 €</td></tr><tr><td>Gastos anticipados</td><td>700 €</td></tr><tr><td>Ingresos anticipados</td><td>1.100 €</td></tr><tr><td>Préstamo recibido</td><td>8.000 €</td></tr><tr><td>Créditos a empleados</td><td>600 €</td></tr><tr><td>Hacienda, acreedora por IVA</td><td>450 €</td></tr></tbody></table><p>¿Cuánto suma su pasivo?</p>',
      valor: 13850, unidad: '€', calc: () => 3400 + 900 + 1100 + 8000 + 450,
      explica: '<p>3.400 + 900 + 1.100 + 8.000 + 450 = 13.850 €. Clientes, gastos anticipados y créditos a empleados son derechos: van al activo.</p>' },
    { id: 'df-t1-e6', leccion: 't1-resultados', paso: 't1-resultados-paso-2', bloque: 'Resultado y PyG', tipo: 'num', nivel: 2, fuente: 'Pregunta propia', texto: '<p>Una floristería ha vendido todo lo que compró. Sus saldos al cierre son:</p><table class="tabla"><tbody><tr><td>Ventas</td><td>46.000 €</td></tr><tr><td>Compras</td><td>21.500 €</td></tr><tr><td>Sueldos</td><td>12.300 €</td></tr><tr><td>Amortización del año</td><td>2.400 €</td></tr><tr><td>Amortización acumulada</td><td>9.600 €</td></tr><tr><td>Seguros</td><td>800 €</td></tr><tr><td>Gastos anticipados</td><td>500 €</td></tr><tr><td>Impuesto sobre beneficios</td><td>1.750 €</td></tr></tbody></table><p>¿Cuál es su beneficio neto?</p>',
      valor: 7250, unidad: '€', calc: () => 46000 - 21500 - 12300 - 2400 - 800 - 1750,
      explica: '<p>46.000 − 21.500 − 12.300 − 2.400 − 800 − 1.750 = 7.250 €. La amortización acumulada y los gastos anticipados están en el balance. Si las restas, te salen −2.850 €.</p>' },
    { id: 'df-t1-e7', leccion: 't1-valoracion-financiera', paso: 't1-valoracion-financiera-paso-3', bloque: 'Valoración financiera', tipo: 'num', nivel: 2, fuente: 'Pregunta propia', texto: 'Un préstamo de 60.000 € se devuelve de una vez dentro de un año pagando 63.000 €. El banco cobra 600 € de comisión al concederlo. ¿Cuál es su tipo de interés efectivo?',
      valor: 6.06, unidad: '%', tolAbs: 0.02, calc: () => 100 * (63000 / 59400 - 1),
      explica: '<p>Se reciben 59.400 € y se devuelven 63.000 €: 63.000 / 59.400 − 1 = 6,06 %. Sin la comisión sería el 5 %.</p>' }].concat(DF_EXAMEN.t1)
});
})();
