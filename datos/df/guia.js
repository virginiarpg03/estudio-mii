/* Dirección Financiera. Guía rápida para consultar. */
(() => {
const r = String.raw;
GUIA({
  asignatura: 'df',
  fichas: [
    { id: 'posiciones', grupo: 'Tema 1', leccion: 't1-posiciones', titulo: 'Tres posiciones: económica, financiera y de tesorería',
      texto: 'La posición económica explica la capacidad de generar resultado y rentabilidad. La financiera estudia la composición del patrimonio, la financiación y los vencimientos. La de tesorería mira las entradas y salidas de efectivo. Se complementan: ninguna basta por sí sola.',
      formula: r`<p class="formula"><span>PyG → resultado</span><span>Balance → patrimonio</span><span>EFE → caja</span></p>`,
      ejemplo: 'Una empresa puede ser rentable y no poder pagar hoy si todavía no ha cobrado a sus clientes. Una empresa con pérdidas puede disponer temporalmente de caja gracias a financiación o reservas.',
      cuidado: 'En la matriz del tema, el par es (posición económica, posición financiera): (+,+) deseable; (+,−) tensión financiera; (−,+) las pérdidas consumen el respaldo; (−,−) ambas débiles. Son diagnósticos didácticos, no una calificación jurídica.' },
    { id: 'valoracion', grupo: 'Tema 1', leccion: 't1-valoracion-costes', titulo: 'Valoración: cada cifra responde a una pregunta',
      texto: 'Coste histórico: lo pagado o comprometido para adquirir o producir. Valor razonable: referencia de mercado entre participantes independientes. Valor neto realizable: importe de venta estimado menos costes para terminar y vender. Valor en uso: valor actual de los flujos que se esperan del uso y disposición. Valor contable: importe neto que figura en libros.',
      formula: r`<p class="formula"><span>Valor actual = suma de cada flujo futuro descontado a hoy</span></p>`,
      ejemplo: 'Si un equipo costó 10.000 y acumula amortización de 3.000 y deterioro de 500, su valor contable es 6.500. Que se pueda vender por 7.000 no significa que ese sea siempre su valor contable.',
      cuidado: 'No son sinónimos valor razonable, valor en uso y valor contable. El valor residual es una estimación al final de la vida útil; el coste amortizado incorpora el tipo de interés efectivo en instrumentos a los que se aplica.' },
    { id: 'balance', grupo: 'Tema 1', leccion: 't1-elementos-reconocimiento', titulo: 'El balance: qué tiene la empresa y cómo se financia',
      texto: 'El activo reúne recursos y derechos de cobro. El pasivo recoge obligaciones. El patrimonio neto es la parte residual y contiene aportaciones, reservas y resultados.',
      formula: r`<p class="formula"><span>Activo = pasivo + patrimonio neto</span></p>`,
      ejemplo: 'Si recibes un préstamo de 10.000 €, bancos sube 10.000 y la deuda sube 10.000. No hay ingreso ni beneficio por recibir el préstamo.',
      cuidado: 'Patrimonio neto no es dinero disponible. Puede estar invertido en edificios, existencias o clientes.' },
    { id: 'devengo', grupo: 'Tema 1', leccion: 't1-devengo-caja', titulo: 'Devengo: el resultado y la caja cuentan cosas distintas',
      texto: 'Un ingreso se reconoce cuando se genera; un gasto, cuando se consume el recurso o se recibe el servicio. El cobro y el pago son entradas y salidas de dinero y pueden ocurrir antes, al mismo tiempo o después.',
      formula: r`<p class="formula"><span>Resultado = ingresos − gastos</span></p>`,
      ejemplo: 'Vendes a crédito un servicio ya prestado por 1.000 €. Ingreso: +1.000; clientes: +1.000; tesorería: 0. Cuando el cliente paga, bancos sube y clientes baja. No vuelves a registrar el ingreso.',
      cuidado: 'Cobrar una deuda de un cliente no es generar un ingreso nuevo. Pagar una deuda a un proveedor no es reconocer otra vez el gasto.' },
    { id: 'corriente', grupo: 'Tema 1', leccion: 't1-balance-cuentas', titulo: 'Corriente, no corriente y fondo de maniobra',
      texto: 'La clasificación depende del ciclo normal de explotación y, para los demás elementos, del plazo habitual de un año. No corriente recoge inversiones y financiación de permanencia más larga.',
      formula: r`<p class="formula"><span>Fondo de maniobra = activo corriente − pasivo corriente</span></p>`,
      ejemplo: 'AC de 34.000 y PC de 6.000 → fondo de maniobra de 28.000. También: patrimonio neto + pasivo no corriente − activo no corriente.',
      cuidado: 'Un FM positivo ayuda a interpretar la estructura financiera, pero no garantiza por sí solo que puedas pagar mañana: importa cuándo se cobra y se paga.' },
    { id: 'registro', grupo: 'Tema 1', leccion: 't2-metodo', titulo: 'Debe y haber: piensa primero qué cambia',
      texto: 'Activo y gastos aumentan normalmente por el debe. Pasivo, patrimonio neto e ingresos aumentan normalmente por el haber. Las disminuciones se registran en el lado contrario. Cada asiento tiene el mismo importe total en ambos lados.',
      formula: r`<p class="formula"><span>Total debe = total haber</span></p>`,
      ejemplo: 'Salarios devengados de 6.000 € pendientes de pago: debe (640) Sueldos 6.000 / haber (465) Remuneraciones pendientes 6.000. Hay gasto y pasivo; caja no cambia.',
      cuidado: 'Debe y haber no equivalen a entrada y salida de dinero. La amortización acumulada es una cuenta correctora del activo, no una deuda.' },
    { id: 'principios', grupo: 'Tema 1', leccion: 't1-informacion-principios', titulo: 'Principios contables y cuentas anuales',
      texto: 'Devengo: registra el hecho cuando ocurre. Empresa en funcionamiento: presume continuidad. Uniformidad: mantén los criterios mientras no cambien sus circunstancias. Prudencia: estima con cautela sin ocultar la imagen fiel. No compensación: no mezcles activos con pasivos ni ingresos con gastos sin que una norma lo permita. Importancia relativa: considera el efecto de la omisión sobre la imagen fiel.',
      formula: r`<p class="formula"><span>Balance: situación</span><span>PyG: resultado</span><span>EFE: flujos de efectivo</span></p>`,
      ejemplo: 'El conjunto completo incluye balance, cuenta de pérdidas y ganancias, estado de cambios en el patrimonio neto, estado de flujos de efectivo y memoria; existen dispensas para modelos abreviados.',
      cuidado: 'La prudencia no permite crear pérdidas arbitrarias. Cambiar de criterio solo para obtener un resultado fiscal conveniente contradice la uniformidad.' },
    { id: 'anticipos', grupo: 'Tema 1', leccion: 't2-ingresos', titulo: 'Anticipar no es devengar: cuentas 480 y 485',
      texto: 'Si pagas por un servicio que consumirás después, tienes un activo por gasto anticipado (480). Si cobras por un servicio que aún debes prestar, tienes un pasivo por ingreso anticipado (485). Al consumirse o prestarse, pasa a gasto o ingreso.',
      formula: r`\[ \text{Parte devengada} = \text{importe} \cdot \frac{\text{tiempo consumido}}{\text{tiempo total}} \]`,
      ejemplo: 'Pagas 1.200 € el 1 de octubre por un seguro anual. Gasto de octubre a diciembre: 300. Anticipo al cierre: 900. El pago fue de 1.200.',
      cuidado: 'Un ingreso anticipado no es patrimonio neto: representa una obligación pendiente. Comprueba qué meses cubre el contrato antes de contar.' },
    { id: 'existencias', grupo: 'Tema 2', leccion: 't2-consumo', titulo: 'Existencias y coste de las mercaderías vendidas',
      texto: 'Las compras no se convierten enteramente en gasto si una parte permanece en almacén. El coste de ventas recoge lo que ha salido. Las existencias finales se valoran al coste, con la corrección por deterioro que proceda.',
      formula: r`<p class="formula"><span>CMV = existencias iniciales + compras netas − existencias finales</span></p>`,
      ejemplo: 'EI 3.600 + compras 18.900 − EF 2.100 = CMV 20.400. Si las ventas son 30.400, el margen bruto es 10.000.',
      cuidado: 'Si aumenta el almacén, parte de las compras no se ha consumido. No valores el stock final por el precio de venta ni mezcles unidades con euros.' },
    { id: 'fifo', grupo: 'Tema 2', leccion: 't2-valoracion', titulo: 'FIFO y precio medio ponderado',
      texto: 'FIFO asigna a las salidas los costes de las entradas más antiguas; el stock final conserva los costes más recientes. PMP divide el coste total disponible entre las unidades disponibles; hay PMP periódico y móvil según cuándo se actualice.',
      formula: r`\[ PMP = \frac{\text{coste total disponible}}{\text{unidades disponibles}} \]`,
      ejemplo: '15 unidades a 100 y 30 a 110: PMP periódico = 4.800 / 45 = 106,6667 €/unidad. Redondea al final, no antes de multiplicar.',
      cuidado: 'El método asigna costes: no impone el recorrido físico del producto. LIFO aparece en una comparación académica de tu fuente; el PGC contempla PMP y FIFO para bienes intercambiables.' },
    { id: 'amortizacion', grupo: 'Tema 2', leccion: 't2-amortizacion', titulo: 'Amortización: repartir el consumo del inmovilizado',
      texto: 'Distribuye sistemáticamente el importe amortizable a lo largo de la vida útil desde que el activo está en condiciones de funcionar. Es un gasto del periodo sin un pago simultáneo. La amortización acumulada reduce el valor contable del activo.',
      formula: r`\[ \text{Cuota lineal} = \frac{\text{coste} - \text{valor residual}}{\text{vida útil}} \]`,
      ejemplo: 'Máquina de 102.000 €, valor residual cero y vida de 4 años → 25.500 € al año. Si solo se usa medio año, ajusta por el tiempo que corresponda.',
      cuidado: 'El terreno normalmente no se amortiza; las construcciones sí. Valor contable = coste − amortización acumulada − deterioro acumulado. Al vender, compara el precio con ese valor contable.' },
    { id: 'deterioro', grupo: 'Tema 2', leccion: 't2-perdidas', titulo: 'Deterioro: una pérdida de valor diferente de la amortización',
      texto: 'En existencias, compara coste y valor neto realizable. En inmovilizado, compara valor contable e importe recuperable; este último es el mayor entre valor en uso y valor razonable menos costes de venta. Si el valor contable supera el límite aplicable, reconoce la pérdida.',
      formula: r`<p class="formula"><span>Deterioro = máximo entre 0 y (valor contable − límite recuperable)</span></p>`,
      ejemplo: 'Existencias con coste 6.000 y valor neto realizable 5.500: gasto por deterioro de 500 y valor neto en balance de 5.500. Caja no cambia.',
      cuidado: 'Amortización y deterioro responden a causas distintas. Una reversión tiene límites: no permite revalorizar el activo libremente por encima de lo admisible.' },
    { id: 'resultado', grupo: 'Tema 2', leccion: 't1-resultados', titulo: 'Del margen al beneficio: no saltes escalones',
      texto: 'El margen bruto descuenta el coste de ventas. El resultado de explotación incorpora los gastos de actividad, incluida la amortización. El resultado financiero recoge ingresos y gastos financieros. Después del impuesto llegas al beneficio neto.',
      formula: r`<p class="formula"><span>BAII + resultado financiero = BAI</span><span>BAI − impuesto = beneficio neto</span></p>`,
      ejemplo: 'Ingresos de 100.000 y gastos totales antes de impuestos de 75.000: BAI 25.000. Con impuesto del 20 %, impuesto 5.000 y beneficio neto 20.000.',
      cuidado: 'EBITDA no es flujo de caja. Para compararlo, identifica su definición y los ajustes de la fuente. Amortizaciones, intereses e impuestos explican escalones distintos.' },
    { id: 'noticias', grupo: 'Aplicación', leccion: 't2-metodo', titulo: 'Cómo analizar una noticia financiera',
      texto: 'Localiza cifra, unidad, periodo y comparación. Traduce cada dato a un concepto financiero. Separa hechos del texto, cálculos derivados e hipótesis. Cierra cada argumento con la información adicional que pedirías.',
      formula: r`<p class="formula"><span>Dato → concepto → consecuencia → límite</span></p>`,
      ejemplo: '«Se reduce la deuda»: puede disminuir el coste de intereses futuro. La devolución de su principal reduce activo y pasivo y no es un gasto de la PyG. El efecto neto del ejercicio exige más información.',
      cuidado: 'No conviertas ventas en beneficio, beneficio en caja ni deuda financiera en pasivo total. No mezcles datos de cuatro meses con el resultado de un ejercicio anual.' }],
  secciones: [
    { titulo: '¿Resultado o tesorería?', html: r`
        <p>Es la diferencia que más se pregunta. Son operaciones aisladas y sin impuestos; en las ventas se muestra el efecto del ingreso, antes del coste de ventas.</p>
        <table><thead><tr><th>Operación</th><th>Resultado</th><th>Tesorería</th><th>Qué aparece en el balance</th></tr></thead><tbody>
        <tr><td>Servicio prestado a crédito, 1.000 €</td><td>+1.000</td><td>0</td><td>Clientes +1.000; PN +1.000</td></tr>
        <tr><td>Cobrar ese crédito después</td><td>0</td><td>+1.000</td><td>Clientes −1.000; bancos +1.000</td></tr>
        <tr><td>Salario devengado sin pagar, 1.000 €</td><td>−1.000</td><td>0</td><td>Deuda +1.000; PN −1.000</td></tr>
        <tr><td>Pagar un servicio de un periodo futuro</td><td>0 por ahora</td><td>Disminuye</td><td>Anticipo (480) aumenta; bancos disminuye</td></tr>
        <tr><td>Recibir un préstamo</td><td>0</td><td>Aumenta</td><td>Deuda y bancos aumentan</td></tr>
        <tr><td>Pagar un dividendo ya aprobado</td><td>0</td><td>Disminuye</td><td>Disminuyen bancos y deuda con socios; el PN se redujo al aprobarlo</td></tr>
        </tbody></table>` },
    { titulo: 'Dónde contrastar', html: r`
        <p>El <a href="https://www.boe.es/buscar/act.php?id=BOE-A-2007-19884" target="_blank" rel="noopener">Plan General de Contabilidad en el BOE</a> es la referencia para el marco conceptual y las normas de existencias e inmovilizado. LIFO solo aparece en un ejercicio de comparación: el PGC no lo admite.</p>` }]
});
})();
