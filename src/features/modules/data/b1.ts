import type { ModuleEntry } from "@/features/modules/types"

export const B1_MODULES: ModuleEntry[] = [
  {
    "slug": "b1-present-perfect",
    "title": "Presente perfecto y pasado simple",
    "shortTitle": "Presente perfecto y pasado simple",
    "summary":
      "Cuándo usar I have done y cuándo I did, con for, since, just, already, yet, ever y never.",
    "level": "B1",
    "order": 9,
    "category": "tenses",
    "featured": true,
    "estimatedMinutes": 9,
    "labType": "tense-timeline",
    "labPreset": "perfect",
    "realHooks": [
      {
        "en": "I lived in Madrid in 2022. vs. I've lived here since 2023.",
        "es": "Viví en Madrid en 2022 (cerrado) vs. Vivo aquí desde 2023 (sigue abierto).",
        "highlight": "lived / I've lived",
        "note":
          "El pasado cerrado pide Past Simple; el puente hasta hoy pide Present Perfect."
      },
      {
        "en": "Have you ever tried shadowing? — Yeah, I've already done it twice today.",
        "es": "¿Alguna vez has probado el shadowing? — Sí, ya lo hice dos veces hoy.",
        "highlight": "Have you ever / I've already done"
      },
      {
        "en": "I haven't finished yet, but I've just learned ten new verbs.",
        "es": "Todavía no he terminado, pero acabo de aprender diez verbos nuevos.",
        "highlight": "haven't finished yet / I've just learned"
      }
    ],
    "spanishTraps": [
      {
        "wrong": "I have visited Paris last year.",
        "right": "I visited Paris last year.",
        "why":
          "Si mencionas un tiempo terminado (yesterday, last year, in 2020, two days ago), PROHIBIDO Present Perfect: usa Past Simple."
      },
      {
        "wrong": "I study English since two years.",
        "right": "I have studied / I have been studying English for two years.",
        "why":
          "En inglés las duraciones desde el pasado hasta hoy usan Present Perfect + FOR (duración) o SINCE (punto inicial)."
      },
      {
        "wrong":
          "Did you finish yet? / I didn't eat yet. (válido en US casual, pero domina el contraste)",
        "right": "Have you finished yet? / I haven't eaten yet.",
        "why":
          "'Have you... yet?' conecta directamente el resultado con el momento presente."
      }
    ],
    "useCases": [
      {
        "situation": "Hablar de experiencias",
        "context": "Conoces a alguien que viaja mucho.",
        "en": "Have you ever tried sushi? — Yes, I tried it in Tokyo last year.",
        "es": "¿Alguna vez has probado el sushi? — Sí, lo probé en Tokio el año pasado.",
        "takeaway":
          "La experiencia va en perfecto. Con last year, pasado simple."
      },
      {
        "situation": "Dar una noticia",
        "context": "Acabas de recibir un mensaje.",
        "en": "Guess what? I've just passed my driving test!",
        "es": "¿Sabes qué? ¡Acabo de aprobar el examen de conducir!",
        "takeaway": "Just + participio = acabar de."
      }
    ],
    "quickDrills": [
      {
        "id": "b1pp-1",
        "type": "cloze",
        "prompt": "Hay una fecha pasada cerrada ('three days ago'):",
        "sentence": "We ___ that new movie three days ago.",
        "options": ["watched", "have watched", "have watch", "watch"],
        "answer": "watched",
        "explanation":
          "'Three days ago' cierra la ventana de tiempo en el pasado → Past Simple."
      },
      {
        "id": "b1pp-2",
        "type": "cloze",
        "prompt": "Duración vs. punto exacto de inicio (for vs. since):",
        "sentence":
          "I've known Maria ___ 2019, so we've been friends ___ seven years.",
        "options": [
          "since / for",
          "for / since",
          "since / since",
          "from / for"
        ],
        "answer": "since / for",
        "explanation":
          "SINCE + punto de inicio (2019, Monday, I was a kid) | FOR + cantidad de tiempo (seven years, 10 minutes)."
      },
      {
        "id": "b1pp-3",
        "type": "cloze",
        "prompt": "Completa el marcador de 'todavía no' al final de negativa:",
        "sentence": "I haven't tried the 3D preposition quiz ___.",
        "options": ["yet", "already", "just", "ever"],
        "answer": "yet",
        "explanation":
          "'Yet' va al final de preguntas y negaciones; 'already' va en afirmativas."
      },
      {
        "id": "b1pp-4",
        "type": "choice",
        "prompt":
          "¿Cuál expresa que alguien fue a Londres y YA VOLVIÓ (experiencia)?",
        "options": [
          "She's been to London twice.",
          "She's gone to London twice.",
          "She went to London since 2020.",
          "She has go to London."
        ],
        "answer": "She's been to London twice.",
        "explanation":
          "'has been to' = fue y regresó (experiencia). 'has gone to' = se fue y sigue allá."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "La Prueba del Tiempo Cerrado vs. Tiempo Abierto",
      "mnemonicRule":
        "¿El periodo de tiempo ya murió (yesterday, 2021, ago)? → Past Simple. ¿Sigue vivo o importa su resultado hoy (today, this week, ever, since, for)? → Present Perfect.",
      "visualAnchor":
        "Past Simple = punto aislado atrás. Present Perfect = puente brillante que une el pasado con el AHORA.",
      "recallCards": [
        {
          "front": "¿Cuándo usas FOR vs. SINCE?",
          "back":
            "FOR + bloque de tiempo (for 3 hours, for a year) | SINCE + fecha/momento exacto de inicio (since 9 AM, since May)."
        },
        {
          "front": "Diferencia entre 'I lost my keys' y 'I've lost my keys'",
          "back":
            "'I lost' = hecho pasado (quizá ya las encontré). 'I've lost' = resultado vivo AHORA (sigo sin llaves)."
        },
        {
          "front": "Orden de JUST, ALREADY y YET",
          "back":
            "'I've just finished' (acabo de) · 'I've already finished' (ya) · 'I haven't finished yet' (todavía no)."
        }
      ]
    },
    "dailyPractice": {
      "duration": "4 min/día",
      "habits": [
        {
          "id": "b1pp-h1",
          "title": "Balance del día con Already / Just / Yet",
          "action":
            "A media tarde di 3 frases reales: 'I've already...', 'I've just...', 'I haven't ... yet'.",
          "frequency": "Diario"
        },
        {
          "id": "b1pp-h2",
          "title": "Contraste abierto vs. cerrado",
          "action":
            "Di una cosa que hiciste ayer ('Yesterday I...') y una que has hecho esta semana ('This week I've...').",
          "frequency": "Diario"
        }
      ]
    }
  },
  {
    "slug": "b1-perfect-continuous",
    "title": "Pasado perfecto y perfectos continuos",
    "shortTitle": "Pasado perfecto y perfectos continuos",
    "summary":
      "Hablar de lo que ocurrió antes de otro momento pasado con had done, y de duración con have o had been doing.",
    "level": "B1",
    "order": 10,
    "category": "tenses",
    "featured": false,
    "estimatedMinutes": 8,
    "labType": "tense-timeline",
    "labPreset": "advanced-tenses",
    "realHooks": [
      {
        "en": "I've been practicing all morning—my voice is tired!",
        "es": "Llevo practicando toda la mañana; ¡tengo la voz cansada!",
        "highlight": "I've been practicing",
        "note":
          "Enfatiza la DURACIÓN y la actividad continua con efecto visible ahora."
      },
      {
        "en": "By the time I got to the airport, the plane had already taken off.",
        "es": "Para cuando llegué al aeropuerto, el avión ya había despegado.",
        "highlight": "had already taken off",
        "note": "Past Perfect = el evento que ocurrió ANTES de otro pasado."
      },
      {
        "en": "How long have you been learning English?",
        "es": "¿Cuánto tiempo llevas aprendiendo inglés?",
        "highlight": "have you been learning"
      }
    ],
    "spanishTraps": [
      {
        "wrong": "I am waiting for you for two hours!",
        "right": "I've been waiting for you for two hours!",
        "why":
          "Cuando la acción empezó en el pasado y sigue ahora con duración ('for/since'), nunca uses Present Continuous solo."
      },
      {
        "wrong": "I've been knowing him for five years.",
        "right": "I've known him for five years.",
        "why":
          "Verbos de estado (know, like, believe, own, understand) NO van en continuo (-ing); usan Present Perfect Simple."
      }
    ],
    "useCases": [
      {
        "situation": "Explicar por qué estás cansado",
        "context": "Tu compañero lo nota.",
        "en": "I've been studying since six this morning.",
        "es": "Llevo estudiando desde las seis de la mañana.",
        "takeaway": "Llevar + gerundio = have been + -ing."
      },
      {
        "situation": "Contar un malentendido",
        "context": "Llegaste tarde a una cita.",
        "en": "By the time I got there, she had already left.",
        "es": "Cuando llegué, ella ya se había ido.",
        "takeaway": "Had left ocurrió antes que got."
      }
    ],
    "quickDrills": [
      {
        "id": "b1pc-1",
        "type": "cloze",
        "prompt": "El pasado del pasado (acción #1 antes de llegar al cine):",
        "sentence":
          "When we arrived at the cinema, the movie ___ already started.",
        "options": ["had", "has", "was", "did"],
        "answer": "had",
        "explanation":
          "Dos eventos pasados: el más antiguo lleva Past Perfect ('had started'), el más reciente Past Simple ('arrived')."
      },
      {
        "id": "b1pc-2",
        "type": "cloze",
        "prompt": "Verbo de estado (know) con duración:",
        "sentence": "How long ___ you ___ your best friend?",
        "options": [
          "have / known",
          "have / been knowing",
          "are / knowing",
          "do / know"
        ],
        "answer": "have / known",
        "explanation":
          "'Know' es un verbo estático (no acción continua), así que siempre usa Present Perfect Simple."
      },
      {
        "id": "b1pc-3",
        "type": "cloze",
        "prompt": "Énfasis en duración + resultado visible (tierra mojada):",
        "sentence": "Look at the streets—it ___ all night.",
        "options": [
          "has been raining",
          "rained since",
          "is raining yesterday",
          "had rain"
        ],
        "answer": "has been raining",
        "explanation":
          "Present Perfect Continuous explica una evidencia actual causada por una actividad reciente/prolongada."
      }
    ],
    "neverForget": {
      "mnemonicTitle":
        "Resultado (Simple) vs. Proceso (Continuous) | Antes del Pasado (Had)",
      "mnemonicRule":
        "¿Cuántos hiciste? → Simple (I've read 3 books). ¿Cuánto tiempo llevas? → Continuous (I've been reading for 2 hours). ¿Pasó antes de otro pasado? → Had + V3.",
      "visualAnchor":
        "Past Perfect es el 'flashback' del cine: evento 1 (had done) → evento 2 (did).",
      "recallCards": [
        {
          "front":
            "Diferencia entre 'I've read 10 pages' y 'I've been reading for an hour'",
          "back":
            "Simple = cantidad completada/resultado | Continuous = duración y proceso en curso."
        },
        {
          "front":
            "Traduce naturalmente: 'Para cuando llegué, ya se habían ido.'",
          "back": "By the time I arrived, they had already left."
        },
        {
          "front":
            "¿Por qué 'I've been wanting' a veces se oye pero 'I've been knowing' NO?",
          "back":
            "'Know', 'own', 'believe' son verbos de estado puro que rechazan '-ing'."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "b1pc-h1",
          "title": "Cuenta un flashback diario con 'By the time...'",
          "action":
            "Describe algo de ayer en dos pasos: 'By the time I got home, I had already finished...'.",
          "frequency": "Diario"
        },
        {
          "id": "b1pc-h2",
          "title": "Usa 'I've been -ing' para hablar de tus proyectos",
          "action":
            "Di en voz alta en qué llevas enfocado esta semana: 'Lately, I've been focusing on phrasal verbs'.",
          "frequency": "3 veces/semana"
        }
      ]
    }
  },
  {
    "slug": "b1-prepositions-advanced",
    "title": "Preposiciones después de verbos y adjetivos",
    "shortTitle": "Preposiciones después de verbos y adjetivos",
    "summary":
      "Combinaciones como depend on, listen to y good at, y las diferencias entre to y for, of y off, in e into.",
    "level": "B1",
    "order": 11,
    "category": "prepositions",
    "featured": true,
    "estimatedMinutes": 9,
    "labType": "prepositions-3d",
    "labPreset": "motion",
    "realHooks": [
      {
        "en": "It depends on how much you listen to real native speech.",
        "es": "Depende de cuánto escuches habla nativa real.",
        "highlight": "depends on · listen to",
        "note": "Nunca 'depends of' ni 'listen music' sin 'to'."
      },
      {
        "en": "I study every day to sound natural—this app is built for daily practice.",
        "es": "Estudio cada día para sonar natural; esta app está hecha para práctica diaria.",
        "highlight": "to sound · for daily practice",
        "note": "TO + verbo base | FOR + sustantivo o -ing."
      },
      {
        "en": "He walked into the room and put his laptop onto the desk.",
        "es": "Entró a la habitación y puso su portátil sobre el escritorio.",
        "highlight": "into · onto",
        "note":
          "IN/ON = posición estática · INTO/ONTO = movimiento que cruza el límite."
      }
    ],
    "spanishTraps": [
      {
        "wrong": "It depends of the weather. / She is married with Alex.",
        "right": "It depends on the weather. / She is married to Alex.",
        "why":
          "Las parejas verbo/adjetivo + preposición no se traducen palabra por palabra."
      },
      {
        "wrong": "I went to the store for buy milk.",
        "right": "I went to the store to buy milk.",
        "why":
          "Jamás uses 'for + verbo base' para expresar finalidad; usa siempre 'to + verbo base'."
      },
      {
        "wrong": "I'm thinking in moving abroad. / I'm good in math.",
        "right": "I'm thinking about moving abroad. / I'm good at math.",
        "why": "think ABOUT/OF · good/bad AT · wait FOR · dream ABOUT/OF."
      }
    ],
    "useCases": [
      {
        "situation": "Pedir una disculpa",
        "context": "Llegaste tarde a una reunión.",
        "en": "I apologize for being late. Thanks for waiting for me.",
        "es": "Pido disculpas por llegar tarde. Gracias por esperarme.",
        "takeaway": "For + -ing. Y wait siempre lleva for."
      },
      {
        "situation": "Hablar de tus fortalezas",
        "context": "En una entrevista.",
        "en": "I'm good at solving problems, and I'm interested in learning more about design.",
        "es": "Soy bueno resolviendo problemas y me interesa aprender más sobre diseño.",
        "takeaway": "Good at, interested in: apréndelas en bloque."
      }
    ],
    "quickDrills": [
      {
        "id": "b1pr-1",
        "type": "cloze",
        "prompt": "Finalidad antes de un VERBO base:",
        "sentence": "I turned on English captions ___ catch fast reductions.",
        "options": ["to", "for", "of", "by"],
        "answer": "to",
        "explanation":
          "Antes de verbo en infinitivo de propósito SIEMPRE va TO ('to catch')."
      },
      {
        "id": "b1pr-2",
        "type": "cloze",
        "prompt": "Colisión clásica con español ('depender DE' y 'esperar A'):",
        "sentence":
          "Your progress depends ___ practice—don't wait ___ perfection.",
        "options": ["on / for", "of / to", "on / to", "in / for"],
        "answer": "on / for",
        "explanation": "depend ON + wait FOR son pares fijos obligatorios."
      },
      {
        "id": "b1pr-3",
        "type": "cloze",
        "prompt": "Estático vs. movimiento hacia adentro:",
        "sentence":
          "She poured hot coffee ___ the mug, and now it's ___ the mug.",
        "options": ["into / in", "in / into", "onto / on", "to / at"],
        "answer": "into / in",
        "explanation":
          "INTO expresa movimiento de entrada; IN describe la ubicación resultante adentro."
      },
      {
        "id": "b1pr-4",
        "type": "error",
        "prompt": "Toca la preposición incorrecta en esta frase:",
        "sentence": "I love listening podcasts while I walk to work.",
        "options": ["love", "listening", "while", "to"],
        "answer": "listening",
        "explanation":
          "'Listen' SIEMPRE exige 'to' antes del objeto: 'listening TO podcasts'."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "TO + Verbo / FOR + Cosa + Los 8 Pares Fijos",
      "mnemonicRule":
        "Para + verbo = TO (to learn). Para + sustantivo/-ing = FOR (for learning). Movimiento = INTO/ONTO.",
      "visualAnchor":
        "Aprende las parejas pegadas como una sola palabra: depend-on, listen-to, wait-for, good-at, married-to, interested-in, proud-of, think-about.",
      "recallCards": [
        {
          "front":
            "Completa los 4 pares más fallados: depend ___, married ___, good ___, wait ___",
          "back": "depend ON · married TO · good AT · wait FOR."
        },
        {
          "front": "¿Cuándo usas 'to' vs 'for' para decir 'para'?",
          "back":
            "TO + verbo base ('to improve') | FOR + sustantivo o verbo-ing ('for my job', 'for improving')."
        },
        {
          "front": "Diferencia entre 'in/on' y 'into/onto'",
          "back":
            "in/on = quieto (dónde está) | into/onto = movimiento entrando o subiendo."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "b1pr-h1",
          "title": "Repite los 8 pares fijos en una mini-historia",
          "action":
            "Di en voz alta: 'I'm interested IN English, good AT patterns, I listen TO audio, wait FOR results, and it depends ON me'.",
          "frequency": "Diario"
        },
        {
          "id": "b1pr-h2",
          "title": "Prueba el modo Movimiento en el Lab 3D",
          "action":
            "Alterna entre IN→INTO, ON→ONTO y THROUGH→AROUND en el visor 3D abajo.",
          "frequency": "3 veces/semana"
        }
      ]
    }
  },
  {
    "slug": "b1-modals-habits",
    "title": "Used to, be used to y get used to",
    "shortTitle": "Used to, be used to y get used to",
    "summary":
      "Hablar de hábitos pasados y de acostumbrarse a algo, con un repaso de must, have to, should, could y might.",
    "level": "B1",
    "order": 12,
    "category": "core-grammar",
    "featured": false,
    "estimatedMinutes": 8,
    "labType": "none",
    "realHooks": [
      {
        "en": "I used to translate everything, but now I'm used to thinking in English.",
        "es": "Antes traducía todo, pero ahora estoy acostumbrado a pensar en inglés.",
        "highlight": "used to translate / I'm used to thinking",
        "note":
          "'used to + verbo base' = pasado. 'be used to + -ing' = acostumbrado."
      },
      {
        "en": "You don't have to memorize rules—you just have to use them.",
        "es": "No hace falta memorizar reglas; solo tienes que usarlas.",
        "highlight": "don't have to",
        "note":
          "'don't have to' = no es necesario (NO prohibición). Prohibición = 'mustn't'."
      },
      {
        "en": "Could you slow down a bit? It might help me catch every word.",
        "es": "¿Podrías ir un poco más despacio? Podría ayudarme a captar cada palabra.",
        "highlight": "Could you / might"
      }
    ],
    "spanishTraps": [
      {
        "wrong": "I must to go now. / She can speaks English.",
        "right": "I must go now. / She can speak English.",
        "why":
          "Los modales puros (can, could, must, should, might, would) NUNCA llevan 'to' ni '-s'."
      },
      {
        "wrong":
          "You mustn't come if you're busy (cuando quieres decir 'no hace falta').",
        "right": "You don't have to come if you're busy.",
        "why":
          "'Mustn't' significa PROHIBIDO. 'Don't have to' significa 'no es obligatorio'."
      },
      {
        "wrong": "I am used to wake up early.",
        "right": "I am used to waking up early.",
        "why":
          "En 'be/get used to', el 'to' es preposición y exige verbo en '-ing' o sustantivo."
      }
    ],
    "useCases": [
      {
        "situation": "Hablar de tu infancia",
        "context": "Conversas con un amigo nuevo.",
        "en": "I used to play in the street until dark.",
        "es": "De niño jugaba en la calle hasta que anochecía.",
        "takeaway": "El imperfecto español suele ser used to."
      },
      {
        "situation": "Adaptarte a otro país",
        "context": "Te preguntan cómo va todo.",
        "en": "I'm still getting used to driving on the left.",
        "es": "Todavía me estoy acostumbrando a conducir por la izquierda.",
        "takeaway": "Aquí to va seguido de -ing."
      }
    ],
    "quickDrills": [
      {
        "id": "b1m-1",
        "type": "cloze",
        "prompt": "No es obligatorio (NO prohibición):",
        "sentence": "It's Sunday—you ___ wake up early if you don't want to.",
        "options": ["don't have to", "mustn't", "can't", "shouldn't to"],
        "answer": "don't have to",
        "explanation":
          "'don't have to' indica falta de obligación; 'mustn't' significa prohibición estricta."
      },
      {
        "id": "b1m-2",
        "type": "cloze",
        "prompt": "Estar en proceso de acostumbrarse (get used to + -ing):",
        "sentence": "I'm finally getting used to ___ fast native podcasts.",
        "options": ["hearing", "hear", "heard", "to hear"],
        "answer": "hearing",
        "explanation":
          "'be/get used to' siempre va seguido de '-ing' o sustantivo."
      },
      {
        "id": "b1m-3",
        "type": "choice",
        "prompt": "¿Cuál describe un hábito del pasado que YA NO haces?",
        "options": [
          "I used to hate prepositions.",
          "I'm used to hating prepositions.",
          "I use to hate prepositions.",
          "I got used to hate prepositions."
        ],
        "answer": "I used to hate prepositions.",
        "explanation":
          "'used to + verbo base' = 'solía' (hábito pasado terminado)."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "3 Pisos de 'Used To' + El Truco de 'Mustn't'",
      "mnemonicRule":
        "used to + verbo = solía | be used to + -ing = estoy acostumbrado | get used to + -ing = me estoy acostumbrando.",
      "visualAnchor":
        "Mustn't = señal roja de PROHIBIDO. Don't have to = opcional/libre.",
      "recallCards": [
        {
          "front": "Diferencia entre 'I used to drive' y 'I'm used to driving'",
          "back":
            "used to drive = antes conducía (ya no) | I'm used to driving = estoy acostumbrado a conducir."
        },
        {
          "front":
            "Diferencia entre 'You mustn't park here' y 'You don't have to park here'",
          "back":
            "mustn't = prohibido aparcar aquí | don't have to = puedes aparcar aquí o en otro sitio, no es obligatorio."
        },
        {
          "front": "¿Por qué 'can to go' y 'should to study' están mal?",
          "back": "Los verbos modales van directos al verbo base sin 'to'."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "b1m-h1",
          "title": "Antes vs. Ahora en 2 frases",
          "action":
            "Di algo que solías hacer ('I used to...') y algo a lo que te estás acostumbrando ('I'm getting used to...').",
          "frequency": "Diario"
        },
        {
          "id": "b1m-h2",
          "title": "Peticiones corteses con Could / Would",
          "action":
            "Reemplaza 'Can you...?' por 'Could you...?' o 'Would you mind + -ing?' en tus prácticas.",
          "frequency": "3 veces/semana"
        }
      ]
    }
  },
  {
    "slug": "b1-conditionals-0-1-2",
    "title": "Condicionales cero, primero y segundo",
    "shortTitle": "Condicionales cero, primero y segundo",
    "summary":
      "Hablar de hechos, posibilidades reales y situaciones imaginarias con if y unless.",
    "level": "B1",
    "order": 13,
    "category": "core-grammar",
    "featured": false,
    "estimatedMinutes": 7,
    "labType": "none",
    "realHooks": [
      {
        "en": "If you practice daily, you remember way faster.",
        "es": "Si practicas a diario, recuerdas mucho más rápido.",
        "highlight": "If you practice... you remember",
        "note": "Condicional 0: verdad general (Presente + Presente)."
      },
      {
        "en": "If it rains tonight, we'll just play it by ear.",
        "es": "Si llueve esta noche, improvisamos sobre la marcha.",
        "highlight": "If it rains... we'll",
        "note": "Condicional 1: posibilidad real futura (Presente + Will)."
      },
      {
        "en": "If I were you, I'd start with phrasal verbs.",
        "es": "Si yo fuera tú, empezaría por los phrasal verbs.",
        "highlight": "If I were you, I'd",
        "note": "Condicional 2: hipótesis imaginaria presente (Pasado + Would)."
      }
    ],
    "spanishTraps": [
      {
        "wrong": "If I would have more time, I would travel.",
        "right": "If I had more time, I'd travel.",
        "why":
          "REGLA DE ORO: NUNCA pongas 'will' ni 'would' justo después de 'if' en condicionales estándar."
      },
      {
        "wrong": "Unless you don't study, you will fail.",
        "right": "Unless you study, you'll fail.",
        "why": "'Unless' ya significa 'si no'; no pongas doble negación."
      }
    ],
    "useCases": [
      {
        "situation": "Negociar un plan",
        "context": "Organizas una salida.",
        "en": "If we leave at eight, we'll miss the traffic.",
        "es": "Si salimos a las ocho, evitamos el tráfico.",
        "takeaway": "Presente después de if, will en el resultado."
      },
      {
        "situation": "Dar un consejo",
        "context": "Una amiga duda si aceptar un trabajo.",
        "en": "If I were you, I'd ask for more details first.",
        "es": "Yo que tú, primero pediría más detalles.",
        "takeaway": "If I were you es la forma más natural de aconsejar."
      }
    ],
    "quickDrills": [
      {
        "id": "b1c-1",
        "type": "cloze",
        "prompt": "Condicional 1 (plan real futuro — sin 'will' tras 'if'):",
        "sentence": "If she ___ early, we'll grab coffee together.",
        "options": ["arrives", "will arrive", "arrived", "would arrive"],
        "answer": "arrives",
        "explanation":
          "Tras 'If' en el Primer Condicional siempre va Present Simple."
      },
      {
        "id": "b1c-2",
        "type": "cloze",
        "prompt": "Condicional 2 (situación imaginaria ahora):",
        "sentence": "If I ___ fluently, I'd apply for that remote role.",
        "options": ["spoke", "would speak", "speak", "will speak"],
        "answer": "spoke",
        "explanation":
          "En el Segundo Condicional, la cláusula 'If' lleva Past Simple ('spoke') y la consecuencia lleva 'would' ('I'd apply')."
      },
      {
        "id": "b1c-3",
        "type": "error",
        "prompt":
          "Toca la palabra que rompe la regla de oro de los condicionales:",
        "sentence": "If I would know his number, I would call him.",
        "options": ["If", "would", "know", "call"],
        "answer": "would",
        "explanation":
          "El primer 'would' sobra: 'If I knew his number, I would call him'."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Nunca 'will/would' pegado a 'IF'",
      "mnemonicRule":
        "IF + Presente → Will (real) | IF + Pasado → Would (imaginario) | IF + Presente → Presente (ley general).",
      "visualAnchor":
        "El 'if' y el 'would' se repelen como dos imanes del mismo polo: cada uno en su mitad de la frase.",
      "recallCards": [
        {
          "front":
            "Formula un consejo natural empezando por 'Si yo fuera tú...'",
          "back":
            "If I were you, I'd + verbo base (ej. 'If I were you, I'd practice aloud')."
        },
        {
          "front":
            "Reescribe con 'unless': 'If you don't review, you'll forget.'",
          "back": "Unless you review, you'll forget."
        },
        {
          "front": "¿Qué diferencia hay entre 'If I win' y 'If I won'?",
          "back":
            "'If I win' = lo ves probable/real (Cond. 1) | 'If I won' = lo ves improbable/hipotético (Cond. 2)."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "b1c-h1",
          "title": "Un consejo diario con 'If I were you, I'd...'",
          "action":
            "Piensa en un reto de hoy y date un consejo en inglés usando esa fórmula.",
          "frequency": "Diario"
        },
        {
          "id": "b1c-h2",
          "title": "Una frase real con 'Unless'",
          "action":
            "Di una condición de tu día: 'I won't check social media unless I finish my flashcards'.",
          "frequency": "3 veces/semana"
        }
      ]
    }
  },
  {
    "slug": "b1-phrasal-separable",
    "title": "Phrasal verbs separables e inseparables",
    "shortTitle": "Phrasal verbs separables e inseparables",
    "summary":
      "Dónde va el objeto en pick it up y otros phrasal verbs, incluidos los de tres palabras.",
    "level": "B1",
    "order": 14,
    "category": "phrasal-particles",
    "featured": true,
    "estimatedMinutes": 9,
    "labType": "particles-3d",
    "labPreset": "advanced",
    "realHooks": [
      {
        "en": "Pick up the phone / Pick the phone up / Pick it up!",
        "es": "Contesta el teléfono / ¡Contéstalo!",
        "highlight": "Pick it up",
        "note":
          "Con sustantivo puedes elegir; con pronombre (it/them/him/her) SIEMPRE va en medio."
      },
      {
        "en": "We're running out of time, so let's not put it off.",
        "es": "Nos estamos quedando sin tiempo, así que no lo pospongamos.",
        "highlight": "running out of · put it off"
      },
      {
        "en": "I'm really looking forward to catching up with you.",
        "es": "Tengo muchas ganas de ponerme al día contigo.",
        "highlight": "looking forward to · catching up with",
        "note":
          "Los de 3 palabras NUNCA se separan, y si terminan en 'to' piden '-ing'."
      }
    ],
    "spanishTraps": [
      {
        "wrong": "Turn off it! / I gave up it. / Look up it.",
        "right": "Turn it off! / I gave it up. / Look it up.",
        "why":
          "En phrasal verbs separables, los pronombres objeto (it, them, me, him, her, us) SIEMPRE van entre el verbo y la partícula."
      },
      {
        "wrong": "I'm looking forward to see you.",
        "right": "I'm looking forward to seeing you.",
        "why":
          "Aquí 'to' es preposición (no infinitivo), así que exige verbo en '-ing' o sustantivo ('looking forward to the trip')."
      }
    ],
    "useCases": [
      {
        "situation": "Hablar de una entrega",
        "context": "Un archivo no abre.",
        "en": "I can't figure it out. Could you look into it?",
        "es": "No logro resolverlo. ¿Podrías revisarlo?",
        "takeaway":
          "Figure out es separable: el pronombre va en medio. Look into no lo es."
      },
      {
        "situation": "En casa",
        "context": "Vas a dormir y hay ruido.",
        "en": "The TV is too loud. Can you turn it down?",
        "es": "El televisor está muy alto. ¿Le bajas el volumen?",
        "takeaway": "Turn it down, nunca turn down it."
      }
    ],
    "quickDrills": [
      {
        "id": "b1pv-1",
        "type": "order",
        "prompt":
          "Ordena correctamente este phrasal verb separable con pronombre:",
        "options": ["Please", "write", "it", "down", "now"],
        "answer": "Please write it down now",
        "explanation":
          "'write down' es separable; con el pronombre 'it' el único orden nativo es 'write it down'."
      },
      {
        "id": "b1pv-2",
        "type": "cloze",
        "prompt": "Phrasal verb de 3 palabras ('esperar con ilusión') + verbo:",
        "sentence": "I'm looking forward to ___ that new method.",
        "options": ["trying", "try", "tried", "to try"],
        "answer": "trying",
        "explanation":
          "'look forward to' siempre va seguido de sustantivo o verbo en '-ing'."
      },
      {
        "id": "b1pv-3",
        "type": "cloze",
        "prompt": "Phrasal verb de 3 palabras para 'idear / ocurrírsele':",
        "sentence": "How did you come ___ with such a clean solution?",
        "options": ["up", "out", "over", "off"],
        "answer": "up",
        "explanation": "'come up with' = idear/inventar una solución o plan."
      },
      {
        "id": "b1pv-4",
        "type": "choice",
        "prompt": "¿Cuál de estas frases es INCORRECTA?",
        "options": [
          "They called off it.",
          "They called the game off.",
          "They called off the game.",
          "They called it off."
        ],
        "answer": "They called off it.",
        "explanation":
          "Con el pronombre 'it' no puedes ponerlo al final: debe ser 'They called it off'."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "El Sándwich del Pronombre + Bloque de 3",
      "mnemonicRule":
        "Separable + pronombre = SÁNDWICH obligatorio (pick [it] up, turn [them] off). 3 palabras = bloque soldado inseparable (run out of [it]).",
      "visualAnchor":
        "Verbo + [PRONOMBRE] + Partícula. Piensa en el pronombre como un objeto pequeño que se cuela al centro.",
      "recallCards": [
        {
          "front":
            "Reemplaza el sustantivo por 'it/them': 'turn off the lights', 'put off the exam', 'figure out the rule'",
          "back": "turn them off · put it off · figure it out."
        },
        {
          "front":
            "Significado de: run out of · put up with · come up with · get away with",
          "back":
            "quedarse sin · soportar/aguantar · idear · salirse con la suya."
        },
        {
          "front": "¿Por qué 'look after' NO se puede decir 'look him after'?",
          "back":
            "Porque es inseparable (preposicional): siempre 'look after him', 'look for it', 'get over it'."
        }
      ]
    },
    "dailyPractice": {
      "duration": "4 min/día",
      "habits": [
        {
          "id": "b1pv-h1",
          "title": "Pronuncia el enlace del sándwich",
          "action":
            "Practica decir en un solo golpe de voz: 'pick-it-up', 'turn-it-off', 'write-it-down', 'figure-it-out'.",
          "frequency": "Diario"
        },
        {
          "id": "b1pv-h2",
          "title": "Usa el Simulador de Separabilidad",
          "action":
            "Abre /dashboard/phrasal-verbs y activa el modo pronombre en 10 verbos hoy.",
          "frequency": "3 veces/semana"
        }
      ]
    }
  },
  {
    "slug": "b1-work-meetings-emails",
    "title": "Reuniones y correos de trabajo",
    "shortTitle": "Reuniones y correos de trabajo",
    "summary":
      "Informar avances, bloqueos, dudas y seguimientos en reuniones, chats y correos.",
    "level": "B1",
    "order": 14.3,
    "category": "colloquial",
    "featured": true,
    "estimatedMinutes": 9,
    "labType": "none",
    "realHooks": [
      {
        "en": "Quick update: I wrapped up the API changes and I'm moving on to testing.",
        "es": "Actualización rápida: terminé los cambios de la API y paso a pruebas.",
        "highlight": "wrapped up ... moving on to",
        "note": "Perfecto para daily standups de 30 segundos."
      },
      {
        "en": "Just to make sure we're aligned, are we shipping this on Thursday?",
        "es": "Solo para asegurar que estamos alineados, ¿lanzamos esto el jueves?",
        "highlight": "Just to make sure we're aligned"
      },
      {
        "en": "I'm blocked on the login flow—could someone take a quick look?",
        "es": "Estoy bloqueado en el flujo de login, ¿alguien podría echarle un vistazo rápido?",
        "highlight": "blocked on ... take a quick look"
      }
    ],
    "spanishTraps": [
      {
        "wrong": "I have a doubt about this task.",
        "right": "I have a quick question about this task.",
        "why":
          "En inglés 'doubt' implica desconfianza o escepticismo. Para 'tengo una duda' di siempre 'I have a question'."
      },
      {
        "wrong": "Please find attached the document of the meeting.",
        "right": "I've attached the meeting notes below.",
        "why":
          "'Please find attached' suena anticuado (siglo XX). En equipos modernos se habla directo y humano."
      },
      {
        "wrong": "Can you explain me how it works?",
        "right": "Can you walk me through how it works?",
        "why":
          "'Explain' nunca lleva pronombre directo ('explain TO me'), y 'walk me through' es el estándar laboral para 'explícame paso a paso'."
      }
    ],
    "useCases": [
      {
        "situation": "Daily Standup",
        "context": "Reportando ayer, hoy y bloqueos en 20 segundos.",
        "en": "Yesterday I finished the dashboard layout. Today I'm focusing on search filters. No blockers on my side.",
        "es": "Ayer terminé el diseño del dashboard. Hoy me enfoco en los filtros de búsqueda. Sin bloqueos de mi lado.",
        "takeaway":
          "'No blockers on my side' cierra tu intervención con seguridad."
      },
      {
        "situation": "En llamada (problemas de audio o interrupción)",
        "context": "Retomando la palabra o pidiendo repetir sin pena.",
        "en": "Sorry, you cut out for a second there—could you repeat the last part?",
        "es": "Perdón, se cortó tu audio un segundo ahí, ¿podrías repetir la última parte?",
        "takeaway":
          "'You cut out' = se te cortó el audio. Mucho mejor que 'I don't listen you'."
      },
      {
        "situation": "Mensaje de seguimiento (Slack / Email)",
        "context": "Recordando algo pendiente sin sonar impaciente.",
        "en": "Hey! Just circling back on the design feedback—let me know if you need anything from me.",
        "es": "¡Hola! Solo retomando el feedback de diseño; avísame si necesitas algo de mi parte.",
        "takeaway":
          "'Just circling back on...' o 'Just following up on...' son amables y efectivos."
      }
    ],
    "quickDrills": [
      {
        "id": "b1w-1",
        "type": "choice",
        "prompt": "Quieres decir 'Tengo una duda sobre el plazo'. ¿Qué eliges?",
        "options": [
          "I have a quick question about the deadline.",
          "I have a doubt about the deadline.",
          "I have a question for knowing the deadline.",
          "I doubt about the deadline."
        ],
        "answer": "I have a quick question about the deadline.",
        "explanation":
          "'Doubt' significa desconfianza. Usa 'question' para pedir aclaración."
      },
      {
        "id": "b1w-2",
        "type": "cloze",
        "prompt": "El audio de tu compañero se entrecortó en Zoom/Meet:",
        "sentence": "Sorry, you ___ for a second—could you say that again?",
        "options": ["cut out", "cut off", "broke up", "turned down"],
        "answer": "cut out",
        "explanation":
          "'You cut out' (o 'you're breaking up') es la expresión estándar para audio entrecortado."
      },
      {
        "id": "b1w-3",
        "type": "choice",
        "prompt": "¿Cómo pides que alguien te explique un proceso paso a paso?",
        "options": [
          "Could you walk me through it?",
          "Could you explain me it?",
          "Could you say me the steps?",
          "Could you pass me through it?"
        ],
        "answer": "Could you walk me through it?",
        "explanation": "'Walk someone through something' = guiar paso a paso."
      },
      {
        "id": "b1w-4",
        "type": "order",
        "prompt": "Ordena la frase para confirmar entendimiento:",
        "options": [
          "Just",
          "to",
          "make",
          "sure",
          "we're",
          "on",
          "the",
          "same",
          "page."
        ],
        "answer": "Just to make sure we're on the same page.",
        "explanation":
          "Expresión clave para resumir acuerdos antes de terminar una reunión."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Question ≠ Doubt · Walk me through ≠ Explain me",
      "mnemonicRule":
        "En trabajo remoto, brevedad + claridad ganan siempre: usa verbos de acción ('wrap up', 'follow up', 'walk through', 'take a look').",
      "visualAnchor":
        "Standup = Yesterday I wrapped up... / Today I'm focusing on... / No blockers on my side.",
      "recallCards": [
        {
          "front":
            "¿Cómo dices 'Se te cortó el audio un segundo' en una llamada?",
          "back": "Sorry, you cut out for a second there."
        },
        {
          "front": "¿Cómo dices '¿Me puedes explicar esto paso a paso?'?",
          "back": "Could you walk me through this?"
        },
        {
          "front": "¿Por qué no debes decir 'I have a doubt'?",
          "back":
            "Porque 'doubt' suena a sospecha/desconfianza; usa 'I have a question'."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "b1w-h1",
          "title": "Tu standup personal de 30 segundos",
          "action":
            "Al empezar a trabajar, di en voz alta en inglés qué hiciste ayer y qué harás hoy.",
          "frequency": "Diario"
        }
      ]
    }
  },
  {
    "slug": "b1-connectors-storytelling",
    "title": "Conectores para contar historias",
    "shortTitle": "Conectores para contar historias",
    "summary":
      "Enlazar una anécdota con actually, anyway, turns out, by the way y on top of that.",
    "level": "B1",
    "order": 14.7,
    "category": "spoken-real",
    "featured": false,
    "estimatedMinutes": 8,
    "labType": "none",
    "realHooks": [
      {
        "en": "Turns out the bug was just a missing semicolon.",
        "es": "Resulta que el error era solo un punto y coma faltante.",
        "highlight": "Turns out",
        "note":
          "'Turns out (that)...' es el conector favorito de los nativos para revelar cómo acabó algo."
      },
      {
        "en": "By the way, did you end up watching that documentary?",
        "es": "Por cierto, ¿terminaste viendo ese documental?",
        "highlight": "By the way"
      },
      {
        "en": "I thought it'd be hard, yet it actually clicked pretty fast.",
        "es": "Pensé que sería difícil, pero en realidad me hizo clic bastante rápido.",
        "highlight": "actually"
      }
    ],
    "spanishTraps": [
      {
        "wrong": "Actually I live in Bogotá (queriendo decir 'actualmente').",
        "right": "Currently / Right now I live in Bogotá.",
        "why":
          "'Actually' significa 'en realidad / de hecho', NO 'actualmente'."
      },
      {
        "wrong": "On the other hand... (sin haber mencionado un primer lado).",
        "right": "That said, ... / Even so, ...",
        "why":
          "Usa 'That said' ('dicho esto') para introducir un matiz o contraste rápido en habla real."
      },
      {
        "wrong":
          "In conclusion, we went home (contando una anécdota a un amigo).",
        "right": "Long story short, we ended up heading home.",
        "why":
          "'In conclusion' es para ensayos académicos; en conversación di 'Long story short' o 'Anyway'."
      }
    ],
    "useCases": [
      {
        "situation": "Contando una anécdota",
        "context": "Resumiendo una historia larga sin aburrir a quien escucha.",
        "en": "Long story short, we missed the bus, and on top of that it started pouring—but somehow we still made it on time.",
        "es": "Para no hacer el cuento largo, perdimos el bus y encima empezó a llover a cántaros, pero de algún modo llegamos a tiempo.",
        "takeaway":
          "'Long story short' + 'on top of that' + 'somehow' dan ritmo nativo inmediato."
      },
      {
        "situation": "Cambiando de tema o volviendo al punto",
        "context": "Cuando te desvías hablando y quieres retomar el hilo.",
        "en": "Anyway, going back to what you were saying—what did you decide?",
        "es": "En fin, volviendo a lo que decías, ¿qué decidiste?",
        "takeaway":
          "'Anyway' es el botón de reinicio más útil del inglés hablado."
      }
    ],
    "quickDrills": [
      {
        "id": "b1cs-1",
        "type": "choice",
        "prompt": "Quieres decir 'Resulta que él ya sabía la respuesta':",
        "options": [
          "Turns out he already knew the answer.",
          "Results that he already knew the answer.",
          "Actually he results knowing the answer.",
          "At the end it resulted he knew."
        ],
        "answer": "Turns out he already knew the answer.",
        "explanation": "'Turns out' (o 'It turns out that') = 'Resulta que...'."
      },
      {
        "id": "b1cs-2",
        "type": "cloze",
        "prompt":
          "Añadiendo un problema extra encima del anterior ('y además / encima'):",
        "sentence": "My flight was delayed, and ___ I lost my charger.",
        "options": [
          "on top of that",
          "in conclusion",
          "actually",
          "by the way"
        ],
        "answer": "on top of that",
        "explanation":
          "'On top of that' suma un punto fuerte adicional (positivo o negativo)."
      },
      {
        "id": "b1cs-3",
        "type": "choice",
        "prompt":
          "Quieres resumir una historia larga en una conversación casual:",
        "options": [
          "Long story short, we fixed it in ten minutes.",
          "In conclusion, we fixed it in ten minutes.",
          "Resuming, we fixed it in ten minutes.",
          "For finish, we fixed it in ten minutes."
        ],
        "answer": "Long story short, we fixed it in ten minutes.",
        "explanation":
          "'Long story short' equivale a 'en resumen / para no alargar el cuento'."
      },
      {
        "id": "b1cs-4",
        "type": "error",
        "prompt":
          "Detecta el falso amigo en: 'Actually, I work as a designer right now.'",
        "options": ["Actually,", "I work", "as a designer", "right now."],
        "answer": "Actually,",
        "explanation":
          "Si quieres decir 'actualmente', usa 'Currently'; 'Actually' corrige o aclara algo ('en realidad')."
      }
    ],
    "neverForget": {
      "mnemonicTitle":
        "Los 5 Motores de Fluidez: Turns out · Anyway · That said · On top of that · By the way",
      "mnemonicRule":
        "Los conectores conversacionales le dan aire a tu cerebro para pensar la siguiente frase sin llenar el silencio con 'ehhh'.",
      "visualAnchor":
        "Cambiar tema = By the way · Volver al punto = Anyway · Revelar final = Turns out · Contrastar suave = That said.",
      "recallCards": [
        {
          "front": "¿Cómo dices 'Para no hacer el cuento largo...'?",
          "back": "Long story short, ..."
        },
        {
          "front": "¿Cómo dices 'Dicho esto...' para introducir un matiz?",
          "back": "That said, ..."
        },
        {
          "front": "¿Cómo dices 'Resulta que...'?",
          "back": "Turns out (that)..."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "b1cs-h1",
          "title": "Cuenta tu día en 3 frases con conectores",
          "action":
            "Usa 'Turns out', 'On top of that' y 'Long story short' para resumir algo que te pasó hoy.",
          "frequency": "Diario"
        }
      ]
    }
  }
]
