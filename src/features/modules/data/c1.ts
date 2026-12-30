import type { ModuleEntry } from "@/features/modules/types"

export const C1_MODULES: ModuleEntry[] = [
  {
    "slug": "c1-connected-speech",
    "title": "Enlace de sonidos y ritmo al hablar",
    "shortTitle": "Enlace de sonidos y ritmo al hablar",
    "summary":
      "Cómo se unen las palabras al hablar rápido: linking, flap T, pérdida de T y D, y acento de la frase.",
    "level": "C1",
    "order": 21,
    "category": "pronunciation",
    "featured": false,
    "estimatedMinutes": 9,
    "labType": "reduction-morph",
    "labPreset": "connected",
    "realHooks": [
      {
        "en": "Pick it up → pi-ki-dup · Check it out → che-ki-dout",
        "es": "Consonante final + vocal inicial se pegan en un solo flujo continuo.",
        "highlight": "pi-ki-dup · che-ki-dout",
        "note":
          "No son 3 palabras separadas por silencio; suenan como una palabra larga."
      },
      {
        "en": "Better water, a little later → be[r]er wa[r]er, a li[r]le la[r]er",
        "es": "Flap T americano: /t/ entre vocales vibra como una 'r' suave del español ('caro').",
        "highlight": "Better water"
      },
      {
        "en": "Next day → nex-day · Must be → mus-be · Tell them → tell 'em",
        "es": "Elisión: cuando chocan 3 consonantes, la /t/ o /d/ del medio desaparece.",
        "highlight": "Next day / Must be"
      }
    ],
    "spanishTraps": [
      {
        "wrong":
          "Pronunciar cada palabra con pausas secas ('Pick. It. Up. Right. Now.').",
        "right":
          "Enlazar consonante final con vocal siguiente ('Pi-ki-dup righ-now').",
        "why":
          "El inglés hablado fluye en grupos de pensamiento (thought groups), no palabra a palabra."
      },
      {
        "wrong":
          "Dar el mismo peso a palabras funcionales (of, to, for, and, at) que a palabras de contenido.",
        "right":
          "Acentuar sustantivos/verbos clave y comprimir 'to→tə', 'for→fər', 'and→ən'.",
        "why":
          "El contraste entre sílabas fuertes y débiles es lo que vuelve comprensible tu inglés."
      }
    ],
    "useCases": [
      {
        "situation": "Una llamada rápida",
        "context": "Oyes algo como «whaddaya wanna do».",
        "en": "What do you want to do tonight?",
        "es": "¿Qué quieres hacer esta noche?",
        "takeaway": "Ocho sílabas caben en tres golpes: WHAT, DO, toNIGHT."
      },
      {
        "situation": "Pedir algo en un café",
        "context": "Quieres sonar fluido.",
        "en": "Can I get a cup of tea?",
        "es": "¿Me da una taza de té?",
        "takeaway": "Une las palabras: ca-nai ge-ta cu-pa tea."
      }
    ],
    "quickDrills": [
      {
        "id": "c1cs-1",
        "type": "choice",
        "prompt":
          "¿Cómo enlaza un hablante nativo 'Turn it off' en conversación normal?",
        "options": [
          "Tur-ni-doff (consonante + vocal + flap T)",
          "Turn [pausa] it [pausa] off",
          "Tur-nit-of",
          "Torn-it-off"
        ],
        "answer": "Tur-ni-doff (consonante + vocal + flap T)",
        "explanation":
          "La /n/ salta a 'it' y la /t/ entre vocales se suaviza a flap T (/ɾ/) pegándose a 'off'."
      },
      {
        "id": "c1cs-2",
        "type": "choice",
        "prompt":
          "¿Qué ocurre con la /t/ en 'next week' o 'most people' en habla rápida?",
        "options": [
          "Suele elidirse (desaparecer) para facilitar el choque de consonantes",
          "Se pronuncia doblemente fuerte",
          "Se convierte en /s/",
          "Se convierte en una sílaba extra"
        ],
        "answer":
          "Suele elidirse (desaparecer) para facilitar el choque de consonantes",
        "explanation":
          "La elisión de /t/ y /d/ entre consonantes ('nex week', 'mos people') hace el habla fluida."
      },
      {
        "id": "c1cs-3",
        "type": "choice",
        "prompt":
          "¿En qué palabras ocurre el Flap T (/ɾ/, similar a 'r' suave en 'pero') en inglés americano?",
        "options": [
          "water, better, city, bottle, get it",
          "time, table, top, ten",
          "stop, stay, star",
          "cat, hat, sit (antes de pausa)"
        ],
        "answer": "water, better, city, bottle, get it",
        "explanation":
          "El Flap T ocurre cuando /t/ o /d/ está entre dos vocales y la segunda vocal NO lleva acento fuerte."
      }
    ],
    "neverForget": {
      "mnemonicTitle":
        "C+V Pega · T Entre Vocales Vibra · Palabras Puente Susurran",
      "mnemonicRule":
        "Consonante + Vocal = se unen | t entre vocales = r suave (US) | to, of, for, and = susurro schwa.",
      "visualAnchor":
        "Sentence Stress: solo 2 o 3 palabras llevan foco musical; el resto surfea rápido entre ellas.",
      "recallCards": [
        {
          "front":
            "Pronuncia enlazado: 'check it out', 'figure it out', 'pick it up'",
          "back": "che-ki-dout · fi-gyə-ri-dout · pi-ki-dup."
        },
        {
          "front": "¿Qué es el 'Contrastive Stress'?",
          "back":
            "Cambiar el significado moviendo el énfasis: 'I didn't say HE stole it' vs 'I didn't say he STOLE it'."
        },
        {
          "front": "¿Cómo se reducen 'and', 'for' y 'or' en habla rápida?",
          "back":
            "'rock 'n' roll' (/ən/) · 'fər you' (/fər/) · 'coffee ər tea' (/ər/)."
        }
      ]
    },
    "dailyPractice": {
      "duration": "5 min/día",
      "habits": [
        {
          "id": "c1cs-h1",
          "title": "Shadowing de 60 segundos a 0.75x → 1.0x",
          "action":
            "Elige 3 frases del Reduction Decoder, escúchalas lento para notar los enlaces y luego repítelas a velocidad real.",
          "frequency": "Diario"
        },
        {
          "id": "c1cs-h2",
          "title": "Práctica de enlaces con phrasal verbs",
          "action":
            "Di 5 phrasal verbs con 'it' enlazados sin cortar el aire: 'turn-it-on, put-it-off, write-it-down, pick-it-up, wrap-it-up'.",
          "frequency": "Diario"
        }
      ]
    }
  },
  {
    "slug": "c1-inversion-cleft-modals",
    "title": "Inversión, oraciones hendidas y deducción en pasado",
    "shortTitle": "Inversión, oraciones hendidas y deducción en pasado",
    "summary":
      "Dar énfasis con not only did y what matters is, y deducir sobre el pasado con must have y can't have.",
    "level": "C1",
    "order": 22,
    "category": "core-grammar",
    "featured": false,
    "estimatedMinutes": 9,
    "labType": "none",
    "realHooks": [
      {
        "en": "Not only did she master phrasal verbs, but she also nailed the accent.",
        "es": "No solo dominó los phrasal verbs, sino que también clavó el acento.",
        "highlight": "Not only did she master",
        "note":
          "Adverbio negativo al inicio → orden de pregunta (auxiliar + sujeto)."
      },
      {
        "en": "What really makes the difference is daily active recall.",
        "es": "Lo que de verdad marca la diferencia es la recuperación activa diaria.",
        "highlight": "What really makes ... is",
        "note":
          "Cleft sentence ('oración hendida') para enfocar el foco en una idea clave."
      },
      {
        "en": "He can't have forgotten—he must have left his phone at home.",
        "es": "Es imposible que se le haya olvidado; seguro dejó el teléfono en casa.",
        "highlight": "can't have / must have"
      }
    ],
    "spanishTraps": [
      {
        "wrong": "Not only she passed, but she got top marks.",
        "right": "Not only did she pass, but she also got top marks.",
        "why":
          "Tras 'Not only', 'Never', 'Rarely', 'Seldom', 'Little', 'Under no circumstances' al principio de frase, SIEMPRE invierte auxiliar + sujeto."
      },
      {
        "wrong": "He mustn't have arrived yet (para deducción imposible).",
        "right": "He can't have arrived yet.",
        "why":
          "Para deducir que algo es IMPOSIBLE en pasado se usa 'can't have + V3', jamás 'mustn't have'."
      }
    ],
    "useCases": [
      {
        "situation": "Abrir una charla",
        "context": "Quieres captar la atención.",
        "en": "What most people don't realize is how much sleep affects memory.",
        "es": "Lo que la mayoría no sabe es cuánto influye el sueño en la memoria.",
        "takeaway": "La oración hendida crea expectativa antes del dato."
      },
      {
        "situation": "Buscar una explicación",
        "context": "Falta un paquete.",
        "en": "They must have delivered it to the wrong address.",
        "es": "Deben de haberlo entregado en la dirección equivocada.",
        "takeaway": "Must have + participio: deducción sobre algo ya ocurrido."
      }
    ],
    "quickDrills": [
      {
        "id": "c1i-1",
        "type": "cloze",
        "prompt": "Inversión negativa tras 'Never' al inicio:",
        "sentence": "Never ___ such a clear explanation of English particles.",
        "options": ["have I heard", "I have heard", "I heard", "did I heard"],
        "answer": "have I heard",
        "explanation":
          "Inicio negativo ('Never') exige inversión auxiliar + sujeto: 'Never have I heard...'."
      },
      {
        "id": "c1i-2",
        "type": "cloze",
        "prompt": "Deducción de imposibilidad en el pasado:",
        "sentence":
          "You ___ seen Tom in Paris yesterday—he was right here with me!",
        "options": [
          "can't have",
          "mustn't have",
          "shouldn't have",
          "might have"
        ],
        "answer": "can't have",
        "explanation":
          "'can't have + V3' expresa certeza de que algo NO pudo haber pasado."
      },
      {
        "id": "c1i-3",
        "type": "order",
        "prompt": "Arma una Cleft Sentence con 'What...' para dar énfasis:",
        "options": ["What", "I", "need", "is", "more", "practice"],
        "answer": "What I need is more practice",
        "explanation":
          "'What + sujeto + verbo + is + foco' destaca con elegancia el elemento clave."
      }
    ],
    "neverForget": {
      "mnemonicTitle":
        "Inicio Negativo = Orden de Pregunta | Deducción Imposible = Can't Have",
      "mnemonicRule":
        "Arrancar con Never / Seldom / Not only / Little → invierte como pregunta. Certeza positiva = must have | Certeza negativa = can't have.",
      "visualAnchor":
        "Cleft Sentence = reflector de teatro: 'What matters is [FOCO]' / 'It was [FOCO] that...'.",
      "recallCards": [
        {
          "front": "Reescribe con inversión: 'I had rarely felt so confident.'",
          "back": "Rarely had I felt so confident."
        },
        {
          "front":
            "Diferencia entre 'must have', 'might have', 'can't have' y 'should have'",
          "back":
            "seguro pasó · quizá pasó · imposible que pasara · debió haber pasado (crítica/arrepentimiento)."
        },
        {
          "front":
            "Enfatiza 'the audio' usando una cleft sentence: 'The audio helped me most.'",
          "back":
            "It was the audio that helped me most / What helped me most was the audio."
        }
      ]
    },
    "dailyPractice": {
      "duration": "4 min/día",
      "habits": [
        {
          "id": "c1i-h1",
          "title": "Usa 'What I love / What matters is...' en opiniones",
          "action":
            "Formula una opinión diaria empezando con 'What really helps me is...'.",
          "frequency": "Diario"
        },
        {
          "id": "c1i-h2",
          "title": "Deduce situaciones cotidianas con modales pasados",
          "action":
            "Cuando alguien no responda o llegue tarde piensa: 'They must have been busy / They might have missed the bus'.",
          "frequency": "3 veces/semana"
        }
      ]
    }
  },
  {
    "slug": "c1-persuasion-debate-idioms",
    "title": "Argumentación y debate",
    "shortTitle": "Argumentación y debate",
    "summary":
      "Construir un argumento, anticipar objeciones, conceder un punto y discrepar con precisión.",
    "level": "C1",
    "order": 22.5,
    "category": "colloquial",
    "featured": false,
    "estimatedMinutes": 10,
    "labType": "none",
    "realHooks": [
      {
        "en": "Granted, the migration takes time, but it pays off in maintainability.",
        "es": "De acuerdo, la migración toma tiempo, pero se compensa en mantenibilidad.",
        "highlight": "Granted, ... pays off",
        "note":
          "'Granted,' concede un punto válido al instante antes de dar tu argumento principal."
      },
      {
        "en": "That's a fair point; however, it overlooks the long-term cost.",
        "es": "Es un punto válido; sin embargo, pasa por alto el costo a largo plazo.",
        "highlight": "overlooks"
      },
      {
        "en": "At the end of the day, clarity beats cleverness every single time.",
        "es": "Al final del día, la claridad le gana a lo ingenioso siempre.",
        "highlight": "clarity beats cleverness"
      }
    ],
    "spanishTraps": [
      {
        "wrong": "I am not agree with your point.",
        "right": "I don't quite agree with that / I see it differently.",
        "why":
          "'Agree' es verbo, NO adjetivo: nunca digas 'I am agree' ni 'I am not agree'."
      },
      {
        "wrong": "This depends of the context.",
        "right": "This hinges on / depends on the context.",
        "why":
          "'Depend' siempre va con 'on'. En nivel C1, 'hinge on' significa 'depender críticamente de'."
      },
      {
        "wrong":
          "On the contrary, I think... (cuando solo estás agregando otra perspectiva).",
        "right": "Conversely, ... / By contrast, ...",
        "why":
          "'On the contrary' refuta una negación previa; para contrastar ideas usa 'Conversely' o 'By contrast'."
      }
    ],
    "useCases": [
      {
        "situation": "Presentación de arquitectura o negocio",
        "context":
          "Anticipando la principal objeción antes de que te la hagan.",
        "en": "Granted, this approach requires a bit more upfront effort. That said, it cuts our debugging time in half.",
        "es": "De acuerdo, este enfoque requiere algo más de esfuerzo inicial. Dicho esto, reduce a la mitad nuestro tiempo de depuración.",
        "takeaway":
          "Conceder la objeción primero ('Granted, ...') multiplica tu credibilidad."
      },
      {
        "situation": "Debate o conversación profunda",
        "context": "Matizando una afirmación demasiado absoluta.",
        "en": "I'm not saying we should scrap it entirely—I'm just suggesting we weigh the trade-offs carefully.",
        "es": "No digo que debamos desecharlo por completo; solo sugiero evaluar bien las compensaciones.",
        "takeaway":
          "'Weigh the trade-offs' = evaluar pros y contras con precisión ejecutiva."
      }
    ],
    "quickDrills": [
      {
        "id": "c1p-1",
        "type": "choice",
        "prompt":
          "Quieres conceder un punto válido antes de contraargumentar en nivel C1:",
        "options": [
          "Granted, it's slower at first, yet it scales far better.",
          "Agreedly, it's slower at first, yet it scales far better.",
          "I am agree it's slower, yet it scales far better.",
          "True that it's slower, despite it scales far better."
        ],
        "answer": "Granted, it's slower at first, yet it scales far better.",
        "explanation":
          "'Granted, ...' es la forma concisa y elegante de conceder un argumento."
      },
      {
        "id": "c1p-2",
        "type": "cloze",
        "prompt":
          "Elige el verbo C1 que significa 'pasar por alto / ignorar sin querer':",
        "sentence": "That proposal looks great, but it ___ a major edge case.",
        "options": ["overlooks", "oversees", "overcomes", "overtakes"],
        "answer": "overlooks",
        "explanation":
          "'Overlook' = pasar por alto; 'oversee' = supervisar; 'overcome' = superar."
      },
      {
        "id": "c1p-3",
        "type": "choice",
        "prompt": "¿Qué expresión significa 'depender críticamente de'?",
        "options": ["hinge on", "hang in", "lean over", "depend of"],
        "answer": "hinge on",
        "explanation":
          "Metáfora de bisagra ('hinge'): todo gira y depende de ese punto."
      },
      {
        "id": "c1p-4",
        "type": "order",
        "prompt": "Ordena el argumento sobre evaluar compensaciones:",
        "options": [
          "We",
          "need",
          "to",
          "weigh",
          "the",
          "trade-offs",
          "carefully."
        ],
        "answer": "We need to weigh the trade-offs carefully.",
        "explanation": "Colocación natural C1: 'weigh the trade-offs'."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Estructura C1: Concede → Pivota → Cierra",
      "mnemonicRule":
        "Un argumento persuasivo en inglés sigue 3 pasos: 1) Granted / Fair point (concedes) → 2) That said / Yet (pivotas) → 3) Ultimately / It pays off (cierras con impacto).",
      "visualAnchor":
        "Overlook (pasar por alto) ≠ Oversee (supervisar) · Hinge on (depender como bisagra) · Weigh trade-offs (sopesar pros/contras).",
      "recallCards": [
        {
          "front": "¿Cuál es la diferencia entre 'overlook' y 'oversee'?",
          "back": "Overlook = pasar por alto; Oversee = supervisar."
        },
        {
          "front": "¿Cómo dices 'Se compensa a largo plazo'?",
          "back": "It pays off in the long run."
        },
        {
          "front":
            "¿Cómo dices 'Todo depende críticamente de esto' en nivel C1?",
          "back": "Everything hinges on this."
        }
      ]
    },
    "dailyPractice": {
      "duration": "4 min/día",
      "habits": [
        {
          "id": "c1p-h1",
          "title": "Argumento de 30 segundos con 'Granted...'",
          "action":
            "Elige una decisión técnica o personal y defiéndela en voz alta usando 'Granted', 'That said' y 'pays off'.",
          "frequency": "Diario"
        }
      ]
    }
  }
]
