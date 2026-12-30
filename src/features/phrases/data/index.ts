import type { Phrase, PhraseGroup } from "@/features/phrases/types"
import type { CefrLevel } from "@/libs/cefr"

type Row = [en: string, es: string, level: CefrLevel]

function group(id: string, title: string, rows: Row[]): PhraseGroup {
  return {
    id,
    title,
    phrases: rows.map(([en, es, level], i) => ({
      id: `phrase-${id}-${i + 1}`,
      en,
      es,
      level
    }))
  }
}

/** Frases completas listas para usar, agrupadas por situación. */
export const PHRASE_GROUPS: PhraseGroup[] = [
  group("greetings", "Saludar y despedirse", [
    ["Nice to meet you.", "Mucho gusto.", "A1"],
    ["How's it going?", "¿Cómo va todo?", "A1"],
    ["Long time no see!", "¡Cuánto tiempo sin verte!", "A2"],
    ["What have you been up to?", "¿Qué has hecho últimamente?", "B1"],
    ["Say hi to your family for me.", "Saluda a tu familia de mi parte.", "A2"],
    ["I have to go. Talk soon!", "Me tengo que ir. ¡Hablamos pronto!", "A1"],
    ["Take care!", "¡Cuídate!", "A1"],
    ["Have a good one!", "¡Que te vaya bien!", "A2"]
  ]),
  group("understanding", "Cuando no entiendes", [
    ["Sorry, could you say that again?", "Perdón, ¿lo puedes repetir?", "A1"],
    [
      "Could you speak a little slower, please?",
      "¿Puedes hablar un poco más despacio, por favor?",
      "A1"
    ],
    ["What does that mean?", "¿Qué significa eso?", "A1"],
    ["How do you spell that?", "¿Cómo se deletrea?", "A1"],
    ["I didn't catch that.", "No alcancé a entender eso.", "A2"],
    [
      "What do you call this in English?",
      "¿Cómo se llama esto en inglés?",
      "A2"
    ],
    ["Do you mean this one?", "¿Te refieres a este?", "A2"],
    ["Let me see if I got this right.", "A ver si entendí bien.", "B1"]
  ]),
  group("restaurant", "En un restaurante", [
    ["A table for two, please.", "Una mesa para dos, por favor.", "A1"],
    ["Could I see the menu?", "¿Puedo ver el menú?", "A1"],
    ["What do you recommend?", "¿Qué me recomienda?", "A2"],
    ["I'll have the same.", "Quiero lo mismo.", "A2"],
    ["Does this have any nuts in it?", "¿Esto lleva frutos secos?", "A2"],
    ["Could we get some more water?", "¿Nos trae más agua?", "A2"],
    ["This isn't what I ordered.", "Esto no es lo que pedí.", "A2"],
    ["Can we split the bill?", "¿Podemos dividir la cuenta?", "B1"]
  ]),
  group("shopping", "De compras", [
    ["How much is this?", "¿Cuánto cuesta esto?", "A1"],
    ["I'm just looking, thanks.", "Solo estoy mirando, gracias.", "A1"],
    [
      "Do you have this in a smaller size?",
      "¿Tiene esto en una talla más pequeña?",
      "A2"
    ],
    ["Where are the fitting rooms?", "¿Dónde están los probadores?", "A2"],
    ["I'll take it.", "Me lo llevo.", "A1"],
    ["Can I pay by card?", "¿Puedo pagar con tarjeta?", "A1"],
    ["Can I get a refund?", "¿Me pueden devolver el dinero?", "A2"],
    [
      "It's a little out of my price range.",
      "Se me sale un poco del presupuesto.",
      "B2"
    ]
  ]),
  group("travel", "Aeropuerto y hotel", [
    ["Where is gate twelve?", "¿Dónde está la puerta doce?", "A1"],
    ["I'm here on vacation.", "Estoy aquí de vacaciones.", "A1"],
    ["Could I have a window seat?", "¿Me da un asiento de ventana?", "A2"],
    ["My suitcase didn't arrive.", "Mi maleta no llegó.", "A2"],
    [
      "I have a reservation under Gómez.",
      "Tengo una reserva a nombre de Gómez.",
      "A2"
    ],
    ["What time is checkout?", "¿A qué hora es la salida?", "A2"],
    [
      "The air conditioning isn't working.",
      "El aire acondicionado no funciona.",
      "A2"
    ],
    ["Could you call me a cab?", "¿Me puede pedir un taxi?", "B1"]
  ]),
  group("directions", "En la calle", [
    [
      "Excuse me, is there a pharmacy near here?",
      "Disculpe, ¿hay una farmacia cerca?",
      "A1"
    ],
    ["How do I get to the station?", "¿Cómo llego a la estación?", "A1"],
    ["Is it far from here?", "¿Está lejos de aquí?", "A1"],
    ["Can I walk there?", "¿Puedo ir a pie?", "A1"],
    ["I think I'm lost.", "Creo que estoy perdido.", "A1"],
    ["Does this bus go downtown?", "¿Este bus va al centro?", "A2"],
    ["Where should I get off?", "¿Dónde me debo bajar?", "A2"],
    ["You can't miss it.", "No tiene pérdida.", "B1"]
  ]),
  group("phone", "Llamadas y mensajes", [
    ["Hi, this is Andrea.", "Hola, soy Andrea.", "A1"],
    ["Can you hear me?", "¿Me oyes?", "A1"],
    ["You're breaking up.", "Se te corta la voz.", "B1"],
    ["Can I call you back later?", "¿Te puedo llamar más tarde?", "A2"],
    ["I'll text you the address.", "Te escribo la dirección.", "A2"],
    [
      "Sorry, I think you have the wrong number.",
      "Disculpe, creo que se equivocó de número.",
      "A2"
    ],
    ["Would you like to leave a message?", "¿Quiere dejar un mensaje?", "B1"],
    [
      "Sorry, I just saw your message.",
      "Perdón, acabo de ver tu mensaje.",
      "A2"
    ]
  ]),
  group("work", "En el trabajo", [
    ["Do you have a minute?", "¿Tienes un minuto?", "A2"],
    ["I'm working on it.", "Estoy en eso.", "A2"],
    ["Could you send me the file?", "¿Me puedes enviar el archivo?", "A2"],
    [
      "I'll get back to you by Friday.",
      "Te respondo a más tardar el viernes.",
      "B1"
    ],
    [
      "Just a quick reminder about tomorrow.",
      "Solo un recordatorio rápido sobre mañana.",
      "B1"
    ],
    ["Can we push the meeting back?", "¿Podemos aplazar la reunión?", "B2"],
    ["I'm on the same page.", "Pienso igual que tú.", "B2"],
    ["Let's wrap it up here.", "Terminemos aquí.", "B2"]
  ]),
  group("plans", "Hacer planes", [
    ["Are you free on Saturday?", "¿Estás libre el sábado?", "A1"],
    ["Do you want to grab a coffee?", "¿Quieres ir por un café?", "A2"],
    ["What time works for you?", "¿A qué hora te sirve?", "A2"],
    ["Sounds good to me.", "Me parece bien.", "A2"],
    ["I'm running late.", "Voy tarde.", "A2"],
    ["I'm on my way.", "Voy en camino.", "A2"],
    ["Can I take a rain check?", "¿Lo dejamos para otro día?", "B2"],
    ["I'm looking forward to it.", "Tengo muchas ganas.", "B1"]
  ]),
  group("feelings", "Emociones y apoyo", [
    ["I'm so happy for you!", "¡Me alegro mucho por ti!", "A2"],
    ["Is everything okay?", "¿Está todo bien?", "A1"],
    ["I'm sorry to hear that.", "Lamento oír eso.", "A2"],
    ["Don't worry about it.", "No te preocupes por eso.", "A2"],
    ["I'm here if you need anything.", "Aquí estoy si necesitas algo.", "A2"],
    ["I've had a long day.", "He tenido un día largo.", "B1"],
    ["It's not your fault.", "No es tu culpa.", "A2"],
    ["That means a lot to me.", "Eso significa mucho para mí.", "B1"]
  ]),
  group("emergency", "Emergencias", [
    ["I need help!", "¡Necesito ayuda!", "A1"],
    ["Call an ambulance!", "¡Llamen a una ambulancia!", "A1"],
    ["I've lost my passport.", "Perdí mi pasaporte.", "A2"],
    ["Someone stole my phone.", "Alguien me robó el teléfono.", "A2"],
    ["I don't feel well.", "No me siento bien.", "A1"],
    ["I'm allergic to penicillin.", "Soy alérgico a la penicilina.", "A2"],
    [
      "Where's the nearest hospital?",
      "¿Dónde está el hospital más cercano?",
      "A2"
    ],
    [
      "Is there anyone here who speaks Spanish?",
      "¿Hay alguien aquí que hable español?",
      "B1"
    ]
  ]),
  group("opinions", "Opinar y decidir", [
    ["I think so.", "Creo que sí.", "A1"],
    ["I'm not sure.", "No estoy seguro.", "A1"],
    ["It depends.", "Depende.", "A1"],
    ["That's a good point.", "Buen punto.", "B1"],
    ["I see what you mean.", "Entiendo lo que dices.", "B1"],
    ["It's up to you.", "Tú decides.", "B1"],
    ["I'd rather stay home.", "Prefiero quedarme en casa.", "B1"],
    ["Let me sleep on it.", "Déjame pensarlo hasta mañana.", "B2"]
  ]),
  group("housing", "Casa y arriendo", [
    [
      "Is the apartment still available?",
      "¿El apartamento sigue disponible?",
      "A2"
    ],
    ["How much is the deposit?", "¿De cuánto es el depósito?", "A2"],
    ["Are pets allowed?", "¿Se permiten mascotas?", "A2"],
    ["When can I move in?", "¿Cuándo me puedo mudar?", "A2"],
    ["The sink is leaking.", "El lavamanos tiene una fuga.", "B1"],
    ["The Wi-Fi isn't working.", "El wifi no funciona.", "A2"],
    [
      "Could you send someone to fix it?",
      "¿Puede enviar a alguien a arreglarlo?",
      "B1"
    ],
    ["The neighbors are really loud.", "Los vecinos hacen mucho ruido.", "A2"]
  ]),
  group("money", "Banco y dinero", [
    ["I'd like to open an account.", "Quiero abrir una cuenta.", "A2"],
    ["Is there an ATM near here?", "¿Hay un cajero cerca?", "A2"],
    ["My card was declined.", "Me rechazaron la tarjeta.", "B1"],
    ["Is there a fee?", "¿Cobran alguna comisión?", "A2"],
    ["Can you break a twenty?", "¿Me cambia un billete de veinte?", "B1"],
    ["I was charged twice.", "Me cobraron dos veces.", "B1"],
    ["I'd like to dispute a charge.", "Quiero reclamar un cobro.", "B2"],
    ["Keep the change.", "Quédese con el cambio.", "A2"]
  ]),
  group("health", "Médico y farmacia", [
    ["I'd like to make an appointment.", "Quiero pedir una cita.", "A2"],
    ["It hurts here.", "Me duele aquí.", "A1"],
    ["I have a sore throat.", "Me duele la garganta.", "A2"],
    ["How often should I take this?", "¿Cada cuánto debo tomar esto?", "A2"],
    ["Do I need a prescription?", "¿Necesito receta?", "B1"],
    ["I've been feeling dizzy.", "He estado con mareo.", "B1"],
    [
      "Do you have anything for a headache?",
      "¿Tiene algo para el dolor de cabeza?",
      "A2"
    ],
    ["Is it serious?", "¿Es grave?", "A2"]
  ]),
  group("tech", "Tecnología y videollamadas", [
    ["What's the Wi-Fi password?", "¿Cuál es la clave del wifi?", "A1"],
    [
      "My phone is about to die.",
      "Mi teléfono está a punto de apagarse.",
      "B1"
    ],
    ["You're on mute.", "Tienes el micrófono apagado.", "A2"],
    ["Can everyone see my screen?", "¿Todos ven mi pantalla?", "A2"],
    ["The page won't load.", "La página no carga.", "B1"],
    ["Have you tried restarting it?", "¿Ya probaste reiniciarlo?", "B1"],
    ["I can't log in.", "No puedo iniciar sesión.", "A2"],
    [
      "Let me share the link in the chat.",
      "Comparto el enlace en el chat.",
      "A2"
    ]
  ]),
  group("disagree", "Quejarse y poner límites", [
    ["I'm afraid there's been a mistake.", "Me temo que hay un error.", "B1"],
    ["Could I speak to the manager?", "¿Puedo hablar con el encargado?", "B1"],
    ["I'd rather not talk about it.", "Prefiero no hablar de eso.", "B1"],
    ["I see it differently.", "Yo lo veo de otra forma.", "B1"],
    ["That doesn't work for me.", "Eso no me sirve.", "B1"],
    [
      "Please don't take it personally.",
      "Por favor, no te lo tomes personal.",
      "B2"
    ],
    [
      "Let's agree to disagree.",
      "Dejémoslo así: cada uno con su opinión.",
      "B2"
    ],
    ["I need some time to think.", "Necesito tiempo para pensar.", "A2"]
  ]),
  group("dating", "Citas y amistad", [
    ["Do you come here often?", "¿Vienes mucho por aquí?", "A2"],
    [
      "Would you like to go out sometime?",
      "¿Te gustaría salir algún día?",
      "A2"
    ],
    ["I had a great time tonight.", "La pasé muy bien esta noche.", "A2"],
    ["Can I get your number?", "¿Me das tu número?", "A2"],
    ["We have a lot in common.", "Tenemos mucho en común.", "B1"],
    ["I'm seeing someone.", "Estoy saliendo con alguien.", "B1"],
    ["Let's just be friends.", "Mejor seamos solo amigos.", "A2"],
    ["Text me when you get home.", "Escríbeme cuando llegues a casa.", "A2"]
  ])
]

export const PHRASES: Phrase[] = PHRASE_GROUPS.flatMap((g) => g.phrases)
