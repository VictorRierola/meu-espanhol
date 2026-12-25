import { C2_READING_QUESTIONS } from "./c2.js";
// o[0] é a resposta certa (o motor embaralha). proof é um trecho literal do texto,
// que o app destaca depois da resposta; scripts/validate-content.mjs confere cada um.
export const READING_QUESTIONS = {
  "sala-espera": [
    {"q":"¿Por qué la primera persona no conoce todavía la clínica?","o":["Porque ha cambiado de seguro","Porque se ha mudado de ciudad","Porque el doctor es nuevo"],"proof":"me cambié de seguro hace poco"},
    {"q":"Según el diálogo, ¿por qué hay retraso ese día?","o":["Hay más gente de lo habitual","El doctor ha llegado tarde","Han cambiado el horario"],"proof":"hoy parece que hay más gente que de costumbre"},
    {"q":"¿Por qué la enfermera interrumpe la conversación?","o":["Para llamarla a la consulta","Para pedirle un documento","Para avisar de un retraso"],"proof":"dijo su nombre"},
  ],
  "partido-inolvidable": [
    {"q":"¿Cómo llegaba el equipo a ese partido?","o":["Sin ganar en toda la temporada","Como líder de la liga","Con una racha de victorias"],"proof":"llevaba toda la temporada sin ganar"},
    {"q":"¿Qué hizo especial a esa victoria?","o":["Ganaron al primero de la liga","Fue el primer partido del año","Se jugó en otro estadio"],"proof":"le ganaron nada menos que al líder"},
    {"q":"¿Qué cambió desde el primer minuto del partido?","o":["Corrían más y hablaban entre ellos","Cambiaron de entrenador","Jugaban solo a defender"],"proof":"corrían más, se comunicaban mejor"},
  ],
  "montana-fin-de-semana": [
    {"q":"¿Cómo reaccionaron los niños al llegar a la cabaña?","o":["Protestaron, pero luego disfrutaron","Se quejaron los tres días","No quisieron salir de la cabaña"],"proof":"al principio protestaron por no tener wifi, terminaron corriendo por el bosque"},
    {"q":"¿Qué hicieron por las noches en la cabaña?","o":["Jugaban a las cartas","Veían películas","Salían a caminar"],"proof":"cenaban junto a la chimenea y jugaban a las cartas"},
    {"q":"¿Qué hicieron el segundo día en la montaña?","o":["Subieron a pie hasta un mirador","Visitaron un pueblo cercano","Se quedaron todo el día en la cabaña"],"proof":"hicieron una ruta de senderismo hasta un mirador"},
  ],
  "leyenda-dorado": [
    {"q":"¿Qué hacía el cacique muisca durante la ceremonia?","o":["Lanzaba joyas a la laguna","Quemaba objetos de oro","Repartía oro entre su pueblo"],"proof":"lanzaba al agua joyas y objetos preciosos"},
    {"q":"Según el texto, ¿qué parte de la leyenda resultó ser cierta?","o":["La ceremonia del cacique","La existencia de la ciudad","El tesoro que hallaron los españoles"],"proof":"la ceremonia del cacique dorado sí fue real"},
    {"q":"¿Qué ocurrió con las expediciones que buscaron la ciudad de oro?","o":["Fracasaron todas","Encontraron la ciudad vacía","Volvieron cargadas de oro"],"proof":"Ninguna tuvo éxito, y muchos exploradores perdieron la vida"},
  ],
  "robots-emociones": [
    {"q":"Según los expertos, ¿qué diferencia hay entre reconocer y sentir una emoción?","o":["Reconocer es procesar datos, sin experiencia propia","No hay ninguna diferencia real entre las dos cosas","Solo los robots más modernos sienten de verdad"],"proof":"los robots simplemente procesan datos y responden según patrones aprendidos"},
    {"q":"¿Dónde se menciona que ya se usa esta tecnología?","o":["En hospitales y atención al cliente","Solo en investigación académica","En robots para el hogar"],"proof":"ya se usa en hospitales"},
    {"q":"¿Qué pregunta queda todavía sin respuesta según el texto?","o":["Si una máquina podrá sentir","Si los robots serán más baratos","Si sustituirán a los médicos"],"proof":"¿llegará algún día una máquina a sentir de verdad?"},
  ],
  "viajar-barato": [
    {"q":"¿Qué recomienda el texto sobre el alojamiento?","o":["Albergues o pisos compartidos","Hoteles alejados del centro","Dormir en el aeropuerto"],"proof":"Alojarse en albergues o en apartamentos compartidos suele ser mucho más barato que un hotel"},
    {"q":"¿Qué consejo da el texto sobre la comida?","o":["Comer donde come la gente local","Comer en las zonas turísticas","Llevar comida de casa"],"proof":"comer donde comen los habitantes del lugar"},
    {"q":"¿Qué ventaja tiene moverse en transporte público según el texto?","o":["Permite descubrir otros rincones","Es más rápido que el coche","Es gratis para los turistas"],"proof":"una forma estupenda de descubrir rincones que no aparecen en las guías turísticas"},
  ],
  "boda-inesperada": [
    {"q":"¿Qué problema surgió el día de la boda?","o":["Empezó a llover con fuerza","Se perdieron los anillos","Faltó comida para todos"],"proof":"empezó a llover con fuerza"},
    {"q":"¿Con qué se quedó la pareja después de todo?","o":["Con un recuerdo muy bonito","Con la boda cancelada","Enfadados con el organizador"],"proof":"terminó siendo, precisamente por eso, inolvidable"},
    {"q":"¿Qué hizo el organizador del evento cuando empezó a llover?","o":["Lo trasladó todo al interior","Canceló la ceremonia","Pidió a la gente que se fuera"],"proof":"movió en tiempo récord todas las sillas y la decoración al salón interior"},
  ],
  "teletrabajo-debate": [
    {"q":"¿Cuál es una ventaja del teletrabajo según el texto?","o":["Se ahorra tiempo de desplazamiento","El equipo es más creativo","Desaparece el estrés laboral"],"proof":"muchos trabajadores recuperan varias horas a la semana"},
    {"q":"¿Qué modelo han adoptado muchas empresas como solución intermedia?","o":["Combinar oficina y casa","Trabajar solo por las tardes","Volver siempre a la oficina"],"proof":"unos días en la oficina y otros en casa"},
    {"q":"¿Qué inconveniente del teletrabajo se menciona sobre la creatividad?","o":["Se pierden charlas informales de las que salen ideas","Hay demasiadas ideas y poco tiempo para probarlas","Cada persona usa programas diferentes"],"proof":"muchas buenas ideas surgen precisamente de conversaciones informales"},
  ],
  "cafeteria": [
    {"q":"¿Qué pide el cliente?","o":["Un café y un croissant","Un té y una tostada","Un zumo de naranja"],"proof":"Un café con leche, por favor. Y un croissant"},
    {"q":"¿Cuánto paga el cliente?","o":["3,50 €","5 €","2,50 €"],"proof":"Son tres euros con cincuenta"},
    {"q":"¿Dónde se sienta el cliente?","o":["Cerca de la ventana","Cerca de la puerta","En la barra"],"proof":"se sienta cerca de la ventana"},
  ],
  "direcciones": [
    {"q":"¿Cómo se llega a la estación según las indicaciones?","o":["Recto y, en el semáforo, a la izquierda","Recto y, en el semáforo, a la derecha","A la izquierda desde el principio"],"proof":"Siga todo recto por esta calle hasta el semáforo"},
    {"q":"¿Qué alternativa da la persona para llegar más rápido?","o":["Coger el autobús","Coger un taxi","Ir en metro"],"proof":"puede coger el autobús número doce"},
    {"q":"¿Qué número tiene el autobús?","o":["El número doce","El número dos","El número veinte"],"proof":"el autobús número doce"},
  ],
  "dia-oficina": [
    {"q":"¿Cómo va Marta al trabajo?","o":["En metro","En coche","Caminando"],"proof":"coge el metro todos los días"},
    {"q":"¿Qué suele hacer Marta antes de acostarse?","o":["Ver una serie","Salir con amigas","Ir al gimnasio"],"proof":"ve una serie durante un rato"},
    {"q":"¿Qué hace Marta a mediodía?","o":["Come con dos compañeras","Vuelve a casa a comer","Sigue trabajando"],"proof":"sale a comer con dos compañeras"},
  ],
  "mercado": [
    {"q":"¿Por qué Pedro prefiere el mercado al supermercado?","o":["Los productos son más frescos","Está más cerca de casa","Abre los domingos"],"proof":"los productos son más frescos y puede hablar con los vendedores"},
    {"q":"¿Qué compra Pedro en la pescadería?","o":["Medio kilo de merluza","Un kilo de salmón","Medio kilo de gambas"],"proof":"Hoy hay merluza fresca, así que pide medio kilo"},
    {"q":"¿Qué le cuenta el carnicero a Pedro?","o":["Que la carne va a subir","Que va a cerrar la tienda","Que no le queda pollo"],"proof":"va a subir un poco el precio de la carne"},
  ],
  "gato-perdido": [
    {"q":"¿Cómo se perdió Luna?","o":["Saltó la valla del jardín","Salió por una ventana","Se la llevó un vecino"],"proof":"saltó la valla y salió a explorar el barrio"},
    {"q":"¿Cómo la encontraron sus dueños?","o":["Gracias a un collar con teléfono","La vieron por la calle","Un vecino la reconoció"],"proof":"llevaba un collar con un teléfono"},
    {"q":"¿Qué hacía Luna mientras exploraba el barrio?","o":["Perseguía mariposas","Dormía en los jardines","Buscaba comida"],"proof":"perseguía mariposas y subía a los árboles"},
  ],
  "viaje-abuela": [
    {"q":"¿Por qué Rosa nunca había viajado a París antes?","o":["No tenía tiempo ni dinero","No le gustaba viajar","Le daba miedo volar"],"proof":"nunca le dejó tiempo ni dinero para hacer ese viaje"},
    {"q":"¿Quién organizó el viaje sorpresa?","o":["Sus nietos","Su marido","Una agencia de viajes"],"proof":"sus nietos decidieron organizarle una sorpresa"},
    {"q":"¿Qué visitaron Rosa y su nieta en París?","o":["El Louvre y la torre Eiffel","El palacio de Versalles","Un parque de atracciones"],"proof":"Visitaron el museo del Louvre"},
  ],
  "siesta": [
    {"q":"¿Todos los españoles duermen la siesta cada día?","o":["No, entre semana casi nadie tiene tiempo","Sí, es una costumbre diaria de todos","No, solo la duermen los niños"],"proof":"muy pocas personas tienen tiempo para hacerlo entre semana"},
    {"q":"¿Qué beneficio de la siesta mencionan los estudios científicos?","o":["Ayuda a concentrarse mejor","Ayuda a perder peso","Reduce el sueño por la noche"],"proof":"puede mejorar la concentración y el estado de ánimo"},
    {"q":"¿Cuánto suele durar una siesta típica según el texto?","o":["Entre quince y treinta minutos","Más de una hora","Toda la tarde"],"proof":"entre quince y treinta minutos"},
  ],
  "flamenco": [
    {"q":"¿De qué culturas nació el flamenco, según el texto?","o":["De la mezcla de varias culturas","Solo de la cultura gitana","De la cultura romana"],"proof":"la gitana, la árabe, la judía y la cristiana"},
    {"q":"¿Qué ocurrió con el flamenco en el año 2010?","o":["La Unesco lo reconoció como patrimonio","Se prohibió en algunos teatros","Se celebró el primer festival"],"proof":"la Unesco declaró el flamenco Patrimonio Cultural Inmaterial"},
    {"q":"¿Qué caracteriza al baile flamenco según el texto?","o":["El zapateado y el movimiento de los brazos","El uso de instrumentos electrónicos","Los saltos y las piruetas en el aire"],"proof":"se caracteriza por el zapateado"},
  ],
  "entrevista-trabajo": [
    {"q":"¿Cómo se preparó Diego para la entrevista?","o":["Preparó respuestas","Habló con un amigo","Confió en su experiencia"],"proof":"repasó su currículum y preparó respuestas"},
    {"q":"¿Cómo terminó la historia?","o":["Le dieron el trabajo","No lo eligieron","Rechazó la oferta"],"proof":"le ofrecían el puesto"},
    {"q":"¿Qué preguntó Diego al final de la entrevista?","o":["Sobre el equipo y el futuro en la empresa","Sobre el sueldo y las vacaciones","Nada, no tenía preguntas"],"proof":"preguntar sobre el equipo con el que trabajaría"},
  ],
  "vecino-ruidoso": [
    {"q":"¿Cuál era la causa real del ruido?","o":["La rampa del perro","Unas obras en casa","Una tubería rota"],"proof":"Le he puesto una rampa de madera y hace ese golpe cada vez que sube"},
    {"q":"¿Cómo terminó la relación entre Carla y su vecino?","o":["Se hicieron buenos amigos","Dejaron de hablarse","Carla se mudó de piso"],"proof":"se hicieron buenos amigos"},
    {"q":"¿Qué ofreció Carla a su vecino después de la explicación?","o":["Arreglar la rampa con él","Comprarle otra rampa","Cuidar del perro por la noche"],"proof":"le ofreció ayudarlo a arreglar la rampa"},
  ],
  "farmacia": [
    {"q":"¿Qué problema tiene el cliente?","o":["Dolor de cabeza","Dolor de estómago","Fiebre alta"],"proof":"tengo un dolor de cabeza terrible"},
    {"q":"¿Cada cuánto tiempo debe tomar el medicamento?","o":["Cada ocho horas","Cada cuatro horas","Una vez al día"],"proof":"Una pastilla cada ocho horas"},
    {"q":"¿Qué le recomienda la farmacéutica al cliente si el dolor continúa?","o":["Ir al médico","Tomar más pastillas","Volver a la farmacia"],"proof":"Si el dolor continúa mañana, sería mejor ir al médico"},
  ],
  "cumpleanos-sorpresa": [
    {"q":"¿Qué pensaba Elena que iba a hacer esa noche?","o":["Cenar con su novio","Quedarse en casa","Ir a una fiesta"],"proof":"solo saldrían a cenar los dos"},
    {"q":"¿Quién ayudó a organizar la sorpresa?","o":["Su novio","Sus padres","Un compañero de trabajo"],"proof":"con la ayuda de su novio"},
    {"q":"¿Cuánto duró la fiesta?","o":["Hasta la madrugada","Hasta la medianoche","Solo una hora"],"proof":"La fiesta duró hasta la madrugada"},
  ],
  "redes-sociales": [
    {"q":"¿Con qué relacionan varios estudios el uso excesivo de redes sociales?","o":["Con más ansiedad y peor sueño","Con un mejor rendimiento","Con una mayor creatividad"],"proof":"niveles más altos de ansiedad, problemas de sueño"},
    {"q":"¿Qué es la 'desconexión digital' según el texto?","o":["Pasar un tiempo sin móvil","Cambiar de red social","Borrar todas las cuentas"],"proof":"sin usar el móvil ni entrar en redes sociales"},
    {"q":"¿Qué paso pequeño recomiendan los expertos para empezar?","o":["Quitar las notificaciones","Borrar todas las redes","Comprar un móvil sin internet"],"proof":"desactivar las notificaciones"},
  ],
  "alquiler-piso": [
    {"q":"¿Por qué Sofía descartó el primer piso que visitó?","o":["Era demasiado caro","Estaba lejos del centro","No tenía balcón"],"proof":"el alquiler era demasiado alto para su presupuesto"},
    {"q":"¿Qué tuvo que presentar para firmar el contrato?","o":["Contrato, nómina y aval","Solo el pasaporte","Una carta de recomendación"],"proof":"su contrato de trabajo, una nómina y el aval de un familiar"},
    {"q":"Además del primer mes, ¿qué tuvo que pagar Sofía?","o":["Una fianza de dos meses","Un seguro del hogar","Una multa por retraso"],"proof":"una fianza equivalente a dos meses de alquiler"},
  ],
  "cuadro-desaparecido": [
    {"q":"¿Qué escondía el cuadro robado?","o":["Un mapa en la parte trasera","Dinero entre el lienzo y el marco","Una firma falsa"],"proof":"un mapa dibujado a mano"},
    {"q":"¿Quién resultó ser el responsable del robo?","o":["Un coleccionista","Un empleado del museo","La inspectora"],"proof":"El coleccionista confesó que solo quería el mapa"},
    {"q":"¿Cómo describían los empleados el valor del cuadro robado?","o":["Como una obra de poco valor","Como la joya del museo","Como una copia moderna"],"proof":"no tenía un gran valor económico"},
  ],
  "reserva-telefono": [
    {"q":"¿Para cuántas personas se hace la reserva?","o":["Cuatro personas","Dos personas","Seis personas"],"proof":"Para cuatro personas"},
    {"q":"¿A qué hora es la reserva?","o":["A las nueve","A las ocho","A las diez"],"proof":"a las nueve, si es posible"},
    {"q":"¿A nombre de quién se hace la reserva?","o":["Laura Gómez","María Gómez","Laura Pérez"],"proof":"A nombre de Laura Gómez"},
  ],
  "cambio-climatico": [
    {"q":"Según el artículo, ¿qué medida tiene mayor impacto ambiental?","o":["Reducir el consumo de carne","Reciclar el papel","Apagar las luces"],"proof":"Reducir el consumo de carne, aunque sea unos días a la semana, es una de las medidas con mayor impacto ambiental"},
    {"q":"¿Qué aclara el texto sobre las acciones individuales?","o":["Que ayudan, pero no bastan","Que son suficientes por sí solas","Que no tienen ningún efecto"],"proof":"estas medidas individuales no sustituyen la necesidad de políticas ambientales"},
    {"q":"¿Qué otras acciones sencillas propone el texto?","o":["Usar menos el coche y no tirar comida","Comprar ropa nueva de mejor calidad","Viajar más en avión y menos en tren"],"proof":"evitar el desperdicio de alimentos"},
  ],
  "futuro-trabajo-ia": [
    {"q":"¿En qué se diferencia esta ola de automatización de las anteriores, según el texto?","o":["Ya no se limita a tareas manuales","Afecta solo a tareas repetitivas","Avanza más despacio que antes"],"proof":"las herramientas actuales son capaces de redactar textos"},
    {"q":"¿Qué consenso menciona el texto sobre la educación?","o":["Priorizar el pensamiento crítico","Memorizar más contenidos","Mantener el sistema actual"],"proof":"priorizar habilidades como el pensamiento crítico"},
    {"q":"¿Qué mecanismo de protección social se menciona en el texto?","o":["La renta básica universal","El seguro de desempleo","La jubilación anticipada"],"proof":"como la renta básica universal"},
  ],
  "perdido-aeropuerto": [
    {"q":"¿Por qué llegó Andrés con poco tiempo?","o":["Había mucho tráfico","Se quedó dormido","Olvidó la maleta"],"proof":"Había mucho tráfico esa mañana"},
    {"q":"¿Qué le dijo la empleada del mostrador?","o":["Que se diera prisa","Que el vuelo estaba cancelado","Que esperara al siguiente"],"proof":"el vuelo ya estaba cerrando y que tenía que darse prisa"},
    {"q":"¿Cómo se sintió Andrés al subir al avión?","o":["Aliviado","Enfadado","Indiferente"],"proof":"muy aliviado de no haber perdido el vuelo"},
  ],
  "dieta-mediterranea": [
    {"q":"¿Qué alimentos son la base de la dieta mediterránea?","o":["Aceite, verduras y pescado","Carne roja y dulces","Arroz, pan y leche"],"proof":"aceite de oliva, verduras, frutas, legumbres y pescado"},
    {"q":"¿Con qué relacionan los estudios este tipo de alimentación?","o":["Con un corazón más sano","Con una pérdida rápida de peso","Con un sueño más profundo"],"proof":"un menor riesgo de enfermedades cardiovasculares"},
    {"q":"¿Qué otros hábitos incluye este estilo de vida, según el texto?","o":["Comer con otras personas","Comer deprisa","Dormir poco"],"proof":"comer en compañía, hacer ejercicio regularmente"},
  ],
  "primer-dia-universidad": [
    {"q":"¿Cómo se sentía Valentina al empezar el día?","o":["Muy nerviosa","Tranquila","Aburrida"],"proof":"Valentina se despertó muy nerviosa"},
    {"q":"¿Por qué llegó una hora antes al campus?","o":["Por miedo a perderse","Porque tenía una reunión","Porque vivía muy cerca"],"proof":"por miedo a perderse"},
    {"q":"¿Cómo terminó Valentina el día?","o":["Con una nueva amiga","Sin hablar con nadie","Con ganas de cambiar de universidad"],"proof":"ya eran amigas"},
  ],
  "energia-renovable": [
    {"q":"¿En qué tipo de energía ha crecido especialmente España?","o":["Solar y eólica","Nuclear e hidráulica","Carbón y petróleo"],"proof":"especialmente en energía solar y eólica"},
    {"q":"¿Por qué la energía solar es cada vez más competitiva?","o":["Porque producirla cuesta menos","Porque ya no depende del sol","Porque los combustibles se han acabado"],"proof":"la producción de energía solar se ha abaratado enormemente"},
    {"q":"¿Qué desafío menciona el texto para este sector?","o":["Modernizar la red y almacenar energía","Convencer a las comunidades autónomas","Reducir el número de empleos"],"proof":"modernizar las redes eléctricas"},
  ],
  "libreria-antigua": [
    {"q":"¿Por qué habían bajado las ventas?","o":["No podía competir en precios","Cerraba demasiados días","Se había mudado de local"],"proof":"ofrecían precios que él no podía igualar"},
    {"q":"¿Qué propuso la hija de Don Manuel?","o":["Organizar eventos","Vender el local","Subir los precios"],"proof":"le propuso organizar pequeños eventos"},
    {"q":"¿Qué logró la librería gracias a los cambios?","o":["Unir a la gente del barrio","Abrir una segunda tienda","Vender solo por internet"],"proof":"un punto de encuentro del barrio"},
  ],
  "conflicto-oficina": [
    {"q":"¿Por qué Julia dejó de hablarle a Marcos?","o":["Él presentó una idea de ella como propia","Él llegaba siempre tarde a las reuniones","Él criticó su trabajo ante el equipo"],"proof":"presentó una idea de ella como si fuera suya"},
    {"q":"¿Cómo reaccionó Marcos al enterarse del motivo?","o":["Pidió disculpas","Lo negó todo","No dijo nada"],"proof":"se disculpó de inmediato"},
    {"q":"¿Cómo se resolvió finalmente la situación?","o":["Él aclaró de quién era la idea","Ella cambió de departamento","Dejaron de trabajar juntos"],"proof":"aclarara públicamente de quién había sido la idea original"},
  ],
  "debate-modelo-hibrido": [
    {"q":"¿Cuál es la idea principal del artículo?","o":["Hay ventajas y desventajas, y surge un modelo mixto","El teletrabajo perjudica a todos y debería prohibirse","Todas las empresas deberían trabajar en remoto"],"proof":"conservar lo mejor de ambos mundos","skill":"idea-principal","x":"El texto presenta argumentos a favor y en contra, y concluye mencionando el modelo híbrido como respuesta a ambos."},
    {"q":"Según el texto, ¿por qué aumenta el aislamiento social con el teletrabajo?","o":["Falta la oficina como límite","Falta internet en muchas casas","Las empresas prohíben hablar"],"proof":"la oficina ya no marca ese límite físico","skill":"informacion-especifica","x":"El segundo párrafo indica que la dificultad de separar ambas vidas se debe a la ausencia de ese límite físico que antes daba la oficina."},
    {"q":"¿Qué se puede inferir sobre la postura del autor?","o":["Es equilibrada","Es totalmente favorable","Es totalmente contraria"],"proof":"Sin embargo, no todo son ventajas","skill":"inferencia","x":"El autor expone ventajas y desventajas por igual, y no toma partido de forma explícita, lo que indica una postura equilibrada."},
  ],
  "cafe-historia": [
    {"q":"Según la leyenda mencionada, ¿cómo se descubrieron las propiedades del café?","o":["Un pastor observó a sus cabras","Un médico lo probó con enfermos","Unos marineros lo hallaron en un barco"],"proof":"sus cabras se mostraban especialmente activas","skill":"informacion-especifica","x":"El primer párrafo narra la leyenda del pastor y sus cabras."},
    {"q":"¿Dónde surgieron los primeros cafés como establecimientos públicos?","o":["En el Imperio otomano","En Etiopía","En Europa occidental"],"proof":"aparecieron en el Imperio otomano en el siglo XVI","skill":"informacion-especifica","x":"El texto dice explícitamente que 'los primeros cafés... aparecieron en el Imperio otomano en el siglo XVI'."},
    {"q":"¿Qué actitud tuvieron algunos sectores religiosos hacia el café en Europa?","o":["Lo veían peligroso","Lo recomendaban","No le daban importancia"],"proof":"llegaron a considerarlo una bebida peligrosa","skill":"inferencia","x":"El tercer párrafo menciona que 'algunos sectores religiosos llegaron a considerarlo una bebida peligrosa'."},
  ],
  "carta-empresa-queja": [
    {"q":"¿Cuál es el motivo principal de la carta?","o":["Quejarse del estado de una calle","Pedir un cambio de vivienda","Solicitar un permiso de obras"],"proof":"una queja relativa al estado de la calle Mayor","skill":"idea-principal","x":"La carta es una queja formal sobre 'el estado de la calle Mayor'."},
    {"q":"¿Qué dos problemas concretos menciona el vecino?","o":["Los baches y la poca luz","El ruido y la suciedad","El tráfico y el aparcamiento"],"proof":"la iluminación de la zona también es deficiente","skill":"informacion-especifica","x":"El segundo párrafo menciona 'numerosos baches' y que 'la iluminación de la zona también es deficiente'."},
    {"q":"¿Qué pide exactamente el vecino al final de la carta?","o":["Que reparen la calle y la luz","Que le paguen una indemnización","Que cierren la calle al tráfico"],"proof":"una revisión del alumbrado público","skill":"informacion-especifica","x":"Solicita 'las obras de reparación necesarias' y 'una revisión del alumbrado público'."},
  ],
  "ensayo-memoria-digital": [
    {"q":"¿Qué es el 'efecto Google' según el texto?","o":["Recordar dónde está el dato, y no el dato","Buscar en internet antes que preguntar a alguien","Un fallo de los motores de búsqueda"],"proof":"recordar menos la información en sí misma y más el lugar donde podemos encontrarla","skill":"informacion-especifica","x":"El texto lo define explícitamente: 'tendemos a recordar menos la información en sí misma y más el lugar donde podemos encontrarla de nuevo'."},
    {"q":"¿Qué comparación histórica se usa para relativizar el fenómeno?","o":["La escritura y la imprenta","La invención del teléfono","La aparición de la radio"],"proof":"comparable a la que ya supuso la escritura hace milenios","skill":"informacion-especifica","x":"Se compara con 'la que ya supuso la escritura hace milenios' y se menciona la imprenta."},
    {"q":"¿Cuál es la intención principal del autor al final del texto?","o":["Invitar a pensar qué memoria queremos cultivar","Demostrar que la tecnología destruye la memoria","Recomendar que dejemos de usar buscadores"],"proof":"conviene preguntarse qué tipo de memoria queremos cultivar","skill":"intencion-autor","x":"El último párrafo pide ir 'más allá de posturas apocalípticas o triunfalistas' y 'preguntarse' — una invitación a la reflexión, no una conclusión cerrada."},
    {"q":"¿Qué significa 'externalización' en el contexto del segundo párrafo?","o":["Dejar una función propia en un soporte externo","Vender un producto en otros países","Hacer público algo que era secreto"],"proof":"una externalización natural de la memoria","skill":"vocabulario-contexto","x":"Se refiere a delegar la función de recordar en herramientas externas (como antes la escritura, ahora internet)."},
    {"q":"¿Qué relación tiene el tercer párrafo con los dos anteriores?","o":["Se aparta de las dos posturas y plantea otra pregunta","Resume con otras palabras la idea del primer párrafo","Contradice por completo lo dicho en el primer párrafo"],"proof":"más allá de posturas apocalípticas o triunfalistas","skill":"relacion-parrafos","x":"Tras exponer dos posturas opuestas en el párrafo 2 ('Algunos autores... Otros, en cambio...'), el párrafo 3 se sitúa 'más allá de posturas apocalípticas o triunfalistas' y desplaza el debate hacia una pregunta nueva, cumpliendo una función de síntesis y cierre, no de repetición ni de contradicción."},
  ],
  "entrevista-arquitecta": [
    {"q":"Según la arquitecta, ¿en qué consiste realmente una ciudad sostenible?","o":["En repensar la movilidad, la energía y el espacio","En plantar árboles y poner paneles en los tejados","En prohibir los coches en toda la ciudad"],"proof":"repensar de raíz cómo nos movemos","skill":"idea-principal","x":"Ella misma aclara que no se trata 'simplemente' de árboles o paneles, sino de repensar movilidad, energía y espacio público."},
    {"q":"¿Cuál es, según la entrevistada, el verdadero obstáculo para avanzar?","o":["La falta de voluntad política","La falta de tecnología","La falta de interés de los vecinos"],"proof":"sino de voluntad política sostenida en el tiempo","skill":"inferencia","x":"Afirma explícitamente que 'el problema, en el fondo, no es técnico, sino de voluntad política sostenida en el tiempo'."},
    {"q":"¿Qué matiz añade la arquitecta sobre las críticas de elitismo hacia estas políticas?","o":["Las acepta en parte y pide vivienda asequible","Las rechaza por completo, sin matices","Prefiere no responder a la pregunta"],"proof":"Que tiene parte de razón","skill":"inferencia","x":"Dice explícitamente 'que tiene parte de razón' y añade la condición de la vivienda asequible."},
  ],
  "columna-lenguaje-inclusivo": [
    {"q":"¿Cuál es el argumento principal de los partidarios del lenguaje inclusivo, según el texto?","o":["Que ciertas fórmulas ocultan a algunos grupos","Que el idioma es completamente neutro","Que el masculino genérico debe ser ilegal"],"proof":"invisibilizan a determinados colectivos","skill":"informacion-especifica","x":"El texto dice que sostienen 'que el idioma no es neutro y que ciertas fórmulas... invisibilizan a determinados colectivos'."},
    {"q":"¿Qué postura adopta la autora de la columna?","o":["Expone las dos posturas sin elegir","Defiende el lenguaje inclusivo","Rechaza el lenguaje inclusivo"],"proof":"Entre ambas posturas","skill":"intencion-autor","x":"La columna expone los dos argumentos de forma equilibrada y termina con una reflexión abierta, no con una toma de partido."},
    {"q":"¿Qué sugiere la última frase del texto sobre la naturaleza del debate?","o":["Que lo decidirá el uso con el tiempo","Que lo resolverá pronto una ley","Que no merece la pena discutirlo"],"proof":"qué dirá, dentro de cincuenta años, el uso que finalmente se haya impuesto","skill":"inferencia","x":"La autora plantea que la pregunta relevante es 'qué dirá... el uso que finalmente se haya impuesto', sugiriendo que el uso social decide, no una autoridad puntual."},
  ],
};
Object.assign(READING_QUESTIONS, C2_READING_QUESTIONS);
