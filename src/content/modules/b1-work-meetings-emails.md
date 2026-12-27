---
title: "Inglés para Trabajo, Reuniones, Standups y Correos Reales"
shortTitle: "Trabajo y Reuniones"
summary: "Comunica avances, bloqueos, dudas y seguimientos en reuniones y mensajes (Slack/email) de forma clara, profesional y sin sonar como plantilla robótica."
level: "B1"
order: 14.3
category: "colloquial"
featured: true
estimatedMinutes: 9
labType: "none"
realHooks:
  - en: "Quick update: I wrapped up the API changes and I'm moving on to testing."
    es: "Actualización rápida: terminé los cambios de la API y paso a pruebas."
    highlight: "wrapped up ... moving on to"
    note: "Perfecto para daily standups de 30 segundos."
  - en: "Just to make sure we're aligned, are we shipping this on Thursday?"
    es: "Solo para asegurar que estamos alineados, ¿lanzamos esto el jueves?"
    highlight: "Just to make sure we're aligned"
  - en: "I'm blocked on the login flow—could someone take a quick look?"
    es: "Estoy bloqueado en el flujo de login, ¿alguien podría echarle un vistazo rápido?"
    highlight: "blocked on ... take a quick look"
spanishTraps:
  - wrong: "I have a doubt about this task."
    right: "I have a quick question about this task."
    why: "En inglés 'doubt' implica desconfianza o escepticismo. Para 'tengo una duda' di siempre 'I have a question'."
  - wrong: "Please find attached the document of the meeting."
    right: "I've attached the meeting notes below."
    why: "'Please find attached' suena anticuado (siglo XX). En equipos modernos se habla directo y humano."
  - wrong: "Can you explain me how it works?"
    right: "Can you walk me through how it works?"
    why: "'Explain' nunca lleva pronombre directo ('explain TO me'), y 'walk me through' es el estándar laboral para 'explícame paso a paso'."
useCases:
  - situation: "Daily Standup"
    context: "Reportando ayer, hoy y bloqueos en 20 segundos."
    en: "Yesterday I finished the dashboard layout. Today I'm focusing on search filters. No blockers on my side."
    es: "Ayer terminé el diseño del dashboard. Hoy me enfoco en los filtros de búsqueda. Sin bloqueos de mi lado."
    takeaway: "'No blockers on my side' cierra tu intervención con seguridad."
  - situation: "En llamada (problemas de audio o interrupción)"
    context: "Retomando la palabra o pidiendo repetir sin pena."
    en: "Sorry, you cut out for a second there—could you repeat the last part?"
    es: "Perdón, se cortó tu audio un segundo ahí, ¿podrías repetir la última parte?"
    takeaway: "'You cut out' = se te cortó el audio. Mucho mejor que 'I don't listen you'."
  - situation: "Mensaje de seguimiento (Slack / Email)"
    context: "Recordando algo pendiente sin sonar impaciente."
    en: "Hey! Just circling back on the design feedback—let me know if you need anything from me."
    es: "¡Hola! Solo retomando el feedback de diseño; avísame si necesitas algo de mi parte."
    takeaway: "'Just circling back on...' o 'Just following up on...' son amables y efectivos."
quickDrills:
  - id: "b1w-1"
    type: "choice"
    prompt: "Quieres decir 'Tengo una duda sobre el plazo'. ¿Qué eliges?"
    options:
      [
        "I have a quick question about the deadline.",
        "I have a doubt about the deadline.",
        "I have a question for knowing the deadline.",
        "I doubt about the deadline."
      ]
    answer: "I have a quick question about the deadline."
    explanation: "'Doubt' significa desconfianza. Usa 'question' para pedir aclaración."
  - id: "b1w-2"
    type: "cloze"
    prompt: "El audio de tu compañero se entrecortó en Zoom/Meet:"
    sentence: "Sorry, you ___ for a second—could you say that again?"
    options: ["cut out", "cut off", "broke up", "turned down"]
    answer: "cut out"
    explanation: "'You cut out' (o 'you're breaking up') es la expresión estándar para audio entrecortado."
  - id: "b1w-3"
    type: "choice"
    prompt: "¿Cómo pides que alguien te explique un proceso paso a paso?"
    options:
      [
        "Could you walk me through it?",
        "Could you explain me it?",
        "Could you say me the steps?",
        "Could you pass me through it?"
      ]
    answer: "Could you walk me through it?"
    explanation: "'Walk someone through something' = guiar paso a paso."
  - id: "b1w-4"
    type: "order"
    prompt: "Ordena la frase para confirmar entendimiento:"
    options:
      ["Just", "to", "make", "sure", "we're", "on", "the", "same", "page."]
    answer: "Just to make sure we're on the same page."
    explanation: "Expresión clave para resumir acuerdos antes de terminar una reunión."
neverForget:
  mnemonicTitle: "Question ≠ Doubt · Walk me through ≠ Explain me"
  mnemonicRule: "En trabajo remoto, brevedad + claridad ganan siempre: usa verbos de acción ('wrap up', 'follow up', 'walk through', 'take a look')."
  visualAnchor: "Standup = Yesterday I wrapped up... / Today I'm focusing on... / No blockers on my side."
  recallCards:
    - front: "¿Cómo dices 'Se te cortó el audio un segundo' en una llamada?"
      back: "Sorry, you cut out for a second there."
    - front: "¿Cómo dices '¿Me puedes explicar esto paso a paso?'?"
      back: "Could you walk me through this?"
    - front: "¿Por qué no debes decir 'I have a doubt'?"
      back: "Porque 'doubt' suena a sospecha/desconfianza; usa 'I have a question'."
dailyPractice:
  duration: "3 min/día"
  habits:
    - id: "b1w-h1"
      title: "Tu standup personal de 30 segundos"
      action: "Al empezar a trabajar, di en voz alta en inglés qué hiciste ayer y qué harás hoy."
      frequency: "Diario"
---

## Kit de frases reales para reuniones y chat

- **Para compartir pantalla**: `Let me share my screen—can everyone see it?`
- **Para tomar la palabra**: `Can I jump in for a second?` / `Quick thought on that...`
- **Para ganar 5 segundos mientras piensas**: `That's a good question—let me think for a second.`
- **Para cerrar y acordar pasos**: `Let's wrap up. I'll follow up with a summary in Slack.`
- **Para decir que volverás con una respuesta**: `I don't have the exact number on hand, let me double-check and get back to you.`
