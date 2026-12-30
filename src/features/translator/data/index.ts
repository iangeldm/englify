import type {
  EverydayExpression,
  NativePhrasePair
} from "@/features/translator/types"

/** Expresiones cotidianas verificadas para evitar traducciones literales o ruidosas. */
export const EVERYDAY_EXPRESSIONS: EverydayExpression[] = [
  {
    es: "Te extraño",
    en: "I miss you",
    alternatives: ["I really miss you", "I've been missing you"],
    esAliases: ["te extrano", "te echo de menos", "te extraño mucho"]
  },
  {
    es: "Te extraño mucho",
    en: "I miss you so much",
    alternatives: ["I really miss you", "I miss you a lot"],
    esAliases: ["te extrano mucho", "te echo mucho de menos"]
  },
  {
    es: "Te quiero",
    en: "I love you",
    alternatives: ["I care about you a lot"],
    esAliases: ["te quiero mucho"]
  },
  {
    es: "Te amo",
    en: "I love you",
    alternatives: ["I love you so much"]
  },
  {
    es: "Mucho gusto",
    en: "Nice to meet you",
    alternatives: ["Pleased to meet you", "Good to meet you"],
    esAliases: ["encantado de conocerte", "un gusto"]
  },
  {
    es: "¿Cómo estás?",
    en: "How are you doing?",
    alternatives: ["How are you?", "How's it going?"],
    esAliases: ["como estas", "que tal", "como te va"]
  },
  {
    es: "Estoy bien, gracias",
    en: "I'm doing well, thanks",
    alternatives: ["I'm good, thanks", "I'm fine, thank you"]
  },
  {
    es: "No pasa nada",
    en: "No worries",
    alternatives: ["It's all good", "Don't worry about it"],
    esAliases: ["no hay problema", "tranquilo"]
  },
  {
    es: "No importa",
    en: "Never mind",
    alternatives: ["It doesn't matter", "No big deal"],
    esAliases: ["da igual"]
  },
  {
    es: "Tengo hambre",
    en: "I'm hungry",
    alternatives: ["I'm starving"],
    esAliases: ["tengo mucha hambre"]
  },
  {
    es: "Tengo sed",
    en: "I'm thirsty"
  },
  {
    es: "Tengo sueño",
    en: "I'm sleepy",
    alternatives: ["I'm tired", "I need some sleep"],
    esAliases: ["tengo sueno"]
  },
  {
    es: "Tengo frío",
    en: "I'm cold",
    alternatives: ["I'm freezing"],
    esAliases: ["tengo frio"]
  },
  {
    es: "Tengo calor",
    en: "I'm hot",
    alternatives: ["I'm warm"]
  },
  {
    es: "Tengo prisa",
    en: "I'm in a hurry",
    alternatives: ["I'm in a rush"]
  },
  {
    es: "Tengo miedo",
    en: "I'm scared",
    alternatives: ["I'm afraid"]
  },
  {
    es: "Tengo razón",
    en: "I'm right"
  },
  {
    es: "Tienes razón",
    en: "You're right",
    alternatives: ["Fair point", "You have a point"]
  },
  {
    es: "Estoy cansado",
    en: "I'm tired",
    alternatives: ["I'm exhausted", "I'm beat"],
    esAliases: ["estoy cansada", "estoy agotado", "estoy agotada"]
  },
  {
    es: "Estoy ocupado",
    en: "I'm busy",
    alternatives: ["I'm tied up right now"],
    esAliases: ["estoy ocupada"]
  },
  {
    es: "Estoy en camino",
    en: "I'm on my way",
    alternatives: ["I'm heading over now"],
    esAliases: ["ya voy en camino", "voy en camino"]
  },
  {
    es: "Avísame cuando llegues",
    en: "Let me know when you get there",
    alternatives: ["Text me when you make it home"],
    esAliases: ["avisame cuando llegues"]
  },
  {
    es: "Cuídate mucho",
    en: "Take good care of yourself",
    alternatives: ["Take care", "Stay safe"],
    esAliases: ["cuidate", "cuidate mucho"]
  },
  {
    es: "Nos vemos luego",
    en: "See you later",
    alternatives: ["Catch you later", "See you soon"],
    esAliases: ["hasta luego", "nos vemos pronto"]
  },
  {
    es: "Hasta mañana",
    en: "See you tomorrow",
    esAliases: ["hasta manana", "nos vemos manana"]
  },
  {
    es: "Que descanses",
    en: "Get some rest",
    alternatives: ["Sleep well", "Have a good night"]
  },
  {
    es: "Buen provecho",
    en: "Enjoy your meal",
    alternatives: ["Enjoy your food"]
  },
  {
    es: "Lo siento mucho",
    en: "I'm really sorry",
    alternatives: ["I'm so sorry", "My apologies"],
    esAliases: ["lo siento", "perdon"]
  },
  {
    es: "Disculpa la molestia",
    en: "Sorry to bother you",
    alternatives: ["Sorry for the trouble"]
  },
  {
    es: "¿Me puedes ayudar?",
    en: "Could you help me?",
    alternatives: ["Can you give me a hand?"],
    esAliases: ["puedes ayudarme"]
  },
  {
    es: "No entiendo",
    en: "I don't understand",
    alternatives: ["I don't get it"],
    esAliases: ["no lo entiendo"]
  },
  {
    es: "¿Puedes repetir eso, por favor?",
    en: "Could you say that again, please?",
    alternatives: ["Could you repeat that, please?"],
    esAliases: ["puedes repetir eso", "puedes repetir"]
  },
  {
    es: "Más despacio, por favor",
    en: "A bit slower, please",
    alternatives: ["Could you speak more slowly, please?"]
  },
  {
    es: "¿Cuánto cuesta esto?",
    en: "How much is this?",
    alternatives: ["How much does this cost?"],
    esAliases: ["cuanto cuesta", "cuanto vale"]
  },
  {
    es: "La cuenta, por favor",
    en: "Could we get the check, please?",
    alternatives: ["The bill, please"]
  },
  {
    es: "¿Dónde está el baño?",
    en: "Where's the restroom?",
    alternatives: ["Where is the bathroom?"]
  },
  {
    es: "Me encanta",
    en: "I love it",
    alternatives: ["I'm really into it"]
  },
  {
    es: "Qué lástima",
    en: "What a shame",
    alternatives: ["That's too bad", "That's a pity"]
  },
  {
    es: "No tengo ni idea",
    en: "I have no idea",
    alternatives: ["Beats me", "I'm not sure at all"],
    esAliases: ["no tengo idea", "ni idea"]
  },
  {
    es: "Vale la pena",
    en: "It's worth it",
    alternatives: ["It's totally worth it"]
  },
  {
    es: "Con mucho gusto",
    en: "My pleasure",
    alternatives: ["Happy to help", "You're very welcome"],
    esAliases: ["con gusto"]
  },
  {
    es: "De nada",
    en: "You're welcome",
    alternatives: ["No problem", "Anytime"]
  },
  {
    es: "Por supuesto",
    en: "Of course",
    alternatives: ["Absolutely", "Sure thing"]
  },
  {
    es: "¡Buena suerte!",
    en: "Good luck!",
    alternatives: ["Best of luck!", "Fingers crossed!"]
  },
  {
    es: "¡Felicidades!",
    en: "Congratulations!",
    alternatives: ["Congrats!"],
    esAliases: ["felicitaciones"]
  },
  {
    es: "¡Buen viaje!",
    en: "Have a safe trip!",
    alternatives: ["Safe travels!"]
  },
  {
    es: "Qué buena idea",
    en: "What a great idea",
    alternatives: ["That's a great idea", "Sounds like a plan"]
  },
  {
    es: "Tiene sentido",
    en: "That makes sense",
    alternatives: ["Makes total sense"],
    esAliases: ["tiene mucho sentido"]
  },
  {
    es: "¿Qué hora es?",
    en: "What time is it?",
    alternatives: ["Do you have the time?"],
    esAliases: ["que hora es"]
  },
  {
    es: "¿Cómo te llamas?",
    en: "What's your name?",
    esAliases: ["cual es tu nombre"]
  },
  { es: "¿De dónde eres?", en: "Where are you from?" },
  {
    es: "¿A qué te dedicas?",
    en: "What do you do?",
    alternatives: ["What do you do for a living?"],
    esAliases: ["en que trabajas"]
  },
  {
    es: "Tengo ganas de salir",
    en: "I feel like going out",
    alternatives: ["I'm in the mood to go out"]
  },
  {
    es: "Me da pena",
    en: "I'm embarrassed",
    alternatives: ["I feel embarrassed"],
    esAliases: ["me da verguenza", "que verguenza"]
  },
  {
    es: "Acabo de llegar",
    en: "I just got here",
    alternatives: ["I've just arrived"]
  },
  {
    es: "Ya voy",
    en: "I'm coming",
    alternatives: ["Be right there"],
    esAliases: ["ya vengo"]
  },
  {
    es: "Estoy de acuerdo",
    en: "I agree",
    alternatives: ["I'm with you on that"]
  },
  {
    es: "No estoy de acuerdo",
    en: "I disagree",
    alternatives: ["I don't agree", "I see it differently"]
  },
  {
    es: "Me duele la cabeza",
    en: "I have a headache",
    alternatives: ["My head hurts"]
  },
  {
    es: "Me siento mal",
    en: "I don't feel well",
    alternatives: ["I'm not feeling great"],
    esAliases: ["no me siento bien"]
  },
  {
    es: "Se me olvidó",
    en: "I forgot",
    alternatives: ["It slipped my mind"],
    esAliases: ["lo olvide", "me olvide"]
  },
  {
    es: "Se me hizo tarde",
    en: "I'm running late",
    alternatives: ["I lost track of time"],
    esAliases: ["voy tarde"]
  },
  {
    es: "Me quedé dormido",
    en: "I overslept",
    alternatives: ["I slept in"],
    esAliases: ["me quede dormida"]
  },
  {
    es: "Hace frío",
    en: "It's cold",
    alternatives: ["It's freezing"],
    esAliases: ["hace mucho frio"]
  },
  {
    es: "Hace calor",
    en: "It's hot",
    alternatives: ["It's boiling"],
    esAliases: ["hace mucho calor"]
  },
  { es: "Está lloviendo", en: "It's raining", alternatives: ["It's pouring"] },
  { es: "Hace dos años", en: "Two years ago" },
  {
    es: "¿Cuántos años tienes?",
    en: "How old are you?",
    esAliases: ["que edad tienes"]
  },
  {
    es: "Tengo veinte años",
    en: "I'm twenty years old",
    alternatives: ["I'm twenty"],
    esAliases: ["tengo 20 anos"]
  },
  {
    es: "Me da igual",
    en: "I don't mind",
    alternatives: ["Either is fine", "It's all the same to me"],
    esAliases: ["me es igual"]
  },
  {
    es: "Te toca a ti",
    en: "It's your turn",
    alternatives: ["You're up"],
    esAliases: ["es tu turno"]
  },
  {
    es: "Déjame en paz",
    en: "Leave me alone",
    alternatives: ["Give me a break"]
  },
  { es: "Cállate", en: "Be quiet", alternatives: ["Shut up (grosero)"] },
  {
    es: "Ten cuidado",
    en: "Be careful",
    alternatives: ["Watch out"],
    esAliases: ["cuidado"]
  },
  {
    es: "No me digas",
    en: "No way!",
    alternatives: ["You don't say", "Really?"],
    esAliases: ["en serio", "de verdad"]
  },
  {
    es: "Salud",
    en: "Cheers!",
    alternatives: ["Bless you! (si alguien estornuda)"]
  },
  {
    es: "Que te mejores",
    en: "Get well soon",
    alternatives: ["Feel better soon"],
    esAliases: ["que te recuperes pronto"]
  },
  {
    es: "Feliz cumpleaños",
    en: "Happy birthday",
    alternatives: ["Many happy returns"]
  },
  {
    es: "Lo siento por tu pérdida",
    en: "I'm sorry for your loss",
    alternatives: ["My condolences"],
    esAliases: ["mi mas sentido pesame", "mis condolencias"]
  },
  {
    es: "Estoy harto",
    en: "I'm fed up",
    alternatives: ["I've had enough"],
    esAliases: ["estoy harta"]
  },
  { es: "Me muero de hambre", en: "I'm starving" },
  {
    es: "No me importa",
    en: "I don't care",
    alternatives: ["It doesn't matter to me"]
  },
  {
    es: "Échame una mano",
    en: "Give me a hand",
    alternatives: ["Help me out"],
    esAliases: ["dame una mano"]
  },
  {
    es: "¿Qué te parece?",
    en: "What do you think?",
    alternatives: ["How does that sound?"],
    esAliases: ["que opinas"]
  },
  {
    es: "De vez en cuando",
    en: "Every now and then",
    alternatives: ["Once in a while", "From time to time"]
  },
  { es: "Tarde o temprano", en: "Sooner or later" },
  { es: "Hoy en día", en: "Nowadays", alternatives: ["These days"] },
  { es: "Por si acaso", en: "Just in case", esAliases: ["por las dudas"] },
  { es: "Sin embargo", en: "However", alternatives: ["Even so"] },
  { es: "Mejor tarde que nunca", en: "Better late than never" },
  { es: "Está a la vuelta de la esquina", en: "It's just around the corner" }
]

/** Traducción palabra por palabra frente a lo que diría un nativo. */
export const NATIVE_PHRASES: NativePhrasePair[] = [
  {
    id: "np-1",
    category: "trabajo",
    es: "Solo quería ponerme al día contigo antes de la reunión.",
    literal:
      "I only wanted to put myself to the day with you before the meeting.",
    native: "I just wanted to catch up with you before the meeting.",
    casual: "Just wanted to touch base real quick before the call.",
    note: "'Catch up' y 'touch base' reemplazan el literal 'put up to date'."
  },
  {
    id: "np-2",
    category: "trabajo",
    es: "¿Te importaría enviarme el enlace cuando tengas un minuto?",
    literal: "Would you care to send me the link when you have a minute?",
    native: "Would you mind sending me the link when you get a chance?",
    casual: "Could you drop me the link whenever you get a sec?",
    note: "Después de 'Would you mind' siempre va verbo en -ing."
  },
  {
    id: "np-3",
    category: "trabajo",
    es: "Asegurémonos de estar alineados con el alcance.",
    literal: "Let's make sure we are aligned with the reach.",
    native: "Let's make sure we're on the same page about the scope.",
    casual: "Let's sync up so we're all on the same page.",
    note: "'On the same page' es la frase estándar para estar alineados."
  },
  {
    id: "np-4",
    category: "diario",
    es: "Por fin entendí cómo funciona esto.",
    literal: "Finally I understood how this works.",
    native: "I finally figured out how this works.",
    casual: "I finally got the hang of it!",
    note: "'Figure out' = descifrar/resolver; 'get the hang of' = agarrarle el truco."
  },
  {
    id: "np-5",
    category: "diario",
    es: "Llevo dos horas intentando arreglar este error.",
    literal: "I carry two hours trying to fix this error.",
    native: "I've been trying to fix this bug for two hours.",
    casual: "I've been stuck on this bug for like two hours.",
    note: "Para 'llevar + tiempo haciendo algo' usa Present Perfect Continuous."
  },
  {
    id: "np-6",
    category: "diario",
    es: "Voy a dejarlo por hoy, estoy agotado.",
    literal: "I'm going to leave it for today, I'm exhausted.",
    native: "I'm going to call it a day—I'm exhausted.",
    casual: "I'm gonna call it a night, I'm beat.",
    note: "'Call it a day' = dar por terminada la jornada."
  },
  {
    id: "np-7",
    category: "viajes",
    es: "¿Me puedes dar un café para llevar, por favor?",
    literal: "Can you give me a coffee to take, please?",
    native: "Could I get a coffee to go, please?",
    casual: "Can I grab a coffee to go?",
    note: "En cafés/restaurantes, 'Could I get...' o 'Can I grab...' suenan 100% nativos."
  },
  {
    id: "np-8",
    category: "viajes",
    es: "Disculpa, ¿cómo llego a la estación central desde aquí?",
    literal: "Excuse me, how do I arrive to the central station from here?",
    native:
      "Excuse me, what's the best way to get to Central Station from here?",
    casual: "Hey, do you know how to get to Central Station from here?",
    note: "Los nativos usan 'get to' en lugar de 'arrive to' para llegar a un lugar."
  },
  {
    id: "np-9",
    category: "reacciones",
    es: "No te preocupes, nos pasa a todos.",
    literal: "Don't worry yourself, it happens to all of us.",
    native: "No worries, it happens to everyone.",
    casual: "All good! Happens to the best of us.",
    note: "'Happens to the best of us' quita tensión al instante."
  },
  {
    id: "np-10",
    category: "reacciones",
    es: "Tiene sentido, hagámoslo a tu manera.",
    literal: "It has sense, let's do it to your way.",
    native: "That makes sense, let's do it your way.",
    casual: "Fair enough, let's roll with your idea.",
    note: "Nunca digas 'it has sense' — siempre es 'it makes sense'."
  },
  {
    id: "np-11",
    category: "diario",
    es: "Te extraño muchísimo, tenemos que ponernos al día pronto.",
    literal: "I strange you very much, we have to put us up to date soon.",
    native: "I miss you so much—we need to catch up soon.",
    casual: "Miss you tons! Let's catch up real soon.",
    note: "'Extrañar' a alguien siempre es 'miss', nunca 'strange'."
  },
  {
    id: "np-12",
    category: "trabajo",
    es: "Déjame revisarlo y te confirmo antes de las cinco.",
    literal: "Let me revise it and I confirm you before five.",
    native: "Let me look into it and I'll get back to you before five.",
    casual: "Let me check on that and I'll circle back before five.",
    note: "'Get back to you' es la frase real para 'te respondo luego'."
  },
  {
    id: "np-13",
    category: "trabajo",
    es: "¿Podemos aplazar la reunión para el jueves?",
    literal: "Can we delay the reunion for the Thursday?",
    native: "Could we push the meeting back to Thursday?",
    casual: "Can we do Thursday instead?",
    note: "Reunion es un reencuentro. Una reunión de trabajo es meeting."
  },
  {
    id: "np-14",
    category: "trabajo",
    es: "Adjunto el informe que me pediste.",
    literal: "I adjunct the report that you asked me.",
    native: "I've attached the report you asked for.",
    casual: "Here's the report you wanted.",
    note: "Ask for algo = pedir algo. Sin for, ask es preguntar."
  },
  {
    id: "np-15",
    category: "trabajo",
    es: "Quedo atento a tus comentarios.",
    literal: "I stay attentive to your comments.",
    native: "I look forward to hearing your thoughts.",
    casual: "Let me know what you think!",
    note: "No existe una versión literal: esta es la frase de cierre equivalente."
  },
  {
    id: "np-16",
    category: "trabajo",
    es: "No me da tiempo de terminarlo hoy.",
    literal: "It doesn't give me time to finish it today.",
    native: "I won't have time to finish it today.",
    casual: "I can't get it done today.",
    note: "'Get it done' es terminar algo, muy usado en el trabajo."
  },
  {
    id: "np-17",
    category: "diario",
    es: "Me cuesta levantarme temprano.",
    literal: "It costs me to get up early.",
    native: "I have a hard time getting up early.",
    casual: "Getting up early is tough for me.",
    note: "'Have a hard time' + verbo en -ing."
  },
  {
    id: "np-18",
    category: "diario",
    es: "Se me cayó el teléfono y se rompió la pantalla.",
    literal: "The phone fell itself to me and the screen broke itself.",
    native: "I dropped my phone and the screen cracked.",
    casual: "I dropped my phone and smashed the screen.",
    note: "En inglés tú eres el sujeto: I dropped it."
  },
  {
    id: "np-19",
    category: "diario",
    es: "Hace tres años que vivo aquí.",
    literal: "It makes three years that I live here.",
    native: "I've lived here for three years.",
    casual: "I've been here three years now.",
    note: "Si sigue siendo verdad, usa presente perfecto con for."
  },
  {
    id: "np-20",
    category: "diario",
    es: "Tengo que hacer unas vueltas esta tarde.",
    literal: "I have to make some turns this afternoon.",
    native: "I have to run some errands this afternoon.",
    casual: "I've got a few things to take care of later.",
    note: "Hacer vueltas o diligencias es 'run errands'."
  },
  {
    id: "np-21",
    category: "diario",
    es: "¿Te diste cuenta de que cerraron la tienda?",
    literal: "Did you give yourself account that they closed the store?",
    native: "Did you notice the store closed down?",
    casual: "Did you see that place shut down?",
    note: "Notar con los sentidos es 'notice'; caer en cuenta es 'realize'."
  },
  {
    id: "np-22",
    category: "diario",
    es: "Me hace falta dormir más.",
    literal: "It makes me lack to sleep more.",
    native: "I need to get more sleep.",
    casual: "I could really use some sleep.",
    note: "'I could use...' = me vendría bien."
  },
  {
    id: "np-23",
    category: "viajes",
    es: "¿Me puede traer la cuenta, por favor?",
    literal: "Can you bring me the account, please?",
    native: "Could we get the check, please?",
    casual: "Check, please!",
    note: "En Reino Unido es 'the bill'."
  },
  {
    id: "np-24",
    category: "viajes",
    es: "Quisiera cambiar mi vuelo para mañana.",
    literal: "I would want to change my fly for tomorrow.",
    native: "I'd like to change my flight to tomorrow.",
    casual: "Can I switch my flight to tomorrow?",
    note: "Se cambia algo TO otra fecha, no for."
  },
  {
    id: "np-25",
    category: "viajes",
    es: "¿Queda lejos caminando?",
    literal: "Does it stay far walking?",
    native: "Is it far to walk?",
    casual: "Is it walkable?",
    note: "La ubicación va con 'be', no con stay."
  },
  {
    id: "np-26",
    category: "viajes",
    es: "Se nos pasó la parada.",
    literal: "The stop passed itself to us.",
    native: "We missed our stop.",
    casual: "Oops, that was our stop.",
    note: "'Miss' también sirve para paradas, vuelos y citas."
  },
  {
    id: "np-27",
    category: "reacciones",
    es: "¡Qué rabia! Justo hoy se dañó el carro.",
    literal: "What rage! Just today the car damaged itself.",
    native: "That's so annoying! The car broke down today of all days.",
    casual: "Ugh, the car died today. Of course it did.",
    note: "'Of all days' da el énfasis de «justo hoy»."
  },
  {
    id: "np-28",
    category: "reacciones",
    es: "No me vengas con cuentos.",
    literal: "Don't come to me with stories.",
    native: "Don't give me that.",
    casual: "Yeah, right.",
    note: "'Yeah, right' es irónico: significa que no lo crees."
  },
  {
    id: "np-29",
    category: "reacciones",
    es: "¡Menos mal que trajiste paraguas!",
    literal: "Less bad that you brought an umbrella!",
    native: "Good thing you brought an umbrella!",
    casual: "Thank goodness for your umbrella!",
    note: "Menos mal = 'good thing' al inicio de la frase."
  },
  {
    id: "np-30",
    category: "reacciones",
    es: "Me alegra que te haya gustado.",
    literal: "It makes me happy that you have liked it.",
    native: "I'm glad you liked it.",
    casual: "Glad you liked it!",
    note: "Al hablar es normal omitir 'I'm'."
  }
]
