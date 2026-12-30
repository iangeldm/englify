import type { ModuleEntry } from "@/features/modules/types"

/** Temas de programas universitarios de inglés que faltaban entre niveles. */
export const EXTRA_UNIVERSITY_MODULES: ModuleEntry[] = [
  {
    slug: "a1-have-got",
    title: "Have y have got",
    shortTitle: "Have y have got",
    summary:
      "Hablar de lo que tienes: I have a car, she has two brothers, have you got a minute?",
    level: "A1",
    order: 1.9,
    category: "verbs",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "I have two brothers.",
        es: "Tengo dos hermanos.",
        highlight: "have"
      },
      {
        en: "She has a new phone.",
        es: "Ella tiene un teléfono nuevo.",
        highlight: "has",
        note: "Con he, she e it se usa has."
      },
      {
        en: "Have you got a pen?",
        es: "¿Tienes un bolígrafo?",
        highlight: "Have you got",
        note: "Muy común en Reino Unido."
      }
    ],
    spanishTraps: [
      {
        wrong: "She have a dog.",
        right: "She has a dog.",
        why: "Con he, she e it, have cambia a has."
      },
      {
        wrong: "Have you a car?",
        right: "Do you have a car?",
        why: "La pregunta normal lleva do: Do you have...?"
      },
      {
        wrong: "She doesn't has time.",
        right: "She doesn't have time.",
        why: "Después de doesn't el verbo vuelve a have."
      }
    ],
    useCases: [
      {
        situation: "Pedir algo prestado",
        context: "Necesitas un cargador en clase.",
        en: "Do you have a charger? — No, sorry, I don't.",
        es: "¿Tienes un cargador? — No, lo siento.",
        takeaway: "Responde con do: Yes, I do. / No, I don't."
      },
      {
        situation: "Hablar de tu horario",
        context: "Cuentas qué clases tienes.",
        en: "I have English on Mondays and math on Fridays.",
        es: "Tengo inglés los lunes y matemáticas los viernes.",
        takeaway: "Con clases y citas también se usa have."
      }
    ],
    quickDrills: [
      {
        id: "a1havegot-1",
        type: "cloze",
        prompt: "Completa:",
        sentence: "My sister ___ long hair.",
        options: ["has", "have", "is", "does"],
        answer: "has",
        explanation: "She lleva has."
      },
      {
        id: "a1havegot-2",
        type: "choice",
        prompt: "¿Cuál es la pregunta correcta?",
        options: [
          "Do you have a pet?",
          "Do you has a pet?",
          "Are you have a pet?",
          "You have got a pet?"
        ],
        answer: "Do you have a pet?",
        explanation: "Do + you + have."
      },
      {
        id: "a1havegot-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "He doesn't has a job.",
        options: ["He", "doesn't", "has", "job"],
        answer: "has",
        explanation: "Después de doesn't va have."
      },
      {
        id: "a1havegot-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["We", "don't", "have", "any", "milk."],
        answer: "We don't have any milk.",
        explanation: "En negativo se usa any."
      }
    ],
    neverForget: {
      mnemonicTitle: "La S viaja una sola vez",
      mnemonicRule:
        "O la lleva el verbo (she has) o la lleva el auxiliar (she doesn't have). Nunca los dos.",
      visualAnchor: "Una sola maleta con la S: la carga has o la carga does.",
      recallCards: [
        {
          front: "Di en inglés: Él tiene un carro rojo.",
          back: "He has a red car.",
          hint: "has"
        },
        {
          front: "Di en inglés: ¿Tienes tiempo?",
          back: "Do you have time?",
          hint: "do"
        },
        {
          front: "Di en inglés: No tenemos dinero.",
          back: "We don't have any money.",
          hint: "any"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a1havegot-h1",
          title: "Lo que tienes cerca",
          action:
            "Mira a tu alrededor y di cinco cosas: I have a..., I have an...",
          frequency: "Cada día"
        },
        {
          id: "a1havegot-h2",
          title: "Alguien de tu familia",
          action: "Describe qué tiene otra persona con he has o she has.",
          frequency: "Cada día"
        }
      ]
    }
  },
  {
    slug: "a1-plural-nouns",
    title: "Plural de los sustantivos",
    shortTitle: "Plural de los sustantivos",
    summary:
      "Formar plurales: books, boxes, cities, y los irregulares como children, people y feet.",
    level: "A1",
    order: 2.2,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "I have three classes today.",
        es: "Hoy tengo tres clases.",
        highlight: "classes",
        note: "Después de S, X, CH y SH se agrega -es."
      },
      {
        en: "The children are asleep.",
        es: "Los niños están dormidos.",
        highlight: "children"
      },
      {
        en: "Two cities, two countries.",
        es: "Dos ciudades, dos países.",
        highlight: "cities",
        note: "Consonante + Y cambia a -ies."
      }
    ],
    spanishTraps: [
      {
        wrong: "There are five persons.",
        right: "There are five people.",
        why: "El plural normal de person es people."
      },
      {
        wrong: "I have two childs.",
        right: "I have two children.",
        why: "Child es irregular: children, sin -s."
      },
      {
        wrong: "They are news students.",
        right: "They are new students.",
        why: "Los adjetivos no tienen plural en inglés."
      }
    ],
    useCases: [
      {
        situation: "En el mercado",
        context: "Pides varias cosas.",
        en: "Three tomatoes and two loaves of bread, please.",
        es: "Tres tomates y dos panes, por favor.",
        takeaway: "Tomato agrega -es. Loaf cambia F por V: loaves."
      },
      {
        situation: "Hablar de tu familia",
        context: "Cuentas cuántos son.",
        en: "There are six people in my family.",
        es: "Somos seis personas en mi familia.",
        takeaway: "People ya es plural: no lleva -s."
      }
    ],
    quickDrills: [
      {
        id: "a1pluralnouns-1",
        type: "choice",
        prompt: "¿Cuál es el plural de «city»?",
        options: ["cities", "citys", "cityes", "city"],
        answer: "cities",
        explanation: "Consonante + Y: cambia a -ies."
      },
      {
        id: "a1pluralnouns-2",
        type: "cloze",
        prompt: "Completa:",
        sentence: "My ___ hurt after the run.",
        options: ["feet", "foots", "feets", "foot"],
        answer: "feet",
        explanation: "Foot es irregular: feet."
      },
      {
        id: "a1pluralnouns-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "Many womans work here.",
        options: ["Many", "womans", "work", "here"],
        answer: "womans",
        explanation: "El plural de woman es women, y suena WI-men."
      },
      {
        id: "a1pluralnouns-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["The", "boxes", "are", "very", "heavy."],
        answer: "The boxes are very heavy.",
        explanation: "Box + es."
      }
    ],
    neverForget: {
      mnemonicTitle: "Si silba, suma una sílaba",
      mnemonicRule:
        "Las palabras que terminan con sonido de silbido (S, X, CH, SH) no aceptan otra S pegada: necesitan -es y una sílaba más.",
      visualAnchor:
        "Una serpiente no cabe junto a otra: necesita una E en medio.",
      recallCards: [
        {
          front: "Plural de «child»",
          back: "children",
          hint: "Irregular"
        },
        {
          front: "Plural de «watch»",
          back: "watches",
          hint: "CH + es"
        },
        {
          front: "Plural de «person»",
          back: "people",
          hint: "No persons"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a1pluralnouns-h1",
          title: "Cuenta en inglés",
          action:
            "Cuenta objetos de tu casa: two chairs, four glasses, three knives.",
          frequency: "Cada día"
        },
        {
          id: "a1pluralnouns-h2",
          title: "Un irregular al día",
          action: "Repite un par: tooth, teeth; mouse, mice.",
          frequency: "Cada día"
        }
      ]
    }
  },
  {
    slug: "a1-basic-connectors",
    title: "Conectores básicos: and, but, or, because, so",
    shortTitle: "Conectores básicos: and, but, or, because, so",
    summary:
      "Unir dos ideas en una frase: sumar, contrastar, elegir, dar una razón y decir el resultado.",
    level: "A1",
    order: 4.95,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "I'm tired, but I'm happy.",
        es: "Estoy cansado, pero feliz.",
        highlight: "but"
      },
      {
        en: "We stayed home because it was raining.",
        es: "Nos quedamos en casa porque llovía.",
        highlight: "because"
      },
      {
        en: "I was hungry, so I made a sandwich.",
        es: "Tenía hambre, así que me hice un sándwich.",
        highlight: "so",
        note: "So presenta el resultado."
      }
    ],
    spanishTraps: [
      {
        wrong: "I like tea and I don't like coffee.",
        right: "I like tea, but I don't like coffee.",
        why: "Si las ideas se oponen, usa but."
      },
      {
        wrong: "Because of I was late, I ran.",
        right: "Because I was late, I ran.",
        why: "Because va con una frase. Because of va con un sustantivo."
      },
      {
        wrong: "Why I love music.",
        right: "Because I love music.",
        why: "Why pregunta, because responde."
      }
    ],
    useCases: [
      {
        situation: "Rechazar con una razón",
        context: "Un amigo te invita.",
        en: "I can't go because I have an exam tomorrow.",
        es: "No puedo ir porque mañana tengo un examen.",
        takeaway: "Una razón corta hace el no más amable."
      },
      {
        situation: "Ofrecer opciones",
        context: "Preparas algo de tomar.",
        en: "Do you want tea or coffee?",
        es: "¿Quieres té o café?",
        takeaway: "Or se usa para elegir."
      }
    ],
    quickDrills: [
      {
        id: "a1basicconnect-1",
        type: "cloze",
        prompt: "Completa con el resultado:",
        sentence: "The bus was late, ___ I walked.",
        options: ["so", "because", "or", "but"],
        answer: "so",
        explanation: "Caminar fue el resultado."
      },
      {
        id: "a1basicconnect-2",
        type: "cloze",
        prompt: "Completa con la razón:",
        sentence: "I'm studying ___ I want a better job.",
        options: ["because", "so", "but", "or"],
        answer: "because",
        explanation: "Lo que sigue es la razón."
      },
      {
        id: "a1basicconnect-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "It's small so very comfortable.",
        options: ["small", "so", "very", "comfortable"],
        answer: "so",
        explanation: "Las ideas se oponen: small but very comfortable."
      },
      {
        id: "a1basicconnect-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["She", "sings", "and", "plays", "the", "guitar."],
        answer: "She sings and plays the guitar.",
        explanation: "No hace falta repetir she."
      }
    ],
    neverForget: {
      mnemonicTitle: "Causa atrás, resultado adelante",
      mnemonicRule:
        "Because mira hacia atrás, a la causa. So mira hacia adelante, a lo que pasó después.",
      visualAnchor:
        "Dos flechas: because apunta a la izquierda, so apunta a la derecha.",
      recallCards: [
        {
          front: "Une: I was sick. I didn't go.",
          back: "I was sick, so I didn't go.",
          hint: "Resultado"
        },
        {
          front: "Une: I didn't go. I was sick.",
          back: "I didn't go because I was sick.",
          hint: "Razón"
        },
        {
          front: "Di en inglés: Es caro, pero bueno.",
          back: "It's expensive, but good.",
          hint: "Contraste"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a1basicconnect-h1",
          title: "Una razón",
          action: "Di algo que hiciste hoy y por qué, con because.",
          frequency: "Cada día"
        },
        {
          id: "a1basicconnect-h2",
          title: "Dale la vuelta",
          action: "Repite la misma idea con so.",
          frequency: "Cada día"
        }
      ]
    }
  },
  {
    slug: "a1-was-were",
    title: "Pasado de to be: was y were",
    shortTitle: "Pasado de to be: was y were",
    summary:
      "Decir dónde estabas y cómo era algo: I was at home, they were late, was it good?",
    level: "A1",
    order: 4.97,
    category: "tenses",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "I was at home last night.",
        es: "Anoche estaba en casa.",
        highlight: "was"
      },
      {
        en: "We were very tired.",
        es: "Estábamos muy cansados.",
        highlight: "were"
      },
      {
        en: "Was the movie good?",
        es: "¿Estuvo buena la película?",
        highlight: "Was",
        note: "En la pregunta, was va primero."
      }
    ],
    spanishTraps: [
      {
        wrong: "You was late.",
        right: "You were late.",
        why: "Con you, we y they siempre va were."
      },
      {
        wrong: "Did you was at school?",
        right: "Were you at school?",
        why: "To be no usa did: se mueve al principio."
      },
      {
        wrong: "I was born in Cali and I was 20 years.",
        right: "I was born in Cali and I was 20.",
        why: "La edad también va con be: I was 20 (years old)."
      }
    ],
    useCases: [
      {
        situation: "Preguntar por el fin de semana",
        context: "Un compañero estuvo de viaje.",
        en: "How was your trip? — It was great, but the flights were long.",
        es: "¿Qué tal el viaje? — Muy bien, pero los vuelos fueron largos.",
        takeaway:
          "How was...? sirve para casi todo: your day, the exam, the food."
      },
      {
        situation: "Explicar una ausencia",
        context: "No fuiste a clase.",
        en: "Sorry, I wasn't in class yesterday. I was sick.",
        es: "Perdón, ayer no estuve en clase. Estaba enfermo.",
        takeaway: "Wasn't y weren't son las formas habladas."
      }
    ],
    quickDrills: [
      {
        id: "a1waswere-1",
        type: "cloze",
        prompt: "Completa:",
        sentence: "My parents ___ at the party.",
        options: ["were", "was", "are", "did"],
        answer: "were",
        explanation: "Parents es they: were."
      },
      {
        id: "a1waswere-2",
        type: "choice",
        prompt: "¿Cuál es la pregunta correcta?",
        options: [
          "Were they at home?",
          "Did they were at home?",
          "Was they at home?",
          "They were at home did?"
        ],
        answer: "Were they at home?",
        explanation: "Were va al inicio, sin did."
      },
      {
        id: "a1waswere-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "The shoes was very expensive.",
        options: ["shoes", "was", "very", "expensive"],
        answer: "was",
        explanation: "Shoes es plural: were."
      },
      {
        id: "a1waswere-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["It", "wasn't", "very", "cold", "yesterday."],
        answer: "It wasn't very cold yesterday.",
        explanation: "Wasn't = was not."
      }
    ],
    neverForget: {
      mnemonicTitle: "Was para uno, were para el resto",
      mnemonicRule: "I, he, she e it llevan was. You, we y they llevan were.",
      visualAnchor: "Was termina en S, de solo uno.",
      recallCards: [
        {
          front: "Di en inglés: ¿Dónde estabas?",
          back: "Where were you?",
          hint: "you = were"
        },
        {
          front: "Di en inglés: El examen fue fácil.",
          back: "The exam was easy.",
          hint: "it = was"
        },
        {
          front: "Di en inglés: No estaban listos.",
          back: "They weren't ready.",
          hint: "weren't"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a1waswere-h1",
          title: "Ayer en tres frases",
          action: "Di dónde estabas, con quién y cómo estuvo el día.",
          frequency: "Cada mañana"
        },
        {
          id: "a1waswere-h2",
          title: "Pregunta",
          action: "Haz una pregunta con How was...?",
          frequency: "Cada día"
        }
      ]
    }
  },
  {
    slug: "a2-prepositions-movement",
    title: "Preposiciones de lugar y movimiento",
    shortTitle: "Preposiciones de lugar y movimiento",
    summary:
      "Ubicar cosas y describir recorridos: next to, between, across, through, along y past.",
    level: "A2",
    order: 6.7,
    category: "prepositions",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "The bank is between the café and the pharmacy.",
        es: "El banco está entre el café y la farmacia.",
        highlight: "between"
      },
      {
        en: "Walk across the bridge.",
        es: "Cruza el puente a pie.",
        highlight: "across",
        note: "Across = de un lado al otro."
      },
      {
        en: "We drove through the tunnel.",
        es: "Pasamos por el túnel en carro.",
        highlight: "through",
        note: "Through = por dentro."
      }
    ],
    spanishTraps: [
      {
        wrong: "It's in front of the park (al otro lado de la calle).",
        right: "It's across from the park.",
        why: "In front of es justo delante. Enfrente, cruzando la calle, es across from."
      },
      {
        wrong: "Go until the corner.",
        right: "Go to the corner.",
        why: "Until es para tiempo. Para lugares usa to o as far as."
      },
      {
        wrong: "She is next the door.",
        right: "She is next to the door.",
        why: "Next to siempre lleva to."
      }
    ],
    useCases: [
      {
        situation: "Explicar cómo llegar",
        context: "Alguien busca tu oficina.",
        en: "Go past the supermarket and turn right. We're next to the gym.",
        es: "Pasa el supermercado y gira a la derecha. Estamos al lado del gimnasio.",
        takeaway: "Past = pasar por delante y seguir."
      },
      {
        situation: "Buscar algo en casa",
        context: "Preguntan por las llaves.",
        en: "They're under the newspaper, on top of the fridge.",
        es: "Están debajo del periódico, encima de la nevera.",
        takeaway: "On top of insiste en que está arriba."
      }
    ],
    quickDrills: [
      {
        id: "a2prepositions-1",
        type: "cloze",
        prompt: "Completa: por dentro del bosque.",
        sentence: "They walked ___ the forest.",
        options: ["through", "across from", "between", "above"],
        answer: "through",
        explanation: "Through indica atravesar por dentro."
      },
      {
        id: "a2prepositions-2",
        type: "choice",
        prompt:
          "Tu casa está enfrente de la escuela, cruzando la calle. ¿Qué dices?",
        options: [
          "My house is across from the school.",
          "My house is in front the school.",
          "My house is through the school.",
          "My house is among the school."
        ],
        answer: "My house is across from the school.",
        explanation: "Across from = al otro lado de la calle."
      },
      {
        id: "a2prepositions-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "I sat among Ana and Luis.",
        options: ["sat", "among", "Ana", "and"],
        answer: "among",
        explanation:
          "Entre dos personas se dice between. Among es entre muchas."
      },
      {
        id: "a2prepositions-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["The", "cat", "jumped", "over", "the", "wall."],
        answer: "The cat jumped over the wall.",
        explanation: "Over = por encima."
      }
    ],
    neverForget: {
      mnemonicTitle: "Dibuja la flecha",
      mnemonicRule:
        "Sin movimiento es un punto: next to, behind, under. Con movimiento es una flecha: across, through, along, past.",
      visualAnchor: "Un mapa con puntos rojos y flechas azules.",
      recallCards: [
        {
          front: "¿Between o among para dos cosas?",
          back: "Between.",
          hint: "Among = muchas"
        },
        {
          front: "Di en inglés: Camina a lo largo del río.",
          back: "Walk along the river.",
          hint: "along"
        },
        {
          front: "Di en inglés: Está detrás de la puerta.",
          back: "It's behind the door.",
          hint: "behind"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a2prepositions-h1",
          title: "Narra tu camino",
          action:
            "Describe el trayecto a casa con tres preposiciones de movimiento.",
          frequency: "Cada día"
        },
        {
          id: "a2prepositions-h2",
          title: "¿Dónde está?",
          action: "Di dónde están cinco objetos de tu cuarto.",
          frequency: "Dos veces por semana"
        }
      ]
    }
  },
  {
    slug: "a2-what-is-it-like",
    title: "Preguntas con like: What is it like?",
    shortTitle: "Preguntas con like: What is it like?",
    summary:
      "Pedir descripciones sin confundirlas con gustos: what is it like, what does she look like, what does he like.",
    level: "A2",
    order: 8.22,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "What's your new teacher like?",
        es: "¿Cómo es tu nuevo profesor?",
        highlight: "like",
        note: "Aquí like no es gustar: pide una descripción."
      },
      {
        en: "What does he look like?",
        es: "¿Cómo es físicamente?",
        highlight: "look like"
      },
      {
        en: "It sounds like a great plan.",
        es: "Suena como un gran plan.",
        highlight: "sounds like"
      }
    ],
    spanishTraps: [
      {
        wrong: "How is your sister? (para pedir su personalidad)",
        right: "What is your sister like?",
        why: "How is pregunta por su salud o estado de ánimo."
      },
      {
        wrong: "What does she looks like?",
        right: "What does she look like?",
        why: "Does ya lleva la S."
      },
      {
        wrong: "She looks like tired.",
        right: "She looks tired.",
        why: "Con adjetivo no va like. Con sustantivo sí: She looks like her mom."
      }
    ],
    useCases: [
      {
        situation: "Conocer una ciudad",
        context: "Un amigo vivió allí.",
        en: "What's Lima like? — It's huge, and the food is amazing.",
        es: "¿Cómo es Lima? — Es enorme y la comida es increíble.",
        takeaway: "Responde con adjetivos, no con I like."
      },
      {
        situation: "Buscar a alguien",
        context: "Vas a recoger a una persona que no conoces.",
        en: "What does she look like? — She's tall, with short dark hair.",
        es: "¿Cómo es ella? — Es alta, de pelo corto y oscuro.",
        takeaway: "Look like es solo apariencia."
      }
    ],
    quickDrills: [
      {
        id: "a2whatisitlike-1",
        type: "choice",
        prompt:
          "Quieres saber cómo es la personalidad de alguien. ¿Qué preguntas?",
        options: [
          "What is he like?",
          "What does he like?",
          "How is he?",
          "What does he look like?"
        ],
        answer: "What is he like?",
        explanation: "Be like = carácter."
      },
      {
        id: "a2whatisitlike-2",
        type: "cloze",
        prompt: "Completa:",
        sentence: "You ___ just like your father.",
        options: ["look", "looks", "are look", "looking"],
        answer: "look",
        explanation: "You look like = te pareces a."
      },
      {
        id: "a2whatisitlike-3",
        type: "error",
        prompt: "¿Qué palabra sobra?",
        sentence: "This soup smells like delicious.",
        options: ["soup", "smells", "like", "delicious"],
        answer: "like",
        explanation: "Con adjetivo va sin like: smells delicious."
      },
      {
        id: "a2whatisitlike-4",
        type: "order",
        prompt: "Ordena la pregunta:",
        options: ["What", "was", "the", "weather", "like?"],
        answer: "What was the weather like?",
        explanation: "Like va al final."
      }
    ],
    neverForget: {
      mnemonicTitle: "Mira quién acompaña a like",
      mnemonicRule:
        "Do/does + like = gustos. Is/was + like = descripción. Look + like = apariencia.",
      visualAnchor:
        "Tres llaves para la misma puerta: do abre gustos, be abre carácter, look abre la foto.",
      recallCards: [
        {
          front: "Di en inglés: ¿Cómo es tu casa?",
          back: "What's your house like?",
          hint: "be + like"
        },
        {
          front: "Di en inglés: Te pareces a tu hermana.",
          back: "You look like your sister.",
          hint: "look like"
        },
        {
          front: "¿Qué pregunta «How is Ana?»",
          back: "Cómo está Ana, no cómo es.",
          hint: "Estado"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a2whatisitlike-h1",
          title: "Describe a alguien",
          action:
            "Responde What's he like? y What does he look like? sobre la misma persona.",
          frequency: "Cada día"
        },
        {
          id: "a2whatisitlike-h2",
          title: "Pregunta por lugares",
          action: "Pregunta What's ... like? sobre una ciudad y respóndete.",
          frequency: "Dos veces por semana"
        }
      ]
    }
  },
  {
    slug: "a2-be-able-to",
    title: "Can, could y be able to",
    shortTitle: "Can, could y be able to",
    summary:
      "Habilidad y posibilidad en presente, pasado y futuro: I can swim, I could read at four, I'll be able to go.",
    level: "A2",
    order: 8.82,
    category: "verbs",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "I could swim when I was five.",
        es: "Sabía nadar cuando tenía cinco años.",
        highlight: "could"
      },
      {
        en: "I'll be able to help you tomorrow.",
        es: "Mañana podré ayudarte.",
        highlight: "be able to",
        note: "Can no tiene futuro: se usa be able to."
      },
      {
        en: "We were able to find a taxi.",
        es: "Logramos encontrar un taxi.",
        highlight: "were able to",
        note: "Una vez concreta y con éxito."
      }
    ],
    spanishTraps: [
      {
        wrong: "I will can go.",
        right: "I'll be able to go.",
        why: "No se juntan dos modales: will + be able to."
      },
      {
        wrong: "I could to open the door.",
        right: "I was able to open the door.",
        why: "Could va sin to. Para un logro concreto usa was able to."
      },
      {
        wrong: "I didn't can sleep.",
        right: "I couldn't sleep.",
        why: "El negativo de could es couldn't."
      }
    ],
    useCases: [
      {
        situation: "Contar un logro",
        context: "Había mucho tráfico.",
        en: "The traffic was terrible, but I was able to get there on time.",
        es: "El tráfico estaba terrible, pero logré llegar a tiempo.",
        takeaway: "En una ocasión concreta: was able to o managed to."
      },
      {
        situation: "Dar una excusa",
        context: "No fuiste a una reunión.",
        en: "Sorry, I couldn't make it yesterday.",
        es: "Perdón, ayer no pude ir.",
        takeaway: "Make it = lograr llegar o asistir."
      }
    ],
    quickDrills: [
      {
        id: "a2beableto-1",
        type: "cloze",
        prompt: "Completa (futuro):",
        sentence: "She'll ___ drive next year.",
        options: ["be able to", "can", "could", "able to"],
        answer: "be able to",
        explanation: "Will + be able to."
      },
      {
        id: "a2beableto-2",
        type: "choice",
        prompt: "Hablas de una habilidad de tu infancia. ¿Qué dices?",
        options: [
          "I could play the piano at six.",
          "I can play the piano at six.",
          "I was could play the piano at six.",
          "I will could play the piano at six."
        ],
        answer: "I could play the piano at six.",
        explanation: "Could = habilidad general en el pasado."
      },
      {
        id: "a2beableto-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "They didn't could find the hotel.",
        options: ["They", "didn't", "find", "hotel"],
        answer: "didn't",
        explanation: "Se dice couldn't find."
      },
      {
        id: "a2beableto-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["Will", "you", "be", "able", "to", "come?"],
        answer: "Will you be able to come?",
        explanation: "Will va antes del sujeto."
      }
    ],
    neverForget: {
      mnemonicTitle: "Can no viaja al futuro",
      mnemonicRule:
        "Can solo vive en el presente. Could cubre el pasado. Para todo lo demás, be able to.",
      visualAnchor:
        "Un pasaporte: be able to viaja a todos los tiempos, can se queda en casa.",
      recallCards: [
        {
          front: "Di en inglés: No pude dormir.",
          back: "I couldn't sleep.",
          hint: "couldn't"
        },
        {
          front: "Di en inglés: Podré ir el lunes.",
          back: "I'll be able to go on Monday.",
          hint: "be able to"
        },
        {
          front: "Di en inglés: Logramos entrar.",
          back: "We were able to get in.",
          hint: "Logro concreto"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a2beableto-h1",
          title: "Antes y ahora",
          action:
            "Di algo que podías hacer de niño y algo que puedes hacer ahora.",
          frequency: "Cada semana"
        },
        {
          id: "a2beableto-h2",
          title: "Un logro",
          action: "Cuenta algo difícil que lograste con was able to.",
          frequency: "Cada semana"
        }
      ]
    }
  },
  {
    slug: "a2-verb-patterns",
    title: "Verbos seguidos de to o -ing",
    shortTitle: "Verbos seguidos de to o -ing",
    summary:
      "Elegir la forma del segundo verbo: want to go, enjoy reading, look forward to seeing you.",
    level: "A2",
    order: 8.85,
    category: "verbs",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "I want to learn French.",
        es: "Quiero aprender francés.",
        highlight: "want to learn"
      },
      {
        en: "I enjoy cooking for friends.",
        es: "Disfruto cocinar para mis amigos.",
        highlight: "enjoy cooking"
      },
      {
        en: "I'm looking forward to seeing you.",
        es: "Tengo muchas ganas de verte.",
        highlight: "looking forward to seeing",
        note: "Aquí to es preposición: por eso va -ing."
      }
    ],
    spanishTraps: [
      {
        wrong: "I enjoy to read.",
        right: "I enjoy reading.",
        why: "Enjoy siempre va con -ing."
      },
      {
        wrong: "I want learning English.",
        right: "I want to learn English.",
        why: "Want va con to + verbo."
      },
      {
        wrong: "I look forward to hear from you.",
        right: "I look forward to hearing from you.",
        why: "Después de look forward to va -ing."
      }
    ],
    useCases: [
      {
        situation: "Cerrar un correo",
        context: "Esperas una respuesta.",
        en: "I look forward to hearing from you.",
        es: "Quedo a la espera de tu respuesta.",
        takeaway: "Fórmula estándar en correos formales."
      },
      {
        situation: "Hablar de metas",
        context: "Te preguntan por tus planes.",
        en: "I hope to finish my degree this year, and I'd like to work abroad.",
        es: "Espero terminar la carrera este año y me gustaría trabajar en el extranjero.",
        takeaway: "Hope, plan, decide y would like llevan to."
      }
    ],
    quickDrills: [
      {
        id: "a2verbpatterns-1",
        type: "cloze",
        prompt: "Completa:",
        sentence: "We decided ___ at home.",
        options: ["to stay", "staying", "stay", "stayed"],
        answer: "to stay",
        explanation: "Decide + to."
      },
      {
        id: "a2verbpatterns-2",
        type: "cloze",
        prompt: "Completa:",
        sentence: "Do you mind ___ the window?",
        options: ["opening", "to open", "open", "opened"],
        answer: "opening",
        explanation: "Mind + -ing."
      },
      {
        id: "a2verbpatterns-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "He finished to write the report.",
        options: ["finished", "write", "the", "report"],
        answer: "write",
        explanation: "Finish lleva -ing: finished writing."
      },
      {
        id: "a2verbpatterns-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["I", "hope", "to", "see", "you", "soon."],
        answer: "I hope to see you soon.",
        explanation: "Hope + to."
      }
    ],
    neverForget: {
      mnemonicTitle: "To mira al futuro, -ing mira a la experiencia",
      mnemonicRule:
        "Los verbos de planes y deseos (want, hope, plan, decide) llevan to. Los de disfrutar, evitar o terminar algo real (enjoy, avoid, finish) llevan -ing.",
      visualAnchor:
        "To es una flecha hacia lo que vendrá; -ing es una película que ya está en marcha.",
      recallCards: [
        {
          front: "¿Enjoy lleva to o -ing?",
          back: "-ing: I enjoy running.",
          hint: "Experiencia"
        },
        {
          front: "¿Plan lleva to o -ing?",
          back: "to: I plan to travel.",
          hint: "Futuro"
        },
        {
          front: "Di en inglés: Tengo ganas de conocerte.",
          back: "I'm looking forward to meeting you.",
          hint: "to + -ing"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a2verbpatterns-h1",
          title: "Un plan y un gusto",
          action: "Di un plan con I want to... y un gusto con I enjoy...",
          frequency: "Cada día"
        },
        {
          id: "a2verbpatterns-h2",
          title: "Tu lista",
          action: "Escribe tres verbos con to y tres con -ing en frases tuyas.",
          frequency: "Esta semana"
        }
      ]
    }
  },
  {
    slug: "b1-ed-ing-adjectives",
    title: "Adjetivos terminados en -ed e -ing",
    shortTitle: "Adjetivos terminados en -ed e -ing",
    summary:
      "Diferenciar lo que sientes de lo que lo causa: I'm bored, the class is boring.",
    level: "B1",
    order: 11.5,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "I'm bored because this show is boring.",
        es: "Estoy aburrido porque este programa es aburrido.",
        highlight: "bored"
      },
      {
        en: "The results were surprising.",
        es: "Los resultados fueron sorprendentes.",
        highlight: "surprising"
      },
      {
        en: "She was exhausted after the trip.",
        es: "Quedó agotada después del viaje.",
        highlight: "exhausted",
        note: "-ed: cómo se siente la persona."
      }
    ],
    spanishTraps: [
      {
        wrong: "I'm very interesting in history.",
        right: "I'm very interested in history.",
        why: "Interesting es lo que causa interés. Quien lo siente está interested."
      },
      {
        wrong: "I am boring in this class.",
        right: "I'm bored in this class.",
        why: "I'm boring significa que tú aburres a los demás."
      },
      {
        wrong: "It was a tired day.",
        right: "It was a tiring day.",
        why: "El día causa el cansancio: tiring."
      }
    ],
    useCases: [
      {
        situation: "Opinar de una película",
        context: "Sales del cine con amigos.",
        en: "It was a bit confusing, but the ending was amazing.",
        es: "Fue un poco confusa, pero el final estuvo increíble.",
        takeaway: "Para describir cosas, -ing."
      },
      {
        situation: "Reaccionar a una noticia",
        context: "Un amigo consiguió trabajo.",
        en: "I'm so excited for you! That's great news.",
        es: "¡Qué emoción por ti! Es una gran noticia.",
        takeaway: "Para tus sentimientos, -ed."
      }
    ],
    quickDrills: [
      {
        id: "b1edingadjecti-1",
        type: "cloze",
        prompt: "Completa:",
        sentence: "The instructions were really ___.",
        options: ["confusing", "confused", "confuse", "confuses"],
        answer: "confusing",
        explanation: "Las instrucciones causan la confusión."
      },
      {
        id: "b1edingadjecti-2",
        type: "choice",
        prompt: "¿Qué frase dice que tú aburres a otros?",
        options: ["I'm boring.", "I'm bored.", "It's boring.", "I feel bored."],
        answer: "I'm boring.",
        explanation: "-ing describe lo que causa el sentimiento."
      },
      {
        id: "b1edingadjecti-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "We were shocking by the price.",
        options: ["were", "shocking", "by", "price"],
        answer: "shocking",
        explanation: "Nosotros lo sentimos: shocked."
      },
      {
        id: "b1edingadjecti-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["I'm", "not", "interested", "in", "sports."],
        answer: "I'm not interested in sports.",
        explanation: "Interested + in."
      }
    ],
    neverForget: {
      mnemonicTitle: "-ING la causa, -ED el efecto",
      mnemonicRule:
        "Pregunta: ¿lo siente o lo provoca? Lo siente, -ed. Lo provoca, -ing.",
      visualAnchor: "Una lámpara: brilla (-ing) y tú quedas deslumbrado (-ed).",
      recallCards: [
        {
          front: "Di en inglés: Estoy confundido.",
          back: "I'm confused.",
          hint: "Lo siento yo"
        },
        {
          front: "Di en inglés: Es un libro fascinante.",
          back: "It's a fascinating book.",
          hint: "Lo causa"
        },
        {
          front: "¿Boring o bored? «La charla fue...»",
          back: "boring",
          hint: "Causa"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b1edingadjecti-h1",
          title: "Pares del día",
          action: "Di qué fue interesting y qué te dejó interested hoy.",
          frequency: "Cada día"
        },
        {
          id: "b1edingadjecti-h2",
          title: "Reseña corta",
          action: "Opina de una serie con dos adjetivos en -ing.",
          frequency: "Cada semana"
        }
      ]
    }
  },
  {
    slug: "b1-modals-deduction",
    title: "Modales de deducción: must, might, can't",
    shortTitle: "Modales de deducción: must, might, can't",
    summary:
      "Sacar conclusiones con distinto grado de certeza: she must be tired, it might rain, that can't be true.",
    level: "B1",
    order: 12.3,
    category: "verbs",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "You must be exhausted.",
        es: "Debes de estar agotado.",
        highlight: "must be",
        note: "Estoy casi seguro."
      },
      {
        en: "He might be at the library.",
        es: "Puede que esté en la biblioteca.",
        highlight: "might be"
      },
      {
        en: "That can't be true.",
        es: "Eso no puede ser verdad.",
        highlight: "can't be",
        note: "Estoy casi seguro de que no."
      }
    ],
    spanishTraps: [
      {
        wrong: "She mustn't be at home (porque no contesta).",
        right: "She can't be at home.",
        why: "Para deducir que algo no es posible se usa can't. Mustn't prohíbe."
      },
      {
        wrong: "He must to be sick.",
        right: "He must be sick.",
        why: "Los modales van sin to."
      },
      {
        wrong: "Maybe she might be late.",
        right: "She might be late.",
        why: "Maybe y might dicen lo mismo: usa uno."
      }
    ],
    useCases: [
      {
        situation: "Oyes un ruido",
        context: "Tocan la puerta a las ocho.",
        en: "That must be the pizza.",
        es: "Debe de ser la pizza.",
        takeaway: "Must cuando la evidencia es fuerte."
      },
      {
        situation: "No sabes algo",
        context: "Preguntan por un compañero.",
        en: "I'm not sure. He could be in a meeting.",
        es: "No estoy seguro. Puede que esté en una reunión.",
        takeaway: "Could y might suenan prudentes."
      }
    ],
    quickDrills: [
      {
        id: "b1modalsdeduct-1",
        type: "choice",
        prompt: "Las luces están apagadas y no hay carro. ¿Qué deduces?",
        options: [
          "They can't be home.",
          "They must be home.",
          "They should be home.",
          "They mustn't be home."
        ],
        answer: "They can't be home.",
        explanation: "Toda la evidencia apunta a que no."
      },
      {
        id: "b1modalsdeduct-2",
        type: "cloze",
        prompt: "Completa (50 % de certeza):",
        sentence: "Take a jacket. It ___ get cold later.",
        options: ["might", "must", "can't", "has"],
        answer: "might",
        explanation: "Might = es posible."
      },
      {
        id: "b1modalsdeduct-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "You worked twelve hours? You can't be tired.",
        options: ["worked", "twelve", "can't", "tired"],
        answer: "can't",
        explanation: "La conclusión lógica es must be tired."
      },
      {
        id: "b1modalsdeduct-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["There", "must", "be", "a", "mistake."],
        answer: "There must be a mistake.",
        explanation: "There + must + be."
      }
    ],
    neverForget: {
      mnemonicTitle: "El termómetro de la certeza",
      mnemonicRule: "Must: 95 % sí. Might, may, could: 50 %. Can't: 95 % no.",
      visualAnchor:
        "Un termómetro: must arriba, might en el medio, can't en el fondo.",
      recallCards: [
        {
          front: "Di en inglés: Debe de tener hambre.",
          back: "He must be hungry.",
          hint: "Casi seguro"
        },
        {
          front: "Di en inglés: Puede que llueva.",
          back: "It might rain.",
          hint: "Posible"
        },
        {
          front: "Lo contrario de «must be» al deducir",
          back: "can't be",
          hint: "No mustn't"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b1modalsdeduct-h1",
          title: "Detective",
          action:
            "Mira a alguien en la calle o en una serie y deduce tres cosas sobre esa persona.",
          frequency: "Cada día"
        },
        {
          id: "b1modalsdeduct-h2",
          title: "Tres grados",
          action: "Di la misma idea con must, might y can't.",
          frequency: "Dos veces por semana"
        }
      ]
    }
  },
  {
    slug: "b1-permission-make-let",
    title: "Permiso y obligación: be allowed to, let y make",
    shortTitle: "Permiso y obligación: be allowed to, let y make",
    summary:
      "Hablar de lo que te dejan o te obligan a hacer: we're allowed to leave, she let me go, he made me wait.",
    level: "B1",
    order: 12.4,
    category: "verbs",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "You're not allowed to smoke here.",
        es: "No está permitido fumar aquí.",
        highlight: "allowed to"
      },
      {
        en: "My parents let me go.",
        es: "Mis padres me dejaron ir.",
        highlight: "let me go",
        note: "Let + persona + verbo, sin to."
      },
      {
        en: "The teacher made us repeat it.",
        es: "El profesor nos hizo repetirlo.",
        highlight: "made us repeat"
      }
    ],
    spanishTraps: [
      {
        wrong: "They don't let me to go.",
        right: "They don't let me go.",
        why: "Después de let + persona va el verbo sin to."
      },
      {
        wrong: "She made me to cry.",
        right: "She made me cry.",
        why: "Make + persona + verbo, también sin to."
      },
      {
        wrong: "It's not allowed to park here.",
        right: "You're not allowed to park here.",
        why: "El sujeto es la persona: you, we, students."
      }
    ],
    useCases: [
      {
        situation: "Preguntar por una regla",
        context: "Primer día en una oficina.",
        en: "Are we allowed to work from home?",
        es: "¿Podemos trabajar desde casa?",
        takeaway: "Be allowed to pregunta por normas, no por favores."
      },
      {
        situation: "Contar tu infancia",
        context: "Hablas de las reglas de tu casa.",
        en: "My mom made me do my homework before dinner.",
        es: "Mi mamá me hacía hacer la tarea antes de cenar.",
        takeaway: "Make = obligar. No confundir con have to."
      }
    ],
    quickDrills: [
      {
        id: "b1permissionma-1",
        type: "cloze",
        prompt: "Completa:",
        sentence: "My boss let me ___ early.",
        options: ["leave", "to leave", "leaving", "left"],
        answer: "leave",
        explanation: "Let + persona + verbo base."
      },
      {
        id: "b1permissionma-2",
        type: "choice",
        prompt: "¿Qué frase habla de una obligación impuesta por otro?",
        options: [
          "He made me apologize.",
          "He let me apologize.",
          "He allowed me to apologize.",
          "He asked if I apologized."
        ],
        answer: "He made me apologize.",
        explanation: "Make = obligar."
      },
      {
        id: "b1permissionma-3",
        type: "error",
        prompt: "¿Qué palabra sobra?",
        sentence: "This song makes me to smile.",
        options: ["song", "makes", "to", "smile"],
        answer: "to",
        explanation: "Makes me smile."
      },
      {
        id: "b1permissionma-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["Are", "we", "allowed", "to", "take", "pictures?"],
        answer: "Are we allowed to take pictures?",
        explanation: "Be allowed + to."
      }
    ],
    neverForget: {
      mnemonicTitle: "Let y make viajan ligeros",
      mnemonicRule:
        "Let y make van sin to. Allow lo necesita: allow me to go, I'm allowed to go.",
      visualAnchor:
        "Dos mochileros sin equipaje (let, make) y un turista con maleta (allow + to).",
      recallCards: [
        {
          front: "Di en inglés: Déjame ver.",
          back: "Let me see.",
          hint: "sin to"
        },
        {
          front: "Di en inglés: Me hizo esperar.",
          back: "He made me wait.",
          hint: "make"
        },
        {
          front: "Di en inglés: No nos permiten entrar.",
          back: "We're not allowed to go in.",
          hint: "allowed to"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b1permissionma-h1",
          title: "Reglas de un lugar",
          action: "Di tres reglas de tu trabajo o universidad con allowed to.",
          frequency: "Esta semana"
        },
        {
          id: "b1permissionma-h2",
          title: "Quién te hizo qué",
          action:
            "Cuenta algo que alguien te hizo hacer y algo que te dejó hacer.",
          frequency: "Cada semana"
        }
      ]
    }
  },
  {
    slug: "b1-indirect-questions",
    title: "Preguntas indirectas",
    shortTitle: "Preguntas indirectas",
    summary:
      "Preguntar con más cortesía: could you tell me where it is, do you know if she's here.",
    level: "B1",
    order: 12.6,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "Could you tell me where the station is?",
        es: "¿Me podría decir dónde está la estación?",
        highlight: "where the station is",
        note: "El verbo vuelve a su sitio normal, después del sujeto."
      },
      {
        en: "Do you know if the store is open?",
        es: "¿Sabes si la tienda está abierta?",
        highlight: "if"
      },
      {
        en: "I wonder what time it starts.",
        es: "Me pregunto a qué hora empieza.",
        highlight: "what time it starts"
      }
    ],
    spanishTraps: [
      {
        wrong: "Can you tell me where is the bathroom?",
        right: "Can you tell me where the bathroom is?",
        why: "Después de la parte amable no se invierte el verbo."
      },
      {
        wrong: "Do you know what time does it open?",
        right: "Do you know what time it opens?",
        why: "Do, does y did desaparecen."
      },
      {
        wrong: "Could you tell me is he coming?",
        right: "Could you tell me if he's coming?",
        why: "Si la respuesta es sí o no, agrega if."
      }
    ],
    useCases: [
      {
        situation: "En recepción",
        context: "Buscas a una persona.",
        en: "Excuse me, do you know which room Dr. Ruiz is in?",
        es: "Disculpe, ¿sabe en qué sala está la doctora Ruiz?",
        takeaway: "Con desconocidos, la pregunta indirecta suena más amable."
      },
      {
        situation: "Escribir un correo",
        context: "Preguntas por una fecha.",
        en: "Could you let me know when the course begins?",
        es: "¿Me puede avisar cuándo empieza el curso?",
        takeaway: "Let me know + frase normal."
      }
    ],
    quickDrills: [
      {
        id: "b1indirectques-1",
        type: "choice",
        prompt: "¿Cuál es correcta?",
        options: [
          "Do you know where she lives?",
          "Do you know where does she live?",
          "Do you know where lives she?",
          "Do you know where is she live?"
        ],
        answer: "Do you know where she lives?",
        explanation: "Orden normal: she lives."
      },
      {
        id: "b1indirectques-2",
        type: "cloze",
        prompt: "Completa:",
        sentence: "Can you tell me ___ the bus stops here?",
        options: ["if", "that", "do", "what"],
        answer: "if",
        explanation: "Pregunta de sí o no: if."
      },
      {
        id: "b1indirectques-3",
        type: "error",
        prompt: "¿Qué palabra sobra?",
        sentence: "I'd like to know how much does it costs.",
        options: ["know", "much", "does", "costs"],
        answer: "does",
        explanation: "How much it costs, sin does."
      },
      {
        id: "b1indirectques-4",
        type: "order",
        prompt: "Ordena la pregunta:",
        options: ["Do", "you", "know", "what", "this", "means?"],
        answer: "Do you know what this means?",
        explanation: "This means, sin does."
      }
    ],
    neverForget: {
      mnemonicTitle: "Solo se pregunta una vez",
      mnemonicRule:
        "La parte amable ya es la pregunta. Lo que sigue es una frase normal: sujeto y luego verbo.",
      visualAnchor:
        "Una puerta con dos hojas: si abres la primera, la segunda queda quieta.",
      recallCards: [
        {
          front: "Hazla indirecta: Where is the exit?",
          back: "Could you tell me where the exit is?",
          hint: "is al final"
        },
        {
          front: "Hazla indirecta: Does he work here?",
          back: "Do you know if he works here?",
          hint: "if"
        },
        {
          front: "¿Qué pasa con do y does?",
          back: "Desaparecen en la segunda parte.",
          hint: "El verbo recupera la S"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b1indirectques-h1",
          title: "Conviértela",
          action: "Toma tres preguntas directas y hazlas indirectas.",
          frequency: "Cada día"
        },
        {
          id: "b1indirectques-h2",
          title: "Curiosidad",
          action: "Di una frase con I wonder...",
          frequency: "Cada día"
        }
      ]
    }
  },
  {
    slug: "b1-passive-basics",
    title: "Voz pasiva: presente y pasado simple",
    shortTitle: "Voz pasiva: presente y pasado simple",
    summary:
      "Poner el foco en lo que se hace y no en quién lo hace: it's made in Italy, the bridge was built in 1930.",
    level: "B1",
    order: 13.3,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "This cheese is made in Italy.",
        es: "Este queso se hace en Italia.",
        highlight: "is made"
      },
      {
        en: "The bridge was built in 1930.",
        es: "El puente fue construido en 1930.",
        highlight: "was built"
      },
      {
        en: "The book was written by a teacher.",
        es: "El libro fue escrito por un profesor.",
        highlight: "by",
        note: "By presenta a quien lo hizo."
      }
    ],
    spanishTraps: [
      {
        wrong: "The house was build in 2010.",
        right: "The house was built in 2010.",
        why: "La pasiva siempre lleva participio: built."
      },
      {
        wrong: "It made in China.",
        right: "It is made in China.",
        why: "Falta be: sin él no hay pasiva."
      },
      {
        wrong: "Was invented by Bell.",
        right: "It was invented by Bell.",
        why: "En inglés hace falta el sujeto."
      }
    ],
    useCases: [
      {
        situation: "Presentar un producto",
        context: "Explicas de dónde viene.",
        en: "Our coffee is grown in Huila and roasted here.",
        es: "Nuestro café se cultiva en Huila y se tuesta aquí.",
        takeaway: "El «se» del español suele ser pasiva en inglés."
      },
      {
        situation: "Dar una noticia",
        context: "No sabes quién fue.",
        en: "My bike was stolen last night.",
        es: "Anoche me robaron la bicicleta.",
        takeaway: "Si no sabes quién lo hizo, la pasiva es perfecta."
      }
    ],
    quickDrills: [
      {
        id: "b1passivebasic-1",
        type: "cloze",
        prompt: "Completa:",
        sentence: "Portuguese ___ in Brazil.",
        options: ["is spoken", "speaks", "is spoke", "spoken"],
        answer: "is spoken",
        explanation: "Be + participio."
      },
      {
        id: "b1passivebasic-2",
        type: "choice",
        prompt: "Pasa a pasiva: «They clean the rooms every day.»",
        options: [
          "The rooms are cleaned every day.",
          "The rooms clean every day.",
          "The rooms were cleaned every day.",
          "The rooms are cleaning every day."
        ],
        answer: "The rooms are cleaned every day.",
        explanation: "Presente simple: are + cleaned."
      },
      {
        id: "b1passivebasic-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "The photos was taken in Peru.",
        options: ["photos", "was", "taken", "in"],
        answer: "was",
        explanation: "Photos es plural: were taken."
      },
      {
        id: "b1passivebasic-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["The", "meeting", "was", "canceled", "yesterday."],
        answer: "The meeting was canceled yesterday.",
        explanation: "Was + participio."
      }
    ],
    neverForget: {
      mnemonicTitle: "Be da el tiempo, el participio da la acción",
      mnemonicRule:
        "Cambia solo be para cambiar el tiempo: is made, was made. El participio nunca cambia.",
      visualAnchor:
        "Un tren: be es la locomotora que marca la hora; el participio es el vagón fijo.",
      recallCards: [
        {
          front: "Di en inglés: Se habla inglés aquí.",
          back: "English is spoken here.",
          hint: "se = pasiva"
        },
        {
          front: "Di en inglés: Fue pintado por Botero.",
          back: "It was painted by Botero.",
          hint: "by"
        },
        {
          front: "Fórmula de la pasiva",
          back: "be + participio",
          hint: "is made, was made"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b1passivebasic-h1",
          title: "Lee etiquetas",
          action: "Di de dónde vienen tres objetos: It was made in...",
          frequency: "Cada semana"
        },
        {
          id: "b1passivebasic-h2",
          title: "Datos históricos",
          action: "Di dos hechos con was built, was invented o was discovered.",
          frequency: "Cada semana"
        }
      ]
    }
  },
  {
    slug: "b1-purpose-result",
    title: "Causa, propósito y resultado",
    shortTitle: "Causa, propósito y resultado",
    summary:
      "Explicar por qué, para qué y con qué efecto: because of, due to, in order to, so that, so tired that.",
    level: "B1",
    order: 14.65,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "The flight was canceled because of the storm.",
        es: "El vuelo se canceló por la tormenta.",
        highlight: "because of"
      },
      {
        en: "I wrote it down so that I wouldn't forget.",
        es: "Lo anoté para no olvidarlo.",
        highlight: "so that"
      },
      {
        en: "It was so cold that the lake froze.",
        es: "Hacía tanto frío que el lago se congeló.",
        highlight: "so cold that"
      }
    ],
    spanishTraps: [
      {
        wrong: "I came here for study.",
        right: "I came here to study.",
        why: "Propósito con verbo: to + verbo, no for."
      },
      {
        wrong: "Because the rain, we left.",
        right: "Because of the rain, we left.",
        why: "Con sustantivo: because of. Con frase: because."
      },
      {
        wrong: "I spoke slowly for that they understand me.",
        right: "I spoke slowly so that they could understand me.",
        why: "Para que = so that, normalmente con can, could o would."
      }
    ],
    useCases: [
      {
        situation: "Justificar un retraso",
        context: "Escribes a un profesor.",
        en: "The report is late due to a technical problem.",
        es: "El informe llega tarde debido a un problema técnico.",
        takeaway: "Due to es más formal que because of."
      },
      {
        situation: "Explicar una decisión",
        context: "Te preguntan por qué estudias de noche.",
        en: "I study at night so that I can work during the day.",
        es: "Estudio de noche para poder trabajar de día.",
        takeaway: "So that + sujeto + can."
      }
    ],
    quickDrills: [
      {
        id: "b1purposeresul-1",
        type: "cloze",
        prompt: "Completa:",
        sentence: "We're late ___ the traffic.",
        options: ["because of", "because", "so that", "in order"],
        answer: "because of",
        explanation: "The traffic es un sustantivo."
      },
      {
        id: "b1purposeresul-2",
        type: "choice",
        prompt: "¿Cuál expresa propósito?",
        options: [
          "She saved money in order to travel.",
          "She traveled because of the money.",
          "She was so rich that she traveled.",
          "She traveled, so she had no money."
        ],
        answer: "She saved money in order to travel.",
        explanation: "In order to = con el fin de."
      },
      {
        id: "b1purposeresul-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "It was such expensive that nobody bought it.",
        options: ["such", "expensive", "nobody", "bought"],
        answer: "such",
        explanation: "Con adjetivo solo: so expensive that."
      },
      {
        id: "b1purposeresul-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["I", "left", "early", "to", "avoid", "the", "traffic."],
        answer: "I left early to avoid the traffic.",
        explanation: "To + verbo = propósito."
      }
    ],
    neverForget: {
      mnemonicTitle: "¿Qué hay después?",
      mnemonicRule:
        "Sustantivo: because of, due to. Frase completa: because, so that. Verbo: to, in order to.",
      visualAnchor:
        "Tres enchufes distintos: cada conector solo entra en el suyo.",
      recallCards: [
        {
          front: "Di en inglés: por el ruido",
          back: "because of the noise",
          hint: "Sustantivo"
        },
        {
          front: "Di en inglés: para que puedas verlo",
          back: "so that you can see it",
          hint: "Frase"
        },
        {
          front: "Di en inglés: Era tan bueno que lo leí dos veces.",
          back: "It was so good that I read it twice.",
          hint: "so... that"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b1purposeresul-h1",
          title: "Para qué",
          action: "Explica tres cosas que hiciste hoy con to o so that.",
          frequency: "Cada día"
        },
        {
          id: "b1purposeresul-h2",
          title: "Exagera",
          action: "Crea una frase con so... that.",
          frequency: "Cada día"
        }
      ]
    }
  },
  {
    slug: "b2-future-in-the-past",
    title: "Futuro en el pasado: was going to y would",
    shortTitle: "Futuro en el pasado: was going to y would",
    summary:
      "Contar planes que cambiaron y promesas de antes: I was going to call, she said she would come.",
    level: "B2",
    order: 16.7,
    category: "tenses",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "I was going to call you, but I fell asleep.",
        es: "Te iba a llamar, pero me quedé dormido.",
        highlight: "was going to"
      },
      {
        en: "He promised he would help.",
        es: "Prometió que ayudaría.",
        highlight: "would"
      },
      {
        en: "We were about to leave when it started raining.",
        es: "Estábamos a punto de salir cuando empezó a llover.",
        highlight: "were about to"
      }
    ],
    spanishTraps: [
      {
        wrong: "I would call you, but I forgot.",
        right: "I was going to call you, but I forgot.",
        why: "Una intención que no se cumplió: was going to."
      },
      {
        wrong: "She said she will come yesterday.",
        right: "She said she would come yesterday.",
        why: "Visto desde el pasado, will se vuelve would."
      },
      {
        wrong: "I went to study, but I got tired.",
        right: "I was going to study, but I got tired.",
        why: "Iba a + verbo es was going to, no went to."
      }
    ],
    useCases: [
      {
        situation: "Disculparte",
        context: "No enviaste algo.",
        en: "I was going to send it last night, but my internet went down.",
        es: "Te lo iba a enviar anoche, pero se cayó el internet.",
        takeaway: "Intención + but + obstáculo: la excusa perfecta."
      },
      {
        situation: "Narrar una vida",
        context: "Cuentas algo que se supo después.",
        en: "He didn't know it yet, but that meeting would change his life.",
        es: "Aún no lo sabía, pero esa reunión le cambiaría la vida.",
        takeaway: "Would anticipa el futuro dentro del relato."
      }
    ],
    quickDrills: [
      {
        id: "b2futureinthep-1",
        type: "cloze",
        prompt: "Completa:",
        sentence: "We ___ going to buy it, but it was sold out.",
        options: ["were", "are", "would", "had"],
        answer: "were",
        explanation: "We were going to."
      },
      {
        id: "b2futureinthep-2",
        type: "choice",
        prompt: "¿Qué frase dice que el plan no se cumplió?",
        options: [
          "I was going to study medicine.",
          "I studied medicine.",
          "I'm going to study medicine.",
          "I have studied medicine."
        ],
        answer: "I was going to study medicine.",
        explanation: "Was going to sugiere que algo cambió."
      },
      {
        id: "b2futureinthep-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "I knew you will like it.",
        options: ["knew", "you", "will", "like"],
        answer: "will",
        explanation: "Desde el pasado: would like it."
      },
      {
        id: "b2futureinthep-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["I", "thought", "it", "would", "be", "easier."],
        answer: "I thought it would be easier.",
        explanation: "Thought + would."
      }
    ],
    neverForget: {
      mnemonicTitle: "Mueve todo un paso atrás",
      mnemonicRule:
        "Will pasa a would. Is going to pasa a was going to. Is about to pasa a was about to.",
      visualAnchor:
        "Una foto vieja de tus planes: el futuro que imaginabas entonces.",
      recallCards: [
        {
          front: "Di en inglés: Iba a decirte algo.",
          back: "I was going to tell you something.",
          hint: "was going to"
        },
        {
          front: "Di en inglés: Dijeron que llamarían.",
          back: "They said they would call.",
          hint: "would"
        },
        {
          front: "¿Qué insinúa «I was going to go»?",
          back: "Que al final no fui.",
          hint: "Plan roto"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b2futureinthep-h1",
          title: "Planes rotos",
          action: "Cuenta algo que ibas a hacer y por qué no lo hiciste.",
          frequency: "Cada día"
        },
        {
          id: "b2futureinthep-h2",
          title: "Expectativa y realidad",
          action: "Usa I thought it would be... but...",
          frequency: "Cada semana"
        }
      ]
    }
  },
  {
    slug: "b2-likely-bound-due",
    title: "Probabilidad: be likely to, be bound to, be due to",
    shortTitle: "Probabilidad: be likely to, be bound to, be due to",
    summary:
      "Predecir con matices: she's likely to win, it's bound to happen, the train is due to arrive.",
    level: "B2",
    order: 18.4,
    category: "verbs",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "Prices are likely to rise.",
        es: "Es probable que suban los precios.",
        highlight: "likely to"
      },
      {
        en: "You're bound to find a job.",
        es: "Seguro que encuentras trabajo.",
        highlight: "bound to",
        note: "Casi inevitable."
      },
      {
        en: "The train is due to arrive at six.",
        es: "El tren debe llegar a las seis.",
        highlight: "due to arrive",
        note: "Due to + verbo: horario previsto."
      }
    ],
    spanishTraps: [
      {
        wrong: "It's probable that he comes.",
        right: "He's likely to come.",
        why: "It's probable that suena traducido. La persona pasa a ser el sujeto."
      },
      {
        wrong: "She is probably to win.",
        right: "She is likely to win. / She will probably win.",
        why: "Likely va con be; probably, con will."
      },
      {
        wrong: "It's unlikely that he will not come.",
        right: "He's unlikely to come.",
        why: "Unlikely ya es negativo: evita la doble negación."
      }
    ],
    useCases: [
      {
        situation: "Informe de proyecto",
        context: "Avisas de un riesgo.",
        en: "We're unlikely to finish before June.",
        es: "Es poco probable que terminemos antes de junio.",
        takeaway: "Más preciso y menos alarmante que we can't."
      },
      {
        situation: "Animar a alguien",
        context: "Un amigo está nervioso.",
        en: "You've worked so hard. You're bound to do well.",
        es: "Has trabajado muchísimo. Seguro que te va bien.",
        takeaway: "Bound to transmite confianza."
      }
    ],
    quickDrills: [
      {
        id: "b2likelyboundd-1",
        type: "choice",
        prompt: "¿Cuál expresa más certeza?",
        options: [
          "It's bound to rain.",
          "It's likely to rain.",
          "It might rain.",
          "It's unlikely to rain."
        ],
        answer: "It's bound to rain.",
        explanation: "Bound to = casi inevitable."
      },
      {
        id: "b2likelyboundd-2",
        type: "cloze",
        prompt: "Completa (horario):",
        sentence: "The meeting is ___ to start at nine.",
        options: ["due", "likely that", "bound that", "probably"],
        answer: "due",
        explanation: "Be due to = está previsto."
      },
      {
        id: "b2likelyboundd-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "He is probably to be late again.",
        options: ["He", "is", "probably", "late"],
        answer: "probably",
        explanation: "He is likely to be late."
      },
      {
        id: "b2likelyboundd-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["That's", "not", "likely", "to", "happen."],
        answer: "That's not likely to happen.",
        explanation: "Not likely to."
      }
    ],
    neverForget: {
      mnemonicTitle: "Tres relojes",
      mnemonicRule:
        "Due: lo dice el horario. Likely: lo dicen los datos. Bound: lo dice la lógica, no hay escape.",
      visualAnchor:
        "Un horario de trenes, un pronóstico del clima y una piedra que cae.",
      recallCards: [
        {
          front: "Di en inglés: Es probable que se quede.",
          back: "She's likely to stay.",
          hint: "likely to"
        },
        {
          front: "Di en inglés: Tenía que pasar.",
          back: "It was bound to happen.",
          hint: "bound to"
        },
        {
          front: "Lo contrario de likely",
          back: "unlikely",
          hint: "un-"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b2likelyboundd-h1",
          title: "Pronóstico",
          action: "Haz tres predicciones con likely, unlikely y bound to.",
          frequency: "Cada semana"
        },
        {
          id: "b2likelyboundd-h2",
          title: "Titulares",
          action: "Lee un titular en inglés y di qué es likely to happen.",
          frequency: "Dos veces por semana"
        }
      ]
    }
  },
  {
    slug: "b2-double-comparatives",
    title: "Comparativas dobles y énfasis",
    shortTitle: "Comparativas dobles y énfasis",
    summary:
      "Mostrar cambios paralelos e insistir en una idea: the more you practice, the easier it gets; I do like it.",
    level: "B2",
    order: 18.7,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "The more you practice, the easier it gets.",
        es: "Cuanto más practicas, más fácil se vuelve.",
        highlight: "The more"
      },
      {
        en: "It's getting harder and harder.",
        es: "Se pone cada vez más difícil.",
        highlight: "harder and harder"
      },
      {
        en: "I do understand your point.",
        es: "Sí que entiendo tu punto.",
        highlight: "do understand",
        note: "Do da énfasis en una frase afirmativa."
      }
    ],
    spanishTraps: [
      {
        wrong: "More you study, more you learn.",
        right: "The more you study, the more you learn.",
        why: "Las dos partes llevan the."
      },
      {
        wrong: "Each time more expensive.",
        right: "More and more expensive.",
        why: "Cada vez más = comparativo and comparativo."
      },
      {
        wrong: "The more hard you try...",
        right: "The harder you try...",
        why: "El adjetivo corto se convierte: harder, no more hard."
      }
    ],
    useCases: [
      {
        situation: "Dar un consejo",
        context: "Un compañero duda si empezar ya.",
        en: "The sooner you start, the less stressful it'll be.",
        es: "Cuanto antes empieces, menos estresante será.",
        takeaway: "The sooner, the better es la versión corta."
      },
      {
        situation: "Corregir un malentendido",
        context: "Creen que no enviaste el correo.",
        en: "I did send it. Let me check the address.",
        es: "Sí lo envié. Déjame revisar la dirección.",
        takeaway: "Did + verbo base insiste sin sonar grosero."
      }
    ],
    quickDrills: [
      {
        id: "b2doublecompar-1",
        type: "cloze",
        prompt: "Completa:",
        sentence: "The older I get, the ___ I worry.",
        options: ["less", "least", "little", "lesser"],
        answer: "less",
        explanation: "The + comparativo en las dos mitades."
      },
      {
        id: "b2doublecompar-2",
        type: "choice",
        prompt: "¿Cómo dices «Cada vez hay más gente»?",
        options: [
          "There are more and more people.",
          "There are each time more people.",
          "There are every time more people.",
          "There are the more people."
        ],
        answer: "There are more and more people.",
        explanation: "More and more."
      },
      {
        id: "b2doublecompar-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "He does knows the answer.",
        options: ["He", "does", "knows", "answer"],
        answer: "knows",
        explanation: "Después de does, verbo base: does know."
      },
      {
        id: "b2doublecompar-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["The", "sooner,", "the", "better."],
        answer: "The sooner, the better.",
        explanation: "Se omite el verbo."
      }
    ],
    neverForget: {
      mnemonicTitle: "Dos the, dos pedales",
      mnemonicRule:
        "The more..., the more... funciona como una bicicleta: si un pedal se mueve, el otro también.",
      visualAnchor: "Una bicicleta con un THE en cada pedal.",
      recallCards: [
        {
          front: "Di en inglés: Cuanto más, mejor.",
          back: "The more, the better.",
          hint: "the... the"
        },
        {
          front: "Di en inglés: Cada vez mejor.",
          back: "Better and better.",
          hint: "and"
        },
        {
          front: "Enfatiza: I like it.",
          back: "I do like it.",
          hint: "do"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b2doublecompar-h1",
          title: "Causa y efecto",
          action: "Crea una frase the more..., the more... sobre tu día.",
          frequency: "Cada día"
        },
        {
          id: "b2doublecompar-h2",
          title: "Insiste",
          action: "Responde a una crítica imaginaria con I do... o I did...",
          frequency: "Cada semana"
        }
      ]
    }
  },
  {
    slug: "b2-reporting-verbs",
    title: "Estilo indirecto: preguntas, órdenes y verbos de reporte",
    shortTitle: "Estilo indirecto: preguntas, órdenes y verbos de reporte",
    summary:
      "Contar lo que otros preguntaron, pidieron o aconsejaron: he asked if, she told me to, they suggested going.",
    level: "B2",
    order: 19.5,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "She asked me where I lived.",
        es: "Me preguntó dónde vivía.",
        highlight: "where I lived"
      },
      {
        en: "He told us not to worry.",
        es: "Nos dijo que no nos preocupáramos.",
        highlight: "told us not to worry"
      },
      {
        en: "They suggested taking a break.",
        es: "Sugirieron tomar un descanso.",
        highlight: "suggested taking"
      }
    ],
    spanishTraps: [
      {
        wrong: "He asked me where did I work.",
        right: "He asked me where I worked.",
        why: "En una pregunta reportada no hay did ni inversión."
      },
      {
        wrong: "She told me don't go.",
        right: "She told me not to go.",
        why: "Orden negativa: not to + verbo."
      },
      {
        wrong: "He suggested me to go.",
        right: "He suggested that I go. / He suggested going.",
        why: "Suggest no lleva persona + to."
      }
    ],
    useCases: [
      {
        situation: "Contar una entrevista",
        context: "Un amigo pregunta cómo te fue.",
        en: "They asked if I had any experience and when I could start.",
        es: "Me preguntaron si tenía experiencia y cuándo podía empezar.",
        takeaway: "If para sí o no; la palabra WH para lo demás."
      },
      {
        situation: "Transmitir un mensaje",
        context: "Tu jefa llamó.",
        en: "Laura asked you to call her back.",
        es: "Laura pidió que la llames.",
        takeaway: "Ask + persona + to = pedir."
      }
    ],
    quickDrills: [
      {
        id: "b2reportingver-1",
        type: "choice",
        prompt: "Reporta: «Are you ready?»",
        options: [
          "She asked if I was ready.",
          "She asked was I ready.",
          "She asked that I was ready.",
          "She said if I am ready."
        ],
        answer: "She asked if I was ready.",
        explanation: "If + orden normal + pasado."
      },
      {
        id: "b2reportingver-2",
        type: "cloze",
        prompt: "Completa:",
        sentence: "The doctor advised me ___ more.",
        options: ["to sleep", "sleeping", "sleep", "that sleep"],
        answer: "to sleep",
        explanation: "Advise + persona + to."
      },
      {
        id: "b2reportingver-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "He denied to take the money.",
        options: ["He", "denied", "to", "money"],
        answer: "to",
        explanation: "Deny + -ing: denied taking."
      },
      {
        id: "b2reportingver-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["She", "reminded", "me", "to", "lock", "the", "door."],
        answer: "She reminded me to lock the door.",
        explanation: "Remind + persona + to."
      }
    ],
    neverForget: {
      mnemonicTitle: "Cada verbo trae su molde",
      mnemonicRule:
        "Con persona y to: tell, ask, advise, remind, warn. Con -ing: suggest, deny, admit, recommend. Con that: say, explain, claim.",
      visualAnchor:
        "Tres moldes de galletas: no fuerces la masa en el equivocado.",
      recallCards: [
        {
          front: "Reporta: «Don't be late.»",
          back: "He told me not to be late.",
          hint: "not to"
        },
        {
          front: "Reporta: «Where is Ana?»",
          back: "He asked where Ana was.",
          hint: "Sin inversión"
        },
        {
          front: "¿Suggest + to o + -ing?",
          back: "-ing: She suggested waiting.",
          hint: "suggest"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b2reportingver-h1",
          title: "Resume una charla",
          action:
            "Cuenta en inglés una conversación con tres verbos distintos, sin usar say.",
          frequency: "Cada semana"
        },
        {
          id: "b2reportingver-h2",
          title: "Preguntas de hoy",
          action: "Reporta dos preguntas que te hicieron hoy.",
          frequency: "Cada día"
        }
      ]
    }
  },
  {
    slug: "b2-paragraph-essay",
    title: "El párrafo y el ensayo",
    shortTitle: "El párrafo y el ensayo",
    summary:
      "Organizar un texto académico: tesis, oración temática, evidencia y conclusión.",
    level: "B2",
    order: 20.6,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "This essay argues that cities need more public transport.",
        es: "Este ensayo sostiene que las ciudades necesitan más transporte público.",
        highlight: "argues that",
        note: "La tesis: una idea defendible en una frase."
      },
      {
        en: "One reason for this is cost.",
        es: "Una razón de esto es el costo.",
        highlight: "One reason"
      },
      {
        en: "For instance, a bus can replace forty cars.",
        es: "Por ejemplo, un bus puede reemplazar cuarenta carros.",
        highlight: "For instance"
      }
    ],
    spanishTraps: [
      {
        wrong: "In my opinion I think that...",
        right: "I believe that...",
        why: "In my opinion y I think dicen lo mismo: elige uno."
      },
      {
        wrong: "Pollution is a problem, it affects everyone.",
        right: "Pollution is a problem. It affects everyone.",
        why: "Una coma no une dos frases completas en inglés. Usa punto, punto y coma o un conector."
      },
      {
        wrong: "In conclusion, another problem is noise.",
        right:
          "In conclusion, better transport would reduce both traffic and pollution.",
        why: "La conclusión no trae ideas nuevas: recoge las que ya están."
      }
    ],
    useCases: [
      {
        situation: "Abrir un párrafo",
        context: "Presentas la idea principal.",
        en: "The main advantage of online classes is flexibility.",
        es: "La principal ventaja de las clases en línea es la flexibilidad.",
        takeaway:
          "La oración temática va primero y el resto del párrafo la prueba."
      },
      {
        situation: "Incluir la otra postura",
        context: "Muestras que conoces el contraargumento.",
        en: "Some people claim that exams are unfair. However, they offer a common standard.",
        es: "Algunas personas sostienen que los exámenes son injustos. Sin embargo, ofrecen un criterio común.",
        takeaway: "Primero la postura contraria, luego however y tu respuesta."
      }
    ],
    quickDrills: [
      {
        id: "b2paragraphess-1",
        type: "choice",
        prompt: "¿Cuál es la mejor tesis?",
        options: [
          "Schools should teach personal finance because it prevents debt.",
          "This essay is about schools.",
          "Money is important.",
          "What is personal finance?"
        ],
        answer:
          "Schools should teach personal finance because it prevents debt.",
        explanation: "Toma una postura y da una razón."
      },
      {
        id: "b2paragraphess-2",
        type: "cloze",
        prompt: "Completa con el conector de contraste:",
        sentence: "Remote work saves time. ___, it can feel lonely.",
        options: ["However", "Therefore", "For example", "In addition"],
        answer: "However",
        explanation: "However contrasta y lleva coma."
      },
      {
        id: "b2paragraphess-3",
        type: "error",
        prompt: "¿Qué palabra es demasiado informal para un ensayo?",
        sentence: "Many kids lack access to books.",
        options: ["Many", "kids", "access", "books"],
        answer: "kids",
        explanation: "En un ensayo: children."
      },
      {
        id: "b2paragraphess-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: [
          "There",
          "are",
          "several",
          "reasons",
          "for",
          "this",
          "change."
        ],
        answer: "There are several reasons for this change.",
        explanation: "Abre bien un párrafo de causas."
      }
    ],
    neverForget: {
      mnemonicTitle: "Un sándwich con receta",
      mnemonicRule:
        "Pan: oración temática. Relleno: explicación y evidencia. Pan: frase que cierra y conecta.",
      visualAnchor: "Un sándwich por párrafo; varios forman el ensayo.",
      recallCards: [
        {
          front: "¿Qué es un thesis statement?",
          back: "La frase que dice tu postura, al final de la introducción.",
          hint: "Tesis"
        },
        {
          front: "Tres formas de agregar una idea",
          back: "In addition, Furthermore, Moreover",
          hint: "Sumar"
        },
        {
          front: "¿Qué es un topic sentence?",
          back: "La primera frase del párrafo, con su idea principal.",
          hint: "Una idea"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b2paragraphess-h1",
          title: "Un párrafo",
          action:
            "Escribe un párrafo de cinco frases sobre un tema de tu carrera.",
          frequency: "Dos veces por semana"
        },
        {
          id: "b2paragraphess-h2",
          title: "Busca la tesis",
          action:
            "Lee un artículo corto y subraya la frase que resume su postura.",
          frequency: "Cada semana"
        }
      ]
    }
  },
  {
    slug: "c1-wh-ever-clauses",
    title: "Whatever, whoever, however y no matter",
    shortTitle: "Whatever, whoever, however y no matter",
    summary:
      "Decir que algo no cambia el resultado: whatever happens, whoever calls, however hard it is.",
    level: "C1",
    order: 22.1,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "Whatever happens, call me.",
        es: "Pase lo que pase, llámame.",
        highlight: "Whatever happens"
      },
      {
        en: "Whoever finds it can keep it.",
        es: "Quien lo encuentre se lo puede quedar.",
        highlight: "Whoever"
      },
      {
        en: "However hard I try, I can't remember.",
        es: "Por más que lo intento, no logro recordar.",
        highlight: "However hard",
        note: "Aquí however no es sin embargo."
      }
    ],
    spanishTraps: [
      {
        wrong: "No matter what will happen, I'll stay.",
        right: "No matter what happens, I'll stay.",
        why: "Después de no matter what va presente, aunque hables del futuro."
      },
      {
        wrong: "Whatever it costs is, I'll pay.",
        right: "Whatever it costs, I'll pay.",
        why: "Es una sola oración: no lleva otro verbo."
      },
      {
        wrong: "However you are tired, finish it.",
        right: "However tired you are, finish it.",
        why: "El adjetivo va pegado a however."
      }
    ],
    useCases: [
      {
        situation: "Dar libertad",
        context: "Un colega pregunta cómo hacerlo.",
        en: "Do it however you like, as long as it's done by Friday.",
        es: "Hazlo como quieras, siempre que esté listo el viernes.",
        takeaway: "However you like = de la manera que prefieras."
      },
      {
        situation: "Mostrar firmeza",
        context: "Negocias una condición.",
        en: "No matter how much they offer, we're not selling.",
        es: "No importa cuánto ofrezcan, no vendemos.",
        takeaway: "No matter + palabra WH refuerza la decisión."
      }
    ],
    quickDrills: [
      {
        id: "c1wheverclause-1",
        type: "cloze",
        prompt: "Completa:",
        sentence: "___ you go, take a map.",
        options: ["Wherever", "Whoever", "Whatever", "However"],
        answer: "Wherever",
        explanation: "Lugar: wherever."
      },
      {
        id: "c1wheverclause-2",
        type: "choice",
        prompt: "¿Qué significa «Whichever you choose is fine»?",
        options: [
          "Cualquiera que elijas está bien.",
          "Lo que elegiste estuvo mal.",
          "No puedes elegir.",
          "Elige siempre el mismo."
        ],
        answer: "Cualquiera que elijas está bien.",
        explanation: "Whichever = cualquiera de un grupo limitado."
      },
      {
        id: "c1wheverclause-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "No matter how it is difficult, keep going.",
        options: ["No", "how", "difficult", "going"],
        answer: "difficult",
        explanation:
          "El adjetivo va junto a how: no matter how difficult it is."
      },
      {
        id: "c1wheverclause-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["Take", "whatever", "you", "need."],
        answer: "Take whatever you need.",
        explanation: "Whatever es el objeto."
      }
    ],
    neverForget: {
      mnemonicTitle: "-ever abre todas las puertas",
      mnemonicRule:
        "Agrega -ever y la palabra pasa de preguntar a abarcar todo: who, quién; whoever, cualquiera que.",
      visualAnchor: "Una llave maestra con la palabra EVER grabada.",
      recallCards: [
        {
          front: "Di en inglés: Cuando quieras.",
          back: "Whenever you want.",
          hint: "when + ever"
        },
        {
          front: "Di en inglés: Digan lo que digan...",
          back: "Whatever they say...",
          hint: "what + ever"
        },
        {
          front: "Di en inglés: Por muy caro que sea...",
          back: "However expensive it is...",
          hint: "however + adjetivo"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "c1wheverclause-h1",
          title: "Sin excusas",
          action: "Di tu meta con No matter what...",
          frequency: "Cada semana"
        },
        {
          id: "c1wheverclause-h2",
          title: "Cámbiala",
          action: "Convierte tres frases con any en frases con -ever.",
          frequency: "Cada semana"
        }
      ]
    }
  },
  {
    slug: "c1-inverted-conditionals",
    title: "Condicionales invertidos: had I known, should you need",
    shortTitle: "Condicionales invertidos: had I known, should you need",
    summary:
      "Quitar el if para sonar formal: had I known, should you need help, were it not for you.",
    level: "C1",
    order: 22.2,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "Had I known, I would have called.",
        es: "De haberlo sabido, habría llamado.",
        highlight: "Had I known"
      },
      {
        en: "Should you need anything, let me know.",
        es: "Si necesitas algo, avísame.",
        highlight: "Should you need",
        note: "Muy común en correos formales."
      },
      {
        en: "Were it not for her, we'd be lost.",
        es: "Si no fuera por ella, estaríamos perdidos.",
        highlight: "Were it not for"
      }
    ],
    spanishTraps: [
      {
        wrong: "If had I known, I would have come.",
        right: "Had I known, I would have come.",
        why: "O usas if o inviertes. Nunca las dos cosas."
      },
      {
        wrong: "Should you will need help...",
        right: "Should you need help...",
        why: "Después de should you va verbo base."
      },
      {
        wrong: "Hadn't I seen it, I wouldn't believe it.",
        right: "Had I not seen it, I wouldn't believe it.",
        why: "En la inversión, not va separado y después del sujeto."
      }
    ],
    useCases: [
      {
        situation: "Cerrar un correo formal",
        context: "Ofreces ayuda.",
        en: "Should you have any questions, please do not hesitate to contact us.",
        es: "Si tiene alguna pregunta, no dude en contactarnos.",
        takeaway: "Fórmula fija del inglés profesional."
      },
      {
        situation: "Analizar un error",
        context: "Informe después de un fallo.",
        en: "Had the system been tested, the problem would have been found.",
        es: "De haberse probado el sistema, se habría encontrado el problema.",
        takeaway: "Señala la causa sin nombrar culpables."
      }
    ],
    quickDrills: [
      {
        id: "c1invertedcond-1",
        type: "cloze",
        prompt: "Completa:",
        sentence: "___ I been there, I would have helped.",
        options: ["Had", "If", "Have", "Was"],
        answer: "Had",
        explanation: "Tercer condicional invertido: Had I been."
      },
      {
        id: "c1invertedcond-2",
        type: "choice",
        prompt: "Versión formal de «If you change your mind, call us»:",
        options: [
          "Should you change your mind, call us.",
          "Would you change your mind, call us.",
          "Had you change your mind, call us.",
          "Do you change your mind, call us."
        ],
        answer: "Should you change your mind, call us.",
        explanation: "Should + sujeto + verbo base."
      },
      {
        id: "c1invertedcond-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "Was I in your position, I would accept.",
        options: ["Was", "your", "position", "accept"],
        answer: "Was",
        explanation: "En la inversión se usa were: Were I in your position."
      },
      {
        id: "c1invertedcond-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: [
          "Had",
          "we",
          "left",
          "earlier,",
          "we",
          "would",
          "have",
          "arrived."
        ],
        answer: "Had we left earlier, we would have arrived.",
        explanation: "Had + sujeto + participio."
      }
    ],
    neverForget: {
      mnemonicTitle: "Sale IF, entra el auxiliar",
      mnemonicRule:
        "Solo tres palabras pueden ocupar el lugar de if: had, should y were.",
      visualAnchor: "Tres sillas VIP en la primera fila: HAD, SHOULD, WERE.",
      recallCards: [
        {
          front: "Invierte: If I had seen it...",
          back: "Had I seen it...",
          hint: "had"
        },
        {
          front: "Invierte: If you should need help...",
          back: "Should you need help...",
          hint: "should"
        },
        {
          front: "Invierte: If I were rich...",
          back: "Were I rich...",
          hint: "were"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "c1invertedcond-h1",
          title: "Reescribe",
          action: "Pasa tres condicionales con if a su forma invertida.",
          frequency: "Cada semana"
        },
        {
          id: "c1invertedcond-h2",
          title: "Correo formal",
          action: "Cierra un correo con Should you...",
          frequency: "Cuando escribas en el trabajo"
        }
      ]
    }
  },
  {
    slug: "c1-impersonal-passive",
    title: "Pasiva impersonal: it is said that, he is said to",
    shortTitle: "Pasiva impersonal: it is said that, he is said to",
    summary:
      "Reportar información sin afirmar quién lo dice: it is believed that, she is thought to be, they are said to have left.",
    level: "C1",
    order: 22.3,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "It is believed that the painting is a fake.",
        es: "Se cree que el cuadro es falso.",
        highlight: "It is believed that"
      },
      {
        en: "He is said to be a genius.",
        es: "Se dice que es un genio.",
        highlight: "is said to be"
      },
      {
        en: "They are thought to have left the country.",
        es: "Se cree que salieron del país.",
        highlight: "to have left",
        note: "Si ocurrió antes: to have + participio."
      }
    ],
    spanishTraps: [
      {
        wrong: "It says that he is rich.",
        right: "It is said that he is rich.",
        why: "Se dice que = it is said that o people say that."
      },
      {
        wrong: "He is said that he lives abroad.",
        right: "He is said to live abroad.",
        why: "Con la persona como sujeto va to + verbo, no that."
      },
      {
        wrong: "Is known that coffee affects sleep.",
        right: "It is known that coffee affects sleep.",
        why: "No olvides el sujeto it."
      }
    ],
    useCases: [
      {
        situation: "Dar una noticia con cautela",
        context: "La información no está confirmada.",
        en: "The minister is reported to have resigned.",
        es: "Se informa que el ministro renunció.",
        takeaway: "El periodismo la usa para no asumir la afirmación."
      },
      {
        situation: "Escribir en la universidad",
        context: "Presentas una idea aceptada.",
        en: "It is generally accepted that sleep improves memory.",
        es: "Se acepta en general que el sueño mejora la memoria.",
        takeaway: "Generally y widely gradúan el consenso. Agrega la fuente."
      }
    ],
    quickDrills: [
      {
        id: "c1impersonalpa-1",
        type: "cloze",
        prompt: "Completa:",
        sentence: "She is thought ___ in Paris.",
        options: ["to live", "that lives", "living", "lives"],
        answer: "to live",
        explanation: "Sujeto + is thought + to."
      },
      {
        id: "c1impersonalpa-2",
        type: "choice",
        prompt: "Reescribe: «People say he was a spy.»",
        options: [
          "He is said to have been a spy.",
          "He is said to be a spy.",
          "He said to have been a spy.",
          "It is said to be a spy."
        ],
        answer: "He is said to have been a spy.",
        explanation: "Es pasado: to have been."
      },
      {
        id: "c1impersonalpa-3",
        type: "error",
        prompt: "¿Qué palabra está mal?",
        sentence: "It is expected to prices will rise.",
        options: ["It", "expected", "to", "rise"],
        answer: "to",
        explanation: "It is expected that prices will rise."
      },
      {
        id: "c1impersonalpa-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: [
          "The",
          "fire",
          "is",
          "believed",
          "to",
          "have",
          "started",
          "here."
        ],
        answer: "The fire is believed to have started here.",
        explanation: "Hecho pasado: to have started."
      }
    ],
    neverForget: {
      mnemonicTitle: "Dos puertas",
      mnemonicRule:
        "It + is said + that + frase. O persona + is said + to + verbo. No mezcles las dos.",
      visualAnchor:
        "Una casa con dos puertas: por la de IT entras con THAT; por la de la persona, con TO.",
      recallCards: [
        {
          front: "Di en inglés: Se espera que llueva.",
          back: "It is expected to rain.",
          hint: "Fórmula con it de clima"
        },
        {
          front: "Di en inglés: Se dice que ella lo sabe.",
          back: "She is said to know.",
          hint: "Persona + to"
        },
        {
          front: "¿Cuándo se usa «to have + participio»?",
          back: "Cuando el hecho ocurrió antes.",
          hint: "Pasado"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "c1impersonalpa-h1",
          title: "Rumores",
          action: "Reescribe un titular con is said to o is believed to.",
          frequency: "Dos veces por semana"
        },
        {
          id: "c1impersonalpa-h2",
          title: "Párrafo académico",
          action:
            "Abre un párrafo con It is widely accepted that... y cita la fuente.",
          frequency: "Cada semana"
        }
      ]
    }
  },
  {
    slug: "c2-connotation-word-choice",
    title: "Connotación y elección de palabras",
    shortTitle: "Connotación y elección de palabras",
    summary:
      "Elegir entre sinónimos según lo que insinúan: thrifty o cheap, curious o nosy, slim o skinny.",
    level: "C2",
    order: 23.1,
    category: "colloquial",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "My aunt is thrifty; my uncle is just cheap.",
        es: "Mi tía es ahorradora; mi tío es simplemente tacaño.",
        highlight: "thrifty",
        note: "Mismo hábito, juicio opuesto."
      },
      {
        en: "He's not stubborn, he's determined.",
        es: "No es terco, es perseverante.",
        highlight: "determined"
      },
      {
        en: "The regime collapsed; the government resigned.",
        es: "El régimen colapsó; el gobierno dimitió.",
        highlight: "regime",
        note: "Regime ya trae una condena."
      }
    ],
    spanishTraps: [
      {
        wrong: "She has a childish smile (como elogio).",
        right: "She has a childlike smile.",
        why: "Childlike es la inocencia de un niño; childish es inmadurez."
      },
      {
        wrong: "He is a notorious scientist.",
        right: "He is a renowned scientist.",
        why: "Notorious es famoso por algo malo."
      },
      {
        wrong: "The smell of the flowers was strong and I loved the stench.",
        right: "I loved the scent.",
        why: "Stench es hedor. Scent y fragrance son agradables."
      }
    ],
    useCases: [
      {
        situation: "Escribir una recomendación",
        context: "Describes a alguien que pregunta mucho.",
        en: "She is inquisitive and never settles for easy answers.",
        es: "Es inquisitiva y no se conforma con respuestas fáciles.",
        takeaway: "Inquisitive elogia; nosy acusa."
      },
      {
        situation: "Leer una noticia",
        context: "Comparas dos medios.",
        en: 'One paper wrote "protesters"; the other wrote "mob".',
        es: "Un diario escribió «manifestantes»; el otro, «turba».",
        takeaway: "La palabra elegida revela la postura de quien escribe."
      }
    ],
    quickDrills: [
      {
        id: "c2connotationw-1",
        type: "choice",
        prompt: "¿Cuál es la más positiva?",
        options: ["assertive", "pushy", "bossy", "aggressive"],
        answer: "assertive",
        explanation: "Assertive es firme con respeto."
      },
      {
        id: "c2connotationw-2",
        type: "cloze",
        prompt: "Completa con tono neutro:",
        sentence: "The shop sells ___ furniture from the 1950s.",
        options: ["vintage", "outdated", "worn-out", "obsolete"],
        answer: "vintage",
        explanation: "Vintage da valor a lo antiguo."
      },
      {
        id: "c2connotationw-3",
        type: "error",
        prompt: "¿Qué palabra rompe el tono de elogio?",
        sentence: "Her notorious kindness inspired the whole team.",
        options: ["notorious", "kindness", "inspired", "team"],
        answer: "notorious",
        explanation: "Para elogiar: well-known o legendary."
      },
      {
        id: "c2connotationw-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: ["He's", "confident,", "not", "arrogant."],
        answer: "He's confident, not arrogant.",
        explanation: "Dos palabras cercanas, dos juicios."
      }
    ],
    neverForget: {
      mnemonicTitle: "Denota, connota",
      mnemonicRule:
        "Denotación es lo que dice el diccionario. Connotación es la cara que pone la gente al oírla.",
      visualAnchor: "Dos perfumes con la misma fórmula y distinta etiqueta.",
      recallCards: [
        {
          front: "Versión positiva de «nosy»",
          back: "curious o inquisitive",
          hint: "Preguntar"
        },
        {
          front: "Versión negativa de «slim»",
          back: "skinny o scrawny",
          hint: "Delgado"
        },
        {
          front: "¿Notorious o famous para un criminal?",
          back: "notorious",
          hint: "Fama mala"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "c2connotationw-h1",
          title: "Escala de tono",
          action:
            "Toma un adjetivo y busca una versión positiva, una neutra y una negativa.",
          frequency: "Cada día"
        },
        {
          id: "c2connotationw-h2",
          title: "Compara titulares",
          action:
            "Lee la misma noticia en dos medios y anota las palabras que toman partido.",
          frequency: "Cada semana"
        }
      ]
    }
  },
  {
    slug: "c2-paraphrase-synthesis",
    title: "Parafrasear, resumir y sintetizar fuentes",
    shortTitle: "Parafrasear, resumir y sintetizar fuentes",
    summary:
      "Usar ideas ajenas con tus palabras y con crédito: according to, both studies suggest, in contrast.",
    level: "C2",
    order: 23.4,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 6,
    labType: "none",
    realHooks: [
      {
        en: "According to Ruiz (2021), sleep shapes memory.",
        es: "Según Ruiz (2021), el sueño moldea la memoria.",
        highlight: "According to",
        note: "Ejemplo inventado para mostrar el formato."
      },
      {
        en: "Both authors agree that motivation matters.",
        es: "Ambos autores coinciden en que la motivación importa.",
        highlight: "Both authors agree"
      },
      {
        en: "While Lee stresses cost, Ortiz focuses on access.",
        es: "Mientras Lee subraya el costo, Ortiz se centra en el acceso.",
        highlight: "While"
      }
    ],
    spanishTraps: [
      {
        wrong: "According to me, the study is weak.",
        right: "In my view, the study is weak.",
        why: "According to presenta la opinión de otros, nunca la tuya."
      },
      {
        wrong: "The author says that... The author says that...",
        right: "The author argues that..., and later concedes that...",
        why: "El verbo de reporte también interpreta: argue, concede, imply, question."
      },
      {
        wrong: "Changing two words of the original sentence.",
        right: "Restating the idea with a new structure and citing the source.",
        why: "Cambiar un par de sinónimos sigue siendo plagio."
      }
    ],
    useCases: [
      {
        situation: "Resumir un artículo",
        context: "Tienes una frase para la idea central.",
        en: "In short, the article challenges the idea that multitasking saves time.",
        es: "En resumen, el artículo cuestiona la idea de que hacer varias cosas a la vez ahorre tiempo.",
        takeaway: "Un verbo preciso (challenges) resume la postura."
      },
      {
        situation: "Conectar dos fuentes",
        context: "No solo las pones una detrás de otra.",
        en: "Taken together, these findings point to a broader pattern.",
        es: "En conjunto, estos hallazgos apuntan a un patrón más amplio.",
        takeaway: "Taken together anuncia síntesis, no lista."
      }
    ],
    quickDrills: [
      {
        id: "c2paraphrasesy-1",
        type: "choice",
        prompt: "¿Qué verbo indica que el autor admite un punto en contra?",
        options: ["concedes", "asserts", "insists", "claims"],
        answer: "concedes",
        explanation: "Concede = reconocer algo que no favorece tu postura."
      },
      {
        id: "c2paraphrasesy-2",
        type: "cloze",
        prompt: "Completa:",
        sentence: "___ to the report, sales fell in May.",
        options: ["According", "Accordingly", "Regarding", "Referring that"],
        answer: "According",
        explanation: "According to + fuente."
      },
      {
        id: "c2paraphrasesy-3",
        type: "choice",
        prompt: "¿Cuál es síntesis y no solo resumen?",
        options: [
          "Both studies link noise to stress, though only one measured sleep.",
          "The first study is about noise.",
          "The second study has five sections.",
          "The studies were published in English."
        ],
        answer:
          "Both studies link noise to stress, though only one measured sleep.",
        explanation: "Relaciona las fuentes: en qué coinciden y en qué no."
      },
      {
        id: "c2paraphrasesy-4",
        type: "order",
        prompt: "Ordena la frase:",
        options: [
          "The",
          "author",
          "implies",
          "that",
          "change",
          "is",
          "inevitable."
        ],
        answer: "The author implies that change is inevitable.",
        explanation: "Imply = dar a entender."
      }
    ],
    neverForget: {
      mnemonicTitle: "Lee, tapa, escribe, compara",
      mnemonicRule:
        "Lee la idea, tapa el texto, escríbela con tus palabras y compara. Si se parecen demasiado, cambia la estructura, no solo los sinónimos.",
      visualAnchor: "Un traductor de español a español: misma idea, otra voz.",
      recallCards: [
        {
          front: "Tres verbos para reportar una postura",
          back: "argue, claim, maintain",
          hint: "Más que say"
        },
        {
          front: "¿Resumen o síntesis?",
          back: "Resumen: una fuente en menos palabras. Síntesis: varias fuentes relacionadas.",
          hint: "Una o varias"
        },
        {
          front: "Alternativa a «According to me»",
          back: "In my view / I would argue that",
          hint: "Tu voz"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "c2paraphrasesy-h1",
          title: "Una frase",
          action: "Resume en una frase en inglés un texto que hayas leído hoy.",
          frequency: "Cada día"
        },
        {
          id: "c2paraphrasesy-h2",
          title: "Dos fuentes",
          action:
            "Escribe un párrafo que relacione dos artículos sobre el mismo tema.",
          frequency: "Cada semana"
        }
      ]
    }
  }
]
