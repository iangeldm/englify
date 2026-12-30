import type { ModuleEntry } from "@/features/modules/types"

/** Lecciones de uso práctico: gustos, get, sonidos, vivienda, presentaciones y variedades. */
export const EXTRA_PRACTICAL_MODULES: ModuleEntry[] = [
  {
    slug: "a1-likes-preferences",
    title: "Gustos y preferencias: like y would like",
    shortTitle: "Gustos y preferencias: like y would like",
    summary:
      "Decir qué te gusta con like, love y hate, y pedir algo con would like.",
    level: "A1",
    order: 4.85,
    category: "verbs",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "I like this song.",
        es: "Me gusta esta canción.",
        highlight: "I like",
        note: "En inglés la persona va primero: yo gusto de la canción."
      },
      {
        en: "She loves cooking.",
        es: "Le encanta cocinar.",
        highlight: "loves cooking"
      },
      {
        en: "I'd like a coffee, please.",
        es: "Quiero un café, por favor.",
        highlight: "I'd like",
        note: "I'd = I would. Es la forma amable de pedir."
      }
    ],
    spanishTraps: [
      {
        wrong: "Me like pizza.",
        right: "I like pizza.",
        why: "La persona es el sujeto: I, you, she. Nunca me, him o her al principio."
      },
      {
        wrong: "I like very much this place.",
        right: "I like this place very much.",
        why: "Very much va al final, después de la cosa que te gusta."
      },
      {
        wrong: "Do you like a coffee?",
        right: "Would you like a coffee?",
        why: "Do you like pregunta por gustos. Para ofrecer se usa would you like."
      }
    ],
    useCases: [
      {
        situation: "Conocer a alguien",
        context: "Preguntas por sus gustos.",
        en: "What do you like to do on weekends? — I love hiking.",
        es: "¿Qué te gusta hacer los fines de semana? — Me encanta el senderismo.",
        takeaway: "Después de like y love puedes usar -ing o to + verbo."
      },
      {
        situation: "Ofrecer algo en casa",
        context: "Llega una visita.",
        en: "Would you like something to drink? — Yes, please.",
        es: "¿Quieres algo de tomar? — Sí, por favor.",
        takeaway: "Responde Yes, please o No, thanks; no solo yes o no."
      }
    ],
    quickDrills: [
      {
        id: "a1likespr-1",
        type: "choice",
        prompt: "Le ofreces té a un amigo. ¿Qué dices?",
        options: [
          "Would you like some tea?",
          "Do you like some tea?",
          "You like tea?",
          "Do you would like tea?"
        ],
        answer: "Would you like some tea?",
        explanation: "Would you like es la forma de ofrecer."
      },
      {
        id: "a1likespr-2",
        type: "cloze",
        prompt: "Completa: a ella le gusta bailar.",
        sentence: "She ___ dancing.",
        options: ["likes", "like", "is like", "liking"],
        answer: "likes",
        explanation: "Con she, he o it el verbo lleva -s."
      },
      {
        id: "a1likespr-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "Him likes spicy food.",
        options: ["Him", "likes", "spicy", "food"],
        answer: "Him",
        explanation: "El sujeto es He: He likes spicy food."
      },
      {
        id: "a1likespr-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["I", "like", "your", "jacket", "a lot."],
        answer: "I like your jacket a lot.",
        explanation: "A lot va al final, después de la cosa."
      }
    ],
    neverForget: {
      mnemonicTitle: "Primero quien, luego qué",
      mnemonicRule:
        "En español la cosa va primero: «me gusta el café». En inglés va primero la persona: I like coffee. Si empiezas por la persona, la frase sale bien.",
      visualAnchor:
        "Señálate a ti mismo antes de señalar lo que te gusta: I... like... that.",
      recallCards: [
        {
          front: "Di en inglés: Me gusta esta ciudad.",
          back: "I like this city.",
          hint: "Empieza por I"
        },
        {
          front: "Di en inglés: Quiero un vaso de agua, por favor.",
          back: "I'd like a glass of water, please.",
          hint: "I'd like"
        },
        {
          front: "¿Qué cambia entre Do you like y Would you like?",
          back: "Do you like pregunta por gustos; would you like ofrece algo.",
          hint: "Gusto u oferta"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a1likespr-h1",
          title: "Tres gustos al día",
          action:
            "Di tres cosas que te gustan y una que no: I like..., I love..., I don't like...",
          frequency: "Cada día"
        },
        {
          id: "a1likespr-h2",
          title: "Pide en inglés",
          action: "Antes de pedir algo, piensa la frase con I'd like...",
          frequency: "Cuando compres comida"
        }
      ]
    }
  },
  {
    slug: "a2-another-both-either",
    title: "Another, other, both, either y neither",
    shortTitle: "Another, other, both, either y neither",
    summary:
      "Decir otro, otros, ambos, cualquiera de los dos y ninguno de los dos.",
    level: "A2",
    order: 7.6,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 7,
    labType: "none",
    realHooks: [
      {
        en: "Can I have another coffee?",
        es: "¿Me da otro café?",
        highlight: "another",
        note: "An + other: uno más. Se escribe junto."
      },
      {
        en: "Both answers are correct.",
        es: "Las dos respuestas son correctas.",
        highlight: "Both"
      },
      {
        en: "Either day works for me.",
        es: "Cualquiera de los dos días me sirve.",
        highlight: "Either",
        note: "Either es uno u otro, entre dos."
      }
    ],
    spanishTraps: [
      {
        wrong: "I want other coffee.",
        right: "I want another coffee.",
        why: "Uno más, en singular: another."
      },
      {
        wrong: "The others people left.",
        right: "The other people left.",
        why: "Antes de un sustantivo, other no lleva -s."
      },
      {
        wrong: "Neither of them don't speak English.",
        right: "Neither of them speaks English.",
        why: "Neither ya es negativo. No agregues otro not."
      }
    ],
    useCases: [
      {
        situation: "Elegir una hora",
        context: "Te ofrecen dos opciones.",
        en: "Morning or afternoon? — Either is fine.",
        es: "¿Mañana o tarde? — Cualquiera está bien.",
        takeaway: "Either is fine es la respuesta perfecta cuando te da igual."
      },
      {
        situation: "En una tienda",
        context: "Quieres ver más opciones.",
        en: "Do you have this in another color?",
        es: "¿Tiene esto en otro color?",
        takeaway:
          "Another va siempre con singular: another color, another size."
      }
    ],
    quickDrills: [
      {
        id: "a2another-1",
        type: "cloze",
        prompt: "Completa: uno más.",
        sentence: "Let's wait ___ five minutes.",
        options: ["another", "other", "others", "the others"],
        answer: "another",
        explanation:
          "Con un número que forma un bloque de tiempo también se usa another."
      },
      {
        id: "a2another-2",
        type: "choice",
        prompt: "No te gusta ninguna de las dos camisas. ¿Qué dices?",
        options: [
          "I like neither of them.",
          "I like either of them.",
          "I like both of them.",
          "I don't like neither of them."
        ],
        answer: "I like neither of them.",
        explanation: "Neither ya es negativo, así que el verbo va en positivo."
      },
      {
        id: "a2another-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "Where are the others students?",
        options: ["Where", "are", "others", "students"],
        answer: "others",
        explanation: "Antes de un sustantivo: the other students."
      },
      {
        id: "a2another-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["Both", "of", "my", "sisters", "live", "here."],
        answer: "Both of my sisters live here.",
        explanation: "Both va con plural."
      }
    ],
    neverForget: {
      mnemonicTitle: "Dos en la balanza",
      mnemonicRule:
        "Both son los dos. Either es uno de los dos. Neither es ninguno de los dos. Los tres hablan solo de dos cosas.",
      visualAnchor:
        "Una balanza con dos platos: llenos los dos (both), uno (either), vacíos (neither).",
      recallCards: [
        {
          front: "Di en inglés: ¿Otra pregunta?",
          back: "Another question?",
          hint: "Uno más"
        },
        {
          front: "Di en inglés: Cualquiera de los dos me sirve.",
          back: "Either works for me.",
          hint: "Uno u otro"
        },
        {
          front: "¿Cuándo lleva -s la palabra other?",
          back: "Solo cuando va sola: Some stay, others leave.",
          hint: "Sin sustantivo"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a2another-h1",
          title: "Decide en inglés",
          action: "Cuando tengas dos opciones, dilo: both, either o neither.",
          frequency: "Cada día"
        },
        {
          id: "a2another-h2",
          title: "Pide uno más",
          action:
            "Usa another tres veces: another minute, another coffee, another try.",
          frequency: "Cada día"
        }
      ]
    }
  },
  {
    slug: "a2-get-uses",
    title: "Los usos de get",
    shortTitle: "Los usos de get",
    summary:
      "Get con sentido de recibir, conseguir, llegar, volverse y entender.",
    level: "A2",
    order: 8.25,
    category: "verbs",
    featured: false,
    estimatedMinutes: 7,
    labType: "none",
    realHooks: [
      {
        en: "I got your message.",
        es: "Recibí tu mensaje.",
        highlight: "got",
        note: "Aquí get es recibir."
      },
      {
        en: "It's getting dark.",
        es: "Está oscureciendo.",
        highlight: "getting dark",
        note: "Get + adjetivo: cambiar de estado."
      },
      {
        en: "What time did you get home?",
        es: "¿A qué hora llegaste a casa?",
        highlight: "get home"
      }
    ],
    spanishTraps: [
      {
        wrong: "I arrived to home late.",
        right: "I got home late.",
        why: "Con home no va to. Get home es la forma más natural."
      },
      {
        wrong: "I put nervous.",
        right: "I got nervous.",
        why: "Ponerse nervioso, enojado o enfermo se dice con get."
      },
      {
        wrong: "I get up to work at eight (para decir «llego»).",
        right: "I get to work at eight.",
        why: "Get up es levantarse. Llegar es get to + lugar."
      }
    ],
    useCases: [
      {
        situation: "Aclarar una duda",
        context: "Alguien te explica algo y por fin lo entiendes.",
        en: "Oh, I get it now! Thanks.",
        es: "¡Ah, ya entiendo! Gracias.",
        takeaway: "I get it es entiendo. I don't get it es no lo entiendo."
      },
      {
        situation: "Hacer un favor",
        context: "Vas a la cocina y ofreces algo.",
        en: "I'm going to the kitchen. Can I get you anything?",
        es: "Voy a la cocina. ¿Te traigo algo?",
        takeaway: "Get + persona + cosa: traer algo a alguien."
      }
    ],
    quickDrills: [
      {
        id: "a2getuses-1",
        type: "choice",
        prompt: "¿Qué significa get en: She got a new job?",
        options: ["Consiguió", "Llegó", "Se volvió", "Entendió"],
        answer: "Consiguió",
        explanation: "Get + cosa suele ser conseguir, comprar o recibir."
      },
      {
        id: "a2getuses-2",
        type: "cloze",
        prompt: "Completa: me estoy enfermando.",
        sentence: "I think I'm ___ sick.",
        options: ["getting", "putting", "making", "going to"],
        answer: "getting",
        explanation: "Get + adjetivo describe el cambio."
      },
      {
        id: "a2getuses-3",
        type: "error",
        prompt: "¿Qué palabra sobra?",
        sentence: "Call me when you get to home.",
        options: ["Call", "when", "get", "to"],
        answer: "to",
        explanation: "Home, here y there van sin to: get home."
      },
      {
        id: "a2getuses-4",
        type: "order",
        prompt: "Ordena la pregunta:",
        options: ["How", "do", "I", "get", "to", "the", "airport?"],
        answer: "How do I get to the airport?",
        explanation: "Get to + lugar es llegar a."
      }
    ],
    neverForget: {
      mnemonicTitle: "Mira qué hay después de get",
      mnemonicRule:
        "Cosa: recibir o conseguir. Adjetivo: volverse. To + lugar: llegar. It: entender. La palabra siguiente te da el significado.",
      visualAnchor: "Get es una mano abierta: agarra lo que venga después.",
      recallCards: [
        {
          front: "Di en inglés: Me perdí.",
          back: "I got lost.",
          hint: "Get + adjetivo"
        },
        {
          front: "Di en inglés: ¿Dónde compraste eso?",
          back: "Where did you get that?",
          hint: "Get + cosa"
        },
        {
          front: "Di en inglés: No entiendo el chiste.",
          back: "I don't get the joke.",
          hint: "Get = entender"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a2getuses-h1",
          title: "Caza el get",
          action:
            "Encuentra tres get en una serie o canción y di qué significa cada uno.",
          frequency: "Cada día"
        },
        {
          id: "a2getuses-h2",
          title: "Cuenta tu mañana",
          action: "Usa get up, get dressed y get to work en tres frases.",
          frequency: "Cada mañana"
        }
      ]
    }
  },
  {
    slug: "a2-still-yet-already",
    title: "Still, yet, already y anymore",
    shortTitle: "Still, yet, already y anymore",
    summary:
      "Decir todavía, aún no, ya y ya no, y dónde va cada palabra en la frase.",
    level: "A2",
    order: 8.4,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "I'm still at work.",
        es: "Todavía estoy en el trabajo.",
        highlight: "still",
        note: "Still: la situación continúa."
      },
      {
        en: "Have you eaten yet?",
        es: "¿Ya comiste?",
        highlight: "yet"
      },
      {
        en: "I don't live there anymore.",
        es: "Ya no vivo ahí.",
        highlight: "anymore",
        note: "Ya no = not... anymore."
      }
    ],
    spanishTraps: [
      {
        wrong: "I already don't work there.",
        right: "I don't work there anymore.",
        why: "«Ya no» es not... anymore, nunca already."
      },
      {
        wrong: "I haven't finished still.",
        right: "I haven't finished yet.",
        why: "En negativo, todavía no es not... yet, y va al final."
      },
      {
        wrong: "Yet I'm waiting.",
        right: "I'm still waiting.",
        why: "Si algo continúa, usa still antes del verbo principal."
      }
    ],
    useCases: [
      {
        situation: "Seguimiento en el trabajo",
        context: "Te preguntan por una tarea.",
        en: "Is the report ready? — Not yet. I'm still checking the numbers.",
        es: "¿Está listo el informe? — Todavía no. Sigo revisando los números.",
        takeaway: "Not yet es una respuesta completa y amable."
      },
      {
        situation: "Invitación a comer",
        context: "Ya almorzaste y te invitan.",
        en: "Thanks, but I've already had lunch.",
        es: "Gracias, pero ya almorcé.",
        takeaway: "Already va entre have y el participio."
      }
    ],
    quickDrills: [
      {
        id: "a2stillye-1",
        type: "cloze",
        prompt: "Completa: sigue lloviendo.",
        sentence: "It's ___ raining.",
        options: ["still", "yet", "already", "anymore"],
        answer: "still",
        explanation: "La lluvia continúa: still."
      },
      {
        id: "a2stillye-2",
        type: "choice",
        prompt: "¿Cómo dices «Ya no fumo»?",
        options: [
          "I don't smoke anymore.",
          "I already don't smoke.",
          "I still don't smoke.",
          "I don't smoke yet."
        ],
        answer: "I don't smoke anymore.",
        explanation: "Ya no = not... anymore."
      },
      {
        id: "a2stillye-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "She hasn't called me already.",
        options: ["She", "hasn't", "called", "already"],
        answer: "already",
        explanation: "En negativo se usa yet: She hasn't called me yet."
      },
      {
        id: "a2stillye-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["We've", "already", "seen", "that", "movie."],
        answer: "We've already seen that movie.",
        explanation: "Already va antes del participio."
      }
    ],
    neverForget: {
      mnemonicTitle: "La línea del tiempo",
      mnemonicRule:
        "Still: sigue. Already: pasó antes de lo esperado. Yet: se espera que pase. Anymore: se acabó.",
      visualAnchor:
        "Una vela: encendida (still), ya apagada (already), por encender (not yet), sin mecha (not anymore).",
      recallCards: [
        {
          front: "Di en inglés: Todavía no.",
          back: "Not yet.",
          hint: "Dos palabras"
        },
        {
          front: "Di en inglés: ¿Todavía estás despierto?",
          back: "Are you still awake?",
          hint: "Continúa"
        },
        {
          front: "Di en inglés: Ella ya no trabaja aquí.",
          back: "She doesn't work here anymore.",
          hint: "Ya no"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a2stillye-h1",
          title: "Estado de tus tareas",
          action:
            "Di una cosa ya hecha (already), una en curso (still) y una pendiente (not yet).",
          frequency: "Cada tarde"
        },
        {
          id: "a2stillye-h2",
          title: "Lo que cambió",
          action: "Di algo que ya no haces: I don't... anymore.",
          frequency: "Cada semana"
        }
      ]
    }
  },
  {
    slug: "a2-sounds-spanish-speakers",
    title: "Sonidos difíciles para hispanohablantes",
    shortTitle: "Sonidos difíciles para hispanohablantes",
    summary:
      "Practicar ship y sheep, B y V, la S inicial y las consonantes finales.",
    level: "A2",
    order: 8.9,
    category: "pronunciation",
    featured: false,
    estimatedMinutes: 7,
    labType: "none",
    realHooks: [
      {
        en: "This ship is full of sheep.",
        es: "Este barco está lleno de ovejas.",
        highlight: "ship",
        note: "Ship es corta y relajada; sheep es larga y tensa."
      },
      {
        en: "I study Spanish at school.",
        es: "Estudio español en la escuela.",
        highlight: "study Spanish",
        note: "Empieza en la S. No hay una E delante."
      },
      {
        en: "I'd like to vote for the boat.",
        es: "Me gustaría votar por el barco.",
        highlight: "vote",
        note: "En la V los dientes tocan el labio de abajo."
      }
    ],
    spanishTraps: [
      {
        wrong: "I am from eSpain.",
        right: "I'm from Spain.",
        why: "Alarga la S: ssspain. Así desaparece la E del principio."
      },
      {
        wrong: "I live here (dicho como leave).",
        right: "I live here /lɪv/.",
        why: "Live es corta. Con la I larga dices leave: irse."
      },
      {
        wrong: "I need a car (dicho como cart o cah).",
        right: "I need a car /kɑːr/.",
        why: "La consonante final distingue palabras: car, card, cart. Pronúnciala siempre."
      }
    ],
    useCases: [
      {
        situation: "Pedir en un hotel",
        context: "Una vocal corta cambia el mensaje.",
        en: "Could I get a clean sheet, please?",
        es: "¿Me da una sábana limpia, por favor?",
        takeaway:
          "Sheet lleva la I larga: estira los labios y sostén el sonido."
      },
      {
        situation: "Dar tu correo por teléfono",
        context: "La B y la V se confunden.",
        en: "That's V as in Victor, B as in boy.",
        es: "V de Victor, B de boy.",
        takeaway: "Cuando haya duda, usa «as in» con una palabra conocida."
      }
    ],
    quickDrills: [
      {
        id: "a2soundss-1",
        type: "choice",
        prompt: "¿Qué palabra tiene la I corta /ɪ/?",
        options: ["sit", "seat", "sheep", "leave"],
        answer: "sit",
        explanation: "Sit es corta; seat, sheep y leave son largas."
      },
      {
        id: "a2soundss-2",
        type: "choice",
        prompt: "¿Cómo se empieza a pronunciar «street»?",
        options: [
          "Con una S larga, sin vocal delante",
          "Con una E corta",
          "Con SH",
          "Con una S muda"
        ],
        answer: "Con una S larga, sin vocal delante",
        explanation: "Sostén la S y entra directo: ssstreet."
      },
      {
        id: "a2soundss-3",
        type: "cloze",
        prompt: "Completa con la palabra de vocal corta:",
        sentence: "Please ___ this form.",
        options: ["fill in", "feel in", "file in", "fell in"],
        answer: "fill in",
        explanation: "Fill /ɪ/ es corta; feel /iː/ es larga."
      },
      {
        id: "a2soundss-4",
        type: "order",
        prompt: "Ordena y léela en voz alta sin agregar E:",
        options: ["Stop", "speaking", "Spanish", "in", "school."],
        answer: "Stop speaking Spanish in school.",
        explanation: "Cuatro palabras que empiezan con S + consonante."
      }
    ],
    neverForget: {
      mnemonicTitle: "Sonríe, suelta y termina",
      mnemonicRule:
        "Sonríe para la I larga (sheep). Suelta la cara para la corta (ship). Y termina siempre la última consonante.",
      visualAnchor:
        "Una serpiente delante de cada palabra con S: sss-top, sss-tudy, sss-pain.",
      recallCards: [
        {
          front: "¿Qué diferencia hay entre ship y sheep?",
          back: "Ship /ɪ/ es corta y relajada; sheep /iː/ es larga y con sonrisa.",
          hint: "Barco y oveja"
        },
        {
          front: "¿Cómo se hace la V inglesa?",
          back: "Los dientes de arriba tocan el labio de abajo y sale aire con voz.",
          hint: "Dientes y labio"
        },
        {
          front: "Lee en voz alta: I still speak Spanish.",
          back: "Sin ninguna E antes de la S.",
          hint: "Sss"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a2soundss-h1",
          title: "Un par al día",
          action: "Di diez veces un par: sit/seat, fill/feel, live/leave.",
          frequency: "Cada día"
        },
        {
          id: "a2soundss-h2",
          title: "Grábate",
          action:
            "Graba «I study Spanish at school» y revisa si se cuela una E.",
          frequency: "Dos veces por semana"
        }
      ]
    }
  },
  {
    slug: "b1-prefixes-suffixes",
    title: "Formación de palabras: prefijos y sufijos",
    shortTitle: "Formación de palabras: prefijos y sufijos",
    summary:
      "Crear y reconocer palabras nuevas agregando piezas al inicio o al final.",
    level: "B1",
    order: 13.6,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 7,
    labType: "none",
    realHooks: [
      {
        en: "That was completely unexpected.",
        es: "Eso fue totalmente inesperado.",
        highlight: "unexpected",
        note: "un- = lo contrario."
      },
      {
        en: "Thanks for your kindness.",
        es: "Gracias por tu amabilidad.",
        highlight: "kindness",
        note: "Adjetivo + -ness = sustantivo."
      },
      {
        en: "I misunderstood the question.",
        es: "Entendí mal la pregunta.",
        highlight: "misunderstood",
        note: "mis- = hacer algo mal."
      }
    ],
    spanishTraps: [
      {
        wrong: "It's inpossible.",
        right: "It's impossible.",
        why: "Antes de P o M, in- se vuelve im-: impossible, immature."
      },
      {
        wrong: "She is very responsable.",
        right: "She is very responsible.",
        why: "Muchas palabras parecidas al español terminan en -ible: responsible, flexible."
      },
      {
        wrong: "I need more informations about the develop.",
        right: "I need more information about the development.",
        why: "Develop es el verbo. Con -ment se vuelve sustantivo."
      }
    ],
    useCases: [
      {
        situation: "Leer un texto difícil",
        context: "Encuentras una palabra nueva: unpredictable.",
        en: "Un + predict + able: the weather is unpredictable.",
        es: "Un + predecir + que se puede: el clima es impredecible.",
        takeaway: "Parte la palabra en piezas antes de abrir el diccionario."
      },
      {
        situation: "Hablar de un producto",
        context: "Quieres describirlo en una palabra.",
        en: "It's lightweight, washable and reusable.",
        es: "Es ligero, lavable y reutilizable.",
        takeaway: "-able significa que se puede hacer: washable, reusable."
      }
    ],
    quickDrills: [
      {
        id: "b1prefixe-1",
        type: "cloze",
        prompt: "Completa con el sustantivo de happy:",
        sentence: "Money can't buy ___.",
        options: ["happiness", "happyness", "happily", "unhappy"],
        answer: "happiness",
        explanation: "La Y cambia a I antes de -ness."
      },
      {
        id: "b1prefixe-2",
        type: "choice",
        prompt: "¿Cuál es lo contrario de «legal»?",
        options: ["illegal", "unlegal", "inlegal", "dislegal"],
        answer: "illegal",
        explanation: "Antes de L se usa il-: illegal, illogical."
      },
      {
        id: "b1prefixe-3",
        type: "error",
        prompt: "¿Qué palabra está mal formada?",
        sentence: "He was unpatient and rude with us.",
        options: ["was", "unpatient", "rude", "with"],
        answer: "unpatient",
        explanation: "Lo correcto es impatient: im- antes de P."
      },
      {
        id: "b1prefixe-4",
        type: "choice",
        prompt: "«Overcooked rice» es arroz...",
        options: [
          "demasiado cocido",
          "poco cocido",
          "sin cocer",
          "cocido otra vez"
        ],
        answer: "demasiado cocido",
        explanation: "Over- = demasiado. Lo contrario es under-: undercooked."
      }
    ],
    neverForget: {
      mnemonicTitle: "Prefijo cambia el sentido, sufijo cambia el oficio",
      mnemonicRule:
        "Lo que va delante cambia el significado (happy, unhappy). Lo que va detrás cambia el tipo de palabra (happy, happiness, happily).",
      visualAnchor:
        "Un tren: la locomotora (prefijo) decide a dónde va; el último vagón (sufijo) dice qué lleva.",
      recallCards: [
        {
          front: "Forma el sustantivo de «improve»",
          back: "improvement",
          hint: "-ment"
        },
        {
          front: "¿Qué significa «rewrite»?",
          back: "Escribir de nuevo.",
          hint: "re- = otra vez"
        },
        {
          front: "Forma lo contrario de «honest»",
          back: "dishonest",
          hint: "dis-"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b1prefixe-h1",
          title: "Una raíz, cuatro palabras",
          action:
            "Elige una palabra (use) y saca su familia: useful, useless, user, reuse.",
          frequency: "Cada día"
        },
        {
          id: "b1prefixe-h2",
          title: "Detective de piezas",
          action:
            "Al leer, subraya un prefijo o sufijo y adivina el significado.",
          frequency: "Al leer en inglés"
        }
      ]
    }
  },
  {
    slug: "b1-renting-housing",
    title: "La vivienda y el alquiler",
    shortTitle: "La vivienda y el alquiler",
    summary:
      "Leer un anuncio, hacer preguntas sobre un apartamento y reportar un daño.",
    level: "B1",
    order: 14.6,
    category: "spoken-real",
    featured: false,
    estimatedMinutes: 7,
    labType: "none",
    realHooks: [
      {
        en: "Is the apartment still available?",
        es: "¿El apartamento sigue disponible?",
        highlight: "still available"
      },
      {
        en: "Are utilities included in the rent?",
        es: "¿Los servicios están incluidos en el arriendo?",
        highlight: "utilities included",
        note: "Utilities: agua, luz, gas y a veces internet."
      },
      {
        en: "The heating stopped working last night.",
        es: "La calefacción dejó de funcionar anoche.",
        highlight: "stopped working"
      }
    ],
    spanishTraps: [
      {
        wrong: "Are the services included?",
        right: "Are utilities included?",
        why: "Agua, luz y gas son utilities. Services suena a limpieza o recepción."
      },
      {
        wrong: "The water key is broken.",
        right: "The faucet is broken.",
        why: "Key es la llave de la puerta. La del agua es faucet; en Reino Unido, tap."
      },
      {
        wrong: "I want to rent my house to you (cuando buscas casa).",
        right: "I want to rent a house from you.",
        why: "Rent from es tomar en alquiler; rent to es dar en alquiler."
      }
    ],
    useCases: [
      {
        situation: "Primera visita",
        context: "Preguntas por el depósito.",
        en: "How much is the deposit, and when do I get it back?",
        es: "¿Cuánto es el depósito y cuándo me lo devuelven?",
        takeaway:
          "Deposit es el dinero en garantía. Pide que la respuesta quede por escrito."
      },
      {
        situation: "Mensaje al propietario",
        context: "Hay una fuga en el baño.",
        en: "Hi, there's a leak under the bathroom sink. Could you send someone to take a look?",
        es: "Hola, hay una fuga bajo el lavamanos. ¿Puede enviar a alguien a revisarla?",
        takeaway: "Problema primero, petición amable después: Could you...?"
      }
    ],
    quickDrills: [
      {
        id: "b1renting-1",
        type: "choice",
        prompt: "El anuncio dice «furnished». ¿Qué significa?",
        options: [
          "Con muebles",
          "Recién pintado",
          "Con servicios incluidos",
          "Sin terminar"
        ],
        answer: "Con muebles",
        explanation: "Furnished es amoblado; unfurnished es sin muebles."
      },
      {
        id: "b1renting-2",
        type: "cloze",
        prompt: "Completa: firmar el contrato.",
        sentence: "We signed a one-year ___.",
        options: ["lease", "leash", "lend", "least"],
        answer: "lease",
        explanation: "Lease es el contrato de alquiler."
      },
      {
        id: "b1renting-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "The rent is 900 dollars for month.",
        options: ["rent", "is", "dollars", "for"],
        answer: "for",
        explanation: "Se dice per month o a month."
      },
      {
        id: "b1renting-4",
        type: "order",
        prompt: "Ordena la pregunta:",
        options: ["How", "soon", "can", "I", "move", "in?"],
        answer: "How soon can I move in?",
        explanation: "How soon = qué tan pronto."
      }
    ],
    neverForget: {
      mnemonicTitle: "Las cinco preguntas",
      mnemonicRule:
        "Precio, depósito, servicios, contrato y entrada: rent, deposit, utilities, lease, move-in date.",
      visualAnchor:
        "Una llave con cinco dientes. Si falta uno, la puerta no abre.",
      recallCards: [
        {
          front: "Di en inglés: ¿Se permiten mascotas?",
          back: "Are pets allowed?",
          hint: "allowed"
        },
        {
          front: "Di en inglés: El inodoro está tapado.",
          back: "The toilet is clogged.",
          hint: "clogged"
        },
        {
          front: "¿Quién es el «tenant»?",
          back: "El inquilino. El dueño es el landlord.",
          hint: "Vive ahí"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b1renting-h1",
          title: "Lee un anuncio",
          action:
            "Busca un apartamento en inglés y resume precio, tamaño y servicios.",
          frequency: "Una vez por semana"
        },
        {
          id: "b1renting-h2",
          title: "Describe tu casa",
          action: "Di cinco frases sobre tu casa como si la fueras a alquilar.",
          frequency: "Esta semana"
        }
      ]
    }
  },
  {
    slug: "b2-had-better-would-rather",
    title: "Had better, would rather, supposed to y about to",
    shortTitle: "Had better, would rather, supposed to y about to",
    summary:
      "Advertir, expresar preferencias, hablar de lo que se espera y de lo que está a punto de pasar.",
    level: "B2",
    order: 18.3,
    category: "verbs",
    featured: false,
    estimatedMinutes: 7,
    labType: "none",
    realHooks: [
      {
        en: "You'd better leave now.",
        es: "Más te vale salir ya.",
        highlight: "'d better",
        note: "'d = had, pero habla de ahora, no del pasado."
      },
      {
        en: "I'd rather stay in tonight.",
        es: "Prefiero quedarme en casa esta noche.",
        highlight: "I'd rather"
      },
      {
        en: "You're not supposed to park here.",
        es: "Se supone que no puedes estacionar aquí.",
        highlight: "supposed to",
        note: "Reglas y expectativas, no suposiciones."
      }
    ],
    spanishTraps: [
      {
        wrong: "You had better to go.",
        right: "You had better go.",
        why: "Had better lleva verbo base, sin to."
      },
      {
        wrong: "I'd rather that you don't tell anyone.",
        right: "I'd rather you didn't tell anyone.",
        why: "Cuando hablas de otra persona, el verbo va en pasado."
      },
      {
        wrong: "I was about leaving.",
        right: "I was about to leave.",
        why: "Estar a punto de = be about to + verbo base."
      }
    ],
    useCases: [
      {
        situation: "Advertir a un amigo",
        context: "La batería casi se acaba.",
        en: "You'd better charge your phone before we go.",
        es: "Más te vale cargar el teléfono antes de salir.",
        takeaway:
          "Had better avisa de una consecuencia. Con un jefe suena brusco: usa should."
      },
      {
        situation: "Rechazar un plan",
        context: "Te invitan y prefieres otra cosa.",
        en: "I'd rather not go out tonight, if that's okay.",
        es: "Prefiero no salir esta noche, si no te molesta.",
        takeaway: "I'd rather not es una forma amable de decir que no."
      }
    ],
    quickDrills: [
      {
        id: "b2hadbett-1",
        type: "cloze",
        prompt: "Completa: prefiero caminar.",
        sentence: "I'd rather ___ than take a taxi.",
        options: ["walk", "to walk", "walking", "walked"],
        answer: "walk",
        explanation: "Would rather + verbo base + than."
      },
      {
        id: "b2hadbett-2",
        type: "choice",
        prompt: "¿Qué frase indica que algo no pasó como debía?",
        options: [
          "The package was supposed to arrive yesterday.",
          "The package is about to arrive.",
          "The package had better arrive.",
          "The package would rather arrive."
        ],
        answer: "The package was supposed to arrive yesterday.",
        explanation: "Was supposed to = debía, pero no ocurrió."
      },
      {
        id: "b2hadbett-3",
        type: "error",
        prompt: "¿Qué palabra sobra?",
        sentence: "We'd better to hurry or we'll be late.",
        options: ["We'd", "better", "to", "hurry"],
        answer: "to",
        explanation: "Had better no lleva to."
      },
      {
        id: "b2hadbett-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["I", "was", "just", "about", "to", "call", "you."],
        answer: "I was just about to call you.",
        explanation: "Just refuerza que era en ese instante."
      }
    ],
    neverForget: {
      mnemonicTitle: "Sin TO los de 'd",
      mnemonicRule:
        "Los dos que empiezan con 'd (had better, would rather) van sin to. Los dos que llevan be (supposed, about) van con to.",
      visualAnchor: "La D ya empujó al verbo: no necesita el to.",
      recallCards: [
        {
          front: "Di en inglés: Más te vale no llegar tarde.",
          back: "You'd better not be late.",
          hint: "not después de better"
        },
        {
          front: "Di en inglés: Estoy a punto de salir.",
          back: "I'm about to leave.",
          hint: "about to"
        },
        {
          front: "Di en inglés: Preferiría que vinieras mañana.",
          back: "I'd rather you came tomorrow.",
          hint: "Otra persona: pasado"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b2hadbett-h1",
          title: "Elige en voz alta",
          action: "Compara dos planes: I'd rather... than...",
          frequency: "Cada día"
        },
        {
          id: "b2hadbett-h2",
          title: "Anuncia lo siguiente",
          action: "Antes de hacer algo, di: I'm about to...",
          frequency: "Tres veces al día"
        }
      ]
    }
  },
  {
    slug: "b2-presentations",
    title: "Presentaciones orales",
    shortTitle: "Presentaciones orales",
    summary:
      "Abrir una presentación, pasar de un punto a otro, cerrar y responder preguntas.",
    level: "B2",
    order: 20.5,
    category: "spoken-real",
    featured: false,
    estimatedMinutes: 8,
    labType: "none",
    realHooks: [
      {
        en: "Let me walk you through the results.",
        es: "Permítanme mostrarles los resultados paso a paso.",
        highlight: "walk you through"
      },
      {
        en: "That brings me to my next point.",
        es: "Eso me lleva al siguiente punto.",
        highlight: "brings me to"
      },
      {
        en: "That's a great question. Let me come back to it at the end.",
        es: "Muy buena pregunta. La retomo al final.",
        highlight: "come back to it",
        note: "Te da tiempo sin ignorar a nadie."
      }
    ],
    spanishTraps: [
      {
        wrong: "I'm going to expose my project.",
        right: "I'm going to present my project.",
        why: "Expose es dejar al descubierto o denunciar. Exponer un tema es present."
      },
      {
        wrong: "As you can see in the graphic...",
        right: "As you can see in the chart...",
        why: "Un gráfico de datos es chart o graph. Graphic es una imagen o ilustración."
      },
      {
        wrong: "Do you have any doubt?",
        right: "Do you have any questions?",
        why: "Doubt es desconfianza. Las dudas de una charla son questions."
      }
    ],
    useCases: [
      {
        situation: "Los primeros treinta segundos",
        context: "Dices quién eres, de qué hablas y cuánto dura.",
        en: "Hi everyone, I'm Laura. In the next ten minutes, I'll show you how we cut costs by twenty percent.",
        es: "Hola a todos, soy Laura. En los próximos diez minutos les mostraré cómo redujimos los costos un veinte por ciento.",
        takeaway: "Promete un resultado, no un tema."
      },
      {
        situation: "No sabes la respuesta",
        context: "Te preguntan un dato que no tienes.",
        en: "I don't have that number with me, but I'll follow up by email today.",
        es: "No tengo ese dato aquí, pero se lo envío hoy por correo.",
        takeaway: "Admitirlo y dar un plazo suena más seguro que improvisar."
      }
    ],
    quickDrills: [
      {
        id: "b2present-1",
        type: "choice",
        prompt: "¿Cuál es la mejor frase para cambiar de tema?",
        options: [
          "Moving on to the next slide...",
          "Changing of theme...",
          "Passing at other thing...",
          "Now other point..."
        ],
        answer: "Moving on to the next slide...",
        explanation: "Moving on to es la transición estándar."
      },
      {
        id: "b2present-2",
        type: "cloze",
        prompt: "Completa: en resumen.",
        sentence: "To ___ up, sales grew in every region.",
        options: ["sum", "sumarize", "resume", "add"],
        answer: "sum",
        explanation: "To sum up = en resumen. Resume es reanudar."
      },
      {
        id: "b2present-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence:
          "If you have any doubts, feel free to ask me about the graph.",
        options: ["any", "doubts", "free", "graph"],
        answer: "doubts",
        explanation: "En una presentación se dice questions."
      },
      {
        id: "b2present-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: [
          "Let's",
          "take",
          "a",
          "closer",
          "look",
          "at",
          "this",
          "chart."
        ],
        answer: "Let's take a closer look at this chart.",
        explanation: "Take a closer look at = ver con más detalle."
      }
    ],
    neverForget: {
      mnemonicTitle: "Di qué dirás, dilo, di qué dijiste",
      mnemonicRule:
        "Abre con un mapa, usa una frase puente entre cada punto y cierra repitiendo la idea principal.",
      visualAnchor:
        "Un puente entre dos islas: cada transición es el puente que evita que la gente caiga al agua.",
      recallCards: [
        {
          front: "Di en inglés: Como mencioné antes...",
          back: "As I mentioned earlier...",
          hint: "earlier"
        },
        {
          front: "Di en inglés: Pasemos a los resultados.",
          back: "Let's move on to the results.",
          hint: "move on to"
        },
        {
          front: "¿Cómo ganas tiempo ante una pregunta?",
          back: "That's a good question. Let me think for a second.",
          hint: "Pausa con elegancia"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b2present-h1",
          title: "Un minuto cronometrado",
          action:
            "Explica cualquier tema en un minuto con apertura, dos puntos y cierre.",
          frequency: "Dos veces por semana"
        },
        {
          id: "b2present-h2",
          title: "Una transición nueva",
          action: "Elige una frase puente y úsala en una reunión real.",
          frequency: "Cada semana"
        }
      ]
    }
  },
  {
    slug: "c1-formal-writing",
    title: "Escritura formal y académica",
    shortTitle: "Escritura formal y académica",
    summary:
      "Pasar de lo hablado a lo escrito con nominalización, vocabulario preciso y lenguaje prudente.",
    level: "C1",
    order: 22.6,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 8,
    labType: "none",
    realHooks: [
      {
        en: "The rapid growth of cities has increased demand for housing.",
        es: "El rápido crecimiento de las ciudades ha aumentado la demanda de vivienda.",
        highlight: "The rapid growth of cities",
        note: "El verbo grow se volvió sustantivo: growth."
      },
      {
        en: "The findings suggest that sleep affects memory.",
        es: "Los hallazgos sugieren que el sueño afecta la memoria.",
        highlight: "suggest",
        note: "Suggest es más honesto que prove."
      },
      {
        en: "Several factors contributed to the delay.",
        es: "Varios factores contribuyeron al retraso.",
        highlight: "Several factors"
      }
    ],
    spanishTraps: [
      {
        wrong:
          "In this essay I will talk about pollution and things like that.",
        right: "This essay examines the causes of urban pollution.",
        why: "Usa un verbo exacto (examines, compares, argues) y elimina lo vago."
      },
      {
        wrong: "The results prove that everybody prefers it.",
        right: "The results indicate that most participants prefer it.",
        why: "Escribe solo lo que tus datos sostienen."
      },
      {
        wrong: "The realization of the implementation of the plan was made.",
        right: "The plan was implemented.",
        why: "Demasiados sustantivos ahogan la frase. Si el verbo es más claro, úsalo."
      }
    ],
    useCases: [
      {
        situation: "Informe de trabajo",
        context: "Conviertes una queja hablada en una frase profesional.",
        en: "The late delivery of materials resulted in a two-week delay.",
        es: "La entrega tardía de los materiales causó un retraso de dos semanas.",
        takeaway:
          "El foco pasa de la persona al hecho: útil cuando buscas neutralidad."
      },
      {
        situation: "Ensayo de examen",
        context: "Presentas la opinión contraria antes de la tuya.",
        en: "While some argue that remote work harms teamwork, the evidence is mixed.",
        es: "Aunque algunos sostienen que el trabajo remoto perjudica el trabajo en equipo, la evidencia no es concluyente.",
        takeaway:
          "While + postura contraria, + tu matiz. Una sola frase, dos ideas."
      }
    ],
    quickDrills: [
      {
        id: "c1formalw-1",
        type: "choice",
        prompt: "¿Cuál es la versión más formal de «Prices went up a lot»?",
        options: [
          "There was a sharp increase in prices.",
          "Prices got super high.",
          "Prices went up like crazy.",
          "The prices, they increased a lot."
        ],
        answer: "There was a sharp increase in prices.",
        explanation: "Went up se vuelve increase, y a lot se vuelve sharp."
      },
      {
        id: "c1formalw-2",
        type: "cloze",
        prompt: "Completa con el sustantivo de decide:",
        sentence: "The ___ to close the plant was controversial.",
        options: ["decision", "deciding", "decided", "decisive"],
        answer: "decision",
        explanation: "Decide, decision; reduce, reduction."
      },
      {
        id: "c1formalw-3",
        type: "error",
        prompt: "¿Qué palabra es demasiado informal para un informe?",
        sentence:
          "The study shows a bunch of problems with the current policy.",
        options: ["study", "bunch", "current", "policy"],
        answer: "bunch",
        explanation: "En un texto formal: several, a number of."
      },
      {
        id: "c1formalw-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: [
          "The",
          "data",
          "appear",
          "to",
          "support",
          "this",
          "hypothesis."
        ],
        answer: "The data appear to support this hypothesis.",
        explanation: "Appear to es cautela académica. Data puede ir en plural."
      }
    ],
    neverForget: {
      mnemonicTitle: "Verbo a sustantivo, certeza a cautela",
      mnemonicRule:
        "Para subir el registro haz dos cambios: convierte la acción en sustantivo (grow, growth) y baja la certeza (prove, suggest).",
      visualAnchor:
        "Una lupa y un freno: precisión en las palabras, freno en las afirmaciones.",
      recallCards: [
        {
          front: "Sustantivo de «analyze»",
          back: "analysis (plural: analyses)",
          hint: "-sis"
        },
        {
          front: "Alternativa formal de «get better»",
          back: "improve",
          hint: "Un solo verbo"
        },
        {
          front: "Tres verbos cautelosos",
          back: "suggest, indicate, appear to",
          hint: "En vez de prove"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "c1formalw-h1",
          title: "Sube el registro",
          action: "Reescribe un mensaje tuyo como si fuera para un informe.",
          frequency: "Dos veces por semana"
        },
        {
          id: "c1formalw-h2",
          title: "Recorta",
          action: "Toma un párrafo formal y quita un tercio de las palabras.",
          frequency: "Cada semana"
        }
      ]
    }
  },
  {
    slug: "c2-us-uk-varieties",
    title: "Inglés americano y británico",
    shortTitle: "Inglés americano y británico",
    summary:
      "Diferencias de vocabulario, gramática y tono, y cómo mantener un estilo coherente.",
    level: "C2",
    order: 23.3,
    category: "colloquial",
    featured: false,
    estimatedMinutes: 8,
    labType: "none",
    realHooks: [
      {
        en: "I've just had lunch. / I just had lunch.",
        es: "Acabo de almorzar.",
        highlight: "just had",
        note: "Británico: presente perfecto. Americano: también pasado simple."
      },
      {
        en: "That's quite good.",
        es: "Reino Unido: está bastante bien. Estados Unidos: está muy bien.",
        highlight: "quite",
        note: "La misma frase puede ser elogio tibio o entusiasta."
      },
      {
        en: "Shall we table this item?",
        es: "Reino Unido: ¿lo discutimos ahora? Estados Unidos: ¿lo aplazamos?",
        highlight: "table",
        note: "Una de las pocas palabras con significados opuestos."
      }
    ],
    spanishTraps: [
      {
        wrong:
          "I love the colour of your pants (en Londres, sobre un pantalón).",
        right: "I love the colour of your trousers.",
        why: "En Reino Unido pants es ropa interior."
      },
      {
        wrong: "My favourite color is gray.",
        right: "My favorite color is gray. / My favourite colour is grey.",
        why: "Cualquiera de los dos sistemas vale, pero no los mezcles en un mismo texto."
      },
      {
        wrong: "The office is on the first floor (sin aclarar el país).",
        right: "It's on the first floor, one flight up.",
        why: "En Estados Unidos el first floor está a nivel de calle; en Reino Unido, una planta más arriba."
      }
    ],
    useCases: [
      {
        situation: "Reunión entre Londres y Nueva York",
        context: "Alguien propone «table» un tema.",
        en: "Just to be clear, do you mean discuss it now or postpone it?",
        es: "Para que quede claro, ¿te refieres a discutirlo ahora o a aplazarlo?",
        takeaway: "Ante una palabra ambigua, pregunta por la acción concreta."
      },
      {
        situation: "Elegir estilo para un documento",
        context: "El cliente es australiano.",
        en: "I'll use British spelling throughout, since that's closer to Australian usage.",
        es: "Usaré ortografía británica en todo el texto, porque se acerca más al uso australiano.",
        takeaway:
          "Australia sigue la ortografía británica, con vocabulario propio."
      }
    ],
    quickDrills: [
      {
        id: "c2usukvar-1",
        type: "choice",
        prompt: "Un británico dice «I'm not being funny, but...». ¿Qué viene?",
        options: [
          "Una crítica u opinión incómoda",
          "Un chiste",
          "Un cumplido",
          "Una despedida"
        ],
        answer: "Una crítica u opinión incómoda",
        explanation: "Funciona como «no es por molestar, pero...»."
      },
      {
        id: "c2usukvar-2",
        type: "cloze",
        prompt: "Completa en inglés británico:",
        sentence: "The team ___ playing brilliantly tonight.",
        options: ["are", "am", "be", "being"],
        answer: "are",
        explanation:
          "En británico los grupos admiten verbo plural; en americano sería is."
      },
      {
        id: "c2usukvar-3",
        type: "choice",
        prompt: "¿Qué par NO es una diferencia entre EE. UU. y Reino Unido?",
        options: [
          "big / large",
          "truck / lorry",
          "cookie / biscuit",
          "vacation / holiday"
        ],
        answer: "big / large",
        explanation: "Big y large se usan igual en ambos países."
      },
      {
        id: "c2usukvar-4",
        type: "order",
        prompt: "Ordena la frase (uso británico):",
        options: [
          "Have",
          "you",
          "got",
          "any",
          "plans",
          "for",
          "the",
          "holidays?"
        ],
        answer: "Have you got any plans for the holidays?",
        explanation: "En americano: Do you have any plans for vacation?"
      }
    ],
    neverForget: {
      mnemonicTitle: "Un pasaporte por texto",
      mnemonicRule:
        "Elige una variedad y úsala de principio a fin: ortografía, vocabulario y puntuación. Entiende las dos, escribe en una.",
      visualAnchor:
        "Un enchufe: los dos dan corriente, pero no caben en la misma pared.",
      recallCards: [
        {
          front: "¿Cómo se dice «lift» en Estados Unidos?",
          back: "elevator",
          hint: "Sube y baja"
        },
        {
          front: "¿Qué es «a fortnight»?",
          back: "Dos semanas, en inglés británico.",
          hint: "fourteen nights"
        },
        {
          front: "Versión americana de «organise, centre, travelled»",
          back: "organize, center, traveled",
          hint: "-ize, -er, una L"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "c2usukvar-h1",
          title: "Dos oídos",
          action:
            "Escucha la misma noticia en un medio británico y en uno americano.",
          frequency: "Cada semana"
        },
        {
          id: "c2usukvar-h2",
          title: "Cambia el acento",
          action:
            "Alterna el acento de Englify en Ajustes y repite cinco frases en cada uno.",
          frequency: "Cada semana"
        }
      ]
    }
  }
]
