import type { ModuleEntry } from "@/features/modules/types"

export const A1_MODULES: ModuleEntry[] = [
  {
    "slug": "a1-core-foundations",
    "title": "Presente simple y orden de la frase",
    "shortTitle": "Presente simple y orden de la frase",
    "summary":
      "Hablar de hechos y hábitos con el orden sujeto, verbo y objeto. Incluye preguntas y negaciones con do y does.",
    "level": "A1",
    "order": 1,
    "category": "core-grammar",
    "featured": false,
    "estimatedMinutes": 7,
    "labType": "none",
    "realHooks": [
      {
        "en": "It's super easy once you see the pattern.",
        "es": "Es súper fácil una vez que ves el patrón.",
        "highlight": "It's",
        "note": "En inglés nunca se omite el sujeto ('It')."
      },
      {
        "en": "Do you work from home or at the office?",
        "es": "¿Trabajas desde casa o en la oficina?",
        "highlight": "Do you work"
      },
      {
        "en": "She doesn't drink coffee after 4 PM.",
        "es": "Ella no toma café después de las 4 PM.",
        "highlight": "doesn't drink",
        "note":
          "Cuando aparece 'doesn't', el verbo principal vuelve a su forma base sin '-s'."
      }
    ],
    "spanishTraps": [
      {
        "wrong": "Is very important to practice.",
        "right": "It's very important to practice.",
        "why":
          "El inglés siempre exige sujeto explícito; usa 'It' para hechos, clima y hora."
      },
      {
        "wrong": "She doesn't works here.",
        "right": "She doesn't work here.",
        "why":
          "La '-s' de tercera persona ya la lleva 'does'; no la repitas en el verbo."
      },
      {
        "wrong": "I have 25 years.",
        "right": "I'm 25 (years old).",
        "why":
          "Edad, hambre, frío, sueño y miedo usan TO BE: I'm 25, I'm hungry, I'm cold, I'm sleepy."
      }
    ],
    "useCases": [
      {
        "situation": "Presentándote",
        "context":
          "Hablando de ti de forma natural en los primeros 15 segundos.",
        "en": "I'm Angel, I work in software, and I'm really into building clean web apps.",
        "es": "Soy Angel, trabajo en software y me encanta construir apps web limpias.",
        "takeaway":
          "Usa contracciones ('I'm') y presente simple para describir quién eres y qué haces."
      },
      {
        "situation": "Conversación diaria",
        "context": "Hablando del clima, la hora o cómo te sientes.",
        "en": "It's pretty chilly outside today, and I'm starving—do you want to grab lunch?",
        "es": "Hace bastante frío afuera hoy y me muero de hambre, ¿quieres ir a almorzar?",
        "takeaway":
          "Clima ('It's chilly') y hambre ('I'm starving') SIEMPRE llevan sujeto + To Be."
      }
    ],
    "quickDrills": [
      {
        "id": "a1f-1",
        "type": "cloze",
        "prompt": "Completa la pregunta en Presente Simple (3.ª persona):",
        "sentence": "___ he live near the subway?",
        "options": ["Does", "Do", "Is", "Are"],
        "answer": "Does",
        "explanation":
          "Con he/she/it y verbos de acción usamos el auxiliar 'Does' + verbo base."
      },
      {
        "id": "a1f-2",
        "type": "error",
        "prompt": "Detecta el error típico del español:",
        "sentence": "Is raining heavily outside right now.",
        "options": ["Is", "raining", "heavily", "outside"],
        "answer": "Is",
        "explanation":
          "Falta el sujeto obligatorio 'It': 'It's raining heavily outside'."
      },
      {
        "id": "a1f-3",
        "type": "order",
        "prompt":
          "Ordena la pregunta correctamente (Auxiliar + Sujeto + Verbo):",
        "options": ["What", "time", "do", "you", "wake", "up?"],
        "answer": "What time do you wake up?",
        "explanation":
          "Fórmula de oro para preguntas: (WH) + Auxiliar + Sujeto + Verbo base."
      },
      {
        "id": "a1f-4",
        "type": "choice",
        "prompt": "¿Cómo dices 'Tengo hambre y sueño' de forma natural?",
        "options": [
          "I'm hungry and sleepy.",
          "I have hunger and sleep.",
          "I'm having hungry.",
          "Have hungry and sleepy."
        ],
        "answer": "I'm hungry and sleepy.",
        "explanation":
          "Sensaciones físicas y edad siempre van con TO BE en inglés."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Regla del Ancla Obligatoria (Sujeto + Contracción)",
      "mnemonicRule":
        "Jamás dejes un verbo sin sujeto adelante, y al hablar contrae siempre: I'm, you're, it's, don't, doesn't.",
      "visualAnchor":
        "Auxiliar = imán que absorbe la '-s': Does she play? (la 's' se mudó a 'does').",
      "recallCards": [
        {
          "front": "¿Cómo preguntas '¿Dónde vives?' siguiendo el orden exacto?",
          "back": "Where do you live? (WH + do + sujeto + verbo)"
        },
        {
          "front": "¿Cómo dices 'No hace frío hoy'?",
          "back": "It's not cold today / It isn't cold today."
        },
        {
          "front": "Corrige: 'He don't like tea.'",
          "back": "He doesn't like tea."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "a1f-h1",
          "title": "3 frases matutinas con 'It's...'",
          "action":
            "Al mirar por la ventana di: 'It's sunny/cloudy, it's 7 AM, I'm ready'.",
          "frequency": "Diario"
        },
        {
          "id": "a1f-h2",
          "title": "Pregunta en voz alta con Do / Does",
          "action":
            "Formula 2 preguntas reales sobre alguien cercano usando 'Does he/she...?' sin repetir la '-s'.",
          "frequency": "Diario"
        }
      ]
    }
  },
  {
    "slug": "a1-articles-nouns",
    "title": "Artículos y sustantivos contables e incontables",
    "shortTitle": "Artículos y sustantivos contables e incontables",
    "summary":
      "Cuándo usar a, an, the o ningún artículo, y cómo contar con much, many, a few y a little.",
    "level": "A1",
    "order": 2,
    "category": "core-grammar",
    "featured": false,
    "estimatedMinutes": 7,
    "labType": "none",
    "realHooks": [
      {
        "en": "I love music and coffee, especially in the morning.",
        "es": "Me encanta la música y el café, especialmente por la mañana.",
        "highlight": "music and coffee",
        "note": "Para hablar de cosas en general NO se usa 'the'."
      },
      {
        "en": "Wait an hour—it's a university campus.",
        "es": "Espera una hora; es un campus universitario.",
        "highlight": "an hour / a university",
        "note": "'a/an' depende del SONIDO inicial, no de la letra escrita."
      },
      {
        "en": "Can you give me some advice? I need information.",
        "es": "¿Me puedes dar un consejo? Necesito información.",
        "highlight": "some advice",
        "note":
          "'advice' e 'information' son incontables: nunca llevan 'an' ni plural '-s'."
      }
    ],
    "spanishTraps": [
      {
        "wrong": "The life is short. / I like the dogs.",
        "right": "Life is short. / I like dogs.",
        "why":
          "En inglés las generalizaciones en plural o incontables llevan artículo cero (Ø)."
      },
      {
        "wrong": "He gave me a good advice and many informations.",
        "right":
          "He gave me good advice (a piece of advice) and a lot of information.",
        "why":
          "advice, information, news, furniture, luggage, homework y work son INCONTABLES en inglés."
      },
      {
        "wrong": "It takes a hour to get there.",
        "right": "It takes an hour to get there.",
        "why":
          "La 'h' en 'hour' es muda (suena /aʊər/), así que va 'an'. En 'university' suena /juː/ (consonante), así que va 'a'."
      }
    ],
    "useCases": [
      {
        "situation": "Pedir en una cafetería",
        "context": "Pides algo por primera vez y luego lo mencionas otra vez.",
        "en": "I'd like a sandwich and a juice. Is the juice cold?",
        "es": "Quiero un sándwich y un jugo. ¿El jugo está frío?",
        "takeaway": "Primera mención: a. Segunda mención: the."
      },
      {
        "situation": "Pedir un consejo",
        "context": "Hablas con un compañero de trabajo.",
        "en": "Can I ask you for some advice?",
        "es": "¿Te puedo pedir un consejo?",
        "takeaway": "Advice es incontable: some advice, nunca an advice."
      }
    ],
    "quickDrills": [
      {
        "id": "a1a-1",
        "type": "cloze",
        "prompt": "Elige el artículo correcto según el SONIDO:",
        "sentence": "She's ___ honest person with ___ useful tip.",
        "options": ["an / a", "a / an", "an / an", "a / a"],
        "answer": "an / a",
        "explanation":
          "'honest' empieza por sonido vocal (/ɑː/) → an; 'useful' empieza por sonido /j/ → a."
      },
      {
        "id": "a1a-2",
        "type": "error",
        "prompt": "Toca la palabra que sobra al hablar en general:",
        "sentence": "I really enjoy listening to the podcasts.",
        "options": ["really", "listening", "to", "the"],
        "answer": "the",
        "explanation":
          "Si hablas de pódcasts en general, elimina 'the': 'listening to podcasts'."
      },
      {
        "id": "a1a-3",
        "type": "cloze",
        "prompt": "Completa con cuantificador para sustantivo incontable:",
        "sentence": "I only have ___ time before my meeting.",
        "options": ["a little", "a few", "many", "several"],
        "answer": "a little",
        "explanation":
          "'time' es incontable → a little / much / some. ('a few' y 'many' son solo para contables plurales)."
      },
      {
        "id": "a1a-4",
        "type": "choice",
        "prompt": "¿Cuál es 100% natural para decir 'Tengo mucha tarea hoy'?",
        "options": [
          "I have a lot of homework today.",
          "I have many homeworks today.",
          "I have a homework today.",
          "I have few homeworks today."
        ],
        "answer": "I have a lot of homework today.",
        "explanation": "'homework' es incontable; nunca se pluraliza."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Regla del Zoom (General = Ø / Específico = THE)",
      "mnemonicRule":
        "General = sin 'the' (I love coffee). Específico que ambos conocemos = 'the' (The coffee on my desk).",
      "visualAnchor":
        "A/AN escucha al oído, no al ojo: an hour (/aʊ/), a user (/juː/).",
      "recallCards": [
        {
          "front":
            "Nombra 4 sustantivos que son contables en español pero INCONTABLES en inglés.",
          "back":
            "advice, information, homework, news (también furniture, luggage, equipment)."
        },
        {
          "front": "¿Cuándo usas 'a few' vs 'a little'?",
          "back":
            "a few + plural contable (a few minutes) | a little + incontable (a little water)."
        },
        {
          "front": "¿Por qué se dice 'a European city' y no 'an European'?",
          "back":
            "Porque 'European' comienza con sonido consonántico /j/ ('yu-'), no vocal."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "a1a-h1",
          "title": "Detector de 'the' innecesario",
          "action":
            "Di 3 cosas que te gustan en general sin usar 'the': 'I like books, I love quiet mornings, I hate traffic'.",
          "frequency": "Diario"
        },
        {
          "id": "a1a-h2",
          "title": "Usa 'a piece of' con incontables",
          "action":
            "Practica decir 'a piece of advice', 'a piece of news' y 'some information' en voz alta.",
          "frequency": "3 veces/semana"
        }
      ]
    }
  },
  {
    "slug": "a1-prepositions-core",
    "title": "Preposiciones in, on y at",
    "shortTitle": "Preposiciones in, on y at",
    "summary":
      "Elegir entre in, on y at para hablar de lugares, horas, fechas y transporte, con un laboratorio 3D.",
    "level": "A1",
    "order": 3,
    "category": "prepositions",
    "featured": true,
    "estimatedMinutes": 9,
    "labType": "prepositions-3d",
    "labPreset": "core",
    "realHooks": [
      {
        "en": "I'm on the bus right now—I'll be at the station in ten minutes.",
        "es": "Voy en el bus ahora mismo; estaré en la estación en diez minutos.",
        "highlight": "on the bus / at the station / in ten minutes",
        "note":
          "Tres preposiciones en una frase que en español sería todo 'en'."
      },
      {
        "en": "Let's meet on Friday at 6 PM in downtown.",
        "es": "Encontrémonos el viernes a las 6 PM en el centro.",
        "highlight": "on Friday / at 6 PM / in downtown"
      },
      {
        "en": "My notes are on my phone, saved in a folder.",
        "es": "Mis notas están en mi teléfono, guardadas en una carpeta.",
        "highlight": "on my phone / in a folder",
        "note": "Pantallas y dispositivos usan ON; carpetas y cajas usan IN."
      }
    ],
    "spanishTraps": [
      {
        "wrong": "I am in the bus / I saw it in Instagram.",
        "right": "I'm on the bus / I saw it on Instagram.",
        "why":
          "Transporte donde puedes caminar adentro (bus, tren, avión) y pantallas/redes SIEMPRE usan ON."
      },
      {
        "wrong": "The meeting is in Monday at the morning.",
        "right": "The meeting is on Monday in the morning.",
        "why":
          "Días/fechas = ON; partes del día = IN the morning/afternoon/evening (excepción: AT night)."
      },
      {
        "wrong": "Get on the car!",
        "right": "Get in the car!",
        "why":
          "En un coche o taxi no puedes caminar; entras en un volumen cerrado → IN."
      }
    ],
    "useCases": [
      {
        "situation": "Quedar con alguien",
        "context": "Acuerdan hora y lugar.",
        "en": "Let's meet at the station on Friday at six.",
        "es": "Veámonos en la estación el viernes a las seis.",
        "takeaway": "At + punto, on + día, at + hora."
      },
      {
        "situation": "Decir dónde estás",
        "context": "Te llaman por teléfono.",
        "en": "I'm on the bus. I'll be at home in ten minutes.",
        "es": "Estoy en el bus. Llego a casa en diez minutos.",
        "takeaway":
          "On the bus, pero in the car. In ten minutes = dentro de diez minutos."
      }
    ],
    "quickDrills": [
      {
        "id": "a1p-1",
        "type": "cloze",
        "prompt": "Elige la preposición para una pantalla / red social:",
        "sentence": "I learned that slang expression ___ YouTube.",
        "options": ["on", "in", "at", "of"],
        "answer": "on",
        "explanation":
          "Medios digitales y pantallas (on TV, on YouTube, on my laptop, on the phone) usan ON."
      },
      {
        "id": "a1p-2",
        "type": "cloze",
        "prompt": "Pirámide temporal (meses vs días vs horas):",
        "sentence": "The flight leaves ___ Tuesday ___ 7:15 AM.",
        "options": ["on / at", "in / at", "at / on", "on / in"],
        "answer": "on / at",
        "explanation":
          "Día específico = ON Tuesday; hora exacta de reloj = AT 7:15 AM."
      },
      {
        "id": "a1p-3",
        "type": "choice",
        "prompt": "¿Cuál pareja de transporte es 100% correcta?",
        "options": [
          "in a taxi / on a plane",
          "on a taxi / in a plane",
          "at a taxi / on a plane",
          "in a taxi / in a train"
        ],
        "answer": "in a taxi / on a plane",
        "explanation":
          "Si puedes caminar por un pasillo o sentarte sobre él (bus, train, plane, bike) → ON. Si entras agachado a sentarte (car, taxi) → IN."
      },
      {
        "id": "a1p-4",
        "type": "cloze",
        "prompt": "Excepción clave de partes del día:",
        "sentence": "I review flashcards ___ the morning and ___ night.",
        "options": ["in / at", "on / in", "at / at", "in / on"],
        "answer": "in / at",
        "explanation":
          "in the morning / in the afternoon / in the evening, pero siempre AT night."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "La Geometría 3D → 2D → 0D",
      "mnemonicRule":
        "IN = Caja 3D (te rodea) | ON = Superficie 2D (toca encima o pasillo) | AT = Pin 0D (punto u hora exacta).",
      "visualAnchor":
        "Pirámide del tiempo invertida: IN (años/meses) → ON (días/fechas) → AT (horas exactas).",
      "recallCards": [
        {
          "front": "¿Por qué se dice 'on the plane' pero 'in the car'?",
          "back":
            "En un avión/bus/tren hay una plataforma/pasillo por donde caminas (ON); en un carro solo te metes dentro (IN)."
        },
        {
          "front":
            "¿Qué preposición va con pantallas, internet, radio y teléfono?",
          "back": "ON (on the internet, on TV, on the phone, on Instagram)."
        },
        {
          "front": "Completa: ___ 2026 / ___ May / ___ May 4th / ___ 9:00 AM",
          "back": "IN 2026 / IN May / ON May 4th / AT 9:00 AM."
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "a1p-h1",
          "title": "Etiqueta tu entorno en 3D",
          "action":
            "Mira tu escritorio y di 3 frases: 'My coffee is ON the desk, my keys are IN my pocket, I'm AT home'.",
          "frequency": "Diario"
        },
        {
          "id": "a1p-h2",
          "title": "Revisa tu agenda con IN/ON/AT",
          "action":
            "Di tu próximo compromiso combinando los tres: 'I have a call ON Thursday AT 3 PM IN October'.",
          "frequency": "Diario"
        }
      ]
    }
  },
  {
    "slug": "a1-pronunciation-ipa",
    "title": "Pronunciación: vocales, schwa y th",
    "shortTitle": "Pronunciación: vocales, schwa y th",
    "summary":
      "Sonidos que el español no tiene: vocales cortas y largas, la schwa /ə/ y las dos th, con símbolos IPA.",
    "level": "A1",
    "order": 4,
    "category": "pronunciation",
    "featured": false,
    "estimatedMinutes": 8,
    "labType": "none",
    "realHooks": [
      {
        "en": "Don't mix up 'live' and 'leave' or 'sheet' and 'shit'.",
        "es": "No confundas 'live' (/ɪ/) con 'leave' (/iː/) ni 'sheet' con 'shit'.",
        "highlight": "live / leave",
        "note":
          "En inglés la tensión y duración vocálica cambian completamente la palabra."
      },
      {
        "en": "Think about this together.",
        "es": "Piensa en esto juntos.",
        "highlight": "Think / this",
        "note": "'Think' es /θ/ (solo aire); 'this' es /ð/ (vibra la garganta)."
      },
      {
        "en": "The banana was a problem.",
        "es": "El plátano era un problema.",
        "highlight": "banana",
        "note": "Las vocales sin acento se relajan en schwa /ə/: /bəˈnænə/."
      }
    ],
    "spanishTraps": [
      {
        "wrong":
          "Pronunciar todas las vocales claras como en español ('ba-na-na', 'co-mu-ni-ca-tion')",
        "right": "Relajar las sílabas átonas a schwa /ə/ ('bə-NA-nə')",
        "why":
          "El schwa /ə/ es el sonido más frecuente del inglés; sin él suenas robótico y te cuesta entender nativos."
      },
      {
        "wrong":
          "Decir 'es-top', 'es-tudy', 'es-peak' añadiendo una 'e' al principio",
        "right":
          "Empezar directo en la 's' silbando: 'ssss-top', 'ssss-tudy', 'ssss-peak'",
        "why": "El inglés permite s + consonante sin vocal inicial."
      },
      {
        "wrong": "Pronunciar 'th' como 'd' o 'z' dura",
        "right": "Asomar suavemente la punta de la lengua entre los dientes",
        "why":
          "Separa 'think' (/θ/) de 'sink' (/s/) y 'they' (/ð/) de 'day' (/d/)."
      }
    ],
    "useCases": [
      {
        "situation": "Deletrear tu nombre",
        "context": "Te piden tu apellido por teléfono.",
        "en": "My last name is Vega. That's V as in Victor, E, G, A.",
        "es": "Mi apellido es Vega. Con V de Victor, E, G, A.",
        "takeaway": "V as in Victor evita que oigan una B."
      },
      {
        "situation": "Pedir que repitan",
        "context": "No distinguiste una palabra.",
        "en": 'Sorry, did you say "live" or "leave"?',
        "es": "Perdón, ¿dijiste «live» o «leave»?",
        "takeaway":
          "Preguntar por las dos opciones es más claro que decir What?"
      }
    ],
    "quickDrills": [
      {
        "id": "a1pr-1",
        "type": "choice",
        "prompt": "¿Cuál es el sonido más común de todo el idioma inglés?",
        "options": [
          "El schwa /ə/ (vocal relajada en sílabas sin acento)",
          "La /r/ fuerte",
          "La /iː/ larga",
          "La /z/"
        ],
        "answer": "El schwa /ə/ (vocal relajada en sílabas sin acento)",
        "explanation":
          "Más del 30% de las vocales habladas en inglés se reducen al sonido relajado /ə/."
      },
      {
        "id": "a1pr-2",
        "type": "choice",
        "prompt":
          "¿Cuál par tiene la diferencia vocal corta /ɪ/ vs larga tensa /iː/?",
        "options": ["ship / sheep", "cat / dog", "pen / pan", "go / no"],
        "answer": "ship / sheep",
        "explanation":
          "'ship' usa /ɪ/ relajada y breve; 'sheep' usa /iː/ tensa y estirada."
      },
      {
        "id": "a1pr-3",
        "type": "choice",
        "prompt": "¿En cuál palabra la 'th' hace vibrar tu garganta (/ð/)?",
        "options": [
          "this / that / mother",
          "think / three / thanks",
          "both / mouth / path",
          "throw / through / thin"
        ],
        "answer": "this / that / mother",
        "explanation":
          "Pon tu mano en el cuello: 'this' vibra (/ð/), 'think' solo suelta aire (/θ/)."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Boca Relajada = Schwa /ə/",
      "mnemonicRule":
        "Acentúa fuerte UNA sílaba y aplasta casi todas las demás en un suspiro corto /ə/.",
      "visualAnchor":
        "S-serpiente para s+consonante: 'ssstudy', nunca 'estudy'.",
      "recallCards": [
        {
          "front": "Pronuncia el contraste: live vs. leave / bit vs. beat",
          "back":
            "live/bit = /ɪ/ (corta, casi entre e/i relajada) | leave/beat = /iː/ (larga, sonrisa)."
        },
        {
          "front": "¿Cuál es la diferencia entre /θ/ (think) y /ð/ (they)?",
          "back":
            "Misma posición de lengua entre dientes; /θ/ es solo aire, /ð/ vibra las cuerdas vocales."
        },
        {
          "front": "¿Dónde están los schwas /ə/ en 'computer' y 'about'?",
          "back": "c[ə]m-PYOO-t[ə]r y [ə]-BOUT."
        }
      ]
    },
    "dailyPractice": {
      "duration": "4 min/día",
      "habits": [
        {
          "id": "a1pr-h1",
          "title": "3 pares mínimos en voz alta",
          "action":
            "Repite grabándote: 'ship/sheep, live/leave, bit/beat, pull/pool' exagerando la tensión de la segunda.",
          "frequency": "Diario"
        },
        {
          "id": "a1pr-h2",
          "title": "Elimina la 'e' fantasma",
          "action":
            "Di 5 palabras con 's' inicial silbando antes: 'ssspeak, ssstudy, ssstop, ssstreet, ssspecial'.",
          "frequency": "Diario"
        }
      ]
    }
  },
  {
    "slug": "a1-questions-wh-everyday",
    "title": "Preguntas con what, where, when y how",
    "shortTitle": "Preguntas con what, where, when y how",
    "summary":
      "Hacer preguntas de información con palabras WH, y con how much, how many, how long y how often.",
    "level": "A1",
    "order": 4.5,
    "category": "core-grammar",
    "featured": true,
    "estimatedMinutes": 8,
    "labType": "none",
    "realHooks": [
      {
        "en": "How long does it take to get downtown?",
        "es": "¿Cuánto tiempo se tarda en llegar al centro?",
        "highlight": "How long does it take",
        "note": "'How long' pregunta por duración, nunca 'How much time'."
      },
      {
        "en": "How often do you practice speaking?",
        "es": "¿Qué tan seguido practicas hablar?",
        "highlight": "How often"
      },
      {
        "en": "What kind of music are you into?",
        "es": "¿Qué tipo de música te gusta?",
        "highlight": "What kind of",
        "note":
          "'Be into something' es la forma natural de decir que algo te gusta."
      }
    ],
    "spanishTraps": [
      {
        "wrong": "How much time does it take?",
        "right": "How long does it take?",
        "why":
          "En inglés la duración se pregunta siempre con 'How long', no 'How much time'."
      },
      {
        "wrong": "Where you live?",
        "right": "Where do you live?",
        "why":
          "Toda pregunta en presente simple con verbo de acción exige el auxiliar 'do/does' antes del sujeto."
      },
      {
        "wrong": "How many money do you need?",
        "right": "How much money do you need?",
        "why":
          "'Money', 'time' y 'water' son incontables en inglés: van con 'How much'."
      }
    ],
    "useCases": [
      {
        "situation": "En un viaje",
        "context":
          "Preguntando duración de trayecto en recepción o transporte.",
        "en": "Excuse me, how long does it take to get to the airport from here?",
        "es": "Disculpa, ¿cuánto se tarda en llegar al aeropuerto desde aquí?",
        "takeaway":
          "'How long does it take to...' sirve para cualquier trayecto o tarea."
      },
      {
        "situation": "En una cafetería",
        "context": "Preguntando precio y opciones de forma natural.",
        "en": "How much is an iced latte, and what kind of milk do you have?",
        "es": "¿Cuánto cuesta un latte frío y qué tipo de leche tienen?",
        "takeaway":
          "'How much is...' para singular y 'How much are...' para plural."
      },
      {
        "situation": "Conociendo a alguien",
        "context": "Rompiendo el hielo sin sonar como interrogatorio.",
        "en": "How long have you lived here? What do you usually do on weekends?",
        "es": "¿Hace cuánto vives aquí? ¿Qué sueles hacer los fines de semana?",
        "takeaway":
          "Combinar 'How long' + 'What do you usually...' abre conversaciones reales."
      }
    ],
    "quickDrills": [
      {
        "id": "a1q-1",
        "type": "choice",
        "prompt": "¿Cómo preguntas '¿Cuánto tarda el tren?' de forma natural?",
        "options": [
          "How long does the train take?",
          "How much time takes the train?",
          "How many time does the train take?",
          "What time takes the train?"
        ],
        "answer": "How long does the train take?",
        "explanation":
          "Duración = 'How long' + auxiliar 'does' + sujeto + verbo base."
      },
      {
        "id": "a1q-2",
        "type": "cloze",
        "prompt":
          "Elige el cuantificador correcto para 'cups of coffee' (contable):",
        "sentence": "___ cups of coffee do you drink a day?",
        "options": ["How many", "How much", "How long", "How far"],
        "answer": "How many",
        "explanation": "'Cups' es plural contable, así que usamos 'How many'."
      },
      {
        "id": "a1q-3",
        "type": "order",
        "prompt": "Ordena la pregunta sobre frecuencia:",
        "options": ["How", "often", "do", "you", "work", "out?"],
        "answer": "How often do you work out?",
        "explanation":
          "Bloque 'How often' + auxiliar 'do' + sujeto 'you' + verbo 'work out'."
      },
      {
        "id": "a1q-4",
        "type": "error",
        "prompt": "Identifica el error típico del español:",
        "sentence": "Why you didn't call me yesterday?",
        "options": ["Why", "you didn't", "call", "yesterday?"],
        "answer": "you didn't",
        "explanation":
          "El auxiliar va ANTES del sujeto: 'Why didn't you call me yesterday?'."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Fórmula Q-A-S-V (Question + Auxiliar + Sujeto + Verbo)",
      "mnemonicRule":
        "Casi toda pregunta en inglés encaja en 4 piezas fijas: Palabra WH + Auxiliar (do/does/did/is/can) + Sujeto + Verbo base.",
      "visualAnchor":
        "How + adjetivo viaja junto como un bloque: How long (duración), How far (distancia), How often (frecuencia), How much (precio/incontable).",
      "recallCards": [
        {
          "front": "¿Cómo preguntas '¿Qué tan lejos queda la estación?'?",
          "back": "How far is the station?"
        },
        {
          "front": "¿Cómo preguntas '¿Cuánto tarda en llegar?'?",
          "back": "How long does it take to get there?"
        },
        {
          "front": "¿Cómo preguntas '¿Con qué frecuencia estudias inglés?'?",
          "back": "How often do you study English?"
        }
      ]
    },
    "dailyPractice": {
      "duration": "3 min/día",
      "habits": [
        {
          "id": "a1q-h1",
          "title": "3 preguntas con 'How...'",
          "action":
            "Inventa en voz alta una pregunta con 'How long', una con 'How often' y una con 'How much' sobre tu día.",
          "frequency": "Diario"
        },
        {
          "id": "a1q-h2",
          "title": "Chequeo de auxiliar antes del sujeto",
          "action":
            "Cuando formules una pregunta mentalmente, verifica que 'do/does/did' vaya ANTES de 'you/he/she'.",
          "frequency": "Diario"
        }
      ]
    }
  }
]
