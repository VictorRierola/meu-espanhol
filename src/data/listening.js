import { C2_LISTENING } from "./c2.js";
// Escuta. audioText usa " — " para mudar de voz. o[0] é a certa; o motor embaralha.
export const LISTENING_BANK = [
 {
  "id": "li-1",
  "level": "A1",
  "title": "En la cafetería",
  "situacion": "Situação cotidiana",
  "audioText": "Buenos días, ¿qué le pongo? — Buenos días, un café con leche y un cruasán, por favor. — Muy bien, ¿algo más? — No, eso es todo, gracias. ¿Cuánto es? — Son tres euros con veinte.",
  "questions": [
   {
    "q": "¿Qué pide el cliente?",
    "skill": "informacion-especifica-audio",
    "o": [
     "Un café con leche y un cruasán",
     "Un té y una tostada",
     "Un zumo y un cruasán"
    ],
    "x": "El cliente dice claramente 'un café con leche y un cruasán'."
   },
   {
    "q": "¿Cuánto tiene que pagar?",
    "skill": "numeros-datos",
    "o": [
     "3,20 €",
     "2,20 €",
     "13,20 €"
    ],
    "x": "El camarero dice 'son tres euros con veinte'."
   }
  ],
  "difficulty": 1,
  "estimatedTime": 60
 },
 {
  "id": "li-2",
  "level": "A1",
  "title": "Presentaciones",
  "situacion": "Diálogo",
  "audioText": "Hola, me llamo Sofía. ¿Y tú cómo te llamas? — Me llamo Diego, encantado. — Encantada. ¿De dónde eres, Diego? — Soy de México, ¿y tú? — Yo soy de España, de Valencia.",
  "questions": [
   {
    "q": "¿Cómo se llama la segunda persona que habla?",
    "skill": "informacion-especifica-audio",
    "o": [
     "Diego",
     "Sofía",
     "Valencia"
    ],
    "x": "Se presenta diciendo 'me llamo Diego'."
   },
   {
    "q": "¿De dónde es Sofía?",
    "skill": "informacion-especifica-audio",
    "o": [
     "De Valencia, España",
     "De México",
     "De Argentina"
    ],
    "x": "Sofía dice 'soy de España, de Valencia'."
   }
  ],
  "difficulty": 1,
  "estimatedTime": 50
 },
 {
  "id": "li-3",
  "level": "A2",
  "title": "Anuncio de radio",
  "situacion": "Artigo",
  "audioText": "Atención, oyentes: este fin de semana, grandes rebajas en el centro comercial Las Rosas. Toda la ropa de invierno con un cincuenta por ciento de descuento, solo sábado y domingo, de diez de la mañana a diez de la noche.",
  "questions": [
   {
    "q": "¿Qué se anuncia?",
    "skill": "idea-principal-audio",
    "o": [
     "Rebajas de ropa de invierno",
     "Una nueva tienda",
     "Un concierto"
    ],
    "x": "El anuncio trata de rebajas ('cincuenta por ciento de descuento') en ropa de invierno."
   },
   {
    "q": "¿Qué descuento hay?",
    "skill": "numeros-datos",
    "o": [
     "50%",
     "25%",
     "75%"
    ],
    "x": "Se menciona explícitamente 'un cincuenta por ciento de descuento'."
   },
   {
    "q": "¿Hasta qué hora hay rebajas?",
    "skill": "numeros-datos",
    "o": [
     "Hasta las 10 de la noche",
     "Hasta las 8 de la tarde",
     "Hasta la medianoche"
    ],
    "x": "El anuncio dice 'de diez de la mañana a diez de la noche'."
   }
  ],
  "difficulty": 2,
  "estimatedTime": 70
 },
 {
  "id": "li-4",
  "level": "A2",
  "title": "Llamada para reservar mesa",
  "situacion": "Diálogo",
  "audioText": "Restaurante El Rincón, buenas tardes. — Hola, quería reservar una mesa para esta noche. — Muy bien, ¿para cuántas personas? — Para cuatro. — ¿A qué hora? — A las nueve, si es posible. — Perfecto, mesa para cuatro a las nueve. ¿A nombre de quién? — A nombre de Carla.",
  "questions": [
   {
    "q": "¿Para cuántas personas es la reserva?",
    "skill": "numeros-datos",
    "o": [
     "Cuatro",
     "Dos",
     "Nueve"
    ],
    "x": "El cliente dice 'para cuatro'."
   },
   {
    "q": "¿A qué hora es la reserva?",
    "skill": "numeros-datos",
    "o": [
     "A las 9",
     "A las 4",
     "A las 9 de la mañana"
    ],
    "x": "Reservan 'a las nueve' (de la noche, por el contexto)."
   },
   {
    "q": "¿A nombre de quién queda la reserva?",
    "skill": "informacion-especifica-audio",
    "o": [
     "De Carla",
     "Del restaurante",
     "No se dice"
    ],
    "x": "La reserva queda 'a nombre de Carla'."
   }
  ],
  "difficulty": 2,
  "estimatedTime": 70
 },
 {
  "id": "li-5",
  "level": "B1",
  "title": "Mensaje de voz",
  "situacion": "Situação cotidiana",
  "audioText": "Hola, soy Marta, te llamo porque al final no voy a poder ir a la reunión de mañana, me ha surgido un imprevisto en el trabajo. ¿Podrías avisar a los demás y reprogramarla para el jueves? Cualquier cosa, me escribes por WhatsApp. Gracias, un beso.",
  "questions": [
   {
    "q": "¿Por qué llama Marta?",
    "skill": "idea-principal-audio",
    "o": [
     "Para decir que no puede ir",
     "Para confirmar que va",
     "Para invitar a una fiesta"
    ],
    "x": "Marta dice que 'no voy a poder ir a la reunión'."
   },
   {
    "q": "¿Qué pide Marta?",
    "skill": "informacion-especifica-audio",
    "o": [
     "Cambiar la reunión al jueves",
     "Cancelar la reunión",
     "Hacer la reunión sin ella"
    ],
    "x": "Pide avisar a los demás y reprogramar 'para el jueves'."
   },
   {
    "q": "¿Cómo prefiere que le contesten?",
    "skill": "informacion-especifica-audio",
    "o": [
     "Por WhatsApp",
     "Por teléfono",
     "Por correo electrónico"
    ],
    "x": "Dice 'cualquier cosa, me escribes por WhatsApp'."
   }
  ],
  "difficulty": 3,
  "estimatedTime": 90
 },
 {
  "id": "li-6",
  "level": "B1",
  "title": "Entrevista de trabajo",
  "situacion": "Diálogo",
  "audioText": "Cuénteme, ¿por qué le interesa este puesto? — Bueno, llevo cinco años trabajando en marketing digital y creo que puedo aportar mucho al equipo, además siempre he admirado los proyectos de esta empresa. — Muy bien. ¿Y cuál diría que es su mayor punto débil? — Diría que a veces soy demasiado perfeccionista y me cuesta delegar tareas, aunque estoy trabajando en ello.",
  "questions": [
   {
    "q": "¿Cuánta experiencia tiene el candidato en marketing digital?",
    "skill": "numeros-datos",
    "o": [
     "Cinco años",
     "Dos años",
     "Diez años"
    ],
    "x": "Dice 'llevo cinco años trabajando en marketing digital'."
   },
   {
    "q": "Según el candidato, ¿cuál es su punto débil?",
    "skill": "informacion-especifica-audio",
    "o": [
     "Es demasiado perfeccionista",
     "Tiene poca experiencia",
     "No sabe trabajar en equipo"
    ],
    "x": "Dice 'a veces soy demasiado perfeccionista y me cuesta delegar'."
   },
   {
    "q": "¿Qué actitud tiene el candidato ante ese punto débil?",
    "skill": "inferencia-audio",
    "o": [
     "Intenta mejorarlo",
     "Prefiere ignorarlo",
     "Cree que es una ventaja"
    ],
    "x": "Añade 'aunque estoy trabajando en ello', lo que muestra una actitud proactiva."
   }
  ],
  "difficulty": 3,
  "estimatedTime": 100
 },
 {
  "id": "li-7",
  "level": "B2",
  "title": "Noticia de radio",
  "situacion": "Artigo",
  "audioText": "Y en la última hora: el gobierno ha anunciado hoy un nuevo plan para fomentar el uso de la bicicleta en las grandes ciudades. El plan incluye la ampliación de los carriles bici en un treinta por ciento durante los próximos dos años, además de subvenciones para la compra de bicicletas eléctricas. Según el ministerio, el objetivo es reducir la contaminación y mejorar la movilidad urbana.",
  "questions": [
   {
    "q": "¿Cuál es el tema principal de la noticia?",
    "skill": "idea-principal-audio",
    "o": [
     "Un plan para fomentar la bicicleta",
     "Un nuevo impuesto al coche",
     "La construcción de un nuevo metro"
    ],
    "x": "La noticia gira en torno al 'nuevo plan para fomentar el uso de la bicicleta'."
   },
   {
    "q": "¿En cuánto se ampliarán los carriles bici?",
    "skill": "numeros-datos",
    "o": [
     "30%",
     "10%",
     "50%"
    ],
    "x": "Se menciona 'un treinta por ciento'."
   },
   {
    "q": "¿Cuál es el objetivo declarado del plan, según la noticia?",
    "skill": "idea-principal-audio",
    "o": [
     "Contaminar menos y moverse mejor",
     "Recaudar más dinero",
     "Atraer a más turistas"
    ],
    "x": "El texto dice explícitamente 'el objetivo es reducir la contaminación y mejorar la movilidad urbana'."
   }
  ],
  "difficulty": 3,
  "estimatedTime": 110
 },
 {
  "id": "li-8",
  "level": "B2",
  "title": "Conversación sobre teletrabajo",
  "situacion": "Diálogo",
  "audioText": "Sinceramente, a mí el teletrabajo me encanta, ahorro tiempo de transporte y soy más productivo en casa. — Pues a mí me cuesta mucho concentrarme, echo de menos el ambiente de la oficina y el contacto con mis compañeros. Además, siento que trabajo más horas que antes, sin darme cuenta. — Es verdad que eso pasa, hay que poner límites claros, si no el trabajo se te mete en todos los rincones del día.",
  "questions": [
   {
    "q": "¿Qué opinión tiene la primera persona sobre el teletrabajo?",
    "skill": "inferencia-audio",
    "o": [
     "Muy positiva",
     "Muy negativa",
     "Indiferente"
    ],
    "x": "Dice 'a mí el teletrabajo me encanta' y menciona ventajas."
   },
   {
    "q": "¿Qué problema menciona la segunda persona?",
    "skill": "informacion-especifica-audio",
    "o": [
     "Le cuesta concentrarse",
     "No tiene buen wifi en casa",
     "Gana menos dinero"
    ],
    "x": "Menciona que le cuesta concentrarse y que trabaja más horas sin darse cuenta."
   },
   {
    "q": "¿Qué propone al final la primera persona?",
    "skill": "inferencia-audio",
    "o": [
     "Poner límites claros",
     "Volver siempre a la oficina",
     "Cambiar de trabajo"
    ],
    "x": "Dice 'hay que poner límites claros' como solución al problema mencionado."
   }
  ],
  "difficulty": 4,
  "estimatedTime": 110
 },
 {
  "id": "li-9",
  "level": "C1",
  "title": "Debate sobre inteligencia artificial",
  "situacion": "Artigo",
  "audioText": "Lo que resulta innegable es que la inteligencia artificial está transformando el mercado laboral a un ritmo que pocos anticiparon. Ahora bien, reducir el debate a un simple 'la IA nos quitará el trabajo' me parece, cuando menos, simplista. La cuestión de fondo no es si desaparecerán empleos, que sin duda lo harán, sino si seremos capaces de reconvertir a la fuerza laboral con la misma velocidad con la que cambia la tecnología. Ahí está el verdadero reto.",
  "questions": [
   {
    "q": "¿Cuál es la postura del hablante sobre el debate 'la IA nos quitará el trabajo'?",
    "skill": "inferencia-audio",
    "o": [
     "Le parece simplista",
     "La comparte del todo",
     "No opina sobre ella"
    ],
    "x": "Dice explícitamente que reducir el debate a esa frase 'me parece, cuando menos, simplista'."
   },
   {
    "q": "Según el hablante, ¿cuál es el verdadero reto?",
    "skill": "idea-principal-audio",
    "o": [
     "Formar a los trabajadores a tiempo",
     "Prohibir la inteligencia artificial",
     "Subir los salarios"
    ],
    "x": "Concluye que 'ahí está el verdadero reto': la capacidad de reconversión laboral."
   }
  ],
  "difficulty": 5,
  "estimatedTime": 130
 },
 {
  "id": "li-10",
  "level": "A2",
  "title": "En la consulta médica",
  "situacion": "Situação cotidiana",
  "audioText": "Buenas tardes, ¿qué le pasa? — Pues llevo dos días con dolor de garganta y un poco de fiebre. — A ver, abra la boca... sí, tiene la garganta un poco roja. Le voy a recetar un antibiótico, tómelo cada ocho horas durante una semana, y descanse todo lo posible.",
  "questions": [
   {
    "q": "¿Qué síntomas tiene el paciente?",
    "skill": "informacion-especifica-audio",
    "o": [
     "Dolor de garganta y fiebre",
     "Dolor de cabeza y tos",
     "Dolor de estómago"
    ],
    "x": "El paciente dice 'dolor de garganta y un poco de fiebre'."
   },
   {
    "q": "¿Cada cuánto debe tomar el antibiótico?",
    "skill": "numeros-datos",
    "o": [
     "Cada 8 horas",
     "Cada 4 horas",
     "Cada 12 horas"
    ],
    "x": "El médico indica 'cada ocho horas'."
   },
   {
    "q": "¿Durante cuánto tiempo debe tomarlo?",
    "skill": "numeros-datos",
    "o": [
     "Una semana",
     "Tres días",
     "Un mes"
    ],
    "x": "Se especifica 'durante una semana'."
   }
  ],
  "difficulty": 2,
  "estimatedTime": 70
 },
 {
  "id": "li-11",
  "level": "B1",
  "title": "Aeropuerto: embarque",
  "situacion": "Situação cotidiana",
  "audioText": "Atención, pasajeros del vuelo IB2045 con destino Buenos Aires: el embarque comenzará en quince minutos por la puerta 32. Se ruega a los pasajeros con niños pequeños y movilidad reducida que se acerquen primero a la puerta.",
  "questions": [
   {
    "q": "¿Cuál es el destino del vuelo?",
    "skill": "informacion-especifica-audio",
    "o": [
     "Buenos Aires",
     "Madrid",
     "Barcelona"
    ],
    "x": "Se anuncia 'vuelo IB2045 con destino Buenos Aires'."
   },
   {
    "q": "¿Por qué puerta se embarca?",
    "skill": "numeros-datos",
    "o": [
     "Puerta 32",
     "Puerta 15",
     "Puerta 45"
    ],
    "x": "El anuncio dice 'por la puerta 32'."
   },
   {
    "q": "¿Quiénes deben acercarse primero a la puerta?",
    "skill": "informacion-especifica-audio",
    "o": [
     "Familias con niños pequeños",
     "Pasajeros de primera clase",
     "Los que llegan tarde"
    ],
    "x": "Se pide prioridad para 'pasajeros con niños pequeños y movilidad reducida'."
   }
  ],
  "difficulty": 3,
  "estimatedTime": 80
 },
 {
  "id": "li-12",
  "level": "B2",
  "title": "Reclamación en una tienda",
  "situacion": "Diálogo",
  "audioText": "Mire, compré esta lavadora hace dos semanas y ya no funciona, hace un ruido rarísimo y no centrifuga bien. — Lo siento mucho, ¿trae usted el recibo de compra? — Sí, aquí lo tiene. — Perfecto, dado que está dentro del periodo de garantía, podemos cambiársela por una nueva o repararla sin coste, usted decide. — Prefiero que la cambien, la verdad, ya he perdido bastante tiempo con esto.",
  "questions": [
   {
    "q": "¿Cuál es el problema del cliente?",
    "skill": "informacion-especifica-audio",
    "o": [
     "Hace ruido y no centrifuga",
     "Llegó con un golpe",
     "Nunca recibió el pedido"
    ],
    "x": "El cliente describe el problema: 'hace un ruido rarísimo y no centrifuga bien'."
   },
   {
    "q": "¿Qué opciones le da la tienda?",
    "skill": "informacion-especifica-audio",
    "o": [
     "Cambiarla o repararla gratis",
     "Devolverle el dinero",
     "Ninguna, no hay garantía"
    ],
    "x": "La empleada ofrece 'cambiársela por una nueva o repararla sin coste'."
   },
   {
    "q": "¿Qué decide el cliente?",
    "skill": "informacion-especifica-audio",
    "o": [
     "Que se la cambien",
     "Que se la reparen",
     "Pedir el dinero de vuelta"
    ],
    "x": "El cliente dice 'prefiero que la cambien'."
   }
  ],
  "difficulty": 4,
  "estimatedTime": 100
 },
 {
  "id": "li-13",
  "level": "A1",
  "title": "Números de teléfono",
  "situacion": "Situação cotidiana",
  "audioText": "Perdona, ¿me das tu número de teléfono? — Claro, es el seis cuatro dos, quince, veinte, treinta y ocho. — A ver, repite, por favor. — Seis cuatro dos, uno cinco, dos cero, tres ocho.",
  "questions": [
   {
    "q": "¿Qué está pidiendo la primera persona?",
    "skill": "idea-principal-audio",
    "o": [
     "Un número de teléfono",
     "Una dirección",
     "Un correo electrónico"
    ],
    "x": "Pregunta directamente '¿me das tu número de teléfono?'."
   },
   {
    "q": "¿Cuál es el número de teléfono mencionado?",
    "skill": "numeros-datos",
    "o": [
     "642 15 20 38",
     "642 51 02 83",
     "624 15 20 38"
    ],
    "x": "El número se repite dos veces como '642, 15, 20, 38'."
   }
  ],
  "difficulty": 1,
  "estimatedTime": 55
 },
 {
  "id": "li-14",
  "level": "B1",
  "title": "Previsión del tiempo",
  "situacion": "Artigo",
  "audioText": "Para mañana se esperan cielos nublados por la mañana, con posibilidad de lluvias débiles a partir del mediodía, sobre todo en la zona norte. Las temperaturas rondarán los quince grados de máxima y los ocho de mínima. Se recomienda llevar paraguas si va a salir por la tarde.",
  "questions": [
   {
    "q": "¿Qué se espera a partir del mediodía?",
    "skill": "informacion-especifica-audio",
    "o": [
     "Posibles lluvias débiles",
     "Sol y calor",
     "Nieve"
    ],
    "x": "Se anuncia 'posibilidad de lluvias débiles a partir del mediodía'."
   },
   {
    "q": "¿Cuál será la temperatura máxima?",
    "skill": "numeros-datos",
    "o": [
     "15 grados",
     "8 grados",
     "25 grados"
    ],
    "x": "Se indica 'quince grados de máxima'."
   },
   {
    "q": "¿Qué recomendación se da?",
    "skill": "informacion-especifica-audio",
    "o": [
     "Llevar paraguas por la tarde",
     "Llevar abrigo de invierno",
     "Quedarse en casa"
    ],
    "x": "Se recomienda 'llevar paraguas si va a salir por la tarde'."
   }
  ],
  "difficulty": 3,
  "estimatedTime": 80
 },
 {
  "id": "li-15",
  "level": "C1",
  "title": "Entrevista a una escritora",
  "situacion": "Artigo",
  "audioText": "Lo curioso de escribir esta novela fue que, al principio, tenía clarísimo el final, y sin embargo, a medida que los personajes iban cobrando vida propia, ese final dejó de tener sentido. Tuve que rendirme a la evidencia de que la historia sabía mejor que yo hacia dónde quería ir. Así que, contra todo pronóstico, terminé reescribiendo el último tercio del libro casi desde cero.",
  "questions": [
   {
    "q": "¿Qué le pasó a la escritora con el final de la novela?",
    "skill": "inferencia-audio",
    "o": [
     "Lo cambió, porque ya no tenía sentido",
     "Lo mantuvo tal como lo había pensado",
     "No consiguió escribirlo"
    ],
    "x": "Dice que el final inicial 'dejó de tener sentido' y tuvo que reescribir el último tercio."
   },
   {
    "q": "¿Qué actitud transmite la escritora?",
    "skill": "inferencia-audio",
    "o": [
     "Aceptación",
     "Arrepentimiento",
     "Indiferencia"
    ],
    "x": "La frase 'tuve que rendirme a la evidencia' transmite aceptación, no frustración destructiva."
   }
  ],
  "difficulty": 5,
  "estimatedTime": 120
 },
 {
  "id": "li-16",
  "level": "A2",
  "title": "Invitación a una fiesta",
  "situacion": "Diálogo",
  "audioText": "Oye, el sábado hago una fiesta en mi casa por mi cumpleaños, ¿te apuntas? — ¡Claro que sí! ¿A qué hora empieza? — Sobre las nueve de la noche, y no hace falta traer nada, solo tus ganas de bailar. — Perfecto, ahí estaré. ¿Puedo llevar a mi hermana?— Sí, claro, cuantos más, mejor.",
  "questions": [
   {
    "q": "¿Por qué motivo es la fiesta?",
    "skill": "informacion-especifica-audio",
    "o": [
     "Un cumpleaños",
     "Una graduación",
     "Una boda"
    ],
    "x": "Se dice 'hago una fiesta en mi casa por mi cumpleaños'."
   },
   {
    "q": "¿A qué hora empieza la fiesta?",
    "skill": "numeros-datos",
    "o": [
     "A las 9 de la noche",
     "A las 7",
     "A las 9 de la mañana"
    ],
    "x": "Se dice 'sobre las nueve de la noche'."
   },
   {
    "q": "¿Qué se le permite llevar a la invitada?",
    "skill": "informacion-especifica-audio",
    "o": [
     "A su hermana",
     "Comida",
     "Un regalo obligatorio"
    ],
    "x": "El anfitrión responde que sí puede llevar a su hermana: 'cuantos más, mejor'."
   }
  ],
  "difficulty": 2,
  "estimatedTime": 70
 }
];
LISTENING_BANK.push(...C2_LISTENING);
