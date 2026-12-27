/* Dirección Financiera. Noticias para analizar.
   Textos adaptados con palabras propias a partir de los resultados publicados por cada empresa; se enlaza el original. */
NOTICIA({
  asignatura: 'df', id: 'inditex-2024', empresa: 'Inditex', bloque: 'Márgenes y dividendos', nivel: 'Intermedio', fecha: '12 de marzo de 2025',
  titulo: 'Inditex: más beneficio no significa más efectivo disponible',
  subtitulo: 'Ventas, posición financiera neta y reparto propuesto en el ejercicio 2024.',
  fuente: 'Inditex, resultados consolidados del ejercicio 2024',
  enlace: 'https://www.inditex.com/itxcomweb/lr/es/prensa/detalle-noticias/6f8d8db5-4d7a-43db-91b9-0c38065aec1e/resultados-consolidados-ejercicio-2024',
  parrafos: [
    'Inditex comunicó ventas de 38.632 millones de euros en su ejercicio 2024, un 7,5 % más. El EBITDA alcanzó 10.728 millones y el beneficio neto, 5.866 millones, con avances del 8,9 % y del 9 %, respectivamente.',
    'Al cierre, el 31 de enero de 2025, el efectivo y equivalentes era de 6.382 millones, frente a 7.007 un año antes. Las inversiones financieras temporales sumaban 5.120 millones y la deuda financiera corriente, 7 millones: la posición financiera neta resultaba de 11.495 millones.',
    'El consejo propuso un dividendo total de 1,68 euros por acción. La propuesta plantea decidir cómo compatibilizar inversión, liquidez y remuneración a los socios.'],
  datos: [
    ['Ventas del ejercicio 2024', '38.632 M€', '+7,5 % interanual'],
    ['EBITDA del ejercicio 2024', '10.728 M€', '+8,9 % interanual'],
    ['Beneficio neto del ejercicio 2024', '5.866 M€', '+9,0 % interanual'],
    ['Efectivo y equivalentes al cierre', '6.382 M€', '7.007 M€ al cierre anterior'],
    ['Inversiones financieras temporales', '5.120 M€'],
    ['Deuda financiera corriente', '7 M€', 'Sin deuda financiera no corriente en la tabla'],
    ['Posición financiera neta', '11.495 M€', 'Indicador distinto del saldo de efectivo'],
    ['Dividendo total propuesto', '1,68 €/acción', 'Propuesta al publicarse los resultados; no se trata como pago ya efectuado']],
  cuidado: 'Ejercicio 2024 de Inditex cerrado el 31 de enero de 2025. Compara cada saldo con el cierre equivalente. La posición financiera neta no es el saldo de bancos ni el pasivo total. El dividendo es una propuesta en la fecha de la noticia.',
  preguntas: [
    { id: 'inditex-2024-balance', texto: '¿Qué ha pasado con el activo, el pasivo y la tesorería?',
      pista: 'Distingue efectivo, inversiones temporales y deuda. Después separa lo observado de las masas que no puedes reconstruir.',
      respuesta: [
        'El efectivo y equivalentes disminuye, pero una parte de los recursos está situada en inversiones financieras temporales. No conviene llamar «dinero en bancos» a la posición financiera neta: ese indicador combina partidas financieras distintas.',
        'Con esas partidas puede comprobarse el indicador publicado, pero no reconstruir todo el activo, todo el pasivo o el patrimonio neto. El beneficio aporta al PN antes del reparto y de otros cambios; no demuestra que su variación total sea idéntica.'],
      lista: [
        'Distinguir saldo de efectivo y posición financiera neta.',
        'Identificar que efectivo e inversiones temporales son activos y la deuda financiera es un pasivo.',
        'Reconocer que faltan partidas para reconstruir las masas totales del balance.',
        'Separar beneficio, variación del PN y caja disponible.'] },
    { id: 'inditex-2024-resultado', texto: '¿Qué ocurre con el resultado y los márgenes?',
      pista: 'Compara las tasas de ventas y EBITDA; calcula los márgenes sobre ventas sin llamar flujo de caja al EBITDA.',
      respuesta: [
        'Ventas y beneficio neto avanzan, mientras el EBITDA crece algo más deprisa que la facturación. Eso es compatible con una mejora del margen EBITDA; sus razones concretas deben examinarse en los costes y en la composición de la actividad.',
        'El margen neto expresa cuánto beneficio queda por euro vendido. No mide cobros del ejercicio ni sustituye la rentabilidad sobre los recursos empleados. Entre EBITDA y beneficio neto intervienen amortizaciones, resultado financiero, impuestos y otros ajustes.'],
      lista: [
        'Comparar crecimiento de ventas, EBITDA y beneficio sin intercambiar sus tasas.',
        'Calcular e interpretar al menos un margen sobre ventas.',
        'Explicar que EBITDA y beneficio neto corresponden a escalones diferentes.',
        'Evitar identificar cualquiera de ellos con la variación del efectivo.'] },
    { id: 'inditex-2024-situacion', texto: '¿Está la empresa mejor o peor? Justifica tu respuesta.',
      pista: 'Una valoración puede ser positiva sin afirmar que todos los indicadores de liquidez hayan subido.',
      respuesta: [
        'La evolución de la actividad y del resultado apunta a una mejora económica. La posición financiera neta también debe valorarse por su composición y por la disponibilidad de los recursos, no solo por una cifra agregada.',
        'El descenso del efectivo no prueba por sí solo un deterioro financiero: hay que explicar inversiones, reparto, movimientos de circulante y otros flujos. Para juzgar pagos próximos faltan calendario de vencimientos, compromisos y previsión de tesorería.'],
      lista: [
        'Apoyar el diagnóstico en varios indicadores y no únicamente en el beneficio.',
        'Admitir que un descenso de efectivo requiere explicación, no un juicio automático.',
        'Distinguir rentabilidad, estructura financiera y liquidez inmediata.',
        'Pedir vencimientos y previsión de caja antes de garantizar la capacidad de pago.'] },
    { id: 'inditex-2024-decisiones', texto: '¿Qué decisiones financieras debe estudiar a continuación?',
      pista: 'Organiza las decisiones en inversión, financiación/circulante y reparto del beneficio.',
      respuesta: [
        'La dirección debe comparar proyectos de inversión por su rentabilidad, riesgo y necesidades de caja, y decidir qué recursos mantener disponibles para el funcionamiento ordinario. También debe vigilar almacenes, cobros y pagos para sostener el crecimiento.',
        'El dividendo propuesto exige comprobar liquidez y compromisos antes de aprobar y pagar. Distribuir beneficios no es un gasto de la PyG: afecta al patrimonio y, cuando se paga, al efectivo. No pueden fijarse aquí importes de inversión o reparto adicionales sin presupuestos.'],
      lista: [
        'Relacionar inversión y crecimiento con rentabilidad, riesgo y liquidez.',
        'Considerar gestión de existencias, cobros y pagos.',
        'Distinguir propuesta, aprobación y pago del dividendo.',
        'Explicar que el dividendo repartido no reduce el beneficio mediante un gasto.'] }],
  calculos: [
    { que: 'Margen EBITDA de 2024', cuenta: '10.728 / 38.632 × 100', resultado: '27,77 %',
      nota: 'Resultado operativo antes de los conceptos excluidos en el indicador, por euro de ventas.' },
    { que: 'Margen neto de 2024', cuenta: '5.866 / 38.632 × 100', resultado: '15,18 %',
      nota: 'Beneficio neto / ventas; no equivale al porcentaje cobrado.' },
    { que: 'Comprobación de la posición financiera neta', cuenta: '6.382 + 5.120 − 7', resultado: '11.495 M€',
      nota: 'Solo concilia las partidas financieras indicadas; no calcula el total del activo o del pasivo.' }]
});

NOTICIA({
  asignatura: 'df', id: 'repsol-2024', empresa: 'Repsol', bloque: 'Resultado ajustado y liquidez', nivel: 'Avanzado', fecha: '20 de febrero de 2025',
  titulo: 'Repsol: beneficio menor, inversión y liquidez que no es toda caja',
  subtitulo: 'Aprende a distinguir resultado contable, ajustes de gestión y periodos de comparación.',
  fuente: 'Repsol, resultados del ejercicio 2024',
  enlace: 'https://www.repsol.com/es/sala-prensa/notas-prensa/2025/repsol-alcanza-resultado-neto-de-1756-millones-de-euros-en-2024/index.cshtml',
  parrafos: [
    'Repsol presentó un beneficio neto de 1.756 millones de euros en 2024, frente a 3.168 millones en 2023. Su resultado ajustado pasó de 5.011 a 3.327 millones. La compañía vinculó la evolución a precios energéticos y condiciones de los negocios menos favorables.',
    'El resultado neto incorporó un impacto negativo de 450 millones por el gravamen energético. Las inversiones netas alcanzaron 5.700 millones. En el último trimestre, la deuda se redujo 524 millones respecto a septiembre.',
    'La liquidez comunicada al cierre fue de 9.453 millones, incluyendo líneas de crédito comprometidas todavía no utilizadas. Esa definición obliga a diferenciar capacidad de financiación y efectivo ya disponible.'],
  datos: [
    ['Beneficio neto 2024 / 2023', '1.756 / 3.168 M€'],
    ['Resultado ajustado 2024 / 2023', '3.327 / 5.011 M€', 'Indicador de gestión distinto del resultado neto contable'],
    ['Impacto del gravamen energético en el resultado neto', '−450 M€', 'Un efecto identificado; no explica por sí solo toda la diferencia entre indicadores'],
    ['Inversiones netas del ejercicio', '5.700 M€'],
    ['Reducción de deuda en el cuarto trimestre', '524 M€', 'Comparación frente a septiembre; no es una reducción anual'],
    ['Liquidez al cierre', '9.453 M€', 'Incluye líneas comprometidas no dispuestas']],
  cuidado: 'Compara 2024 con 2023 para los resultados, pero septiembre con diciembre de 2024 para la reducción de deuda citada. No equipares liquidez con bancos ni atribuyas toda la diferencia entre resultado ajustado y neto al gravamen energético.',
  preguntas: [
    { id: 'repsol-2024-balance', texto: '¿Qué se puede afirmar del balance y de la liquidez?',
      pista: 'Revisa los periodos de la deuda y el contenido de la cifra de liquidez antes de deducir cambios patrimoniales.',
      respuesta: [
        'La reducción citada corresponde al último trimestre. No permite afirmar que la deuda haya bajado en la misma cuantía respecto al cierre del año anterior, ni que todo el pasivo siga su evolución.',
        'La liquidez incluye financiación comprometida aún no utilizada: no toda la cifra figura necesariamente como efectivo en el activo. Disponer de una línea normalmente aumentaría efectivo y deuda. Las inversiones pueden incorporar activos, pero el activo neto final también depende de amortizaciones, bajas y otros movimientos.'],
      lista: [
        'Respetar el periodo trimestral de la reducción de deuda.',
        'Separar deuda financiera de pasivo total.',
        'Distinguir líneas no dispuestas de efectivo ya reconocido.',
        'No calcular la variación total del activo a partir de las inversiones netas.'] },
    { id: 'repsol-2024-resultado', texto: '¿Qué ha sucedido con el resultado y qué significa que sea ajustado?',
      pista: 'El indicador ajustado es una medida alternativa: busca su conciliación con la cifra contable, no sumes ambas.',
      respuesta: [
        'Las dos medidas de resultado disminuyen, aunque con intensidades diferentes. El resultado ajustado busca facilitar una lectura de los negocios según los criterios de la compañía; no es un segundo beneficio que se añada al contable ni dinero cobrado.',
        'Se conoce un efecto negativo concreto, pero no se puede atribuir a él toda la separación entre medidas. Para explicarla hace falta la conciliación completa, distinguiendo partidas, impuestos, ajustes de inventario u otros efectos que realmente incluya la definición publicada.'],
      lista: [
        'Comparar cada resultado con la misma medida del año anterior.',
        'Distinguir resultado neto y medida alternativa ajustada.',
        'No sumar los dos resultados ni identificarlos con caja.',
        'Reconocer que un efecto conocido no basta para conciliar todas las diferencias.'] },
    { id: 'repsol-2024-situacion', texto: '¿La caída del beneficio significa que la situación financiera empeora en la misma proporción?',
      pista: 'Un resultado es una magnitud de periodo. Deuda, caja y liquidez requieren sus propios datos y fechas.',
      respuesta: [
        'El menor beneficio es una señal de deterioro económico respecto al comparativo y merece estudiar márgenes y causas. Sin embargo, no implica que la caja o el patrimonio neto disminuyan exactamente en ese importe o porcentaje.',
        'El análisis financiero debe combinar generación de caja, inversiones, reparto y calendario de deuda. La reducción de deuda de un trimestre y la liquidez disponible son datos relevantes, pero no prueban por sí solos que cualquier pago futuro pueda atenderse o que la recuperación sea segura.'],
      lista: [
        'Identificar el empeoramiento del resultado sin extrapolarlo mecánicamente a la caja.',
        'Relacionar beneficio, inversión y financiación como magnitudes distintas.',
        'Valorar liquidez junto con vencimientos y compromisos.',
        'Solicitar flujos de efectivo y desglose de resultados para completar el diagnóstico.'] },
    { id: 'repsol-2024-decisiones', texto: '¿Qué decisiones debería priorizar la dirección financiera?',
      pista: 'Piensa en escenarios, inversiones, vencimientos y reparto, sin convertir el caso en una recomendación bursátil.',
      respuesta: [
        'Debe someter inversiones y previsiones de caja a escenarios de precios y márgenes, priorizando proyectos con rentabilidad y riesgo aceptables. También conviene revisar vencimientos, coste de financiación y cuánto margen de liquidez debe conservarse.',
        'El reparto a accionistas y las recompras compiten por recursos con inversión y deuda. Deben valorarse por su sostenibilidad financiera; no son gastos ordinarios que se resten al beneficio para explicar su caída. Faltan presupuestos y compromisos para asignar importes concretos.'],
      lista: [
        'Vincular el presupuesto de inversión con escenarios y caja prevista.',
        'Revisar financiación, vencimientos y colchón de liquidez.',
        'Distinguir reparto/recompras de gastos de explotación.',
        'Evitar propuestas de importes exactos sin datos y justificar cada prioridad.'] }],
  calculos: [
    { que: 'Variación del beneficio neto', cuenta: '(1.756 − 3.168) / 3.168 × 100', resultado: '−44,57 %',
      nota: 'Caída calculada con los importes publicados; la nota la redondea a aproximadamente 45 %.' },
    { que: 'Variación del resultado ajustado', cuenta: '(3.327 − 5.011) / 5.011 × 100', resultado: '−33,61 %',
      nota: 'Se compara la misma medida de gestión de ambos ejercicios.' },
    { que: 'Separación entre resultado ajustado y neto en 2024', cuenta: '3.327 − 1.756', resultado: '1.571 M€',
      nota: 'Diferencia aritmética; no es flujo de caja ni una conciliación explicada únicamente por los 450 M€ del gravamen.' }]
});

NOTICIA({
  asignatura: 'df', id: 'airbus-2024', empresa: 'Airbus', bloque: 'EBIT, ajustes y caja', nivel: 'Avanzado', fecha: '20 de febrero de 2025',
  titulo: 'Airbus: el EBIT publicado sube y el ajustado baja',
  subtitulo: 'Un mismo ejercicio puede mostrar señales distintas según el indicador que leas.',
  fuente: 'Airbus, resultados consolidados del ejercicio 2024',
  enlace: 'https://www.airbus.com/en/newsroom/press-releases/2025-02-airbus-reports-full-year-fy-2024-results',
  parrafos: [
    'Airbus cerró 2024 con ingresos de 69.230 millones de euros y beneficio neto de 4.232 millones, frente a 65.446 y 3.789 millones en 2023. Sin embargo, las dos medidas de explotación evolucionaron de forma diferente: el EBIT publicado subió de 4.603 a 5.304 millones; el ajustado bajó de 5.838 a 5.354 millones.',
    'El grupo comunicó un flujo de caja libre antes de financiación a clientes de 4.463 millones, frente a 4.532 millones. La posición neta de caja al cierre ascendió a 11.753 millones.',
    'Además, propuso dividendos de 2 euros ordinarios y 1 euro extraordinario por acción, sujetos a aprobación.'],
  datos: [
    ['Ingresos 2024 / 2023', '69.230 / 65.446 M€'],
    ['Beneficio neto 2024 / 2023', '4.232 / 3.789 M€'],
    ['EBIT publicado 2024 / 2023', '5.304 / 4.603 M€'],
    ['EBIT ajustado 2024 / 2023', '5.354 / 5.838 M€', 'Medida alternativa con exclusiones definidas por la compañía'],
    ['Flujo de caja libre antes de financiación a clientes', '4.463 M€', '4.532 M€ en 2023; no es el saldo final de efectivo'],
    ['Posición neta de caja al cierre', '11.753 M€', '10.726 M€ al cierre de 2023; indicador financiero neto'],
    ['Dividendos propuestos', '2 € + 1 €/acción', 'Ordinario y extraordinario; propuesta en la fecha de publicación']],
  cuidado: 'EBIT no es EBITDA. El ajustado y el publicado excluyen/incluyen conceptos distintos: compara la misma definición entre años. El flujo de caja libre antes de financiación a clientes no es el flujo total del EFE ni el saldo final de bancos.',
  preguntas: [
    { id: 'airbus-2024-balance', texto: '¿Qué informa la noticia sobre la caja y qué no permite saber del balance?',
      pista: 'Separa flujo de un periodo, posición neta al cierre y efectivo bruto. Son tres conceptos diferentes.',
      respuesta: [
        'Un flujo explica generación o utilización de recursos durante un periodo; una posición es un saldo a una fecha. La posición neta de caja combina partidas financieras y no equivale necesariamente a bancos o efectivo bruto.',
        'Su aumento es una señal financiera relevante, pero no reconstruye la variación del activo total, de todo el pasivo o del PN. Para ello hacen falta balances completos y movimientos de inversión, deuda, reparto y otras partidas. El flujo citado tiene además una definición específica que debe respetarse.'],
      lista: [
        'Distinguir magnitud de flujo y magnitud de saldo.',
        'No identificar posición neta de caja con efectivo bruto.',
        'Respetar la definición del flujo antes de financiación a clientes.',
        'Reconocer la información que falta para reconstruir el balance.'] },
    { id: 'airbus-2024-resultado', texto: '¿Cómo puede subir el EBIT publicado mientras baja el ajustado?',
      pista: 'Localiza qué ajustes separan las medidas y recuerda que las bases comparativas del año anterior también cambian.',
      respuesta: [
        'No hay contradicción necesaria: los dos indicadores tienen perímetros de partidas distintos. El ajustado excluye determinados efectos según la definición de Airbus; el publicado incorpora los ajustes correspondientes al resultado contable de explotación.',
        'En 2024 el publicado queda 50 millones por debajo del ajustado. Eso no basta para explicar las tasas interanuales: también hace falta la conciliación de 2023. No debe concluirse que la actividad subyacente mejora en la misma medida que el resultado publicado, ni confundir EBIT con EBITDA.'],
      lista: [
        'Distinguir EBIT ajustado, EBIT publicado y EBITDA.',
        'Explicar que los ajustes de los dos años influyen en la comparación.',
        'Comprobar la separación de 50 M€ en 2024 sin usarla como explicación única del cambio anual.',
        'Pedir la conciliación de medidas antes de atribuir causas.'] },
    { id: 'airbus-2024-situacion', texto: '¿Dirías que la situación es mejor o peor? ¿Qué matices añadirías?',
      pista: 'Un diagnóstico útil puede ser mixto: no todos los indicadores tienen que evolucionar en el mismo sentido.',
      respuesta: [
        'Hay crecimiento de ingresos y beneficio neto, pero el EBIT ajustado y el flujo específico elegido muestran otra evolución. Por eso es mejor formular un diagnóstico por dimensiones que resumir todo en «más beneficio, todo mejor».',
        'La calidad del resultado exige estudiar ajustes y riesgos de los programas; la capacidad de pago, circulante, inversiones y vencimientos. La posición financiera neta aporta contexto, pero no elimina la necesidad de comprobar fechas, disponibilidad y compromisos futuros.'],
      lista: [
        'Apoyar la valoración en más de un indicador.',
        'Identificar señales favorables y señales que requieren explicación.',
        'Separar calidad del beneficio y disponibilidad de caja.',
        'Precisar datos adicionales para valorar sostenibilidad y pagos.'] },
    { id: 'airbus-2024-decisiones', texto: '¿Qué decisiones financieras debería tomar a continuación?',
      pista: 'Conecta capacidad industrial, riesgo de proyectos, circulante y dividendos con la previsión de tesorería.',
      respuesta: [
        'Debe programar las inversiones y necesidades de circulante que exige la producción, contrastando plazos y riesgos con la caja prevista. También conviene revisar la exposición a divisas y los costes de financiación que puedan alterar resultados y pagos.',
        'La propuesta de dividendos debe encajar con compromisos, financiación y reservas de liquidez. Su aprobación y posterior pago afectan a patrimonio y tesorería; no representan un gasto operativo nuevo. Este texto no permite fijar una inversión óptima ni afirmar que toda la caja neta pueda repartirse.'],
      lista: [
        'Relacionar inversión y circulante con previsión de cobros y pagos.',
        'Considerar riesgos de proyectos, divisas y financiación.',
        'Distinguir propuesta y pago del dividendo de un gasto de explotación.',
        'Evitar repartir automáticamente una posición financiera neta sin analizar compromisos.'] }],
  calculos: [
    { que: 'Margen EBIT publicado de 2024', cuenta: '5.304 / 69.230 × 100', resultado: '7,66 %',
      nota: 'Utiliza EBIT publicado, no EBIT ajustado ni EBITDA.' },
    { que: 'Variación del EBIT ajustado', cuenta: '(5.354 − 5.838) / 5.838 × 100', resultado: '−8,29 %',
      nota: 'La comparación conserva la misma definición de resultado.' },
    { que: 'Variación del flujo antes de financiación a clientes', cuenta: '(4.463 − 4.532) / 4.532 × 100', resultado: '−1,52 %',
      nota: 'El flujo cae 69 M€; no es una reducción equivalente del saldo final de caja.' }]
});

NOTICIA({
  asignatura: 'df', id: 'mango-2024', empresa: 'Mango', bloque: 'Inversión y crecimiento', nivel: 'Intermedio', fecha: '10 de marzo de 2025',
  titulo: 'Mango crece y eleva su inversión: ¿ganar más significa disponer de más caja?',
  subtitulo: 'Ventas, EBITDA e inversión permiten practicar tres magnitudes que no debes confundir.',
  fuente: 'Mango Fashion Group, resultados del ejercicio 2024',
  enlace: 'https://mangofashiongroup.com/w/mango-acelera-su-crecimiento-y-alcanza-una-facturaci%C3%B3n-superior-a-los-3.300-millones-de-euros-en-2024',
  parrafos: [
    'Mango comunicó ventas de 3.339 millones de euros en 2024, un 7,6 % más que en 2023. Su EBITDA alcanzó 636 millones, con un aumento del 19 %, y el resultado neto fue de 219 millones, un 27 % superior.',
    'La compañía destinó también 219 millones a inversión, principalmente en tiendas, tecnología, logística y su campus. Esa coincidencia numérica entre beneficio e inversión no convierte ambas magnitudes en equivalentes: el análisis debe separar actividad del ejercicio, adquisición de recursos duraderos y financiación. La información seleccionada no ofrece el balance ni el estado de flujos completo.'],
  datos: [
    ['Ventas 2024', '3.339 M€', '+7,6 % interanual'],
    ['EBITDA 2024', '636 M€', '+19 %'],
    ['Resultado neto 2024', '219 M€', '+27 %'],
    ['Inversión del ejercicio', '219 M€', 'No equivale a gasto ni a pago necesariamente idéntico']],
  cuidado: 'El beneficio y la inversión coinciden en importe, pero son conceptos distintos. No se conoce el movimiento neto de caja ni la variación completa del activo y del pasivo.',
  preguntas: [
    { id: 'mango-2024-balance', texto: '¿Qué efectos de la expansión pueden aparecer en el activo y en su financiación?',
      pista: 'Separa inversión bruta, amortización, caja, deuda y recursos propios.',
      respuesta: [
        'La adquisición de bienes duraderos puede aumentar el inmovilizado, siempre que los desembolsos cumplan las condiciones para reconocerse como activos. El valor neto dependerá también de amortizaciones, deterioros y bajas. No se puede trasladar toda la cifra de inversión al aumento del activo total.',
        'Si una inversión se paga con caja, se sustituye un activo por otro; si se financia con deuda, también aparece una obligación. Retener el beneficio puede reforzar el patrimonio neto, pero el dato de inversión no permite identificar por sí solo cómo se financió ni el saldo final de bancos.'],
      lista: [
        'Explicar la diferencia entre inversión y gasto del ejercicio.',
        'Distinguir activo bruto, valor neto y activo total.',
        'Condicionar los cambios de caja y deuda a la forma de financiación.'] },
    { id: 'mango-2024-resultado', texto: '¿Qué indica que el EBITDA crezca más que las ventas? ¿Y que el beneficio neto crezca más que el EBITDA?',
      pista: 'Compara cocientes y recuerda los escalones entre EBITDA y beneficio.',
      respuesta: [
        'Si las cifras son comparables, un EBITDA que aumenta proporcionalmente más que las ventas mejora el margen EBITDA. El cálculo permite expresar qué resultado operativo antes de determinados ajustes se obtiene por cada euro vendido.',
        'El mayor crecimiento porcentual del beneficio neto exige revisar amortizaciones, otros ajustes, resultado financiero e impuestos. La noticia seleccionada no permite escoger una causa única. Tampoco es correcto restar toda la inversión de nuevo como gasto para recalcular el beneficio publicado.'],
      lista: [
        'Relacionar el crecimiento relativo con el margen EBITDA.',
        'Distinguir EBITDA, beneficio neto e inversión.',
        'No atribuir la diferencia de crecimiento a un gasto concreto sin su desglose.'] },
    { id: 'mango-2024-situacion', texto: '¿Los datos permiten afirmar que la situación ha mejorado y que no hay riesgo de liquidez?',
      pista: 'Distingue rendimiento económico de capacidad de pago.',
      respuesta: [
        'La evolución de ventas y resultados apunta a una mejora económica respecto al ejercicio comparado. Para valorar si la expansión crea valor sostenido conviene comprobar la recurrencia del resultado y la rentabilidad de los nuevos proyectos.',
        'No queda demostrada la liquidez inmediata. Harían falta cobros, pagos, existencias, vencimientos y financiación comprometida. Una empresa que crece puede necesitar más dinero para su circulante antes de cobrar las ventas.'],
      lista: [
        'Apoyar la mejora económica en datos comparables.',
        'No identificar beneficio con caja disponible.',
        'Solicitar información de circulante, flujos y vencimientos.'] },
    { id: 'mango-2024-decisiones', texto: '¿Qué decisiones financieras acompañarían a la apertura de tiendas y a las inversiones tecnológicas?',
      pista: 'Relaciona inversión, financiación y calendario de caja.',
      respuesta: [
        'Evaluaría cada proyecto con sus necesidades de recursos, flujos previstos, riesgo y horizonte de recuperación. No basta con que aumenten las ventas: los gastos adicionales y los recursos inmovilizados también importan.',
        'Prepararía un presupuesto de tesorería, revisaría existencias y plazos de cobro y pago, y elegiría financiación compatible con la duración de las inversiones. La retención de beneficios o un eventual reparto deberían decidirse atendiendo a esas necesidades, sin inventar importes que el texto no aporta.'],
      lista: [
        'Vincular inversión con flujos y rentabilidad esperados.',
        'Ajustar financiación y vencimientos al horizonte del proyecto.',
        'Incluir circulante, tesorería y política de reparto.'] }],
  calculos: [
    { que: 'Margen EBITDA', cuenta: '636 / 3.339 × 100', resultado: '19,05 %',
      nota: 'Aproximado a partir de importes publicados redondeados.' },
    { que: 'Margen neto', cuenta: '219 / 3.339 × 100', resultado: '6,56 %',
      nota: 'Beneficio por euro vendido; no es rentabilidad del activo ni del patrimonio neto.' }]
});

NOTICIA({
  asignatura: 'df', id: 'iberdrola-2024', empresa: 'Iberdrola', bloque: 'Desinversiones y dividendos', nivel: 'Avanzado', fecha: '27 de febrero de 2025',
  titulo: 'Iberdrola invierte y propone más dividendo: interpreta qué cambia en cada estado',
  subtitulo: 'Un caso para separar inversión, plusvalía, beneficio y retribución al accionista.',
  fuente: 'Iberdrola, presentación de resultados anuales 2024',
  enlace: 'https://www.iberdrola.com/sala-comunicacion/noticias/detalle/inversion-record-17000-millones-impulsa-beneficio-neto-iberdrola-hasta-5612-millones-17-mas',
  parrafos: [
    'Iberdrola presentó un EBITDA de 16.848 millones de euros y un beneficio neto de 5.612 millones en 2024, ambos con incrementos publicados del 17 %. La inversión ascendió a 17.000 millones: 12.000 en crecimiento orgánico y 5.000 en operaciones corporativas.',
    'La comunicación menciona plusvalías por desinversiones de 1.100 millones y medidas de eficiencia. Al anunciar los resultados propuso un dividendo total de 0,635 euros por acción: 0,231 ya abonados en enero de 2025 y 0,404 de complemento propuesto. El comentario debe respetar las fechas y distinguir inversión, ganancia contable y pagos a socios.'],
  datos: [
    ['EBITDA del ejercicio 2024', '16.848 M€', '+17 % publicado'],
    ['Beneficio neto 2024', '5.612 M€', '+17 % publicado'],
    ['Inversión total', '17.000 M€', '12.000 orgánica + 5.000 operaciones corporativas'],
    ['Plusvalías de desinversiones citadas', '1.100 M€', 'No son el importe íntegro cobrado por las ventas'],
    ['Dividendo total propuesto', '0,635 €/acción', '0,231 pagados en enero de 2025 + 0,404 propuestos']],
  cuidado: 'Las operaciones corporativas cambian el perímetro y no se trasladan sin más a una sola cuenta de activo. Las plusvalías no equivalen al cobro por vender activos; una propuesta de dividendo tampoco acredita un pago ya realizado.',
  preguntas: [
    { id: 'iberdrola-2024-balance', texto: '¿Qué puedes afirmar sobre los activos, la deuda y el patrimonio tras inversiones y desinversiones?',
      pista: 'Distingue compra de activos, compra de negocios, baja de activos y resultado.',
      respuesta: [
        'Las inversiones orgánicas pueden incorporar recursos duraderos. Las adquisiciones de negocios requieren considerar los activos y pasivos integrados y las reglas de consolidación; no se deben tratar como un aumento idéntico del inmovilizado material. Las ventas de activos producen bajas y pueden generar ganancias.',
        'El balance neto depende además de amortizaciones, deterioros, cobros, pagos y financiación. Las ganancias contribuyen al resultado, pero no conocemos la variación completa de deuda o patrimonio neto con estas cifras seleccionadas.'],
      lista: [
        'Separar inversión orgánica y operaciones corporativas.',
        'Considerar bajas, amortización y financiación al interpretar el activo.',
        'No reconstruir las variaciones netas del balance sin datos.'] },
    { id: 'iberdrola-2024-resultado', texto: '¿La inversión y las plusvalías tienen el mismo efecto sobre el resultado?',
      pista: 'La inversión se consume en el tiempo; la ganancia de venta compara precio y valor contable.',
      respuesta: [
        'La inversión capitalizable no es íntegramente un gasto inmediato: su consumo se reconoce según corresponda mediante amortización u otras correcciones. Por ello no es correcto restarla automáticamente del beneficio que ya publica la compañía.',
        'Una plusvalía es la diferencia positiva entre el importe neto de venta y el valor contable dado de baja; no es todo el cobro. Para estimar el resultado recurrente habría que conocer los ajustes, sus costes asociados y el efecto fiscal. No basta con restar la plusvalía citada del beneficio neto para obtener una medida comparable.'],
      lista: [
        'Distinguir inversión de gasto por amortización.',
        'Definir plusvalía sin confundirla con el cobro de la desinversión.',
        'Explicar por qué faltan ajustes para obtener un beneficio recurrente.'] },
    { id: 'iberdrola-2024-situacion', texto: '¿El aumento de resultados y del dividendo demuestra que todas las necesidades financieras están cubiertas?',
      pista: 'Separa rendimiento del año, recursos generados y compromisos futuros.',
      respuesta: [
        'El crecimiento de resultados es favorable en el ámbito económico, aunque debe estudiarse su composición y su capacidad de repetirse. Un plan inversor elevado también crea necesidades de financiación y riesgos de ejecución.',
        'El dividendo propuesto no acredita por sí mismo liquidez suficiente ni que la deuda haya disminuido. Revisaría el presupuesto de caja, los vencimientos, la financiación disponible y el calendario de entrada en servicio de los proyectos, en lugar de basar el diagnóstico en un único indicador.'],
      lista: [
        'Apoyar el diagnóstico en resultados y su composición.',
        'Reconocer las necesidades financieras de las inversiones.',
        'No utilizar el dividendo propuesto como prueba suficiente de liquidez.'] },
    { id: 'iberdrola-2024-decisiones', texto: '¿Cómo se relaciona la política de dividendo con las inversiones y la financiación?',
      pista: 'Distribuir beneficio y calcularlo son decisiones diferentes.',
      respuesta: [
        'La dirección debe equilibrar inversión, financiación, reservas de liquidez y remuneración del accionista. El dividendo distribuye recursos a los propietarios: no es un gasto operativo que reduzca el beneficio del ejercicio por el mero reparto.',
        'Distinguiría lo ya pagado de lo todavía propuesto y comprobaría sus fechas. Para estimar el pago total necesitaría las acciones con derecho al cobro y las condiciones del programa. Antes de comprometerlo revisaría flujos previstos y vencimientos, sin suponer que el beneficio contable esté íntegro en bancos.'],
      lista: [
        'Separar aplicación del beneficio y gasto del ejercicio.',
        'Distinguir propuesta y pago efectivo, respetando las fechas.',
        'Vincular el reparto a inversión, financiación y caja prevista.'] }],
  calculos: [
    { que: 'Inversión orgánica sobre el total', cuenta: '12.000 / 17.000 × 100', resultado: '70,59 %',
      nota: 'Es composición de la inversión, no margen ni rentabilidad.' },
    { que: 'Complemento de dividendo propuesto', cuenta: '0,635 − 0,231', resultado: '0,404 €/acción',
      nota: 'Sin número de acciones no se calcula el desembolso total. El pago a cuenta citado es de enero de 2025.' }]
});
