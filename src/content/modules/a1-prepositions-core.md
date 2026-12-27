---
title: "Preposiciones Esenciales: IN, ON, AT (Espacio, Tiempo y Transporte)"
shortTitle: "IN / ON / AT en 3D"
summary: "Aprende de una vez la lógica visual 3D de IN (volumen), ON (superficie) y AT (punto exacto) con laboratorio interactivo Three.js."
level: "A1"
order: 3
category: "prepositions"
featured: true
estimatedMinutes: 9
labType: "prepositions-3d"
labPreset: "core"
realHooks:
  - en: "I'm on the bus right now—I'll be at the station in ten minutes."
    es: "Voy en el bus ahora mismo; estaré en la estación en diez minutos."
    highlight: "on the bus / at the station / in ten minutes"
    note: "Tres preposiciones en una frase que en español sería todo 'en'."
  - en: "Let's meet on Friday at 6 PM in downtown."
    es: "Encontrémonos el viernes a las 6 PM en el centro."
    highlight: "on Friday / at 6 PM / in downtown"
  - en: "My notes are on my phone, saved in a folder."
    es: "Mis notas están en mi teléfono, guardadas en una carpeta."
    highlight: "on my phone / in a folder"
    note: "Pantallas y dispositivos usan ON; carpetas y cajas usan IN."
spanishTraps:
  - wrong: "I am in the bus / I saw it in Instagram."
    right: "I'm on the bus / I saw it on Instagram."
    why: "Transporte donde puedes caminar adentro (bus, tren, avión) y pantallas/redes SIEMPRE usan ON."
  - wrong: "The meeting is in Monday at the morning."
    right: "The meeting is on Monday in the morning."
    why: "Días/fechas = ON; partes del día = IN the morning/afternoon/evening (excepción: AT night)."
  - wrong: "Get on the car!"
    right: "Get in the car!"
    why: "En un coche o taxi no puedes caminar; entras en un volumen cerrado → IN."
quickDrills:
  - id: "a1p-1"
    type: "cloze"
    prompt: "Elige la preposición para una pantalla / red social:"
    sentence: "I learned that slang expression ___ YouTube."
    options: ["on", "in", "at", "of"]
    answer: "on"
    explanation: "Medios digitales y pantallas (on TV, on YouTube, on my laptop, on the phone) usan ON."
  - id: "a1p-2"
    type: "cloze"
    prompt: "Pirámide temporal (meses vs días vs horas):"
    sentence: "The flight leaves ___ Tuesday ___ 7:15 AM."
    options: ["on / at", "in / at", "at / on", "on / in"]
    answer: "on / at"
    explanation: "Día específico = ON Tuesday; hora exacta de reloj = AT 7:15 AM."
  - id: "a1p-3"
    type: "choice"
    prompt: "¿Cuál pareja de transporte es 100% correcta?"
    options:
      [
        "in a taxi / on a plane",
        "on a taxi / in a plane",
        "at a taxi / on a plane",
        "in a taxi / in a train"
      ]
    answer: "in a taxi / on a plane"
    explanation: "Si puedes caminar por un pasillo o sentarte sobre él (bus, train, plane, bike) → ON. Si entras agachado a sentarte (car, taxi) → IN."
  - id: "a1p-4"
    type: "cloze"
    prompt: "Excepción clave de partes del día:"
    sentence: "I review flashcards ___ the morning and ___ night."
    options: ["in / at", "on / in", "at / at", "in / on"]
    answer: "in / at"
    explanation: "in the morning / in the afternoon / in the evening, pero siempre AT night."
neverForget:
  mnemonicTitle: "La Geometría 3D → 2D → 0D"
  mnemonicRule: "IN = Caja 3D (te rodea) | ON = Superficie 2D (toca encima o pasillo) | AT = Pin 0D (punto u hora exacta)."
  visualAnchor: "Pirámide del tiempo invertida: IN (años/meses) → ON (días/fechas) → AT (horas exactas)."
  recallCards:
    - front: "¿Por qué se dice 'on the plane' pero 'in the car'?"
      back: "En un avión/bus/tren hay una plataforma/pasillo por donde caminas (ON); en un carro solo te metes dentro (IN)."
    - front: "¿Qué preposición va con pantallas, internet, radio y teléfono?"
      back: "ON (on the internet, on TV, on the phone, on Instagram)."
    - front: "Completa: ___ 2026 / ___ May / ___ May 4th / ___ 9:00 AM"
      back: "IN 2026 / IN May / ON May 4th / AT 9:00 AM."
dailyPractice:
  duration: "3 min/día"
  habits:
    - id: "a1p-h1"
      title: "Etiqueta tu entorno en 3D"
      action: "Mira tu escritorio y di 3 frases: 'My coffee is ON the desk, my keys are IN my pocket, I'm AT home'."
      frequency: "Diario"
    - id: "a1p-h2"
      title: "Revisa tu agenda con IN/ON/AT"
      action: "Di tu próximo compromiso combinando los tres: 'I have a call ON Thursday AT 3 PM IN October'."
      frequency: "Diario"
---

## La regla maestra que reemplaza 50 listas

En español usamos **"en"** para casi todo. El inglés divide **"en"** por **dimensión espacial y tamaño temporal**:

| Preposición | Dimensión Espacial             | Escala Temporal                             | Casos Clave                                                         |
| :---------- | :----------------------------- | :------------------------------------------ | :------------------------------------------------------------------ |
| **`IN`**    | **3D — Volumen / Interior**    | **Grande**: siglos, años, meses, estaciones | `in a room`, `in a car`, `in Colombia`, `in July`, `in the morning` |
| **`ON`**    | **2D — Superficie / Contacto** | **Mediano**: días y fechas exactas          | `on the table`, `on the wall`, `on Monday`, `on the bus`, `on TV`   |
| **`AT`**    | **0D — Punto / Coordenada**    | **Exacto**: horas, momentos precisos        | `at the door`, `at 8:00`, `at home`, `at work`, `at night`          |

> **Prueba el Laboratorio 3D abajo**: rota el cubo, cambia entre `in`, `on`, `at`, `into`, `onto` y haz el **Quiz 3D** para fijar la imagen espacial para siempre.
