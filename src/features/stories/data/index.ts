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
  },
  {
    id: "the-new-neighbor",
    title: "The New Neighbor",
    teaser: "Un ruido raro al otro lado de la pared.",
    level: "A1",
    lines: [
      {
        en: "Nina lives alone in a small apartment.",
        es: "Nina vive sola en un apartamento pequeño."
      },
      {
        en: "Every night at nine, she hears a noise next door.",
        es: "Todas las noches a las nueve oye un ruido en la casa de al lado."
      },
      {
        en: "Tap, tap, tap. It is not music and it is not a TV.",
        es: "Tap, tap, tap. No es música y no es un televisor."
      },
      {
        en: "On Friday, she knocks on her neighbor's door.",
        es: "El viernes toca la puerta de su vecino."
      },
      {
        en: "An old man opens it. He is wearing shiny black shoes.",
        es: "Abre un señor mayor. Lleva unos zapatos negros brillantes."
      },
      {
        en: '"I\'m sorry about the noise," he says. "I\'m learning to tap dance."',
        es: "«Perdón por el ruido», dice. «Estoy aprendiendo claqué»."
      },
      {
        en: 'Nina smiles. "Can I learn too?"',
        es: "Nina sonríe. «¿Puedo aprender yo también?»"
      }
    ],
    questions: [
      {
        question: "What is the noise?",
        options: ["The man is dancing.", "The TV is on.", "A dog is hungry."],
        answer: "The man is dancing."
      },
      {
        question: "When does Nina hear it?",
        options: ["At nine every night.", "Every morning.", "Only on Fridays."],
        answer: "At nine every night."
      }
    ]
  },
  {
    id: "lost-in-the-airport",
    title: "Forty Minutes",
    teaser: "Cuarenta minutos, dos terminales y un desconocido.",
    level: "A2",
    lines: [
      {
        en: "Marcos had forty minutes to catch his second flight.",
        es: "Marcos tenía cuarenta minutos para tomar su segundo vuelo."
      },
      {
        en: "He looked at the screen, but his gate wasn't there.",
        es: "Miró la pantalla, pero su puerta no aparecía."
      },
      {
        en: '"Excuse me, where is gate C12?" he asked a woman in uniform.',
        es: "«Disculpe, ¿dónde está la puerta C12?», le preguntó a una mujer de uniforme."
      },
      {
        en: '"That\'s in the other terminal. You need to take the train."',
        es: "«Eso queda en la otra terminal. Tiene que tomar el tren»."
      },
      {
        en: "He ran, but his suitcase was heavy and he dropped his passport.",
        es: "Corrió, pero la maleta pesaba mucho y se le cayó el pasaporte."
      },
      {
        en: "A boy picked it up and ran after him.",
        es: "Un muchacho lo recogió y corrió tras él."
      },
      {
        en: '"You dropped this!" the boy shouted.',
        es: "«¡Se le cayó esto!», gritó el muchacho."
      },
      {
        en: "Marcos arrived at the gate at the last minute. The flight was delayed two hours.",
        es: "Marcos llegó a la puerta en el último minuto. El vuelo tenía dos horas de retraso."
      },
      {
        en: "He laughed, bought two sandwiches, and went to look for the boy.",
        es: "Se rio, compró dos sándwiches y fue a buscar al muchacho."
      }
    ],
    questions: [
      {
        question: "Why did Marcos take the train?",
        options: [
          "His gate was in another terminal.",
          "His flight was canceled.",
          "He wanted to leave the airport."
        ],
        answer: "His gate was in another terminal."
      },
      {
        question: "What did the boy do?",
        options: [
          "He returned the passport.",
          "He took the suitcase.",
          "He bought a sandwich."
        ],
        answer: "He returned the passport."
      },
      {
        question: "What happened at the gate?",
        options: [
          "The flight was delayed.",
          "The plane was gone.",
          "The gate was closed."
        ],
        answer: "The flight was delayed."
      }
    ]
  },
  {
    id: "the-apartment-viewing",
    title: "Too Good to Be True",
    teaser: "Un apartamento perfecto a mitad de precio.",
    level: "B1",
    lines: [
      {
        en: "The photos were perfect: big windows, wooden floors, and a price that made no sense.",
        es: "Las fotos eran perfectas: ventanas grandes, pisos de madera y un precio que no tenía sentido."
      },
      {
        en: "Camila had been looking for an apartment for three months, so she wrote right away.",
        es: "Camila llevaba tres meses buscando apartamento, así que escribió de inmediato."
      },
      {
        en: '"I\'m abroad at the moment," the owner replied, "but if you send the deposit today, I\'ll mail you the keys."',
        es: "«Ahora mismo estoy en el extranjero», respondió el dueño, «pero si envías el depósito hoy, te mando las llaves por correo»."
      },
      {
        en: "She was about to pay when something stopped her.",
        es: "Estaba a punto de pagar cuando algo la detuvo."
      },
      {
        en: "In one photo, she could see palm trees through the window. She lived in Chicago.",
        es: "En una foto se veían palmeras por la ventana. Ella vivía en Chicago."
      },
      {
        en: '"Could we do a video call from the apartment?" she asked.',
        es: "«¿Podemos hacer una videollamada desde el apartamento?», preguntó."
      },
      {
        en: "The owner never wrote back.",
        es: "El dueño nunca volvió a escribir."
      },
      {
        en: "A week later she found a smaller place with ugly curtains and a landlord who actually showed up.",
        es: "Una semana después encontró un lugar más pequeño, con cortinas feas y un casero que sí apareció."
      },
      {
        en: "She signed the lease that same afternoon.",
        es: "Firmó el contrato esa misma tarde."
      }
    ],
    questions: [
      {
        question: "What made Camila suspicious?",
        options: [
          "A detail in a photo.",
          "The color of the walls.",
          "A phone call."
        ],
        answer: "A detail in a photo."
      },
      {
        question: "What did the owner ask for?",
        options: [
          "A deposit before a visit.",
          "A video call.",
          "A letter from her boss."
        ],
        answer: "A deposit before a visit."
      },
      {
        question: "Why did she choose the second apartment?",
        options: [
          "The landlord was real.",
          "It was bigger.",
          "It had palm trees."
        ],
        answer: "The landlord was real."
      }
    ]
  },
  {
    id: "the-last-word",
    title: "The Last Word",
    teaser: "Dos hermanos, una casa y todo lo que no se dice.",
    level: "C2",
    lines: [
      {
        en: "My brother and I had not spoken in six years, which is to say we had been perfectly polite.",
        es: "Mi hermano y yo llevábamos seis años sin hablarnos, es decir, habíamos sido perfectamente educados."
      },
      {
        en: "We met at our mother's house to divide what was left of it.",
        es: "Nos vimos en casa de nuestra madre para repartir lo que quedaba de ella."
      },
      {
        en: '"You take the clock," he said. "You were always the punctual one."',
        es: "«Llévate el reloj», dijo. «Tú siempre fuiste la puntual»."
      },
      {
        en: "I had arrived late to the funeral, and we both knew it.",
        es: "Yo había llegado tarde al funeral, y los dos lo sabíamos."
      },
      {
        en: "Had he shouted, I would have known what to do.",
        es: "Si hubiera gritado, yo habría sabido qué hacer."
      },
      {
        en: "Instead, I handed him her recipe book, the one with his name misspelled on the first page.",
        es: "En cambio, le entregué el libro de recetas de ella, el que tenía su nombre mal escrito en la primera página."
      },
      {
        en: "He ran his thumb over the mistake for longer than the word deserved.",
        es: "Pasó el pulgar sobre el error más tiempo del que la palabra merecía."
      },
      {
        en: '"She never did learn to spell it," he said, and it was the closest either of us came to an apology.',
        es: "«Nunca aprendió a escribirlo», dijo, y fue lo más cerca que cualquiera de los dos estuvo de una disculpa."
      },
      {
        en: "I left the clock on the wall. It had stopped years ago, and neither of us mentioned it.",
        es: "Dejé el reloj en la pared. Se había parado hacía años, y ninguno de los dos lo mencionó."
      }
    ],
    questions: [
      {
        question: "What does the brother's comment about the clock really do?",
        options: [
          "It criticizes her for being late.",
          "It praises her honestly.",
          "It offers a valuable gift."
        ],
        answer: "It criticizes her for being late."
      },
      {
        question: 'What does "we had been perfectly polite" suggest?',
        options: [
          "Distance disguised as good manners.",
          "A warm relationship.",
          "A legal agreement."
        ],
        answer: "Distance disguised as good manners."
      },
      {
        question: "What is the closest thing to an apology?",
        options: [
          "The remark about the misspelled name.",
          "The gift of the clock.",
          "A letter from their mother."
        ],
        answer: "The remark about the misspelled name."
      }
    ]
  }
]
