/** Perguntas do teste de nível: leitura curta, escuta curta e uso prático. A primeira opção é a certa.
 *  A escuta só aparece quando o aparelho tem voz em espanhol. */
export const NIVEL = {
  A1: [
    { kind: "ler", text: "Hola, soy Marta. Vivo en Bilbao con mi hermano. Trabajo en una farmacia.", q: "¿Dónde trabaja Marta?", o: ["En una farmacia", "En Bilbao con su hermano", "En un hospital"] },
    { kind: "ouvir", text: "El tren a Toledo sale a las nueve y media.", q: "¿A qué hora sale el tren?", o: ["A las 9:30", "A las 9:15", "A las 10:30"] },
    { kind: "uso", q: "Entras en una tienda a las once de la mañana. Dices:", o: ["¡Buenos días!", "¡Buenas noches!", "¡Hasta luego!"] },
  ],
  A2: [
    { kind: "ler", text: "La piscina cierra el lunes por obras. El martes abre con el horario de siempre.", q: "¿Qué pasa el lunes?", o: ["No se puede nadar", "Hay un horario especial", "La piscina abre más tarde"] },
    { kind: "ouvir", text: "Al final no fuimos al cine porque Luis estaba enfermo, así que cenamos en casa.", q: "¿Qué hicieron?", o: ["Cenaron en casa", "Fueron al cine", "Fueron al médico"] },
    { kind: "uso", q: "Te ofrecen más comida y no quieres. Dices:", o: ["No, gracias, estaba muy bueno.", "No, de nada, estaba muy bueno.", "No, lo siento mucho por ti."] },
  ],
  B1: [
    { kind: "ler", text: "Aunque el piso es pequeño, no pienso mudarme hasta que termine la carrera.", q: "¿Qué va a hacer esta persona?", o: ["Quedarse mientras estudia", "Mudarse ya a un piso mayor", "Dejar la carrera"] },
    { kind: "ouvir", text: "Te llamaría esta noche, pero salgo tarde. Mejor escríbeme tú cuando llegues a casa.", q: "¿Qué pide la persona?", o: ["Que le escriban", "Que la llamen por la mañana", "Que vuelvan pronto"] },
    { kind: "uso", q: "Quieres aconsejar a un amigo cansado. Dices:", o: ["Yo que tú, descansaría un poco.", "Yo que tú, descansé un poco.", "Que tú, yo descanso un poco."] },
  ],
  B2: [
    { kind: "ler", text: "La medida, lejos de reducir el tráfico, lo ha desplazado a los barrios vecinos.", q: "Según el texto, la medida…", o: ["no ha resuelto el problema", "ha reducido el tráfico en todas partes", "aún no se ha aplicado"] },
    { kind: "ouvir", text: "Si me hubieran avisado con tiempo, habría cambiado el turno. Ahora ya no hay nada que hacer.", q: "¿Qué ocurrió?", o: ["No le avisaron a tiempo", "Cambió el turno", "Le avisaron y no quiso cambiar"] },
    { kind: "uso", q: "En una reunión, quieres discrepar con educación. Dices:", o: ["Entiendo tu postura, aunque no la comparto del todo.", "Entiendo tu postura, así que te equivocas y punto.", "No entiendo nada de lo que comparto."] },
  ],
  C1: [
    { kind: "ler", text: "El autor no oculta su simpatía por el personaje; de ahí que el retrato resulte, cuando menos, indulgente.", q: "El retrato del personaje es…", o: ["demasiado benévolo", "muy severo", "completamente neutral"] },
    { kind: "ouvir", text: "No es que el proyecto carezca de interés; es que, tal como está planteado, difícilmente saldrá adelante.", q: "¿Qué opina la persona?", o: ["El planteamiento es el problema", "El proyecto no interesa a nadie", "El proyecto saldrá adelante sin cambios"] },
    { kind: "uso", q: "¿Qué frase es adecuada en un informe formal?", o: ["Cabe señalar que los plazos no se han cumplido.", "Total, que los plazos ni de broma.", "Los plazos, pues nada, se han pasado."] },
  ],
  C2: [
    { kind: "ler", text: "Tan pródigo en promesas como parco en resultados, el alcalde se despidió entre aplausos de compromiso.", q: "¿Qué se deduce del texto?", o: ["Los aplausos no fueron sinceros", "El alcalde cumplió lo prometido", "El público estaba entusiasmado"] },
    { kind: "ouvir", text: "¡Menudo favor me has hecho! Ahora tengo que empezar desde cero.", q: "La persona…", o: ["se queja con ironía", "agradece la ayuda", "pide un favor"] },
    { kind: "uso", q: "“Quien incumpliere esta norma será sancionado.” ¿De dónde procede la frase?", o: ["De un reglamento", "De un mensaje entre amigos", "De un anuncio publicitario"] },
  ],
};
