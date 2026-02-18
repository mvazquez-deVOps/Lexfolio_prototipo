
import { LegalTemplate, TemplateCategory } from '../types';

export const TEMPLATES: LegalTemplate[] = [
  // ============================================================================================
  // MATERIA CIVIL
  // ============================================================================================
  
  {
    id: 'civ-promesa-compraventa',
    title: 'Contrato de Promesa de Compraventa Inmueble',
    description: 'Contrato preparatorio completo con garantía, pena convencional y plazos definidos para la escrituración.',
    category: TemplateCategory.CIVIL,
    systemInstruction: 'Actúa como Notario Público. Verifica datos registrales, la capacidad de las partes y el régimen matrimonial. Fundamento: Arts. 2243-2247 CCF.',
    content: `<h1>CONTRATO DE PROMESA DE COMPRAVENTA</h1>

<p>CONTRATO DE PROMESA DE COMPRAVENTA QUE CELEBRAN POR UNA PARTE EL SEÑOR <strong>[NOMBRE DEL PROMITENTE VENDEDOR]</strong> (EN LO SUCESIVO "EL PROMITENTE VENDEDOR"), Y POR LA OTRA PARTE EL SEÑOR <strong>[NOMBRE DEL PROMITENTE COMPRADOR]</strong> (EN LO SUCESIVO "EL PROMITENTE COMPRADOR"), AL TENOR DE LAS SIGUIENTES DECLARACIONES Y CLÁUSULAS:</p>

<h2>DECLARACIONES</h2>

<h3>I. DECLARA "EL PROMITENTE VENDEDOR":</h3>
<ol>
    <li>Ser persona física, de nacionalidad [NACIONALIDAD], mayor de edad, con capacidad legal suficiente para obligarse en los términos del presente instrumento.</li>
    <li>Que es legítimo y único propietario del inmueble ubicado en: <strong>[CALLE, NÚMERO, COLONIA, ALCALDÍA/MUNICIPIO, CÓDIGO POSTAL, ESTADO]</strong> (en adelante "EL INMUEBLE").</li>
    <li>Que acredita su propiedad mediante la Escritura Pública número <strong>[NÚMERO]</strong>, de fecha <strong>[FECHA]</strong>, otorgada ante la fe del Licenciado <strong>[NOMBRE NOTARIO]</strong>, Notario Público número [NO.] de [CIUDAD], inscrita en el Registro Público de la Propiedad y del Comercio bajo el Folio Real Electrónico <strong>[FOLIO]</strong>.</li>
    <li>Que "EL INMUEBLE" se encuentra libre de todo gravamen, limitación de dominio y al corriente en el pago del Impuesto Predial y derechos por servicio de agua, lo cual acreditará a la firma de la escritura definitiva.</li>
</ol>

<h3>II. DECLARA "EL PROMITENTE COMPRADOR":</h3>
<ol>
    <li>Ser persona física, de nacionalidad [NACIONALIDAD], mayor de edad, con plena capacidad jurídica y económica para celebrar el presente contrato.</li>
    <li>Que conoce "EL INMUEBLE" materia de este contrato, así como su estado físico y jurídico, manifestando su interés en adquirirlo en los términos aquí pactados.</li>
</ol>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. OBJETO.</strong> "EL PROMITENTE VENDEDOR" se obliga a vender a "EL PROMITENTE COMPRADOR", quien a su vez se obliga a adquirir, libre de todo gravamen y responsabilidad, "EL INMUEBLE" descrito en la Declaración I.2 de este instrumento, con todo cuanto de hecho y por derecho le corresponda.</p>

<p><strong>SEGUNDA. PRECIO.</strong> El precio pactado para la operación de compraventa futura es la cantidad de <strong>$[CANTIDAD] ([CANTIDAD CON LETRA] PESOS 00/100 M.N.)</strong>.</p>

<p><strong>TERCERA. FORMA DE PAGO.</strong> "EL PROMITENTE COMPRADOR" pagará el precio estipulado de la siguiente manera:</p>
<ol>
    <li>La cantidad de <strong>$[MONTO ANTICIPO]</strong> a la firma del presente contrato, sirviendo este documento como el recibo más eficaz que en derecho proceda.</li>
    <li>El remanente, es decir, la cantidad de <strong>$[MONTO RESTANTE]</strong>, se pagará precisamente el día de la firma de la Escritura Pública de Compraventa, mediante transferencia electrónica de fondos o cheque de caja certificado a favor de "EL PROMITENTE VENDEDOR".</li>
</ol>

<p><strong>CUARTA. ESCRITURACIÓN.</strong> Las partes acuerdan que la firma de la Escritura Pública de Compraventa se llevará a cabo a más tardar el día <strong>[FECHA LÍMITE]</strong>, ante la fe del Notario Público que designe "EL PROMITENTE COMPRADOR", quien correrá con todos los gastos, impuestos y honorarios derivados de la escrituración, a excepción del Impuesto Sobre la Renta (ISR) por enajenación, que corresponderá a "EL PROMITENTE VENDEDOR".</p>

<p><strong>QUINTA. ENTREGA DE LA POSESIÓN.</strong> "EL PROMITENTE VENDEDOR" se obliga a entregar la posesión física y material de "EL INMUEBLE" a "EL PROMITENTE COMPRADOR" el mismo día de la firma de la Escritura Pública, totalmente desocupado y sin adeudos de servicios.</p>

<p><strong>SEXTA. PENA CONVENCIONAL.</strong> Para el caso de que cualquiera de las partes incumpla con la obligación de firmar la escritura definitiva en el plazo pactado, o se desista de la operación por causas imputables a ella, deberá pagar a la contraparte, por concepto de pena convencional, la cantidad de <strong>$[MONTO PENA]</strong>.</p>
<ul>
    <li>Si el incumplimiento es de "EL PROMITENTE VENDEDOR", deberá devolver la suma recibida como anticipo más el monto de la pena convencional.</li>
    <li>Si el incumplimiento es de "EL PROMITENTE COMPRADOR", perderá la cantidad entregada como anticipo hasta por el monto de la pena convencional, devolviéndosele el excedente si lo hubiere, sin intereses.</li>
</ul>

<p><strong>SÉPTIMA. SANEAMIENTO.</strong> "EL PROMITENTE VENDEDOR" responderá del saneamiento para el caso de evicción y de los vicios ocultos, en los términos de la legislación civil vigente.</p>

<p><strong>OCTAVA. DOMICILIOS Y JURISDICCIÓN.</strong> Para todo lo relativo a la interpretación y cumplimiento del presente contrato, las partes señalan como sus domicilios los siguientes:</p>
<ul>
    <li>VENDEDOR: [DOMICILIO COMPLETO]</li>
    <li>COMPRADOR: [DOMICILIO COMPLETO]</li>
</ul>
<p>Asimismo, se someten expresamente a la jurisdicción y competencia de los Tribunales de <strong>[CIUDAD/ESTADO]</strong>, renunciando a cualquier otro fuero que pudiera corresponderles por razón de sus domicilios presentes o futuros.</p>

<p>LEÍDO QUE FUE EL PRESENTE CONTRATO Y ENTERADAS LAS PARTES DE SU ALCANCE Y FUERZA LEGAL, LO FIRMAN DE CONFORMIDAD EN [LUGAR], A LOS [DÍA] DÍAS DEL MES DE [MES] DE [AÑO].</p>

<br>
<table style="width:100%; border:none;">
<tr>
<td style="text-align:center; border:none;">______________________________<br><strong>EL PROMITENTE VENDEDOR</strong><br>[NOMBRE]</td>
<td style="text-align:center; border:none;">______________________________<br><strong>EL PROMITENTE COMPRADOR</strong><br>[NOMBRE]</td>
</tr>
<tr>
<td colspan="2" style="text-align:center; padding-top:40px; border:none;">______________________________<br><strong>TESTIGO</strong></td>
</tr>
</table>`
  },

  {
    id: 'civ-arrendamiento-casa',
    title: 'Contrato de Arrendamiento Casa Habitación',
    description: 'Contrato robusto para vivienda. Incluye cláusulas de Extinción de Dominio, Depósito y Fiador.',
    category: TemplateCategory.CIVIL,
    systemInstruction: 'Actúa como Abogado Inmobiliario. Protege al Arrendador contra la Ley de Extinción de Dominio. Verifica el Código Civil local del estado donde se ubica el inmueble.',
    content: `<h1>CONTRATO DE ARRENDAMIENTO DE CASA HABITACIÓN</h1>

<p>EN LA CIUDAD DE <strong>[CIUDAD]</strong>, A LOS <strong>[DÍA]</strong> DÍAS DEL MES DE <strong>[MES]</strong> DE <strong>[AÑO]</strong>, COMPARECEN PARA CELEBRAR EL PRESENTE CONTRATO DE ARRENDAMIENTO:</p>

<p>I. COMO "EL ARRENDADOR": <strong>[NOMBRE COMPLETO]</strong>.<br>
II. COMO "EL ARRENDATARIO": <strong>[NOMBRE COMPLETO]</strong>.<br>
III. COMO "EL FIADOR" (OBLIGADO SOLIDARIO): <strong>[NOMBRE COMPLETO]</strong>.</p>

<p>QUIENES SE SUJETAN A LAS SIGUIENTES DECLARACIONES Y CLÁUSULAS:</p>

<h2>DECLARACIONES</h2>
<ol>
    <li>Declara "EL ARRENDADOR" ser propietario del inmueble ubicado en: <strong>[DIRECCIÓN COMPLETA DEL INMUEBLE]</strong> (el "INMUEBLE"), y tener plena facultad para darlo en arrendamiento.</li>
    <li>Declara "EL ARRENDATARIO" tener capacidad legal y solvencia económica para obligarse en los términos de este contrato, y que conoce el "INMUEBLE", encontrándolo en condiciones adecuadas de habitabilidad.</li>
    <li>Declara "EL FIADOR" ser propietario del bien inmueble ubicado en [DIRECCIÓN PROPIEDAD EN GARANTÍA], señalando que dicha propiedad no tiene gravámenes y tiene capacidad para obligarse solidariamente.</li>
</ol>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. OBJETO Y USO.</strong> "EL ARRENDADOR" otorga en arrendamiento a "EL ARRENDATARIO" el uso y goce temporal del "INMUEBLE". "EL ARRENDATARIO" se obliga a destinar el "INMUEBLE" <strong>EXCLUSIVAMENTE PARA CASA HABITACIÓN</strong>, quedando estrictamente prohibido cambiar el destino, instalar oficinas, comercios, bodegas o subarrendar total o parcialmente el mismo.</p>

<p><strong>SEGUNDA. PRECIO DE LA RENTA.</strong> Las partes pactan como renta mensual la cantidad de <strong>$[CANTIDAD] ([CANTIDAD CON LETRA] PESOS 00/100 M.N.)</strong>. Dicha renta deberá pagarse por adelantado dentro de los primeros <strong>[NÚMERO]</strong> días de cada mes, mediante depósito o transferencia a la cuenta [NÚMERO DE CUENTA/CLABE] del Banco [BANCO] a nombre de "EL ARRENDADOR".</p>

<p><strong>TERCERA. VIGENCIA.</strong> La vigencia del presente contrato será de <strong>UN AÑO FORZOSO</strong> para ambas partes, iniciando el día [FECHA INICIO] y concluyendo el día [FECHA TÉRMINO]. Al término del plazo, "EL ARRENDATARIO" deberá desocupar y entregar el "INMUEBLE" salvo renovación por escrito.</p>

<p><strong>CUARTA. DEPÓSITO EN GARANTÍA.</strong> "EL ARRENDATARIO" entrega en este acto la cantidad de $[CANTIDAD] equivalente a un mes de renta, por concepto de depósito en garantía. Esta suma NO podrá aplicarse al pago de rentas y será devuelta 30 días después de desocupado el inmueble, siempre que no existan adeudos de servicios o daños al mismo.</p>

<p><strong>QUINTA. SERVICIOS Y MANTENIMIENTO.</strong> El pago de los servicios de energía eléctrica, agua, gas, internet, cuotas de mantenimiento condominal y cualquier otro, será por cuenta exclusiva de "EL ARRENDATARIO". "EL ARRENDATARIO" será responsable de las reparaciones locativas menores (daños por uso cotidiano), mientras que las reparaciones estructurales corresponderán a "EL ARRENDADOR" siempre que se le notifique oportunamente.</p>

<p><strong>SEXTA. LEY DE EXTINCIÓN DE DOMINIO.</strong> "EL ARRENDATARIO" declara bajo protesta de decir verdad que los recursos con los que paga la renta son de procedencia lícita y que el "INMUEBLE" no será instrumento, objeto o producto de ningún delito. "EL ARRENDATARIO" libera a "EL ARRENDADOR" de toda responsabilidad penal o civil derivada de la comisión de delitos dentro del inmueble o por personas relacionadas con él, obligándose a sacar en paz y a salvo a "EL ARRENDADOR" y al "INMUEBLE" ante cualquier procedimiento de Extinción de Dominio.</p>

<p><strong>SÉPTIMA. FIADOR.</strong> "EL FIADOR" se constituye como obligado solidario de todas las obligaciones contraídas por "EL ARRENDATARIO" en este contrato, renunciando expresamente a los beneficios de orden y excusión establecidos en el Código Civil. Su obligación cesará únicamente cuando "EL ARRENDADOR" reciba el "INMUEBLE" a su entera satisfacción.</p>

<p><strong>OCTAVA. RESCISIÓN.</strong> Serán causas de rescisión automática del contrato sin necesidad de declaración judicial:
<br>a) La falta de pago de una o más rentas mensuales.
<br>b) El cambio de destino del inmueble.
<br>c) El subarrendamiento o cesión de derechos sin consentimiento.
<br>d) La realización de obras o modificaciones sin permiso escrito.
<br>e) Conductas ilícitas o que perturben la paz de los vecinos.</p>

<p><strong>NOVENA. JURISDICCIÓN.</strong> Para la interpretación y cumplimiento de este contrato, las partes se someten a las leyes y tribunales de <strong>[CIUDAD/ESTADO]</strong>.</p>

<p>SE FIRMA EL PRESENTE POR TRIPLICADO.</p>

<br>
<table style="width:100%; border:none;">
<tr>
<td style="text-align:center; border:none;">_________________________<br><strong>EL ARRENDADOR</strong></td>
<td style="text-align:center; border:none;">_________________________<br><strong>EL ARRENDATARIO</strong></td>
</tr>
<tr>
<td colspan="2" style="text-align:center; padding-top:40px; border:none;">_________________________<br><strong>EL FIADOR</strong></td>
</tr>
</table>`
  },

  {
    id: 'civ-mutuo-simple',
    title: 'Contrato de Mutuo con Interés y Garantía',
    description: 'Préstamo de dinero entre particulares. Define tasas de interés ordinario y moratorio, y forma de pago.',
    category: TemplateCategory.CIVIL,
    systemInstruction: 'Actúa como Abogado Civilista. Asegura que los intereses no sean usurarios (Art. 174 LGTOC / Criterios SCJN). Verifica si hay Pagaré anexo.',
    content: `<h1>CONTRATO DE MUTUO CON INTERÉS</h1>

<p>CONTRATO DE MUTUO CON INTERÉS QUE CELEBRAN, POR UNA PARTE EL C. <strong>[NOMBRE DEL MUTUANTE]</strong> (EL "MUTUANTE"), Y POR LA OTRA EL C. <strong>[NOMBRE DEL MUTUARIO]</strong> (EL "MUTUARIO").</p>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. EL PRÉSTAMO.</strong> "EL MUTUANTE" entrega en este acto a "EL MUTUARIO" la cantidad de <strong>$[CANTIDAD] ([CANTIDAD LETRA] PESOS 00/100 M.N.)</strong>, mediante [TRANSFERENCIA/CHEQUE/EFECTIVO], sirviendo este contrato como recibo de dicha suma.</p>

<p><strong>SEGUNDA. OBLIGACIÓN DE PAGO.</strong> "EL MUTUARIO" se obliga a devolver la suerte principal ("EL PRÉSTAMO") a más tardar el día <strong>[FECHA DE VENCIMIENTO]</strong>, en el domicilio de "EL MUTUANTE" ubicado en [DOMICILIO].</p>

<p><strong>TERCERA. INTERESES ORDINARIOS.</strong> Las partes pactan que la cantidad prestada devengará un interés ordinario del <strong>[PORCENTAJE]% mensual</strong>, pagadero mensualmente los días [DÍA] de cada mes.</p>

<p><strong>CUARTA. INTERESES MORATORIOS.</strong> En caso de que "EL MUTUARIO" no cubra puntualmente cualquier pago (capital o interés), pagará un interés moratorio del <strong>[PORCENTAJE]% mensual</strong> sobre saldos insolutos, calculado desde la fecha de incumplimiento hasta el pago total.</p>

<p><strong>QUINTA. GARANTÍA (PAGARÉ).</strong> Para garantizar el cumplimiento de las obligaciones de pago, "EL MUTUARIO" suscribe en este acto un <strong>PAGARÉ</strong> por el monto total del adeudo, el cual se anexa al presente contrato. Dicho pagaré se devolverá a "EL MUTUARIO" contra el pago total del adeudo.</p>

<p><strong>SEXTA. VENCIMIENTO ANTICIPADO.</strong> "EL MUTUANTE" podrá dar por vencido anticipadamente el plazo y exigir el pago total si: a) "EL MUTUARIO" deja de pagar un periodo de intereses; b) Se declara en insolvencia o concurso.</p>

<p><strong>SÉPTIMA. JURISDICCIÓN.</strong> Las partes se someten a los tribunales competentes de [CIUDAD], renunciando al fuero de sus domicilios presentes o futuros.</p>

<p>FIRMADO EN [LUGAR], EL [FECHA].</p>

<br>
<table style="width:100%; border:none;">
<tr>
<td style="text-align:center; border:none;">_________________________<br><strong>EL MUTUANTE</strong></td>
<td style="text-align:center; border:none;">_________________________<br><strong>EL MUTUARIO</strong></td>
</tr>
</table>`
  },

  {
    id: 'civ-comodato',
    title: 'Contrato de Comodato (Préstamo de Uso)',
    description: 'Préstamo gratuito de uso de bienes no fungibles (ej. prestar una casa o coche sin cobrar renta).',
    category: TemplateCategory.CIVIL,
    systemInstruction: 'Actúa como Abogado. Distingue claramente del arrendamiento: aquí NO hay pago. Es gratuito. Fundamento: Art. 2497 CCF.',
    content: `<h1>CONTRATO DE COMODATO</h1>

<p>CONTRATO DE COMODATO QUE CELEBRAN EL C. <strong>[NOMBRE COMODANTE]</strong> ("EL COMODANTE") Y EL C. <strong>[NOMBRE COMODATARIO]</strong> ("EL COMODATARIO").</p>

<h2>DECLARACIONES</h2>
<p>"EL COMODANTE" declara ser propietario de [DESCRIPCIÓN DEL BIEN MUEBLE O INMUEBLE] (el "BIEN"), y tener facultades para conceder su uso gratuito.</p>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. OBJETO.</strong> "EL COMODANTE" concede a "EL COMODATARIO", en forma <strong>GRATUITA</strong>, el uso del "BIEN" descrito en las declaraciones.</p>

<p><strong>SEGUNDA. USO AUTORIZADO.</strong> "EL COMODATARIO" se obliga a utilizar el "BIEN" exclusivamente para [USO ESPECÍFICO, EJ: VIVIENDA, TRANSPORTE PERSONAL], quedando prohibido darle un uso distinto o cederlo a terceros sin autorización.</p>

<p><strong>TERCERA. VIGENCIA.</strong> La duración del comodato será de [TIEMPO], contados a partir de la firma del presente. Sin embargo, "EL COMODANTE" podrá exigir la devolución del "BIEN" antes de terminar el plazo si le sobreviene una necesidad urgente de él, probando dicha circunstancia.</p>

<p><strong>CUARTA. CONSERVACIÓN Y GASTOS.</strong> "EL COMODATARIO" se obliga a conservar el "BIEN" con la máxima diligencia, siendo responsable de los gastos ordinarios necesarios para su uso y conservación (ej. gasolina, luz, limpieza). "EL COMODATARIO" responde de la pérdida del "BIEN" si lo emplea en uso distinto o por más tiempo del convenido, aun por caso fortuito.</p>

<p><strong>QUINTA. DEVOLUCIÓN.</strong> Al término del contrato, "EL COMODATARIO" deberá restituir el "BIEN" en el mismo estado en que lo recibió, salvo el deterioro normal por el uso.</p>

<p><strong>SEXTA. INEXISTENCIA DE DERECHOS REALES.</strong> Este contrato solo otorga el uso personal, no genera derechos reales ni antigüedad o posesión definitiva a favor de "EL COMODATARIO".</p>

<p>[FIRMAS]</p>`
  },

  {
    id: 'civ-servicios-profesionales',
    title: 'Contrato de Prestación de Servicios Profesionales',
    description: 'Contrato civil para contratar expertos (Consultores, Abogados, Arquitectos). Evita relación laboral.',
    category: TemplateCategory.CIVIL,
    systemInstruction: 'Vital: Cláusula de independencia laboral para evitar demandas ante la Junta de Conciliación/Tribunales Laborales. Define entregables claros.',
    content: `<h1>CONTRATO DE PRESTACIÓN DE SERVICIOS PROFESIONALES</h1>

<p>QUE CELEBRAN POR UNA PARTE <strong>[NOMBRE DEL CLIENTE/EMPRESA]</strong> ("EL CLIENTE") Y POR LA OTRA EL C. <strong>[NOMBRE DEL PROFESIONISTA]</strong> ("EL PROFESIONISTA").</p>

<h2>DECLARACIONES</h2>
<p>I. "EL CLIENTE" requiere servicios especializados en materia de [ÁREA].<br>
II. "EL PROFESIONISTA" cuenta con el Título Profesional número [NO.] y Cédula Profesional número [NO.], expedida por la SEP, y posee la experiencia necesaria.</p>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. OBJETO.</strong> "EL PROFESIONISTA" se obliga a prestar a "EL CLIENTE" sus servicios profesionales consistentes en:
<br>- [ACTIVIDAD 1]
<br>- [ACTIVIDAD 2]
<br>- [ENTREGABLE FINAL]</p>

<p><strong>SEGUNDA. HONORARIOS.</strong> "EL CLIENTE" pagará a "EL PROFESIONISTA" la cantidad de <strong>$[MONTO]</strong> más el Impuesto al Valor Agregado (IVA), menos las retenciones de ley (ISR/IVA) que procedan.</p>
<p>El pago se realizará contra entrega del Recibo de Honorarios (CFDI) correspondiente, los días [DÍA DE PAGO].</p>

<p><strong>TERCERA. VIGENCIA.</strong> La vigencia será del [FECHA INICIO] al [FECHA FIN].</p>

<p><strong>CUARTA. NATURALEZA CIVIL (NO LABORAL).</strong> Las partes reconocen expresamente que el presente contrato es de naturaleza <strong>CIVIL</strong>, regido por el Código Civil Federal, y no crea relación de trabajo, subordinación, ni dependencia económica. "EL PROFESIONISTA" prestará sus servicios con sus propios medios, herramientas y en sus propios horarios, no estando sujeto a la dirección de "EL CLIENTE". Por tanto, "EL CLIENTE" no asume responsabilidad alguna por prestaciones laborales (IMSS, INFONAVIT, Aguinaldo, etc.).</p>

<p><strong>QUINTA. CONFIDENCIALIDAD.</strong> "EL PROFESIONISTA" se obliga a guardar estricto secreto profesional respecto a la información de "EL CLIENTE" a la que tenga acceso, durante la vigencia del contrato y [AÑOS] años después.</p>

<p><strong>SEXTA. JURISDICCIÓN.</strong> Tribunales Civiles competentes en [CIUDAD].</p>

<p>[FIRMAS]</p>`
  },

  {
    id: 'civ-obra-precio-alzado',
    title: 'Contrato de Obra a Precio Alzado',
    description: 'Contrato para construcción o fabricación donde el contratista pone materiales y mano de obra por un precio fijo.',
    category: TemplateCategory.CIVIL,
    systemInstruction: 'Verifica especificaciones técnicas anexas. El precio alzado implica que el contratista asume el riesgo de costos.',
    content: `<h1>CONTRATO DE OBRA A PRECIO ALZADO</h1>

<p>ENTRE <strong>[NOMBRE DUEÑO]</strong> ("EL PROPIETARIO") Y <strong>[NOMBRE CONTRATISTA/CONSTRUCTORA]</strong> ("EL CONTRATISTA").</p>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. LA OBRA.</strong> "EL CONTRATISTA" se obliga a ejecutar hasta su total terminación la obra consistente en: <strong>[DESCRIPCIÓN DETALLADA DE LA OBRA O PROYECTO]</strong>, conforme a los planos, especificaciones y calendario que se anexan al presente contrato firmados por las partes.</p>

<p><strong>SEGUNDA. PRECIO ALZADO.</strong> El precio total y fijo por la ejecución de la obra es de <strong>$[CANTIDAD]</strong> más IVA. Este precio incluye materiales, mano de obra, herramienta, dirección técnica, licencias y utilidad de "EL CONTRATISTA". Las partes acuerdan que el precio es FIJO y no estará sujeto a escalatorias o ajustes por variación en los costos de insumos.</p>

<p><strong>TERCERA. FORMA DE PAGO.</strong>
<br>a) Anticipo del [PORCENTAJE]% para inicio de obra y compra de materiales.
<br>b) Estimaciones semanales/mensuales contra avance de obra.
<br>c) Finiquito del [PORCENTAJE]% a la entrega y aceptación de la obra.</p>

<p><strong>CUARTA. PLAZO DE EJECUCIÓN.</strong> "EL CONTRATISTA" se obliga a iniciar la obra el [FECHA] y a terminarla totalmente el [FECHA]. Se aplicará una pena convencional del [PORCENTAJE]% por cada día de retraso imputable a "EL CONTRATISTA".</p>

<p><strong>QUINTA. GARANTÍA DE VICIOS.</strong> "EL CONTRATISTA" garantiza la obra contra vicios ocultos, defectos de construcción y mala calidad de materiales por un periodo de [MESES/AÑOS] a partir de la entrega.</p>

<p><strong>SEXTA. RESPONSABILIDAD LABORAL.</strong> "EL CONTRATISTA" se constituye como único patrón de los trabajadores que emplee en la obra, liberando a "EL PROPIETARIO" de cualquier reclamación laboral o de seguridad social (IMSS).</p>

<p>[FIRMAS]</p>`
  },

  // ============================================================================================
  // MATERIA MERCANTIL
  // ============================================================================================

  {
    id: 'mer-demanda-ejecutivo',
    title: 'Demanda de Juicio Ejecutivo Mercantil (Pagaré)',
    description: 'Escrito inicial de demanda para el cobro judicial de un título de crédito. Incluye solicitud de embargo.',
    category: TemplateCategory.MERCANTIL,
    systemInstruction: 'Actúa como Abogado Litigante. Verifica requisitos del Art. 1391 Código de Comercio y 170 LGTOC. Asegura fundamentación precisa.',
    content: `<strong>ACTOR: [NOMBRE DEL ACTOR]</strong>
<br><strong>DEMANDADO: [NOMBRE DEL DEMANDADO]</strong>
<br><strong>JUICIO: EJECUTIVO MERCANTIL</strong>
<br><strong>ACCIÓN: CAMBIARIA DIRECTA</strong>
<br><strong>ESCRITO INICIAL</strong>

<p style="text-align: right;"><strong>C. JUEZ DE DISTRITO EN MATERIA MERCANTIL (O JUEZ DE PAZ/CUANTÍA MENOR) EN TURNO EN [CIUDAD, ESTADO].<br>PRESENTE.</strong></p>

<p><strong>[NOMBRE DEL ACTOR O ENDOSATARIO EN PROCURACIÓN]</strong>, promoviendo con el carácter de [CARÁCTER, EJ: ENDOSATARIO EN PROCURACIÓN] del señor [NOMBRE BENEFICIARIO ORIGINAL], personalidad que acredito con el endoso que calza el documento base de la acción, señalando como domicilio para oír y recibir toda clase de notificaciones el ubicado en [DOMICILIO PROCESAL], y autorizando para tales efectos a los Licenciados en Derecho [NOMBRES], ante Usted con el debido respeto comparezco y expongo:</p>

<p>Que por medio del presente escrito y en la <strong>VÍA EJECUTIVA MERCANTIL</strong>, vengo a demandar a <strong>[NOMBRE DEL DEMANDADO]</strong>, quien puede ser emplazado a juicio en el domicilio ubicado en [DOMICILIO DEL DEMANDADO], el pago y cumplimiento de las siguientes:</p>

<h3>PRESTACIONES</h3>

<p><strong>A)</strong> El pago de la cantidad de <strong>$[CANTIDAD] ([LETRA] PESOS 00/100 M.N.)</strong>, por concepto de <strong>SUERTE PRINCIPAL</strong>, derivada del pagaré que se anexa como documento base de la acción.</p>

<p><strong>B)</strong> El pago de los <strong>INTERESES MORATORIOS</strong> a razón del <strong>[TASA]% mensual</strong>, generados desde la fecha de vencimiento del título de crédito hasta la total solución del presente juicio.</p>

<p><strong>C)</strong> El pago de los GASTOS Y COSTAS que el presente juicio origine.</p>

<p>Fundo mi demanda en los siguientes hechos y consideraciones de derecho:</p>

<h3>HECHOS</h3>

<p><strong>1. SUSCRIPCIÓN.</strong> Con fecha <strong>[FECHA SUSCRIPCIÓN]</strong>, en la ciudad de [CIUDAD], el ahora demandado suscribió a favor de mi endosante un Título de Crédito de los denominados "PAGARÉ", por la cantidad de $[CANTIDAD], obligándose a pagarlo incondicionalmente.</p>

<p><strong>2. VENCIMIENTO.</strong> En el texto de dicho documento se pactó como fecha de vencimiento el día <strong>[FECHA VENCIMIENTO]</strong> y se estipuló un interés moratorio del [TASA]% mensual para el caso de incumplimiento.</p>

<p><strong>3. INCUMPLIMIENTO.</strong> Llegada la fecha de vencimiento, el título fue presentado para su cobro al demandado, quien se negó a realizar el pago, razón por la cual acudo a esta H. Autoridad demandando en la vía y forma propuestas.</p>

<h3>DERECHO</h3>

<p>I. FONDO. Es aplicable lo dispuesto por los artículos 1, 2, 3, 5, 23, 26, 29, 33, 35, 150, 151, 152, 170, 174 y demás relativos de la <strong>Ley General de Títulos y Operaciones de Crédito</strong>.</p>
<p>II. PROCEDIMIENTO. Rigen el procedimiento los artículos 1391 al 1414 y demás aplicables del <strong>Código de Comercio</strong>.</p>

<h3>PRUEBAS</h3>
<p>Ofrezco desde este momento las siguientes pruebas:</p>
<ol>
    <li><strong>LA DOCUMENTAL PRIVADA</strong>, consistente en el PAGARÉ original base de la acción.</li>
    <li><strong>LA INSTRUMENTAL DE ACTUACIONES</strong>, en todo lo que favorezca a mis intereses.</li>
    <li><strong>LA PRESUNCIONAL LEGAL Y HUMANA</strong>.</li>
</ol>

<h3>AUTO DE EXEQUENDO (PETICIÓN DE EMBARGO)</h3>
<p>Solicito a Su Señoría que, admitida la demanda, dicte auto de ejecución con efectos de mandamiento en forma, ordenando al C. Actuario que se constituya en el domicilio del demandado, le requiera el pago inmediato y, de no hacerlo, se le embarguen bienes suficientes para garantizar lo reclamado, depositándolos conforme a derecho.</p>

<p>Por lo expuesto, <strong>A USTED C. JUEZ, ATENTAMENTE PIDO:</strong></p>

<p><strong>ÚNICO.</strong> Tenerme por presentado con este escrito y documentos anexos, demandando en la Vía Ejecutiva Mercantil al señor [DEMANDADO], y dictar auto de ejecución en su contra.</p>

<p><strong>PROTESTO LO NECESARIO</strong></p>

<p>[CIUDAD, FECHA]</p>
<br>
<p>___________________________________<br><strong>[NOMBRE Y FIRMA DEL ABOGADO/ACTOR]</strong></p>`
  },

  {
    id: 'mer-comision-mercantil',
    title: 'Contrato de Comisión Mercantil',
    description: 'Mandato aplicado a actos concretos de comercio. El comisionista actúa por cuenta del comitente para vender o comprar.',
    category: TemplateCategory.MERCANTIL,
    systemInstruction: 'Actúa como Abogado Corporativo. Distingue de la agencia y la distribución. Define el cálculo de comisiones claramente.',
    content: `<h1>CONTRATO DE COMISIÓN MERCANTIL</h1>

<p>QUE CELEBRAN POR UNA PARTE LA EMPRESA <strong>[RAZÓN SOCIAL COMITENTE]</strong> ("EL COMITENTE") Y POR LA OTRA <strong>[NOMBRE COMISIONISTA]</strong> ("EL COMISIONISTA").</p>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. EL ENCARGO.</strong> "EL COMITENTE" confiere a "EL COMISIONISTA" la comisión mercantil para que este último, actuando en nombre propio pero por cuenta de "EL COMITENTE", realice la siguiente actividad comercial: <strong>[DESCRIBIR ACTIVIDAD: EJ. VENTA DE REFACCIONES, COBRANZA DE CARTERA, ETC.]</strong> en la zona de [ZONA GEOGRÁFICA].</p>

<p><strong>SEGUNDA. MERCANCÍA Y FONDOS.</strong> "EL COMITENTE" enviará a "EL COMISIONISTA" las mercancías objeto de la venta, o los fondos necesarios para la compra, según sea el caso. "EL COMISIONISTA" se obliga a conservar dichas mercancías en buen estado, siendo responsable de su custodia.</p>

<p><strong>TERCERA. PRECIO DE VENTA.</strong> "EL COMISIONISTA" deberá vender los productos estrictamente a los precios fijados en las listas oficiales proporcionadas por "EL COMITENTE", no estando autorizado a otorgar descuentos o créditos sin autorización escrita.</p>

<p><strong>CUARTA. LA COMISIÓN.</strong> Como remuneración única por sus servicios, "EL COMITENTE" pagará a "EL COMISIONISTA" una comisión del <strong>[PORCENTAJE]%</strong> sobre el valor neto de las ventas efectivamente cobradas (o de las operaciones realizadas).</p>

<p><strong>QUINTA. RENDICIÓN DE CUENTAS.</strong> "EL COMISIONISTA" deberá rendir un informe detallado de las ventas y cobranza de manera [SEMANAL/MENSUAL], y remitir los fondos cobrados a "EL COMITENTE" dentro de los [DÍAS] días siguientes a su recepción, descontando su comisión.</p>

<p><strong>SEXTA. INDEPENDENCIA.</strong> Las partes declaran que "EL COMISIONISTA" cuenta con elementos propios para realizar su actividad, por lo que este contrato es estrictamente MERCANTIL (Art. 273 Código de Comercio) y no genera relación laboral alguna.</p>

<p><strong>SÉPTIMA. VIGENCIA.</strong> Indefinida. Cualquiera de las partes puede darlo por terminado con aviso previo de 30 días, debiendo liquidar las operaciones pendientes.</p>

<p>[FIRMAS]</p>`
  },

  {
    id: 'mer-asociacion-participacion',
    title: 'Contrato de Asociación en Participación (A. en P.)',
    description: 'Contrato para unir esfuerzos en un negocio específico. Una parte aporta bienes/servicios (Asociado) y otra administra (Asociante) compartiendo utilidades.',
    category: TemplateCategory.MERCANTIL,
    systemInstruction: 'Atención: No crea una persona moral nueva, pero tiene efectos fiscales propios. El Asociante es el responsable frente a terceros.',
    content: `<h1>CONTRATO DE ASOCIACIÓN EN PARTICIPACIÓN</h1>

<p>QUE CELEBRAN <strong>[NOMBRE ASOCIANTE]</strong> ("EL ASOCIANTE") Y <strong>[NOMBRE ASOCIADO]</strong> ("EL ASOCIADO").</p>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. OBJETO.</strong> Las partes convienen en asociarse para realizar el negocio mercantil consistente en: <strong>[DESCRIPCIÓN DEL NEGOCIO O PROYECTO ESPECÍFICO]</strong>. "EL ASOCIANTE" será el encargado de la administración y operación del negocio frente a terceros.</p>

<p><strong>SEGUNDA. APORTACIONES.</strong>
<br>- "EL ASOCIANTE" aporta: [SU EXPERIENCIA, INFRAESTRUCTURA, LOCAL, ETC.]
<br>- "EL ASOCIADO" aporta: [CAPITAL POR $ CANTIDAD, O BIENES, O SERVICIOS].</p>

<p><strong>TERCERA. DISTRIBUCIÓN DE UTILIDADES Y PÉRDIDAS.</strong> Las utilidades o pérdidas que arroje el negocio se distribuirán de la siguiente manera:
<br>- ASOCIANTE: [PORCENTAJE]%
<br>- ASOCIADO: [PORCENTAJE]%
<br>Las pérdidas para "EL ASOCIADO" no podrán exceder el valor de su aportación.</p>

<p><strong>CUARTA. ADMINISTRACIÓN.</strong> La gestión del negocio corresponde exclusivamente a "EL ASOCIANTE", quien actuará en nombre propio. No existe relación jurídica entre los terceros y "EL ASOCIADO".</p>

<p><strong>QUINTA. VIGENCIA.</strong> El contrato durará hasta la conclusión del negocio objeto del mismo (o por X años).</p>

<p>Fundamento: Art. 252 Ley General de Sociedades Mercantiles.</p>

<p>[FIRMAS]</p>`
  },

  // ============================================================================================
  // NUEVOS FORMATOS MERCANTILES (MANUAL DE CONTRATOS CIVILES Y MERCANTILES)
  // ============================================================================================

  {
    id: 'mer-deposito-mercantil',
    title: 'Contrato de Depósito Mercantil',
    description: 'Contrato para la guarda y custodia de bienes o mercancías con fines comerciales. Establece retribución y responsabilidad.',
    category: TemplateCategory.MERCANTIL,
    systemInstruction: 'Verifica la onerosidad del depósito mercantil (Art. 332 CCom). Define claramente si el depósito es regular (devolución de la misma cosa) o irregular (devolución de cantidad equivalente).',
    content: `<h1>CONTRATO DE DEPÓSITO MERCANTIL</h1>

<p>EN LA CIUDAD DE [CIUDAD], SIENDO EL DÍA [DÍA] DEL MES DE [MES] DE [AÑO], CELEBRAN EL PRESENTE CONTRATO, POR UNA PARTE <strong>[NOMBRE DEL DEPOSITANTE]</strong> ("EL DEPOSITANTE") Y POR LA OTRA <strong>[NOMBRE DEL DEPOSITARIO]</strong> ("EL DEPOSITARIO").</p>

<h2>DECLARACIONES</h2>
<ol>
<li>"EL DEPOSITANTE" declara ser propietario de las mercancías descritas en el Anexo A de este contrato y requerir su guarda y custodia.</li>
<li>"EL DEPOSITARIO" declara contar con los almacenes e instalaciones adecuadas ubicadas en [DIRECCIÓN ALMACÉN] para prestar el servicio de depósito.</li>
</ol>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. OBJETO.</strong> "EL DEPOSITANTE" entrega a "EL DEPOSITARIO" las mercancías consistentes en: <strong>[DESCRIPCIÓN DE MERCANCÍAS: CANTIDAD, PESO, CALIDAD]</strong> (en adelante "LOS BIENES"), para su guarda y custodia.</p>

<p><strong>SEGUNDA. ONEROSIDAD.</strong> Las partes convienen que "EL DEPOSITANTE" pagará a "EL DEPOSITARIO" una retribución mensual de <strong>$[CANTIDAD]</strong> por concepto de almacenaje y custodia. El pago se realizará dentro de los primeros [DÍAS] días de cada mes.</p>

<p><strong>TERCERA. OBLIGACIONES DEL DEPOSITARIO.</strong> "EL DEPOSITARIO" se obliga a conservar "LOS BIENES" con la misma diligencia que acostumbra para sus propios negocios, respondiendo de los menoscabos, daños y perjuicios que sufran por su malicia o negligencia, conforme al artículo 335 del Código de Comercio.</p>

<p><strong>CUARTA. RESTITUCIÓN.</strong> "EL DEPOSITARIO" se obliga a restituir "LOS BIENES" a "EL DEPOSITANTE" en el momento que este lo solicite, previo pago de las retribuciones pendientes. La devolución se hará en el mismo lugar donde se recibieron.</p>

<p><strong>QUINTA. VIGENCIA.</strong> La duración del depósito será indefinida, pudiendo cualquiera de las partes darlo por terminado previo aviso de 30 días.</p>

<p><strong>SEXTA. SEGUROS.</strong> "EL DEPOSITANTE" manifiesta que "LOS BIENES" [SE ENCUENTRAN/NO SE ENCUENTRAN] asegurados. (En caso afirmativo, especificar póliza).</p>

<p>[FIRMAS]</p>`
  },

  {
    id: 'mer-prestamo-mercantil',
    title: 'Contrato de Préstamo Mercantil',
    description: 'Préstamo de dinero o títulos valor destinados a actos de comercio, presumiéndose el interés legal si no se pacta otro.',
    category: TemplateCategory.MERCANTIL,
    systemInstruction: 'Art. 358 Código de Comercio. Asegúrate de especificar el destino comercial del préstamo para darle carácter mercantil. Incluye intereses moratorios.',
    content: `<h1>CONTRATO DE PRÉSTAMO MERCANTIL</h1>

<p>QUE CELEBRAN <strong>[NOMBRE PRESTADOR]</strong> ("EL PRESTADOR") Y <strong>[NOMBRE PRESTATARIO]</strong> ("EL PRESTATARIO").</p>

<h2>DECLARACIONES</h2>
<p>I. "EL PRESTATARIO" declara ser comerciante y requerir el préstamo para destinarlo exclusivamente a actos de comercio relacionados con su giro de [GIRO COMERCIAL].</p>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. IMPORTE.</strong> "EL PRESTADOR" entrega en este acto a "EL PRESTATARIO" la cantidad de <strong>$[CANTIDAD]</strong>, mediante transferencia bancaria.</p>

<p><strong>SEGUNDA. DESTINO.</strong> "EL PRESTATARIO" se obliga a destinar la suma recibida exclusivamente para [FIN COMERCIAL ESPECÍFICO], lo cual confiere a este contrato el carácter de mercantil (Art. 358 CCom).</p>

<p><strong>TERCERA. INTERESES.</strong> El préstamo devengará un interés ordinario del <strong>[TASA]% anual</strong> sobre saldos insolutos.</p>

<p><strong>CUARTA. PAGO.</strong> El capital más los intereses devengados deberán pagarse el día [FECHA DE PAGO] en el domicilio de "EL PRESTADOR".</p>

<p><strong>QUINTA. MORA.</strong> En caso de incumplimiento, se generarán intereses moratorios al <strong>[TASA]% mensual</strong>, desde el día siguiente al vencimiento (Art. 362 CCom).</p>

<p>[FIRMAS]</p>`
  },

  {
    id: 'mer-compraventa-mercantil',
    title: 'Contrato de Compraventa Mercantil',
    description: 'Compraventa con propósito de especulación comercial. Ideal para proveedores y mayoristas.',
    category: TemplateCategory.MERCANTIL,
    systemInstruction: 'Distingue de la civil por el propósito de reventa o lucro (Art. 371 CCom). Establece claramente Incoterms si aplica, o lugar de entrega y riesgo.',
    content: `<h1>CONTRATO DE COMPRAVENTA MERCANTIL</h1>

<p>ENTRE <strong>[EMPRESA VENDEDORA]</strong> ("EL VENDEDOR") Y <strong>[EMPRESA COMPRADORA]</strong> ("EL COMPRADOR").</p>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. OBJETO.</strong> "EL VENDEDOR" vende a "EL COMPRADOR" las siguientes mercancías: <strong>[CANTIDAD Y DESCRIPCIÓN DE PRODUCTOS]</strong>, con el fin de que "EL COMPRADOR" las destine a su reventa o proceso productivo (especulación comercial).</p>

<p><strong>SEGUNDA. PRECIO.</strong> El precio total es de <strong>$[CANTIDAD]</strong> más IVA. "EL COMPRADOR" pagará el 50% como anticipo y el 50% contra entrega.</p>

<p><strong>TERCERA. ENTREGA.</strong> Las mercancías se entregarán el día [FECHA] en el almacén de "EL COMPRADOR" ubicado en [DOMICILIO]. Los gastos de envío corren por cuenta de [VENDEDOR/COMPRADOR].</p>

<p><strong>CUARTA. RIESGOS.</strong> Desde el momento en que las mercancías son puestas a disposición de "EL COMPRADOR", los riesgos de pérdida o deterioro corren por su cuenta (Art. 377 CCom).</p>

<p><strong>QUINTA. RECLAMACIONES.</strong> "EL COMPRADOR" tendrá un plazo de 5 días para reclamar faltas de cantidad o calidad evidentes, y de 30 días para vicios ocultos internos (Art. 383 CCom).</p>

<p>[FIRMAS]</p>`
  },

  {
    id: 'mer-permuta-mercantil',
    title: 'Contrato de Permuta Mercantil',
    description: 'Intercambio de bienes muebles con fin comercial (Trueque empresarial).',
    category: TemplateCategory.MERCANTIL,
    systemInstruction: 'Art. 388 CCom. Se aplican reglas de compraventa. Verificar valor equivalente de los bienes intercambiados.',
    content: `<h1>CONTRATO DE PERMUTA MERCANTIL</h1>

<p>CELEBRADO POR <strong>[EMPRESA A]</strong> Y <strong>[EMPRESA B]</strong>.</p>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. INTERCAMBIO.</strong> [EMPRESA A] transmite la propiedad de [BIEN 1: MAQUINARIA, VEHÍCULO, ETC.] con un valor comercial de $[VALOR]. A cambio, [EMPRESA B] transmite la propiedad de [BIEN 2: MATERIA PRIMA, MERCANCÍA] con valor de $[VALOR].</p>

<p><strong>SEGUNDA. DIFERENCIA.</strong> (Opcional) Al existir una diferencia de valor de $[DIFERENCIA], [LA PARTE QUE RECIBE MÁS VALOR] pagará dicha suma en efectivo a la otra parte.</p>

<p><strong>TERCERA. EVICCIÓN.</strong> Ambas partes responden por la evicción y vicios ocultos de los bienes que transmiten.</p>

<p><strong>CUARTA. GASTOS.</strong> Los gastos de traslado de cada bien correrán por cuenta de quien lo recibe (o según acuerden).</p>

<p>[FIRMAS]</p>`
  },

  {
    id: 'mer-cesion-credito',
    title: 'Cesión de Crédito Mercantil (No Endosable)',
    description: 'Transferencia de derechos de cobro (cartera, facturas) que no son títulos de crédito endosables.',
    category: TemplateCategory.MERCANTIL,
    systemInstruction: 'Art. 389 CCom. Requiere notificación judicial o ante notario/testigos al deudor para que surta efectos.',
    content: `<h1>CONTRATO DE CESIÓN DE DERECHOS DE CRÉDITO</h1>

<p>ENTRE <strong>[CEDENTE]</strong> ("EL CEDENTE") Y <strong>[CESIONARIO]</strong> ("EL CESIONARIO").</p>

<h2>DECLARACIONES</h2>
<p>"EL CEDENTE" es titular de un crédito mercantil en contra de [DEUDOR] por la cantidad de $[CANTIDAD], derivado de la factura/contrato No. [NUMERO].</p>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. CESIÓN.</strong> "EL CEDENTE" cede y transfiere a "EL CESIONARIO" todos los derechos de cobro sobre el crédito mencionado, sin reserva alguna.</p>

<p><strong>SEGUNDA. PRECIO.</strong> "EL CESIONARIO" paga a "EL CEDENTE" por esta cesión la cantidad de $[CANTIDAD] (generalmente inferior al valor nominal).</p>

<p><strong>TERCERA. RESPONSABILIDAD.</strong> "EL CEDENTE" garantiza la existencia y legitimidad del crédito, pero NO garantiza la solvencia del deudor (salvo pacto en contrario).</p>

<p><strong>CUARTA. NOTIFICACIÓN.</strong> "EL CESIONARIO" se obliga a notificar la cesión al DEUDOR ante dos testigos o fedatario público para que el pago se realice válidamente al nuevo acreedor.</p>

<p>[FIRMAS]</p>`
  },

  {
    id: 'mer-transporte-terrestre',
    title: 'Contrato de Transporte Terrestre de Mercancías',
    description: 'Regula el traslado de carga. Define responsabilidades del porteador, cargador y consignatario.',
    category: TemplateCategory.MERCANTIL,
    systemInstruction: 'Art. 576 CCom. Esencial definir si incluye seguro de carga. La Carta de Porte es el título legal del contrato.',
    content: `<h1>CONTRATO DE TRANSPORTE DE MERCANCÍAS</h1>

<p>QUE CELEBRAN <strong>[TRANSPORTISTA]</strong> ("EL PORTEADOR") Y <strong>[CLIENTE/EMPRESA]</strong> ("EL CARGADOR").</p>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. OBJETO.</strong> "EL PORTEADOR" se obliga a transportar las mercancías descritas en la Carta de Porte anexa, desde [ORIGEN] hasta [DESTINO], y entregarlas a [CONSIGNATARIO].</p>

<p><strong>SEGUNDA. PRECIO (FLETE).</strong> El precio del transporte será de <strong>$[CANTIDAD]</strong> más IVA, pagadero [AL CONTADO/A CRÉDITO].</p>

<p><strong>TERCERA. RESPONSABILIDAD.</strong> "EL PORTEADOR" es responsable de las pérdidas y averías de las mercancías desde que las recibe hasta que las entrega, salvo caso fortuito, fuerza mayor o vicio propio de las cosas (Art. 590 CCom).</p>

<p><strong>CUARTA. SEGURO.</strong> "EL CARGADOR" declara que la mercancía [ESTÁ/NO ESTÁ] asegurada. Si no lo está, libera de responsabilidad al porteador por robos con violencia.</p>

<p><strong>QUINTA. TIEMPO DE ENTREGA.</strong> La mercancía deberá entregarse en un plazo máximo de [HORAS/DÍAS]. Por cada día de retraso se aplicará una pena de $[CANTIDAD].</p>

<p>[FIRMAS]</p>`
  },

  {
    id: 'mer-suministro',
    title: 'Contrato de Suministro',
    description: 'Proveedor se obliga a entregas periódicas de bienes a cambio de un precio unitario. Común en industria.',
    category: TemplateCategory.MERCANTIL,
    systemInstruction: 'Diferente a la compraventa simple por su tracto sucesivo. Define volúmenes mínimos/máximos y revisión de precios.',
    content: `<h1>CONTRATO DE SUMINISTRO</h1>

<p>ENTRE <strong>[PROVEEDOR]</strong> ("EL SUMINISTRADOR") Y <strong>[CLIENTE]</strong> ("EL SUMINISTRADO").</p>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. OBJETO.</strong> "EL SUMINISTRADOR" se obliga a entregar periódicamente a "EL SUMINISTRADO" los productos: [DESCRIPCIÓN], durante la vigencia de este contrato.</p>

<p><strong>SEGUNDA. PEDIDOS Y PERIODICIDAD.</strong> Las entregas se realizarán [SEMANALMENTE/MENSUALMENTE] o bajo pedido con [DÍAS] días de anticipación. El volumen mínimo mensual será de [CANTIDAD].</p>

<p><strong>TERCERA. PRECIO.</strong> El precio unitario por producto será de $[PRECIO], sujeto a revisión trimestral en función del Índice Nacional de Precios al Productor (INPP).</p>

<p><strong>CUARTA. EXCLUSIVIDAD.</strong> (Opcional) "EL SUMINISTRADO" se obliga a adquirir estos productos exclusivamente de "EL SUMINISTRADOR".</p>

<p><strong>QUINTA. VIGENCIA.</strong> Un año forzoso, renovable automáticamente.</p>

<p>[FIRMAS]</p>`
  },

  {
    id: 'mer-agencia',
    title: 'Contrato de Agencia Mercantil',
    description: 'Un agente independiente promueve negocios por cuenta de un principal en una zona determinada.',
    category: TemplateCategory.MERCANTIL,
    systemInstruction: 'El Agente es independiente, no empleado. Promueve pero no necesariamente cierra la venta (salvo poder).',
    content: `<h1>CONTRATO DE AGENCIA MERCANTIL</h1>

<p>ENTRE <strong>[EMPRESA PRINCIPAL]</strong> ("LA EMPRESA") Y <strong>[AGENTE]</strong> ("EL AGENTE").</p>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. ENCARGO.</strong> "EL AGENTE" se obliga a promover y explotar los negocios de venta de los productos de "LA EMPRESA" en la zona de [TERRITORIO], actuando de manera independiente y estable.</p>

<p><strong>SEGUNDA. INDEPENDENCIA.</strong> "EL AGENTE" actuará con sus propios medios, personal y organización, sin estar subordinado laboralmente a "LA EMPRESA".</p>

<p><strong>TERCERA. EXCLUSIVIDAD.</strong> "LA EMPRESA" otorga a "EL AGENTE" la exclusividad en el territorio mencionado. "EL AGENTE" no podrá promover productos de la competencia.</p>

<p><strong>CUARTA. RETRIBUCIÓN.</strong> "LA EMPRESA" pagará a "EL AGENTE" una comisión del [PORCENTAJE]% sobre el importe neto de las operaciones concluidas gracias a su intervención.</p>

<p>[FIRMAS]</p>`
  },

  {
    id: 'mer-distribucion',
    title: 'Contrato de Distribución Mercantil',
    description: 'Distribuidor compra productos para revenderlos en una zona, asumiendo el riesgo comercial.',
    category: TemplateCategory.MERCANTIL,
    systemInstruction: 'Diferencia clave con agencia: el distribuidor COMPRA y revende (factura a su nombre).',
    content: `<h1>CONTRATO DE DISTRIBUCIÓN</h1>

<p>ENTRE <strong>[FABRICANTE]</strong> ("EL PROVEEDOR") Y <strong>[DISTRIBUIDOR]</strong> ("EL DISTRIBUIDOR").</p>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. DESIGNACIÓN.</strong> "EL PROVEEDOR" designa a "EL DISTRIBUIDOR" como distribuidor [EXCLUSIVO/NO EXCLUSIVO] de los productos [MARCA] en el territorio de [ZONA].</p>

<p><strong>SEGUNDA. COMPRAVENTA.</strong> "EL DISTRIBUIDOR" comprará los productos a "EL PROVEEDOR" con un descuento del [PORCENTAJE]% sobre la lista de precios oficial, para revenderlos a su propio riesgo y cuenta.</p>

<p><strong>TERCERA. STOCK MÍNIMO.</strong> "EL DISTRIBUIDOR" se obliga a mantener un inventario mínimo de [CANTIDAD] unidades para satisfacer la demanda.</p>

<p><strong>CUARTA. MARKETING.</strong> "EL DISTRIBUIDOR" se obliga a realizar publicidad local respetando la imagen corporativa de "EL PROVEEDOR".</p>

<p>[FIRMAS]</p>`
  },

  {
    id: 'mer-leasing',
    title: 'Contrato de Arrendamiento Financiero (Leasing)',
    description: 'Arrendador concede uso de bienes tangibles y arrendatario paga rentas, con opción de compra final.',
    category: TemplateCategory.MERCANTIL,
    systemInstruction: 'Fundamento: Art. 408 LGTOC. Debe incluir las 3 opciones terminales: compra, prórroga o venta a tercero.',
    content: `<h1>CONTRATO DE ARRENDAMIENTO FINANCIERO</h1>

<p>CELEBRADO POR <strong>[ARRENDADORA FINANCIERA]</strong> ("LA ARRENDADORA") Y <strong>[CLIENTE]</strong> ("LA ARRENDATARIA").</p>

<h2>CLÁUSULAS</h2>

<p><strong>PRIMERA. OBJETO.</strong> "LA ARRENDADORA" se obliga a adquirir y conceder el uso o goce temporal a "LA ARRENDATARIA" del siguiente bien: [DESCRIPCIÓN EQUIPO/MAQUINARIA/VEHÍCULO].</p>

<p><strong>SEGUNDA. PLAZO Y RENTAS.</strong> El plazo forzoso es de [MESES] meses. "LA ARRENDATARIA" pagará [NÚMERO] rentas mensuales de $[CANTIDAD].</p>

<p><strong>TERCERA. OPCIONES TERMINALES.</strong> Al concluir el plazo, "LA ARRENDATARIA" deberá elegir una de las siguientes opciones (Art. 410 LGTOC):
<br>a) Comprar el bien por el 1% de su valor original (valor residual).
<br>b) Prorrogar el plazo con una renta inferior.
<br>c) Participar en el precio de venta del bien a un tercero.</p>

<p><strong>CUARTA. MANTENIMIENTO Y SEGUROS.</strong> Todos los gastos de mantenimiento, reparaciones y seguros del bien corren por cuenta exclusiva de "LA ARRENDATARIA".</p>

<p>[FIRMAS]</p>`
  }
];
