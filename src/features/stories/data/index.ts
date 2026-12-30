import type { Story } from "@/features/stories/types"

/** Historias originales cortas, graduadas por nivel, con traducción por frase. */
export const STORIES: Story[] = [
  {
    id: "the-wrong-coffee",
    title: "The Wrong Coffee",
    teaser: "Un café con el nombre equivocado.",
    level: "A1",
    lines: [
      {
        en: "Every morning, Leo buys a coffee near his office.",
        es: "Cada mañana, Leo compra un café cerca de su oficina."
      },
      {
        en: "Today the shop is full and he is late.",
        es: "Hoy la tienda está llena y él va tarde."
      },
      {
        en: "He takes a cup from the counter and runs.",
        es: "Toma un vaso del mostrador y corre."
      },
      {
        en: 'At work, he looks at the cup. It says "Mia".',
        es: "En el trabajo, mira el vaso. Dice «Mia»."
      },
      {
        en: "The coffee is very sweet, and Leo hates sugar.",
        es: "El café está muy dulce, y Leo odia el azúcar."
      },
      {
        en: "Then a new woman walks into the office with a cup.",
        es: "Entonces una mujer nueva entra a la oficina con un vaso."
      },
      {
        en: '"Hi, I\'m Mia," she says. "Are you Leo? I think I have your coffee."',
        es: "«Hola, soy Mia», dice. «¿Eres Leo? Creo que tengo tu café»."
      }
    ],
    questions: [
      {
        question: "Why does Leo take the wrong cup?",
        options: [
          "Because he is late.",
          "Because he likes sugar.",
          "Because he knows Mia."
        ],
        answer: "Because he is late."
      },
      {
        question: "Where does Leo meet Mia?",
        options: ["At his office.", "At the coffee shop.", "On the bus."],
        answer: "At his office."
      }
    ]
  },
  {
    id: "the-blue-umbrella",
    title: "The Blue Umbrella",
    teaser: "Un paraguas que siempre vuelve.",
    level: "A1",
    lines: [
      {
        en: "Rosa has an old blue umbrella.",
        es: "Rosa tiene un viejo paraguas azul."
      },
      {
        en: "It is ugly, but it was her grandmother's.",
        es: "Es feo, pero era de su abuela."
      },
      {
        en: "One rainy day, she sees a boy with no umbrella.",
        es: "Un día de lluvia, ve a un niño sin paraguas."
      },
      {
        en: '"Take mine," she says. "My house is very close."',
        es: "«Toma el mío», le dice. «Mi casa está muy cerca»."
      },
      {
        en: "A week later, there is a box at her door.",
        es: "Una semana después, hay una caja en su puerta."
      },
      {
        en: "Inside, she finds the umbrella and a small note.",
        es: "Adentro encuentra el paraguas y una nota pequeña."
      },
      {
        en: 'It says: "Thank you. It isn\'t ugly at all."',
        es: "Dice: «Gracias. No es nada feo»."
      }
    ],
    questions: [
      {
        question: "Why is the umbrella special?",
        options: [
          "It was her grandmother's.",
          "It is new.",
          "It was very expensive."
        ],
        answer: "It was her grandmother's."
      },
      {
        question: "What is in the box?",
        options: [
          "The umbrella and a note.",
          "A new umbrella.",
          "Some flowers."
        ],
        answer: "The umbrella and a note."
      }
    ]
  },
  {
    id: "the-last-train",
    title: "The Last Train",
    teaser: "Dos desconocidos y una estación cerrada.",
    level: "A2",
    lines: [
      {
        en: "Daniel ran down the stairs, but the train was already leaving.",
        es: "Daniel bajó corriendo las escaleras, pero el tren ya se iba."
      },
      {
        en: "It was the last one of the night.",
        es: "Era el último de la noche."
      },
      {
        en: "An old man was sitting on a bench, eating an orange.",
        es: "Un señor mayor estaba sentado en una banca, comiéndose una naranja."
      },
      {
        en: '"Did you miss it too?" Daniel asked.',
        es: "«¿Usted también lo perdió?», preguntó Daniel."
      },
      {
        en: '"No," said the man. "I come here every night to help people who did."',
        es: "«No», dijo el hombre. «Vengo cada noche a ayudar a quienes lo pierden»."
      },
      {
        en: "He took a car key out of his pocket and smiled.",
        es: "Sacó la llave de un carro del bolsillo y sonrió."
      },
      {
        en: '"Forty years ago, somebody did the same for me."',
        es: "«Hace cuarenta años, alguien hizo lo mismo por mí»."
      }
    ],
    questions: [
      {
        question: "What was the old man doing at the station?",
        options: [
          "Helping people who missed the train.",
          "Waiting for his wife.",
          "Selling oranges."
        ],
        answer: "Helping people who missed the train."
      },
      {
        question: "Why does he do it?",
        options: [
          "Somebody once helped him.",
          "It is his job.",
          "He can't sleep."
        ],
        answer: "Somebody once helped him."
      }
    ]
  },
  {
    id: "the-recipe",
    title: "Grandma's Secret Recipe",
    teaser: "El ingrediente secreto no era tan secreto.",
    level: "A2",
    lines: [
      {
        en: "Everyone in my family loved my grandma's cookies.",
        es: "A toda mi familia le encantaban las galletas de mi abuela."
      },
      {
        en: 'She never told us the recipe. "It\'s a secret," she always said.',
        es: "Nunca nos dio la receta. «Es un secreto», decía siempre."
      },
      {
        en: "Last summer, I asked her one more time.",
        es: "El verano pasado se lo pregunté una vez más."
      },
      {
        en: "She looked around and opened the kitchen drawer.",
        es: "Miró a su alrededor y abrió el cajón de la cocina."
      },
      {
        en: "She gave me an old piece of paper, and I read it carefully.",
        es: "Me dio un papel viejo y lo leí con cuidado."
      },
      {
        en: "It was the back of a flour bag from the supermarket.",
        es: "Era la parte de atrás de una bolsa de harina del supermercado."
      },
      {
        en: '"Now you know," she said. "Don\'t tell your mother."',
        es: "«Ahora ya lo sabes», dijo. «No le digas a tu mamá»."
      }
    ],
    questions: [
      {
        question: "Where did the recipe come from?",
        options: ["A bag of flour.", "A famous restaurant.", "Her own mother."],
        answer: "A bag of flour."
      },
      {
        question: "What does Grandma ask at the end?",
        options: [
          "To keep the secret.",
          "To buy more flour.",
          "To make cookies."
        ],
        answer: "To keep the secret."
      }
    ]
  },
  {
    id: "the-interview",
    title: "The Interview",
    teaser: "El candidato que llegó en el ascensor.",
    level: "B1",
    lines: [
      {
        en: "Sofía had been preparing for the interview for weeks.",
        es: "Sofía llevaba semanas preparándose para la entrevista."
      },
      {
        en: "On her way up, the elevator stopped between two floors.",
        es: "Cuando subía, el ascensor se detuvo entre dos pisos."
      },
      {
        en: "The only other person inside started breathing quickly.",
        es: "La única otra persona adentro empezó a respirar rápido."
      },
      {
        en: '"I can\'t stand small spaces," he admitted.',
        es: "«No soporto los espacios pequeños», admitió."
      },
      {
        en: "So she kept him talking about his dog until the doors finally opened.",
        es: "Así que lo mantuvo hablando de su perro hasta que por fin se abrieron las puertas."
      },
      {
        en: "She was twenty minutes late, and she was sure she had lost her chance.",
        es: "Llegó veinte minutos tarde y estaba segura de haber perdido su oportunidad."
      },
      {
        en: "Then the man from the elevator sat down across the table.",
        es: "Entonces el hombre del ascensor se sentó al otro lado de la mesa."
      },
      {
        en: '"I only have one question," he said. "When can you start?"',
        es: "«Solo tengo una pregunta», dijo. «¿Cuándo puedes empezar?»"
      }
    ],
    questions: [
      {
        question: "How did Sofía help the man?",
        options: [
          "She talked to him about his dog.",
          "She called a doctor.",
          "She opened the doors."
        ],
        answer: "She talked to him about his dog."
      },
      {
        question: "Who was the man?",
        options: [
          "The interviewer.",
          "Another candidate.",
          "The elevator technician."
        ],
        answer: "The interviewer."
      }
    ]
  },
  {
    id: "wrong-number",
    title: "Wrong Number",
    teaser: "Un mensaje enviado a la persona equivocada.",
    level: "B1",
    lines: [
      {
        en: "\"Don't forget the cake!\" said the message on Tom's phone.",
        es: "«¡No olvides la torta!», decía el mensaje en el teléfono de Tom."
      },
      {
        en: 'He didn\'t recognize the number, so he wrote back, "What cake?"',
        es: "No reconoció el número, así que respondió: «¿Qué torta?»"
      },
      {
        en: '"Very funny. Dad\'s turning seventy, and you promised."',
        es: "«Muy gracioso. Papá cumple setenta y lo prometiste»."
      },
      {
        en: "Tom could have ignored it, but he had nothing planned that evening.",
        es: "Tom podría haberlo ignorado, pero no tenía planes esa noche."
      },
      {
        en: "He explained the mistake and asked if they still needed a cake.",
        es: "Explicó el error y preguntó si todavía necesitaban una torta."
      },
      {
        en: "An hour later, he was standing at a stranger's door with chocolate cake.",
        es: "Una hora después, estaba en la puerta de un desconocido con torta de chocolate."
      },
      {
        en: "They've invited him to every birthday since then.",
        es: "Desde entonces lo han invitado a todos los cumpleaños."
      }
    ],
    questions: [
      {
        question: "Why did Tom get the message?",
        options: [
          "Someone texted the wrong number.",
          "It was his father's birthday.",
          "He works at a bakery."
        ],
        answer: "Someone texted the wrong number."
      },
      {
        question: "What happened in the end?",
        options: [
          "He became a friend of the family.",
          "He blocked the number.",
          "He ate the cake alone."
        ],
        answer: "He became a friend of the family."
      }
    ]
  },
  {
    id: "the-night-shift",
    title: "The Night Shift",
    teaser: "Alguien ordena la biblioteca de madrugada.",
    level: "B2",
    lines: [
      {
        en: "Ever since Nora took over the night shift, the library had been behaving oddly.",
        es: "Desde que Nora asumió el turno de noche, la biblioteca se comportaba de forma extraña."
      },
      {
        en: "Books she had left on the cart would turn up on the right shelves by dawn.",
        es: "Los libros que dejaba en el carrito aparecían en su estante correcto al amanecer."
      },
      {
        en: "She figured someone was pulling her leg.",
        es: "Supuso que alguien le tomaba el pelo."
      },
      {
        en: "One night, she turned off the lights and pretended to leave.",
        es: "Una noche apagó las luces y fingió que se iba."
      },
      {
        en: "Around three, she heard the cart rolling down the hallway.",
        es: "Hacia las tres oyó el carrito rodando por el pasillo."
      },
      {
        en: "It was Mr. Hale, who was supposed to have retired in the spring.",
        es: "Era el señor Hale, que supuestamente se había jubilado en primavera."
      },
      {
        en: '"I couldn\'t sleep," he said. "I wish I\'d found a hobby, but I only ever had this."',
        es: "«No podía dormir», dijo. «Ojalá hubiera encontrado un pasatiempo, pero solo tuve esto»."
      },
      {
        en: "The next evening, there were two mugs of tea on the front desk.",
        es: "La noche siguiente, había dos tazas de té en el mostrador."
      }
    ],
    questions: [
      {
        question: "What did Nora think at first?",
        options: [
          "Someone was playing a joke on her.",
          "The library was closing.",
          "Mr. Hale was ill."
        ],
        answer: "Someone was playing a joke on her."
      },
      {
        question: "What do the two mugs suggest?",
        options: [
          "She decided to welcome him.",
          "She reported him.",
          "She quit her job."
        ],
        answer: "She decided to welcome him."
      }
    ]
  },
  {
    id: "the-translator",
    title: "What the Translator Left Out",
    teaser: "Una negociación salvada por una omisión.",
    level: "C1",
    lines: [
      {
        en: "Not once in twenty years had Irene altered a client's words.",
        es: "Ni una sola vez en veinte años había alterado Irene las palabras de un cliente."
      },
      {
        en: "But the two brothers across the table hadn't spoken since their father's funeral.",
        es: "Pero los dos hermanos al otro lado de la mesa no se hablaban desde el funeral de su padre."
      },
      {
        en: "One had grown up in Lyon, the other in Boston, and they no longer shared a language.",
        es: "Uno había crecido en Lyon, el otro en Boston, y ya no compartían un idioma."
      },
      {
        en: '"Tell him he\'s every bit as stubborn as the old man," the elder snapped.',
        es: "«Dígale que es igual de terco que el viejo», soltó el mayor."
      },
      {
        en: "Irene paused for slightly longer than was professional.",
        es: "Irene hizo una pausa algo más larga de lo profesional."
      },
      {
        en: '"He says you remind him of your father," she said.',
        es: "«Dice que le recuerdas a tu padre», dijo ella."
      },
      {
        en: "It was, strictly speaking, accurate.",
        es: "Era, en sentido estricto, exacto."
      },
      {
        en: "The younger brother put down his pen, and for the first time that day, nobody needed her.",
        es: "El hermano menor soltó el bolígrafo y, por primera vez ese día, nadie la necesitó."
      }
    ],
    questions: [
      {
        question: "What did Irene change?",
        options: [
          "The tone of the message.",
          "The price of the house.",
          "Nothing at all."
        ],
        answer: "The tone of the message."
      },
      {
        question: "Why did nobody need her at the end?",
        options: [
          "The brothers had connected.",
          "The meeting was cancelled.",
          "She was fired."
        ],
        answer: "The brothers had connected."
      }
    ]
  }
]
