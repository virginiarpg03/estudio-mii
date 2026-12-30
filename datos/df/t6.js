/* Dirección Financiera, Tema 6. Lecciones, preguntas y problemas propios a partir de las diapositivas del tema.
   Las empresas y las cifras son inventadas. Los interactivos están en comun6.js y los ejercicios de clase, en privado/t6.js. */
(() => {
const r = String.raw, p = x => x.startsWith('<') ? x : `<p>${x}</p>`, { va, bono, tir } = DF5, { wacc, capm } = DF6;
/* O: pregunta de opciones, con la buena primero (la web las baraja). M: pregunta numérica */
const O = (id, texto, buena, malas, explica, mas = {}) => ({ id, tipo: 'una', correcta: 0, texto, opciones: [buena, ...malas.map(x => x[0])], porque: ['', ...malas.map(x => x[1])], explica: p(explica), ...mas });
const M = (id, texto, valor, unidad, calc, explica, mas = {}) => ({ id, tipo: 'num', texto, valor, unidad, calc, explica: p(explica), ...mas });
const B = { 't6-estructura': 'Coste de capital', 't6-oportunidad': 'Coste de capital', 't6-capm': 'Riesgo y rentabilidad', 't6-deuda': 'Coste de capital', 't6-cmpc': 'Coste de capital', 't6-optimo': 'Coste de capital', 't6-decidir': 'Inversiones' };
const Q = (leccion, paso, nivel, q) => ({ ...q, leccion, paso: `${leccion}-paso-${paso}`, bloque: B[leccion], nivel, fuente: 'Pregunta propia' });
const K = (n, leccion, a, b) => ({ id: 'df-t6-k' + n, leccion, a, b: p(b) });
/* P: problema por apartados; la solución es una lista de pasos. El quinto dato de un apartado es su margen */
const P = (n, leccion, nivel, titulo, texto, pista, ap, pasos) => ({ id: 'df-t6-p' + n, leccion, bloque: B[leccion], titulo, tipo: 'num', nivel, fuente: 'Ejercicio propio', texto, pista, apartados: ap.map(([texto, valor, unidad, calc, tol]) => ({ texto, valor, unidad, calc, ...(tol || unidad === '%' ? { tolAbs: tol || 0.05 } : {}) })), explica: '<ol>' + pasos.map(x => '<li>' + x + '</li>').join('') + '</ol>' });
const c = n => 'df-t6-c' + n;

TEMA({
  asignatura: 'df', id: 't6', numero: '6', titulo: 'Coste de capital', corto: 'Coste de capital',
  lecciones: [
    { id: 't6-estructura', titulo: 'Quién pone el dinero y quién cobra antes', minutos: 11, bloque: B['t6-estructura'], fuente: 'Diapositivas T6, pp. 3–6 y 25',
      objetivo: 'Explicar qué es la estructura de capital y por qué una empresa usa deuda, pero no toda la que puede.',
      cierre: ['El banco cobra primero y una cantidad fija. Los socios cobran lo que queda.', 'Por eso la deuda es más barata que el capital.', 'La deuda ayuda si cuesta menos de lo que rinde el negocio. Demasiada puede llevar a la quiebra.'],
      pasos: [
      { id: 't6-estructura-paso-1', titulo: 'Un solo dinero, dos bolsillos', montar: DF6.reparto, html: r`
        <p>Un teleférico da 90.000 € al año. Si lo pagaron solo los socios, los 90.000 € son suyos. Si una parte la puso un banco, primero cobra el banco y los socios se quedan con el resto.</p>
        <p>El negocio es el mismo. Lo que cambia es cómo se reparte su dinero: una parte bastante <b>segura</b>, para quien prestó, y otra <b>arriesgada</b>, para los socios.</p>
        <h3>Estructura de capital</h3>
        <p>Es la mezcla de deuda y capital con la que se financia una empresa. Se busca la mezcla que haga <b>máximo el valor de la empresa en el mercado</b>.</p>
        <p>En un año malo se ve quién carga con el riesgo. Con una deuda de 40.000 € al año:</p>
        <table><thead><tr><th>El negocio da</th><th>Banco</th><th>Socios</th></tr></thead><tbody><tr><td>120.000 €</td><td>40.000 €</td><td>80.000 €</td></tr><tr><td>60.000 €</td><td>40.000 €</td><td>20.000 €</td></tr><tr><td>40.000 €</td><td>40.000 €</td><td>0 €</td></tr></tbody></table>
        <p>De la primera fila a la segunda, el negocio da la mitad. Los socios cobran la cuarta parte. El banco ni lo nota.</p>`,
        confusion: 'La estructura de capital no es el capital social. Es la mezcla completa: deuda, capital y lo que haya entre los dos.',
        comprueba: [
          O(c(1), 'Un hotel debe pagar 70.000 € al año al banco. Este año el negocio da 55.000 €. ¿Cuánto queda para los socios?', 'Nada, y además faltan 15.000 € para el banco', [['27.500 €, la mitad', 'No se reparte a medias: el banco va primero.'], ['55.000 €, porque son los dueños', 'Los dueños cobran lo que sobra después de pagar la deuda.'], ['−15.000 €, que ponen ellos de su bolsillo', 'En una sociedad limitada o anónima no están obligados a cubrirlo.']], 'El banco cobra primero. Los socios solo reciben lo que sobra.'),
          O(c(2), '¿Por qué los socios arriesgan más que el banco?', 'Porque cobran los últimos y sin cantidad asegurada', [['Porque ponen siempre más dinero', 'Pueden poner menos que el banco y arriesgar más.'], ['Porque el banco no puede perder nunca', 'Puede perder si la empresa quiebra, pero cobra antes.'], ['Porque pagan ellos el impuesto de la empresa', 'Lo paga la empresa.']], 'Lo que les llega cambia cada año. Lo del banco está fijado en el contrato.')] },
      { id: 't6-estructura-paso-2', titulo: 'Entre la deuda y el capital', montar: DF6.titulos, html: r`
        <p>Deuda y acciones son los dos extremos. En medio hay títulos <b>híbridos</b>: tienen algo de deuda y algo de capital.</p>
        <table><thead><tr><th>Título</th><th>Se parece a la deuda en</th><th>Se parece al capital en</th></tr></thead><tbody><tr><td>Bono convertible</td><td>Paga intereses</td><td>Puede acabar siendo acciones</td></tr><tr><td>Acción preferente</td><td>Dividendo fijado</td><td>Cobra después que la deuda</td></tr></tbody></table>
        <p>En la asignatura el leasing también aparece en este grupo. En las cuentas es deuda, como viste en el Tema 5.</p>
        <h3>Una regla para ordenarlos</h3>
        <p>Cuanto más tarde cobras, más arriesgas. Y cuanto más arriesgas, más rentabilidad pides. Todo el tema sale de esta frase.</p>`,
        confusion: 'Que una acción preferente cobre «antes» es antes que las ordinarias. La deuda sigue yendo por delante.',
        comprueba: [
          O(c(3), 'Ordena de menos a más rentabilidad exigida.', 'Préstamo, acción preferente, acción ordinaria', [['Acción ordinaria, acción preferente, préstamo', 'Es el orden contrario.'], ['Acción preferente, préstamo, acción ordinaria', 'La preferente cobra después del préstamo: arriesga más que él.'], ['Las tres piden lo mismo, porque son la misma empresa', 'La empresa es la misma, pero no cobran en el mismo orden.']], 'Quien cobra antes arriesga menos y pide menos.'),
          O(c(4), '¿Por qué un bono convertible suele pagar menos interés que uno normal?', 'Porque da derecho a cambiarlo por acciones', [['Porque no se devuelve nunca', 'Si no se convierte, se devuelve como cualquier bono.'], ['Porque sus dueños cobran los últimos', 'Eso haría que pidieran más, no menos.'], ['Porque lo garantiza el Estado', 'Lo emite la empresa y responde ella.']], 'Ese derecho vale dinero. A cambio, el inversor acepta un interés menor.')] },
      { id: 't6-estructura-paso-3', titulo: 'Deuda sí, pero con cuidado', html: r`
        <p>En el Tema 4 viste que la deuda mejora la ROE cuando cuesta menos de lo que rinde el negocio. Hay tres cosas en la balanza:</p>
        <table><thead><tr><th></th><th>Qué pasa al usar deuda</th></tr></thead><tbody><tr><td>Coste</td><td>Suele costar menos que el capital</td></tr><tr><td>Impuesto</td><td>Los intereses se restan del beneficio y se paga menos</td></tr><tr><td>Riesgo</td><td>Los pagos son fijos: puede llegar un año en que no se puedan hacer</td></tr></tbody></table>
        <p>Dos empresas iguales, con un activo de 100 millones que rinde un 12 % y un impuesto del 25 %. La segunda debe 50 millones al 6 %:</p>
        ${GRAF.barras('Rentabilidad de los socios (ROE)', [['Sin deuda, año normal', 9, 'n'], ['Con deuda, año normal', 13.5, 'n'], ['Sin deuda, año malo', 2.25, 'x'], ['Con deuda, año malo', 0, 'g']], { u: '%' })}
        <p>En el año malo el activo rinde un 3 %. La deuda aumenta lo bueno y también lo malo. Los socios no tienen solo más rentabilidad: tienen <b>más rentabilidad y más riesgo</b>.</p>`,
        confusion: 'Poner menos capital sube la rentabilidad de cada euro puesto, no el dinero que gana el negocio.',
        comprueba: [
          M(c(5), 'Un activo de 80 M€ rinde un 10 %. La empresa debe 30 M€ al 5 % y paga un impuesto del 25 %. ¿Cuál es su ROE?', 9.75, '%', () => 100 * (8 - 1.5) * 0.75 / 50, 'BAII: 8 M€. Intereses: 1,5 M€. Beneficio neto: 6,5 × 0,75 = 4,875 M€. Entre 50 M€ de fondos propios: 9,75 %.', { tolAbs: 0.05 }),
          O(c(6), 'Un negocio rinde un 5 % y le ofrecen deuda al 7 %. ¿Le conviene para subir la ROE?', 'No: cada euro prestado cuesta más de lo que da', [['Sí, porque los intereses ahorran impuesto', 'El ahorro es solo una parte. Con un 25 %, el negocio da 3,75 % y la deuda cuesta 5,25 %, ya después de impuestos.'], ['Sí, porque la deuda siempre es barata', 'Es más barata que el capital, pero aquí cuesta más de lo que rinde el activo.'], ['Da igual: la ROE no depende de la deuda', 'Sí depende: es la palanca del Tema 4.']], 'La deuda ayuda solo si cuesta menos de lo que rinde el negocio.')] }] },

    { id: 't6-oportunidad', titulo: 'El coste de oportunidad', minutos: 8, bloque: B['t6-oportunidad'], fuente: 'Diapositivas T6, pp. 7 y 8',
      objetivo: 'Entender qué rentabilidad hay que exigir y elegir la tasa que corresponde a cada flujo.',
      cierre: ['El coste de oportunidad es lo que dejas de ganar en otra inversión de igual riesgo.', 'La tasa de un VAN no es el interés del banco: depende del riesgo del dinero que descuentas.', 'Socios con Cc, banco con Cd y dinero de todos con el CMPC.'],
      pasos: [
      { id: 't6-oportunidad-paso-1', titulo: 'Lo que dejas de ganar', montar: DF6.alternativa, html: r`
        <p>Tienes 10.000 € en tu negocio y ganas 700 € al año. ¿Está bien? Depende. Si otra inversión con el mismo riesgo da 900 €, estás dejando escapar 200 €.</p>
        <p>El <b>coste de oportunidad</b> es la rentabilidad de la mejor alternativa con un riesgo parecido. Para los socios es la rentabilidad mínima: si la empresa promete menos, prefieren llevarse su dinero a otro sitio.</p>
        <h3>«De igual riesgo» es la clave</h3>
        <p>No vale comparar un bar que abre con una letra del Tesoro. La letra da menos porque casi no arriesgas. El bar tiene que prometer mucho más para compensar.</p>
        <p>Este coste no aparece en ninguna factura ni en la contabilidad. Aun así es real: una empresa con beneficios puede estar rindiendo menos de lo que debería.</p>`,
        confusion: 'Que el dinero sea tuyo no lo hace gratis. Los fondos propios cuestan lo que podrías ganar con ellos en otro sitio.',
        comprueba: [
          O(c(7), 'Una librería gana un 4 % sobre el dinero de sus dueños. Negocios con un riesgo parecido dan un 10 %. ¿Qué dices?', 'Tiene beneficios, pero rinde menos que su coste de oportunidad', [['Va bien, porque tiene beneficios', 'Tener beneficio no basta: hay que compararlo con la alternativa.'], ['Está en pérdidas', 'Contablemente gana un 4 %.'], ['No se puede comparar, porque no tiene deuda', 'Los fondos propios también tienen un coste.']], 'Los dueños dejan de ganar un 6 % al año por tener el dinero ahí.'),
          O(c(8), 'Vas a valorar una inversión con mucho riesgo. ¿Con qué la comparas?', 'Con otras inversiones de un riesgo parecido', [['Con el interés de tu cuenta del banco', 'Esa cuenta casi no tiene riesgo.'], ['Con la inflación', 'Solo te dice si conservas poder de compra.'], ['Con lo que rindió tu última inversión', 'Podía tener otro riesgo, y ya ha pasado.']], 'Si el riesgo es distinto, la comparación no sirve.')] },
      { id: 't6-oportunidad-paso-2', titulo: 'A cada dinero, su tasa', montar: DF6.flujo, html: r`
        <p>Para calcular un VAN hay que traer dinero futuro a hoy. ¿Con qué tasa? Un error muy común es usar el interés del préstamo. La tasa debe reflejar <b>el riesgo del dinero que descuentas</b>, no de dónde lo has sacado.</p>
        <table><thead><tr><th>Dinero que descuentas</th><th>Tasa</th><th>También se llama</th></tr></thead><tbody><tr><td>El de los accionistas</td><td>Coste del capital propio</td><td>Cc, Ke, <i>cost of equity</i></td></tr><tr><td>El de los bancos</td><td>Coste de la deuda</td><td>Cd, Kd</td></tr><tr><td>El que genera el negocio para todos: flujo de caja libre</td><td>Coste medio ponderado</td><td>CMPC, WACC</td></tr></tbody></table>
        <p>En el Tema 5 ya usaste las dos primeras. Un bono se valora con la rentabilidad que piden sus compradores. Una acción, con la que piden los socios.</p>
        <p>En el resto del tema se calcula cada una: primero Cc, después Cd y al final la media.</p>`,
        confusion: 'Una empresa puede pagar una máquina entera con un préstamo al 4 % y tener que descontar sus flujos al 8 %. El préstamo es posible porque los socios respaldan con su dinero.',
        comprueba: [
          O(c(9), 'Una empresa calcula el flujo de caja libre de un proyecto, antes de pagar a bancos y socios. ¿Qué tasa usa?', 'El coste medio ponderado', [['El interés del préstamo', 'Ese dinero también es para los socios, que piden más.'], ['El coste del capital propio', 'Una parte es para el banco, que pide menos.'], ['La inflación prevista', 'No recoge el riesgo.']], 'Es dinero de todos, así que se usa la media de lo que piden todos.'),
          O(c(10), 'Quieres saber cuánto vale una acción a partir de sus dividendos. ¿Qué tasa usas?', 'El coste del capital propio', [['El coste de la deuda', 'Los dividendos no son dinero del banco.'], ['El coste medio ponderado', 'Sirve para el dinero de todos. Los dividendos son solo de los socios.'], ['El tipo de las letras del Tesoro', 'Los dividendos tienen riesgo.']], 'El dividendo es dinero de los socios. Es la r de P₀ = DIV₁ / (r − g).')] }] },

    { id: 't6-capm', titulo: 'CAPM: lo que exigen los socios', minutos: 14, bloque: B['t6-capm'], fuente: 'Diapositivas T6, pp. 9–13 y 18',
      objetivo: 'Calcular el coste del capital propio con el CAPM y explicar qué mide la beta.',
      cierre: ['Cc = Rf + β · (Rm − Rf).', 'La beta dice cuánto se mueve la acción cuando se mueve el mercado. La del mercado es 1.', 'La prima de riesgo es Rm − Rf. No restes otra vez Rf si ya te la dan.'],
      pasos: [
      { id: 't6-capm-paso-1', titulo: 'Una base más un premio por el riesgo', montar: DF6.recta, html: r`
        <p>El banco dice su interés. Los socios no dicen el suyo, así que hay que estimarlo. El modelo <b>CAPM</b> lo construye en dos partes: lo que darían a cualquiera sin arriesgar, más un premio por el riesgo.</p>
        \[ C_c = R_f + \beta \cdot (R_m - R_f) \]
        <table><thead><tr><th>Letra</th><th>Qué es</th><th>Ejemplo</th></tr></thead><tbody><tr><td>Rf</td><td>Rentabilidad sin riesgo, como la de la deuda pública</td><td>3 %</td></tr><tr><td>Rm</td><td>Rentabilidad que se espera del mercado</td><td>8 %</td></tr><tr><td>Rm − Rf</td><td>Prima de riesgo del mercado</td><td>5 %</td></tr><tr><td>β</td><td>Cuánto se mueve la acción con el mercado</td><td>1,2</td></tr></tbody></table>
        \[ C_c = 3 + 1{,}2 \cdot (8 - 3) = 9\ \% \]
        <h3>La trampa de siempre</h3>
        <p>A veces te dan lo que rinde el mercado y a veces te dan ya la prima. En la asignatura se usan primas de entre el 5 % y el 8 %. Lee bien cuál de los dos es.</p>
        <p>Si dice «el mercado rinde un 8 %», la cuenta es 3 + 1,2 × (8 − 3). Si dice «la prima de riesgo es del 5 %», es 3 + 1,2 × 5. En los dos casos sale 9 %.</p>`,
        confusion: 'La beta multiplica solo a la prima. No multiplica al 3 % sin riesgo ni a todo lo que rinde el mercado.',
        comprueba: [
          M(c(11), 'El activo sin riesgo da un 2,5 %, el mercado rinde un 8,5 % y la beta de una acción es 0,75. ¿Qué rentabilidad se le exige?', 7, '%', () => capm(2.5, 0.75, 6), '2,5 + 0,75 × (8,5 − 2,5) = 2,5 + 4,5 = 7 %.'),
          M(c(12), 'La prima de riesgo del mercado es del 5,5 %, el activo sin riesgo da un 3 % y la beta es 1,4. ¿Cuál es el coste del capital propio?', 10.7, '%', () => capm(3, 1.4, 5.5), 'Ya te dan la prima: 3 + 1,4 × 5,5 = 10,7 %.')] },
      { id: 't6-capm-paso-2', titulo: 'Qué mide la beta', montar: DF6.mueve, html: r`
        <p>Cuando la bolsa cae, no todas las empresas caen igual. La gente sigue pagando la luz, pero deja para más tarde el viaje y el coche. La <b>beta</b> mide ese contagio.</p>
        <table><thead><tr><th>Beta</th><th>Si el mercado sube un 10 %, se espera que</th></tr></thead><tbody><tr><td>0</td><td>No siga al mercado</td></tr><tr><td>0,6</td><td>Suba un 6 %</td></tr><tr><td>1</td><td>Suba un 10 %, como el mercado</td></tr><tr><td>1,8</td><td>Suba un 18 %</td></tr></tbody></table>
        <p>En las caídas funciona igual. Una beta alta no es buena ni mala: es más movimiento, y por eso se pide más.</p>
        <h3>Por qué solo se paga ese riesgo</h3>
        <p>Una huelga en una fábrica afecta a una empresa. Con muchas acciones distintas, esos sustos se compensan. Una crisis afecta a todas a la vez, y no hay forma de librarse. Ese es el riesgo <b>sistemático</b>, el único que mide la beta y el único que premia el CAPM.</p>
        <p>La idea viene de Markowitz: entre las carteras que prometen lo mismo, elige la de menos riesgo.</p>`,
        confusion: 'La beta no tiene tope en 1. Muchas empresas la tienen mayor. Y puede ser incluso negativa, aunque es raro.',
        comprueba: [
          O(c(13), 'El mercado cae un 4 % y una acción tiene una beta de 1,5. ¿Qué se espera, solo por el mercado?', 'Que caiga un 6 %', [['Que caiga un 4 %', 'Eso haría una acción con beta 1.'], ['Que caiga un 2,5 %', 'La beta multiplica, no se resta.'], ['Que suba un 6 %', 'Con una beta positiva va en el mismo sentido que el mercado.']], 'La beta multiplica el movimiento del mercado: 1,5 × (−4 %) = −6 %.', { cuenta: () => 6 }),
          O(c(14), '¿Qué riesgo NO premia el CAPM?', 'Que se incendie el almacén de una empresa', [['Que suban los tipos de interés en toda Europa', 'Afecta a casi todas: es riesgo sistemático.'], ['Que haya una recesión', 'Afecta a todo el mercado.'], ['Que se dispare el precio de la energía', 'Afecta a casi todas las empresas a la vez.']], 'Es un problema de una sola empresa. Quien tiene muchas acciones distintas apenas lo nota.')] },
      { id: 't6-capm-paso-3', titulo: 'Betas que cambian, carteras y cuentas al revés', montar: DF6.cartera, html: r`
        <p>La beta se calcula con cotizaciones pasadas, y no se queda quieta. Según mires los últimos 60 días o los últimos 180, sale otra. Para verlo se dibuja un <b>cono de betas</b>: el máximo, la media y el mínimo de cada periodo.</p>
        ${GRAF.linea('Cono de betas de una empresa inventada', { x: [60, 180, 'sesiones'], y: [0, 2, 'Beta'], series: [['Máximo', 'g', [[60, 1.6], [90, 1.5], [120, 1.42], [180, 1.3]]], ['Media', 'n', [[60, 1.05], [90, 1.06], [120, 1.05], [180, 1.06]]], ['Mínimo', 'x', [[60, 0.55], [90, 0.66], [120, 0.72], [180, 0.84]]]] })}
        <p>Con pocos días sale de todo. Con muchos, los valores se juntan. La que importa de verdad es la futura, y esa solo se puede estimar.</p>
        <h3>La beta de una cartera</h3>
        <p>Es la media de las betas, según el dinero que hay en cada acción. Con 7.000 € en una de beta 0,8 y 3.000 € en otra de beta 1,8: 0,7 × 0,8 + 0,3 × 1,8 = <b>1,10</b>.</p>
        <h3>Cuando falta un dato</h3>
        <p>Una acción con beta 0,8 rinde un 7 %. Otra con beta 1,4 rinde un 10 %. Al restar, el activo sin riesgo desaparece:</p>
        \[ 10 - 7 = (1{,}4 - 0{,}8) \cdot \text{prima} \]
        \[ \text{prima} = \frac{3}{0{,}6} = 5\ \% \]
        <p>Y con la primera acción: Rf = 7 − 0,8 × 5 = <b>3 %</b>.</p>`,
        confusion: 'La beta de la cartera se pondera por el dinero invertido, no por el número de acciones ni de empresas.',
        comprueba: [
          M(c(15), 'Pones 6.000 € en una acción con beta 0,5 y 4.000 € en otra con beta 1,5. ¿Qué beta tiene tu cartera?', 0.9, '', () => 0.6 * 0.5 + 0.4 * 1.5, '0,6 × 0,5 + 0,4 × 1,5 = 0,30 + 0,60 = 0,90.'),
          M(c(16), 'Una acción con beta 0,5 rinde un 6 % y otra con beta 1,3 rinde un 10,8 %. ¿Cuál es la prima de riesgo del mercado?', 6, '%', () => 4.8 / 0.8, 'Restando: 4,8 = 0,8 × prima. Prima = 6 %. El activo sin riesgo da 6 − 0,5 × 6 = 3 %.')] }] },

    { id: 't6-deuda', titulo: 'Lo que cuesta la deuda', minutos: 11, bloque: B['t6-deuda'], fuente: 'Diapositivas T6, pp. 6, 17, 18, 21 y 22',
      objetivo: 'Hallar el coste de la deuda, con la nota de la empresa o con su bono, y pasarlo a después de impuestos.',
      cierre: ['Cd = activo sin riesgo + diferencial. Peor nota, más diferencial.', 'En la media entra Cd · (1 − t), porque los intereses ahorran impuesto.', 'Si hay bonos cotizando, el coste es su TIR, no su cupón.'],
      pasos: [
      { id: 't6-deuda-paso-1', titulo: 'La nota decide el interés', montar: DF6.diferencial, html: r`
        <p>Dos empresas piden lo mismo el mismo día. A una le cobran un 4 % y a otra un 9 %. La diferencia es la confianza en que lo devuelvan.</p>
        \[ C_d = R_f + \text{diferencial} \]
        <p>El diferencial, <i>spread</i> en inglés, crece con el riesgo. Las agencias de <b>rating</b> ponen nota a ese riesgo:</p>
        <table><thead><tr><th>Grupo</th><th>S&P y Fitch</th><th>Moody’s</th></tr></thead><tbody><tr><td>Grado de inversión</td><td>De AAA a BBB−</td><td>De Aaa a Baa3</td></tr><tr><td>Alto riesgo o <i>high yield</i></td><td>De BB+ hacia abajo</td><td>De Ba1 hacia abajo</td></tr></tbody></table>
        <p>Los diferenciales del simulador son inventados. Los de verdad cambian cada día. Los países también tienen nota, y pagan intereses distintos por eso.</p>
        <h3>Qué miran para poner la nota</h3>
        <p>Entre otras cosas, la <b>cobertura de intereses</b> del Tema 4: cuántas veces cabe el pago de intereses en el BAII. Una empresa con nota AAA los cubre muchas más veces que una con nota A.</p>`,
        confusion: 'BBB− y Baa3 son la misma nota en dos escalas. Es el último escalón antes del grupo de alto riesgo.',
        comprueba: [
          O(c(17), 'Una empresa pasa de BBB− a BB+. ¿Qué es lo más probable?', 'Que le pidan más interés por la deuda nueva', [['Que le pidan menos interés', 'Su nota ha empeorado.'], ['Que nada cambie: es la misma letra', 'Ha bajado un escalón y ha salido del grado de inversión.'], ['Que tenga que devolver toda su deuda ese día', 'Solo si algún contrato lo dijera. No es lo normal.']], 'Pierde el grado de inversión. Hay fondos que ya no pueden comprar sus bonos, y el resto pide más.'),
          M(c(18), 'La deuda pública da un 2,8 % y a una empresa le piden un diferencial de 2,4 puntos. ¿Cuánto le cuesta la deuda antes de impuestos?', 5.2, '%', () => 2.8 + 2.4, 'Se suma el diferencial al tipo sin riesgo: 2,8 + 2,4 = 5,2 %.')] },
      { id: 't6-deuda-paso-2', titulo: 'Hacienda paga una parte', montar: DF6.escudo, html: r`
        <p>Los intereses son un gasto. Bajan el beneficio y, con él, el impuesto. Una clínica con un BAII de 50.000 € y un impuesto del 25 %, con y sin 12.000 € de intereses:</p>
        <table><thead><tr><th></th><th>Sin deuda</th><th>Con deuda</th></tr></thead><tbody><tr><td>BAII</td><td>50.000 €</td><td>50.000 €</td></tr><tr><td>Intereses</td><td>0 €</td><td>12.000 €</td></tr><tr><td>Impuesto</td><td>12.500 €</td><td>9.500 €</td></tr><tr><td>Beneficio neto</td><td>37.500 €</td><td>28.500 €</td></tr></tbody></table>
        <p>Paga 12.000 € al banco, pero su beneficio solo baja 9.000 €. Los otros 3.000 € son impuesto que no paga: el <b>escudo fiscal</b>.</p>
        <p>Si la deuda es de 200.000 €, el interés es un 6 %. Lo que cuesta de verdad es menos:</p>
        \[ C_d \cdot (1 - t) = 6 \cdot (1 - 0{,}25) = 4{,}5\ \% \]
        <h3>Los dividendos no tienen escudo</h3>
        <p>Se reparten del beneficio que queda después de pagar el impuesto. Por eso el factor (1 − t) va solo con la deuda, nunca con el capital propio.</p>`,
        confusion: 'Una empresa con pérdidas no tiene impuesto que ahorrar ese año. El escudo necesita beneficios.',
        comprueba: [
          M(c(19), 'Una deuda cuesta un 8 % y el impuesto es del 30 %. ¿Cuánto cuesta después de impuestos?', 5.6, '%', () => 8 * 0.7, 'El impuesto devuelve el 30 % de cada interés: 8 × (1 − 0,30) = 5,6 %.'),
          M(c(20), 'Una empresa paga 40.000 € de intereses y un impuesto del 25 %, con beneficios de sobra. ¿Cuánto impuesto se ahorra gracias a la deuda?', 10000, '€', () => 40000 * 0.25, '40.000 × 0,25 = 10.000 €.')] },
      { id: 't6-deuda-paso-3', titulo: 'Si la deuda cotiza, mira su TIR', montar: DF6.cotiza, html: r`
        <p>Una empresa emitió hace años un bono con un cupón del 4 %. Hoy cotiza al 95 %. ¿Le cuesta la deuda un 4 %? No. Si hoy pidiera más dinero, tendría que pagar lo que pide el mercado <b>hoy</b>.</p>
        <p>Eso es la <b>TIR</b> del Tema 5. Con cuatro años por delante:</p>
        \[ 950 = \frac{40}{1+y} + \frac{40}{(1+y)^2} + \frac{40}{(1+y)^3} + \frac{1.040}{(1+y)^4} \]
        <p>Sale y = <b>5,42 %</b>. Ese es el coste antes de impuestos. Después, con un impuesto del 25 %: 5,42 × 0,75 = 4,07 %.</p>
        <h3>¿Y las comisiones?</h3>
        <p>Van dentro. Se busca el tipo que iguala lo que la empresa recibe, ya sin comisiones, con todo lo que paga. Es el coste efectivo de los préstamos del Tema 5.</p>`,
        confusion: 'El cupón cuenta lo que se pactó el día de la emisión. Para decidir hoy hace falta el coste de hoy.',
        comprueba: [
          O(c(21), 'Un bono con cupón del 6 % cotiza al 104 %. ¿Cuánto le cuesta esa deuda a la empresa, antes de impuestos?', 'Menos del 6 %', [['Un 6 %', 'Solo si cotizara a la par.'], ['Más del 6 %', 'Eso pasa cuando cotiza por debajo de su nominal.'], ['Un 104 %', 'Eso es el precio, sobre el nominal.']], 'Precio alto, TIR baja. El mercado acepta hoy menos rentabilidad que el cupón.'),
          M(c(22), 'La TIR de los bonos de una empresa es del 7,2 % y el impuesto, del 25 %. ¿Qué coste de la deuda entra en la media?', 5.4, '%', () => 7.2 * 0.75, 'La TIR es el coste antes de impuestos. Después: 7,2 × 0,75 = 5,4 %.')] }] },

    { id: 't6-cmpc', titulo: 'El coste medio: CMPC o WACC', minutos: 15, bloque: B['t6-cmpc'], fuente: 'Diapositivas T6, pp. 14–18',
      objetivo: 'Calcular el CMPC en cuatro pasos, con los pesos correctos, y despejar cualquiera de sus datos.',
      cierre: ['CMPC = Cd · (1 − t) · D / (D + C) + Cc · C / (D + C).', 'Pesos a valor de mercado y solo con la deuda que paga intereses.', 'Si te dan el CMPC, pon todo lo conocido y despeja lo que falte.'],
      pasos: [
      { id: 't6-cmpc-paso-1', titulo: 'Una media con pesos', montar: DF6.media, html: r`
        <p>Una fábrica de toldos se financia con un 40 % de deuda y un 60 % de capital propio. La deuda cuesta un 5 % y los socios piden un 9 %. ¿Cuánto cuesta su dinero, en conjunto?</p>
        <p>No es la media de 5 y 9, por dos motivos: las fuentes no pesan lo mismo y los intereses ahorran impuesto.</p>
        \[ CMPC = C_d (1-t) \frac{D}{D+C} + C_c \frac{C}{D+C} \]
        <p>Con un impuesto del 25 %:</p>
        \[ CMPC = 5 \cdot 0{,}75 \cdot 0{,}4 + 9 \cdot 0{,}6 = 1{,}5 + 5{,}4 = 6{,}9\ \% \]
        <p>En inglés se llama <b>WACC</b>. Es el mismo número y en los ejercicios verás los dos nombres.</p>
        <h3>Los cuatro pasos</h3>
        <ol><li>Mira con qué se financia la empresa.</li><li>Calcula cuánto pesa cada fuente.</li><li>Pon a cada una su coste. A la deuda, después de impuestos.</li><li>Multiplica cada coste por su peso y suma.</li></ol>
        <p>Si hay tres fuentes, se hace igual con tres sumandos. Los pesos siempre suman 1.</p>`,
        confusion: 'El resultado tiene que quedar entre el coste de la deuda después de impuestos y el del capital propio. Si sale fuera, hay un error.',
        comprueba: [
          M(c(23), 'Un 30 % de deuda al 6 %, un 70 % de capital propio al 11 % y un impuesto del 25 %. ¿Cuál es el CMPC?', 9.05, '%', () => wacc(0.3, 6, 25, 11), '6 × 0,75 × 0,30 + 11 × 0,70 = 1,35 + 7,70 = 9,05 %.'),
          O(c(24), 'Alguien calcula un CMPC con deuda al 6 %, capital propio al 12 % e impuesto del 25 %, y le sale un 4 %. ¿Qué piensas?', 'Hay un error: no puede ser menor que 4,5 %', [['Está bien si la empresa tiene mucha deuda', 'Con un 100 % de deuda saldría 4,5 %. Menos es imposible.'], ['Está bien: el impuesto lo baja', 'El impuesto ya está contado en ese 4,5 %.'], ['Hay un error: tiene que ser mayor que 6 %', 'Puede ser menor que 6 %, porque la deuda cuesta 4,5 % después de impuestos.']], 'Una media siempre queda entre sus valores: aquí, entre 4,5 % y 12 %.')] },
      { id: 't6-cmpc-paso-2', titulo: 'Los pesos: dos errores fáciles', montar: DF6.pesos, html: r`
        <p>La fábrica de toldos tiene este balance, en millones de euros. Sus 5 millones de acciones cotizan a 12 €.</p>
        <table><thead><tr><th>Activo</th><th></th><th>Financiación</th><th></th></tr></thead><tbody><tr><td>Fábrica</td><td>70</td><td>Patrimonio neto</td><td>40</td></tr><tr><td>Circulante</td><td>30</td><td>Préstamos</td><td>40</td></tr><tr><td></td><td></td><td>Proveedores</td><td>20</td></tr></tbody></table>
        <p><b>Primer error: contar a los proveedores.</b> No cobran intereses. En el pasivo se cuenta solo la <b>deuda con coste</b>: los 40 de préstamos.</p>
        <p><b>Segundo error: usar el patrimonio neto del balance.</b> Quien compra hoy una acción paga 12 € y exige rentabilidad sobre esos 12 €. El capital propio vale 5 × 12 = <b>60 millones</b>, no 40.</p>
        ${GRAF.barras('CMPC según los pesos que uses', [['Mercado: 40 y 60', 6.9, 'a'], ['Contable: 40 y 40', 6.375, 'x']], { u: '%' })}
        <p>Con los pesos contables el dinero parece más barato de lo que es, y podrías aceptar un proyecto malo.</p>
        <h3>¿Y si no cotiza?</h3>
        <p>Si el enunciado solo da el balance, usa esos valores. Si da la cotización y el número de acciones, quiere que uses el mercado. En la deuda, valor contable y de mercado suelen parecerse.</p>`,
        confusion: 'El nominal de la acción no sirve para nada aquí. Multiplica el número de acciones por su cotización.',
        comprueba: [
          M(c(25), 'Una empresa tiene 2 millones de acciones de 5 € de nominal que cotizan a 15 €, y una deuda bancaria de 10 M€. ¿Qué peso tiene la deuda?', 25, '%', () => 100 * 10 / (10 + 30), 'Capital propio: 2 × 15 = 30 M€. Deuda: 10 / 40 = 25 %.'),
          O(c(26), 'Una empresa debe 60 M€ a bancos, 25 M€ a proveedores y 5 M€ a Hacienda. ¿Qué D pones en el CMPC?', '60 M€', [['90 M€', 'Proveedores y Hacienda no cobran intereses.'], ['85 M€', 'Los proveedores no son deuda con coste.'], ['30 M€', 'Has cogido justo la parte que no cobra intereses.']], 'Solo cuenta la deuda con coste.', { cuenta: () => 60 })] },
      { id: 't6-cmpc-paso-3', titulo: 'El problema al revés', montar: DF6.alreves, html: r`
        <p>Muchos ejercicios dan el CMPC y esconden otro dato. El método no cambia: escribe la fórmula, pon lo que sabes y despeja. Primero calcula cuánto aporta la fuente conocida y réstalo.</p>
        <p>Una empresa tiene un CMPC del 10 %, un 25 % de deuda al 8 % y un impuesto del 25 %. ¿Cuánto exigen los socios?</p>
        <ol><li>La deuda aporta 0,25 × 8 × 0,75 = 1,5 %.</li><li>El capital propio aporta el resto: 10 − 1,5 = 8,5 %.</li><li>Ese 8,5 % es 0,75 × Cc, así que Cc = <b>11,33 %</b>.</li></ol>
        <h3>Si falta el impuesto</h3>
        <p>Con un CMPC del 9,6 %, un 40 % de deuda al 5 % y los socios al 13,5 %: el capital aporta 0,6 × 13,5 = 8,1 %. La deuda, 1,5 %. Es decir, 0,4 × 5 × (1 − t) = 1,5. Sale 1 − t = 0,75 y t = <b>25 %</b>.</p>
        <h3>Si falta el precio de un bono</h3>
        <p>Son dos ejercicios pegados. Con la fórmula del CMPC sacas Cd antes de impuestos. Ese Cd es la TIR del bono, y con ella descuentas sus cobros.</p>`,
        confusion: 'Al despejar el coste de la deuda, divide también entre (1 − t). Si no, obtienes el coste después de impuestos.',
        comprueba: [
          M(c(27), 'CMPC del 8 %, un 50 % de deuda al 6 % y un impuesto del 25 %. ¿Cuánto exigen los socios?', 11.5, '%', () => (8 - 0.5 * 4.5) / 0.5, 'La deuda aporta 0,5 × 4,5 = 2,25 %. Quedan 5,75 % = 0,5 × Cc. Cc = 11,5 %.'),
          M(c(28), 'CMPC del 9 %, un 40 % de deuda, los socios al 13 % y un impuesto del 25 %. ¿Cuánto cuesta la deuda antes de impuestos?', 4, '%', () => (9 - 0.6 * 13) / 0.4 / 0.75, 'El capital aporta 7,8 %. Queda 1,2 % = 0,4 × 0,75 × Cd. Cd = 4 %.')] }] },

    { id: 't6-optimo', titulo: 'Cuánta deuda es demasiada', minutos: 13, bloque: B['t6-optimo'], fuente: 'Diapositivas T6, pp. 18, 20, 21, 24 y 25',
      objetivo: 'Explicar qué les pasa a los costes y al riesgo cuando aumenta la deuda, y qué es el punto óptimo.',
      cierre: ['Más deuda no cambia el riesgo del negocio: lo concentra en los socios.', 'Sin impuestos, la media no se mueve. Con impuestos, algo de deuda la baja.', 'Con demasiada deuda suben los dos costes. El punto óptimo es el CMPC más bajo.'],
      pasos: [
      { id: 't6-optimo-paso-1', titulo: 'La idea de Modigliani y Miller', montar: DF6.mm, html: r`
        <p>La deuda es más barata. Entonces, ¿por qué no usar siempre más? Porque al hacerlo los socios arriesgan más, y piden más.</p>
        <p>Modigliani y Miller pensaron en un mundo sin impuestos ni quiebras. Ahí lo que rinde el negocio es la media de lo que reciben quienes lo financian:</p>
        \[ R_a = R_d \frac{D}{D+C} + R_c \frac{C}{D+C} \]
        <p>Ra es lo que rinden los activos; Rd, lo que recibe la deuda; Rc, lo que recibe el capital propio.</p>
        <p>El negocio da lo que da. Cambiar la mezcla no lo hace mejor. Si rinde un 10 %:</p>
        <table><thead><tr><th>Deuda</th><th>Pide el banco</th><th>Reciben los socios</th><th>Media</th></tr></thead><tbody><tr><td>20 %</td><td>5 %</td><td>11,25 %</td><td>10 %</td></tr><tr><td>40 %</td><td>5 %</td><td>13,33 %</td><td>10 %</td></tr><tr><td>50 %</td><td>6 %</td><td>14 %</td><td>10 %</td></tr></tbody></table>
        <p>Para hallar lo que reciben los socios, despeja igual que en el CMPC. Con un 50 % de deuda al 6 %: (10 − 0,5 × 6) / 0,5 = 14 %.</p>
        <p>Los socios ganan más, pero no es un regalo: es el pago por el riesgo que han añadido.</p>`,
        confusion: 'En esta fórmula no aparece (1 − t), porque el modelo no tiene impuestos. No la mezcles con la del CMPC.',
        comprueba: [
          M(c(29), 'Sin impuestos, los activos rinden un 11 %. La empresa pasa a tener un 30 % de deuda al 6 %. ¿Qué rentabilidad esperan los socios?', 13.14, '%', () => (11 - 1.8) / 0.7, '(11 − 0,3 × 6) / 0,7 = 9,2 / 0,7 = 13,14 %.'),
          O(c(30), 'En el mundo de Modigliani y Miller, una empresa cambia capital por deuda barata. ¿Qué ocurre?', 'La media no cambia: los socios piden más', [['La media baja, porque la deuda es barata', 'Sería así si los socios siguieran pidiendo lo mismo.'], ['El negocio rinde más', 'Los activos son los mismos.'], ['Los socios piden menos, porque ponen menos dinero', 'Arriesgan más en cada euro que ponen.']], 'Lo que se ahorra con la deuda se lo lleva la mayor rentabilidad que piden los socios.')] },
      { id: 't6-optimo-paso-2', titulo: 'Lo mismo, con betas', montar: DF6.betas, html: r`
        <p>El riesgo se reparte igual que la rentabilidad. La beta del negocio es la media de las betas de quienes lo financian:</p>
        \[ \beta_{activos} = \beta_{deuda} \frac{D}{D+C} + \beta_{capital} \frac{C}{D+C} \]
        <p>Una empresa con un 40 % de deuda, beta de la deuda 0,15 y beta del capital 1,4:</p>
        \[ \beta_{activos} = 0{,}15 \cdot 0{,}4 + 1{,}4 \cdot 0{,}6 = 0{,}90 \]
        <h3>Y si se endeuda más</h3>
        <p>La deuda sube al 50 % y, con más riesgo, su beta pasa a 0,3. El negocio es el mismo: su beta sigue en 0,90. La de los socios sube:</p>
        \[ \beta_{capital} = \frac{0{,}90 - 0{,}3 \cdot 0{,}5}{0{,}5} = 1{,}50 \]
        <p>Con esa beta mayor, el CAPM da un Cc mayor. Así se unen las dos ideas del tema: <b>el apalancamiento no cambia el riesgo ni la rentabilidad de los activos, pero sí los del capital propio</b>.</p>`,
        confusion: 'La beta que se publica de una empresa cotizada es la de sus acciones. Ya incluye el efecto de su deuda.',
        comprueba: [
          M(c(31), 'Deuda del 25 % con beta 0,2 y capital propio con beta 1,2. ¿Qué beta tienen los activos?', 0.95, '', () => 0.25 * 0.2 + 0.75 * 1.2, '0,25 × 0,2 + 0,75 × 1,2 = 0,05 + 0,90 = 0,95.'),
          O(c(32), 'Una cadena de cines pide un préstamo para recomprar acciones propias. ¿Qué cambia?', 'La beta de sus acciones, no la del negocio', [['La beta del negocio, no la de sus acciones', 'Los cines siguen siendo los mismos.'], ['Las dos suben igual', 'El riesgo del negocio no depende de cómo se financia.'], ['Ninguna', 'Queda el mismo riesgo repartido entre menos capital.']], 'El mismo riesgo se concentra en menos dinero de los socios.')] },
      { id: 't6-optimo-paso-3', titulo: 'El punto óptimo', montar: DF6.optimo, html: r`
        <p>En la realidad hay impuestos y hay quiebras. Los dos tiran en sentido contrario:</p>
        <table><thead><tr><th>Al subir la deuda</th><th>Efecto en el CMPC</th></tr></thead><tbody><tr><td>Entra dinero barato que ahorra impuesto</td><td>Lo baja</td></tr><tr><td>Baja la nota: el banco pide más</td><td>Lo sube</td></tr><tr><td>Los socios arriesgan más y piden más</td><td>Lo sube</td></tr></tbody></table>
        <p>Al principio gana el primer efecto. A partir de cierto punto ganan los otros dos. En medio está el <b>punto óptimo</b>: la mezcla con el CMPC más bajo. Las curvas del simulador son inventadas; lo que importa es su forma.</p>
        <h3>¿La mejor nota es la mejor financiación?</h3>
        <p>No siempre. Una empresa AAA suele tener muy poca deuda. Se financia casi toda con capital propio, que es caro, y su CMPC puede ser mayor que el de otra con nota A, que está más cerca del óptimo.</p>
        <p>Con los costes quietos, endeudarse cada vez más llevaría la media hacia lo que cuesta la deuda. En una empresa real los costes se mueven y eso no pasa.</p>`,
        confusion: 'El óptimo no es un porcentaje fijo. Una eléctrica con ingresos estables aguanta mucha más deuda que una empresa de moda.',
        comprueba: [
          O(c(33), 'Con un 45 % de deuda, el CMPC de una empresa es 8 %. Sube la deuda al 65 % y pasa a 9,5 %. ¿Qué ha pasado?', 'Se ha alejado del óptimo: el riesgo ha encarecido sus fuentes', [['Es imposible: más deuda siempre baja el CMPC', 'Solo si los costes no cambian.'], ['Ha subido el impuesto', 'Un impuesto mayor abarataría la deuda, no la encarecería.'], ['La deuda ya es más barata que antes', 'Con más deuda el banco pide más, no menos.']], 'Pesa más la fuente barata, pero las dos cuestan más que antes.'),
          O(c(34), '¿Qué empresa puede llevar más deuda sin peligro?', 'Una que gestiona una red de agua, con cobros estables', [['Una productora de cine', 'Sus ingresos dependen de cada estreno.'], ['Una empresa recién creada', 'Aún no tiene cobros con los que pagar.'], ['Una marca de moda juvenil', 'Sus ventas cambian mucho cada temporada.']], 'Con cobros estables es fácil cumplir unos pagos fijos.')] }] },

    { id: 't6-decidir', titulo: 'El CMPC como listón', minutos: 15, bloque: B['t6-decidir'], fuente: 'Diapositivas T6, pp. 8, 18 y 19, y contenido propio',
      objetivo: 'Usar el CMPC para aceptar o rechazar un proyecto y comprobar si la decisión aguanta un error.',
      cierre: ['VAN positivo, o TIR mayor que el CMPC: el proyecto interesa.', 'Un proyecto con otro riesgo necesita otra tasa.', 'Cambia los datos dudosos y mira si la decisión se mantiene: es el análisis de sensibilidad.'],
      pasos: [
      { id: 't6-decidir-paso-1', titulo: 'VAN y TIR frente al CMPC', montar: DF6.vanR, html: r`
        <p>La fábrica de toldos, con un CMPC del 6,9 %, estudia una máquina de 100.000 €. Dará 40.000 € al año durante tres años, después de impuestos y sin contar cómo se paga.</p>
        <p>El <b>VAN</b> trae los cobros a hoy y resta lo que cuesta. Las diapositivas no lo calculan, así que aquí va con un ejemplo, en miles de euros:</p>
        \[ -100 + \frac{40}{1{,}069} + \frac{40}{1{,}069^2} + \frac{40}{1{,}069^3} \]
        <p>Sale <b>5.165 €</b>. La máquina paga a bancos y socios lo que piden y aún sobran 5.165 € de hoy.</p>
        <table><thead><tr><th>Regla</th><th>Interesa si</th><th>Aquí</th></tr></thead><tbody><tr><td>VAN</td><td>Es mayor que 0</td><td>5.165 €</td></tr><tr><td>TIR</td><td>Es mayor que el CMPC</td><td>9,70 % frente a 6,9 %</td></tr></tbody></table>
        <p>Los intereses no se restan de los 40.000 €. Ya están dentro del CMPC, y se contarían dos veces.</p>
        <h3>Si los cobros no acaban nunca</h3>
        <p>Vale la fórmula de las acciones del Tema 5: primer cobro / (tasa − crecimiento). Un canon de 6.000 € al año que crece un 2 %, con una tasa del 8 %, vale 6.000 / 0,06 = <b>100.000 €</b>.</p>`,
        confusion: 'Un VAN de cero no significa que no se gane nada. Significa que se gana justo lo que exigen bancos y socios.',
        comprueba: [
          M(c(35), 'Una inversión de 50.000 € da 30.000 € cada uno de los dos años siguientes. El CMPC es del 8 %. ¿Cuál es su VAN?', 3497.94, '€', () => va([30000, 30000], 0.08) - 50000, '30.000 / 1,08 + 30.000 / 1,08² = 53.497,94 €. Menos 50.000 €: 3.497,94 €.', { tolAbs: 10 }),
          O(c(36), 'Un proyecto tiene una TIR del 7,5 %. La empresa tiene un CMPC del 9 % y puede pagarlo entero con un préstamo al 5 %. ¿Lo hace?', 'No: no llega al CMPC', [['Sí: rinde más que el préstamo', 'El préstamo es solo una parte de la financiación de la empresa. Usarlo aquí gasta la capacidad de endeudarse en otro proyecto.'], ['Sí: la TIR es positiva', 'Tiene que superar lo que cuesta el dinero, no el cero.'], ['No se puede saber sin el VAN', 'Con una inversión y después cobros, TIR menor que CMPC ya implica VAN negativo.']], 'El listón es el coste medio, no el de la última fuente usada.')] },
      { id: 't6-decidir-paso-2', titulo: 'Cada proyecto, según su riesgo', montar: DF6.riesgoP, html: r`
        <p>El CMPC de una empresa mide el riesgo de <b>lo que ya hace</b>. Si el proyecto es distinto, no sirve.</p>
        <p>Una eléctrica con un CMPC del 6 % estudia lanzar una aplicación móvil que rendiría un 9 %. Con su CMPC parece buena idea. Pero las empresas de aplicaciones, con mucho más riesgo, se financian al 13 %. Con esa vara, el proyecto no llega.</p>
        <table><thead><tr><th>Si usas siempre el CMPC de la empresa</th><th>Pasa que</th></tr></thead><tbody><tr><td>Con proyectos más arriesgados</td><td>Aceptas algunos malos</td></tr><tr><td>Con proyectos más seguros</td><td>Rechazas algunos buenos</td></tr></tbody></table>
        <p>Lo que se hace es buscar empresas dedicadas a ese negocio y usar su riesgo: su beta y su coste. Esta parte amplía las diapositivas, que solo dicen que la tasa depende del riesgo del negocio.</p>`,
        confusion: 'El riesgo que cuenta es el del proyecto, no el de la empresa que lo hace. Una empresa sólida puede tener proyectos muy arriesgados.',
        comprueba: [
          O(c(37), 'Una discográfica con un CMPC del 14 % puede comprar un edificio alquilado al Estado que rinde un 8 %. Los edificios así se financian al 5 %. ¿Interesa?', 'Sí: rinde más de lo que pide su riesgo', [['No: rinde menos que su CMPC', 'Ese 14 % es para el negocio de la música, mucho más arriesgado.'], ['No: solo debe invertir en música', 'La regla financiera compara rentabilidad y riesgo.'], ['Da igual: 14 − 8 es menos que 8', 'Esa resta no significa nada.']], 'Para un alquiler seguro, el listón es el 5 %. Rinde un 8 %.'),
          O(c(38), 'Una empresa usa la misma tasa para todos sus proyectos, sean cuales sean. ¿Qué acabará pasando?', 'Hará demasiados proyectos arriesgados', [['Hará demasiados proyectos seguros', 'Los seguros rinden poco y no pasarán el listón común.'], ['Nada, si la tasa está bien calculada', 'Está bien para el riesgo medio, no para cada proyecto.'], ['Rechazará todos los proyectos', 'Los arriesgados prometen mucho y pasarán el listón.']], 'Los arriesgados superan un listón que les queda bajo. Los seguros no llegan a uno que les queda alto.')] },
      { id: 't6-decidir-paso-3', titulo: '¿Y si te equivocas en un dato?', montar: DF6.sensibilidad, html: r`
        <p>La beta, la prima de riesgo y el coste de la deuda son estimaciones. Por eso nunca se da un CMPC a secas: se repite la cuenta con datos mejores y peores. Eso es el <b>análisis de sensibilidad</b>.</p>
        <p>Con la fábrica de toldos, que tiene un 40 % de deuda, un 3 % sin riesgo y un impuesto del 25 %:</p>
        <table><thead><tr><th></th><th>Favorable</th><th>Base</th><th>Desfavorable</th></tr></thead><tbody><tr><td>Beta</td><td>1,0</td><td>1,2</td><td>1,4</td></tr><tr><td>Prima</td><td>4,5 %</td><td>5 %</td><td>5,5 %</td></tr><tr><td>Cc</td><td>7,5 %</td><td>9 %</td><td>10,7 %</td></tr><tr><td>Cd</td><td>4,5 %</td><td>5 %</td><td>5,5 %</td></tr><tr><td><b>CMPC</b></td><td><b>5,85 %</b></td><td><b>6,90 %</b></td><td><b>8,07 %</b></td></tr></tbody></table>
        <p>La máquina de antes rinde un 9,70 %: interesa en los tres casos, y la decisión es firme. Si rindiera un 7,5 %, dependería de quién haya acertado con la beta.</p>
        <p>También hay que mover los cobros. Con 40.000 € y un 6,9 % el VAN es positivo. Con 37.000 €, un 7,5 % menos, ya es de −2.723 €. En este proyecto importa más acertar con las ventas que con la beta.</p>`,
        confusion: 'Un VAN positivo por poco no es un sí. Es una señal de que hay que mirar mejor los datos.',
        comprueba: [
          O(c(39), 'El CMPC de una empresa va del 7 % al 9 %, según los datos. ¿Qué proyecto da más dudas?', 'Uno con una TIR del 8 %', [['Uno con una TIR del 12 %', 'Supera el listón en todos los casos.'], ['Uno con una TIR del 4 %', 'No llega en ningún caso.'], ['Uno con una TIR del 15 %', 'Queda muy por encima.']], 'Con un 7 % interesa y con un 9 % no. La decisión depende del dato.'),
          M(c(40), 'Rf del 3 %, prima del 6 %, un 50 % de deuda al 5 % y un impuesto del 25 %. ¿Cuánto sube el CMPC, en puntos, si la beta pasa de 1 a 1,5?', 1.5, '%', () => wacc(0.5, 5, 25, capm(3, 1.5, 6)) - wacc(0.5, 5, 25, capm(3, 1, 6)), 'Cc pasa de 9 % a 12 %: 3 puntos más. Pesa la mitad, así que el CMPC sube 1,5 puntos.')] },
      { id: 't6-decidir-paso-4', titulo: 'Todo junto: una fábrica de hornos', html: r`
        <p>Una fábrica de hornos de panadería estudia una línea de montaje de 3 millones de euros. Es su negocio de siempre. Sus datos, con un impuesto del 25 %:</p>
        <table><thead><tr><th>Dato</th><th></th></tr></thead><tbody><tr><td>Préstamos</td><td>6 M€ al 6 %</td></tr><tr><td>Proveedores</td><td>2 M€</td></tr><tr><td>Patrimonio neto contable</td><td>5 M€</td></tr><tr><td>Acciones</td><td>1,5 millones, a 6 €</td></tr><tr><td>Mercado</td><td>Rf 3,5 %, prima 6 %</td></tr><tr><td>Beta</td><td>1,3</td></tr></tbody></table>
        <p><b>Pesos.</b> Los proveedores no cuentan. Capital propio a mercado: 1,5 × 6 = 9 M€. Total: 15 M€. Deuda 40 %, capital 60 %.</p>
        <p><b>Costes.</b> Cc = 3,5 + 1,3 × 6 = 11,3 %. Cd después de impuestos = 6 × 0,75 = 4,5 %.</p>
        <p><b>Media.</b> CMPC = 0,4 × 4,5 + 0,6 × 11,3 = <b>8,58 %</b>.</p>
        <h3>¿La compra?</h3>
        <p>La línea dará 0,9 M€ tres años seguidos y 1,4 M€ el cuarto, con la venta de la maquinaria incluida.</p>
        ${GRAF.barras('VAN según lo que hagas, en miles de €', [['Con el CMPC, 8,58 %', 302.6, 'n'], ['Mal: con el 4,5 % de la deuda', 648.1, 'x'], ['CMPC y cobros un 10 % menores', -27.7, 'g']], { d: 1 })}
        <p><b>Decisión.</b> El VAN es de 302.600 € y la TIR, del 12,76 %: interesa. Pero si los cobros bajan un 10 %, deja de interesar. Antes de firmar, conviene asegurar parte de las ventas.</p>`,
        confusion: 'Una buena respuesta de examen no acaba en el número. Di si se acepta, con qué regla y qué dato podría cambiar la decisión.',
        comprueba: [
          M(c(41), 'La fábrica de hornos usa por error el patrimonio neto contable, 5 M€, en lugar de los 9 M€ de mercado. ¿Qué CMPC le sale?', 7.59, '%', () => wacc(6 / 11, 6, 25, 11.3), 'Deuda: 6 / 11 = 54,5 %. CMPC = 0,545 × 4,5 + 0,455 × 11,3 = 7,59 %. Un punto menos de lo real.'),
          O(c(42), '¿Por qué no se restan los intereses de los cobros de la línea?', 'Porque el CMPC ya incluye lo que cuesta la deuda', [['Porque la deuda es pequeña', 'No depende de su tamaño.'], ['Porque los intereses no son un gasto', 'Sí lo son, y ahorran impuesto.'], ['Porque los paga la máquina al final', 'Se pagan cada año, pero ya están contados en la tasa.']], 'Restarlos y además descontar con el CMPC sería contarlos dos veces.')] }] }],

  resumen: [
    'La estructura de capital es la mezcla de deuda, capital e híbridos. Se busca la que da más valor a la empresa.',
    'El banco cobra primero y una cantidad fija. Los socios, lo que queda. Por eso piden más.',
    'Coste de oportunidad: lo que darían otras inversiones de igual riesgo.',
    'La tasa depende del dinero que descuentas: Cc para los socios, Cd para el banco y CMPC para el de todos.',
    'CAPM: Cc = Rf + β · (Rm − Rf). El paréntesis es la prima de riesgo del mercado.',
    'La beta mide cuánto se mueve la acción con el mercado. La de una cartera es la media por dinero invertido.',
    'Cd = Rf + diferencial. Si hay bonos cotizando, su TIR. Dentro de la media, multiplicado por (1 − t).',
    'CMPC = Cd · (1 − t) · D / (D + C) + Cc · C / (D + C), con valor de mercado y solo deuda con coste.',
    'Más deuda no cambia el riesgo del negocio, pero sí el de los socios, que piden más.',
    'El punto óptimo es la mezcla con el CMPC más bajo. Pasado ese punto, suben los costes de las dos fuentes.',
    'Un proyecto interesa si su VAN es positivo o su TIR supera al CMPC, siempre que tenga el riesgo de la empresa.',
    'Repite la cuenta con datos mejores y peores antes de decidir.'],

  confusiones: [
    '<b>Interés del préstamo y tasa del VAN.</b> El primero es lo que cobra un banco. La segunda depende del riesgo del proyecto.',
    '<b>Rentabilidad del mercado y prima de riesgo.</b> La prima ya tiene restado Rf. No lo restes dos veces.',
    '<b>Cd antes y después de impuestos.</b> En la media entra después. Al despejar, vuelve a dividir entre (1 − t).',
    '<b>Valor contable y de mercado.</b> El capital propio es acciones por cotización, no el patrimonio neto ni el nominal.',
    '<b>Pasivo y deuda con coste.</b> Los proveedores y Hacienda no entran en el CMPC.',
    '<b>Cupón y TIR.</b> El coste de la deuda de hoy es la TIR.',
    '<b>Beta del negocio y beta de las acciones.</b> La deuda cambia la segunda, no la primera.',
    '<b>Modigliani y Miller y CMPC.</b> La primera fórmula no lleva impuestos. La segunda, sí.',
    '<b>CMPC de la empresa y del proyecto.</b> Solo coinciden si el proyecto tiene el riesgo del negocio de siempre.',
    '<b>Fuente barata y mejor mezcla.</b> La deuda es barata, pero usar demasiada encarece todo.'],

  definiciones: [
    ['Estructura de capital', 'Mezcla de deuda, capital e híbridos con la que se financia una empresa.'],
    ['Título híbrido', 'Título con rasgos de deuda y de capital, como un bono convertible.'],
    ['Coste de oportunidad', 'Rentabilidad que se deja de ganar en otra inversión de igual riesgo.'],
    ['Coste del capital propio (Cc o Ke)', 'Rentabilidad mínima que exigen los socios.'],
    ['Coste de la deuda (Cd o Kd)', 'Rentabilidad que piden hoy quienes prestan a la empresa.'],
    ['CAPM', 'Modelo que calcula la rentabilidad exigida como la de un activo sin riesgo más un premio según la beta.'],
    ['Activo sin riesgo (Rf)', 'Inversión con cobro casi seguro. Se suele usar la deuda pública.'],
    ['Prima de riesgo del mercado', 'Lo que se espera que rinda el mercado por encima del activo sin riesgo: Rm − Rf.'],
    ['Beta', 'Sensibilidad de una acción a los movimientos del mercado.'],
    ['Riesgo sistemático', 'El que afecta a todo el mercado y no desaparece al tener muchas acciones distintas.'],
    ['Diferencial o spread', 'Puntos que se suman al activo sin riesgo según la confianza en quien pide el dinero.'],
    ['Rating', 'Nota de una agencia sobre la capacidad de pagar la deuda.'],
    ['Escudo fiscal', 'Impuesto que se deja de pagar porque los intereses son un gasto.'],
    ['CMPC o WACC', 'Coste medio de la financiación, con cada fuente según su peso y la deuda después de impuestos.'],
    ['Punto óptimo', 'Mezcla de deuda y capital con el CMPC más bajo.'],
    ['Flujo de caja libre', 'Dinero que genera el negocio para bancos y socios, antes de repartirlo.'],
    ['VAN', 'Valor de hoy de los cobros de un proyecto menos lo que cuesta.'],
    ['Análisis de sensibilidad', 'Repetir una cuenta con otros datos para ver si cambia la decisión.']],

  tarjetas: [
    K(1, 't6-estructura', '¿Qué es la estructura de capital?', 'La mezcla de deuda, capital e híbridos con la que se financia una empresa.'),
    K(2, 't6-estructura', '¿Por qué la deuda cuesta menos que el capital propio?', 'Porque quien presta cobra antes y una cantidad fija. Además, los intereses ahorran impuesto.'),
    K(3, 't6-estructura', '¿Cuándo sube la deuda la rentabilidad de los socios?', 'Cuando cuesta menos de lo que rinden los activos.'),
    K(4, 't6-oportunidad', 'Define coste de oportunidad.', 'Lo que dejas de ganar en otra inversión de igual riesgo.'),
    K(5, 't6-oportunidad', '¿Qué tasa se usa con el flujo de caja libre?', 'El CMPC, porque ese dinero es de bancos y socios.'),
    K(6, 't6-oportunidad', '¿Con qué tasa se descuentan los dividendos?', 'Con el coste del capital propio, Cc o Ke.'),
    K(7, 't6-capm', 'Escribe la fórmula del CAPM.', 'Cc = Rf + β · (Rm − Rf).'),
    K(8, 't6-capm', '¿Qué significa una beta de 1,5?', 'Que, de media, la acción se mueve un 50 % más que el mercado, al subir y al bajar.'),
    K(9, 't6-capm', '¿Qué riesgo premia el CAPM?', 'Solo el sistemático, el que afecta a todo el mercado.'),
    K(10, 't6-capm', '¿Cómo se calcula la beta de una cartera?', 'Con la media de las betas, según el dinero puesto en cada acción.'),
    K(11, 't6-deuda', '¿De qué dos partes sale el coste de la deuda?', 'Del tipo sin riesgo y de un diferencial que depende de la nota de la empresa.'),
    K(12, 't6-deuda', '¿Cuál es la última nota con grado de inversión?', 'BBB− en S&P y Fitch. Baa3 en Moody’s.'),
    K(13, 't6-deuda', 'Una deuda cuesta un 8 % y el impuesto es del 25 %. ¿Qué pones en la media?', '8 × 0,75 = 6 %.'),
    K(14, 't6-cmpc', 'Escribe la fórmula del CMPC.', 'Cd · (1 − t) · D / (D + C) + Cc · C / (D + C).'),
    K(15, 't6-cmpc', '¿Qué valor del capital propio se usa en los pesos?', 'El de mercado: número de acciones por cotización.'),
    K(16, 't6-cmpc', '¿Qué parte del pasivo no entra en el CMPC?', 'La que no paga intereses, como proveedores y Hacienda.'),
    K(17, 't6-cmpc', '¿Entre qué dos valores queda siempre el CMPC?', 'Entre Cd · (1 − t) y Cc.'),
    K(18, 't6-optimo', '¿Qué dicen Modigliani y Miller en un mundo sin impuestos?', 'Que cambiar la mezcla no cambia el coste medio: los socios piden más por el mayor riesgo.'),
    K(19, 't6-optimo', 'Una empresa se endeuda más. ¿Qué beta cambia?', 'La de sus acciones. La de sus activos sigue igual.'),
    K(20, 't6-optimo', '¿Qué es el punto óptimo de endeudamiento?', 'La mezcla de deuda y capital con el CMPC más bajo.'),
    K(21, 't6-decidir', '¿Cuándo interesa un proyecto?', 'Si su VAN es mayor que 0 o, lo que suele ser igual, si su TIR supera al CMPC.'),
    K(22, 't6-decidir', '¿Cuándo no sirve el CMPC de la empresa para un proyecto?', 'Cuando el proyecto tiene un riesgo distinto al del negocio de siempre.'),
    K(23, 't6-decidir', '¿Por qué no se restan los intereses de los flujos de un proyecto?', 'Porque el coste de la deuda ya está en el CMPC. Se contaría dos veces.')],

  diferenciar: [
    { id: 'df-t6-d1', tipo: 'relacionar', titulo: 'Cada símbolo y su significado', pregunta: '¿Qué es cada uno?',
      pares: [['Rf', 'Rentabilidad de la deuda pública'], ['Rm − Rf', 'Prima de riesgo del mercado'], ['β', 'Cuánto se mueve la acción con el mercado'], ['Cd · (1 − t)', 'Coste de la deuda después de impuestos'], ['Cc', 'Lo que exigen los socios'], ['CMPC', 'Lo que cuesta de media todo el dinero']] },
    { id: 'df-t6-d2', tipo: 'clasificar', titulo: '¿Entra en los pesos del CMPC?', categorias: ['Sí, como deuda', 'Sí, como capital propio', 'No entra'],
      items: [
        ['Un préstamo bancario a ocho años', 0, 'Paga intereses.'],
        ['Lo que se debe a los proveedores', 2, 'No cobran intereses.'],
        ['Número de acciones por su cotización', 1, 'Es el valor de mercado del capital propio.'],
        ['Los bonos que emitió la empresa', 0, 'Son deuda con coste.'],
        ['El impuesto pendiente de pago', 2, 'Hacienda no cobra intereses si se paga a tiempo.'],
        ['Una póliza de crédito usada', 0, 'También es deuda con coste.'],
        ['Un anticipo de un cliente', 2, 'Se debe un producto, no dinero con intereses.'],
        ['El nominal de las acciones, si cotizan', 2, 'Se usa la cotización, no el nominal.']],
      tabla: '<table><tr><th></th><th>¿Entra?</th><th>Coste</th></tr><tr><td>Préstamos y bonos</td><td>Sí</td><td>Cd · (1 − t)</td></tr><tr><td>Acciones a mercado</td><td>Sí</td><td>Cc</td></tr><tr><td>Proveedores y Hacienda</td><td>No</td><td>Ninguno explícito</td></tr></table>' },
    { id: 'df-t6-d3', tipo: 'clasificar', titulo: '¿Qué hace el CMPC?', categorias: ['Sube', 'Baja', 'No cambia'],
      items: [
        ['Sube la beta de sus acciones', 0, 'Los socios exigen más.'],
        ['El Estado sube el impuesto de sociedades', 1, 'La deuda ahorra más impuesto. El beneficio también baja, pero eso no está en el CMPC.'],
        ['Una agencia le baja la nota', 0, 'La deuda cuesta más.'],
        ['Tarda más en pagar a sus proveedores', 2, 'No son deuda con coste.'],
        ['Con muy poca deuda, cambia algo de capital por préstamos', 1, 'Entra dinero más barato y el riesgo apenas cambia.'],
        ['Con muchísima deuda, pide aún más', 0, 'El riesgo encarece las dos fuentes.'],
        ['Baja la rentabilidad del activo sin riesgo, y las primas siguen igual', 1, 'Es la base de los dos costes.'],
        ['Cambia el nombre de la empresa', 2, 'No cambia ni el riesgo ni los pesos.']] },
    { id: 'df-t6-d4', tipo: 'relacionar', titulo: 'Cada dinero con su tasa', pregunta: '¿Con qué se descuenta?',
      pares: [['Los dividendos de una acción', 'Coste del capital propio'], ['Los cupones de un bono', 'TIR de bonos parecidos'], ['El flujo libre de una máquina de siempre', 'CMPC de la empresa'], ['El flujo libre de un negocio nuevo y distinto', 'CMPC de empresas de ese negocio'], ['Un cobro seguro del Estado', 'Rentabilidad del activo sin riesgo']] }],

  problemas: [
    P(1, 't6-capm', 1, 'Dos acciones y un mercado', '<p>El activo sin riesgo da un 2 % y se espera que el mercado rinda un 9 %. La beta de una cadena de farmacias es 0,6 y la de una constructora, 1,7.</p>', 'Calcula primero la prima del mercado.', [
      ['Prima de riesgo del mercado', 7, '%', () => 9 - 2], ['Coste del capital propio de las farmacias', 6.2, '%', () => capm(2, 0.6, 7)], ['Coste del capital propio de la constructora', 13.9, '%', () => capm(2, 1.7, 7)]],
      ['Prima: 9 − 2 = 7 %.', 'Farmacias: 2 + 0,6 × 7 = 6,2 %.', 'Constructora: 2 + 1,7 × 7 = 13,9 %. Se mueve mucho más con el mercado.']),
    P(2, 't6-capm', 3, 'Hallar la prima y el activo sin riesgo', '<p>En un mercado, una acción con beta 0,9 tiene un rendimiento esperado del 8,3 % y otra con beta 1,6, del 12,5 %.</p>', 'Escribe el CAPM de las dos y resta. Rf desaparece.', [
      ['Prima de riesgo', 6, '%', () => 4.2 / 0.7], ['Rentabilidad sin riesgo', 2.9, '%', () => 8.3 - 0.9 * 6], ['Rentabilidad esperada del mercado', 8.9, '%', () => 2.9 + 6]],
      ['12,5 − 8,3 = 4,2 y 1,6 − 0,9 = 0,7. Prima: 4,2 / 0,7 = 6 %.', 'Rf = 8,3 − 0,9 × 6 = 2,9 %.', 'Rm = Rf + prima = 8,9 %.']),
    P(3, 't6-cmpc', 2, 'El CMPC de un parque acuático', '<p>Un parque acuático cotizado tiene 4 millones de acciones a 20 €. Su nominal es de 2 € y su patrimonio neto contable, de 50 M€. Debe 45 M€ a bancos al 6,4 % y 9 M€ a proveedores. Su beta es 1,25, el activo sin riesgo da un 3 % y la prima del mercado es del 6 %. El impuesto es del 25 %.</p>', 'Dos datos sobran para los pesos y uno no debe entrar en la deuda.', [
      ['Capital propio a valor de mercado', 80, 'M€', () => 4 * 20], ['Peso de la deuda', 36, '%', () => 100 * 45 / 125], ['Coste del capital propio', 10.5, '%', () => capm(3, 1.25, 6)], ['CMPC', 8.45, '%', () => wacc(0.36, 6.4, 25, 10.5)]],
      ['Capital propio: 4 × 20 = 80 M€. Ni el nominal ni el valor contable.', 'Deuda con coste: 45 M€. Peso: 45 / 125 = 36 %. Los proveedores no cuentan.', 'Cc = 3 + 1,25 × 6 = 10,5 %.', 'CMPC = 0,36 × 6,4 × 0,75 + 0,64 × 10,5 = 1,728 + 6,72 = 8,45 %.']),
    P(4, 't6-cmpc', 3, 'El coste sale del bono', '<p>Una naviera tiene bonos de 1.000 € con un cupón anual del 6 % a los que les quedan tres años. Cotizan al 97,38 %. La deuda es el 35 % de su financiación. Los socios exigen un 13 % y el impuesto es del 25 %.</p>', 'El coste de la deuda es la TIR del bono. Prueba con un 7 %.', [
      ['Coste de la deuda antes de impuestos', 7, '%', () => tir(973.8, bono(1000, 0.06, 3))], ['Coste de la deuda después de impuestos', 5.25, '%', () => tir(973.8, bono(1000, 0.06, 3)) * 0.75], ['CMPC', 10.29, '%', () => wacc(0.35, tir(973.8, bono(1000, 0.06, 3)), 25, 13)]],
      ['973,80 = 60 / (1 + y) + 60 / (1 + y)² + 1.060 / (1 + y)³. Con y = 7 % sale 973,76 €: la TIR es del 7 %.', 'Después de impuestos: 7 × 0,75 = 5,25 %.', 'CMPC = 0,35 × 5,25 + 0,65 × 13 = 10,29 %.']),
    P(5, 't6-cmpc', 3, 'Del CMPC al precio de un bono', '<p>El CMPC de una papelera es del 9,45 %. La deuda pesa un 30 %. El resto son fondos propios, que cuestan un 12 %. El impuesto es del 25 %. Su deuda son bonos de 1.000 €, con un cupón anual del 3 % y cuatro años por delante.</p>', 'Despeja Cd antes de impuestos. Con ese tipo, descuenta los cobros del bono.', [
      ['Lo que aporta la deuda al CMPC', 1.05, '%', () => 9.45 - 0.7 * 12], ['Coste de la deuda antes de impuestos', 4.67, '%', () => 1.05 / 0.3 / 0.75], ['Precio de cada bono', 940.47, '€', () => va(bono(1000, 0.03, 4), 1.05 / 0.3 / 0.75 / 100), 1]],
      ['Capital propio: 0,7 × 12 = 8,4 %. La deuda aporta 9,45 − 8,4 = 1,05 %.', '1,05 = 0,30 × 0,75 × Cd. Cd = 4,67 %.', 'Tres cupones de 30 € y un último cobro de 1.030 €, al 4,67 %: 940,47 €. Cotiza por debajo de su nominal porque el cupón es menor que lo que pide el mercado.']),
    P(6, 't6-optimo', 2, 'Más deuda, mismos barcos', '<p>Una empresa de excursiones en barco tiene un 25 % de deuda con beta 0,1 y un 75 % de capital propio con beta 1,3. Sube la deuda al 45 % y su beta pasa a 0,25. El activo sin riesgo da un 3 % y la prima es del 5 %. No cuentes impuestos.</p>', 'La beta de los activos no cambia. Calcúlala con los datos de antes.', [
      ['Beta de los activos', 1, '', () => 0.25 * 0.1 + 0.75 * 1.3], ['Beta del capital propio con más deuda', 1.614, '', () => (1 - 0.45 * 0.25) / 0.55, 0.01], ['Coste del capital propio, antes', 9.5, '%', () => capm(3, 1.3, 5)], ['Coste del capital propio, después', 11.07, '%', () => capm(3, (1 - 0.45 * 0.25) / 0.55, 5)]],
      ['0,25 × 0,1 + 0,75 × 1,3 = 0,025 + 0,975 = 1.', '(1 − 0,45 × 0,25) / 0,55 = 0,8875 / 0,55 = 1,614.', 'Antes: 3 + 1,3 × 5 = 9,5 %.', 'Después: 3 + 1,614 × 5 = 11,07 %. El negocio no ha cambiado; el riesgo de los socios, sí.']),
    P(7, 't6-optimo', 3, 'Tres mezclas para elegir', '<p>Un banco y varios inversores dicen a una bodega cuánto pedirían según su deuda. Con un 20 %: deuda al 4 % y socios al 10 %. Con un 40 %: 5 % y 11 %. Con un 60 %: 8 % y 14,5 %. El impuesto es del 25 %.</p>', 'Calcula los tres CMPC y elige el menor.', [
      ['CMPC con un 20 % de deuda', 8.6, '%', () => wacc(0.2, 4, 25, 10)], ['CMPC con un 40 % de deuda', 8.1, '%', () => wacc(0.4, 5, 25, 11)], ['CMPC con un 60 % de deuda', 9.4, '%', () => wacc(0.6, 8, 25, 14.5)]],
      ['0,2 × 3 + 0,8 × 10 = 8,6 %.', '0,4 × 3,75 + 0,6 × 11 = 8,1 %.', '0,6 × 6 + 0,4 × 14,5 = 9,4 %.', 'De las tres, la mejor es la del 40 %. Con un 60 % el riesgo encarece tanto las dos fuentes que la media sube.']),
    P(8, 't6-decidir', 3, 'Una granja de setas', '<p>Una granja de setas estudia una nave de 240.000 €. Dará 70.000 € al año durante cuatro años, después de impuestos, y el último año, además, 20.000 € por venderla. La empresa tiene un 50 % de deuda al 7 %, socios que exigen un 12 % y un impuesto del 25 %.</p>', 'Primero el CMPC. En el último año cobra 90.000 €.', [
      ['CMPC', 8.63, '%', () => wacc(0.5, 7, 25, 12)], ['VAN', 3025, '€', () => va([70000, 70000, 70000, 90000], wacc(0.5, 7, 25, 12) / 100) - 240000, 150], ['TIR', 9.17, '%', () => tir(240000, [70000, 70000, 70000, 90000])], ['VAN si los cobros anuales son de 65.000 €', -13308, '€', () => va([65000, 65000, 65000, 85000], wacc(0.5, 7, 25, 12) / 100) - 240000, 150]],
      ['CMPC = 0,5 × 5,25 + 0,5 × 12 = 8,625 %.', 'Se descuentan los cuatro cobros al 8,625 % y se restan 240.000 €.', 'La TIR supera por poco al CMPC, así que el VAN es positivo por poco.', 'Con 5.000 € menos al año el VAN ya es negativo. La decisión es frágil.']),
    P(9, 't6-decidir', 3, 'Una concesión sin final', '<p>Una empresa puede comprar por 500.000 € los derechos de una pequeña central hidráulica. Dará 36.000 € el primer año, después de impuestos, y crecerá un 1,5 % cada año para siempre. Se financia con un 40 % de deuda al 5 % y el resto son fondos propios. El impuesto es del 25 %.</p>', 'Iguala el precio con el primer cobro entre (tasa − g) para hallar la tasa límite.', [
      ['Lo que rinde el proyecto', 8.7, '%', () => 100 * 36000 / 500000 + 1.5], ['Coste de la deuda después de impuestos', 3.75, '%', () => 5 * 0.75], ['Lo máximo que pueden exigir los socios', 12, '%', () => (8.7 - 0.4 * 3.75) / 0.6]],
      ['500.000 = 36.000 / (r − 0,015). r = 7,2 % + 1,5 % = 8,7 %.', 'La deuda cuesta 3,75 % y aporta 0,4 × 3,75 = 1,5 %.', 'Quedan 7,2 % para el 60 % del dinero: 7,2 / 0,6 = 12 %. Si los socios exigen más, no interesa.'])],

  preguntas: [
    Q('t6-estructura', 1, 1, O('df-t6-q1', '¿Qué es la estructura de capital de una empresa?', 'La mezcla de deuda y fondos propios que la financia', [['El reparto de las acciones entre los socios', 'Eso es su accionariado.'], ['La lista de sus activos fijos', 'Eso está al otro lado del balance.'], ['El capital social dividido en acciones', 'Es solo una parte de los fondos propios.']], 'Incluye también los títulos híbridos.')),
    Q('t6-estructura', 2, 2, O('df-t6-q2', '¿Cuál es un título híbrido?', 'Un bono que se puede cambiar por acciones', [['Una letra de cambio', 'Es un medio de cobro.'], ['Una acción ordinaria', 'Es capital puro.'], ['Un préstamo con garantía hipotecaria', 'Es deuda, aunque tenga garantía.']], 'Empieza como deuda y puede acabar como capital.')),
    Q('t6-estructura', 3, 2, O('df-t6-q3', 'Dos hoteles iguales. Uno no tiene deuda y el otro, mucha. Llega un año muy malo. ¿Qué esperas?', 'La ROE del endeudado cae más', [['La ROE del que no debe nada cae más', 'No tiene pagos fijos que agranden la caída.'], ['Las dos caen lo mismo, porque el negocio es igual', 'El negocio sí, pero uno paga intereses pase lo que pase.'], ['El endeudado gana más, porque paga menos impuesto', 'Paga menos impuesto porque gana menos.']], 'Los intereses son fijos y se comen un beneficio que ya es pequeño.')),
    Q('t6-oportunidad', 1, 2, O('df-t6-q4', 'Una empresa usa solo dinero de los socios. ¿Cuánto le cuesta?', 'Lo que ganarían en otra inversión de igual riesgo', [['Nada: no paga intereses', 'Los socios renuncian a usar ese dinero en otra cosa.'], ['El dividendo que reparte', 'Puede no repartir nada y tener un coste alto.'], ['El interés medio de los bancos', 'Los socios arriesgan más que un banco.']], 'Es su coste de oportunidad.')),
    Q('t6-oportunidad', 1, 1, M('df-t6-q5', 'Dejas 20.000 € en tu negocio y ganas 900 €. Otras inversiones de igual riesgo dan un 7 %. ¿Cuánto dejas de ganar al año por no cambiarlo de sitio?', 500, '€', () => 20000 * 0.07 - 900, '20.000 × 7 % = 1.400 €. Menos los 900 € que ganas: 500 €.')),
    Q('t6-oportunidad', 2, 2, O('df-t6-q6', 'Un analista descuenta los dividendos de una empresa con el interés de su préstamo, un 4 %. ¿Qué error comete?', 'Usa una tasa muy baja y valora la acción de más', [['Usa una tasa muy alta y la valora de menos', 'El préstamo cuesta menos que el capital propio.'], ['Ninguno: es lo que paga la empresa', 'Lo paga al banco. Los dividendos son de los socios.'], ['Debería usar el CMPC', 'El CMPC es para el dinero de todos, no solo para el de los socios.']], 'Los dividendos tienen más riesgo que los intereses. Necesitan una tasa mayor, y con ella valen menos.')),
    Q('t6-capm', 1, 1, M('df-t6-q7', 'La deuda pública da un 3,2 %, la prima de riesgo del mercado es del 6 % y la beta de una acción es 1,1. ¿Qué rentabilidad se le exige?', 9.8, '%', () => capm(3.2, 1.1, 6), 'La prima ya viene restada: 3,2 + 1,1 × 6 = 9,8 %.')),
    Q('t6-capm', 1, 2, O('df-t6-q8', 'El mercado rinde un 10 % y el activo sin riesgo, un 4 %. Una acción tiene beta 0,5. ¿Qué se le exige?', '7 %', [['5 %', 'Es 0,5 × 10. Falta separar la parte sin riesgo.'], ['9 %', 'Es 4 + 0,5 × 10. Hay que multiplicar la prima, 6, y no el 10.'], ['3 %', 'Es solo el premio por el riesgo. Falta sumar el 4 %.']], '4 + 0,5 × (10 − 4) = 7 %.', { cuenta: () => capm(4, 0.5, 6) })),
    Q('t6-capm', 1, 2, O('df-t6-q9', '¿Qué rentabilidad se exige a una acción con beta 1?', 'La misma que se espera del mercado', [['La del activo sin riesgo', 'Eso pasa con beta 0.'], ['La prima de riesgo', 'Falta sumarle el activo sin riesgo.'], ['El doble que al mercado', 'Beta 1 significa que se mueve igual que él.']], 'Al sustituir, Rf se va: Rf + 1 × (Rm − Rf) = Rm.')),
    Q('t6-capm', 2, 2, O('df-t6-q10', 'Quieres que tu cartera sufra poco si cae la bolsa. ¿Qué buscas?', 'Acciones con beta menor que 1', [['Acciones con beta mayor que 1', 'Caerían más que el mercado.'], ['Acciones con beta igual a 1', 'Caerían como el mercado.'], ['Una sola acción que conozcas bien', 'Cargas además con los problemas de esa empresa.']], 'Se mueven menos que el mercado. A cambio, también subirán menos.')),
    Q('t6-capm', 3, 2, O('df-t6-q11', 'La beta de una empresa sale 0,8 con los datos de 60 días y 1,2 con los de 180. ¿Qué haces?', 'Miras varios periodos y pruebas la cuenta con varias betas', [['Usas la de 60 días, que siempre es la buena', 'Con pocos días cambia mucho.'], ['Descartas el CAPM, porque la beta debe ser fija', 'La beta cambia con el tiempo. Es lo normal.'], ['Sumas las dos', 'No tiene sentido. Como mucho, harías una media.']], 'La beta que importa es la futura. Las pasadas son pistas.')),
    Q('t6-capm', 1, 3, M('df-t6-q12', 'Compraste una acción por 40 €. Un año después has cobrado 1 € de dividendo y vale 43 €. ¿Qué rentabilidad has tenido?', 10, '%', () => 100 * (43 + 1 - 40) / 40, '43 / 40 − 1 = 7,5 % por el precio. 1 / 40 = 2,5 % por el dividendo. Total: 10 %.')),
    Q('t6-deuda', 1, 2, O('df-t6-q13', '¿Por qué dos empresas pagan intereses distintos el mismo día y al mismo plazo?', 'Porque no tienen el mismo riesgo de no pagar', [['Porque tienen un impuesto distinto', 'El impuesto cambia lo que les cuesta, no lo que les cobran.'], ['Porque el activo sin riesgo es distinto para cada una', 'Es el mismo para todas.'], ['Porque una tiene más activos', 'El tamaño ayuda, pero lo que se paga es el riesgo.']], 'El tipo sin riesgo es el mismo para las dos. Cambia el diferencial.')),
    Q('t6-deuda', 2, 2, O('df-t6-q14', 'Dos empresas pagan un 6 % por su deuda. A tiene un impuesto del 25 % y B está en pérdidas. ¿A quién le sale más cara?', 'A B: este año no ahorra impuesto', [['A A: paga más impuesto', 'Justo por eso la deuda le ahorra dinero.'], ['A las dos igual', 'Pagan lo mismo al banco, pero A recupera una parte.'], ['No se puede saber', 'Sin beneficios no hay impuesto que ahorrar.']], 'A paga 4,5 % después de impuestos. B, el 6 % completo.')),
    Q('t6-deuda', 3, 3, O('df-t6-q15', 'Una empresa emitió bonos al 3 % hace años. Hoy rinden un 7 % en el mercado. ¿Qué coste usa para estudiar un proyecto nuevo?', '7 %, antes de impuestos', [['3 %, que es lo que paga', 'Es lo pactado entonces. El dinero nuevo le costaría un 7 %.'], ['5 %, la media', 'El mercado de hoy no hace medias con el pasado.'], ['10 %, la suma', 'No se suman: son dos momentos distintos.']], 'Para decidir hoy vale el coste de hoy: la TIR.')),
    Q('t6-cmpc', 1, 1, M('df-t6-q16', 'Un 50 % de deuda al 4 %, un 50 % de capital propio al 10 % y un impuesto del 25 %. ¿Cuál es el CMPC?', 6.5, '%', () => wacc(0.5, 4, 25, 10), '0,5 × 4 × 0,75 + 0,5 × 10 = 1,5 + 5 = 6,5 %.')),
    Q('t6-cmpc', 1, 2, M('df-t6-q17', 'Una empresa se financia con un 30 % de deuda al 6 %, un 10 % de acciones preferentes al 8 % y un 60 % de ordinarias al 12 %. El impuesto es del 25 % y las preferentes no ahorran impuesto. ¿CMPC?', 9.35, '%', () => 0.3 * 4.5 + 0.1 * 8 + 0.6 * 12, '0,30 × 4,5 + 0,10 × 8 + 0,60 × 12 = 1,35 + 0,80 + 7,20 = 9,35 %.')),
    Q('t6-cmpc', 2, 2, O('df-t6-q18', 'La acción de una empresa se dobla en bolsa. No ha pedido ni devuelto deuda. ¿Qué pasa con los pesos del CMPC?', 'El capital propio pesa más', [['No cambian: el balance es el mismo', 'Los pesos se miden a valor de mercado.'], ['La deuda pesa más', 'Vale lo mismo que antes, y el capital propio, más.'], ['Pesan los dos el doble', 'Los pesos suman siempre 1.']], 'Número de acciones por cotización da ahora el doble.')),
    Q('t6-cmpc', 2, 2, M('df-t6-q19', 'Una empresa tiene 500.000 acciones de 10 € de nominal que cotizan a 18 €, y 3 M€ de deuda bancaria. ¿Qué peso tiene el capital propio?', 75, '%', () => 100 * 9 / 12, 'Capital propio: 500.000 × 18 = 9 M€. Total: 12 M€. Peso: 75 %.')),
    Q('t6-cmpc', 3, 3, M('df-t6-q20', 'El CMPC es del 8,8 %. La deuda, el 20 % de la financiación, cuesta un 5 %. Los socios piden un 10 %. ¿Qué impuesto paga la empresa?', 20, '%', () => 100 * (1 - (8.8 - 8) / (0.2 * 5)), 'El capital aporta 8 %. La deuda, 0,8 % = 0,2 × 5 × (1 − t). 1 − t = 0,80, y t = 20 %.')),
    Q('t6-optimo', 1, 3, M('df-t6-q21', 'Sin impuestos, una empresa tiene un 40 % de deuda al 5 % y un 60 % de capital propio al 15 %. ¿Qué rinden sus activos?', 11, '%', () => 0.4 * 5 + 0.6 * 15, '0,4 × 5 + 0,6 × 15 = 2 + 9 = 11 %.')),
    Q('t6-optimo', 2, 2, O('df-t6-q22', 'Al aumentar la deuda, ¿qué sube con seguridad si el negocio no cambia?', 'El riesgo de los socios', [['El riesgo del negocio', 'Depende de lo que vende, no de cómo se financia.'], ['El BAII', 'Se calcula antes de los intereses.'], ['El valor de la empresa', 'Hasta cierto punto puede subir. Con demasiada deuda, baja.']], 'El mismo riesgo recae sobre menos capital propio.')),
    Q('t6-optimo', 3, 2, O('df-t6-q23', 'Una empresa con nota AAA casi no tiene deuda. ¿Qué puedes decir de su CMPC?', 'Puede ser mayor que el de otra con algo más de deuda y nota A', [['Es el más bajo posible, porque su nota es la mejor', 'Su deuda es barata, pero apenas la usa.'], ['Es igual a lo que cuesta su deuda', 'Casi todo su dinero es capital propio, que cuesta más.'], ['No tiene CMPC, porque casi no tiene deuda', 'Lo tiene: se parece al coste del capital propio.']], 'Está lejos del punto óptimo por usar poca deuda.')),
    Q('t6-optimo', 3, 3, O('df-t6-q24', '¿Qué se cumple en el punto óptimo de endeudamiento?', 'El CMPC es el más bajo', [['La deuda es la más barata', 'Eso ocurre con muy poca deuda.'], ['La ROE es la más alta', 'La ROE puede seguir subiendo con más deuda y más riesgo.'], ['La empresa no paga impuesto', 'No tiene que ver con dejar de pagar.']], 'Con el dinero lo más barato posible, el negocio vale más.')),
    Q('t6-decidir', 1, 1, O('df-t6-q25', 'Un proyecto, con el riesgo de siempre, tiene una TIR del 11 %. El CMPC es del 9 %. ¿Qué haces?', 'Aceptarlo: rinde más de lo que cuesta el dinero', [['Rechazarlo: la TIR debe ser menor que el CMPC', 'Es al revés.'], ['Aceptarlo solo si se paga con deuda', 'La decisión no depende de cómo se pague.'], ['Rechazarlo: 2 puntos no compensan el riesgo', 'El riesgo ya está dentro del CMPC.']], 'Una TIR mayor que el CMPC da un VAN positivo.')),
    Q('t6-decidir', 1, 2, M('df-t6-q26', 'Una inversión de 80.000 € devuelve 45.000 € el primer año y 50.000 € el segundo. El CMPC es del 10 %. ¿Cuál es el VAN?', 2231.40, '€', () => va([45000, 50000], 0.1) - 80000, '45.000 / 1,1 + 50.000 / 1,1² = 40.909,09 + 41.322,31 = 82.231,40 €. Menos 80.000 €: 2.231,40 €.', { tolAbs: 10 })),
    Q('t6-decidir', 2, 3, O('df-t6-q27', 'Una cadena de supermercados quiere fabricar drones. ¿Qué tasa usa para descontar sus flujos?', 'La que corresponde a empresas que fabrican drones', [['El CMPC de la cadena', 'Mide el riesgo de vender comida.'], ['El interés del préstamo que pida', 'Es solo una de las fuentes.'], ['El activo sin riesgo', 'Los drones tienen mucho riesgo.']], 'La tasa sigue al riesgo del proyecto.')),
    Q('t6-decidir', 3, 2, O('df-t6-q28', '¿Para qué sirve un análisis de sensibilidad?', 'Para ver si la decisión cambia cuando cambia un dato', [['Para calcular la beta exacta', 'La beta seguirá siendo una estimación.'], ['Para que el VAN salga positivo', 'No es elegir los datos que convienen.'], ['Para no tener que calcular el CMPC', 'Al contrario: se calcula varias veces.']], 'Si la decisión aguanta los datos malos, es firme.')),
    Q('t6-decidir', 4, 3, O('df-t6-q29', 'Una empresa descuenta un proyecto con el coste de su deuda después de impuestos, en lugar del CMPC. ¿Qué pasa con el VAN?', 'Sale demasiado alto', [['Sale demasiado bajo', 'Una tasa menor da un valor de hoy mayor.'], ['Sale igual: es la misma empresa', 'Cambia la tasa y cambia el resultado.'], ['Sale siempre negativo', 'Una tasa baja lo hace más positivo.']], 'La tasa es menor que la que corresponde, y puede aceptar proyectos malos.'))].concat(DF_EXAMEN.t6)
});
})();
