import type { ModuleEntry } from "@/features/modules/types"

/** Lecciones adicionales de niveles B1, B2, C1 y C2. */
export const EXTRA_ADVANCED_MODULES: ModuleEntry[] = [
  /* ------------------------------------------------------------------ B1 */
  {
    slug: "b1-relative-clauses",
    title:
      "Cláusulas Relativas (who, which, that, where, whose) y Cuándo Omitirlas",
    shortTitle: "Cláusulas Relativas",
    summary:
      "Une frases largas con fluidez usando who, which, that, where y whose, y aprende cuándo los nativos eliminan el pronombre relativo.",
    level: "B1",
    order: 10.5,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 9,
    labType: "none",
    realHooks: [
      {
        en: "The podcast I recommended yesterday is finally back.",
        es: "El pódcast que recomendé ayer por fin regresó.",
        highlight: "The podcast (that) I recommended",
        note: "Cuando sigue otro sujeto ('I'), los nativos suelen omitir 'that/which'."
      },
      {
        en: "That's the friend whose brother lives in Tokyo.",
        es: "Ese es el amigo cuyo hermano vive en Tokio.",
        highlight: "whose brother"
      },
      {
        en: "My sister, who lives in Boston, is visiting next week.",
        es: "Mi hermana, que vive en Boston, viene de visita la próxima semana.",
        highlight: ", who lives in Boston,",
        note: "Entre comas (información extra) nunca uses 'that': usa 'who' o 'which'."
      }
    ],
    spanishTraps: [
      {
        wrong: "The person which called you is outside.",
        right: "The person who / that called you is outside.",
        why: "'Which' es solo para cosas o ideas, nunca para personas."
      },
      {
        wrong: "This is the restaurant where we ate in.",
        right: "This is the restaurant where we ate. / ...that we ate in.",
        why: "'Where' ya incluye la idea de 'en ese lugar'; no repitas 'in' al final."
      },
      {
        wrong: "My laptop, that I bought last year, is still super fast.",
        right: "My laptop, which I bought last year, is still super fast.",
        why: "Después de una coma (cláusula no definitoria) 'that' está prohibido."
      }
    ],
    useCases: [
      {
        situation: "Recomendando lugares",
        context:
          "Describiendo un sitio favorito sin cortar la idea en tres frases.",
        en: "It's a tiny coffee shop where they roast their own beans.",
        es: "Es una cafetería pequeñita donde tuestan sus propios granos.",
        takeaway: "Usa 'where' cuando describe lo que sucede dentro del lugar."
      },
      {
        situation: "Conversación natural",
        context: "Hablando rápido omitiendo el pronombre objeto.",
        en: "Did you read the article I sent you? The guy who wrote it is brilliant.",
        es: "¿Leíste el artículo que te envié? El tipo que lo escribió es brillante.",
        takeaway:
          "Omites 'that' antes de sujeto ('the article I sent'), lo mantienes antes de verbo ('the guy who wrote')."
      }
    ],
    quickDrills: [
      {
        id: "b1rc-1",
        type: "cloze",
        prompt: "Completa la cláusula posesiva:",
        sentence: "I know a developer ___ portfolio won an award.",
        options: ["whose", "who", "which", "where"],
        answer: "whose",
        explanation: "'Whose' expresa posesión ('cuyo portafolio')."
      },
      {
        id: "b1rc-2",
        type: "choice",
        prompt: "¿En cuál de estas frases puedes omitir 'that' sin error?",
        options: [
          "The movie that we saw was hilarious.",
          "The movie that won the Oscar is on tonight.",
          "My car, that is red, needs gas.",
          "The woman that sits next to me is from Peru."
        ],
        answer: "The movie that we saw was hilarious.",
        explanation:
          "Después de 'that' viene otro sujeto ('we') → puedes decir 'The movie we saw'."
      },
      {
        id: "b1rc-3",
        type: "cloze",
        prompt: "Completa la cláusula entre comas (información extra):",
        sentence: "Bogotá, ___ sits at 2,600 meters, has cool evenings.",
        options: ["which", "that", "where", "who"],
        answer: "which",
        explanation:
          "Entre comas no se permite 'that', y como viene el verbo 'sits', el sujeto es 'which'."
      },
      {
        id: "b1rc-4",
        type: "order",
        prompt: "Ordena la oración omitiendo el relativo como un nativo:",
        options: ["That's", "the", "song", "I", "told", "you", "about."],
        answer: "That's the song I told you about.",
        explanation: "La preposición ('about') va de forma natural al final."
      }
    ],
    neverForget: {
      mnemonicTitle: "Coma prohíbe 'that' · Sujeto detrás permite omitir",
      mnemonicRule:
        "Who = personas, Which = cosas, Where = donde pasa algo, Whose = posesión. Si tras el relativo viene otro sujeto, quítalo al hablar.",
      visualAnchor: "The book [I read] — sin relleno en medio.",
      recallCards: [
        {
          front: "¿Cuándo NO puedes usar 'that' en una cláusula relativa?",
          back: "Cuando va entre comas (información adicional no esencial): usa 'who' o 'which'.",
          hint: "Coma + that = error"
        },
        {
          front:
            "Traduce de forma natural: 'La persona con la que hablé fue muy amable.'",
          back: "The person I talked to was really kind.",
          hint: "Omite 'that' y deja 'to' al final"
        }
      ]
    },
    dailyPractice: {
      duration: "4 min diarios",
      habits: [
        {
          id: "b1rc-h1",
          title: "Describe 2 cosas sin usar 'that'",
          action: "Usa 'The coffee I made...', 'The show I'm watching...'.",
          frequency: "Diario"
        }
      ]
    }
  },
  {
    slug: "b1-question-tags-short-answers",
    title:
      "Question Tags y Respuestas Cortas (isn't it?, So do I, Neither did I)",
    shortTitle: "Question Tags y Respuestas",
    summary:
      "Suena conversacional confirmando ideas con question tags y coincidiendo con otros usando So do I / Neither do I en lugar de repetir todo.",
    level: "B1",
    order: 12.5,
    category: "spoken-real",
    featured: false,
    estimatedMinutes: 8,
    labType: "none",
    realHooks: [
      {
        en: "It's a great spot to study, isn't it?",
        es: "Es un gran lugar para estudiar, ¿verdad?",
        highlight: "isn't it?"
      },
      {
        en: "You haven't seen my keys, have you?",
        es: "No has visto mis llaves, ¿verdad?",
        highlight: "have you?"
      },
      {
        en: "A: I didn't expect that ending. — B: Neither did I!",
        es: "A: No esperaba ese final. — B: ¡Yo tampoco!",
        highlight: "Neither did I"
      }
    ],
    spanishTraps: [
      {
        wrong: "You like jazz, no?",
        right: "You like jazz, don't you?",
        why: "Cerrar con ', no?' es un calco directo del español; el inglés repite el auxiliar invertido."
      },
      {
        wrong: "I'm on the right track, amn't I?",
        right: "I'm on the right track, aren't I?",
        why: "Con 'I am' en afirmativo el tag fijo siempre es 'aren't I?'."
      },
      {
        wrong: "A: I don't like crowds. — B: Me too.",
        right: "A: I don't like crowds. — B: Me neither. / Neither do I.",
        why: "'Me too' solo sirve para afirmaciones; para negativas usa 'Me neither' o 'Neither + auxiliar + I'."
      }
    ],
    useCases: [
      {
        situation: "Rompiendo el hielo",
        context: "Iniciando una charla breve con alguien nuevo.",
        en: "The weather's been amazing lately, hasn't it?",
        es: "El clima ha estado increíble últimamente, ¿cierto?",
        takeaway: "Entonación descendente invita a conversar sin presión."
      },
      {
        situation: "Reacción rápida en charla",
        context: "Coincidiendo con un amigo sobre gustos o planes.",
        en: "You love sci-fi movies? So do I! Though I haven't watched the new one yet — Neither have I.",
        es: "¿Te encantan las películas de ciencia ficción? ¡A mí también! Aunque no he visto la nueva — Yo tampoco.",
        takeaway:
          "Iguala siempre el auxiliar de la frase anterior (do, did, am, have, can, will)."
      }
    ],
    quickDrills: [
      {
        id: "b1qt-1",
        type: "cloze",
        prompt: "Completa el question tag en pasado simple:",
        sentence: "She finished the report on time, ___?",
        options: ["didn't she", "wasn't she", "hasn't she", "doesn't she"],
        answer: "didn't she",
        explanation:
          "'Finished' es pasado simple afirmativo → auxiliar negativo 'didn't she'."
      },
      {
        id: "b1qt-2",
        type: "cloze",
        prompt: "Responde '¡Yo tampoco!' a una frase en pasado negativo:",
        sentence: "A: I didn't get much sleep. — B: ___!",
        options: ["Neither did I", "So did I", "Neither do I", "Me too"],
        answer: "Neither did I",
        explanation:
          "Coincidir con una negativa en pasado usa 'Neither did I' (o informal 'Me neither')."
      },
      {
        id: "b1qt-3",
        type: "cloze",
        prompt: "Elige el tag fijo para 'I'm':",
        sentence: "I'm a little early, ___?",
        options: ["aren't I", "am not I", "isn't I", "don't I"],
        answer: "aren't I",
        explanation:
          "'I'm ..., aren't I?' es la forma estándar en todo el mundo angloparlante."
      },
      {
        id: "b1qt-4",
        type: "choice",
        prompt:
          "A: 'I've been to Mexico twice.' — ¿Cómo respondes '¡Yo también!'?",
        options: ["So have I!", "So do I!", "So did I!", "Neither have I!"],
        answer: "So have I!",
        explanation:
          "La frase usa Present Perfect ('I've = I have'), así que respondes con 'have'."
      }
    ],
    neverForget: {
      mnemonicTitle: "Espejo de auxiliar: (+) → (−) · (−) → (+)",
      mnemonicRule:
        "Copia el auxiliar de la oración y cámbiale el signo para el tag. Para coincidir: So + auxiliar + I (positivo) / Neither + auxiliar + I (negativo).",
      visualAnchor:
        "Imán de polos opuestos para tags · Mismo auxiliar en eco para acuerdos.",
      recallCards: [
        {
          front: "Tag correcto para: 'Let's take a break, ___?'",
          back: "shall we?",
          hint: "Excepción fija para sugerencias con Let's"
        },
        {
          front: "Responde 'Yo tampoco' a 'I can't stand traffic.'",
          back: "Neither can I. / Me neither.",
          hint: "Repite el modal 'can'"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "b1qt-h1",
          title: "Eco con So / Neither",
          action:
            "Cuando escuches una frase en un video en inglés, respóndele en voz alta con 'So... I' o 'Neither... I'.",
          frequency: "Diario"
        }
      ]
    }
  },
  {
    slug: "b1-confusing-verbs-make-do",
    title: "Make vs. Do, Say vs. Tell, Lend vs. Borrow y Otros Pares Confusos",
    shortTitle: "Make/Do y Pares Confusos",
    summary:
      "Resuelve de una vez los pares de verbos donde el español usa una sola palabra y el inglés exige distinguir con exactitud.",
    level: "B1",
    order: 13.5,
    category: "verbs",
    featured: true,
    estimatedMinutes: 9,
    labType: "none",
    realHooks: [
      {
        en: "Could you do me a favor and make sure the door is locked?",
        es: "¿Podrías hacerme un favor y asegurarte de que la puerta esté cerrada?",
        highlight: "do a favor / make sure"
      },
      {
        en: "She told me she was busy, so I didn't bother her.",
        es: "Me dijo que estaba ocupada, así que no la molesté.",
        highlight: "told me"
      },
      {
        en: "Can I borrow your charger? I forgot to bring mine.",
        es: "¿Me prestas tu cargador? Olvidé traer el mío.",
        highlight: "borrow"
      }
    ],
    spanishTraps: [
      {
        wrong: "I need to make my homework before dinner.",
        right: "I need to do my homework before dinner.",
        why: "Tareas, deberes, ejercicio y trabajo van con 'do' (do homework, do exercise, do business)."
      },
      {
        wrong: "He said me the truth.",
        right: "He told me the truth.",
        why: "Si va una persona directa después del verbo ('me'), usa 'tell', nunca 'say'."
      },
      {
        wrong: "Can you borrow me ten dollars?",
        right: "Can you lend me ten dollars? / Can I borrow ten dollars?",
        why: "'Borrow' es tomar prestado (viene hacia ti); 'lend' es dar prestado (sale de ti)."
      }
    ],
    useCases: [
      {
        situation: "En la oficina",
        context: "Hablando de decisiones, errores y progreso.",
        en: "Everyone makes mistakes—what matters is doing your best and making real progress.",
        es: "Todos cometen errores; lo que importa es dar lo mejor y lograr un avance real.",
        takeaway:
          "Make a mistake / make progress / make a decision vs. do your best / do a job."
      },
      {
        situation: "Conversación diaria",
        context: "Pidiendo algo prestado o hablando de recordar.",
        en: "Remind me to return the book I borrowed from you last week.",
        es: "Recuérdame devolver el libro que te pedí prestado la semana pasada.",
        takeaway:
          "'Remind someone' = hacer recordar a otro; 'remember' = recordar tú mismo."
      }
    ],
    quickDrills: [
      {
        id: "b1md-1",
        type: "cloze",
        prompt: "Elige el verbo correcto para esta colocación fija:",
        sentence: "We need to ___ a decision before Friday.",
        options: ["make", "do", "take", "say"],
        answer: "make",
        explanation:
          "Siempre se dice 'make a decision' (nunca 'do a decision')."
      },
      {
        id: "b1md-2",
        type: "cloze",
        prompt: "Completa con 'say' o 'tell':",
        sentence: "Did he ___ you what time the flight lands?",
        options: ["tell", "say", "speak", "talk"],
        answer: "tell",
        explanation: "Justo después viene el oyente ('you') → 'tell you'."
      },
      {
        id: "b1md-3",
        type: "choice",
        prompt: "Quieres pedir prestado un bolígrafo a un compañero:",
        options: [
          "Can I borrow your pen for a second?",
          "Can I lend your pen for a second?",
          "Can you borrow me your pen?",
          "Do you lend me borrow your pen?"
        ],
        answer: "Can I borrow your pen for a second?",
        explanation:
          "Si tú lo recibes prestado, usas 'Can I borrow...?' (o 'Could you lend me...?')."
      },
      {
        id: "b1md-4",
        type: "cloze",
        prompt: "Elige entre 'remember' y 'remind':",
        sentence: "That song always ___ me of summer.",
        options: ["reminds", "remembers", "recalls", "tells"],
        answer: "reminds",
        explanation:
          "Cuando algo externo te trae un recuerdo a la mente, usa 'remind + persona + of'."
      }
    ],
    neverForget: {
      mnemonicTitle: "Make crea · Do ejecuta · Tell lleva persona",
      mnemonicRule:
        "Make produce (decision, mistake, plan, coffee, money); Do realiza tareas (homework, business, favor, exercise). Borrow recibe, Lend entrega.",
      visualAnchor: "BORROW ← (entra a ti) · LEND → (sale de ti).",
      recallCards: [
        {
          front: "¿Make o Do con: mistake, homework, decision, favor?",
          back: "make a mistake, do homework, make a decision, do a favor.",
          hint: "Crear vs. tarea"
        },
        {
          front: "Diferencia entre 'remember' y 'remind'",
          back: "remember = acordarse uno mismo; remind = recordarle algo a alguien.",
          hint: "I remember / You remind me"
        }
      ]
    },
    dailyPractice: {
      duration: "4 min diarios",
      habits: [
        {
          id: "b1md-h1",
          title: "Chequeo de Make / Do",
          action:
            "Antes de decir 'hacer' en inglés, pregúntate: ¿estoy creando algo (make) o haciendo una tarea (do)?",
          frequency: "Todo el día"
        }
      ]
    }
  },

  /* ------------------------------------------------------------------ B2 */
  {
    slug: "b2-future-perfect-continuous",
    title: "Futuro Continuo y Futuro Perfecto (will be doing / will have done)",
    shortTitle: "Futuro Perfecto y Continuo",
    summary:
      "Proyecta hitos y escenas futuras con exactitud: qué estará pasando a esa hora y qué ya habrás completado antes de una fecha límite.",
    level: "B2",
    order: 16.5,
    category: "tenses",
    featured: false,
    estimatedMinutes: 8,
    labType: "tense-timeline",
    labPreset: "future-perfect",
    realHooks: [
      {
        en: "By the end of the year, I'll have finished all six levels.",
        es: "Para fin de año ya habré terminado los seis niveles.",
        highlight: "By ... I'll have finished"
      },
      {
        en: "Don't call at 8—I'll be having dinner with my family.",
        es: "No llames a las 8, estaré cenando con mi familia.",
        highlight: "I'll be having"
      },
      {
        en: "Will you be passing by the office later today?",
        es: "¿Vas a pasar por la oficina más tarde hoy?",
        highlight: "Will you be passing by",
        note: "Forma muy cortés de preguntar por los planes de alguien sin presionar."
      }
    ],
    spanishTraps: [
      {
        wrong: "By next month I will finish the course.",
        right: "By next month I'll have finished the course.",
        why: "'By + fecha' enfatiza que la acción ya estará completada antes de ese límite → Future Perfect."
      },
      {
        wrong: "At 10 AM tomorrow I will flying to Madrid.",
        right: "At 10 AM tomorrow I'll be flying to Madrid.",
        why: "No olvides el 'be' en Future Continuous: will + be + verbo-ing."
      }
    ],
    useCases: [
      {
        situation: "Entregas y plazos laborales",
        context: "Comprometiéndote con una fecha límite en un proyecto.",
        en: "By 3 PM we'll have deployed the patch and run the full test suite.",
        es: "Para las 3 PM ya habremos desplegado el parche y ejecutado todas las pruebas.",
        takeaway:
          "'By + hora/fecha' + 'will have + participio' suena preciso y profesional."
      },
      {
        situation: "Coordinación diaria",
        context: "Avisando cuándo estarás ocupado mañana.",
        en: "This time tomorrow I'll be sitting on a plane, so I won't have signal.",
        es: "Mañana a esta hora estaré sentado en un avión, así que no tendré señal.",
        takeaway:
          "'This time tomorrow' dispara casi automáticamente Future Continuous."
      }
    ],
    quickDrills: [
      {
        id: "b2fp-1",
        type: "cloze",
        prompt: "Completa el hito completado antes de una fecha límite:",
        sentence: "By December, she ___ here for five years.",
        options: [
          "will have worked",
          "will be working",
          "will worked",
          "has worked"
        ],
        answer: "will have worked",
        explanation:
          "'By December' marca un logro completado antes de ese punto → Future Perfect."
      },
      {
        id: "b2fp-2",
        type: "cloze",
        prompt: "Completa la escena en progreso mañana a esta hora:",
        sentence: "This time next week, we ___ along the coast.",
        options: [
          "will be driving",
          "will have driven",
          "will driving",
          "drive"
        ],
        answer: "will be driving",
        explanation:
          "'This time next week' enfoca la acción en curso → 'will be driving'."
      },
      {
        id: "b2fp-3",
        type: "choice",
        prompt:
          "¿Qué pregunta suena más educada para saber si alguien usará la sala?",
        options: [
          "Will you be using the meeting room at two?",
          "Do you use the meeting room at two?",
          "Will you have used the room at two?",
          "Are you use the meeting room?"
        ],
        answer: "Will you be using the meeting room at two?",
        explanation:
          "Future Continuous en pregunta consulta planes ajenos con tacto."
      },
      {
        id: "b2fp-4",
        type: "order",
        prompt: "Ordena la promesa de entrega con 'by':",
        options: ["I'll", "have", "sent", "the", "files", "by", "noon."],
        answer: "I'll have sent the files by noon.",
        explanation: "Sujeto + 'll have + participio + objeto + by + límite."
      }
    ],
    neverForget: {
      mnemonicTitle: "This time tomorrow = be -ing · By Friday = have + V3",
      mnemonicRule:
        "Si miras dentro de una escena futura en marcha usa 'will be -ing'; si miras hacia atrás desde una meta futura ya cumplida usa 'will have + participio'.",
      visualAnchor:
        "En medio de la foto (will be -ing) vs. Bandera de meta cruzada (will have done).",
      recallCards: [
        {
          front: "Traduce: 'Para las seis ya habré terminado.'",
          back: "By six, I'll have finished.",
          hint: "By + Future Perfect"
        },
        {
          front: "Traduce: 'Mañana a esta hora estaré volando.'",
          back: "This time tomorrow I'll be flying.",
          hint: "Future Continuous"
        }
      ]
    },
    dailyPractice: {
      duration: "4 min diarios",
      habits: [
        {
          id: "b2fp-h1",
          title: "Tu meta del día con 'By tonight'",
          action: "Escribe o di una frase: 'By tonight, I'll have...'",
          frequency: "Cada mañana"
        }
      ]
    }
  },
  {
    slug: "b2-participle-clauses",
    title: "Oraciones de Participio (-ing / -ed) para Sonar Conciso y Avanzado",
    shortTitle: "Oraciones de Participio",
    summary:
      "Comprime explicaciones largas en frases elegantes con participios presentes (-ing), pasados (-ed) y perfectos (having + V3) sin caer en errores de sujeto.",
    level: "B2",
    order: 18.5,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 9,
    labType: "none",
    realHooks: [
      {
        en: "Knowing how busy you are, I kept the summary to three bullet points.",
        es: "Sabiendo lo ocupado que estás, dejé el resumen en tres puntos.",
        highlight: "Knowing how busy"
      },
      {
        en: "Designed for daily study, the layout removes every distraction.",
        es: "Diseñado para estudiar a diario, el diseño elimina toda distracción.",
        highlight: "Designed for"
      },
      {
        en: "Having lived abroad for years, she switches accents effortlessly.",
        es: "Habiendo vivido en el extranjero durante años, cambia de acento sin esfuerzo.",
        highlight: "Having lived"
      }
    ],
    spanishTraps: [
      {
        wrong: "Walking to the station, the rain soaked my jacket.",
        right: "Walking to the station, I got soaked by the rain.",
        why: "El sujeto tras la coma debe ser quien realiza la acción del participio (no la lluvia)."
      },
      {
        wrong: "Writing in 1949, the novel still feels relevant today.",
        right: "Written in 1949, the novel still feels relevant today.",
        why: "La novela no escribió: fue escrita (sentido pasivo) → usa participio pasado 'Written'."
      }
    ],
    useCases: [
      {
        situation: "Correos y reportes B2",
        context: "Sintetizando causa y resultado en una sola línea limpia.",
        en: "Having reviewed the feedback, we decided to simplify the onboarding flow.",
        es: "Tras revisar los comentarios, decidimos simplificar el flujo de inicio.",
        takeaway:
          "'Having + V3' reemplaza 'After we had reviewed...' con mucha más elegancia."
      },
      {
        situation: "Narración viva",
        context: "Describiendo una reacción simultánea.",
        en: "Not wanting to interrupt, he waited quietly by the door.",
        es: "Sin querer interrumpir, esperó en silencio junto a la puerta.",
        takeaway:
          "La negativa simplemente pone 'Not' justo antes del participio."
      }
    ],
    quickDrills: [
      {
        id: "b2pt-1",
        type: "cloze",
        prompt: "Elige el participio con sentido pasivo:",
        sentence: "___ from scratch, the new design feels much calmer.",
        options: ["Built", "Building", "Having build", "To building"],
        answer: "Built",
        explanation:
          "El diseño 'fue construido' (pasivo) → participio pasado 'Built'."
      },
      {
        id: "b2pt-2",
        type: "cloze",
        prompt: "Completa la secuencia anterior completada:",
        sentence: "___ all his work, he closed his laptop and went for a run.",
        options: ["Having finished", "Finished", "Finish", "Being finish"],
        answer: "Having finished",
        explanation:
          "'Having + participio' indica que terminó primero y luego cerró el portátil."
      },
      {
        id: "b2pt-3",
        type: "choice",
        prompt:
          "¿Cuál frase evita el error de sujeto colgante (dangling participle)?",
        options: [
          "Looking out the window, I noticed the storm.",
          "Looking out the window, the storm looked intense.",
          "Walking into the room, the music stopped.",
          "Driving home, a deer crossed the road."
        ],
        answer: "Looking out the window, I noticed the storm.",
        explanation:
          "'I' es quien mira por la ventana, manteniendo coherencia de sujeto."
      },
      {
        id: "b2pt-4",
        type: "order",
        prompt: "Ordena la cláusula de participio negativa:",
        options: ["Not", "knowing", "what", "to", "say,", "she", "smiled."],
        answer: "Not knowing what to say, she smiled.",
        explanation: "'Not' va siempre antes del participio -ing."
      }
    ],
    neverForget: {
      mnemonicTitle: "Activo = -ing · Pasivo = -ed · Antes = Having + V3",
      mnemonicRule:
        "Verifica siempre que el sujeto justo después de la coma sea el verdadero protagonista del participio inicial.",
      visualAnchor:
        "El sujeto tras la coma debe poder ponerse delante del participio sin sonar absurdo.",
      recallCards: [
        {
          front:
            "Comprime: 'Because he was exhausted, he went straight to bed.'",
          back: "Exhausted, he went straight to bed. / Feeling exhausted, he went straight to bed.",
          hint: "Elimina 'Because he was'"
        },
        {
          front:
            "Comprime: 'After she had saved her progress, she closed the tab.'",
          back: "Having saved her progress, she closed the tab.",
          hint: "Having + V3"
        }
      ]
    },
    dailyPractice: {
      duration: "4 min diarios",
      habits: [
        {
          id: "b2pt-h1",
          title: "Comprime una frase con Because",
          action:
            "Toma una oración con 'Because I...' y reescríbela empezando con -ing o 'Having...'.",
          frequency: "3 veces por semana"
        }
      ]
    }
  },

  /* ------------------------------------------------------------------ C1 */
  {
    slug: "c1-discourse-markers-cohesion",
    title: "Marcadores del Discurso, Matices y Cohesión en Conversación Larga",
    shortTitle: "Marcadores del Discurso",
    summary:
      "Estructura intervenciones largas con naturalidad usando That said, What it comes down to is, On balance y As far as... is concerned.",
    level: "C1",
    order: 21.5,
    category: "spoken-real",
    featured: true,
    estimatedMinutes: 9,
    labType: "none",
    realHooks: [
      {
        en: "The timeline is tight. That said, I think we can pull it off.",
        es: "El plazo es ajustado. Dicho esto, creo que podemos lograrlo.",
        highlight: "That said"
      },
      {
        en: "What it really comes down to is whether users find it intuitive.",
        es: "A fin de cuentas, todo se reduce a si los usuarios lo encuentran intuitivo.",
        highlight: "What it really comes down to"
      },
      {
        en: "On balance, simplifying the navigation was the smartest move.",
        es: "Haciendo balance, simplificar la navegación fue la jugada más inteligente.",
        highlight: "On balance"
      }
    ],
    spanishTraps: [
      {
        wrong: "In the other hand, it takes less time.",
        right: "On the other hand, it takes less time.",
        why: "La preposición fija siempre es 'On the other hand', nunca 'In'."
      },
      {
        wrong: "Actually, I want to change the topic: how is your family?",
        right: "On a different note / By the way, how is your family?",
        why: "'Actually' corrige o matiza un hecho; para girar el tema usa 'By the way' u 'On a different note'."
      }
    ],
    useCases: [
      {
        situation: "Reunión de estrategia",
        context: "Reconociendo un punto débil antes de defender una propuesta.",
        en: "Granted, the migration will take two days. Having said that, it eliminates months of maintenance.",
        es: "Es cierto que la migración tomará dos días. Dicho esto, elimina meses de mantenimiento.",
        takeaway:
          "Combina 'Granted,' + 'Having said that,' para persuadir con madurez C1."
      },
      {
        situation: "Cerrando un análisis",
        context: "Resumiendo tras evaluar pros y contras.",
        en: "All in all, the trade-off is well worth it.",
        es: "En conjunto, el equilibrio merece totalmente la pena.",
        takeaway:
          "'All in all' y 'On balance' cierran ideas sin sonar repetitivos."
      }
    ],
    quickDrills: [
      {
        id: "c1dm-1",
        type: "cloze",
        prompt: "Introduce un matiz tras reconocer un punto anterior:",
        sentence:
          "It's a bold redesign. ___, the layout is far easier to read.",
        options: ["That said", "In the other hand", "By the way", "Even"],
        answer: "That said",
        explanation:
          "'That said' (o 'Having said that') pivota suavemente hacia el contraste."
      },
      {
        id: "c1dm-2",
        type: "choice",
        prompt: "¿Qué expresión significa 'En esencia, todo se reduce a...'?",
        options: [
          "What it comes down to is...",
          "What it falls down to is...",
          "In the end of the line is...",
          "How it reduces is..."
        ],
        answer: "What it comes down to is...",
        explanation:
          "Colocación fija nativa muy común en reuniones, pódcasts y debates."
      },
      {
        id: "c1dm-3",
        type: "cloze",
        prompt: "Delimita un tema específico con precisión C1:",
        sentence: "As far as performance is ___, the build is already fast.",
        options: ["concerned", "referred", "related", "talking"],
        answer: "concerned",
        explanation: "Estructura fija: 'As far as [X] is concerned'."
      },
      {
        id: "c1dm-4",
        type: "order",
        prompt: "Ordena el cierre equilibrado:",
        options: ["On", "balance,", "it", "was", "the", "right", "call."],
        answer: "On balance, it was the right call.",
        explanation:
          "'On balance' = considerando todos los factores; 'the right call' = la decisión acertada."
      }
    ],
    neverForget: {
      mnemonicTitle: "Un marcador por giro: Reconoce → Pivota → Cierra",
      mnemonicRule:
        "Usa Granted para conceder, That said para girar, What it comes down to para enfocar y On balance para concluir.",
      visualAnchor:
        "Señales de autopista que guían a quien escucha sin perder el hilo.",
      recallCards: [
        {
          front: "¿Cómo dices 'En lo que respecta al presupuesto...' en C1?",
          back: "As far as the budget is concerned...",
          hint: "As far as ... is concerned"
        },
        {
          front: "Sinónimo natural de 'However' al hablar",
          back: "That said / Having said that",
          hint: "Suena fluido y menos acartonado que 'Nevertheless'"
        }
      ]
    },
    dailyPractice: {
      duration: "5 min diarios",
      habits: [
        {
          id: "c1dm-h1",
          title: "Opinión de 3 pasos",
          action:
            "Defiende una idea en 3 frases: 'Granted... That said... On balance...'.",
          frequency: "Diario"
        }
      ]
    }
  },
  {
    slug: "c1-advanced-register-diplomacy",
    title: "Registro Formal, Lenguaje Diplomático y Estructuras de Precisión",
    shortTitle: "Diplomacia y Registro C1",
    summary:
      "Domina el subjuntivo mandativo, el pasado de cortesía y el desacuerdo diplomático para negociaciones, entrevistas y escritos profesionales.",
    level: "C1",
    order: 22.8,
    category: "colloquial",
    featured: false,
    estimatedMinutes: 9,
    labType: "register-compare",
    labPreset: "work",
    realHooks: [
      {
        en: "I was wondering if we might revisit the scope before signing off.",
        es: "Me preguntaba si podríamos revisar el alcance antes de aprobar.",
        highlight: "I was wondering if we might"
      },
      {
        en: "It is essential that every applicant submit the form by Friday.",
        es: "Es fundamental que cada candidato envíe el formulario antes del viernes.",
        highlight: "that every applicant submit",
        note: "Subjuntivo mandativo: verbo en forma base sin '-s'."
      },
      {
        en: "I see where you're coming from, though I'm not entirely convinced it scales.",
        es: "Entiendo tu punto de vista, aunque no estoy del todo convencido de que escale.",
        highlight: "I see where you're coming from"
      }
    ],
    spanishTraps: [
      {
        wrong: "You are wrong about the deadline.",
        right:
          "I think there may be a slight misunderstanding about the deadline.",
        why: "En inglés profesional, la confrontación frontal suena brusca; el distanciamiento diplomático abre diálogo."
      },
      {
        wrong: "I suggest that he goes to the meeting.",
        right:
          "I suggest that he go to the meeting. / ...should go to the meeting.",
        why: "En registro formal el subjuntivo mantiene el verbo base ('go', 'be')."
      }
    ],
    useCases: [
      {
        situation: "Negociación o entrevista",
        context: "Pidiendo una mejora o cambio de fecha con tacto.",
        en: "Would it be at all possible to push the review back by a couple of days?",
        es: "¿Sería posible posponer la revisión un par de días?",
        takeaway:
          "'Would it be at all possible to...' es cortés sin sonar inseguro."
      },
      {
        situation: "Feedback constructivo",
        context: "Señalando un fallo técnico sin herir susceptibilidades.",
        en: "With respect, I think we might run into edge cases if we skip testing.",
        es: "Con todo respeto, creo que podríamos encontrar casos límite si omitimos las pruebas.",
        takeaway:
          "Suaviza con 'might' y enfoca el problema en 'we', no en 'you'."
      }
    ],
    quickDrills: [
      {
        id: "c1rd-1",
        type: "cloze",
        prompt: "Completa el subjuntivo formal correctamente:",
        sentence:
          "The committee insisted that the report ___ published immediately.",
        options: ["be", "is", "was", "being"],
        answer: "be",
        explanation:
          "Tras 'insist / recommend / demand + that', el subjuntivo usa la forma base 'be'."
      },
      {
        id: "c1rd-2",
        type: "choice",
        prompt: "¿Qué frase expresa desacuerdo diplomático en una reunión?",
        options: [
          "I see the appeal, though I'm not entirely convinced it's feasible.",
          "Your idea is bad and impossible.",
          "I don't agree with you at all, stop.",
          "That makes zero sense to anyone."
        ],
        answer:
          "I see the appeal, though I'm not entirely convinced it's feasible.",
        explanation:
          "Valida primero ('I see the appeal') y matiza con 'not entirely convinced'."
      },
      {
        id: "c1rd-3",
        type: "cloze",
        prompt: "Usa el pasado de cortesía para suavizar una petición:",
        sentence: "I ___ wondering if you had a minute to review this.",
        options: ["was", "am being", "have", "will"],
        answer: "was",
        explanation:
          "'I was wondering if...' crea distancia cortés y baja la presión."
      },
      {
        id: "c1rd-4",
        type: "order",
        prompt: "Ordena la validación empática antes de opinar:",
        options: ["I", "see", "where", "you're", "coming", "from."],
        answer: "I see where you're coming from.",
        explanation:
          "Expresión nativa clave para mostrar que escuchaste antes de matizar."
      }
    ],
    neverForget: {
      mnemonicTitle: "Valida → Suaviza → Propón",
      mnemonicRule:
        "En registro diplomático usa pasado de cortesía ('I was wondering'), modales suaves ('might/could') y subjuntivo en forma base tras 'recommend/insist that'.",
      visualAnchor: "Guante de terciopelo con criterio firme dentro.",
      recallCards: [
        {
          front: "Suaviza: 'Change the date to Thursday.'",
          back: "I was wondering if we might move it to Thursday.",
          hint: "Pasado de cortesía + might"
        },
        {
          front: "Corrige en formal: 'It is vital that she is informed.'",
          back: "It is vital that she be informed.",
          hint: "Subjuntivo mandativo usa 'be'"
        }
      ]
    },
    dailyPractice: {
      duration: "4 min diarios",
      habits: [
        {
          id: "c1rd-h1",
          title: "Reescribe un mensaje directo",
          action:
            "Toma una petición breve de hoy y pásala a versión diplomática con 'I was wondering if...'.",
          frequency: "3 veces por semana"
        }
      ]
    }
  },

  /* ------------------------------------------------------------------ C2 */
  {
    slug: "c2-irony-understatement-culture",
    title: "Ironía, Understatement, Humor Sutil y Pragmática Cultural",
    shortTitle: "Ironía y Understatement",
    summary:
      "Decodifica lo que los nativos quieren decir entre líneas: understatement, respuestas secas (deadpan), cortesía indirecta y humor cultural.",
    level: "C2",
    order: 23.5,
    category: "colloquial",
    featured: false,
    estimatedMinutes: 9,
    labType: "register-compare",
    labPreset: "daily",
    realHooks: [
      {
        en: "To put it mildly, the launch didn't quite go according to plan.",
        es: "Por decirlo suavemente, el lanzamiento no salió precisamente según lo planeado.",
        highlight: "To put it mildly / didn't quite"
      },
      {
        en: "That's not half bad—actually, it's brilliant.",
        es: "No está nada mal; de hecho, es brillante.",
        highlight: "not half bad"
      },
      {
        en: "I've certainly had smoother Mondays.",
        es: "Sin duda he tenido lunes más tranquilos.",
        highlight: "had smoother Mondays",
        note: "Understatement clásico para decir que el lunes fue caótico."
      }
    ],
    spanishTraps: [
      {
        wrong:
          "Tomar 'It's quite interesting' en tono plano británico como entusiasmo total.",
        right:
          "Leer contexto y entonación: suele significar 'tengo reservas o no me convence'.",
        why: "El understatement reduce el adjetivo a propósito; el tono de voz lleva el significado real."
      },
      {
        wrong: "Traducir 'Not bad at all!' como 'mediocre'.",
        right: "Entenderlo como un elogio genuino ('¡Muy bueno!').",
        why: "La doble negación atenuada (litote) es una forma nativa habitual de elogiar."
      }
    ],
    useCases: [
      {
        situation: "Aliviando tensión en un problema",
        context: "Reconociendo un error grande con calma y humor seco.",
        en: "Well, that's a bit of a setback—let's roll up our sleeves and fix it.",
        es: "Bueno, es un pequeño contratiempo; arremanguémonos y arreglémoslo.",
        takeaway: "El understatement desactiva el pánico y proyecta control."
      },
      {
        situation: "Charla cultural",
        context: "Reaccionando con ironía amable ante una lluvia torrencial.",
        en: "Lovely weather for a picnic, isn't it?",
        es: "Qué clima tan encantador para un picnic, ¿verdad?",
        takeaway:
          "La ironía situacional contrasta el adjetivo positivo con una realidad obvia."
      }
    ],
    quickDrills: [
      {
        id: "c2iu-1",
        type: "choice",
        prompt:
          "Si un nativo dice 'The traffic was a bit of a nightmare' tras llegar 2 horas tarde, usa:",
        options: [
          "Understatement (atenuación irónica)",
          "Subjuntivo formal",
          "Falso amigo",
          "Voz pasiva"
        ],
        answer: "Understatement (atenuación irónica)",
        explanation:
          "'A bit of a' suaviza 'nightmare' para sonar calmado e irónico."
      },
      {
        id: "c2iu-2",
        type: "choice",
        prompt:
          "¿Qué suele comunicar 'That's certainly an ambitious timeline' en tono escéptico?",
        options: [
          "Cree que el plazo es poco realista.",
          "Está seguro de que terminarán antes.",
          "No entendió la fecha.",
          "Quiere acortar aún más el plazo."
        ],
        answer: "Cree que el plazo es poco realista.",
        explanation:
          "'Certainly ambitious' es cortesía indirecta para advertir que el plazo es irreal."
      },
      {
        id: "c2iu-3",
        type: "cloze",
        prompt: "Completa la frase introductoria de atenuación:",
        sentence: "To put it ___, the server outage came at the worst time.",
        options: ["mildly", "strongly", "fast", "quiet"],
        answer: "mildly",
        explanation: "'To put it mildly' = por decirlo suavemente."
      },
      {
        id: "c2iu-4",
        type: "order",
        prompt: "Ordena el elogio atenuado (litote):",
        options: ["That's", "not", "half", "bad", "at", "all!"],
        answer: "That's not half bad at all!",
        explanation: "Forma muy natural de elogiar con sobriedad."
      }
    ],
    neverForget: {
      mnemonicTitle: "Menos volumen en las palabras = Más intención en el tono",
      mnemonicRule:
        "Fíjate en 'a bit of a', 'not quite', 'to put it mildly' y 'not half bad': atenúan la superficie para dejar que el contexto haga el resto.",
      visualAnchor: "Iceberg: 20% literal arriba, 80% intención debajo.",
      recallCards: [
        {
          front: "¿Qué significa 'To put it mildly'?",
          back: "Por decirlo suavemente (anuncia un understatement sobre algo fuerte).",
          hint: "Atenuador C2"
        },
        {
          front: "Interpreta 'I've had better days.'",
          back: "Hoy ha sido un día bastante malo (dicho con calma e ironía).",
          hint: "Understatement cotidiano"
        }
      ]
    },
    dailyPractice: {
      duration: "5 min diarios",
      habits: [
        {
          id: "c2iu-h1",
          title: "Caza de atenuaciones",
          action:
            "Al ver entrevistas o comedia en inglés, anota una frase donde digan menos de lo que sienten.",
          frequency: "3 veces por semana"
        }
      ]
    }
  },
  {
    slug: "c2-rhetoric-idiomatic-mastery",
    title: "Retórica, Metáforas Idiomáticas y Precisión Estilística Nativa",
    shortTitle: "Retórica y Metáforas C2",
    summary:
      "Eleva tu expresión oral y escrita reemplazando adverbios débiles por verbos precisos, estructuras paralelas y metáforas idiomáticas de impacto.",
    level: "C2",
    order: 24,
    category: "colloquial",
    featured: true,
    estimatedMinutes: 10,
    labType: "none",
    realHooks: [
      {
        en: "Good design doesn't add noise; it removes friction.",
        es: "El buen diseño no añade ruido; elimina fricción.",
        highlight: "doesn't add ...; it removes",
        note: "Antítesis y paralelismo para máxima recordación."
      },
      {
        en: "Changing the onboarding flow really moved the needle.",
        es: "Cambiar el flujo de inicio realmente marcó una diferencia medible.",
        highlight: "moved the needle"
      },
      {
        en: "Automation can be a double-edged sword if you lose sight of the user.",
        es: "La automatización puede ser un arma de doble filo si pierdes de vista al usuario.",
        highlight: "double-edged sword"
      }
    ],
    spanishTraps: [
      {
        wrong: "The meeting was very, very long and made me very tired.",
        right: "The meeting dragged on and left me completely drained.",
        why: "En C2 sustituyes 'very + adjetivo básico' por verbos y adjetivos de alta precisión ('dragged on', 'drained')."
      },
      {
        wrong:
          "Translate idioms word-for-word ('take the hair', 'in the fifth pine').",
        right:
          "Usa metáforas equivalentes nativas ('pull someone's leg', 'in the middle of nowhere').",
        why: "Las metáforas solo funcionan cuando pertenecen al imaginario real del inglés."
      }
    ],
    useCases: [
      {
        situation: "Presentación o ensayo",
        context: "Cerrando una ponencia con ritmo y claridad memorable.",
        en: "Our goal is simple: build something fast, intuitive, and built to last.",
        es: "Nuestro objetivo es simple: construir algo rápido, intuitivo y hecho para durar.",
        takeaway:
          "La tríada retórica (3 elementos paralelos) crea cadencia natural."
      },
      {
        situation: "Conversación profunda",
        context: "Analizando una decisión compleja con matices.",
        en: "We're at a crossroads—every silver lining comes with its own trade-off.",
        es: "Estamos en una encrucijada; cada lado positivo trae su propia concesión.",
        takeaway: "Combina metáforas precisas sin recargar la oración."
      }
    ],
    quickDrills: [
      {
        id: "c2rm-1",
        type: "choice",
        prompt: "¿Qué alternativa C2 reemplaza mejor 'very tired'?",
        options: ["drained", "more tired", "big tired", "heavy sleepy"],
        answer: "drained",
        explanation:
          "'Drained' (o 'exhausted / worn out') comunica agotamiento sin muletillas."
      },
      {
        id: "c2rm-2",
        type: "choice",
        prompt: "¿Qué significa la metáfora 'move the needle'?",
        options: [
          "Generar un cambio o impacto medible",
          "Coser algo rápido",
          "Cambiar de tema en una reunión",
          "Aplazar un problema"
        ],
        answer: "Generar un cambio o impacto medible",
        explanation:
          "Alude a mover la aguja de un medidor: provocar resultados visibles."
      },
      {
        id: "c2rm-3",
        type: "cloze",
        prompt: "Completa la expresión para 'el lado positivo de algo malo':",
        sentence: "Every cloud has a silver ___.",
        options: ["lining", "edge", "border", "shine"],
        answer: "lining",
        explanation:
          "Modismo clásico: 'silver lining' = lado positivo escondido."
      },
      {
        id: "c2rm-4",
        type: "order",
        prompt: "Ordena la antítesis paralela:",
        options: ["Speed", "wins", "attention;", "clarity", "wins", "trust."],
        answer: "Speed wins attention; clarity wins trust.",
        explanation:
          "Misma estructura rítmica en ambas mitades = máxima fuerza retórica."
      }
    ],
    neverForget: {
      mnemonicTitle:
        "Corta 'very' · Elige el verbo exacto · Usa ritmo paralelo",
      mnemonicRule:
        "Prefiere un verbo preciso a dos palabras débiles y usa contrastes simétricos (A does X; B does Y) cuando quieras que tu idea quede grabada.",
      visualAnchor: "Bisturí de precisión en lugar de pincel grueso.",
      recallCards: [
        {
          front:
            "Reemplaza: 'walk slowly', 'look quickly', 'improve completely'",
          back: "stroll, glance, overhaul",
          hint: "Un verbo exacto elimina el adverbio"
        },
        {
          front: "¿Cómo dices 'arma de doble filo' en inglés?",
          back: "a double-edged sword",
          hint: "Metáfora idiomática exacta"
        }
      ]
    },
    dailyPractice: {
      duration: "5 min diarios",
      habits: [
        {
          id: "c2rm-h1",
          title: "Dieta sin 'very'",
          action:
            "Reescribe 2 frases de hoy eliminando 'very' y cambiando el adjetivo/verbo por uno más preciso.",
          frequency: "Diario"
        }
      ]
    }
  }
]
