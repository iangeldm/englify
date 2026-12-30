import type { ModuleEntry } from "@/features/modules/types"

export const B2_MODULES: ModuleEntry[] = [
  {
    "slug": "b2-colloquial-everyday",
    "title": "Expresiones coloquiales y registro",
    "shortTitle": "Expresiones coloquiales y registro",
    "summary":
      "Usar frases como no worries, fair enough y play it by ear, y distinguir lo formal, lo cotidiano y el slang.",
    "level": "B2",
    "order": 15,
    "category": "colloquial",
    "featured": true,
    "estimatedMinutes": 9,
    "labType": "register-compare",
    "labPreset": "daily",
    "realHooks": [
      {
        "en": "Just a quick heads up—we're gonna wrap up early and call it a day.",
        "es": "Solo un aviso rápido: vamos a cerrar temprano y dejarlo por hoy.",
        "highlight": "heads up · wrap up · call it a day",
        "note":
          "Inglés laboral real, cálido y directo (nada que ver con libros viejos)."
      },
      {
        "en": "Fair enough! Let's play it by ear and see how it goes.",
        "es": "¡Tiene sentido! Vamos improvisando sobre la marcha y vemos cómo sale.",
        "highlight": "Fair enough · play it by ear"
      },
      {
        "en": "You hit the nail on the head—it finally clicked for me.",
        "es": "Diste en el clavo; por fin me hizo clic.",
        "highlight": "hit the nail on the head · clicked"
      }
    ],
    "spanishTraps": [
      {
        "wrong":
          "Traducir expresiones literales del español ('It doesn't pass anything', 'take the hair', 'in the middle of nothing').",
        "right":
          "Usar equivalentes nativos reales ('No worries', 'pull someone's leg', 'in the middle of nowhere').",
        "why":
          "Los modismos casi nunca se traducen palabra por palabra; se reemplazan por su equivalente funcional."
      },
      {
        "wrong":
          "Usar slang de internet ('low-key', 'ghosted', 'no cap') en un correo formal a un cliente.",
        "right":
          "Elegir el registro exacto según contexto: Formal / Natural diario / Callejero.",
        "why":
          "Sonar nativo no es usar slang todo el tiempo, sino calibrar el registro correcto."
      }
    ],
    "useCases": [
      {
        "situation": "Aceptar una negativa",
        "context": "Un compañero no puede cambiarte el turno.",
        "en": "Fair enough. Thanks anyway!",
        "es": "Entiendo, es razonable. ¡Gracias de todos modos!",
        "takeaway":
          "Fair enough acepta la razón del otro, aunque no te convenga."
      },
      {
        "situation": "Avisar con tiempo",
        "context": "El ascensor estará fuera de servicio.",
        "en": "Just a heads up: the elevator won't work tomorrow.",
        "es": "Solo un aviso: mañana no funcionará el ascensor.",
        "takeaway":
          "Heads up sirve en el trabajo y entre amigos. En un documento formal usa Please note that."
      }
    ],
    "quickDrills": [
      {
        "id": "b2c-1",
        "type": "choice",
        "prompt":
          "Quieres avisar con antelación a tu equipo que el horario cambió:",
        "options": [
          "Just a quick heads up...",
          "Just a quick head down...",
          "Just a piece of cake...",
          "Speak of the devil..."
        ],
        "answer": "Just a quick heads up...",
        "explanation":
          "'Heads up' es el aviso previo estándar en inglés laboral y cotidiano."
      },
      {
        "id": "b2c-2",
        "type": "choice",
        "prompt": "¿Qué significa 'Let's play it by ear'?",
        "options": [
          "Decidir sobre la marcha sin plan rígido",
          "Escuchar música con auriculares",
          "Ignorar un consejo",
          "Repetir una palabra de oído"
        ],
        "answer": "Decidir sobre la marcha sin plan rígido",
        "explanation":
          "Significa improvisar y adaptarse según evolucione la situación."
      },
      {
        "id": "b2c-3",
        "type": "choice",
        "prompt":
          "Alguien da una buena razón con la que estás de acuerdo aunque pienses distinto. Respondes:",
        "options": [
          "Fair enough.",
          "Beat around the bush.",
          "Under the weather.",
          "Cut corners."
        ],
        "answer": "Fair enough.",
        "explanation":
          "'Fair enough' valida el punto del otro de forma natural y respetuosa."
      },
      {
        "id": "b2c-4",
        "type": "choice",
        "prompt": "¿Qué significa 'I can't wrap my head around this'?",
        "options": [
          "No logro entender / asimilar esto todavía",
          "Me duele la cabeza",
          "Estoy muy ocupado",
          "No quiero escuchar más"
        ],
        "answer": "No logro entender / asimilar esto todavía",
        "explanation":
          "'Wrap your head around something' = lograr comprender algo complejo."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "1 Intención → 3 Registros (Formal · Diario · Street)",
      "mnemonicRule":
        "Nunca aprendas una expresión coloquial aislada: conéctala siempre con la situación exacta donde la dirías hoy.",
      "visualAnchor":
        "Trabajo casual: heads up, on the same page, touch base, wrap up. Reacciones: no worries, fair enough, makes sense, my bad.",
      "recallCards": [
        {
          "front":
            "Reemplaza 'Let's stop working for today' por un idioma natural",
          "back": "Let's call it a day (o 'call it a night')."
        },
        {
          "front": "¿Qué significa 'Stop beating around the bush'?",
          "back":
            "Deja de irte por las ramas / ve al grano ('cut to the chase')."
        },
        {
          "front":
            "Diferencia de registro entre 'I apologize', 'That's on me' y 'My bad'",
          "back":
            "Formal (disculpa seria) · Natural diario · Casual/amigos para errores pequeños."
        }
      ]
    },
    "dailyPractice": {
      "duration": "4 min/día",
      "habits": [
        {
          "id": "b2c-h1",
          "title": "Adopta 1 expresión coloquial como 'frase del día'",
          "action":
            "Elige una de /dashboard/colloquial (ej. 'fair enough' o 'makes sense') y úsala 3 veces hoy en voz alta o en chat.",
          "frequency": "Diario"
        },
        {
          "id": "b2c-h2",
          "title": "Escala de registro en el Comparador",
          "action":
            "Transforma una frase formal de trabajo en su versión natural nativa usando el comparador abajo.",
          "frequency": "3 veces/semana"
        }
      ]
    }
  },
  {
    "slug": "b2-gerunds-infinitives",
    "title": "Gerundio e infinitivo",
    "shortTitle": "Gerundio e infinitivo",
    "summary":
      "Cuándo usar -ing y cuándo to + verbo, y cómo cambia el sentido con stop, remember, forget, try y regret.",
    "level": "B2",
    "order": 16,
    "category": "core-grammar",
    "featured": false,
    "estimatedMinutes": 8,
    "labType": "none",
    "realHooks": [
      {
        "en": "I stopped translating in my head. vs. I stopped to check the dictionary.",
        "es": "Dejé de traducir en mi cabeza vs. Me detuve para revisar el diccionario.",
        "highlight": "stopped translating / stopped to check",
        "note":
          "stop + -ing = dejar hábito · stop + to = pausar para hacer otra cosa."
      },
      {
        "en": "Remember to review your cards! / I remember learning that phrase.",
        "es": "¡Acuérdate de repasar tus tarjetas! / Recuerdo haber aprendido esa frase.",
        "highlight": "Remember to review / remember learning"
      },
      {
        "en": "Before starting, thank you for helping me.",
        "es": "Antes de empezar, gracias por ayudarme.",
        "highlight": "Before starting / for helping",
        "note":
          "REGLA INFALIBLE: después de CUALQUIER preposición SIEMPRE va '-ing'."
      }
    ],
    "spanishTraps": [
      {
        "wrong": "I enjoy to watch movies. / I avoid to make mistakes.",
        "right": "I enjoy watching movies. / I avoid making mistakes.",
        "why":
          "enjoy, avoid, finish, suggest, mind, keep y admit SIEMPRE piden '-ing'."
      },
      {
        "wrong": "Thanks for help me. / Without study, it's hard.",
        "right": "Thanks for helping me. / Without studying, it's hard.",
        "why":
          "En inglés NUNCA va un verbo base después de preposición (for, without, before, after, by, about, of): siempre '-ing'."
      }
    ],
    "useCases": [
      {
        "situation": "Dar una disculpa por un olvido",
        "context": "No cerraste la puerta.",
        "en": "I'm sorry, I forgot to lock the door.",
        "es": "Perdón, se me olvidó cerrar con llave.",
        "takeaway": "Una tarea pendiente: forget + to."
      },
      {
        "situation": "Proponer una solución",
        "context": "Una app no funciona.",
        "en": "Have you tried restarting it?",
        "es": "¿Has probado a reiniciarla?",
        "takeaway": "Try + -ing = probar un método a ver si funciona."
      }
    ],
    "quickDrills": [
      {
        "id": "b2g-1",
        "type": "cloze",
        "prompt": "Dejar un hábito definitivamente (stop + -ing):",
        "sentence": "She stopped ___ Spanish subtitles last month.",
        "options": ["using", "to use", "use", "used"],
        "answer": "using",
        "explanation":
          "'stop + -ing' significa abandonar una actividad o hábito."
      },
      {
        "id": "b2g-2",
        "type": "cloze",
        "prompt": "Regla de oro tras preposición ('by', 'without', 'for'):",
        "sentence": "You improve fastest by ___ aloud every day.",
        "options": ["speaking", "speak", "to speak", "spoke"],
        "answer": "speaking",
        "explanation":
          "Tras cualquier preposición ('by') el verbo adopta siempre forma '-ing'."
      },
      {
        "id": "b2g-3",
        "type": "choice",
        "prompt": "¿Qué significa 'Try slowing the audio down'?",
        "options": [
          "Experimenta bajando la velocidad del audio a ver si funciona",
          "Haz un gran esfuerzo físico para bajarlo",
          "Olvida bajar el audio",
          "Deja de bajar el audio"
        ],
        "answer":
          "Experimenta bajando la velocidad del audio a ver si funciona",
        "explanation":
          "'try + -ing' = probar una alternativa/experimento; 'try + to' = esforzarse en algo difícil."
      }
    ],
    "neverForget": {
      "mnemonicTitle":
        "-ING = Pasado / Experiencia / Preposición | TO = Futuro / Objetivo",
      "mnemonicRule":
        "En verbos dobles (remember, forget, stop), '-ing' mira hacia atrás o el hábito actual; 'to + verbo' mira hacia adelante (una tarea futura).",
      "visualAnchor":
        "Preposición + Verbo = -ING SIEMPRE (sin excepciones): for helping, before leaving, good at speaking, looking forward to seeing.",
      "recallCards": [
        {
          "front":
            "Diferencia entre 'I forgot to lock the door' y 'I'll never forget meeting you'",
          "back":
            "forgot to = olvidé hacer la tarea | forget -ing = olvidar un recuerdo del pasado."
        },
        {
          "front": "Nombra 5 verbos que SIEMPRE piden '-ing'",
          "back":
            "enjoy, avoid, finish, mind, suggest, keep, consider, recommend."
        },
        {
          "front": "Nombra 5 verbos que SIEMPRE piden 'to + verbo'",
          "back": "decide, plan, promise, hope, refuse, afford, manage, agree."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "b2g-h1",
          "title": "Contraste diario con STOP y TRY",
          "action":
            "Di 2 frases reales: algo que dejaste de hacer ('I stopped + -ing') y un experimento que probarás ('I'll try + -ing').",
          "frequency": "3 veces/semana"
        },
        {
          "id": "b2g-h2",
          "title": "Preposición + -ing automático",
          "action":
            "Al agradecer o explicar cómo haces algo, usa 'Thanks for + -ing' y 'by + -ing'.",
          "frequency": "Diario"
        }
      ]
    }
  },
  {
    "slug": "b2-passive-causative",
    "title": "Pasiva con get y causativos",
    "shortTitle": "Pasiva con get y causativos",
    "summary":
      "Usar la voz pasiva, la pasiva con get, y have o get something done para los servicios que encargas.",
    "level": "B2",
    "order": 17,
    "category": "core-grammar",
    "featured": false,
    "estimatedMinutes": 7,
    "labType": "none",
    "realHooks": [
      {
        "en": "I got my hair cut yesterday.",
        "es": "Me corté el pelo ayer (alguien me lo cortó).",
        "highlight": "got my hair cut",
        "note":
          "Si dices 'I cut my hair', suena a que agarraste las tijeras tú mismo."
      },
      {
        "en": "My phone got stolen on the subway.",
        "es": "Me robaron el teléfono en el metro.",
        "highlight": "got stolen",
        "note":
          "'get + participio' es la pasiva hablada favorita para eventos inesperados."
      },
      {
        "en": "English is spoken all over the world.",
        "es": "El inglés se habla en todo el mundo.",
        "highlight": "is spoken",
        "note":
          "Equivalente natural de nuestro 'se habla / se vende / se dice'."
      }
    ],
    "spanishTraps": [
      {
        "wrong":
          "I cut my hair at the barber. / I repaired my car at the mechanic.",
        "right": "I got my hair cut / I had my car repaired.",
        "why":
          "Cuando pagas o encargas un servicio a otro, usa HAVE/GET + objeto + participio (V3)."
      },
      {
        "wrong": "Here speaks English / It says that...",
        "right": "English is spoken here / It is said that...",
        "why":
          "El 'se impersonal' del español suele pasar a voz pasiva o sujeto 'you/they' en inglés."
      }
    ],
    "useCases": [
      {
        "situation": "Llevar algo a reparar",
        "context": "Cuentas por qué no tienes computador.",
        "en": "I'm getting my laptop fixed. It'll be ready on Friday.",
        "es": "Estoy mandando arreglar mi portátil. Estará listo el viernes.",
        "takeaway": "Get something done es la forma más común al hablar."
      },
      {
        "situation": "Informe de avance",
        "context": "Escribes a un cliente.",
        "en": "The issue has been identified and is being fixed.",
        "es": "El problema ya se identificó y se está corrigiendo.",
        "takeaway": "La pasiva destaca el avance, no a la persona."
      }
    ],
    "quickDrills": [
      {
        "id": "b2p-1",
        "type": "cloze",
        "prompt": "Servicio encargado a un profesional (causativo):",
        "sentence": "I need to get my laptop ___ before Monday.",
        "options": ["fixed", "fix", "fixing", "to fix"],
        "answer": "fixed",
        "explanation":
          "Fórmula causativa: have / get + cosa + participio pasado (V3): 'get my laptop fixed'."
      },
      {
        "id": "b2p-2",
        "type": "cloze",
        "prompt": "Voz pasiva en pasado (no importa quién lo hizo):",
        "sentence": "This app ___ built for fast daily practice.",
        "options": ["was", "is been", "did", "has"],
        "answer": "was",
        "explanation":
          "Pasiva en pasado: was/were + participio pasado ('was built')."
      },
      {
        "id": "b2p-3",
        "type": "choice",
        "prompt":
          "¿Cuál expresa 'Me acaban de aprobar la visa' de manera natural?",
        "options": [
          "My visa just got approved!",
          "I approved my visa!",
          "My visa approved!",
          "It approved my visa!"
        ],
        "answer": "My visa just got approved!",
        "explanation":
          "La pasiva con 'get' ('got approved', 'got promoted', 'got hired') es súper natural al hablar."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Tú NO lo hiciste = GET + Cosa + V3",
      "mnemonicRule":
        "Para servicios (peluquero, mecánico, dentista, fotógrafo): get/have + [objeto] + [participio V3].",
      "visualAnchor":
        "Voz pasiva = BE (en cualquier tiempo) + V3. Versión hablada cotidiana = GET + V3.",
      "recallCards": [
        {
          "front": "Traduce: 'Me van a revisar los dientes mañana.'",
          "back": "I'm getting/having my teeth checked tomorrow."
        },
        {
          "front": "Fórmula universal de la voz pasiva en inglés",
          "back":
            "Sujeto receptor + BE (conjugado en el tiempo deseado) + Participio pasado (V3)."
        },
        {
          "front": "¿Cuándo prefieres 'get + V3' en lugar de 'be + V3'?",
          "back":
            "En conversación para cambios de estado o sucesos inesperados (got hired, got stuck, got stolen, got fixed)."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "b2p-h1",
          "title": "3 servicios recientes con 'got ... done'",
          "action":
            "Piensa en algo que mandaste hacer (corte de pelo, entrega, reparación) y dilo con 'I got my ... + V3'.",
          "frequency": "3 veces/semana"
        },
        {
          "id": "b2p-h2",
          "title": "Reemplaza 'se dice / se hace' por pasiva",
          "action":
            "Practica decir 'How is that pronounced?', 'It's used for...', 'That's called...'.",
          "frequency": "Diario"
        }
      ]
    }
  },
  {
    "slug": "b2-conditionals-3-mixed",
    "title": "Tercer condicional y condicionales mixtos",
    "shortTitle": "Tercer condicional y condicionales mixtos",
    "summary":
      "Imaginar un pasado distinto y sus consecuencias en el presente, con would have, could have y should have.",
    "level": "B2",
    "order": 18,
    "category": "core-grammar",
    "featured": false,
    "estimatedMinutes": 8,
    "labType": "none",
    "realHooks": [
      {
        "en": "If I had known about SRS earlier, I would have learned twice as fast.",
        "es": "Si hubiera sabido sobre SRS antes, habría aprendido el doble de rápido.",
        "highlight": "had known / would have learned",
        "note": "Tercer condicional: pasado irreal → resultado pasado irreal."
      },
      {
        "en": "If I had started five years ago, I'd be completely fluent today.",
        "es": "Si hubiera empezado hace cinco años, hoy sería completamente fluido.",
        "highlight": "had started / I'd be ... today",
        "note": "Condicional mixto: causa en el pasado + efecto en el PRESENTE."
      },
      {
        "en": "I wish I spoke faster. / I wish I hadn't put it off.",
        "es": "Ojalá hablara más rápido. / Ojalá no lo hubiera pospuesto.",
        "highlight": "wish I spoke / wish I hadn't"
      }
    ],
    "spanishTraps": [
      {
        "wrong": "If I would have known, I would have told you.",
        "right": "If I had known (If I'd known), I would have told you.",
        "why":
          "Incluso en pasado irreal, tras 'if' va HAD + participio, nunca 'would have'."
      },
      {
        "wrong":
          "I wish I have more time / I wish I didn't forget it yesterday.",
        "right":
          "I wish I had more time (ahora) / I wish I hadn't forgotten it yesterday (pasado).",
        "why":
          "'Wish' siempre da un paso atrás en el tiempo: deseo sobre hoy → Past Simple; arrepentimiento pasado → Past Perfect."
      }
    ],
    "useCases": [
      {
        "situation": "Lamentar una decisión",
        "context": "Perdieron las entradas.",
        "en": "If we'd bought the tickets earlier, we'd be at the concert right now.",
        "es": "Si hubiéramos comprado las entradas antes, ahora estaríamos en el concierto.",
        "takeaway": "Causa pasada, resultado presente: condicional mixto."
      },
      {
        "situation": "Agradecer",
        "context": "Un colega te ayudó con una entrega.",
        "en": "I couldn't have done it without you.",
        "es": "No lo habría logrado sin ti.",
        "takeaway":
          "El if puede estar escondido: without you = if you hadn't helped."
      }
    ],
    "quickDrills": [
      {
        "id": "b2c3-1",
        "type": "cloze",
        "prompt": "Tercer condicional (pasado → pasado):",
        "sentence":
          "If she ___ listened to the audio, she would have caught the reduction.",
        "options": ["had", "would have", "has", "was"],
        "answer": "had",
        "explanation":
          "Tercer condicional: If + had + participio, ... would have + participio."
      },
      {
        "id": "b2c3-2",
        "type": "cloze",
        "prompt": "Condicional mixto (pasado → consecuencia HOY):",
        "sentence":
          "If I hadn't stayed up late last night, I ___ so tired right now.",
        "options": ["wouldn't be", "wouldn't have been", "won't be", "am not"],
        "answer": "wouldn't be",
        "explanation":
          "'right now' exige consecuencia presente ('wouldn't be'), aunque la causa fuera anoche ('hadn't stayed up')."
      },
      {
        "id": "b2c3-3",
        "type": "cloze",
        "prompt": "Arrepentimiento sobre el pasado con 'I wish':",
        "sentence": "I wish I ___ bought that ticket when it was cheap.",
        "options": ["had", "have", "would", "did"],
        "answer": "had",
        "explanation":
          "Arrepentimiento pasado: I wish + had + participio (equivalente a 'I should have bought')."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Paso Atrás en el Tiempo (Backshift)",
      "mnemonicRule":
        "Wish (hoy) = Past Simple | Wish (ayer) = Past Perfect | Condicional 3 = If had V3 → woulda V3 | Mixto = If had V3 → would V1 (now).",
      "visualAnchor":
        "Al hablar rápido, 'If I'd known, I woulda gone' comprime ambos auxiliares de forma natural.",
      "recallCards": [
        {
          "front": "Traduce: 'Ojalá tuviera más tiempo libre.'",
          "back":
            "I wish I had more free time (o 'If only I had more free time')."
        },
        {
          "front":
            "Traduce: 'Si no hubiera llovido, habríamos ido a la playa.'",
          "back": "If it hadn't rained, we would have gone to the beach."
        },
        {
          "front":
            "¿Cuándo usas condicional mixto en vez del tercer condicional?",
          "back":
            "Cuando una decisión del PASADO afecta tu situación del PRESENTE ('If I had saved money, I'd own a house now')."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "b2c3-h1",
          "title": "Un 'If only...' y un 'Should have...' al final del día",
          "action":
            "Reflexiona en voz alta 1 minuto: 'I shoulda done X' y 'If I had done X, I would be Y right now'.",
          "frequency": "3 veces/semana"
        },
        {
          "id": "b2c3-h2",
          "title": "Shadowing de 'If I'd known...'",
          "action":
            "Practica contraer 'If I had' en 'If I'd' y 'would have' en 'would've / woulda' para sonar fluido.",
          "frequency": "3 veces/semana"
        }
      ]
    }
  },
  {
    "slug": "b2-reported-speech-connectors",
    "title": "Estilo indirecto y conectores de contraste",
    "shortTitle": "Estilo indirecto y conectores de contraste",
    "summary":
      "Contar lo que alguien dijo y unir ideas con although, despite, whereas, however y nevertheless.",
    "level": "B2",
    "order": 19,
    "category": "core-grammar",
    "featured": false,
    "estimatedMinutes": 8,
    "labType": "none",
    "realHooks": [
      {
        "en": "She told me she'd already figured it out.",
        "es": "Me dijo que ya lo había resuelto.",
        "highlight": "told me she'd already",
        "note":
          "'I've figured it out' → paso atrás al pasado → 'she had figured it out'."
      },
      {
        "en": "He asked me if I spoke English and where I lived.",
        "es": "Me preguntó si hablaba inglés y dónde vivía.",
        "highlight": "where I lived",
        "note":
          "En preguntas indirectas NO se invierte el orden ni se usa 'do/did': 'where I lived' (NO 'where did I live')."
      },
      {
        "en": "Although it looked hard, we nailed it; however, practice was key.",
        "es": "Aunque parecía difícil, lo clavamos; sin embargo, la práctica fue clave.",
        "highlight": "Although / however"
      }
    ],
    "spanishTraps": [
      {
        "wrong": "He asked me where did I live. / Tell me what time is it.",
        "right": "He asked me where I lived. / Tell me what time it is.",
        "why":
          "Cualquier pregunta incrustada ('asked me...', 'I don't know...', 'Could you tell me...') usa orden afirmativo: sujeto + verbo."
      },
      {
        "wrong":
          "Despite of the noise, I focused. / Although the rain, we went out.",
        "right":
          "Despite the noise, I focused. / Although it rained, we went out.",
        "why":
          "Although + sujeto+verbo | Despite / In spite of + sustantivo o -ing."
      }
    ],
    "useCases": [
      {
        "situation": "Transmitir un recado",
        "context": "Tu colega no estuvo en la llamada.",
        "en": "The client said they needed more time and that they would call on Monday.",
        "es": "El cliente dijo que necesitaba más tiempo y que llamaría el lunes.",
        "takeaway": "Needed y would: un paso atrás desde need y will."
      },
      {
        "situation": "Matizar una opinión",
        "context": "Evalúas una propuesta.",
        "en": "Although the price is high, the quality is excellent.",
        "es": "Aunque el precio es alto, la calidad es excelente.",
        "takeaway": "Pon al final la idea que quieres que recuerden."
      }
    ],
    "quickDrills": [
      {
        "id": "b2rs-1",
        "type": "cloze",
        "prompt": "Pregunta indirecta (orden afirmativo sin 'do/did'):",
        "sentence": "Could you tell me where ___?",
        "options": [
          "the station is",
          "is the station",
          "does the station is",
          "the station does"
        ],
        "answer": "the station is",
        "explanation":
          "Después de 'Could you tell me' la cláusula va en orden normal Sujeto + Verbo."
      },
      {
        "id": "b2rs-2",
        "type": "cloze",
        "prompt": "Conector seguido de verbo en '-ing' (sin 'of'):",
        "sentence": "___ feeling exhausted, she finished her daily flashcards.",
        "options": ["Despite", "Although", "Despite of", "However"],
        "answer": "Despite",
        "explanation":
          "'Despite' + sustantivo o '-ing' (sin 'of'). 'Although' exigiría 'Although she felt...'."
      },
      {
        "id": "b2rs-3",
        "type": "cloze",
        "prompt": "Contraste directo entre dos hechos paralelos:",
        "sentence":
          "Say focuses on the words, ___ tell focuses on the listener.",
        "options": ["whereas", "despite", "unless", "furthermore"],
        "answer": "whereas",
        "explanation":
          "'Whereas' ('mientras que') es el conector ideal para contrastar dos conceptos en la misma oración."
      }
    ],
    "neverForget": {
      "mnemonicTitle":
        "Pregunta Incrustada = Orden Normal | Although + Verbo / Despite + Cosa",
      "mnemonicRule":
        "En cuanto una pregunta empieza con 'Could you tell me...', 'Do you know...' o 'He asked me...', apaga la inversión.",
      "visualAnchor":
        "Although [Sujeto + Verbo] | Despite [Sustantivo / -ing] | However, [nueva idea de contraste].",
      "recallCards": [
        {
          "front": "Corrige: 'Do you know what time does the store close?'",
          "back": "Do you know what time the store closes?"
        },
        {
          "front":
            "¿Cuál es la diferencia gramatical entre 'although' y 'despite'?",
          "back":
            "although + cláusula (sujeto + verbo) | despite + sustantivo o verbo-ing (nunca 'despite of')."
        },
        {
          "front": "Diferencia entre 'say' y 'tell' en Reported Speech",
          "back":
            "She SAID (that) she was ready | She TOLD ME (that) she was ready."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "b2rs-h1",
          "title": "Reporta una conversación real del día",
          "action":
            "Resume algo que alguien te dijo hoy usando 'He/She told me that...' y 'He/She asked me if...'.",
          "frequency": "3 veces/semana"
        },
        {
          "id": "b2rs-h2",
          "title": "Mejora tus 'but' y 'and'",
          "action":
            "En tus notas o resúmenes reemplaza un 'but' por 'however / whereas / although' y un 'and' por 'furthermore / plus'.",
          "frequency": "Diario"
        }
      ]
    }
  },
  {
    "slug": "b2-false-friends-collocations",
    "title": "Falsos amigos y colocaciones",
    "shortTitle": "Falsos amigos y colocaciones",
    "summary":
      "Palabras engañosas como actually, realize, sensible y assist, y combinaciones naturales como heavy rain.",
    "level": "B2",
    "order": 20,
    "category": "colloquial",
    "featured": true,
    "estimatedMinutes": 8,
    "labType": "none",
    "realHooks": [
      {
        "en": "Actually, I didn't realize how sensible that plan was.",
        "es": "En realidad, no me había dado cuenta de lo sensato que era ese plan.",
        "highlight": "Actually · realize · sensible",
        "note":
          "Tres falsos amigos en una frase: ninguno significa lo que parece en español."
      },
      {
        "en": "Don't worry if you make a mistake—just do your best.",
        "es": "No te preocupes si cometes un error; solo haz tu mejor esfuerzo.",
        "highlight": "make a mistake · do your best"
      },
      {
        "en": "Can I borrow your charger? I'll give it back in an hour.",
        "es": "¿Me prestas (puedo tomar prestado) tu cargador? Te lo devuelvo en una hora.",
        "highlight": "borrow",
        "note": "BORROW = recibir prestado · LEND = dar prestado."
      }
    ],
    "spanishTraps": [
      {
        "wrong": "Actually I live in Medellin and I assist to university.",
        "right": "Currently I live in Medellin and I attend university.",
        "why":
          "actually = en realidad | currently = actualmente | assist = ayudar | attend = asistir."
      },
      {
        "wrong":
          "I took a decision to do a party and buy books at the library.",
        "right":
          "I made a decision to throw a party and buy books at the bookstore.",
        "why":
          "Colocaciones fijas: MAKE a decision, THROW/HAVE a party, BOOKSTORE (comprar) vs LIBRARY (biblioteca)."
      },
      {
        "wrong": "Can you borrow me ten dollars? / It was a strong rain.",
        "right": "Can you lend me ten dollars? / It was heavy rain.",
        "why": "'Borrow me' no existe; lluvia fuerte es 'heavy rain'."
      }
    ],
    "useCases": [
      {
        "situation": "Aclarar un malentendido",
        "context": "Creen que estás de vacaciones.",
        "en": "Actually, I'm currently working on a new project.",
        "es": "En realidad, ahora estoy trabajando en un proyecto nuevo.",
        "takeaway": "Actually corrige; currently habla del momento."
      },
      {
        "situation": "Avisar de un cambio",
        "context": "Se mueve una reunión.",
        "en": "I'll let you know if they make a decision today.",
        "es": "Te aviso si toman una decisión hoy.",
        "takeaway": "Avisar = let know. Tomar una decisión = make a decision."
      }
    ],
    "quickDrills": [
      {
        "id": "b2ff-1",
        "type": "cloze",
        "prompt": "Quiere decir 'actualmente' (NO 'en realidad'):",
        "sentence": "___, I'm focusing on B2 listening and phrasal verbs.",
        "options": ["Currently", "Actually", "Eventually", "Sensibly"],
        "answer": "Currently",
        "explanation":
          "'Currently' = actualmente; 'Actually' = en realidad / de hecho."
      },
      {
        "id": "b2ff-2",
        "type": "cloze",
        "prompt": "Diferencia entre pedir prestado (recibir) y prestar (dar):",
        "sentence": "Could you ___ me your notes? I forgot mine.",
        "options": ["lend", "borrow", "loaned", "rent"],
        "answer": "lend",
        "explanation":
          "Si el sujeto ('you') DA prestado → LEND ('lend me'). Si el sujeto ('I') RECIBE → BORROW ('Can I borrow...?')."
      },
      {
        "id": "b2ff-3",
        "type": "choice",
        "prompt": "¿Qué grupo de colocaciones con MAKE es 100% correcto?",
        "options": [
          "make a mistake · make progress · make a decision · make sense",
          "make homework · make exercise · make a favor · make business",
          "make the dishes · make a job · make yoga · make nothing",
          "make a sport · make housework · make research · make good"
        ],
        "answer":
          "make a mistake · make progress · make a decision · make sense",
        "explanation":
          "Tareas/deberes/deporte/investigación van con DO; resultados/decisiones/errores/planes van con MAKE."
      },
      {
        "id": "b2ff-4",
        "type": "choice",
        "prompt":
          "Traduce: 'Estuvo muy divertido el minijuego' (disfrutable, no necesariamente chistoso):",
        "options": [
          "The minigame was really fun!",
          "The minigame was really funny!",
          "The minigame made me funny!",
          "The minigame was embarrassed!"
        ],
        "answer": "The minigame was really fun!",
        "explanation":
          "FUN = divertido/disfrutable | FUNNY = gracioso (da risa)."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Lista Negra de los 8 Falsos Amigos + Regla Make/Do",
      "mnemonicRule":
        "Make = creas algo nuevo (decisión, error, progreso, ruido). Do = ejecutas una tarea (homework, exercise, a favor, research).",
      "visualAnchor":
        "Borrow = ven hacia mí (recibir). Lend = va hacia ti (dar).",
      "recallCards": [
        {
          "front":
            "Traduce correctamente: actually, realize, sensible, eventually",
          "back":
            "en realidad · darse cuenta · sensato · finalmente (con el tiempo)."
        },
        {
          "front":
            "Traduce correctamente: library, assist, pretend, embarrassed",
          "back": "biblioteca · ayudar · fingir · avergonzado."
        },
        {
          "front":
            "¿MAKE o DO? ___ progress, ___ research, ___ a decision, ___ me a favor",
          "back":
            "MAKE progress · DO research · MAKE a decision · DO me a favor."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "b2ff-h1",
          "title": "Detector de traducción literal",
          "action":
            "Cada vez que vayas a decir 'make/do' o una palabra muy parecida al español ('actualmente', 'realizar'), pausa 1 segundo y valida en /dashboard/dictionary.",
          "frequency": "Diario"
        },
        {
          "id": "b2ff-h2",
          "title": "Guarda tus 5 falsos amigos favoritos en SRS",
          "action":
            "Filtra por 'Falsos Amigos' en el diccionario y agrégalos a tu mazo personal.",
          "frequency": "1 vez/semana"
        }
      ]
    }
  },
  {
    "slug": "b2-polite-softening-requests",
    "title": "Cortesía: suavizar peticiones y desacuerdos",
    "shortTitle": "Cortesía: suavizar peticiones y desacuerdos",
    "summary":
      "Pedir favores, dar opiniones sobre un trabajo y discrepar con would you mind y I was wondering if.",
    "level": "B2",
    "order": 20.3,
    "category": "colloquial",
    "featured": true,
    "estimatedMinutes": 9,
    "labType": "register-compare",
    "labPreset": "work-casual",
    "realHooks": [
      {
        "en": "Would you mind taking a look at this before lunch?",
        "es": "¿Te importaría echarle un vistazo a esto antes del almuerzo?",
        "highlight": "Would you mind + -ing",
        "note":
          "'Mind' siempre va seguido de gerundio (-ing), y responder 'Not at all!' significa 'Sí, con gusto'."
      },
      {
        "en": "I was wondering if we could push the call back 15 minutes.",
        "es": "Me preguntaba si podríamos mover la llamada 15 minutos más tarde.",
        "highlight": "I was wondering if"
      },
      {
        "en": "I see where you're coming from, though I think we might want to test it first.",
        "es": "Entiendo tu punto, aunque creo que tal vez convenga probarlo primero.",
        "highlight": "I see where you're coming from"
      }
    ],
    "spanishTraps": [
      {
        "wrong": "Would you mind to send me the file?",
        "right": "Would you mind sending me the file?",
        "why": "Después de 'mind' SIEMPRE va verbo en -ing, nunca 'to + verbo'."
      },
      {
        "wrong": "You are wrong about that.",
        "right": "I see your point, though I'd look at it a bit differently.",
        "why":
          "Decir 'You are wrong' en un entorno angloparlante suena hostil. Valida primero, matiza después."
      },
      {
        "wrong": "Yes, I mind (queriendo decir 'Sí, claro, te ayudo').",
        "right": "Not at all! / Sure, happy to.",
        "why":
          "'Would you mind...?' pregunta literalmente '¿Te molestaría?'. Por eso 'Not at all' = 'Para nada, con gusto'."
      }
    ],
    "useCases": [
      {
        "situation": "Pidiendo un favor a un compañero",
        "context": "Solicitando ayuda sin interrumpir bruscamente.",
        "en": "Hey, whenever you have a spare minute, would you mind reviewing this pull request?",
        "es": "Hola, cuando tengas un minuto libre, ¿te importaría revisar este pull request?",
        "takeaway":
          "Añadir 'whenever you have a spare minute' quita presión y genera buena disposición."
      },
      {
        "situation": "Discrepando en una decisión técnica",
        "context": "Proponiendo una alternativa con respeto y firmeza.",
        "en": "That makes sense, though I'm slightly concerned about load times. What if we cache it first?",
        "es": "Eso tiene sentido, aunque me preocupa un poco el tiempo de carga. ¿Y si lo cacheamos primero?",
        "takeaway":
          "Validar + 'though' + 'What if we...' convierte un choque en colaboración."
      }
    ],
    "quickDrills": [
      {
        "id": "b2p-1",
        "type": "cloze",
        "prompt": "Completa la petición educada con la forma verbal correcta:",
        "sentence": "Would you mind ___ the window? It's getting warm.",
        "options": ["opening", "to open", "open", "opened"],
        "answer": "opening",
        "explanation":
          "'Would you mind' exige gerundio (-ing) obligatoriamente."
      },
      {
        "id": "b2p-2",
        "type": "choice",
        "prompt":
          "Alguien te pregunta 'Would you mind helping me?' y quieres decirle que sí, con gusto:",
        "options": [
          "Not at all, happy to!",
          "Yes, I mind a lot.",
          "Yes, I do mind.",
          "Of course I mind."
        ],
        "answer": "Not at all, happy to!",
        "explanation": "'Not at all' significa 'No me molesta en absoluto'."
      },
      {
        "id": "b2p-3",
        "type": "choice",
        "prompt":
          "¿Qué frase suaviza mejor una petición importante usando el pasado de cortesía?",
        "options": [
          "I was wondering if you could share the notes.",
          "I wonder you share the notes.",
          "Share me the notes, please.",
          "You must share the notes with me."
        ],
        "answer": "I was wondering if you could share the notes.",
        "explanation":
          "El pasado continuo ('I was wondering') + 'could' crea distancia cortés en inglés."
      },
      {
        "id": "b2p-4",
        "type": "order",
        "prompt": "Ordena la respuesta para validar antes de proponer:",
        "options": ["I", "see", "where", "you're", "coming", "from."],
        "answer": "I see where you're coming from.",
        "explanation":
          "Expresión B2/C1 indispensable para debates constructivos."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Escalera de Suavidad: Pasado = Cortesía",
      "mnemonicRule":
        "En inglés, usar tiempos pasados (could, would, was wondering, wanted to check) NO habla del pasado: añade distancia respetuosa.",
      "visualAnchor":
        "Directo (Can you...) → Educado (Could you...) → Muy cortés (Would you mind -ing / I was wondering if...).",
      "recallCards": [
        {
          "front": "¿Qué verbo sigue siempre a 'Would you mind...'?",
          "back":
            "Gerundio (-ing): Would you mind sending / checking / waiting..."
        },
        {
          "front": "¿Cómo respondes que sí a 'Would you mind helping me?'?",
          "back": "Not at all! / Of course not, happy to."
        },
        {
          "front": "¿Cómo dices 'Entiendo de dónde viene tu punto'?",
          "back": "I see where you're coming from."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "b2p-h1",
          "title": "Reescribe 2 mensajes con suavizadores",
          "action":
            "Toma dos peticiones directas del día y conviértelas a 'Would you mind -ing?' y 'I was wondering if...'.",
          "frequency": "Diario"
        }
      ]
    }
  },
  {
    "slug": "b2-phrasal-verbs-work-tech",
    "title": "Phrasal verbs de trabajo y tecnología",
    "shortTitle": "Phrasal verbs de trabajo y tecnología",
    "summary":
      "Verbos frecuentes en equipos y reuniones: follow up, wrap up, push back, narrow down, roll out e iron out.",
    "level": "B2",
    "order": 20.7,
    "category": "phrasal-particles",
    "featured": true,
    "estimatedMinutes": 9,
    "labType": "particles-3d",
    "realHooks": [
      {
        "en": "Let's wrap up this sprint and roll out the update tomorrow.",
        "es": "Cerremos este sprint y despleguemos la actualización mañana.",
        "highlight": "wrap up ... roll out",
        "note": "'Wrap up' = concluir; 'roll out' = lanzar progresivamente."
      },
      {
        "en": "We need to narrow down the options and iron out a few edge cases.",
        "es": "Necesitamos reducir las opciones y pulir algunos casos borde.",
        "highlight": "narrow down ... iron out"
      },
      {
        "en": "I'll push back on that deadline—it's not realistic right now.",
        "es": "Voy a cuestionar/renegociar esa fecha límite; no es realista ahora mismo.",
        "highlight": "push back on"
      }
    ],
    "spanishTraps": [
      {
        "wrong": "We need to reduce the list of candidates.",
        "right": "We need to narrow down the list of candidates.",
        "why":
          "'Narrow down' (estrechar hacia abajo) es mucho más preciso y natural para filtrar opciones."
      },
      {
        "wrong": "I will make a follow up tomorrow.",
        "right": "I'll follow up tomorrow.",
        "why":
          "'Follow up' ya es verbo (separado en dos palabras); como sustantivo lleva guion ('a follow-up')."
      },
      {
        "wrong": "Let's finish the meeting now.",
        "right": "Let's wrap up here.",
        "why": "'Wrap up' suena fluido y colaborativo, como 'cerremos aquí'."
      }
    ],
    "useCases": [
      {
        "situation": "Lanzamiento de producto",
        "context": "Coordinando despliegue gradual y corrección de detalles.",
        "en": "We're rolling out the new design to 20% of users while we iron out the last mobile quirks.",
        "es": "Estamos desplegando el nuevo diseño al 20% de usuarios mientras pulimos los últimos detalles en móvil.",
        "takeaway":
          "'Roll out' + 'iron out' describen el ciclo exacto de lanzamiento y pulido."
      },
      {
        "situation": "Negociando alcance o tiempos",
        "context":
          "Diciendo que no a un cambio de último minuto con profesionalismo.",
        "en": "I'm going to push back on adding new features this week so we don't fall behind.",
        "es": "Voy a frenar/cuestionar añadir funciones nuevas esta semana para no atrasarnos.",
        "takeaway":
          "'Push back on' = oponerse constructivamente; 'fall behind' = atrasarse."
      }
    ],
    "quickDrills": [
      {
        "id": "b2pv-1",
        "type": "choice",
        "prompt":
          "¿Qué phrasal verb significa 'pulir pequeños detalles o resolver fricciones'?",
        "options": ["iron out", "break down", "call off", "give in"],
        "answer": "iron out",
        "explanation":
          "Metáfora de planchar ('iron') arrugas ('out'): dejar algo liso y sin fallas."
      },
      {
        "id": "b2pv-2",
        "type": "cloze",
        "prompt": "Filtrando 10 ideas hasta quedarte solo con las 2 mejores:",
        "sentence": "Let's ___ the options to our top two.",
        "options": ["narrow down", "wrap up", "roll out", "carry on"],
        "answer": "narrow down",
        "explanation":
          "'Narrow down' = reducir una lista filtrando hasta lo esencial."
      },
      {
        "id": "b2pv-3",
        "type": "choice",
        "prompt":
          "El cliente pide algo imposible en 2 días y decides cuestionar el plazo:",
        "options": [
          "We should push back on that timeline.",
          "We should pull back that timeline.",
          "We should turn back that timeline.",
          "We should fall behind that timeline."
        ],
        "answer": "We should push back on that timeline.",
        "explanation":
          "'Push back on [algo]' = resistir o renegociar una exigencia."
      },
      {
        "id": "b2pv-4",
        "type": "order",
        "prompt": "Ordena el cierre profesional de una llamada:",
        "options": [
          "Let's",
          "wrap",
          "up",
          "and",
          "follow",
          "up",
          "by",
          "email."
        ],
        "answer": "Let's wrap up and follow up by email.",
        "explanation":
          "Dos de los phrasal verbs laborales de mayor frecuencia en el mundo angloparlante."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Imagen física = Significado laboral",
      "mnemonicRule":
        "Todos los phrasal verbs profesionales son metáforas físicas: wrap up (envolver), roll out (desenrollar alfombra), iron out (planchar arrugas), narrow down (embudo), push back (empujar atrás).",
      "visualAnchor":
        "Embudo = narrow down · Plancha = iron out · Alfombra = roll out · Envolver = wrap up.",
      "recallCards": [
        {
          "front": "¿Cómo dices 'desplegar/lanzar gradualmente' una función?",
          "back": "Roll out (We're rolling it out next week)."
        },
        {
          "front": "¿Cómo dices 'pulir los últimos detalles/problemas'?",
          "back": "Iron out (Let's iron out the details)."
        },
        {
          "front": "¿Cómo dices 'cuestionar/renegociar un plazo o idea'?",
          "back": "Push back on (I'll push back on that deadline)."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "b2pv-h1",
          "title": "Usa 2 phrasal verbs en tus notas de trabajo",
          "action":
            "Anota una tarea pendiente usando 'follow up', 'iron out', 'wrap up' o 'narrow down'.",
          "frequency": "Diario"
        }
      ]
    }
  }
]
