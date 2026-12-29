import type { ModuleEntry } from "@/features/modules/types"

/** Lecciones adicionales de fundamentos A1 y consolidación A2. */
export const EXTRA_FOUNDATION_MODULES: ModuleEntry[] = [
  /* ------------------------------------------------------------------ A1 */
  {
    slug: "a1-verb-to-be",
    title: "El Verbo To Be (am, is, are): Identidad, Estados y Contracciones",
    shortTitle: "Verbo To Be",
    summary:
      "Domina am, is y are en afirmativo, negativo y pregunta, con contracciones reales y los usos donde el español emplea «tener» o «hacer».",
    level: "A1",
    order: 0.5,
    category: "core-grammar",
    featured: true,
    estimatedMinutes: 8,
    labType: "none",
    realHooks: [
      {
        en: "I'm ready whenever you are.",
        es: "Estoy listo cuando tú lo estés.",
        highlight: "I'm / you are",
        note: "Al final de una frase nunca contraigas el verbo To Be ('you are', nunca 'you're')."
      },
      {
        en: "She isn't from here, she's from Colombia.",
        es: "Ella no es de aquí, es de Colombia.",
        highlight: "isn't / she's"
      },
      {
        en: "Are you hungry or just tired?",
        es: "¿Tienes hambre o solo estás cansado?",
        highlight: "Are you hungry",
        note: "Para preguntar con To Be simplemente inviertes verbo + sujeto; sin 'do'."
      }
    ],
    spanishTraps: [
      {
        wrong: "Do you are a student?",
        right: "Are you a student?",
        why: "El verbo To Be es su propio auxiliar: nunca lo mezcles con 'do' o 'does'."
      },
      {
        wrong: "I have 22 years and I have cold.",
        right: "I'm 22 and I'm cold.",
        why: "Edad, frío, calor, hambre, sed, sueño y miedo siempre se expresan con To Be."
      },
      {
        wrong: "They is my best friends.",
        right: "They're my best friends.",
        why: "Plurales (we, you, they) siempre llevan 'are', nunca 'is'."
      }
    ],
    useCases: [
      {
        situation: "Presentación inicial",
        context: "Conociendo a alguien en clase, trabajo o un viaje.",
        en: "Hi, I'm Mateo. I'm 23 and I'm really excited to be here.",
        es: "Hola, soy Mateo. Tengo 23 años y estoy muy emocionado de estar aquí.",
        takeaway:
          "Usa contracciones ('I'm') para sonar cercano y natural desde el primer segundo."
      },
      {
        situation: "Preguntas rápidas",
        context: "Confirmando si alguien está libre o cómo se siente.",
        en: "Are you free right now? I'm not busy anymore.",
        es: "¿Estás libre ahora mismo? Ya no estoy ocupado.",
        takeaway: "En negativa usa 'I'm not', 'isn't' o 'aren't'."
      }
    ],
    quickDrills: [
      {
        id: "a1be-1",
        type: "cloze",
        prompt: "Completa la pregunta con la forma correcta de To Be:",
        sentence: "___ your parents at home today?",
        options: ["Are", "Is", "Do", "Am"],
        answer: "Are",
        explanation:
          "'Your parents' equivale a 'they' (plural), así que lleva 'Are'."
      },
      {
        id: "a1be-2",
        type: "choice",
        prompt: "¿Cómo dices 'Tengo sed y sueño' en inglés natural?",
        options: [
          "I'm thirsty and sleepy.",
          "I have thirst and sleep.",
          "I am have thirsty.",
          "I'm thirst and have sleep."
        ],
        answer: "I'm thirsty and sleepy.",
        explanation:
          "Las sensaciones físicas en inglés siempre usan To Be + adjetivo."
      },
      {
        id: "a1be-3",
        type: "error",
        prompt: "Detecta la palabra incorrecta en esta pregunta:",
        sentence: "Do you are ready to leave now?",
        options: ["Do", "you", "ready", "leave"],
        answer: "Do",
        explanation:
          "Con To Be no existe el auxiliar 'Do': 'Are you ready to leave now?'."
      },
      {
        id: "a1be-4",
        type: "order",
        prompt: "Ordena la oración negativa correctamente:",
        options: ["He", "isn't", "in", "the", "office", "today."],
        answer: "He isn't in the office today.",
        explanation: "Orden estándar: Sujeto + isn't + lugar + tiempo."
      }
    ],
    neverForget: {
      mnemonicTitle: "To Be = Ser, Estar y Sensaciones",
      mnemonicRule:
        "Si puedes reemplazarlo por identidad, ubicación, edad o sensación física, usa am / is / are y pregúntalo poniéndolo al frente sin 'do'.",
      visualAnchor:
        "Tres llaves que abren solas la puerta: AM (yo), IS (uno solo), ARE (varios o tú).",
      recallCards: [
        {
          front: "¿Cómo preguntas '¿Tienes hambre?' en inglés?",
          back: "Are you hungry?",
          hint: "To Be al frente + adjetivo"
        },
        {
          front: "¿Por qué está mal 'I have 20 years'?",
          back: "Porque la edad usa To Be: I'm 20 (years old).",
          hint: "Edad = To Be"
        },
        {
          front: "Traduce: 'Ellos no están aquí todavía.'",
          back: "They aren't here yet.",
          hint: "Plural negativo con aren't"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a1be-h1",
          title: "Describe tu estado actual en voz alta",
          action: "Di 3 frases reales con I'm... (edad, ánimo, lugar).",
          frequency: "Cada mañana"
        },
        {
          id: "a1be-h2",
          title: "Haz 2 preguntas sin 'do'",
          action:
            "Formula mentalmente preguntas rápidas con 'Is it...?' y 'Are you...?'.",
          frequency: "Al mediodía"
        }
      ]
    }
  },
  {
    slug: "a1-pronouns-possessives",
    title:
      "Pronombres, Posesivos ('s / my / mine) y Demostrativos (this / that)",
    shortTitle: "Pronombres y Posesivos",
    summary:
      "Diferencia sujetos, objetos, posesivos con y sin sustantivo, el posesivo sajón ('s) y los demostrativos según cercanía y número.",
    level: "A1",
    order: 1.5,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 8,
    labType: "none",
    realHooks: [
      {
        en: "Is this jacket yours or mine?",
        es: "¿Esta chaqueta es tuya o mía?",
        highlight: "this / yours / mine"
      },
      {
        en: "Call me when you get to Ana's place.",
        es: "Llámame cuando llegues a casa de Ana.",
        highlight: "me / Ana's place",
        note: "Con personas usa siempre el posesivo sajón ('s), no 'the place of Ana'."
      },
      {
        en: "Those shoes look great on him.",
        es: "Esos zapatos le quedan geniales a él.",
        highlight: "Those / him"
      }
    ],
    spanishTraps: [
      {
        wrong: "The car of my brother is new.",
        right: "My brother's car is new.",
        why: "Para pertenencia de personas usa poseedor + 's + objeto."
      },
      {
        wrong: "This phone is my.",
        right: "This phone is mine.",
        why: "'My' siempre necesita un sustantivo detrás ('my phone'); solo va 'mine'."
      },
      {
        wrong: "Look at this keys!",
        right: "Look at these keys!",
        why: "'Keys' es plural y está cerca: usa 'these' (/ðiːz/), no 'this'."
      }
    ],
    useCases: [
      {
        situation: "En la oficina o clase",
        context: "Identificando objetos propios y ajenos.",
        en: "That notebook is hers, and these headphones are mine.",
        es: "Ese cuaderno es suyo (de ella) y estos audífonos son míos.",
        takeaway: "Compara lejos singular (that) vs. cerca plural (these)."
      },
      {
        situation: "Hablando de amigos",
        context: "Usando pronombres objeto después de verbos y preposiciones.",
        en: "I'm going with them—can you send us the location?",
        es: "Voy con ellos, ¿nos puedes enviar la ubicación?",
        takeaway:
          "Después de un verbo o preposición usa me, him, her, us, them."
      }
    ],
    quickDrills: [
      {
        id: "a1pp-1",
        type: "cloze",
        prompt: "Elige el pronombre posesivo correcto (sin sustantivo detrás):",
        sentence: "This seat isn't yours—it's ___.",
        options: ["mine", "my", "me", "I"],
        answer: "mine",
        explanation: "Cuando no repites el sustantivo ('seat'), usas 'mine'."
      },
      {
        id: "a1pp-2",
        type: "choice",
        prompt: "¿Cómo dices 'El portátil de Carlos' de forma natural?",
        options: [
          "Carlos's laptop",
          "The laptop of Carlos",
          "Laptop Carlos",
          "The Carlos laptop"
        ],
        answer: "Carlos's laptop",
        explanation:
          "Con personas se usa el posesivo sajón: nombre + 's + objeto."
      },
      {
        id: "a1pp-3",
        type: "cloze",
        prompt: "Completa con el demostrativo plural para objetos lejanos:",
        sentence: "Can you pass me ___ folders over there?",
        options: ["those", "these", "that", "this"],
        answer: "those",
        explanation:
          "'Folders' es plural y 'over there' indica distancia → 'those'."
      },
      {
        id: "a1pp-4",
        type: "error",
        prompt: "Encuentra el error de pronombre objeto:",
        sentence: "She gave the keys to I yesterday.",
        options: ["She", "gave", "I", "yesterday"],
        answer: "I",
        explanation:
          "Después de la preposición 'to' va el pronombre objeto 'me'."
      }
    ],
    neverForget: {
      mnemonicTitle: "Acompañado (my) vs. Solo (mine)",
      mnemonicRule:
        "Si el sustantivo aparece después, usa my/your/her/our/their; si desaparece, ponle el escudo: mine/yours/hers/ours/theirs.",
      visualAnchor: "Cerca = i/ee (this/these). Lejos = a/o (that/those).",
      recallCards: [
        {
          front: "Diferencia entre its e it's",
          back: "its = posesivo (su); it's = it is / it has.",
          hint: "El apóstrofo siempre indica letras omitidas"
        },
        {
          front: "Traduce: 'La casa de mis padres'",
          back: "My parents' house",
          hint: "Plural en -s lleva solo apóstrofo al final"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a1pp-h1",
          title: "Señala 4 objetos cercanos y lejanos",
          action:
            "Di frases con this, these, that y those usando objetos de tu cuarto.",
          frequency: "Una vez al día"
        }
      ]
    }
  },
  {
    slug: "a1-there-is-quantifiers",
    title: "There is / There are, Some / Any y Cantidades (much, many, a lot)",
    shortTitle: "There is & Cantidades",
    summary:
      "Aprende a describir qué existe en un lugar con there is / there are y a elegir sin dudar entre some, any, much, many y a lot of.",
    level: "A1",
    order: 2.5,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 8,
    labType: "none",
    realHooks: [
      {
        en: "There's a great coffee shop around the corner.",
        es: "Hay una cafetería genial a la vuelta de la esquina.",
        highlight: "There's"
      },
      {
        en: "Are there any seats left near the window?",
        es: "¿Quedan asientos libres cerca de la ventana?",
        highlight: "Are there any"
      },
      {
        en: "We don't have much time, so let's keep it brief.",
        es: "No tenemos mucho tiempo, así que seamos breves.",
        highlight: "much time"
      }
    ],
    spanishTraps: [
      {
        wrong: "In this neighborhood have many restaurants.",
        right: "There are a lot of restaurants in this neighborhood.",
        why: "Nunca traduzcas 'hay' como 'have'; usa 'there is' o 'there are'."
      },
      {
        wrong: "I don't have some money on me.",
        right: "I don't have any money on me.",
        why: "En frases negativas siempre se usa 'any', no 'some'."
      },
      {
        wrong: "How many water do you drink?",
        right: "How much water do you drink?",
        why: "'Water' es incontable, por eso lleva 'how much'."
      }
    ],
    useCases: [
      {
        situation: "Describiendo tu ciudad",
        context: "Explicándole a un amigo qué hay cerca de tu casa.",
        en: "There's a quiet park across the street and there are plenty of bakeries nearby.",
        es: "Hay un parque tranquilo cruzando la calle y hay muchas panaderías cerca.",
        takeaway:
          "Alterna 'There's' (singular) y 'there are' (plural) con naturalidad."
      },
      {
        situation: "En la cocina o restaurante",
        context: "Ofreciendo algo o preguntando si queda algún ingrediente.",
        en: "Would you like some tea? There isn't any coffee left.",
        es: "¿Quieres un poco de té? Ya no queda café.",
        takeaway:
          "Usa 'some' en ofertas corteses ('Would you like some...?') y 'any' en negativas."
      }
    ],
    quickDrills: [
      {
        id: "a1tq-1",
        type: "cloze",
        prompt: "Completa la oración para indicar existencia en plural:",
        sentence: "___ three meetings on my calendar today.",
        options: ["There are", "There is", "Have", "It is"],
        answer: "There are",
        explanation: "'Three meetings' es plural → 'There are'."
      },
      {
        id: "a1tq-2",
        type: "cloze",
        prompt: "Elige el cuantificador correcto en pregunta negativa/abierta:",
        sentence: "Do you have ___ questions about the lesson?",
        options: ["any", "some", "much", "a"],
        answer: "any",
        explanation: "En preguntas abiertas con plural usamos 'any'."
      },
      {
        id: "a1tq-3",
        type: "choice",
        prompt:
          "¿Cuál opción es natural y correcta para un sustantivo incontable?",
        options: [
          "There isn't much traffic tonight.",
          "There aren't many traffic tonight.",
          "There isn't many traffic tonight.",
          "Not have much traffic tonight."
        ],
        answer: "There isn't much traffic tonight.",
        explanation: "'Traffic' es incontable → singular 'isn't' + 'much'."
      },
      {
        id: "a1tq-4",
        type: "order",
        prompt: "Arma la oferta educada con 'some':",
        options: ["Would", "you", "like", "some", "cold", "water?"],
        answer: "Would you like some cold water?",
        explanation:
          "Las ofertas y peticiones corteses llevan 'some' aunque sean preguntas."
      }
    ],
    neverForget: {
      mnemonicTitle: "Some afirma y ofrece · Any niega y pregunta",
      mnemonicRule:
        "Para 'hay' usa There's (1 o incontable) / There are (2+). En cantidades, 'a lot of' es tu comodín seguro en afirmativo.",
      visualAnchor:
        "Caja 1 = There's · Varias cajas = There are · Oferta amable = Some.",
      recallCards: [
        {
          front: "¿Por qué decimos 'Would you like some coffee?' y no 'any'?",
          back: "Porque al ofrecer algo esperamos un 'sí', y en ofertas amables se usa 'some'.",
          hint: "Ofertas = some"
        },
        {
          front: "Traduce: 'No hay mucha gente aquí.'",
          back: "There aren't many people here.",
          hint: "'People' es plural contable"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a1tq-h1",
          title: "Escanea tu escritorio",
          action:
            "Di 2 frases con 'There's...' y 2 con 'There are...' sobre lo que ves.",
          frequency: "Diario"
        }
      ]
    }
  },
  {
    slug: "a1-present-continuous",
    title: "Presente Continuo vs. Presente Simple: Ahora Mismo vs. Rutina",
    shortTitle: "Presente Continuo",
    summary:
      "Aprende cuándo usar am/is/are + -ing para acciones en curso o etapas temporales y qué verbos de estado nunca llevan -ing.",
    level: "A1",
    order: 3.5,
    category: "tenses",
    featured: true,
    estimatedMinutes: 8,
    labType: "tense-timeline",
    labPreset: "present-continuous",
    realHooks: [
      {
        en: "I'm studying English every morning this month.",
        es: "Estoy estudiando inglés cada mañana este mes.",
        highlight: "I'm studying",
        note: "También sirve para hábitos temporales ('this week', 'this month')."
      },
      {
        en: "What are you working on right now?",
        es: "¿En qué estás trabajando ahora mismo?",
        highlight: "are you working"
      },
      {
        en: "I understand what you mean, even if I disagree.",
        es: "Entiendo lo que quieres decir, aunque no esté de acuerdo.",
        highlight: "I understand",
        note: "'Understand' es verbo de estado: nunca digas 'I am understanding'."
      }
    ],
    spanishTraps: [
      {
        wrong: "I am knowing the answer.",
        right: "I know the answer.",
        why: "'Know' es un estado mental, no una acción en movimiento; no lleva -ing."
      },
      {
        wrong: "Look! It rains outside.",
        right: "Look! It's raining outside.",
        why: "Si está ocurriendo justo ahora ('Look!'), el inglés exige Present Continuous."
      },
      {
        wrong: "Usually I'm waking up at 7.",
        right: "I usually wake up at 7.",
        why: "Rutinas permanentes ('usually', 'every day') van en Present Simple."
      }
    ],
    useCases: [
      {
        situation: "Llamada o mensaje",
        context: "Explicando qué haces justo en este momento.",
        en: "Hey, I'm cooking dinner right now—can I call you back in ten minutes?",
        es: "Hola, estoy cocinando la cena ahora mismo, ¿te puedo devolver la llamada en diez minutos?",
        takeaway: "Combina 'I'm + -ing' con 'right now' para acciones en vivo."
      },
      {
        situation: "Hablando de tu semana",
        context: "Contrastando tu trabajo habitual con un proyecto temporal.",
        en: "I normally work from home, but this week I'm visiting our clients in person.",
        es: "Normalmente trabajo desde casa, pero esta semana estoy visitando a nuestros clientes en persona.",
        takeaway:
          "Present Simple = rutina fija; Present Continuous = excepción temporal."
      }
    ],
    quickDrills: [
      {
        id: "a1pc-1",
        type: "cloze",
        prompt:
          "Elige el tiempo correcto para una acción que ocurre justo ahora:",
        sentence: "Quiet, please! The baby ___.",
        options: ["is sleeping", "sleeps", "sleep", "sleeping"],
        answer: "is sleeping",
        explanation:
          "'Quiet, please!' indica que la acción sucede en este instante."
      },
      {
        id: "a1pc-2",
        type: "choice",
        prompt: "¿Qué pregunta significa '¿A qué te dedicas?'",
        options: [
          "What do you do?",
          "What are you doing?",
          "What you do?",
          "Are you doing what?"
        ],
        answer: "What do you do?",
        explanation:
          "Present Simple pregunta por ocupación/rutina; Continuous pregunta por el momento actual."
      },
      {
        id: "a1pc-3",
        type: "choice",
        prompt: "Selecciona la frase correcta con verbo de estado:",
        options: [
          "I need a quick break.",
          "I am needing a quick break.",
          "I needing a quick break.",
          "I'm need a quick break."
        ],
        answer: "I need a quick break.",
        explanation:
          "'Need' es un verbo de estado y no se usa en forma continua."
      },
      {
        id: "a1pc-4",
        type: "order",
        prompt: "Ordena la pregunta en Presente Continuo:",
        options: ["Why", "are", "you", "smiling", "like", "that?"],
        answer: "Why are you smiling like that?",
        explanation: "Fórmula: WH + am/is/are + sujeto + verbo-ing?"
      }
    ],
    neverForget: {
      mnemonicTitle: "Foto en vivo (-ing) vs. Calendario fijo (Simple)",
      mnemonicRule:
        "Usa am/is/are + -ing si ocurre ahora o solo esta temporada; usa Present Simple para rutinas y verbos mentales (know, want, need, like).",
      visualAnchor:
        "Botón REC grabando ahora = -ing. Icono de calendario repetitivo = Simple.",
      recallCards: [
        {
          front: "Diferencia entre 'What do you do?' y 'What are you doing?'",
          back: "'What do you do?' = tu profesión. 'What are you doing?' = qué haces ahora mismo.",
          hint: "Rutina vs. instante actual"
        },
        {
          front: "Menciona 4 verbos de estado que no llevan -ing",
          back: "know, understand, want, need (también like, love, believe, remember).",
          hint: "Verbos de mente y preferencia"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a1pc-h1",
          title: "Narra 2 acciones en vivo",
          action:
            "Di en voz alta lo que estás haciendo ahora mismo con 'I'm + -ing'.",
          frequency: "Dos veces al día"
        }
      ]
    }
  },
  {
    slug: "a1-can-time-routines",
    title: "Can / Can't, La Hora, Fechas y Rutinas Diarias",
    shortTitle: "Can, Hora y Rutinas",
    summary:
      "Expresa habilidades y permisos con can/can't, di la hora y las fechas con seguridad y domina los verbos de tu rutina diaria.",
    level: "A1",
    order: 4.8,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 7,
    labType: "none",
    realHooks: [
      {
        en: "Can you meet at quarter past three?",
        es: "¿Puedes reunirte a las tres y cuarto?",
        highlight: "Can you / quarter past three"
      },
      {
        en: "I usually wake up at 6:30 and grab a quick shower.",
        es: "Normalmente me despierto a las 6:30 y me doy una ducha rápida.",
        highlight: "wake up at 6:30"
      },
      {
        en: "My birthday is on October twelfth.",
        es: "Mi cumpleaños es el doce de octubre.",
        highlight: "on October twelfth",
        note: "Las fechas siempre llevan 'on' y número ordinal (first, second, third, twelfth)."
      }
    ],
    spanishTraps: [
      {
        wrong: "She cans play the guitar very well.",
        right: "She can play the guitar very well.",
        why: "'Can' es modal: nunca agrega '-s' en tercera persona ni usa 'to' después."
      },
      {
        wrong: "I can to swim.",
        right: "I can swim.",
        why: "Después de 'can / can't' el verbo va directo sin 'to'."
      },
      {
        wrong: "The meeting is in Monday at the 9.",
        right: "The meeting is on Monday at 9.",
        why: "Días = ON, horas exactas = AT sin artículo 'the'."
      }
    ],
    useCases: [
      {
        situation: "Agendando un encuentro",
        context: "Acordando hora y fecha por mensaje.",
        en: "Can we move our call to Friday, May fifth, at 10:30 AM?",
        es: "¿Podemos mover nuestra llamada al viernes 5 de mayo a las 10:30 AM?",
        takeaway: "Día + fecha ordinal + at + hora."
      },
      {
        situation: "Contando tu rutina",
        context: "Explicando un día típico de forma fluida.",
        en: "I get up at seven, have breakfast, and start work around eight thirty.",
        es: "Me levanto a las siete, desayuno y empiezo a trabajar alrededor de las ocho y media.",
        takeaway:
          "'Have breakfast / lunch / dinner' es la forma natural (no 'take breakfast')."
      }
    ],
    quickDrills: [
      {
        id: "a1cr-1",
        type: "choice",
        prompt: "Elige la oración correcta con 'can':",
        options: [
          "He can drive a manual car.",
          "He cans drive a manual car.",
          "He can to drive a manual car.",
          "Does he can drive a manual car?"
        ],
        answer: "He can drive a manual car.",
        explanation:
          "'Can' nunca cambia con 'he/she/it' y va seguido del verbo base sin 'to'."
      },
      {
        id: "a1cr-2",
        type: "cloze",
        prompt: "Completa con las preposiciones correctas de fecha y hora:",
        sentence: "The flight leaves ___ Tuesday ___ 6:45 AM.",
        options: ["on / at", "in / at", "at / on", "on / in"],
        answer: "on / at",
        explanation: "Días de la semana usan 'on'; horas de reloj usan 'at'."
      },
      {
        id: "a1cr-3",
        type: "choice",
        prompt: "¿Cómo se lee en voz alta la fecha 'July 3'?",
        options: [
          "July third",
          "July three",
          "The three of July",
          "July threeth"
        ],
        answer: "July third",
        explanation:
          "Las fechas en inglés siempre se pronuncian con números ordinales (1st, 2nd, 3rd...)."
      },
      {
        id: "a1cr-4",
        type: "order",
        prompt: "Ordena la petición amable con 'can':",
        options: ["Can", "you", "help", "me", "for", "a", "second?"],
        answer: "Can you help me for a second?",
        explanation: "Can + sujeto + verbo base + objeto."
      }
    ],
    neverForget: {
      mnemonicTitle: "Can desnudo · Días ON · Horas AT",
      mnemonicRule:
        "Después de 'can' el verbo va limpio (sin -s y sin to). Para agendar, recuerda: ON para días/fechas y AT para la hora exacta.",
      visualAnchor: "Reloj = AT · Hoja de calendario = ON · Mes/Año = IN.",
      recallCards: [
        {
          front: "Traduce: 'Ella sabe cocinar muy bien.'",
          back: "She can cook really well.",
          hint: "Habilidad aprendida = can"
        },
        {
          front: "¿Cómo dices 'desayunar' en inglés natural?",
          back: "have breakfast",
          hint: "Verbo 'have' para comidas"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a1cr-h1",
          title: "Di la hora en inglés al mirar el reloj",
          action: "Pronuncia 'It's...' cada vez que mires la hora hoy.",
          frequency: "3 veces al día"
        }
      ]
    }
  },

  /* ------------------------------------------------------------------ A2 */
  {
    slug: "a2-past-continuous-when-while",
    title:
      "Pasado Continuo (was/were + -ing) vs. Pasado Simple con When y While",
    shortTitle: "Pasado Continuo",
    summary:
      "Cuenta anécdotas combinando la escena en progreso (was/were + -ing) con la acción que interrumpe (Past Simple) usando when y while.",
    level: "A2",
    order: 5.5,
    category: "tenses",
    featured: true,
    estimatedMinutes: 8,
    labType: "tense-timeline",
    labPreset: "past-continuous",
    realHooks: [
      {
        en: "I was taking a shower when my phone rang.",
        es: "Me estaba duchando cuando sonó mi teléfono.",
        highlight: "was taking / rang"
      },
      {
        en: "While we were waiting for the train, it started to pour.",
        es: "Mientras esperábamos el tren, empezó a diluviar.",
        highlight: "While we were waiting"
      },
      {
        en: "What were you doing at 9 PM last night?",
        es: "¿Qué estabas haciendo anoche a las 9 PM?",
        highlight: "were you doing"
      }
    ],
    spanishTraps: [
      {
        wrong: "You was working when I called.",
        right: "You were working when I called.",
        why: "'You' (singular o plural) siempre usa 'were', nunca 'was'."
      },
      {
        wrong: "When I was walking home, I was seeing my friend.",
        right: "While I was walking home, I saw my friend.",
        why: "El evento puntual que interrumpe ('saw') va en Past Simple, no en continuo."
      },
      {
        wrong: "During I was eating, she arrived.",
        right: "While I was eating, she arrived.",
        why: "'During' va antes de un sustantivo ('during dinner'); antes de sujeto + verbo usa 'while'."
      }
    ],
    useCases: [
      {
        situation: "Contando una anécdota",
        context: "Explicando por qué no contestaste una llamada.",
        en: "Sorry I missed your call—I was driving when you texted me.",
        es: "Perdón que no atendí tu llamada, estaba manejando cuando me escribiste.",
        takeaway:
          "Acción larga ('was driving') + when + evento puntual ('texted')."
      },
      {
        situation: "Describiendo dos acciones paralelas",
        context: "Narrando cómo se dividieron tareas en casa o en equipo.",
        en: "She was preparing the slides while I was double-checking the numbers.",
        es: "Ella estaba preparando las diapositivas mientras yo verificaba los números.",
        takeaway: "Usa 'while' para unir dos acciones simultáneas en progreso."
      }
    ],
    quickDrills: [
      {
        id: "a2pc-1",
        type: "cloze",
        prompt: "Completa la escena interrumpida:",
        sentence: "We ___ dinner when the lights suddenly went out.",
        options: ["were having", "had", "was having", "are having"],
        answer: "were having",
        explanation: "Acción larga en progreso ('we') → 'were having'."
      },
      {
        id: "a2pc-2",
        type: "cloze",
        prompt: "Elige el conector correcto antes de sujeto + verbo:",
        sentence: "___ I was walking to work, I listened to a podcast.",
        options: ["While", "During", "For", "Since"],
        answer: "While",
        explanation:
          "Antes de una cláusula completa (sujeto + verbo) se usa 'While', nunca 'During'."
      },
      {
        id: "a2pc-3",
        type: "error",
        prompt: "Detecta el error de concordancia:",
        sentence: "They was playing soccer when it started to rain.",
        options: ["They", "was", "playing", "started"],
        answer: "was",
        explanation: "Con 'they' el pasado de To Be es 'were'."
      },
      {
        id: "a2pc-4",
        type: "order",
        prompt: "Ordena la pregunta sobre ayer a una hora exacta:",
        options: ["What", "were", "you", "doing", "at", "noon?"],
        answer: "What were you doing at noon?",
        explanation: "WH + was/were + sujeto + verbo-ing?"
      }
    ],
    neverForget: {
      mnemonicTitle: "Película de fondo (was/were -ing) + Flash (Past Simple)",
      mnemonicRule:
        "Past Continuous dibuja el fondo continuo; Past Simple dispara el evento rápido. 'While' ama el -ing; 'During' solo acepta sustantivos.",
      visualAnchor:
        "Línea ondulada larga (was walking) cortada por una X puntual (saw).",
      recallCards: [
        {
          front: "Diferencia entre 'while' y 'during'",
          back: "while + sujeto + verbo (while I was studying); during + sustantivo (during the class).",
          hint: "Cláusula vs. sustantivo"
        },
        {
          front: "Traduce: 'Estaba lloviendo cuando salí de casa.'",
          back: "It was raining when I left home.",
          hint: "Fondo continuo + acción corta"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a2pc-h1",
          title: "Una mini-escena de ayer",
          action:
            "Combina una frase con 'I was ... when ...' sobre algo que pasó ayer.",
          frequency: "Cada noche"
        }
      ]
    }
  },
  {
    slug: "a2-adverbs-adjective-order",
    title: "Adverbios de Frecuencia, Modo (-ly) y Orden Real de Adjetivos",
    shortTitle: "Adverbios y Adjetivos",
    summary:
      "Coloca always/never/usually en el sitio exacto, distingue good vs. well y ordena adjetivos antes del sustantivo sin sonar traducido.",
    level: "A2",
    order: 6.5,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 7,
    labType: "none",
    realHooks: [
      {
        en: "She always arrives early and explains things clearly.",
        es: "Ella siempre llega temprano y explica las cosas con claridad.",
        highlight: "always arrives / clearly"
      },
      {
        en: "He's never late for morning standups.",
        es: "Él nunca llega tarde a las reuniones de la mañana.",
        highlight: "is never",
        note: "Con To Be, el adverbio de frecuencia va DESPUÉS del verbo."
      },
      {
        en: "You handled that conversation really well.",
        es: "Manejaste esa conversación muy bien.",
        highlight: "really well"
      }
    ],
    spanishTraps: [
      {
        wrong: "You speak English very good.",
        right: "You speak English really well.",
        why: "'Good' describe sustantivos (good English); 'well' describe cómo haces la acción (speak well)."
      },
      {
        wrong: "I drink always coffee in the morning.",
        right: "I always drink coffee in the morning.",
        why: "El adverbio de frecuencia va ANTES del verbo de acción, nunca entre verbo y objeto."
      },
      {
        wrong: "She has two reds notebooks.",
        right: "She has two red notebooks.",
        why: "Los adjetivos en inglés jamás llevan plural '-s'."
      }
    ],
    useCases: [
      {
        situation: "Dando retroalimentación",
        context: "Elogiando el trabajo o presentación de alguien.",
        en: "That was a really clear presentation—you explained the tricky parts effortlessly.",
        es: "Esa fue una presentación muy clara; explicaste las partes difíciles sin esfuerzo.",
        takeaway:
          "Adjetivo antes del sustantivo ('clear presentation'), adverbio modificando el verbo ('explained effortlessly')."
      },
      {
        situation: "Hablando de hábitos",
        context: "Explicando con qué frecuencia haces ejercicio o estudias.",
        en: "I hardly ever skip my morning walk, and I'm usually back by eight.",
        es: "Casi nunca me salto mi caminata matutina y normalmente estoy de vuelta para las ocho.",
        takeaway:
          "Observa 'hardly ever skip' (antes del verbo) vs. 'I'm usually' (después de To Be)."
      }
    ],
    quickDrills: [
      {
        id: "a2aa-1",
        type: "choice",
        prompt: "Elige la posición correcta del adverbio de frecuencia:",
        options: [
          "She is always cheerful in the morning.",
          "She always is cheerful in the morning.",
          "Always she is cheerful in the morning.",
          "She is cheerful always in the morning."
        ],
        answer: "She is always cheerful in the morning.",
        explanation: "Con el verbo To Be, el adverbio va después de am/is/are."
      },
      {
        id: "a2aa-2",
        type: "cloze",
        prompt: "Completa con el adverbio de modo correcto:",
        sentence: "He drives very ___ when it rains.",
        options: ["carefully", "careful", "care", "carefuls"],
        answer: "carefully",
        explanation:
          "Describe cómo maneja (verbo 'drives') → adverbio 'carefully'."
      },
      {
        id: "a2aa-3",
        type: "choice",
        prompt: "¿Qué significa 'hardly' en 'I hardly slept last night'?",
        options: [
          "Casi no dormí",
          "Dormí muy duro",
          "Dormí demasiado",
          "Dormí rápido"
        ],
        answer: "Casi no dormí",
        explanation:
          "'Hard' = duro/con esfuerzo; 'hardly' = apenas / casi nada."
      },
      {
        id: "a2aa-4",
        type: "order",
        prompt: "Ordena la frase con adverbio de frecuencia:",
        options: ["We", "usually", "have", "lunch", "at", "one."],
        answer: "We usually have lunch at one.",
        explanation:
          "Sujeto + adverbio de frecuencia + verbo de acción + resto."
      }
    ],
    neverForget: {
      mnemonicTitle: "Antes del verbo · Después de To Be",
      mnemonicRule:
        "Adverbios de frecuencia van antes del verbo normal y después de To Be. Good = adjetivo, well = adverbio. Los adjetivos nunca se pluralizan.",
      visualAnchor: "I ALWAYS work · I am ALWAYS ready.",
      recallCards: [
        {
          front: "Diferencia entre 'work hard' y 'hardly work'",
          back: "'work hard' = trabajar duro; 'hardly work' = apenas trabajar.",
          hint: "Hardly cambia el sentido por completo"
        },
        {
          front: "Corrige: 'She speaks very good.'",
          back: "She speaks very well.",
          hint: "El verbo lleva adverbio"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a2aa-h1",
          title: "Contrasta To Be vs. acción",
          action: "Di una frase con 'I usually...' y otra con 'I'm always...'.",
          frequency: "Diario"
        }
      ]
    }
  },
  {
    slug: "a2-indefinite-reflexive-pronouns",
    title:
      "Someone, Anything, Nothing y Pronombres Reflexivos (myself, each other)",
    shortTitle: "Indefinidos y Reflexivos",
    summary:
      "Evita la doble negación con something/anything/nothing y usa correctamente myself, by myself y each other en conversaciones reales.",
    level: "A2",
    order: 7.5,
    category: "core-grammar",
    featured: false,
    estimatedMinutes: 8,
    labType: "none",
    realHooks: [
      {
        en: "I didn't buy anything—everything was overpriced.",
        es: "No compré nada, todo estaba demasiado caro.",
        highlight: "didn't buy anything"
      },
      {
        en: "Everyone in the room was paying attention.",
        es: "Todos en la sala estaban prestando atención.",
        highlight: "Everyone ... was",
        note: "'Everyone' siempre conjuga en singular ('was', 'is', 'has')."
      },
      {
        en: "We text each other almost every day.",
        es: "Nos escribimos casi todos los días.",
        highlight: "each other"
      }
    ],
    spanishTraps: [
      {
        wrong: "I don't know nothing about it.",
        right: "I don't know anything about it. / I know nothing about it.",
        why: "En inglés estándar nunca mezcles dos negaciones en la misma cláusula."
      },
      {
        wrong: "Everybody are ready.",
        right: "Everybody is ready.",
        why: "Todos los indefinidos (-one, -body, -thing) llevan verbo en singular."
      },
      {
        wrong: "We know ourselves since high school.",
        right: "We've known each other since high school.",
        why: "'Each other' expresa reciprocidad (mutuamente); 'ourselves' significa 'a nosotros mismos'."
      }
    ],
    useCases: [
      {
        situation: "Recibiendo visitas",
        context: "Haciendo sentir cómodo a un invitado en casa.",
        en: "Make yourself at home! Help yourself to anything in the fridge.",
        es: "¡Siéntete como en casa! Sírvete lo que quieras de la nevera.",
        takeaway:
          "'Make yourself at home' y 'Help yourself' son frases hechas imprescindibles."
      },
      {
        situation: "Autonomía",
        context: "Contando que aprendiste o hiciste algo por tu cuenta.",
        en: "I fixed the issue by myself after reading the docs.",
        es: "Arreglé el problema por mi cuenta después de leer la documentación.",
        takeaway: "'By myself / on my own' = solo, sin ayuda."
      }
    ],
    quickDrills: [
      {
        id: "a2ir-1",
        type: "cloze",
        prompt: "Evita la doble negación completando la frase:",
        sentence: "There isn't ___ wrong with your pronunciation.",
        options: ["anything", "nothing", "something", "everything"],
        answer: "anything",
        explanation: "Como 'isn't' ya es negativo, debes usar 'anything'."
      },
      {
        id: "a2ir-2",
        type: "cloze",
        prompt: "Elige el verbo correcto para 'nobody':",
        sentence: "Nobody ___ why the server restarted.",
        options: ["knows", "know", "are knowing", "knowing"],
        answer: "knows",
        explanation: "'Nobody' es singular (3.ª persona) → 'knows'."
      },
      {
        id: "a2ir-3",
        type: "choice",
        prompt: "¿Cómo dices 'Nos ayudamos mutuamente'?",
        options: [
          "We help each other.",
          "We help ourselves.",
          "We help us.",
          "We help themselves."
        ],
        answer: "We help each other.",
        explanation:
          "Para acciones mutuas entre dos o más personas usa 'each other'."
      },
      {
        id: "a2ir-4",
        type: "order",
        prompt: "Ordena la expresión de cortesía al recibir a alguien:",
        options: ["Make", "yourself", "at", "home!"],
        answer: "Make yourself at home!",
        explanation: "Expresión fija nativa para 'siéntete como en casa'."
      }
    ],
    neverForget: {
      mnemonicTitle: "Una sola negación · Indefinidos siempre en singular",
      mnemonicRule:
        "Elige 'don't + anything' o 'verbo afirmativo + nothing', nunca ambos. Usa 'by myself' para 'solo' y 'each other' para 'mutuamente'.",
      visualAnchor: "Espejo = myself · Dos flechas cruzadas = each other.",
      recallCards: [
        {
          front: "Corrige: 'I didn't see nobody there.'",
          back: "I didn't see anybody there. (o 'I saw nobody there.')",
          hint: "Sin doble negación"
        },
        {
          front: "Traduce: 'Aprendí solo (por mi cuenta).'",
          back: "I taught myself. / I learned by myself.",
          hint: "Pronombre reflexivo"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a2ir-h1",
          title: "Practica 'not ... anything'",
          action: "Formula 2 frases negativas usando anything/anyone/anywhere.",
          frequency: "Diario"
        }
      ]
    }
  },
  {
    slug: "a2-modals-obligation-advice",
    title: "Must, Have to, Should y Need to: Obligación, Reglas y Consejos",
    shortTitle: "Obligación y Consejos",
    summary:
      "Domina la diferencia real entre don't have to (opcional) y mustn't (prohibido), además de should para aconsejar sin sonar mandón.",
    level: "A2",
    order: 8.8,
    category: "verbs",
    featured: false,
    estimatedMinutes: 8,
    labType: "none",
    realHooks: [
      {
        en: "You don't have to bring anything—just show up!",
        es: "No tienes que traer nada, ¡solo ven!",
        highlight: "don't have to",
        note: "'Don't have to' significa que es opcional, nunca prohibido."
      },
      {
        en: "You really should try that new bakery down the street.",
        es: "De verdad deberías probar esa panadería nueva calle abajo.",
        highlight: "really should"
      },
      {
        en: "Sorry, I had to leave early yesterday.",
        es: "Perdón, tuve que irme temprano ayer.",
        highlight: "had to",
        note: "El pasado de 'must' y 'have to' siempre es 'had to'."
      }
    ],
    spanishTraps: [
      {
        wrong: "You mustn't come if you're tired.",
        right: "You don't have to come if you're tired.",
        why: "'Mustn't' significa 'tienes prohibido venir'; para 'no hace falta' usa 'don't have to'."
      },
      {
        wrong: "You should to rest more.",
        right: "You should rest more.",
        why: "'Should' y 'must' van directos al verbo base sin 'to'."
      },
      {
        wrong: "Yesterday I musted work late.",
        right: "Yesterday I had to work late.",
        why: "'Must' no tiene forma de pasado; siempre cambia a 'had to'."
      }
    ],
    useCases: [
      {
        situation: "En el trabajo",
        context: "Aclarando qué es obligatorio y qué es opcional.",
        en: "We have to submit the draft by noon, but we don't have to join the afternoon call.",
        es: "Tenemos que entregar el borrador antes del mediodía, pero no hace falta entrar a la llamada de la tarde.",
        takeaway:
          "Contrasta 'have to' (obligatorio) con 'don't have to' (opcional)."
      },
      {
        situation: "Dando consejo a un amigo",
        context: "Recomendando algo de forma natural.",
        en: "If your back hurts, you shouldn't sit for four hours straight—you should stretch every hour.",
        es: "Si te duele la espalda, no deberías estar sentado cuatro horas seguidas; deberías estirar cada hora.",
        takeaway:
          "'Should / shouldn't' es la herramienta estándar para consejos."
      }
    ],
    quickDrills: [
      {
        id: "a2mo-1",
        type: "choice",
        prompt:
          "Quieres decir 'No hace falta que pagues ahora, es gratis hoy':",
        options: [
          "You don't have to pay today.",
          "You mustn't pay today.",
          "You shouldn't to pay today.",
          "You haven't pay today."
        ],
        answer: "You don't have to pay today.",
        explanation:
          "Ausencia de obligación = 'don't have to' / 'don't need to'."
      },
      {
        id: "a2mo-2",
        type: "cloze",
        prompt: "Completa la obligación en pasado:",
        sentence: "Last night I ___ restart my router twice.",
        options: ["had to", "must", "musted", "have to"],
        answer: "had to",
        explanation: "En pasado siempre se usa 'had to'."
      },
      {
        id: "a2mo-3",
        type: "choice",
        prompt: "¿Qué expresa prohibición estricta?",
        options: [
          "You mustn't share your password with anyone.",
          "You don't have to share your password.",
          "You don't need to share your password.",
          "You should to not share your password."
        ],
        answer: "You mustn't share your password with anyone.",
        explanation: "'Mustn't' indica algo prohibido o peligroso."
      },
      {
        id: "a2mo-4",
        type: "order",
        prompt: "Arma el consejo con 'should':",
        options: ["You", "should", "get", "some", "rest", "tonight."],
        answer: "You should get some rest tonight.",
        explanation: "Sujeto + should + verbo base + complemento."
      }
    ],
    neverForget: {
      mnemonicTitle: "Don't have to = Opcional · Mustn't = Prohibido",
      mnemonicRule:
        "Have to manda hoy, Had to mandó ayer, Should aconseja, Don't have to libera y Mustn't prohíbe.",
      visualAnchor:
        "Semáforo: Verde opcional (don't have to) · Amarillo consejo (should) · Rojo prohibido (mustn't).",
      recallCards: [
        {
          front: "Diferencia entre 'You don't have to go' y 'You mustn't go'",
          back: "'don't have to' = no hace falta ir (si quieres vas); 'mustn't' = prohibido ir.",
          hint: "Opcional vs. prohibición"
        },
        {
          front: "¿Cuál es el pasado de 'I must finish this'?",
          back: "I had to finish this.",
          hint: "Must no tiene pasado propio"
        }
      ]
    },
    dailyPractice: {
      duration: "3 min diarios",
      habits: [
        {
          id: "a2mo-h1",
          title: "Lista rápida de hoy",
          action:
            "Di 1 cosa con 'I have to...', 1 con 'I don't have to...' y 1 con 'I should...'.",
          frequency: "Cada mañana"
        }
      ]
    }
  }
]
