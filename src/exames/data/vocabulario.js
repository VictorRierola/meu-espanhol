// Vocabulário para os exames, por tema e nível.
// espanhol | inglês | português | nível | definição | exemplo | tradução do exemplo | sinônimos | antônimos | colocações | erro típico ou contexto | plural ou forma feminina (só se não for óbvio)
const RAW = {
  "Vida cotidiana": `
madrugar|to get up early|acordar cedo|A2|Levantarse muy temprano.|Los lunes madrugo para ir a nadar.|Às segundas acordo cedo para nadar.||trasnochar|madrugar mucho|“Madrugada” em espanhol são as horas antes do amanhecer; madrugar é o verbo.
la llave|key|a chave|A1|Objeto que abre y cierra una puerta.|He dejado las llaves en la mesa.|Deixei as chaves na mesa.|||las llaves de casa; cerrar con llave|“Chave” de um problema é la clave.
hacer la compra|to do the grocery shopping|fazer compras de mercado|A2|Comprar comida y cosas para la casa.|Hacemos la compra los sábados.|Fazemos as compras aos sábados.|||hacer la compra semanal|Ir de compras é comprar roupa ou presentes.
el recado|errand; message|o recado; a tarefa na rua|B1|Mensaje para otra persona, o gestión que se hace fuera de casa.|Tengo que hacer unos recados en el centro.|Tenho que resolver umas coisas no centro.|el encargo||dejar un recado; hacer un recado|Na Espanha também é uma tarefa na rua.
estropearse|to break down|quebrar, estragar|A2|Dejar de funcionar o ponerse en mal estado.|Se ha estropeado la lavadora.|A máquina de lavar quebrou.|averiarse|arreglarse|estropearse un aparato|“Quebrar” em espanhol é, sobretudo, falir.
el alquiler|rent|o aluguel|A2|Dinero que se paga por usar una casa que no es propia.|El alquiler ha subido otra vez.|O aluguel subiu de novo.|||pagar el alquiler; piso de alquiler||los alquileres
la avería|breakdown|a pane, o defeito|B1|Daño que impide que una máquina funcione.|El tren se paró por una avería.|O trem parou por uma pane.|el fallo|la reparación|sufrir una avería|
ajetreado, ajetreada|hectic|corrido, agitado|B2|Con mucha actividad y poco descanso.|He tenido una semana muy ajetreada.|Tive uma semana muito corrida.|agitado|tranquilo|un día ajetreado|
apañárselas|to manage|dar um jeito, se virar|B2|Encontrar la manera de resolver algo con lo que se tiene.|No te preocupes, ya me las apañaré.|Não se preocupe, eu dou um jeito.|arreglárselas||apañárselas solo|Os pronomes são fixos: me las, te las, se las.
el quehacer|chore, task|o afazer|C1|Ocupación o tarea, sobre todo diaria.|Entre los quehaceres de la casa y el trabajo, no paro.|Entre os afazeres da casa e o trabalho, não paro.|la tarea|el ocio|los quehaceres domésticos|Usa-se quase sempre no plural.|los quehaceres`,
  "Viagens": `
el billete|ticket|a passagem|A1|Papel o archivo que permite viajar.|He comprado dos billetes de tren.|Comprei duas passagens de trem.|el pasaje||billete de ida y vuelta|Na América se diz boleto ou pasaje. Billete também é a nota de dinheiro.
el equipaje|luggage|a bagagem|A2|Conjunto de maletas y cosas de un viaje.|El equipaje de mano no puede pesar más de diez kilos.|A bagagem de mão não pode pesar mais de dez quilos.|las maletas||facturar el equipaje; equipaje de mano|Não se conta: una maleta, dos maletas.|sem plural habitual
alojarse|to stay (lodging)|hospedar-se|A2|Dormir en un hotel u otro lugar durante un viaje.|Nos alojamos en una casa rural.|Ficamos em uma casa de campo.|hospedarse||alojarse en un hostal|Quedarse en un hotel também serve.
la escala|stopover|a escala|B1|Parada de un avión entre el origen y el destino.|El vuelo hace escala en Lisboa.|O voo faz escala em Lisboa.|||hacer escala; vuelo sin escalas|
el retraso|delay|o atraso|A2|Diferencia entre la hora prevista y la real.|El avión lleva dos horas de retraso.|O avião está com duas horas de atraso.|la demora|el adelanto|llegar con retraso|Llevar retraso, não ter atraso.
el casco antiguo|old town|o centro histórico|B1|Parte más vieja de una ciudad.|El casco antiguo se recorre a pie.|O centro histórico se percorre a pé.|el centro histórico||pasear por el casco antiguo|Casco sozinho é capacete.
perder el tren|to miss the train|perder o trem|A2|Llegar tarde y no poder subir.|Corre, que vamos a perder el tren.|Corre, que vamos perder o trem.||coger el tren|perder el vuelo|Na América evite coger, que pode ser vulgar: tomar el tren.
la estancia|stay|a estadia|B1|Tiempo que se pasa en un lugar.|Durante mi estancia en Bogotá conocí a mucha gente.|Durante a minha estadia em Bogotá conheci muita gente.|la permanencia||una estancia de tres meses|Na Argentina, estancia é também fazenda.
el itinerario|itinerary|o roteiro|B1|Camino y paradas previstas de un viaje.|Cambiamos el itinerario por la lluvia.|Mudamos o roteiro por causa da chuva.|la ruta||trazar un itinerario|Guion é o roteiro de cinema.
adentrarse en|to go deep into|adentrar|C1|Entrar hacia la parte interior de un lugar o un asunto.|Nos adentramos en el bosque sin mapa.|Adentramos a floresta sem mapa.|internarse|alejarse de|adentrarse en un tema|Pede en.`,
  "Comida": `
el desayuno|breakfast|o café da manhã|A1|Primera comida del día.|El desayuno está incluido.|O café da manhã está incluído.||la cena|tomar el desayuno; desayunar fuerte|O verbo é desayunar, não tomar café.
el postre|dessert|a sobremesa|A1|Plato dulce o fruta al final de la comida.|De postre, un flan, por favor.|De sobremesa, um pudim, por favor.||el primer plato|pedir de postre|Sobremesa, em espanhol, é a conversa depois de comer.
salado, salada|salty; savoury|salgado|A2|Que tiene sal o demasiada sal.|La sopa está un poco salada.|A sopa está um pouco salgada.||soso; dulce|estar salado|Salada (verdura) é ensalada.
picar|to snack; to chop; to be spicy|beliscar; picar; arder|B1|Comer pequeñas cantidades; cortar en trozos; producir ardor en la boca.|¿Picamos algo antes de cenar?|Beliscamos algo antes do jantar?|||picar la cebolla; algo de picar|O contexto decide entre os três sentidos.
la cuenta|bill|a conta|A1|Total que hay que pagar en un restaurante.|¿Nos trae la cuenta, por favor?|Pode trazer a conta, por favor?|||pedir la cuenta; pagar a medias|
el vaso, la copa|glass; wine glass|o copo; a taça|A2|Recipiente para beber; la copa tiene pie.|Un vaso de agua y una copa de vino.|Um copo de água e uma taça de vinho.|||tomar una copa|Copo em espanhol é floco: un copo de nieve.
la receta|recipe; prescription|a receita|A2|Instrucciones para cocinar; papel del médico para comprar medicinas.|Me dio la receta de su abuela.|Ela me deu a receita da avó.|||seguir una receta; receta médica|
maduro, madura|ripe; mature|maduro|A2|En su punto para comer; que piensa como un adulto.|Estos aguacates aún no están maduros.|Estes abacates ainda não estão maduros.||verde|fruta madura|Com estar para fruta; com ser para pessoas.
en su punto|just right|no ponto|B2|Cocinado o hecho en el momento justo.|El arroz está en su punto.|O arroz está no ponto.||pasado; crudo|carne en su punto|
paladear|to savour|saborear|C1|Disfrutar despacio del sabor.|Paladeó el café antes de responder.|Saboreou o café antes de responder.|saborear|engullir|paladear un vino|`,
  "Saúde": `
doler|to hurt|doer|A2|Causar dolor una parte del cuerpo.|Me duelen los pies.|Estou com dor nos pés.|||me duele la cabeza|Funciona como gustar: me duele, me duelen.
resfriado, resfriada|having a cold|resfriado|A2|Que tiene tos, mocos y malestar.|Estoy resfriada desde el jueves.|Estou resfriada desde quinta.|constipado|sano|estar resfriado; coger un resfriado|Constipado é resfriado, não prisão de ventre (estreñido).
la pastilla|pill|o comprimido|A2|Medicina pequeña y sólida que se traga.|Tome una pastilla cada ocho horas.|Tome um comprimido a cada oito horas.|el comprimido||tomarse una pastilla|
las urgencias|emergency room|o pronto-socorro|A2|Servicio del hospital para casos que no pueden esperar.|Lo llevaron a urgencias.|Levaram-no ao pronto-socorro.|||ir a urgencias|Sem artigo depois de a: ir a urgencias.|só plural
embarazada|pregnant|grávida|A2|Que espera un hijo.|Mi prima está embarazada de seis meses.|Minha prima está grávida de seis meses.|encinta||quedarse embarazada|Não é embaraçada, que é avergonzada.
marearse|to feel dizzy|ficar tonto, enjoar|B1|Sentir que todo da vueltas.|Me mareo en los barcos.|Eu enjoo em barcos.|||marearse en el coche|
recuperarse de|to recover from|recuperar-se de|B1|Volver a estar bien tras una enfermedad.|Se recuperó de la operación en un mes.|Recuperou-se da operação em um mes.|reponerse|recaer|recuperarse por completo|
el bienestar|well-being|o bem-estar|B1|Estado de quien se siente bien.|El deporte mejora el bienestar.|O esporte melhora o bem-estar.||el malestar|bienestar emocional; estado de bienestar||sem plural habitual
padecer|to suffer from|sofrer de|B2|Tener una enfermedad o un problema.|Padece insomnio desde joven.|Sofre de insônia desde jovem.|sufrir|gozar de|padecer una enfermedad|Padecer de ou padecer + nome: os dois servem.
paliar|to alleviate|amenizar, aliviar|C1|Hacer que un mal sea menos fuerte sin curarlo.|El tratamiento palía el dolor.|O tratamento alivia a dor.|mitigar|agravar|paliar los efectos|`,
  "Trabalho": `
el sueldo|salary|o salário|A2|Dinero que se cobra por trabajar.|Cobra un buen sueldo.|Recebe um bom salário.|el salario||cobrar un sueldo; subir el sueldo|Suelo é chão.
el jefe, la jefa|boss|o chefe, a chefe|A1|Persona que manda en un trabajo.|Mi jefa es muy exigente.|A minha chefe é muito exigente.|el superior|el empleado|jefe de equipo|
la oficina|office|o escritório|A1|Lugar donde trabaja gente con mesas y ordenadores.|Entro en la oficina a las nueve.|Entro no escritório às nove.|el despacho||trabajar en una oficina|Oficina mecânica é taller.
despedir a|to fire; to see off|demitir; despedir-se de|B1|Dejar a alguien sin trabajo; decir adiós.|Despidieron a veinte trabajadores.|Demitiram vinte trabalhadores.|echar|contratar|despedir a un empleado|Me despidieron: fui demitido. Me despedí: disse tchau.
la entrevista|interview|a entrevista|A2|Conversación para conocer a un candidato o a un personaje.|Tengo una entrevista de trabajo.|Tenho uma entrevista de emprego.|||hacer una entrevista|
el plazo|deadline|o prazo|B1|Tiempo límite para hacer algo.|El plazo termina el viernes.|O prazo termina na sexta.|||cumplir el plazo; a largo plazo|
jubilarse|to retire|aposentar-se|B1|Dejar de trabajar por la edad.|Se jubiló a los 65 años.|Aposentou-se aos 65 anos.|retirarse||jubilarse anticipadamente|Aposento, em espanhol, é quarto.
la plantilla|staff|o quadro de funcionários|B2|Conjunto de trabajadores fijos de una empresa.|La plantilla ha crecido un 10 %.|O quadro cresceu 10%.|el personal||reducir la plantilla|Também é palmilha ou modelo.
compaginar|to combine, to juggle|conciliar|B2|Hacer dos cosas en la misma época.|Compagina los estudios con el trabajo.|Concilia os estudos com o trabalho.|conciliar||compaginar trabajo y familia|Pede con ou y.
desempeñar|to perform (a role)|desempenhar|C1|Hacer las tareas propias de un cargo.|Desempeñó el cargo durante diez años.|Desempenhou o cargo por dez anos.|ejercer||desempeñar un papel, un cargo|`,
  "Educação": `
la asignatura|subject|a disciplina, a matéria|A2|Cada materia de un curso.|Mi asignatura favorita es Historia.|A minha matéria favorita é História.|la materia||aprobar una asignatura|Assinatura é la firma ou la suscripción.
aprobar|to pass|passar (em prova)|A2|Conseguir la nota mínima en un examen.|He aprobado el examen de conducir.|Passei na prova de direção.|superar|suspender|aprobar por los pelos|Sem preposição: aprobar el examen.
suspender|to fail|ser reprovado|A2|No llegar a la nota mínima.|Suspendí Matemáticas en junio.|Fui reprovado em Matemática em junho.|catear (coloquial)|aprobar|suspender una asignatura|Na América se diz reprobar.
el curso|school year; course|o ano letivo; o curso|A1|Año escolar o serie de clases.|El curso empieza en septiembre.|O ano letivo começa em setembro.|||hacer un curso; fin de curso|Curso universitário é carrera.
la carrera|degree; career; race|a faculdade; a carreira; a corrida|B1|Estudios universitarios; también, vida profesional o competición.|Estudió la carrera de Medicina.|Fez faculdade de Medicina.|||hacer una carrera|Facultad é o prédio ou a instituição.
la beca|scholarship|a bolsa de estudos|B1|Ayuda económica para estudiar.|Le han concedido una beca.|Concederam-lhe uma bolsa.|||pedir, conceder, solicitar una beca|Bolsa é sacola.
los deberes|homework|a lição de casa|A2|Tareas que se hacen en casa.|No he hecho los deberes.|Não fiz a lição de casa.|la tarea||hacer los deberes|Dever de casa é sempre plural na Espanha.|só plural
el aprendizaje|learning|a aprendizagem|B1|Proceso de aprender.|El aprendizaje de un idioma lleva años.|A aprendizagem de uma língua leva anos.||la enseñanza|el aprendizaje de idiomas|É masculino.|los aprendizajes
matricularse en|to enrol in|matricular-se em|B1|Inscribirse en un centro o curso.|Me he matriculado en tres asignaturas.|Eu me matriculei em três matérias.|inscribirse||matricularse en la universidad|
el rendimiento|performance|o desempenho|B2|Resultado en relación con el esfuerzo.|El rendimiento escolar mejora con el descanso.|O desempenho escolar melhora com o descanso.|||rendimiento académico|`,
  "Tecnologia": `
el ordenador|computer|o computador|A1|Máquina para trabajar con datos.|Mi ordenador va muy lento.|O meu computador está muito lento.|||ordenador portátil; encender el ordenador|Na América: computadora ou computador.|los ordenadores
el móvil|mobile phone|o celular|A1|Teléfono que se lleva encima.|Pon el móvil en silencio.|Ponha o celular no silencioso.|||cargar el móvil|Na América: celular.|los móviles
la contraseña|password|a senha|A2|Palabra secreta para entrar en un sistema.|He olvidado la contraseña.|Esqueci a senha.|la clave||cambiar la contraseña|Seña é sinal ou gesto.
descargar|to download|baixar|A2|Pasar un archivo de internet al aparato.|Descargué la aplicación oficial.|Baixei o aplicativo oficial.|bajar|subir|descargar un archivo|
el archivo|file; archive|o arquivo|B1|Documento digital; lugar donde se guardan documentos.|Te mando el archivo adjunto.|Mando o arquivo anexo.|el fichero||archivo adjunto|Anexo de e-mail é adjunto.
la pantalla|screen|a tela|A2|Parte del aparato donde se ve la imagen.|Se me ha roto la pantalla.|A minha tela quebrou.|||pantalla táctil; compartir pantalla|Tela é tecido.
enganchado, enganchada a|hooked on|viciado em|B2|Que no puede dejar algo.|Está enganchado a los videojuegos.|Está viciado em videogames.|adicto||enganchado a una serie|Coloquial. No formal: adicto a.
el dispositivo|device|o dispositivo|B1|Aparato con una función concreta.|Conecte el dispositivo a la corriente.|Conecte o dispositivo à tomada.|el aparato||dispositivo móvil|
la brecha digital|digital divide|a exclusão digital|C1|Desigualdad en el acceso a la tecnología.|La brecha digital afecta a las zonas rurales.|A exclusão digital afeta as zonas rurais.||la inclusión digital|reducir la brecha digital|
velar por|to watch over|zelar por|C1|Cuidar de que algo se cumpla o esté protegido.|La agencia vela por la protección de los datos.|A agência zela pela proteção dos dados.|proteger|descuidar|velar por la seguridad|Pede por.`,
  "Sociedade": `
el vecino, la vecina|neighbour|o vizinho, a vizinha|A1|Persona que vive cerca.|Mi vecina toca el piano.|A minha vizinha toca piano.|||comunidad de vecinos|
la convivencia|living together|a convivência|B1|Vida en común con otras personas.|La convivencia exige paciencia.|A convivência exige paciência.|||normas de convivencia|O verbo é convivir.
el ciudadano, la ciudadana|citizen|o cidadão, a cidadã|B1|Persona con derechos y deberes en un país.|Todos los ciudadanos pueden opinar.|Todos os cidadãos podem opinar.|||ciudadano de pleno derecho|
la igualdad|equality|a igualdade|B1|Hecho de tener los mismos derechos.|Defienden la igualdad de sueldo.|Defendem a igualdade de salário.||la desigualdad|igualdad de oportunidades|
la vivienda|housing|a moradia|B1|Lugar donde se vive.|El precio de la vivienda no deja de subir.|O preço da moradia não para de subir.|el hogar||acceso a la vivienda|
el ayuntamiento|city hall|a prefeitura|A2|Gobierno de un municipio y su edificio.|Pide cita en el ayuntamiento.|Marque hora na prefeitura.|la alcaldía||empadronarse en el ayuntamiento|O prefeito é el alcalde, la alcaldesa.
la soledad|loneliness; solitude|a solidão|B2|Estado de quien está solo.|La soledad no siempre es triste.|A solidão nem sempre é triste.|el aislamiento|la compañía|soledad no deseada|
arraigar|to take root|enraizar-se|C1|Hacerse firme una costumbre o una persona en un lugar.|La costumbre arraigó enseguida.|O costume se enraizou logo.|afianzarse|desarraigar|costumbre muy arraigada|
acoger|to welcome, to take in|acolher|B2|Recibir a alguien en casa o en un país.|El pueblo acogió a varias familias.|O povoado acolheu várias famílias.|recibir|rechazar|familia de acogida|
el tejido social|social fabric|o tecido social|C1|Red de relaciones que une a una comunidad.|El cierre del mercado dañó el tejido social.|O fechamento do mercado danificou o tecido social.|||fortalecer el tejido social|Muito útil em C1 escrito.`,
  "Política": `
votar|to vote|votar|A2|Elegir en unas elecciones.|Nunca he votado por correo.|Nunca votei pelo correio.||abstenerse|votar a un partido|Votar a alguien na Espanha; votar por na América.
las elecciones|election|as eleições|B1|Votación para elegir representantes.|Habrá elecciones en mayo.|Haverá eleições em maio.|los comicios||convocar elecciones|Costuma ir no plural.|só plural neste sentido
el derecho|right; law|o direito|B1|Lo que la ley permite o garantiza; estudios de leyes.|Tienes derecho a reclamar.|Você tem direito de reclamar.||el deber|tener derecho a|Pede a, não de.
la ley|law|a lei|A2|Norma obligatoria de un Estado.|La ley prohíbe fumar aquí.|A lei proíbe fumar aqui.|la norma||aprobar, derogar una ley||las leyes
la huelga|strike|a greve|B1|Interrupción del trabajo como protesta.|Los conductores están en huelga.|Os motoristas estão em greve.|el paro (América)||convocar una huelga|Na Espanha, paro é desemprego.
el alcalde, la alcaldesa|mayor|o prefeito, a prefeita|A2|Persona que dirige el ayuntamiento.|La alcaldesa inauguró el parque.|A prefeita inaugurou o parque.|||ser elegido alcalde|
el portavoz, la portavoz|spokesperson|o porta-voz|B2|Persona que habla en nombre de otras.|La portavoz respondió a la prensa.|A porta-voz respondeu à imprensa.|el representante||portavoz del Gobierno||los portavoces
dimitir|to resign|renunciar, demitir-se|B2|Dejar voluntariamente un cargo.|El ministro dimitió ayer.|O ministro renunciou ontem.|renunciar|tomar posesión|presentar la dimisión|Não é demitir alguém: isso é despedir.
el escaño|seat (in parliament)|a cadeira, o assento|C1|Puesto en un parlamento.|El partido perdió diez escaños.|O partido perdeu dez cadeiras.|||obtener un escaño|
derogar|to repeal|revogar|C1|Dejar sin efecto una ley.|El Congreso derogó la norma.|O Congresso revogou a norma.|abolir|promulgar|derogar una ley|`,
  "Economia": `
ahorrar|to save|economizar, poupar|A2|Guardar dinero o gastar menos.|Ahorro cien euros al mes.|Economizo cem euros por mês.||gastar; derrochar|ahorrar agua, tiempo|
el dinero|money|o dinheiro|A1|Monedas y billetes para pagar.|No llevo dinero encima.|Não tenho dinheiro comigo.|la pasta (coloquial)||ganar, gastar dinero||sem plural habitual
barato, barata|cheap|barato|A1|Que cuesta poco.|Busco un vuelo barato.|Procuro um voo barato.|económico|caro|salir barato|Lo barato sale caro: ditado muito usado.
el impuesto|tax|o imposto|B1|Dinero que se paga al Estado.|Los impuestos financian la sanidad.|Os impostos financiam a saúde.|el tributo||pagar impuestos|
la deuda|debt|a dívida|B1|Dinero que se debe.|Terminé de pagar la deuda.|Terminei de pagar a dívida.|||tener deudas; saldar una deuda|Dúvida é duda.
el paro|unemployment|o desemprego|B1|Situación de quien no tiene trabajo.|Lleva un año en el paro.|Está desempregado há um ano.|el desempleo|el empleo|estar en paro; tasa de paro|Na América, paro é greve.
el presupuesto|budget; estimate|o orçamento|B2|Cálculo del dinero necesario o disponible.|Pedimos tres presupuestos.|Pedimos três orçamentos.|||ajustarse al presupuesto|Pressuposto lógico é presuposición ou supuesto.
rentable|profitable|rentável|B2|Que da beneficio.|El negocio ya es rentable.|O negócio já é rentável.|lucrativo|ruinoso|resultar rentable|
el desequilibrio|imbalance|o desequilíbrio|C1|Falta de proporción entre dos cosas.|Hay un desequilibrio entre oferta y demanda.|Há um desequilíbrio entre oferta e procura.|la desproporción|el equilibrio|corregir un desequilibrio|
encarecer|to make more expensive|encarecer|C1|Hacer que algo cueste más.|El transporte encarece los alimentos.|O transporte encarece os alimentos.|subir|abaratar|encarecer el producto|`,
  "Cultura": `
la película|film|o filme|A1|Obra de cine.|Vimos una película argentina.|Vimos um filme argentino.|el filme||poner, echar una película; estrenar|
la obra|work; play; building works|a obra; a peça|B1|Creación artística; también, construcción.|La obra de teatro dura dos horas.|A peça de teatro dura duas horas.|la pieza||obra de arte; estar en obras|Peça de teatro: obra, não pieza no uso comum.
el escritor, la escritora|writer|o escritor, a escritora|A2|Persona que escribe libros.|Es una escritora muy premiada.|É uma escritora muito premiada.|el autor|||
estrenar|to premiere; to wear for the first time|estrear|B1|Presentar por primera vez; usar algo nuevo.|Hoy estreno zapatos.|Hoje estreio sapatos.|||estrenar una película|
la exposición|exhibition; presentation|a exposição|B1|Muestra pública de obras; presentación oral.|La exposición cierra el domingo.|A exposição fecha no domingo.|la muestra||visitar una exposición||las exposiciones
el argumento|plot; argument|o enredo; o argumento|B1|Historia de una novela o película; razón que se da.|El argumento es sencillo.|O enredo é simples.|la trama||argumento a favor|Dois sentidos muito usados em resenhas.
conmovedor, conmovedora|moving|comovente|B2|Que emociona.|Un final conmovedor.|Um final comovente.|emotivo|frío|una historia conmovedora|
el legado|legacy|o legado|C1|Lo que se deja a quienes vienen después.|Su legado sigue vivo.|O seu legado segue vivo.|la herencia||legado cultural|
la vanguardia|avant-garde|a vanguarda|C1|Movimiento que rompe con lo anterior.|Fue una pintora de vanguardia.|Foi uma pintora de vanguarda.||la tradición|estar a la vanguardia|
aclamado, aclamada|acclaimed|aclamado|C1|Muy alabado por el público o la crítica.|La serie fue aclamada por la crítica.|A série foi aclamada pela crítica.|elogiado|denostado|aclamado por la crítica|`,
  "Meio ambiente": `
la basura|rubbish|o lixo|A1|Cosas que se tiran.|Baja la basura, por favor.|Desça o lixo, por favor.|los residuos||tirar a la basura; sacar la basura|Lixo não se conta: mucha basura.
reciclar|to recycle|reciclar|A2|Tratar un material para usarlo otra vez.|Reciclamos el vidrio y el papel.|Reciclamos o vidro e o papel.|||reciclar envases|
la sequía|drought|a seca|B1|Tiempo largo sin lluvia.|La sequía ha vaciado el embalse.|A seca esvaziou a represa.||la inundación|una sequía prolongada|Seca é adjetivo: la ropa está seca.
el medio ambiente|environment|o meio ambiente|B1|Conjunto de condiciones naturales.|Hay que proteger el medio ambiente.|É preciso proteger o meio ambiente.|el entorno||respetuoso con el medio ambiente||sem plural habitual
contaminar|to pollute|poluir|B1|Ensuciar el aire, el agua o la tierra.|Los coches contaminan las ciudades.|Os carros poluem as cidades.||depurar|contaminar un río|Poluir em espanhol é contaminar.
el incendio|fire|o incêndio|B1|Fuego grande que destruye.|El incendio quemó cien hectáreas.|O incêndio queimou cem hectares.|el fuego||apagar, provocar un incendio|
sostenible|sustainable|sustentável|B2|Que se mantiene sin agotar los recursos.|Buscan un turismo sostenible.|Buscam um turismo sustentável.||insostenible|desarrollo sostenible|Na América também sustentable.
agotar|to use up; to exhaust|esgotar|B2|Gastar por completo.|Estamos agotando los recursos.|Estamos esgotando os recursos.|consumir|reponer|agotar la paciencia|
el calentamiento global|global warming|o aquecimento global|B2|Subida de la temperatura del planeta.|El calentamiento global altera las cosechas.|O aquecimento global altera as colheitas.||el enfriamiento|frenar el calentamiento global|
la concienciación|awareness-raising|a conscientização|C1|Acción de hacer que la gente sea consciente de algo.|Lanzaron una campaña de concienciación.|Lançaram uma campanha de conscientização.|la sensibilización|la indiferencia|campaña de concienciación|Na América: concientización.`,
  "Ciência": `
el descubrimiento|discovery|a descoberta|B1|Hallazgo de algo desconocido.|Fue un descubrimiento casual.|Foi uma descoberta casual.|el hallazgo||hacer un descubrimiento|
el científico, la científica|scientist|o cientista, a cientista|A2|Persona que investiga en una ciencia.|La científica explicó los datos.|A cientista explicou os dados.|el investigador|||
la investigación|research|a pesquisa|B1|Estudio para descubrir algo.|Dirige una investigación sobre el sueño.|Dirige uma pesquisa sobre o sono.|el estudio||llevar a cabo una investigación|Pesquisa em espanhol é investigación; encuesta é a de opinião.
la prueba|test; proof; evidence|o teste; a prova|B1|Ensayo para comprobar algo; demostración.|No hay pruebas de eso.|Não há provas disso.|la demostración||hacer pruebas; poner a prueba|Prova escolar é examen.
demostrar|to prove|demonstrar, provar|B1|Probar que algo es verdad.|El estudio demuestra su eficacia.|O estudo comprova a sua eficácia.|probar|refutar|demostrar una hipótesis|
el fenómeno|phenomenon|o fenômeno|B2|Hecho que se puede observar.|Es un fenómeno poco frecuente.|É um fenômeno pouco frequente.|el hecho||fenómeno natural|
la muestra|sample|a amostra|B2|Parte que representa a un conjunto.|La muestra incluyó a mil personas.|A amostra incluiu mil pessoas.|||una muestra representativa|Mostra de arte também é muestra.
la hipótesis|hypothesis|a hipótese|B2|Idea que se quiere comprobar.|La hipótesis no se confirmó.|A hipótese não se confirmou.|la suposición||plantear, formular una hipótesis||las hipótesis
arrojar|to yield (data)|apresentar, revelar|C1|Dar como resultado.|El análisis arroja datos sorprendentes.|A análise revela dados surpreendentes.|ofrecer||arrojar luz sobre; arrojar resultados|Também é lançar, atirar.
extrapolar|to extrapolate|extrapolar|C2|Aplicar conclusiones a un campo distinto.|No se pueden extrapolar los resultados a toda la población.|Não se podem extrapolar os resultados para toda a população.|generalizar||extrapolar datos a|Não significa passar dos limites, como no português coloquial.`,
  "Emoções": `
triste|sad|triste|A1|Que siente pena.|Está triste porque se va su amiga.|Está triste porque a amiga vai embora.|apenado|alegre|ponerse triste|Mudança: ponerse triste, não quedarse na maioria dos casos.
enfadarse con|to get angry with|ficar bravo com|A2|Sentir enfado hacia alguien.|Se enfadó conmigo por una tontería.|Ficou bravo comigo por uma bobagem.|enojarse (América)|reconciliarse|enfadarse mucho|Bravo em espanhol é valente ou diz-se do mar.
la vergüenza|shame; embarrassment|a vergonha|B1|Sentimiento de incomodidad ante otros.|Me da vergüenza hablar en público.|Tenho vergonha de falar em público.|la timidez|el orgullo|dar vergüenza; pasar vergüenza|Dar funciona como gustar.
tener ganas de|to feel like|estar com vontade de|A2|Desear hacer algo.|Tengo ganas de verte.|Estou com vontade de te ver.|apetecer||tener muchas ganas de|Vontade, em espanhol, voluntad, é outra coisa.
echar de menos|to miss|sentir falta de|B1|Sentir la ausencia de alguien o algo.|Echo de menos a mis amigos.|Sinto falta dos meus amigos.|extrañar||echar de menos a alguien|Pessoa com a. Na América: extrañar.
la ilusión|hope, excitement; illusion|a empolgação; a ilusão|B1|Alegría por algo que se espera; imagen falsa.|Me hace mucha ilusión el viaje.|Estou muito empolgado com a viagem.|el entusiasmo|la desilusión|hacer ilusión|Quase sempre positiva na Espanha.
agobiado, agobiada|overwhelmed|sobrecarregado|B2|Con demasiada presión.|Estoy agobiada con los exámenes.|Estou sobrecarregada com as provas.|estresado|relajado|sentirse agobiado|
el rencor|grudge|o rancor|B2|Enfado que dura mucho tiempo.|No le guardo rencor.|Não guardo rancor dele.|el resentimiento|el perdón|guardar rencor|
la añoranza|longing|a saudade|C1|Tristeza por la ausencia de alguien o de un lugar.|Sentía añoranza de su tierra.|Sentia saudade da sua terra.|la nostalgia||sentir añoranza|A palavra mais próxima de saudade, em registro culto.
sobrecoger|to overwhelm, to awe|arrebatar, impressionar|C2|Causar una emoción o impresión muy fuerte.|El silencio de la sala sobrecogía.|O silêncio da sala impressionava.|impresionar||un silencio sobrecogedor|Presente: sobrecojo.`,
  "Relacionamentos": `
la pareja|couple; partner|o casal; o parceiro|A2|Dos personas unidas; cada una de ellas.|Mi pareja es de Murcia.|O meu parceiro é de Múrcia.|||vivir en pareja|Sempre feminino: la pareja. Serve para qualquer gênero.
caer bien|to be liked|causar boa impressão|B1|Resultar simpático.|Tu hermano me cae muy bien.|Gosto muito do seu irmão.||caer mal|caer bien a alguien|Para pessoas, gustar pode soar romântico.
llevarse bien con|to get on well with|dar-se bem com|B1|Tener buena relación.|Me llevo bien con mis suegros.|Eu me dou bem com os meus sogros.|congeniar|llevarse mal|llevarse de maravilla|
el novio, la novia|boyfriend, girlfriend|o namorado, a namorada|A2|Persona con la que se sale; también, quien se casa.|Conocí a su novia en la boda.|Conheci a namorada dele no casamento.|la pareja||tener novio|Também noivo e noiva no dia do casamento.
discutir|to argue|brigar, discutir|B1|Hablar con enfado defendiendo ideas opuestas.|Discuten por el dinero.|Brigam por dinheiro.|pelearse|reconciliarse|discutir por; discutir con|
quedar con|to meet up with|combinar de encontrar|A2|Acordar un encuentro.|He quedado con Eva a las ocho.|Combinei de encontrar a Eva às oito.|citarse||quedar a una hora|Quedar é informal; com médico: tener cita.
confiar en|to trust|confiar em|B1|Tener confianza en alguien.|Confío en ti.|Confio em você.|fiarse de|desconfiar de|confiar plenamente en|
romper con|to break up with|terminar com|B2|Terminar una relación.|Rompió con él en verano.|Terminou com ele no verão.|dejarlo con|volver con|romper una relación|
el malentendido|misunderstanding|o mal-entendido|B2|Interpretación equivocada.|Todo fue un malentendido.|Tudo foi um mal-entendido.|la confusión||aclarar un malentendido|Escreve-se junto.
distanciarse de|to drift apart from|afastar-se de|C1|Perder poco a poco la relación.|Nos fuimos distanciando.|Fomos nos afastando.|alejarse|acercarse|distanciarse de alguien|`,
  "Linguagem acadêmica": `
el ensayo|essay; rehearsal; test|o ensaio|B2|Texto que desarrolla ideas; también, prueba.|Escribió un ensayo sobre la memoria.|Escreveu um ensaio sobre a memória.|||un ensayo breve|Redação escolar é redacción.
el resumen|summary|o resumo|B1|Versión corta de un texto.|Haz un resumen de cien palabras.|Faça um resumo de cem palavras.|la síntesis||en resumen|Ganha acento no plural.|los resúmenes
plantear|to raise, to pose|propor, levantar|B2|Presentar una cuestión o un problema.|El autor plantea una duda razonable.|O autor levanta uma dúvida razoável.|exponer|resolver|plantear un problema|
abarcar|to cover, to span|abranger|C1|Contener o incluir.|El estudio abarca dos siglos.|O estudo abrange dois séculos.|comprender|excluir|abarcar un periodo|
el enfoque|approach|a abordagem|B2|Manera de considerar un asunto.|Adopta un enfoque histórico.|Adota uma abordagem histórica.|la perspectiva||adoptar un enfoque|
atañer a|to concern|dizer respeito a|C2|Afectar o corresponder a alguien.|El problema atañe a todos.|O problema diz respeito a todos.|concernir a||en lo que atañe a|Só se usa em terceira pessoa.
el planteamiento|approach, formulation|a proposta, a formulação|C1|Forma de presentar un problema.|Discrepo de su planteamiento.|Discordo da sua proposta.|el enfoque||planteamiento inicial|
la cita|quotation; appointment; date|a citação; o encontro marcado|B1|Frase de otro autor; encuentro acordado.|Añade una cita del texto.|Acrescente uma citação do texto.|||cita textual; pedir cita|
esclarecer|to clarify|esclarecer|C1|Hacer más claro un asunto.|La carta esclarece los hechos.|A carta esclarece os fatos.|aclarar|oscurecer|esclarecer los hechos|Presente: esclarezco.
en aras de|for the sake of|em nome de, em favor de|C2|Para conseguir un fin.|Cedió en aras del acuerdo.|Cedeu em favor do acordo.|en pro de||en aras de la claridad|Só registro formal.`,
  "Linguagem profissional": `
la reunión|meeting|a reunião|A2|Encuentro para tratar un asunto.|La reunión es a las diez.|A reunião é às dez.|||convocar, aplazar una reunión|O lugar com ser: la reunión es en la sala 2.|las reuniones
adjuntar|to attach|anexar|B1|Enviar un documento junto con un mensaje.|Le adjunto la factura.|Anexo a fatura.|||adjuntar un archivo|
la factura|invoice, bill|a fatura, a nota|B1|Documento con el precio de un servicio.|¿Me puede hacer una factura?|Pode me fazer uma nota?|||emitir una factura; factura de la luz|
el cliente, la clienta|customer|o cliente, a cliente|A2|Persona que compra o contrata.|El cliente pidió un cambio.|O cliente pediu uma mudança.|el consumidor||atención al cliente|
aplazar|to postpone|adiar|B2|Dejar para más tarde.|Han aplazado la entrega.|Adiaram a entrega.|posponer|adelantar|aplazar una cita|
acordar|to agree on|combinar, acordar|B2|Decidir de forma conjunta.|Acordaron un precio.|Combinaram um preço.|pactar||acordar una fecha|Acordarse de é lembrar-se. Acordar (do sono) é despertar.
el informe|report|o relatório|B1|Texto que presenta datos y conclusiones.|Entregó el informe a tiempo.|Entregou o relatório a tempo.|la memoria||redactar un informe|Relatorio não existe em espanhol.
la competencia|competition; competence|a concorrência; a competência|B2|Empresas rivales; capacidad.|La competencia bajó los precios.|A concorrência baixou os preços.|||competencia desleal|Competición é a esportiva.
subsanar|to correct, to remedy|sanar, corrigir|C1|Resolver un error o un defecto.|Hay diez días para subsanar errores.|Há dez dias para corrigir erros.|corregir|agravar|subsanar un error|Frequente em trâmites.
a la mayor brevedad|as soon as possible|o mais breve possível|C1|Lo antes posible, en registro formal.|Responda a la mayor brevedad.|Responda o mais breve possível.|cuanto antes||a la mayor brevedad posible|`,
  "Expressões idiomáticas": `
costar un ojo de la cara|to cost an arm and a leg|custar os olhos da cara|B1|Ser carísimo.|El vestido costó un ojo de la cara.|O vestido custou os olhos da cara.|ser carísimo|ser una ganga||Um olho só, no singular.
estar en las nubes|to have one's head in the clouds|estar no mundo da lua|B1|No prestar atención.|Perdona, estaba en las nubes.|Desculpe, eu estava no mundo da lua.|despistarse|estar atento||
meter la pata|to put one's foot in it|dar um fora, pisar na bola|B1|Equivocarse de forma inoportuna.|Metí la pata al preguntar por su ex.|Dei um fora ao perguntar pelo ex dela.|equivocarse|acertar|meter la pata hasta el fondo|Coloquial.
ser pan comido|to be a piece of cake|ser moleza|B1|Ser muy fácil.|El examen fue pan comido.|A prova foi moleza.|ser muy fácil|ser un hueso||
quedarse en blanco|to go blank|dar branco|B2|No recordar nada en un momento importante.|En el oral me quedé en blanco.|Na prova oral me deu branco.|bloquearse|||Muito útil para comentar provas.
no pegar ojo|not to sleep a wink|não pregar o olho|B2|No dormir nada.|No pegué ojo en toda la noche.|Não preguei o olho a noite toda.|pasar la noche en vela|dormir a pierna suelta||
dar la lata|to be a pain|encher a paciência|B2|Molestar con insistencia.|Deja de dar la lata a tu hermano.|Pare de encher a paciência do seu irmão.|molestar|dejar en paz||Coloquial.
ir al grano|to get to the point|ir direto ao ponto|B2|Hablar de lo importante sin rodeos.|Voy al grano: no hay dinero.|Vou direto ao ponto: não há dinheiro.||irse por las ramas||Aceitável em apresentações.
cortar por lo sano|to make a clean break|cortar o mal pela raiz|C1|Terminar algo de forma tajante para evitar un mal mayor.|Decidió cortar por lo sano y vender la casa.|Decidiu cortar o mal pela raiz e vender a casa.||||
nadar entre dos aguas|to sit on the fence|ficar em cima do muro|C1|No tomar partido.|El alcalde nada entre dos aguas.|O prefeito fica em cima do muro.||mojarse||Mojarse, coloquial, é tomar partido.`,
  "Conectores": `
porque|because|porque|A1|Introduce la causa.|No salgo porque llueve.|Não saio porque está chovendo.|ya que|||Por qué, separado e com acento, pergunta.|não varia
además|besides|além disso|A2|Añade información.|Es barato y, además, está cerca.|É barato e, além disso, é perto.|encima|||Além de + nome: además de.|não varia
sin embargo|however|no entanto|B1|Opone una idea a la anterior.|Estudió mucho; sin embargo, suspendió.|Estudou muito; no entanto, foi reprovado.|no obstante|||Sempre entre pausas.|não varia
por lo tanto|therefore|portanto|B1|Introduce la consecuencia.|No hay quorum; por lo tanto, no se vota.|Não há quórum; portanto, não se vota.|por consiguiente|||Também por tanto, em duas palavras.|não varia
en cuanto|as soon as|assim que|B1|Indica que algo ocurre inmediatamente después.|Te aviso en cuanto llegue.|Aviso assim que chegar.|tan pronto como|||Futuro com subjuntivo. En cuanto a é “quanto a”.|não varia
a pesar de|in spite of|apesar de|B1|Expresa un obstáculo que no impide algo.|Salimos a pesar de la lluvia.|Saímos apesar da chuva.|pese a|gracias a||Com verbo conjugado: a pesar de que.|não varia
puesto que|given that|visto que|B2|Presenta una causa conocida.|Puesto que nadie se opone, empezamos.|Visto que ninguém se opõe, começamos.|dado que; ya que|||Pode abrir a frase; porque, em geral, não.|não varia
en cambio|on the other hand|já, por outro lado|B1|Contrasta dos elementos.|Yo madrugo; mi hermana, en cambio, trasnocha.|Eu acordo cedo; já a minha irmã vai dormir tarde.|por el contrario|||Contrasta; não anula a ideia anterior.|não varia
si bien|although|embora|C1|Admite un hecho que limita lo dicho.|Si bien es caro, compensa.|Embora seja caro, compensa.|aunque|||Com indicativo, ao contrário de “embora”.|não varia
habida cuenta de|in view of|tendo em conta|C2|Considerando algo.|Habida cuenta de los datos, conviene esperar.|Tendo em conta os dados, convém esperar.|teniendo en cuenta|||Muito formal.|não varia`,
  "Colocações": `
tomar una decisión|to make a decision|tomar uma decisão|A2|Decidir.|Hay que tomar una decisión hoy.|É preciso tomar uma decisão hoje.|decidir||tomar una decisión difícil|Não “hacer una decisión”.|tomar decisiones
hacer una pregunta|to ask a question|fazer uma pergunta|A1|Preguntar.|¿Puedo hacer una pregunta?|Posso fazer uma pergunta?|preguntar|responder||Perguntar por alguém: preguntar por.|hacer preguntas
dar un paseo|to go for a walk|dar um passeio|A2|Caminar por gusto.|Damos un paseo después de cenar.|Damos um passeio depois do jantar.|pasear||||dar paseos
prestar atención|to pay attention|prestar atenção|A2|Escuchar o mirar con interés.|Presta atención a los plazos.|Preste atenção aos prazos.|atender|distraerse|prestar atención a||sem plural
correr un riesgo|to run a risk|correr um risco|B2|Exponerse a un peligro.|No quiero correr riesgos.|Não quero correr riscos.|arriesgarse||correr el riesgo de||correr riesgos
cometer un error|to make a mistake|cometer um erro|B1|Equivocarse.|Cometí un error al firmar.|Cometi um erro ao assinar.|equivocarse|acertar|cometer un error grave|Não “hacer un error”.|cometer errores
llevar a cabo|to carry out|realizar|B2|Hacer algo hasta completarlo.|Llevaron a cabo el proyecto.|Realizaram o projeto.|realizar|abandonar|llevar a cabo un plan|O verbo muda; a cabo é fixo.|não varia
poner en marcha|to start up, to launch|pôr em andamento|B2|Hacer que algo empiece a funcionar.|Pusieron en marcha un plan nuevo.|Puseram em andamento um plano novo.|iniciar|detener|poner en marcha un proyecto||não varia
sacar provecho de|to take advantage of|tirar proveito de|C1|Obtener un beneficio.|Sacó provecho de la situación.|Tirou proveito da situação.|aprovechar|desaprovechar|sacar el máximo provecho||não varia
dar pie a|to give rise to|dar margem a|C1|Ser la causa u ocasión de algo.|El texto da pie a dudas.|O texto dá margem a dúvidas.|suscitar||dar pie a malentendidos||não varia`,
  "Fórmulas formais": `
Estimado señor, estimada señora|Dear Sir, Dear Madam|Prezado senhor, prezada senhora|B1|Saludo inicial de una carta formal.|Estimada señora Ruiz:|Prezada senhora Ruiz:|||Muy señor mío (mais antigo)|Depois do cumprimento vão dois-pontos, não vírgula.|Estimados señores
Atentamente|Yours faithfully|Atenciosamente|B1|Despedida formal.|Atentamente, Laura Gil|Atenciosamente, Laura Gil|Cordialmente|Un abrazo||Atenciosamente não se usa em espanhol.|não varia
Le agradecería que|I would be grateful if you|Agradeceria se|B2|Fórmula para pedir algo con cortesía.|Le agradecería que me respondiera pronto.|Agradeceria se me respondesse logo.|||le agradecería que + imperfecto de subjuntivo|Não se usa si depois.|Les agradecería que
Me dirijo a usted para|I am writing to you in order to|Dirijo-me ao senhor para|B2|Fórmula para presentar el motivo de una carta.|Me dirijo a usted para solicitar información.|Dirijo-me ao senhor para solicitar informações.|||me dirijo a usted con el fin de|Verbo com j: dirijo.|Nos dirigimos a ustedes
Quedo a la espera de|I look forward to|Fico no aguardo de|B2|Indica que se espera respuesta.|Quedo a la espera de sus noticias.|Fico no aguardo de notícias suas.|||quedar a la espera de una respuesta|Não “en el aguardo”.|Quedamos a la espera de
a quien corresponda|to whom it may concern|a quem possa interessar|B2|Se usa cuando no se conoce al destinatario.|A quien corresponda:|A quem possa interessar:|||certifico a quien corresponda||não varia
por la presente|hereby|pela presente|C1|Mediante esta carta.|Por la presente, le comunico mi renuncia.|Pela presente, comunico-lhe a minha renúncia.|mediante este escrito|||Muito formal: solicitudes e contratos.|não varia
huelga decir que|needless to say|nem é preciso dizer que|C2|No hace falta decirlo.|Huelga decir que estamos agradecidos.|Nem é preciso dizer que estamos gratos.|sobra decir que|||Do verbo holgar; não tem relação com greve.|não varia
a mi juicio|in my opinion|a meu ver|C1|En mi opinión.|A mi juicio, el plan es viable.|A meu ver, o plano é viável.|en mi opinión; a mi parecer|||Mais formal do que “yo creo que”.|a nuestro juicio
no cabe duda de que|there is no doubt that|não há dúvida de que|B2|Es seguro.|No cabe duda de que mejorará.|Não há dúvida de que vai melhorar.|es indudable que|está por ver si||Com de que. Leva indicativo.|não varia`,
};
const slug = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]+/g, "-");
const list = (s) => (s ? s.split(/[;,]\s*/).filter(Boolean) : []);
/** Plural regular de "el/la + nome"; null quando não é um nome com artigo. */
export function plural(es) {
  const m = es.match(/^(el|la) (\S+)((?: \S+)*)$/);
  if (!m || es.includes(",")) return null;
  const one = (w) => (/[íú]n$|[áéíóú]n$/.test(w) ? w.replace(/([áéíóú])n$/, (_, v) => "aeiou"["áéíóú".indexOf(v)] + "nes") : /z$/.test(w) ? w.slice(0, -1) + "ces" : /[aeiouáéó]$/.test(w) ? w + "s" : w + "es");
  const adj = m[3].trim();
  return `${m[1] === "el" ? "los" : "las"} ${one(m[2])}${adj ? " " + (/ /.test(adj) ? adj : one(adj)) : ""}`;
}
export const THEMES = Object.entries(RAW).map(([name, raw]) => ({
  id: slug(name), name,
  words: raw.trim().split("\n").map((line) => {
    const [es, en, pt, level, def, ex, exPt, syn, ant, col, note, pl] = line.split("|").map((x) => x?.trim() || "");
    const gender = /^el .*, la |^el (\S+), la /.test(es) ? "masculino e feminino" : /^(el|los) /.test(es) ? "masculino" : /^(la|las) /.test(es) ? "feminino" : "";
    return { id: slug(es), es, en, pt, level, def, ex, exPt, syn, ant, col: list(col), note, gender: es === "el vaso, la copa" ? "vaso é masculino; copa, feminino" : gender, plural: pl || plural(es) || "" };
  }),
}));
export const WORDS = THEMES.flatMap((t) => t.words.map((w) => ({ ...w, theme: t.id, themeName: t.name })));
