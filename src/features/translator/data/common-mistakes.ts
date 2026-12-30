import type { CommonMistake } from "@/features/translator/types"

const END = "(?=\\s*(?:$|[.,!?;]))"

const BE: Record<string, string> = {
  i: "I'm",
  you: "you're",
  we: "we're",
  they: "they're",
  he: "he's",
  she: "she's",
  it: "it's"
}

const BASE_FORM: Record<string, string> = {
  went: "go",
  saw: "see",
  knew: "know",
  said: "say",
  came: "come",
  took: "take",
  did: "do",
  ate: "eat",
  got: "get",
  made: "make",
  told: "tell",
  thought: "think",
  found: "find",
  bought: "buy",
  had: "have",
  wanted: "want",
  liked: "like",
  worked: "work",
  called: "call"
}

const COMPARATIVE: Record<string, string> = {
  better: "better",
  worse: "worse",
  easy: "easier",
  easier: "easier",
  cheap: "cheaper",
  cheaper: "cheaper",
  big: "bigger",
  bigger: "bigger",
  small: "smaller",
  old: "older",
  tall: "taller",
  fast: "faster",
  faster: "faster"
}

const SINGULAR: Record<string, string> = {
  informations: "information",
  advices: "advice",
  furnitures: "furniture",
  homeworks: "homework",
  equipments: "equipment",
  luggages: "luggage"
}

/**
 * Errores típicos de hispanohablantes. Los patrones son estrechos a propósito:
 * es mejor dejar pasar un error que corregir una frase que ya está bien.
 */
export const COMMON_MISTAKES: CommonMistake[] = [
  {
    id: "age",
    wrong: "I have 24 years.",
    right: "I'm 24 years old.",
    why: "La edad se dice con el verbo be, no con have.",
    pattern: new RegExp(
      `\\b(I|you|we|they) have (\\d+|twenty|thirty|forty|fifty) years(?: old\\b|${END})`,
      "gi"
    ),
    replace: (_m, who, n) => `${BE[who.toLowerCase()]} ${n} years old`
  },
  {
    id: "agree",
    wrong: "I am agree with you.",
    right: "I agree with you.",
    why: "Agree ya es un verbo: no necesita am, is ni are.",
    pattern: /\b(I|you|we|they)(?: am| are|'m|'re) agree\b/gi,
    replace: "$1 agree"
  },
  {
    id: "sense",
    wrong: "It has sense.",
    right: "It makes sense.",
    why: "En inglés el sentido se hace (make), no se tiene.",
    pattern: /\b(it|that|this) has ((?:no |a lot of |total )?)sense\b/gi,
    replace: "$1 makes $2sense"
  },
  {
    id: "no-sense",
    wrong: "It doesn't have sense.",
    right: "It doesn't make sense.",
    why: "También en negativo: make sense.",
    pattern: /\b(doesn't|does not|didn't) have (any )?sense\b/gi,
    replace: (_m, neg, any) => `${neg} make ${any ?? ""}sense`
  },
  {
    id: "depend",
    wrong: "It depends of the price.",
    right: "It depends on the price.",
    why: "Depend siempre va con on.",
    pattern: /\bdepend(s|ed|ing)? of\b/gi,
    replace: "depend$1 on"
  },
  {
    id: "explain",
    wrong: "Can you explain me the plan?",
    right: "Can you explain the plan to me?",
    why: "Explain no lleva la persona justo después: explain algo to alguien.",
    pattern: new RegExp(
      `\\bexplain(s|ed)? (me|us|him|them)\\b( (?:(?:the|your|this|that) [a-z]+|this|that|it)${END})?`,
      "gi"
    ),
    replace: (_m, ending, who, what) =>
      `explain${ending ?? ""}${what ?? ""} to ${who}`
  },
  {
    id: "people",
    wrong: "People is friendly here.",
    right: "People are friendly here.",
    why: "People es plural: people are, people have.",
    pattern: /(?<!\bof (?:the |these |those )?)\bpeople is\b/gi,
    replace: "people are"
  },
  {
    id: "uncountable",
    wrong: "I need some informations.",
    right: "I need some information.",
    why: "Information, advice, furniture y homework no tienen plural.",
    pattern:
      /\b(informations|advices|furnitures|homeworks|equipments|luggages)\b/gi,
    replace: (m) => SINGULAR[m.toLowerCase()]
  },
  {
    id: "married",
    wrong: "She is married with a doctor.",
    right: "She is married to a doctor.",
    why: "Casado con alguien es married to.",
    pattern: /\bmarried with (?=(?:a|an|my|your|his|her|him|me)\b)/gi,
    replace: "married to "
  },
  {
    id: "arrive",
    wrong: "I arrived to the office.",
    right: "I arrived at the office.",
    why: "Arrive at un lugar, arrive in una ciudad o país. También puedes decir get to.",
    pattern: /\barriv(e|es|ed|ing) to (?=(?:the|my|your|our|a)\b)/gi,
    replace: "arriv$1 at "
  },
  {
    id: "mistake",
    wrong: "I did a mistake.",
    right: "I made a mistake.",
    why: "Los errores se hacen con make.",
    pattern:
      /\b(do|did|does|doing|done) (a|the same|many|some) mistake(s?)\b/gi,
    replace: (_m, verb, det, s) =>
      `${{ do: "make", did: "made", does: "makes", doing: "making", done: "made" }[verb.toLowerCase()]} ${det} mistake${s}`
  },
  {
    id: "question",
    wrong: "Can I make a question?",
    right: "Can I ask a question?",
    why: "Una pregunta se pide: ask a question.",
    pattern: /\bma(ke|de) (you )?a question\b/gi,
    replace: (_m, form, you) =>
      `${form.toLowerCase() === "ke" ? "ask" : "asked"} ${you ?? ""}a question`
  },
  {
    id: "photo",
    wrong: "Let's make a photo.",
    right: "Let's take a photo.",
    why: "Las fotos se toman: take a photo.",
    pattern: /\bmake (a|some) (photo|photos|picture|pictures)\b(?! book)/gi,
    replace: "take $1 $2"
  },
  {
    id: "party",
    wrong: "We're going to make a party.",
    right: "We're going to have a party.",
    why: "Hacer una fiesta es have o throw a party.",
    pattern: new RegExp(`\\bmake a party${END}`, "gi"),
    replace: "have a party"
  },
  {
    id: "listen",
    wrong: "I listen music every day.",
    right: "I listen to music every day.",
    why: "Listen siempre lleva to antes de lo que escuchas.",
    pattern:
      /\blisten(s|ed|ing)? (music|podcasts|songs|the|him|her|me|this|that)\b/gi,
    replace: "listen$1 to $2"
  },
  {
    id: "wait",
    wrong: "Wait me here.",
    right: "Wait for me here.",
    why: "Esperar a alguien es wait for.",
    pattern: /\bwait(s|ed|ing)? (me|him|her|us|them)\b/gi,
    replace: "wait$1 for $2"
  },
  {
    id: "say-me",
    wrong: "She said me the truth.",
    right: "She told me the truth.",
    why: "Con persona se usa tell: tell me, told him.",
    pattern: /\b(say|says|said) (me|him|us|them)\b/gi,
    replace: (_m, verb, who) =>
      `${{ say: "tell", says: "tells", said: "told" }[verb.toLowerCase()]} ${who}`
  },
  {
    id: "want-that",
    wrong: "I want that you come.",
    right: "I want you to come.",
    why: "Want + persona + to + verbo. No lleva that.",
    pattern: /\bwant that you\b/gi,
    replace: "want you to"
  },
  {
    id: "home",
    wrong: "I'm going to home.",
    right: "I'm going home.",
    why: "Home va sin to después de go, get y come.",
    pattern: new RegExp(
      `\\b(go|goes|going|went|get|got|come|came) to home${END}`,
      "gi"
    ),
    replace: "$1 home"
  },
  {
    id: "comparative",
    wrong: "This is more easy.",
    right: "This is easier.",
    why: "Los adjetivos cortos usan -er, y better no lleva more.",
    pattern:
      /\bmore (better|worse|easy|easier|cheap|cheaper|big|bigger|small|old|tall|fast|faster)\b/gi,
    replace: (_m, adj) => COMPARATIVE[adj.toLowerCase()]
  },
  {
    id: "since",
    wrong: "I've lived here since two years.",
    right: "I've lived here for two years.",
    why: "For + duración. Since + el momento en que empezó.",
    pattern:
      /\bsince (\d+|two|three|four|five|six|ten|many|a few) (years|months|weeks|days|hours)\b(?! ago)/gi,
    replace: "for $1 $2"
  },
  {
    id: "didnt-past",
    wrong: "I didn't went.",
    right: "I didn't go.",
    why: "Didn't ya marca el pasado; el verbo vuelve a su forma base.",
    pattern: new RegExp(
      `\\b(didn't|did not) (${Object.keys(BASE_FORM).join("|")})\\b`,
      "gi"
    ),
    replace: (_m, neg, verb) => `${neg} ${BASE_FORM[verb.toLowerCase()]}`
  },
  {
    id: "modal-to",
    wrong: "I can to help you.",
    right: "I can help you.",
    why: "Can, must y should van directo con el verbo, sin to.",
    pattern: /\b(I|you|he|she|it|we|they) (can|must|should) to (?=[a-z])/gi,
    replace: "$1 $2 "
  },
  {
    id: "third-person",
    wrong: "He don't know.",
    right: "He doesn't know.",
    why: "Con he, she e it se usa doesn't.",
    pattern: /\b(he|she|it) don't\b/gi,
    replace: "$1 doesn't"
  },
  {
    id: "every",
    wrong: "I study every days.",
    right: "I study every day.",
    why: "Every va con singular.",
    pattern: /\bevery (day|week|month|year|morning|night)s\b/gi,
    replace: "every $1"
  },
  {
    id: "call-this",
    wrong: "How do you call this?",
    right: "What do you call this?",
    why: "Para preguntar el nombre de algo se usa what.",
    pattern: /\bhow do you call (this|that|it)\b/gi,
    replace: (m, what) =>
      `${m.startsWith("H") ? "What" : "what"} do you call ${what}`
  },
  {
    id: "days",
    wrong: "See you in Monday.",
    right: "See you on Monday.",
    why: "Los días van con on; los meses y años, con in.",
    pattern:
      /\bin (Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)(s?)\b(?!')/gi,
    replace: "on $1$2"
  },
  {
    id: "night",
    wrong: "I work in the night.",
    right: "I work at night.",
    why: "In the morning, in the afternoon, pero at night.",
    pattern: new RegExp(`\\bin the night${END}`, "gi"),
    replace: "at night"
  },
  {
    id: "consist",
    wrong: "The test consists on ten questions.",
    right: "The test consists of ten questions.",
    why: "Consistir en es consist of.",
    pattern:
      /\bconsist(s|ed)? (?:on|in) (?=(?:a|an|the|two|three|ten|\d+)\b)/gi,
    replace: "consist$1 of "
  },
  {
    id: "interested",
    wrong: "I'm interested on this job.",
    right: "I'm interested in this job.",
    why: "Interested siempre va con in.",
    pattern: /\binterested on\b/gi,
    replace: "interested in"
  },
  {
    id: "good-at",
    wrong: "She's good in math.",
    right: "She's good at math.",
    why: "Ser bueno para algo es good at.",
    pattern:
      /\b(good|bad) in (math|maths|english|sports|cooking|languages)\b/gi,
    replace: "$1 at $2"
  },
  {
    id: "think-in",
    wrong: "I'm thinking in you.",
    right: "I'm thinking about you.",
    why: "Pensar en alguien es think about.",
    pattern: /\bthink(s|ing)? in (you|him|her|them|it)\b/gi,
    replace: "think$1 about $2"
  },
  {
    id: "dream",
    wrong: "I dreamed with you.",
    right: "I dreamed about you.",
    why: "Soñar con es dream about.",
    pattern: /\bdream(s|ed|t|ing)? with (you|him|her|them|my|a)\b/gi,
    replace: "dream$1 about $2"
  },
  {
    id: "miss",
    wrong: "I lost the bus.",
    right: "I missed the bus.",
    why: "Un bus o un vuelo se pierde con miss. Lose es extraviar.",
    pattern: /\b(lose|lost) (the|my) (bus|flight|train|plane)\b/gi,
    replace: (_m, verb, det, what) =>
      `${verb.toLowerCase() === "lose" ? "miss" : "missed"} ${det} ${what}`
  },
  {
    id: "have-state",
    wrong: "I have hungry.",
    right: "I'm hungry.",
    why: "Hambre, sed, frío, calor y miedo van con be.",
    pattern: new RegExp(
      `\\b(I|you|we|they) have (hungry|thirsty|sleepy|afraid|cold|hot)${END}`,
      "gi"
    ),
    replace: (_m, who, state) => `${BE[who.toLowerCase()]} ${state}`
  },
  {
    id: "most-people",
    wrong: "The most of people like it.",
    right: "Most people like it.",
    why: "La mayoría de la gente es most people, sin the ni of.",
    pattern:
      /\b(?:the )?most of (?:the )?people\b(?! (?:I|you|we|who|in|at))/gi,
    replace: (m) => (/^[TM]/.test(m) ? "Most people" : "most people")
  },
  {
    id: "for-purpose",
    wrong: "I'm here for learn English.",
    right: "I'm here to learn English.",
    why: "Para + verbo se dice con to, no con for.",
    pattern: /\bfor (?:to )?(learn|buy|improve|speak|understand|eat)\b/gi,
    replace: "to $1"
  },
  {
    id: "job-article",
    wrong: "She is teacher.",
    right: "She is a teacher.",
    why: "Las profesiones en singular llevan a o an.",
    pattern:
      /\b(I am|I'm|he is|he's|she is|she's) (doctor|teacher|engineer|student|lawyer|nurse|designer|developer|architect)\b/gi,
    replace: (_m, who, job) =>
      `${who} ${/^[ae]/i.test(job) ? "an" : "a"} ${job}`
  },
  {
    id: "missing-it",
    wrong: "Is raining.",
    right: "It's raining.",
    why: "En inglés la frase siempre lleva sujeto, aunque sea it.",
    pattern:
      /^is (raining|snowing|cold|hot|late|early|important|possible|necessary)\b(?![^.!]*\?)/gi,
    replace: "It's $1"
  },
  {
    id: "if-would",
    wrong: "If I would have money, I'd travel.",
    right: "If I had money, I'd travel.",
    why: "Después de if va el pasado; would va en la otra mitad.",
    pattern:
      /\bif (I|you|he|she|we|they) would have (?=(?:a|the|more|time|money)\b)/gi,
    replace: (m, who) => `${m.startsWith("I") ? "If" : "if"} ${who} had `
  },
  {
    id: "discuss",
    wrong: "Let's discuss about the plan.",
    right: "Let's discuss the plan.",
    why: "Discuss ya significa hablar de: no lleva about.",
    pattern: /\bdiscuss(ed|ing)? about\b/gi,
    replace: "discuss$1"
  },
  {
    id: "know-to",
    wrong: "I know to cook.",
    right: "I know how to cook.",
    why: "Saber hacer algo es know how to. También puedes decir I can cook.",
    pattern: /\bknow(s)? to (cook|swim|drive|speak|play|dance|use)\b/gi,
    replace: "know$1 how to $2"
  }
]

export interface MistakeHit {
  mistake: CommonMistake
  found: string
}

/** Busca errores en un texto en inglés y devuelve también el texto corregido. */
export function reviewEnglish(text: string): {
  hits: MistakeHit[]
  corrected: string
} {
  // Los teclados móviles escriben ’ y los patrones esperan '.
  let corrected = text.replace(/’/g, "'")
  const hits: MistakeHit[] = []
  for (const mistake of COMMON_MISTAKES) {
    const found = corrected.match(mistake.pattern)?.[0]
    if (!found) continue
    hits.push({ mistake, found: found.trim() })
    corrected = corrected.replace(mistake.pattern, mistake.replace as string)
  }
  return {
    hits,
    corrected: corrected.replace(/^\s*[a-z]/, (c) =>
      /^\s*[A-Z]/.test(text) ? c.toUpperCase() : c
    )
  }
}
