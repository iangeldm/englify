import type { ModuleEntry } from "@/features/modules/types"

export const A2_MODULES: ModuleEntry[] = [
  {
    "slug": "a2-past-regular-irregular",
    "title": "Pasado simple: verbos regulares e irregulares",
    "shortTitle": "Pasado simple: verbos regulares e irregulares",
    "summary":
      "Contar lo que ya pasó. Incluye las tres pronunciaciones de -ed y los irregulares agrupados por patrones.",
    "level": "A2",
    "order": 5,
    "category": "verbs",
    "featured": true,
    "estimatedMinutes": 9,
    "labType": "none",
    "realHooks": [
      {
        "en": "I worked late, called a friend, and decided to rest.",
        "es": "Trabajé tarde, llamé a un amigo y decidí descansar.",
        "highlight": "worked (/t/) · called (/d/) · decided (/ɪd/)",
        "note": "Los 3 sonidos reales de '-ed' en una sola frase."
      },
      {
        "en": "She bought a book, thought about it, and brought it to class.",
        "es": "Compró un libro, lo pensó y lo trajo a clase.",
        "highlight": "bought · thought · brought",
        "note": "Familia fonética ABB (-ought): aprendes uno y recuerdas seis."
      },
      {
        "en": "Did you go yesterday? — No, I didn't go.",
        "es": "¿Fuiste ayer? — No, no fui.",
        "highlight": "Did you go / didn't go",
        "note": "Con 'did / didn't', el verbo vuelve a su forma base."
      }
    ],
    "spanishTraps": [
      {
        "wrong":
          "Pronunciar 'worked' como 'wor-ked' (2 sílabas) o 'watched' como 'wat-ched'",
        "right": "Decir /wɜːrkt/ y /wɑːtʃt/ en UNA sola sílaba",
        "why":
          "Solo agregas sílaba extra /ɪd/ cuando el verbo termina en sonido /t/ o /d/ (wanted, needed, decided)."
      },
      {
        "wrong": "Did you went to the party? / I didn't saw him.",
        "right": "Did you go to the party? / I didn't see him.",
        "why":
          "'Did' ya marca el pasado; nunca pongas el verbo principal en pasado otra vez."
      }
    ],
    "useCases": [
      {
        "situation": "Contar el fin de semana",
        "context": "Un colega pregunta qué hiciste.",
        "en": "I went to the beach and stayed with some friends.",
        "es": "Fui a la playa y me quedé con unos amigos.",
        "takeaway":
          "Mezcla irregulares (went) y regulares (stayed) en el mismo relato."
      },
      {
        "situation": "Explicar un olvido",
        "context": "No llevaste un documento.",
        "en": "Sorry, I didn't bring it. I left it at home.",
        "es": "Perdón, no lo traje. Lo dejé en casa.",
        "takeaway": "Didn't + bring, en forma base. En afirmativo: left."
      }
    ],
    "quickDrills": [
      {
        "id": "a2v-1",
        "type": "choice",
        "prompt":
          "¿Cuál de estos verbos regulares SÍ añade una sílaba extra /ɪd/ en pasado?",
        "options": ["decided", "worked", "played", "watched"],
        "answer": "decided",
        "explanation":
          "'decide' termina en sonido /d/, por eso 'decided' suena /dɪˈsaɪdɪd/. Los demás no añaden sílaba."
      },
      {
        "id": "a2v-2",
        "type": "cloze",
        "prompt":
          "Completa la familia fonética i → a → u (sing → sang → sung):",
        "sentence": "Yesterday I ___ two liters of water.",
        "options": ["drank", "drunk", "drinked", "drinking"],
        "answer": "drank",
        "explanation": "drink → drank (pasado) → drunk (participio)."
      },
      {
        "id": "a2v-3",
        "type": "error",
        "prompt": "Detecta el error clásico con auxiliar pasado:",
        "sentence": "I didn't knew that 'read' changes sound in the past.",
        "options": ["didn't", "knew", "changes", "past"],
        "answer": "knew",
        "explanation":
          "Después de 'didn't' siempre va la forma base: 'I didn't know'."
      },
      {
        "id": "a2v-4",
        "type": "cloze",
        "prompt": "Familia ABB (-ought / -aught):",
        "sentence": "That podcast ___ me real everyday idioms.",
        "options": ["taught", "teached", "thought", "tought"],
        "answer": "taught",
        "explanation": "teach → taught → taught (suena igual que 'caught')."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Regla T/D para '-ed' + Familias de Irregulares",
      "mnemonicRule":
        "¿Termina en sonido T o D? → suena /ɪd/ (wanted, needed). En todo lo demás, NUNCA añadas sílaba.",
      "visualAnchor":
        "Agrupa irregulares por música: cut-cut-cut | buy-bought-bought | sing-sang-sung | speak-spoke-spoken.",
      "recallCards": [
        {
          "front": "¿Cómo suenan los pasados de: watch, clean, start?",
          "back":
            "watched (/t/, 1 sílaba) · cleaned (/d/, 1 sílaba) · started (/ɪd/, 2 sílabas)."
        },
        {
          "front": "Di las 3 formas de: bring, buy, catch, teach",
          "back": "brought, bought, caught, taught (todas riman con /ɔːt/)."
        },
        {
          "front": "Di las 3 formas de: begin, drink, sing, swim",
          "back":
            "began/begun, drank/drunk, sang/sung, swam/swum (patrón i-a-u)."
        }
      ]
    },
    "dailyPractice": {
      "duration": "4 min/día",
      "habits": [
        {
          "id": "a2v-h1",
          "title": "Resumen de ayer en 3 verbos",
          "action":
            "Cada mañana di 3 cosas que hiciste ayer mezclando 2 irregulares y 1 regular sin añadir sílaba al '-ed'.",
          "frequency": "Diario"
        },
        {
          "id": "a2v-h2",
          "title": "Ronda de 60 segundos en /dashboard/verbs",
          "action":
            "Abre el Speed Conjugator y entrena una familia fonética por día hasta lograr 100%.",
          "frequency": "Diario"
        }
      ]
    }
  },
  {
    "slug": "a2-future-forms",
    "title": "Futuro: will, going to y presente continuo",
    "shortTitle": "Futuro: will, going to y presente continuo",
    "summary":
      "Elegir la forma correcta para decisiones, planes, predicciones, citas y horarios.",
    "level": "A2",
    "order": 6,
    "category": "tenses",
    "featured": false,
    "estimatedMinutes": 7,
    "labType": "tense-timeline",
    "labPreset": "future",
    "realHooks": [
      {
        "en": "Someone's at the door. — I'll get it!",
        "es": "Alguien está en la puerta. — ¡Yo abro!",
        "highlight": "I'll get it",
        "note": "Decisión espontánea en el instante = WILL ('ll)."
      },
      {
        "en": "I'm gonna finish this module before lunch.",
        "es": "Voy a terminar este módulo antes del almuerzo.",
        "highlight": "I'm gonna finish",
        "note": "Plan ya decidido en tu cabeza = BE GOING TO."
      },
      {
        "en": "I'm meeting Sarah at 7 PM tonight.",
        "es": "Me veo con Sarah hoy a las 7 PM.",
        "highlight": "I'm meeting",
        "note": "Cita confirmada en agenda con fecha/hora = Present Continuous."
      }
    ],
    "spanishTraps": [
      {
        "wrong":
          "I will meet my friend tonight (cuando ya estaba acordado ayer).",
        "right":
          "I'm meeting my friend tonight / I'm going to meet my friend tonight.",
        "why":
          "En inglés 'will' casi NO se usa para planes previos; suena a decisión tomada justo en ese segundo."
      },
      {
        "wrong": "The flight is going to leave at 6:15 AM (horario fijo).",
        "right": "The flight leaves at 6:15 AM.",
        "why":
          "Horarios oficiales (vuelos, trenes, clases, eventos) usan Present Simple."
      }
    ],
    "useCases": [
      {
        "situation": "Ofrecer ayuda",
        "context": "Alguien carga varias cajas.",
        "en": "Those look heavy. I'll help you.",
        "es": "Parecen pesadas. Te ayudo.",
        "takeaway":
          "Decisión en el momento: will. En español usamos el presente."
      },
      {
        "situation": "Confirmar un plan",
        "context": "Preguntan por tu viernes.",
        "en": "I'm having dinner with my parents on Friday, but I'm free on Saturday.",
        "es": "El viernes ceno con mis padres, pero el sábado estoy libre.",
        "takeaway": "Un plan con fecha y personas va en presente continuo."
      }
    ],
    "quickDrills": [
      {
        "id": "a2f-1",
        "type": "cloze",
        "prompt": "Ofrecimiento instantáneo (lo decides en este segundo):",
        "sentence": "That bag looks heavy—I ___ carry it for you.",
        "options": ["'ll", "am going to", "carry", "am carrying"],
        "answer": "'ll",
        "explanation":
          "Ofrecimientos, promesas y decisiones espontáneas usan WILL ('ll)."
      },
      {
        "id": "a2f-2",
        "type": "cloze",
        "prompt": "Cita confirmada en tu calendario:",
        "sentence": "I ___ the dentist tomorrow at 10 AM.",
        "options": ["am seeing", "will see", "see", "saw"],
        "answer": "am seeing",
        "explanation":
          "Citas fijas con otras personas/lugares usan Present Continuous con naturalidad."
      },
      {
        "id": "a2f-3",
        "type": "cloze",
        "prompt": "Evidencia visible en el presente (nubes negras):",
        "sentence": "Look at those dark clouds—it ___ rain!",
        "options": ["is going to", "will", "rains", "is rained"],
        "answer": "is going to",
        "explanation":
          "Predicciones basadas en evidencia visible ahora mismo usan 'be going to'."
      }
    ],
    "neverForget": {
      "mnemonicTitle":
        "Semáforo del Futuro (Espontáneo · Plan · Agenda · Horario)",
      "mnemonicRule":
        "En el instante = 'll | Plan en mente = going to | En tu agenda = -ing | Horario oficial = Present Simple.",
      "visualAnchor":
        "Si ya existe en tu calendario con hora, usa '-ing' (I'm flying Friday). Si lo decides ahora, usa ''ll'.",
      "recallCards": [
        {
          "front": "¿Qué futuro usas al prometer 'Te llamo luego'?",
          "back": "WILL: 'I'll call you later' (promesa/decisión espontánea)."
        },
        {
          "front": "¿Qué futuro usas para 'El tren sale a las 8:30'?",
          "back":
            "Present Simple: 'The train leaves at 8:30' (horario oficial)."
        },
        {
          "front":
            "¿Cuál suena más natural para un plan ya decidido: 'I will study tonight' o 'I'm going to study tonight'?",
          "back":
            "'I'm going to study tonight' (o hablado: 'I'm gonna study tonight')."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "a2f-h1",
          "title": "Tu agenda del día en 3 futuros",
          "action":
            "Di 1 plan tuyo ('I'm gonna...'), 1 cita ('I'm meeting/having...') y 1 horario ('Work starts at...').",
          "frequency": "Diario"
        },
        {
          "id": "a2f-h2",
          "title": "Usa 'I'll...' en micro-decisiones",
          "action":
            "Cuando decidas tomar agua o pausar, dilo en inglés: 'I'll grab some water'.",
          "frequency": "Diario"
        }
      ]
    }
  },
  {
    "slug": "a2-spoken-reductions",
    "title": "Reducciones al hablar: gonna, wanna, gotta",
    "shortTitle": "Reducciones al hablar: gonna, wanna, gotta",
    "summary":
      "Entender las formas cortas del inglés hablado, como gonna, wanna, kinda y dunno, y saber cuándo evitarlas.",
    "level": "A2",
    "order": 7,
    "category": "spoken-real",
    "featured": true,
    "estimatedMinutes": 9,
    "labType": "reduction-morph",
    "labPreset": "core",
    "realHooks": [
      {
        "en": "I'm gonna hafta lemme check—I dunno yet.",
        "es": "Voy a tener que revisar; todavía no sé.",
        "highlight": "gonna · hafta · lemme · dunno",
        "note":
          "Escrito formal: 'I am going to have to let myself check—I do not know yet.'"
      },
      {
        "en": "Do you wanna grab lunch? I gotta head out by two.",
        "es": "¿Quieres almorzar? Me tengo que ir antes de las dos.",
        "highlight": "wanna · gotta"
      },
      {
        "en": "Whatcha doing? Didja hear what happened?",
        "es": "¿Qué estás haciendo? ¿Escuchaste lo que pasó?",
        "highlight": "Whatcha · Didja",
        "note": "Fusión fonética natural: /t/ + /j/ = /tʃ/ y /d/ + /j/ = /dʒ/."
      }
    ],
    "spanishTraps": [
      {
        "wrong": "I'm gonna the gym / She wanna come.",
        "right":
          "I'm going to the gym (o 'I'm gonna go to the gym') / She wants to come.",
        "why":
          "'Gonna' SOLO va antes de un VERBO base. 'Wanna' NO se usa en 3.ª persona ('he/she wants to')."
      },
      {
        "wrong":
          "Escribir 'should of', 'could of', 'would of' porque suena 'shoulda'.",
        "right": "Escribir siempre 'should have' o 'should've'.",
        "why":
          "'Shoulda/coulda/woulda' es la reducción hablada de 'have', nunca de 'of'."
      },
      {
        "wrong":
          "Usar 'gonna', 'dunno' o 'ain't' en correos formales o entrevistas escritas.",
        "right":
          "Hablarlos con naturalidad, pero escribir siempre la forma estándar ('going to', 'don't know').",
        "why":
          "Son reducciones fonéticas del habla (y chat casual), no ortografía profesional."
      }
    ],
    "useCases": [
      {
        "situation": "Hacer planes con amigos",
        "context": "Un mensaje de voz informal.",
        "en": "I'm gonna grab some food. You wanna come?",
        "es": "Voy a comer algo. ¿Quieres venir?",
        "takeaway": "En la pregunta informal, do desaparece: You wanna...?"
      },
      {
        "situation": "Entender a un compañero",
        "context": "Oyes una respuesta rápida.",
        "en": "I dunno, I gotta check with my boss.",
        "es": "No sé, tengo que consultarlo con mi jefa.",
        "takeaway":
          "Reconócelas al oír. En un correo formal escribe I don't know y I have to."
      }
    ],
    "quickDrills": [
      {
        "id": "a2r-1",
        "type": "error",
        "prompt": "Encuentra por qué esta frase con 'gonna' es incorrecta:",
        "sentence": "I'm gonna the supermarket in five minutes.",
        "options": ["I'm", "gonna", "the", "five"],
        "answer": "gonna",
        "explanation":
          "Falta el verbo después de 'gonna': 'I'm gonna GO to the supermarket' o 'I'm going to the supermarket'."
      },
      {
        "id": "a2r-2",
        "type": "choice",
        "prompt": "¿Qué significa exactamente 'I shoulda told ya'?",
        "options": [
          "I should have told you",
          "I should of told you",
          "I shall tell you",
          "I showed you"
        ],
        "answer": "I should have told you",
        "explanation": "'shoulda' = 'should have', y 'ya' = 'you'."
      },
      {
        "id": "a2r-3",
        "type": "cloze",
        "prompt": "Reducción hablada natural para 'let me':",
        "sentence": "___ think about it for a second.",
        "options": ["Lemme", "Gimme", "Dunno", "Outta"],
        "answer": "Lemme",
        "explanation":
          "'let me' se fusiona al hablar en 'lemme' (/ˈlemi/), igual que 'give me' en 'gimme'."
      },
      {
        "id": "a2r-4",
        "type": "choice",
        "prompt": "¿Cuál de estas frases con 'wanna' es INCORRECTA?",
        "options": [
          "He wanna learn English fast.",
          "Do you wanna practice?",
          "I wanna sound natural.",
          "They wanna try the 3D lab."
        ],
        "answer": "He wanna learn English fast.",
        "explanation":
          "Con he/she/it el verbo lleva '-s': 'He wants to learn' (no existe 'he wanna')."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "La Regla del Verbo + El Filtro Escrito",
      "mnemonicRule":
        "gonna/wanna/gotta SIEMPRE piden un verbo detrás; háblalos libremente, pero en formal escribe la forma completa.",
      "visualAnchor":
        "Las palabras cortas (to, of, have, you) se encogen en un suspiro /ə/ (schwa): going to → gonna | out of → outta | should have → shoulda.",
      "recallCards": [
        {
          "front": "Decodifica: gonna, wanna, gotta, kinda, dunno",
          "back": "going to · want to · (have) got to · kind of · don't know."
        },
        {
          "front": "Decodifica: lemme, gimme, outta, whatcha, didja",
          "back": "let me · give me · out of · what are you · did you."
        },
        {
          "front": "¿Por qué 'I'm gonna Madrid' está mal?",
          "back":
            "Porque 'Madrid' es un sustantivo/lugar, no un verbo. Debe ser 'I'm going to Madrid' o 'I'm gonna go to Madrid'."
        }
      ]
    },
    "dailyPractice": {
      "duration": "4 min/día",
      "habits": [
        {
          "id": "a2r-h1",
          "title": "Transformación Textbook → Street",
          "action":
            "Abre el laboratorio de abajo y repite 5 frases alternando versión formal y versión hablada natural.",
          "frequency": "Diario"
        },
        {
          "id": "a2r-h2",
          "title": "Caza de reducciones en series/YouTube",
          "action":
            "Pon 2 minutos de un video nativo y cuenta cuántas veces oyes 'gonna', 'wanna', 'kinda' o 'didja'.",
          "frequency": "3 veces/semana"
        }
      ]
    }
  },
  {
    "slug": "a2-phrasal-verbs-logic",
    "title": "Phrasal verbs: up, down, in, out, on, off",
    "shortTitle": "Phrasal verbs: up, down, in, out, on, off",
    "summary":
      "Qué idea aporta cada partícula en verbos como pick up, give up, take off, break down y figure out.",
    "level": "A2",
    "order": 8,
    "category": "phrasal-particles",
    "featured": true,
    "estimatedMinutes": 10,
    "labType": "particles-3d",
    "labPreset": "particles",
    "realHooks": [
      {
        "en": "Pick up your phone, turn off the noise, and figure out the pattern.",
        "es": "Recoge tu teléfono, apaga el ruido y descifra el patrón.",
        "highlight": "Pick up · turn off · figure out",
        "note": "UP = recoger/subir · OFF = desconectar · OUT = sacar a la luz."
      },
      {
        "en": "Don't give up—everything will work out in the end.",
        "es": "No te rindas; todo va a salir bien al final.",
        "highlight": "give up · work out"
      },
      {
        "en": "We had to call off the picnic, so let's wrap up early.",
        "es": "Tuvimos que cancelar el picnic, así que cerremos temprano.",
        "highlight": "call off · wrap up",
        "note": "OFF = cancelar/separar · UP = completar/cerrar."
      }
    ],
    "spanishTraps": [
      {
        "wrong":
          "Intentar memorizar 200 phrasal verbs en orden alfabético sin entender la partícula.",
        "right":
          "Aprender primero los 6 vectores de partículas (UP, DOWN, ON, OFF, IN, OUT) y agrupar ejemplos.",
        "why":
          "Más del 70% de los phrasal verbs siguen metáforas espaciales predecibles."
      },
      {
        "wrong":
          "Confundir 'take of' con 'take off' o 'turn of' con 'turn off'.",
        "right":
          "Usar siempre doble F ('off') para desconexión/separación/quitarse.",
        "why":
          "'of' (/əv/) es pertenencia; 'off' (/ɔːf/) es separación o apagado."
      }
    ],
    "useCases": [
      {
        "situation": "Levantar el ánimo",
        "context": "Un amigo quiere abandonar un curso.",
        "en": "Don't give up now. You're almost done!",
        "es": "No te rindas ahora. ¡Ya casi terminas!",
        "takeaway": "Give up no lleva objeto si se entiende qué abandona."
      },
      {
        "situation": "Un problema en la carretera",
        "context": "Llamas porque vas tarde.",
        "en": "My car broke down, but I'll figure something out.",
        "es": "Se me dañó el carro, pero algo se me ocurrirá.",
        "takeaway":
          "Break down = dejar de funcionar. Figure out = encontrar la solución."
      }
    ],
    "quickDrills": [
      {
        "id": "a2pv-1",
        "type": "cloze",
        "prompt": "Completa la partícula de 'completar / terminar del todo':",
        "sentence": "Let's wrap ___ the meeting in five minutes.",
        "options": ["up", "off", "in", "down"],
        "answer": "up",
        "explanation":
          "UP significa muy a menudo 'completar hasta el final' (wrap up, eat up, finish up, clean up)."
      },
      {
        "id": "a2pv-2",
        "type": "cloze",
        "prompt":
          "Completa la partícula de 'separación / quitarse / despegar':",
        "sentence": "Take ___ your shoes before walking on the rug.",
        "options": ["off", "of", "on", "up"],
        "answer": "off",
        "explanation":
          "OFF expresa despegarse o separarse de una superficie (take off, turn off, call off)."
      },
      {
        "id": "a2pv-3",
        "type": "cloze",
        "prompt":
          "Completa la partícula de 'bajar intensidad / anotar / reducir':",
        "sentence": "Calm ___ and write ___ the main idea.",
        "options": ["down / down", "up / down", "off / in", "out / up"],
        "answer": "down / down",
        "explanation":
          "DOWN reduce energía (calm down, slow down) y fija información en papel (write down, note down)."
      },
      {
        "id": "a2pv-4",
        "type": "cloze",
        "prompt":
          "Completa la partícula de 'resolver / sacar a la luz / vaciar':",
        "sentence": "I finally figured ___ how English particles work!",
        "options": ["out", "on", "off", "in"],
        "answer": "out",
        "explanation":
          "OUT trae lo oculto a la luz (figure out, find out, point out) o vacía hasta cero (run out of)."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Los 6 Vectores Maestros de Partículas",
      "mnemonicRule":
        "UP = subir/completar | DOWN = bajar/anotar | ON = encender/seguir | OFF = apagar/separar | IN = entrar/ceder | OUT = resolver/agotar.",
      "visualAnchor":
        "Imagina una caja 3D y un interruptor: ON/OFF encienden o cortan; UP/DOWN suben o bajan; IN/OUT meten o sacan a la luz.",
      "recallCards": [
        {
          "front": "¿Qué dos ideas centrales comunica la partícula UP?",
          "back":
            "1) Subir/aparecer (pick up, show up, get up) y 2) Completar del todo (eat up, wrap up, give up)."
        },
        {
          "front":
            "¿Qué comunica la partícula OFF en take off, call off, put off, turn off?",
          "back": "Separación, desconexión o cancelación/aplazamiento."
        },
        {
          "front": "¿Por qué 'figure out', 'find out' y 'run out of' usan OUT?",
          "back":
            "OUT significa sacar lo oculto a la luz (descubrir/resolver) o vaciar un contenedor hasta cero."
        }
      ]
    },
    "dailyPractice": {
      "duration": "5 min/día",
      "habits": [
        {
          "id": "a2pv-h1",
          "title": "Narra 4 acciones físicas con partículas",
          "action":
            "Hoy di en voz alta al hacerlo: 'turn on the light', 'pick up my keys', 'take off my jacket', 'write it down'.",
          "frequency": "Diario"
        },
        {
          "id": "a2pv-h2",
          "title": "Ronda de 60s en el Particle Lab",
          "action":
            "Entra a /dashboard/phrasal-verbs y explora un verbo base por día (pick, take, give, get, turn, put).",
          "frequency": "Diario"
        }
      ]
    }
  },
  {
    "slug": "a2-comparatives-superlatives",
    "title": "Comparativos y superlativos",
    "shortTitle": "Comparativos y superlativos",
    "summary":
      "Comparar personas, lugares y precios con -er, more, the most y as... as, y graduar con way better o a bit faster.",
    "level": "A2",
    "order": 8.2,
    "category": "core-grammar",
    "featured": false,
    "estimatedMinutes": 8,
    "labType": "none",
    "realHooks": [
      {
        "en": "This version is way faster than the old one.",
        "es": "Esta versión es muchísimo más rápida que la anterior.",
        "highlight": "way faster",
        "note":
          "'Way + comparativo' es la forma más natural de decir 'mucho más...' en inglés hablado."
      },
      {
        "en": "It's not as hard as it looks.",
        "es": "No es tan difícil como parece.",
        "highlight": "not as hard as"
      },
      {
        "en": "The earlier we start, the sooner we'll finish.",
        "es": "Entre más temprano empecemos, más pronto terminaremos.",
        "highlight": "The earlier..., the sooner..."
      }
    ],
    "spanishTraps": [
      {
        "wrong": "She is more tall than me.",
        "right": "She is taller than me.",
        "why": "Adjetivos cortos de 1 sílaba añaden '-er', no 'more'."
      },
      {
        "wrong": "This phone is more better.",
        "right": "This phone is much better / way better.",
        "why":
          "'Better' ya significa 'más bueno'. Para intensificar usa 'much', 'way' o 'a lot', nunca 'more'."
      },
      {
        "wrong": "He is the most fast runner.",
        "right": "He is the fastest runner.",
        "why": "En superlativo corto usamos 'the + adjetivo-est'."
      }
    ],
    "useCases": [
      {
        "situation": "Eligiendo herramientas",
        "context": "Comparando dos opciones en el trabajo o en compras.",
        "en": "Option A is a bit cheaper, but Option B is way more reliable in the long run.",
        "es": "La opción A es un poco más barata, pero la B es mucho más confiable a largo plazo.",
        "takeaway":
          "Combina suavizadores ('a bit') y potenciadores ('way') para sonar preciso."
      },
      {
        "situation": "Hablando de idiomas o hábitos",
        "context": "Motivando o describiendo progreso real.",
        "en": "Listening gets much easier the more you expose yourself to real conversations.",
        "es": "Escuchar se vuelve mucho más fácil entre más te expones a conversaciones reales.",
        "takeaway":
          "'Gets + comparativo' expresa cambio progresivo ('se vuelve más...')."
      }
    ],
    "quickDrills": [
      {
        "id": "a2c-1",
        "type": "choice",
        "prompt": "Elige la forma 100% natural para 'mucho mejor':",
        "options": ["way better", "more better", "very better", "most better"],
        "answer": "way better",
        "explanation":
          "'Better' no acepta 'more' ni 'very'. Usa 'much better', 'a lot better' o 'way better'."
      },
      {
        "id": "a2c-2",
        "type": "cloze",
        "prompt": "Completa la comparación de igualdad negativa:",
        "sentence": "Today isn't ___ cold ___ yesterday.",
        "options": ["as ... as", "more ... than", "so ... than", "the ... as"],
        "answer": "as ... as",
        "explanation":
          "La estructura 'not as + adjetivo + as' equivale a 'no tan ... como'."
      },
      {
        "id": "a2c-3",
        "type": "choice",
        "prompt":
          "¿Cuál es el comparativo correcto de 'busy' (2 sílabas terminado en -y)?",
        "options": ["busier", "more busy", "busyer", "most busy"],
        "answer": "busier",
        "explanation":
          "Los adjetivos terminados en consonante + 'y' cambian 'y' por 'ier' (busy → busier, easy → easier)."
      },
      {
        "id": "a2c-4",
        "type": "order",
        "prompt": "Ordena la frase proporcional:",
        "options": [
          "The",
          "more",
          "you",
          "practice,",
          "the",
          "easier",
          "it",
          "gets."
        ],
        "answer": "The more you practice, the easier it gets.",
        "explanation":
          "'The + comparativo..., the + comparativo...' = 'Entre más..., más...'."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Corto pega '-er/-est' · Largo pide 'more/most'",
      "mnemonicRule":
        "1 sílaba o terminados en -y llevan '-er / -est' (faster, easier). 2+ sílabas llevan 'more / most' (more useful, most comfortable). Intensifica con 'way / much / a bit'.",
      "visualAnchor":
        "Escala de fuerza: a bit better (un poco) → much better (mucho) → way better (muchísimo, hablado).",
      "recallCards": [
        {
          "front": "¿Cómo dices 'No es tan caro como pensaba'?",
          "back": "It's not as expensive as I thought."
        },
        {
          "front": "Corrige: 'This app is more easy and more good.'",
          "back": "This app is easier and better."
        },
        {
          "front": "¿Cómo dices 'Entre más lees, más rápido aprendes'?",
          "back": "The more you read, the faster you learn."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "a2c-h1",
          "title": "Compara 2 cosas frente a ti",
          "action":
            "Di 2 frases comparando objetos o apps de tu escritorio usando 'way', 'a bit' y 'not as...as'.",
          "frequency": "Diario"
        }
      ]
    }
  },
  {
    "slug": "a2-daily-survival-travel",
    "title": "Viajes y situaciones cotidianas",
    "shortTitle": "Viajes y situaciones cotidianas",
    "summary":
      "Frases para pedir en un café, moverte por una ciudad, pedir favores y conversar un poco.",
    "level": "A2",
    "order": 8.6,
    "category": "spoken-real",
    "featured": true,
    "estimatedMinutes": 8,
    "labType": "none",
    "realHooks": [
      {
        "en": "Could I get an iced coffee to go, please?",
        "es": "¿Me das un café frío para llevar, por favor?",
        "highlight": "Could I get ... to go",
        "note": "Mucho más natural y amable que 'Give me a coffee'."
      },
      {
        "en": "I'm just browsing, thanks!",
        "es": "Solo estoy mirando, ¡gracias!",
        "highlight": "just browsing"
      },
      {
        "en": "Could you point me toward the nearest subway station?",
        "es": "¿Me podrías indicar hacia dónde queda la estación de metro más cercana?",
        "highlight": "point me toward"
      }
    ],
    "spanishTraps": [
      {
        "wrong": "Give me a water and the bill.",
        "right": "Could I get a water and the check, please?",
        "why":
          "'Give me' suena brusco u orden militar en inglés. Usa 'Could I get...' o 'Can I have...'."
      },
      {
        "wrong": "I want to take a coffee.",
        "right": "I'd like to grab a coffee.",
        "why":
          "Para bebidas y comidas se usa 'have' o 'grab', nunca 'take' (take = tomar medicina o transporte)."
      },
      {
        "wrong": "Can I pay with card?",
        "right": "Do you take card? / Can I pay by card?",
        "why":
          "'Do you take card?' es la pregunta exacta y breve que usan en tiendas y restaurantes."
      }
    ],
    "useCases": [
      {
        "situation": "En un restaurante",
        "context": "Pidiendo comida, una modificación y la cuenta.",
        "en": "I'll have the chicken wrap, no onions, please. And whenever you get a chance, could we get the check?",
        "es": "Voy a pedir el wrap de pollo, sin cebolla por favor. Y cuando puedas, ¿nos traes la cuenta?",
        "takeaway":
          "'I'll have...' es la fórmula número 1 al pedir comida (decisión en el momento)."
      },
      {
        "situation": "En el aeropuerto o hotel",
        "context": "Haciendo check-in o preguntando por un cambio.",
        "en": "Hi, I have a reservation under Angel. Is it possible to get a quiet room on a higher floor?",
        "es": "Hola, tengo una reserva a nombre de Angel. ¿Sería posible una habitación tranquila en un piso alto?",
        "takeaway": "'Under [nombre]' significa 'a nombre de...'."
      },
      {
        "situation": "Small talk espontáneo",
        "context": "Conversación breve con un vecino, barista o compañero.",
        "en": "How's your week going so far? Pretty busy, huh?",
        "es": "¿Cómo va tu semana hasta ahora? Bastante movida, ¿no?",
        "takeaway":
          "'So far' ('hasta ahora') hace que cualquier pregunta suene cercana y fluida."
      }
    ],
    "quickDrills": [
      {
        "id": "a2s-1",
        "type": "choice",
        "prompt":
          "Estás en una cafetería y quieres pedir un capuchino. ¿Qué suena más nativo?",
        "options": [
          "Could I get a cappuccino to go, please?",
          "Give me a cappuccino for taking.",
          "I want to take a cappuccino.",
          "Bring me one cappuccino."
        ],
        "answer": "Could I get a cappuccino to go, please?",
        "explanation":
          "'Could I get...' + 'to go' (US) o 'takeaway' (UK) es el estándar diario."
      },
      {
        "id": "a2s-2",
        "type": "choice",
        "prompt":
          "Un vendedor te pregunta 'Can I help you?' y solo quieres mirar:",
        "options": [
          "I'm just looking, thanks!",
          "No, I only see.",
          "I am seeing nothing.",
          "No help, thank you."
        ],
        "answer": "I'm just looking, thanks!",
        "explanation":
          "'I'm just looking' o 'I'm just browsing' son respuestas corteses y naturales."
      },
      {
        "id": "a2s-3",
        "type": "cloze",
        "prompt": "Preguntando si aceptan tarjeta en una tienda:",
        "sentence": "Excuse me, do you ___ card?",
        "options": ["take", "receive", "pick", "catch"],
        "answer": "take",
        "explanation":
          "En inglés se pregunta 'Do you take card / cash / Apple Pay?'."
      },
      {
        "id": "a2s-4",
        "type": "order",
        "prompt": "Ordena la frase para confirmar una reserva a tu nombre:",
        "options": ["I", "have", "a", "reservation", "under", "my", "name."],
        "answer": "I have a reservation under my name.",
        "explanation":
          "Para reservas se usa la preposición 'under' (no 'on' ni 'to')."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Regla de Oro de Cortesía: 'Could I get...' + 'please'",
      "mnemonicRule":
        "Cambia 'Give me / I want' por 'Could I get...', 'I'll have...' o 'I'd like...'. Solo ese cambio eleva tu nivel percibido de A1 a B2 al instante.",
      "visualAnchor":
        "Pedir comida = I'll have... · Pedir algo = Could I get... · Reservas = under [name] · Tarjeta = Do you take card?",
      "recallCards": [
        {
          "front": "¿Cómo preguntas '¿Aceptan tarjeta?' de forma nativa?",
          "back": "Do you take card?"
        },
        {
          "front": "¿Cómo pides la cuenta sin sonar brusco?",
          "back": "Could we get the check, please?"
        },
        {
          "front": "¿Cómo dices 'Solo estoy mirando, gracias' en una tienda?",
          "back": "I'm just browsing / I'm just looking, thanks!"
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "a2s-h1",
          "title": "Pide tu café o comida en inglés mentalmente",
          "action":
            "Cada vez que compres algo hoy, traduce tu pedido mentalmente empezando con 'Could I get...'.",
          "frequency": "Diario"
        }
      ]
    }
  }
]
