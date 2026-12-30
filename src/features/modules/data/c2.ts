import type { ModuleEntry } from "@/features/modules/types"

export const C2_MODULES: ModuleEntry[] = [
  {
    "slug": "c2-nuance-pragmatics",
    "title": "Matices, hedging y subjuntivo formal",
    "shortTitle": "Matices, hedging y subjuntivo formal",
    "summary":
      "Graduar lo que afirmas, elegir el tono y usar subjuntivo formal y phrasal verbs avanzados.",
    "level": "C2",
    "order": 23,
    "category": "colloquial",
    "featured": false,
    "estimatedMinutes": 9,
    "labType": "register-compare",
    "labPreset": "work-casual",
    "realHooks": [
      {
        "en": "It's essential that every detail be fleshed out before we launch.",
        "es": "Es esencial que cada detalle se desarrolle por completo antes de lanzar.",
        "highlight": "that every detail be fleshed out",
        "note":
          "Subjuntivo mandativo C2: 'essential/suggest/insist that + sujeto + verbo BASE (be, go, stay)'."
      },
      {
        "en": "That strategy tends to work, though we might want to stave off scope creep.",
        "es": "Esa estrategia suele funcionar, aunque quizá convenga mantener a raya el exceso de alcance.",
        "highlight": "tends to · might want to · stave off",
        "note": "Hedging diplomático + phrasal verb C2 ('stave off')."
      },
      {
        "en": "Don't gloss over the subtle nuances—regulators are clamping down on vague claims.",
        "es": "No pases por alto los matices sutiles; los reguladores están endureciendo medidas contra afirmaciones vagas.",
        "highlight": "gloss over · clamping down on"
      }
    ],
    "spanishTraps": [
      {
        "wrong":
          "Your proposal is wrong and won't work (demasiado brusco en inglés profesional).",
        "right":
          "That approach might run into a few scaling issues—perhaps we could explore an alternative.",
        "why":
          "En cultura angloparlante profesional, la falta de 'hedging' suena agresiva aunque tu gramática sea perfecta."
      },
      {
        "wrong":
          "I suggest that he goes earlier / It is vital that she is present.",
        "right":
          "I suggest that he go earlier / It is vital that she be present.",
        "why":
          "En inglés formal (especialmente US), el subjuntivo tras suggest/recommend/insist/vital usa el verbo en forma base sin '-s' ni 'is'."
      }
    ],
    "useCases": [
      {
        "situation": "Dar una valoración delicada",
        "context": "Revisas el informe de un colega con más experiencia.",
        "en": "It's a strong draft, though the second section could arguably be fleshed out a little.",
        "es": "Es un buen borrador, aunque la segunda sección quizá podría desarrollarse un poco más.",
        "takeaway": "Elogio, matiz y sugerencia, en ese orden."
      },
      {
        "situation": "Cerrar una discusión sin ceder",
        "context": "No llegan a un acuerdo.",
        "en": "Be that as it may, we still need to decide by Friday.",
        "es": "Sea como sea, tenemos que decidir antes del viernes.",
        "takeaway": "Reconoce el punto sin darle la razón y avanza."
      }
    ],
    "quickDrills": [
      {
        "id": "c2n-1",
        "type": "cloze",
        "prompt": "Subjuntivo formal C2 tras 'recommended that':",
        "sentence":
          "The committee recommended that the policy ___ revised immediately.",
        "options": ["be", "is", "was", "being"],
        "answer": "be",
        "explanation":
          "El subjuntivo mandativo usa siempre la forma base del verbo ('be', 'submit', 'attend') para todas las personas."
      },
      {
        "id": "c2n-2",
        "type": "choice",
        "prompt":
          "¿Cuál phrasal verb C2 significa 'pasar por alto o maquillar un detalle importante'?",
        "options": ["gloss over", "flesh out", "clamp down on", "stave off"],
        "answer": "gloss over",
        "explanation":
          "'gloss over' = restar importancia o pasar rápido por encima; 'flesh out' = desarrollar en detalle."
      },
      {
        "id": "c2n-3",
        "type": "choice",
        "prompt":
          "¿Qué frase aplica mejor 'hedging' diplomático C2 para discrepar en una reunión?",
        "options": [
          "I see where you're coming from; however, it could arguably slow down onboarding.",
          "You are totally mistaken about onboarding.",
          "No, that's bad for onboarding.",
          "I disagree completely and that's final."
        ],
        "answer":
          "I see where you're coming from; however, it could arguably slow down onboarding.",
        "explanation":
          "Validar primero ('I see where you're coming from') + matizar ('could arguably') es sello de dominio C2."
      }
    ],
    "neverForget": {
      "mnemonicTitle": "Validar + Matizar (Hedging) + Precisión Léxica",
      "mnemonicRule":
        "Nivel C2 no es usar palabras rebuscadas: es elegir el registro exacto, suavizar críticas con hedging y dominar phrasal verbs con precisión quirúrgica.",
      "visualAnchor":
        "Subjuntivo formal = verbo DESNUDO tras 'that': insist that he BE, suggest that she GO.",
      "recallCards": [
        {
          "front":
            "Define estos 4 phrasal verbs C1–C2: flesh out, gloss over, stave off, clamp down on",
          "back":
            "desarrollar en detalle · pasar por alto · mantener a raya · tomar medidas drásticas contra."
        },
        {
          "front":
            "Di 4 marcadores de 'hedging' para sonar diplomático y preciso",
          "back":
            "tend to · arguably · it would appear that · we might want to · to some extent."
        },
        {
          "front":
            "Aplica subjuntivo formal: 'It is crucial that he ___ (be) informed.'",
          "back": "It is crucial that he be informed."
        }
      ]
    },
    "dailyPractice": {
      "duration": "5 min/día",
      "habits": [
        {
          "id": "c2n-h1",
          "title": "Reescribe una crítica directa usando Hedging",
          "action":
            "Toma una frase directa ('That's too slow') y suavízala como nativo C2 ('That tends to feel a bit sluggish—we might want to optimize it').",
          "frequency": "3 veces/semana"
        },
        {
          "id": "c2n-h2",
          "title": "Consume 10 min de contenido nativo sin filtro",
          "action":
            "Escucha entrevistas, debates o ensayos de opinión anotando 2 expresiones de matiz en tu mazo SRS.",
          "frequency": "Diario"
        }
      ]
    }
  }
]
