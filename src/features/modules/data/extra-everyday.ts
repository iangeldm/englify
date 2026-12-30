import type { ModuleEntry } from "@/features/modules/types"

/** Lecciones de vida diaria: números, familia, tiendas, salud, opiniones, trabajo y conversación. */
export const EXTRA_EVERYDAY_MODULES: ModuleEntry[] = [
  /* ------------------------------------------------------------------ A1 */
  {
    slug: "a1-numbers-dates-prices",
    title: "Números, fechas y precios",
    shortTitle: "Números, fechas y precios",
    summary:
      "Decir precios, fechas, años y teléfonos, y distinguir thirteen de thirty al escuchar.",
    level: "A1",
    order: 1.7,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "It's twelve ninety-nine.",
        es: "Cuesta 12,99.",
        highlight: "twelve ninety-nine",
        note: "Los precios se dicen en dos bloques, sin 'dollars' ni 'cents'."
      },
      {
        en: "My birthday is on March third.",
        es: "Mi cumpleaños es el 3 de marzo.",
        highlight: "on March third"
      },
      {
        en: "I was born in nineteen ninety-eight.",
        es: "Nací en 1998.",
        highlight: "nineteen ninety-eight",
        note: "Los años se parten en dos: 19 + 98."
      }
    ],
    spanishTraps: [
      {
        wrong: "It costs two hundreds dollars.",
        right: "It costs two hundred dollars.",
        why: "Hundred, thousand y million no llevan -s después de un número."
      },
      {
        wrong: "Today is the three of May.",
        right: "Today is May third.",
        why: "Las fechas usan números ordinales: first, second, third, fourth."
      },
      {
        wrong: "I born in 2001.",
        right: "I was born in 2001.",
        why: "Nacer se dice 'to be born': siempre necesita was o were."
      }
    ],
    useCases: [
      {
        situation: "En la caja",
        context: "Preguntas cuánto es y confirmas el total.",
        en: "How much is it? — That's eight fifty, please.",
        es: "¿Cuánto es? — Son 8,50, por favor.",
        takeaway:
          "Usa 'How much is it?' para uno y 'How much are they?' para varios."
      },
      {
        situation: "Dar tu teléfono",
        context: "Dictas tu número dígito por dígito.",
        en: "It's five five five, oh one two four.",
        es: "Es 555-0124.",
        takeaway: "El cero en un teléfono se suele decir 'oh'."
      }
    ],
    quickDrills: [
      {
        id: "a1num-1",
        type: "choice",
        prompt: "¿Cómo se lee $4.75 en una tienda?",
        options: [
          "Four seventy-five",
          "Four with seventy-five",
          "Four and seventy-five dollars",
          "Four comma seventy-five"
        ],
        answer: "Four seventy-five",
        explanation: "Dos bloques seguidos: dólares y centavos."
      },
      {
        id: "a1num-2",
        type: "cloze",
        prompt: "Completa la fecha:",
        sentence: "The meeting is on June ___ (2).",
        options: ["second", "two", "twice", "twond"],
        answer: "second",
        explanation: "En las fechas se usa el ordinal: June second."
      },
      {
        id: "a1num-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "The city has three millions people.",
        options: ["city", "has", "millions", "people"],
        answer: "millions",
        explanation:
          "Después de un número, million va sin -s: three million people."
      },
      {
        id: "a1num-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["I", "was", "born", "in", "July."],
        answer: "I was born in July.",
        explanation: "Sujeto + was born + in + mes."
      }
    ],
    neverForget: {
      mnemonicTitle: "-TEEN empuja, -TY descansa",
      mnemonicRule:
        "En thirTEEN la fuerza va al final. En THIRty va al principio. Si dudas, repite el número por dígitos: 'one three' o 'three zero'.",
      visualAnchor:
        "Un adolescente (teen) que grita al final de la palabra: thir-TEEN.",
      recallCards: [
        {
          front: "Di en inglés: Nací en 1995.",
          back: "I was born in nineteen ninety-five.",
          hint: "was born + 19 | 95"
        },
        {
          front: "Di en inglés: Son 20,50.",
          back: "That's twenty fifty.",
          hint: "Dos bloques"
        },
        {
          front: "¿Qué cambia entre 13 y 30 al hablar?",
          back: "La fuerza: thirTEEN al final, THIRty al principio.",
          hint: "Acento"
        }
      ]
    },
    dailyPractice: {
      duration: "2 min diarios",
      habits: [
        {
          id: "a1num-h1",
          title: "Lee tres precios en inglés",
          action:
            "Mira cualquier recibo o tienda en línea y di los precios en voz alta.",
          frequency: "Cada día"
        },
        {
          id: "a1num-h2",
          title: "Di la fecha de hoy",
          action: "Empieza con 'Today is...' y usa el ordinal.",
          frequency: "Cada mañana"
        }
      ]
    }
  },
  {
    slug: "a1-family-describing-people",
    title: "La familia y la descripción de personas",
    shortTitle: "La familia y la descripción de personas",
    summary:
      "Presentar a tu familia y describir a alguien con be, have y look like.",
    level: "A1",
    order: 1.8,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "She's tall and she has curly hair.",
        es: "Es alta y tiene el pelo rizado.",
        highlight: "She's / she has",
        note: "Be para altura y edad; have para pelo y ojos."
      },
      {
        en: "I have two brothers and a sister.",
        es: "Tengo dos hermanos y una hermana.",
        highlight: "I have"
      },
      {
        en: "You look just like your dad!",
        es: "¡Eres igualito a tu papá!",
        highlight: "look like"
      }
    ],
    spanishTraps: [
      {
        wrong: "My parents live in Cali: my mom, my dad and my uncles.",
        right: "My relatives live in Cali: my mom, my dad and my uncles.",
        why: "Parents son solo papá y mamá. Los demás parientes son relatives."
      },
      {
        wrong: "She has the eyes green.",
        right: "She has green eyes.",
        why: "El adjetivo va antes del sustantivo y no se usa 'the'."
      },
      {
        wrong: "How is your sister? — She's tall and blonde.",
        right: "What does your sister look like? — She's tall and blonde.",
        why: "'How is...?' pregunta cómo está. Para el aspecto usa 'look like'."
      }
    ],
    useCases: [
      {
        situation: "Mostrar una foto",
        context: "Enseñas a tu familia en el teléfono.",
        en: "This is my older brother, and that's his wife, Ana.",
        es: "Este es mi hermano mayor y esa es su esposa, Ana.",
        takeaway: "Mayor es 'older' y menor es 'younger'."
      },
      {
        situation: "Encontrar a alguien",
        context: "Describes a la persona que te espera.",
        en: "He's short, he has a beard and he's wearing a blue jacket.",
        es: "Es bajo, tiene barba y lleva una chaqueta azul.",
        takeaway: "La ropa del momento va con 'is wearing'."
      }
    ],
    quickDrills: [
      {
        id: "a1fam-1",
        type: "choice",
        prompt: "Quieres saber cómo es físicamente su novio. ¿Qué preguntas?",
        options: [
          "What does he look like?",
          "How is he?",
          "What does he like?",
          "How does he like?"
        ],
        answer: "What does he look like?",
        explanation: "'What does he like?' pregunta por sus gustos."
      },
      {
        id: "a1fam-2",
        type: "cloze",
        prompt: "Completa la descripción:",
        sentence: "My grandmother ___ short white hair.",
        options: ["has", "is", "have", "does"],
        answer: "has",
        explanation: "El pelo se describe con have; con she es has."
      },
      {
        id: "a1fam-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "He has a car red and two dogs.",
        options: ["has", "car red", "two", "dogs"],
        answer: "car red",
        explanation: "El color va antes: a red car."
      },
      {
        id: "a1fam-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["My", "younger", "sister", "has", "brown", "eyes."],
        answer: "My younger sister has brown eyes.",
        explanation: "Adjetivo + sustantivo: younger sister, brown eyes."
      }
    ],
    neverForget: {
      mnemonicTitle: "BE lo que eres, HAVE lo que llevas puesto en el cuerpo",
      mnemonicRule:
        "Altura, edad y carácter: be. Pelo, ojos y barba: have. Ropa de ahora: be wearing.",
      visualAnchor:
        "Un muñeco: la figura completa es BE; las piezas que le pegas son HAVE.",
      recallCards: [
        {
          front: "Di en inglés: ¿Cómo es ella? (físicamente)",
          back: "What does she look like?",
          hint: "look like"
        },
        {
          front: "¿Qué significa relatives?",
          back: "Parientes. Parents son solo los padres.",
          hint: "Falso amigo"
        },
        {
          front: "Di en inglés: Tiene los ojos azules.",
          back: "She has blue eyes.",
          hint: "Color antes, sin the"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a1fam-h1",
          title: "Describe a una persona",
          action:
            "Elige a alguien de una serie y di tres frases: be, have y wearing.",
          frequency: "Cada día"
        },
        {
          id: "a1fam-h2",
          title: "Presenta a tu familia",
          action: "Grábate 30 segundos hablando de una foto familiar.",
          frequency: "2 veces por semana"
        }
      ]
    }
  },
  {
    slug: "a1-directions-imperatives",
    title: "Imperativos e indicaciones",
    shortTitle: "Imperativos e indicaciones",
    summary:
      "Dar instrucciones y pedir o explicar cómo llegar: go straight, turn left, it's on your right.",
    level: "A1",
    order: 4.9,
    category: "spoken-real",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "Go straight and turn left at the light.",
        es: "Sigue derecho y gira a la izquierda en el semáforo.",
        highlight: "Go straight / turn left"
      },
      {
        en: "It's right next to the bank.",
        es: "Está justo al lado del banco.",
        highlight: "right next to",
        note: "Aquí 'right' significa justo, no derecha."
      },
      {
        en: "Don't worry, it's a five-minute walk.",
        es: "Tranquilo, son cinco minutos a pie.",
        highlight: "Don't worry"
      }
    ],
    spanishTraps: [
      {
        wrong: "You turn to the left in the corner.",
        right: "Turn left at the corner.",
        why: "La instrucción empieza con el verbo, y un punto exacto usa 'at'."
      },
      {
        wrong: "No touch that!",
        right: "Don't touch that!",
        why: "El negativo de una orden es Don't + verbo."
      },
      {
        wrong:
          "Where is the station? — It's in front of the park. (cruzando la calle)",
        right: "It's across from the park.",
        why: "Al otro lado de la calle es 'across from'. 'In front of' es delante."
      }
    ],
    useCases: [
      {
        situation: "Perdido en la calle",
        context: "Preguntas a alguien que pasa.",
        en: "Excuse me, how do I get to the train station?",
        es: "Disculpa, ¿cómo llego a la estación de tren?",
        takeaway: "Llegar a un sitio es 'get to' + lugar."
      },
      {
        situation: "Explicar un aparato",
        context: "Das pasos sencillos.",
        en: "First, plug it in. Then press this button.",
        es: "Primero, enchúfalo. Luego presiona este botón.",
        takeaway: "First, then y finally ordenan los pasos."
      }
    ],
    quickDrills: [
      {
        id: "a1dir-1",
        type: "choice",
        prompt: "¿Cómo pides indicaciones para ir al museo?",
        options: [
          "How do I get to the museum?",
          "How I arrive the museum?",
          "Where I go to museum?",
          "How do I arrive to museum?"
        ],
        answer: "How do I get to the museum?",
        explanation: "How do I get to + lugar es la fórmula natural."
      },
      {
        id: "a1dir-2",
        type: "cloze",
        prompt: "Completa la instrucción:",
        sentence: "Turn right ___ the second corner.",
        options: ["at", "in", "on", "to"],
        answer: "at",
        explanation: "Una esquina es un punto exacto: at."
      },
      {
        id: "a1dir-3",
        type: "choice",
        prompt: "La farmacia está al otro lado de la calle. ¿Qué dices?",
        options: [
          "It's across the street.",
          "It's behind the street.",
          "It's in front the street.",
          "It's next the street."
        ],
        answer: "It's across the street.",
        explanation: "Across the street = cruzando la calle."
      },
      {
        id: "a1dir-4",
        type: "order",
        prompt: "Ordena la instrucción:",
        options: ["Don't", "forget", "to", "lock", "the", "door."],
        answer: "Don't forget to lock the door.",
        explanation: "Don't + verbo + to + verbo."
      }
    ],
    neverForget: {
      mnemonicTitle: "Verbo primero",
      mnemonicRule:
        "Una instrucción empieza con el verbo, sin 'you'. Para prohibir, añade Don't delante.",
      visualAnchor: "La voz del GPS: 'Turn left.' Nunca dice 'You turn'.",
      recallCards: [
        {
          front: "Di en inglés: Sigue derecho.",
          back: "Go straight.",
          hint: "Verbo primero"
        },
        {
          front: "Di en inglés: No abras la ventana.",
          back: "Don't open the window.",
          hint: "Don't + verbo"
        },
        {
          front: "¿Qué diferencia hay entre 'in front of' y 'across from'?",
          back: "In front of: delante. Across from: al otro lado de la calle.",
          hint: "¿Hay calle en medio?"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a1dir-h1",
          title: "Usa el GPS en inglés",
          action: "Cambia el idioma de tu mapa y repite cada indicación.",
          frequency: "En cada trayecto"
        },
        {
          id: "a1dir-h2",
          title: "Explica cómo llegar a tu casa",
          action: "Da tres indicaciones desde la parada más cercana.",
          frequency: "1 vez por semana"
        }
      ]
    }
  },

  /* ------------------------------------------------------------------ A2 */
  {
    slug: "a2-restaurant-shopping",
    title: "En el restaurante y en la tienda",
    shortTitle: "En el restaurante y en la tienda",
    summary:
      "Pedir comida, probarte ropa, pagar y resolver problemas con amabilidad.",
    level: "A2",
    order: 8.65,
    category: "spoken-real",
    featured: true,
    estimatedMinutes: 7,
    labType: "none",
    realHooks: [
      {
        en: "Can I get a coffee to go, please?",
        es: "¿Me das un café para llevar, por favor?",
        highlight: "Can I get",
        note: "'Give me' suena brusco. 'Can I get' o 'I'll have' es lo normal."
      },
      {
        en: "Can I try this on?",
        es: "¿Me lo puedo probar?",
        highlight: "try this on"
      },
      {
        en: "Could we get the check, please?",
        es: "¿Nos trae la cuenta, por favor?",
        highlight: "the check",
        note: "En Reino Unido se dice 'the bill'."
      }
    ],
    spanishTraps: [
      {
        wrong: "I want a hamburger.",
        right: "I'll have a burger, please.",
        why: "'I want' suena infantil o exigente al pedir."
      },
      {
        wrong: "I'm only watching, thanks.",
        right: "I'm just looking, thanks.",
        why: "En una tienda se dice 'just looking'. Watch es para algo que se mueve."
      },
      {
        wrong: "Do you have it in my number?",
        right: "Do you have it in my size?",
        why: "La talla y el número de zapato son 'size'."
      }
    ],
    useCases: [
      {
        situation: "Pedir en la mesa",
        context: "El mesero pregunta si ya decidiste.",
        en: "I'll have the chicken, and can I get that without onions?",
        es: "Quiero el pollo, ¿y me lo puede traer sin cebolla?",
        takeaway: "Los cambios se piden con 'Can I get that with / without...?'"
      },
      {
        situation: "Devolver algo",
        context: "La prenda no te quedó.",
        en: "I'd like to return this. It doesn't fit.",
        es: "Quisiera devolver esto. No me queda.",
        takeaway: "Fit es de talla. Suit es si te luce bien."
      }
    ],
    quickDrills: [
      {
        id: "a2res-1",
        type: "choice",
        prompt: "El mesero dice 'Are you ready to order?'. ¿Qué respondes?",
        options: [
          "Yes, I'll have the soup, please.",
          "Yes, I want you give me soup.",
          "Yes, put me a soup.",
          "Yes, I take soup me."
        ],
        answer: "Yes, I'll have the soup, please.",
        explanation: "I'll have + plato es la forma más natural de pedir."
      },
      {
        id: "a2res-2",
        type: "cloze",
        prompt: "Completa la frase:",
        sentence: "These shoes don't ___. I need a bigger size.",
        options: ["fit", "suit", "match", "enter"],
        answer: "fit",
        explanation: "Fit habla de la talla."
      },
      {
        id: "a2res-3",
        type: "choice",
        prompt: "Quieres llevarte la comida que sobró. ¿Qué pides?",
        options: [
          "Can I get a box for this?",
          "Can I carry the rest?",
          "Can you save my leftovers in a bag of dog?",
          "Can I take away the plate?"
        ],
        answer: "Can I get a box for this?",
        explanation: "Se pide 'a box' o 'a to-go box'."
      },
      {
        id: "a2res-4",
        type: "order",
        prompt: "Ordena la pregunta:",
        options: ["Do", "you", "have", "this", "in", "a", "medium?"],
        answer: "Do you have this in a medium?",
        explanation: "Have this in + talla o color."
      }
    ],
    neverForget: {
      mnemonicTitle: "Cambia QUIERO por PUEDO",
      mnemonicRule:
        "En vez de 'I want', usa 'Can I get...?' o 'I'll have...'. Añade please y ya suenas amable.",
      visualAnchor:
        "Un mesero con un letrero: 'I want' sale en rojo; 'Can I get' sale en verde.",
      recallCards: [
        {
          front: "Di en inglés: Solo estoy mirando, gracias.",
          back: "I'm just looking, thanks.",
          hint: "look, no watch"
        },
        {
          front: "Di en inglés: La cuenta, por favor.",
          back: "Could we get the check, please?",
          hint: "UK: the bill"
        },
        {
          front: "¿Fit o suit? La talla es correcta.",
          back: "It fits.",
          hint: "Suit = te luce bien"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a2res-h1",
          title: "Pide tu comida en inglés",
          action:
            "Antes de comer, pide el plato en voz alta con 'I'll have...'.",
          frequency: "En cada almuerzo"
        },
        {
          id: "a2res-h2",
          title: "Haz un pedido con un cambio",
          action: "Añade 'without...' o 'on the side' a tu pedido imaginario.",
          frequency: "3 veces por semana"
        }
      ]
    }
  },
  {
    slug: "a2-health-doctor",
    title: "La salud y la consulta médica",
    shortTitle: "La salud y la consulta médica",
    summary:
      "Describir síntomas, pedir una cita y entender las preguntas del médico.",
    level: "A2",
    order: 8.7,
    category: "spoken-real",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "I've had a headache since yesterday.",
        es: "Me duele la cabeza desde ayer.",
        highlight: "I've had",
        note: "Empezó ayer y sigue: por eso va con have had."
      },
      {
        en: "My back is killing me.",
        es: "La espalda me está matando.",
        highlight: "is killing me"
      },
      {
        en: "I think I'm coming down with something.",
        es: "Creo que me estoy enfermando.",
        highlight: "coming down with"
      }
    ],
    spanishTraps: [
      {
        wrong: "It hurts me the head.",
        right: "My head hurts.",
        why: "La parte del cuerpo es el sujeto y lleva my, no the."
      },
      {
        wrong: "I'm constipated. (con la nariz tapada)",
        right: "I have a stuffy nose.",
        why: "Constipated significa estreñido, no resfriado."
      },
      {
        wrong: "I have a doctor's date at three.",
        right: "I have a doctor's appointment at three.",
        why: "Date es una cita romántica. La del médico es appointment."
      }
    ],
    useCases: [
      {
        situation: "Pedir cita",
        context: "Llamas a la clínica.",
        en: "Hi, I'd like to make an appointment, as soon as possible.",
        es: "Hola, quisiera pedir una cita lo antes posible.",
        takeaway: "Pedir cita es 'make an appointment'."
      },
      {
        situation: "En la farmacia",
        context: "Buscas algo para la tos.",
        en: "Do you have anything for a cough? I'm allergic to aspirin.",
        es: "¿Tiene algo para la tos? Soy alérgico a la aspirina.",
        takeaway: "Alérgico siempre va con 'to': allergic to."
      }
    ],
    quickDrills: [
      {
        id: "a2hea-1",
        type: "choice",
        prompt: "¿Cómo dices 'Me duele la garganta'?",
        options: [
          "I have a sore throat.",
          "It hurts me the throat.",
          "I have pain of throat.",
          "My throat is sick."
        ],
        answer: "I have a sore throat.",
        explanation:
          "Sore throat es la expresión fija para el dolor de garganta."
      },
      {
        id: "a2hea-2",
        type: "cloze",
        prompt: "Completa la frase:",
        sentence: "I'm allergic ___ peanuts.",
        options: ["to", "of", "at", "with"],
        answer: "to",
        explanation: "Allergic to + sustancia."
      },
      {
        id: "a2hea-3",
        type: "error",
        prompt: "¿Qué parte está mal?",
        sentence: "I have a date with my dentist tomorrow morning.",
        options: ["I have", "a date", "my dentist", "tomorrow"],
        answer: "a date",
        explanation: "Con un profesional es an appointment."
      },
      {
        id: "a2hea-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["My", "stomach", "has", "been", "hurting", "all", "day."],
        answer: "My stomach has been hurting all day.",
        explanation: "La parte del cuerpo es el sujeto."
      }
    ],
    neverForget: {
      mnemonicTitle: "MY + cuerpo + HURTS",
      mnemonicRule:
        "En español algo te duele a ti. En inglés tu parte del cuerpo hace el trabajo: My head hurts. Con -ache se usa have: I have a headache.",
      visualAnchor: "Tu rodilla levanta la mano y dice: 'I hurt!'.",
      recallCards: [
        {
          front: "Di en inglés: Me duele la rodilla.",
          back: "My knee hurts.",
          hint: "MY + cuerpo"
        },
        {
          front: "¿Qué significa constipated?",
          back: "Estreñido. Resfriado es 'I have a cold'.",
          hint: "Falso amigo"
        },
        {
          front: "Di en inglés: Tengo una cita médica.",
          back: "I have a doctor's appointment.",
          hint: "No es date"
        }
      ]
    },
    dailyPractice: {
      duration: "2 min diarios",
      habits: [
        {
          id: "a2hea-h1",
          title: "Di cómo se siente tu cuerpo",
          action: "Completa 'My ... feels...' o 'My ... hurts' al despertar.",
          frequency: "Cada mañana"
        },
        {
          id: "a2hea-h2",
          title: "Simula una llamada",
          action: "Pide una cita en voz alta: motivo, día y hora.",
          frequency: "1 vez por semana"
        }
      ]
    }
  },
  {
    slug: "a2-too-enough-so-such",
    title: "Too, enough, so y such",
    shortTitle: "Too, enough, so y such",
    summary:
      "Decir que algo es demasiado, suficiente o muy intenso, y dónde va cada palabra.",
    level: "A2",
    order: 8.3,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "It's too hot to go outside.",
        es: "Hace demasiado calor para salir.",
        highlight: "too hot to"
      },
      {
        en: "Is this bag big enough?",
        es: "¿Esta bolsa es lo bastante grande?",
        highlight: "big enough",
        note: "Enough va después del adjetivo."
      },
      {
        en: "That was such a good movie!",
        es: "¡Qué buena película!",
        highlight: "such a good"
      }
    ],
    spanishTraps: [
      {
        wrong: "I'm not enough tall.",
        right: "I'm not tall enough.",
        why: "Con adjetivos, enough va detrás."
      },
      {
        wrong: "I love you too much!",
        right: "I love you so much!",
        why: "Too indica un exceso negativo. Para 'muchísimo' usa so much."
      },
      {
        wrong: "It was a so nice day.",
        right: "It was such a nice day.",
        why: "Si hay sustantivo, usa such (a)."
      }
    ],
    useCases: [
      {
        situation: "Rechazar algo",
        context: "El precio se te sale del presupuesto.",
        en: "It's nice, but it's a bit too expensive for me.",
        es: "Está bonito, pero es un poco caro para mí.",
        takeaway: "'A bit too' suaviza la queja."
      },
      {
        situation: "Dar las gracias",
        context: "Alguien te ayudó mucho.",
        en: "Thank you so much. You're such a good friend.",
        es: "Muchísimas gracias. Eres muy buen amigo.",
        takeaway: "So much va solo; such va con sustantivo."
      }
    ],
    quickDrills: [
      {
        id: "a2too-1",
        type: "cloze",
        prompt: "Completa la frase:",
        sentence: "We had ___ a great time!",
        options: ["such", "so", "too", "very"],
        answer: "such",
        explanation: "Hay sustantivo (time): such a great time."
      },
      {
        id: "a2too-2",
        type: "choice",
        prompt: "¿Cuál es correcta?",
        options: [
          "She's old enough to drive.",
          "She's enough old to drive.",
          "She's old enough for drive.",
          "She's enough old for driving."
        ],
        answer: "She's old enough to drive.",
        explanation: "Adjetivo + enough + to + verbo."
      },
      {
        id: "a2too-3",
        type: "choice",
        prompt: "Pones azúcar de más y no puedes tomar el café. ¿Qué dices?",
        options: [
          "It's too sweet.",
          "It's so sweet of you.",
          "It's sweet enough.",
          "It's such sweet."
        ],
        answer: "It's too sweet.",
        explanation: "Too expresa un exceso que causa un problema."
      },
      {
        id: "a2too-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["We", "don't", "have", "enough", "time."],
        answer: "We don't have enough time.",
        explanation: "Con sustantivos, enough va delante."
      }
    ],
    neverForget: {
      mnemonicTitle: "TOO es un problema, SO es una emoción",
      mnemonicRule:
        "Too = demasiado y molesta. So + adjetivo = muy. Such (a) + sustantivo = qué. Enough: detrás del adjetivo, delante del sustantivo.",
      visualAnchor: "Un vaso: lleno justo es ENOUGH, derramándose es TOO much.",
      recallCards: [
        {
          front: "Di en inglés: Eres demasiado joven para conducir.",
          back: "You're too young to drive.",
          hint: "too + adjetivo + to"
        },
        {
          front: "Di en inglés: ¡Qué día tan largo!",
          back: "Such a long day!",
          hint: "Hay sustantivo"
        },
        {
          front: "Corrige: 'It isn't enough warm.'",
          back: "It isn't warm enough.",
          hint: "Enough detrás"
        }
      ]
    },
    dailyPractice: {
      duration: "2 min diarios",
      habits: [
        {
          id: "a2too-h1",
          title: "Exagera algo de tu día",
          action: "Di una frase con so y otra con such a.",
          frequency: "Cada noche"
        },
        {
          id: "a2too-h2",
          title: "Quéjate con too",
          action: "Di dos cosas que hoy fueron 'too' algo.",
          frequency: "3 veces por semana"
        }
      ]
    }
  },

  /* ------------------------------------------------------------------ B1 */
  {
    slug: "b1-opinions-agreeing",
    title: "Opinar, estar de acuerdo y discrepar",
    shortTitle: "Opinar, estar de acuerdo y discrepar",
    summary:
      "Dar tu opinión, apoyar la de otra persona y mostrar desacuerdo con respeto.",
    level: "B1",
    order: 14.4,
    category: "spoken-real",
    featured: true,
    estimatedMinutes: 7,
    labType: "none",
    realHooks: [
      {
        en: "I see your point, but I'm not so sure.",
        es: "Entiendo lo que dices, pero no estoy tan seguro.",
        highlight: "I see your point, but"
      },
      {
        en: "Totally. I couldn't agree more.",
        es: "Totalmente. No podría estar más de acuerdo.",
        highlight: "couldn't agree more"
      },
      {
        en: "If you ask me, it's not worth it.",
        es: "Si me preguntas a mí, no vale la pena.",
        highlight: "If you ask me"
      }
    ],
    spanishTraps: [
      {
        wrong: "I'm agree with you.",
        right: "I agree with you.",
        why: "Agree ya es un verbo: no necesita am."
      },
      {
        wrong: "For me, it's a bad idea.",
        right: "I think it's a bad idea.",
        why: "Lo natural es I think, In my opinion o If you ask me."
      },
      {
        wrong: "It depends of the price.",
        right: "It depends on the price.",
        why: "Depend siempre va con on."
      }
    ],
    useCases: [
      {
        situation: "Discrepar en una reunión",
        context: "No te convence la propuesta.",
        en: "That's a good point. My only concern is the deadline.",
        es: "Buen punto. Lo único que me preocupa es la fecha de entrega.",
        takeaway: "Reconoce primero y añade tu duda después."
      },
      {
        situation: "Elegir un plan",
        context: "Tus amigos preguntan qué prefieres.",
        en: "I don't really mind. I'm fine with either one.",
        es: "La verdad me da igual. Cualquiera de los dos me sirve.",
        takeaway: "'I don't mind' es amable; 'I don't care' puede sonar seco."
      }
    ],
    quickDrills: [
      {
        id: "b1opi-1",
        type: "error",
        prompt: "¿Qué parte está mal?",
        sentence: "I am agree with your idea about the trip.",
        options: ["am agree", "with", "your idea", "about"],
        answer: "am agree",
        explanation: "Se dice I agree, sin am."
      },
      {
        id: "b1opi-2",
        type: "cloze",
        prompt: "Completa la respuesta:",
        sentence: "It depends ___ the weather.",
        options: ["on", "of", "in", "from"],
        answer: "on",
        explanation: "Depend on, siempre."
      },
      {
        id: "b1opi-3",
        type: "choice",
        prompt: "¿Cuál es la forma más amable de discrepar?",
        options: [
          "I see what you mean, but I'd do it differently.",
          "No, you're wrong.",
          "I'm not agree.",
          "That's false."
        ],
        answer: "I see what you mean, but I'd do it differently.",
        explanation: "Primero muestras que entendiste y luego das tu opinión."
      },
      {
        id: "b1opi-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["I", "couldn't", "agree", "with", "you", "more."],
        answer: "I couldn't agree with you more.",
        explanation: "Significa que estás 100 % de acuerdo."
      }
    ],
    neverForget: {
      mnemonicTitle: "Puente antes del PERO",
      mnemonicRule:
        "Para discrepar bien: reconoce (I see your point) + but + tu idea. Y recuerda: agree es acción, va sin am.",
      visualAnchor:
        "Un puente entre dos personas: primero lo cruzas (I see) y luego hablas (but).",
      recallCards: [
        {
          front: "Di en inglés: Estoy de acuerdo.",
          back: "I agree.",
          hint: "Sin am"
        },
        {
          front: "Di en inglés: Depende de ti.",
          back: "It depends on you. / It's up to you.",
          hint: "on"
        },
        {
          front: "Di en inglés: Entiendo tu punto, pero...",
          back: "I see your point, but...",
          hint: "Puente"
        }
      ]
    },
    dailyPractice: {
      duration: "4 min diarios",
      habits: [
        {
          id: "b1opi-h1",
          title: "Opina sobre una noticia",
          action: "Lee un titular y di dos frases con 'If you ask me...'.",
          frequency: "Cada día"
        },
        {
          id: "b1opi-h2",
          title: "Defiende lo contrario",
          action: "Discrepa contigo mismo usando 'I see your point, but...'.",
          frequency: "2 veces por semana"
        }
      ]
    }
  },
  {
    slug: "b1-job-interview",
    title: "La entrevista de trabajo",
    shortTitle: "La entrevista de trabajo",
    summary:
      "Responder las preguntas más comunes con ejemplos y el tiempo verbal correcto.",
    level: "B1",
    order: 14.5,
    category: "spoken-real",
    featured: false,
    estimatedMinutes: 8,
    labType: "none",
    realHooks: [
      {
        en: "I've been working in sales for three years.",
        es: "Llevo tres años trabajando en ventas.",
        highlight: "I've been working"
      },
      {
        en: "I'm good at solving problems under pressure.",
        es: "Soy bueno resolviendo problemas bajo presión.",
        highlight: "good at solving"
      },
      {
        en: "What does a typical day look like?",
        es: "¿Cómo es un día normal?",
        highlight: "What does ... look like?",
        note: "Una buena pregunta para hacerle tú al entrevistador."
      }
    ],
    spanishTraps: [
      {
        wrong: "I have experience of five years in marketing.",
        right: "I have five years of experience in marketing.",
        why: "El orden es cantidad + of experience + in."
      },
      {
        wrong: "I am working here since 2022.",
        right: "I've been working here since 2022.",
        why: "Si empezó antes y sigue, usa have been + -ing."
      },
      {
        wrong: "I studied the career of engineering.",
        right: "I have a degree in engineering.",
        why: "Career es tu trayectoria laboral. Lo que estudiaste es a degree."
      }
    ],
    useCases: [
      {
        situation: "Tell me about yourself",
        context: "La primera pregunta casi siempre.",
        en: "I'm a designer with four years of experience. Right now I lead a small team, and I'm looking for a bigger challenge.",
        es: "Soy diseñador con cuatro años de experiencia. Ahora dirijo un equipo pequeño y busco un reto mayor.",
        takeaway: "Presente, logro y qué buscas. Nada más."
      },
      {
        situation: "Hablar de un error",
        context: "Te piden una debilidad.",
        en: "I used to take on too much, so I've learned to delegate.",
        es: "Antes asumía demasiado, así que he aprendido a delegar.",
        takeaway: "Usa used to para el pasado y I've learned para la mejora."
      }
    ],
    quickDrills: [
      {
        id: "b1job-1",
        type: "choice",
        prompt: "Trabajas ahí desde enero y sigues. ¿Qué dices?",
        options: [
          "I've been working there since January.",
          "I'm working there since January.",
          "I work there since January.",
          "I worked there since January."
        ],
        answer: "I've been working there since January.",
        explanation: "Since + algo que continúa pide have been + -ing."
      },
      {
        id: "b1job-2",
        type: "cloze",
        prompt: "Completa la frase:",
        sentence: "She's really good ___ explaining things.",
        options: ["at", "in", "for", "on"],
        answer: "at",
        explanation: "Good at + verbo con -ing."
      },
      {
        id: "b1job-3",
        type: "choice",
        prompt: "¿Cómo dices que estudiaste Derecho?",
        options: [
          "I have a degree in law.",
          "I have the career of law.",
          "I did the career in rights.",
          "I'm titled in law."
        ],
        answer: "I have a degree in law.",
        explanation: "Degree es el título universitario."
      },
      {
        id: "b1job-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["I", "have", "two", "years", "of", "experience."],
        answer: "I have two years of experience.",
        explanation: "Cantidad + of experience."
      }
    ],
    neverForget: {
      mnemonicTitle: "Situación, Acción, Resultado",
      mnemonicRule:
        "Cada respuesta cuenta una mini historia en pasado: qué pasaba, qué hiciste y qué cambió. Tres frases bastan.",
      visualAnchor:
        "Una foto de antes, tus manos trabajando y una foto de después.",
      recallCards: [
        {
          front: "Di en inglés: Tengo tres años de experiencia.",
          back: "I have three years of experience.",
          hint: "Cantidad primero"
        },
        {
          front: "Career o degree: ¿lo que estudiaste?",
          back: "Degree.",
          hint: "Career = trayectoria"
        },
        {
          front: "Di en inglés: Soy bueno escuchando.",
          back: "I'm good at listening.",
          hint: "good at + -ing"
        }
      ]
    },
    dailyPractice: {
      duration: "5 min diarios",
      habits: [
        {
          id: "b1job-h1",
          title: "Tu presentación en 30 segundos",
          action: "Di quién eres, un logro y qué buscas. Grábalo y escúchalo.",
          frequency: "Cada día"
        },
        {
          id: "b1job-h2",
          title: "Una historia con resultado",
          action: "Cuenta un problema que resolviste en tres frases.",
          frequency: "2 veces por semana"
        }
      ]
    }
  },

  /* ------------------------------------------------------------------ B2 */
  {
    slug: "b2-wish-if-only",
    title: "Deseos y arrepentimientos: wish e if only",
    shortTitle: "Deseos y arrepentimientos: wish e if only",
    summary:
      "Expresar lo que quisieras que fuera distinto ahora, en el pasado o en otra persona.",
    level: "B2",
    order: 18.2,
    category: "tenses",
    featured: false,
    estimatedMinutes: 7,
    labType: "none",
    realHooks: [
      {
        en: "I wish I knew the answer.",
        es: "Ojalá supiera la respuesta.",
        highlight: "wish I knew",
        note: "Hablas de ahora, pero el verbo va en pasado."
      },
      {
        en: "I wish I'd brought a jacket.",
        es: "Ojalá hubiera traído una chaqueta.",
        highlight: "wish I'd brought"
      },
      {
        en: "I wish you'd stop doing that.",
        es: "Quisiera que dejaras de hacer eso.",
        highlight: "wish you'd stop"
      }
    ],
    spanishTraps: [
      {
        wrong: "I wish I can go.",
        right: "I wish I could go.",
        why: "Después de wish el verbo retrocede un tiempo: can pasa a could."
      },
      {
        wrong: "I wish I didn't say that yesterday.",
        right: "I wish I hadn't said that yesterday.",
        why: "Para arrepentirte del pasado usa had + participio."
      },
      {
        wrong: "I wish you pass the exam.",
        right: "I hope you pass the exam.",
        why: "Si todavía puede ocurrir, usa hope."
      }
    ],
    useCases: [
      {
        situation: "Rechazar una invitación",
        context: "Quieres ir, pero no puedes.",
        en: "I wish I could, but I have to work.",
        es: "Ojalá pudiera, pero tengo que trabajar.",
        takeaway: "Es la forma más cálida de decir que no."
      },
      {
        situation: "Quejarte de un hábito",
        context: "Tu vecino pone música tarde.",
        en: "I wish he wouldn't play music so late.",
        es: "Ojalá no pusiera música tan tarde.",
        takeaway: "Wish + would es para lo que otros no quieren cambiar."
      }
    ],
    quickDrills: [
      {
        id: "b2wis-1",
        type: "cloze",
        prompt: "Completa la frase sobre el presente:",
        sentence: "I wish I ___ more free time.",
        options: ["had", "have", "would have", "have had"],
        answer: "had",
        explanation: "Deseo sobre ahora: wish + pasado simple."
      },
      {
        id: "b2wis-2",
        type: "choice",
        prompt: "Te arrepientes de no haber estudiado. ¿Qué dices?",
        options: [
          "I wish I had studied.",
          "I wish I studied.",
          "I wish I would study.",
          "I hope I studied."
        ],
        answer: "I wish I had studied.",
        explanation: "Arrepentimiento del pasado: wish + had + participio."
      },
      {
        id: "b2wis-3",
        type: "choice",
        prompt: "Tu amiga viaja mañana. ¿Qué le deseas?",
        options: [
          "I hope you have a great trip!",
          "I wish you have a great trip!",
          "I wish you had a great trip!",
          "If only you have a great trip!"
        ],
        answer: "I hope you have a great trip!",
        explanation: "Aún puede ocurrir: hope + presente."
      },
      {
        id: "b2wis-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["If", "only", "I", "had", "listened", "to", "you."],
        answer: "If only I had listened to you.",
        explanation: "If only es un wish con más emoción."
      }
    ],
    neverForget: {
      mnemonicTitle: "WISH da un paso atrás",
      mnemonicRule:
        "Deseo de ahora: pasado simple. Arrepentimiento del pasado: had + participio. Molestia con otro: would. Si es posible: hope.",
      visualAnchor:
        "Un reloj que retrocede una casilla cada vez que dices wish.",
      recallCards: [
        {
          front: "Di en inglés: Ojalá pudiera ayudarte.",
          back: "I wish I could help you.",
          hint: "can → could"
        },
        {
          front: "Di en inglés: Ojalá no hubiera comido tanto.",
          back: "I wish I hadn't eaten so much.",
          hint: "had + participio"
        },
        {
          front: "¿Wish o hope? 'Espero que te mejores.'",
          back: "I hope you feel better.",
          hint: "Es posible"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b2wis-h1",
          title: "Un deseo y un arrepentimiento",
          action: "Di 'I wish I...' sobre hoy y 'I wish I had...' sobre ayer.",
          frequency: "Cada noche"
        },
        {
          id: "b2wis-h2",
          title: "Rechaza con calidez",
          action: "Inventa una invitación y responde 'I wish I could, but...'.",
          frequency: "2 veces por semana"
        }
      ]
    }
  },
  {
    slug: "b2-small-talk",
    title: "Small talk: conversación informal",
    shortTitle: "Small talk: conversación informal",
    summary:
      "Empezar una charla, mantenerla con reacciones y preguntas, y despedirte.",
    level: "B2",
    order: 20.4,
    category: "colloquial",
    featured: true,
    estimatedMinutes: 7,
    labType: "none",
    realHooks: [
      {
        en: "So, how do you know Laura?",
        es: "Y tú, ¿de dónde conoces a Laura?",
        highlight: "how do you know"
      },
      {
        en: "Oh, no way! How did that go?",
        es: "¡No me digas! ¿Y qué tal te fue?",
        highlight: "How did that go?",
        note: "Reacción + pregunta: la charla sigue sola."
      },
      {
        en: "Anyway, I should let you go.",
        es: "Bueno, no te quito más tiempo.",
        highlight: "I should let you go",
        note: "Una forma amable de terminar tú la conversación."
      }
    ],
    spanishTraps: [
      {
        wrong: "How are you? — I'm very tired because my back...",
        right: "How are you? — Good, you?",
        why: "'How are you?' casi siempre es un saludo, no una pregunta real."
      },
      {
        wrong: "How do you call this in English?",
        right: "What do you call this in English?",
        why: "Se pregunta con what, no con how."
      },
      {
        wrong: "What do you work?",
        right: "What do you do?",
        why: "Para preguntar la profesión se dice 'What do you do?'."
      }
    ],
    useCases: [
      {
        situation: "Romper el hielo",
        context: "Estás en un evento y no conoces a nadie.",
        en: "Have you been to one of these before?",
        es: "¿Ya habías venido a uno de estos?",
        takeaway: "Pregunta por lo que ambos están viviendo."
      },
      {
        situation: "Devolver la pelota",
        context: "Ya respondiste y quieres seguir.",
        en: "I'm from Medellín. How about you?",
        es: "Soy de Medellín. ¿Y tú?",
        takeaway: "Termina con 'How about you?' y nunca habrá silencio."
      }
    ],
    quickDrills: [
      {
        id: "b2sma-1",
        type: "choice",
        prompt: "Quieres saber en qué trabaja alguien. ¿Qué preguntas?",
        options: [
          "So, what do you do?",
          "What do you work?",
          "What is your work of?",
          "In what do you work?"
        ],
        answer: "So, what do you do?",
        explanation: "'What do you do?' es la pregunta natural."
      },
      {
        id: "b2sma-2",
        type: "choice",
        prompt:
          "'I just got back from Japan.' ¿Qué respuesta mantiene la charla?",
        options: [
          "Oh, wow! What was your favorite part?",
          "Okay.",
          "I know Japan is far.",
          "Yes, Japan."
        ],
        answer: "Oh, wow! What was your favorite part?",
        explanation: "Reacciona y pregunta algo abierto."
      },
      {
        id: "b2sma-3",
        type: "cloze",
        prompt: "Completa el cierre:",
        sentence: "Well, it was great ___ to you!",
        options: ["talking", "to talk with", "talk", "talked"],
        answer: "talking",
        explanation: "It was great talking to you es el cierre habitual."
      },
      {
        id: "b2sma-4",
        type: "order",
        prompt: "Ordena la pregunta:",
        options: ["What", "do", "you", "call", "this", "in", "English?"],
        answer: "What do you call this in English?",
        explanation: "What do you call..., no how."
      }
    ],
    neverForget: {
      mnemonicTitle: "Reacciona, pregunta, comparte",
      mnemonicRule:
        "Tres golpes por turno: una reacción (No way!), una pregunta abierta (How was it?) y un dato tuyo. Después devuelves la pelota.",
      visualAnchor:
        "Un partido de ping-pong: si guardas la pelota, el juego se acaba.",
      recallCards: [
        {
          front: "Di en inglés: ¿A qué te dedicas?",
          back: "What do you do?",
          hint: "Sin work"
        },
        {
          front: "Cierra una charla con amabilidad.",
          back: "Anyway, I should let you go. It was great talking to you.",
          hint: "Anyway..."
        },
        {
          front: "Devuelve la pregunta a la otra persona.",
          back: "How about you?",
          hint: "Ping-pong"
        }
      ]
    },
    dailyPractice: {
      duration: "4 min diarios",
      habits: [
        {
          id: "b2sma-h1",
          title: "Reacciona en voz alta",
          action:
            "Al ver una serie, responde a un personaje con 'No way!' u 'Oh, really?'.",
          frequency: "Cada día"
        },
        {
          id: "b2sma-h2",
          title: "Tres preguntas de repuesto",
          action:
            "Prepara tres preguntas abiertas para tu próxima conversación.",
          frequency: "1 vez por semana"
        }
      ]
    }
  },

  /* ------------------------------------------------------------------ C1 */
  {
    slug: "c1-ellipsis-short-answers",
    title: "Elipsis y sustitución",
    shortTitle: "Elipsis y sustitución",
    summary:
      "Omitir o reemplazar lo que ya se entiende: I hope so, neither do I, want to?",
    level: "C1",
    order: 21.3,
    category: "spoken-real",
    featured: false,
    estimatedMinutes: 7,
    labType: "none",
    realHooks: [
      {
        en: "Ready? — Almost. Give me a sec.",
        es: "¿Listo? — Casi. Dame un segundo.",
        highlight: "Ready?",
        note: "Al hablar rápido se cae 'Are you'."
      },
      {
        en: "I didn't want to go, but I had to.",
        es: "No quería ir, pero tuve que hacerlo.",
        highlight: "I had to"
      },
      {
        en: "Is it going to rain? — I hope not.",
        es: "¿Va a llover? — Espero que no.",
        highlight: "I hope not"
      }
    ],
    spanishTraps: [
      {
        wrong: "Will she come? — I think yes.",
        right: "Will she come? — I think so.",
        why: "Think, hope y guess se responden con so."
      },
      {
        wrong: "I don't like it. — Me neither don't.",
        right: "I don't like it. — Neither do I.",
        why: "Neither ya es negativo: auxiliar positivo y sujeto al final."
      },
      {
        wrong: "You can come if you want to come with us.",
        right: "You can come if you want to.",
        why: "No repitas el verbo: basta con dejar el 'to'."
      }
    ],
    useCases: [
      {
        situation: "Responder sin repetir",
        context: "Te preguntan si terminaste el informe.",
        en: "I haven't yet, but I will.",
        es: "Todavía no, pero lo haré.",
        takeaway: "El auxiliar reemplaza toda la frase anterior."
      },
      {
        situation: "Mensaje rápido",
        context: "Escribes a un amigo.",
        en: "Sounds good. See you there!",
        es: "Me parece bien. ¡Nos vemos allá!",
        takeaway: "En mensajes se caen it, I y that al principio."
      }
    ],
    quickDrills: [
      {
        id: "c1ell-1",
        type: "choice",
        prompt: "'I've never been to Asia.' Tú tampoco. ¿Qué dices?",
        options: ["Neither have I.", "Neither do I.", "So have I.", "Me too."],
        answer: "Neither have I.",
        explanation: "El auxiliar original es have, así que se repite have."
      },
      {
        id: "c1ell-2",
        type: "cloze",
        prompt: "Completa la respuesta:",
        sentence: "Is the store still open? — I'm afraid ___.",
        options: ["not", "no", "don't", "isn't"],
        answer: "not",
        explanation: "I'm afraid not = me temo que no."
      },
      {
        id: "c1ell-3",
        type: "choice",
        prompt: "¿Cuál suena más natural?",
        options: [
          "I'd love to, but I can't.",
          "I'd love to go, but I can't go.",
          "I'd love it go, but I can't.",
          "I'd love, but I can't."
        ],
        answer: "I'd love to, but I can't.",
        explanation: "Se conserva el to y se omite el verbo."
      },
      {
        id: "c1ell-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["She", "said", "she'd", "call,", "but", "she", "didn't."],
        answer: "She said she'd call, but she didn't.",
        explanation: "Didn't reemplaza a 'didn't call'."
      }
    ],
    neverForget: {
      mnemonicTitle: "Deja el auxiliar, tira el resto",
      mnemonicRule:
        "Si la otra persona ya lo dijo, no lo repitas. Quédate con el auxiliar (I did, she can't), con el 'to' (I want to) o con so / not.",
      visualAnchor:
        "Un iceberg: solo dices la punta y todos entienden lo de abajo.",
      recallCards: [
        {
          front: "Di en inglés: Espero que sí. / Espero que no.",
          back: "I hope so. / I hope not.",
          hint: "so / not"
        },
        {
          front: "'I can't swim.' Tú tampoco.",
          back: "Neither can I.",
          hint: "Repite el auxiliar"
        },
        {
          front: "Acorta: 'You don't have to come if you don't want to come.'",
          back: "You don't have to come if you don't want to.",
          hint: "Conserva to"
        }
      ]
    },
    dailyPractice: {
      duration: "4 min diarios",
      habits: [
        {
          id: "c1ell-h1",
          title: "Caza palabras ausentes",
          action:
            "En una serie, anota una frase a la que le falte sujeto o verbo.",
          frequency: "Cada día"
        },
        {
          id: "c1ell-h2",
          title: "Responde corto",
          action: "Contesta cinco preguntas usando solo auxiliar, so o not.",
          frequency: "3 veces por semana"
        }
      ]
    }
  },

  /* ------------------------------------------------------------------ C2 */
  {
    slug: "c2-stress-changes-meaning",
    title: "Entonación y énfasis: cambiar el sentido",
    shortTitle: "Entonación y énfasis: cambiar el sentido",
    summary: "Corregir, insinuar o contrastar según la palabra que acentúas.",
    level: "C2",
    order: 23.2,
    category: "pronunciation",
    featured: false,
    estimatedMinutes: 8,
    labType: "none",
    realHooks: [
      {
        en: "I didn't say HE took it.",
        es: "Yo no dije que lo tomara ÉL. (fue otra persona)",
        highlight: "HE"
      },
      {
        en: "I thought you'd LIKE it.",
        es: "Pensé que te gustaría. (y veo que no)",
        highlight: "LIKE",
        note: "La sorpresa está en la voz, no en las palabras."
      },
      {
        en: "It's not bad, it's just not what I ordered.",
        es: "No está mal, solo que no es lo que pedí.",
        highlight: "ordered"
      }
    ],
    spanishTraps: [
      {
        wrong: "It was me who paid. (en toda situación)",
        right: "I paid.",
        why: "El español cambia el orden; el inglés suele subir la voz en I."
      },
      {
        wrong: "I do like it. (solo para decir que te gusta)",
        right: "I like it.",
        why: "Do enfático contradice o insiste. Sin contraste suena a discusión."
      },
      {
        wrong: "Really? (con voz plana, por cortesía)",
        right: "Really? (con la voz subiendo)",
        why: "Plano suena a duda o aburrimiento. Subiendo suena a interés."
      }
    ],
    useCases: [
      {
        situation: "Corregir un dato",
        context: "Te confirman mal la hora.",
        en: "Not Tuesday. THURSDAY.",
        es: "El martes no. El JUEVES.",
        takeaway: "Sube solo la palabra que corrige."
      },
      {
        situation: "Insinuar una reserva",
        context: "Te preguntan por el nuevo jefe.",
        en: "Well, he's NICE.",
        es: "Bueno, simpático es... (pero hay algo más)",
        takeaway: "Una caída y subida en la palabra deja un 'pero' en el aire."
      }
    ],
    quickDrills: [
      {
        id: "c2str-1",
        type: "choice",
        prompt: "'I didn't tell HER.' ¿Qué insinúa?",
        options: [
          "Se lo dije a otra persona.",
          "Fue otro quien se lo dijo.",
          "Se lo escribí en vez de decírselo.",
          "No le dije nada a nadie."
        ],
        answer: "Se lo dije a otra persona.",
        explanation: "El énfasis en HER contrasta con otra persona."
      },
      {
        id: "c2str-2",
        type: "choice",
        prompt: "'I didn't TELL her.' ¿Qué insinúa?",
        options: [
          "Lo supo de otra forma, no porque se lo dijera.",
          "Se lo dije a él.",
          "Fue mi hermano quien habló.",
          "Se lo dije ayer."
        ],
        answer: "Lo supo de otra forma, no porque se lo dijera.",
        explanation: "Se contrasta la acción: quizá lo insinué o lo descubrió."
      },
      {
        id: "c2str-3",
        type: "cloze",
        prompt: "Te acusan de no ayudar. Contradice con énfasis:",
        sentence: "That's not fair. I ___ help!",
        options: ["DID", "HAVE", "WAS", "AM"],
        answer: "DID",
        explanation: "Did enfático contradice una negación en pasado."
      },
      {
        id: "c2str-4",
        type: "order",
        prompt: "Ordena la frase de contraste:",
        options: ["It's", "not", "what", "you", "said,", "it's", "how."],
        answer: "It's not what you said, it's how.",
        explanation: "La fuerza cae en what y how."
      }
    ],
    neverForget: {
      mnemonicTitle: "Un foco de teatro",
      mnemonicRule:
        "Solo una palabra por idea recibe la luz. La que iluminas dice: esta y no otra. Mueve el foco y cambia el mensaje.",
      visualAnchor:
        "Un escenario oscuro con siete actores, uno por palabra, y un solo foco.",
      recallCards: [
        {
          front: "Insiste en que sí llamaste: 'I called.'",
          back: "I DID call.",
          hint: "Do enfático"
        },
        {
          front: "¿Qué sugiere 'YOU might like it'?",
          back: "Que a ti quizá sí, pero a mí no.",
          hint: "Foco en you"
        },
        {
          front: "¿Cómo suena 'Really?' con interés?",
          back: "Con la voz subiendo al final.",
          hint: "No plano"
        }
      ]
    },
    dailyPractice: {
      duration: "5 min diarios",
      habits: [
        {
          id: "c2str-h1",
          title: "Una frase, cinco sentidos",
          action:
            "Di 'I didn't say he took it' subrayando una palabra distinta cada vez.",
          frequency: "Cada día"
        },
        {
          id: "c2str-h2",
          title: "Imita diez segundos",
          action: "Repite la melodía de un actor aunque no digas las palabras.",
          frequency: "3 veces por semana"
        }
      ]
    }
  }
]
