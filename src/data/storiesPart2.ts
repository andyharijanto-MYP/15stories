import { Story } from '../types/story';

export const storiesPart2: Story[] = [
  {
    id: 6,
    number: '06',
    slug: 'jack-and-the-beanstalk',
    title: 'Jack and the Beanstalk',
    origin: 'English Folktale',
    theme: 'Courage & Resourcefulness',
    mypPhase: 'Phase 1',
    cefrLevel: 'A2+',
    wordCount: 365,
    illustrationPath: '/src/assets/images/illus_jack_beanstalk_1796866265679.jpg',
    illustrationKey: 'jack-beanstalk',
    illustrationCaption: 'A handful of strange beans grew into a green ladder touching the clouds.',
    summary:
      'A poor farm boy trades his family’s cow for five magic beans, climbs a towering beanstalk into the clouds, and rescues treasure for his mother.',
    paragraphs: [
      'Jack lived with his widowed mother in a small cottage at the edge of a quiet village. They owned very little except an old milk cow. When winter passed and their cupboard stood empty, Jack’s mother sadly told him to lead the cow to the market and sell her for food.',
      'Along the country road, Jack met a cheerful old merchant who offered him five colorful beans in exchange for the cow. "Plant these tonight," the merchant promised, "and by sunrise they will reach the sky!" Jack traded the cow excitedly, though when he arrived home, his mother felt disappointed and threw the beans out of the window into the garden soil.',
      'When Jack woke up the next morning, a strange shadow covered his bedroom window. Looking outside, he gasped in amazement. A giant emerald beanstalk twisted upward like a staircase, disappearing high into the morning clouds. Determined to see where it led, Jack began to climb.',
      'At the top of the clouds stood a massive stone castle. Inside the warm kitchen, a friendly woman warned Jack to hide quickly inside an empty copper kettle before her husband, a fierce giant, returned. Soon the floor shook with heavy footsteps. After eating supper, the giant counted bags of gold coins that he had stolen years earlier from Jack’s late father, then fell asleep snoring.',
      'Quietly, Jack slipped out of the kettle, took one heavy bag of his family’s stolen gold, and hurried back down the green vine. Later, when he climbed once more to recover a singing golden harp, the harp cried out and woke the giant! Jack raced down the beanstalk as fast as he could, seized an axe from the shed, and chopped through the thick stem. The beanstalk crashed to the ground, keeping Jack and his mother safe forever.'
    ],
    moralOrTakeaway: 'Courage and quick thinking can turn an apparent mistake into a new beginning.',
    vocabulary: [
      {
        word: 'merchant',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'A person whose job is buying and selling goods.',
        contextClue: 'The old man on the road who offered to trade beans for the cow.',
        storySentence: 'Along the country road, Jack met a cheerful old merchant who offered him five colorful beans in exchange for the cow.',
        clozeSentence: 'A spice ____ at the market let us smell cinnamon and cardamom.',
        clozeAnswer: 'merchant'
      },
      {
        word: 'disappointed',
        partOfSpeech: 'adjective',
        cefr: 'A2+',
        definition: 'Unhappy because something did not happen as well as you hoped.',
        contextClue: 'How Jack’s mother felt when he brought home beans instead of money for food.',
        storySentence: 'Jack traded the cow excitedly, though when he arrived home, his mother felt disappointed and threw the beans out of the window into the garden soil.',
        clozeSentence: 'The team felt ____ when rain forced the championship match to stop.',
        clozeAnswer: 'disappointed'
      },
      {
        word: 'amazement',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'A strong feeling of great surprise and wonder.',
        contextClue: 'Jack gasped when he saw the giant beanstalk touching the clouds.',
        storySentence: 'Looking outside, he gasped in amazement.',
        clozeSentence: 'The children stared in ____ at the bright northern lights across the sky.',
        clozeAnswer: 'amazement'
      },
      {
        word: 'fierce',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Angry, strong, and frightening.',
        contextClue: 'Describes the giant whose heavy footsteps shook the castle floor.',
        storySentence: 'Inside the warm kitchen, a friendly woman warned Jack to hide quickly inside an empty copper kettle before her husband, a fierce giant, returned.',
        clozeSentence: 'Sailors waited in the harbor until the ____ winter storm passed.',
        clozeAnswer: 'fierce'
      },
      {
        word: 'recover',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'To get back something that was lost or taken away.',
        contextClue: 'Jack climbed up to bring back the singing harp that belonged to his family.',
        storySentence: 'Later, when he climbed once more to recover a singing golden harp, the harp cried out and woke the giant!',
        clozeSentence: 'The museum worked for years to ____ the missing painting.',
        clozeAnswer: 'recover'
      },
      {
        word: 'seized',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Took hold of something quickly and firmly.',
        contextClue: 'Jack grabbed the axe fast to chop down the beanstalk before the giant reached him.',
        storySentence: 'Jack raced down the beanstalk as fast as he could, seized an axe from the shed, and chopped through the thick stem.',
        clozeSentence: 'The lifeguard ____ the safety rope and tossed it into the rough waves.',
        clozeAnswer: 'seized'
      }
    ],
    questions: [
      {
        id: 'q6-1',
        type: 'multiple-choice',
        prompt: 'Why did Jack’s mother throw the five beans out of the window?',
        options: [
          'She wanted to plant them immediately.',
          'She was upset that Jack traded their cow for beans instead of money.',
          'She thought birds would enjoy eating them.',
          'The merchant told her to water them outside.'
        ],
        correctIndex: 1,
        explanation: 'Their cupboard was empty, so she was disappointed that Jack brought beans rather than cash for food.'
      },
      {
        id: 'q6-2',
        type: 'multiple-choice',
        prompt: 'Who helped Jack stay hidden when he first entered the castle kitchen?',
        options: [
          'The old merchant',
          'The singing golden harp',
          'The giant’s friendly wife',
          'A shepherd passing by'
        ],
        correctIndex: 2,
        explanation: 'The friendly woman in the kitchen warned Jack and told him to hide inside a copper kettle.'
      },
      {
        id: 'q6-3',
        type: 'true-false',
        prompt: 'True or False: The gold coins inside the castle originally belonged to Jack’s late father.',
        options: ['True', 'False'],
        correctIndex: 0,
        explanation: 'True. Paragraph 4 explains that the giant had stolen those coins years earlier from Jack’s late father.'
      },
      {
        id: 'q6-4',
        type: 'inference',
        prompt: 'How did Jack finally keep his mother and himself safe from the giant?',
        options: [
          'He asked the village guard to climb up with him.',
          'He locked the castle kitchen door from the outside.',
          'He chopped down the beanstalk with an axe before the giant could climb down.',
          'He gave the five beans back to the merchant.'
        ],
        correctIndex: 2,
        explanation: 'Jack cut through the stem with an axe so the giant could never descend to their cottage.'
      }
    ]
  },
  {
    id: 7,
    number: '07',
    slug: 'the-selfish-giant',
    title: 'The Selfish Giant',
    origin: 'Oscar Wilde (Adapted)',
    theme: 'Generosity & Change',
    mypPhase: 'Phase 2',
    cefrLevel: 'A2+',
    wordCount: 360,
    illustrationPath: '/src/assets/images/illus_selfish_giant_1796866265472.jpg',
    illustrationKey: 'selfish-giant',
    illustrationCaption: 'When the stone wall came down, spring blossoms returned to the silent orchard.',
    summary:
      'A giant builds a high wall to keep neighborhood children out of his garden, only to discover that winter stays until kindness opens the gate.',
    paragraphs: [
      'Every afternoon after school, the village children loved to play inside the Giant’s lovely garden. It was a wide green lawn dotted with soft peach trees that bloomed with pink blossoms in spring and bore sweet fruit in autumn. Birds sang joyfully from every branch while the children laughed below.',
      'Then one day, the Giant returned home after visiting a friend for seven years. Seeing the children in his yard, he shouted in a rough voice, "What are you doing here? My own garden is my own garden!" He chased them away, built a high stone wall all around the property, and nailed up a strict sign warning everyone to stay out.',
      'Spring soon arrived across the countryside, bringing warm sunshine and wildflowers everywhere—except inside the Giant’s garden. Because no children laughed there, the birds forgot to sing, and the trees refused to open their buds. Snow and frost stayed quietly on the grass month after month while cold north winds rattled the empty windows.',
      'One morning, the Giant heard a sweet linnet singing outside his window and smelled fresh blossoms in the air. Looking down, he saw that children had crept back inside through a tiny hole in the stone wall. Wherever a child sat among the branches, the trees burst into pink and white flowers!',
      'Only in one far corner did winter remain, where a very small boy stood crying because he could not reach the lowest branch. The Giant’s hard heart melted at last. He walked softly downstairs, gently lifted the little boy into the tree, and knocked down the stone wall with an axe. From that afternoon onward, the garden belonged to everyone, and spring never left again.'
    ],
    moralOrTakeaway: 'Sharing what we have brings warmth and joy, while selfishness leaves life cold.',
    vocabulary: [
      {
        word: 'blossoms',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'Delicate flowers on fruit trees or bushes.',
        contextClue: 'Pink and white flowers covering the peach trees in spring.',
        storySentence: 'It was a wide green lawn dotted with soft peach trees that bloomed with pink blossoms in spring and bore sweet fruit in autumn.',
        clozeSentence: 'In April, white cherry ____ cover the park paths like soft snow.',
        clozeAnswer: 'blossoms'
      },
      {
        word: 'property',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'Land or buildings that legally belong to someone.',
        contextClue: 'The Giant built a stone wall around all of his land.',
        storySentence: 'He chased them away, built a high stone wall all around the property, and nailed up a strict sign warning everyone to stay out.',
        clozeSentence: 'A wooden fence marks the boundary between our ____ and the public trail.',
        clozeAnswer: 'property'
      },
      {
        word: 'refused',
        partOfSpeech: 'verb',
        cefr: 'A2+',
        definition: 'Said or showed that you will not do or accept something.',
        contextClue: 'Without children, the trees would not open their flower buds.',
        storySentence: 'Because no children laughed there, the birds forgot to sing, and the trees refused to open their buds.',
        clozeSentence: 'The stubborn donkey ____ to cross the narrow wooden bridge.',
        clozeAnswer: 'refused'
      },
      {
        word: 'rattled',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Made rapid knocking or shaking noises against something.',
        contextClue: 'What the cold north winds did to the house windows.',
        storySentence: 'Snow and frost stayed quietly on the grass month after month while cold north winds rattled the empty windows.',
        clozeSentence: 'A passing train ____ the glass cups on the kitchen shelf.',
        clozeAnswer: 'rattled'
      },
      {
        word: 'melted',
        partOfSpeech: 'verb',
        cefr: 'A2+',
        definition: 'Changed from hard or cold to soft and warm (used for ice or feelings).',
        contextClue: 'Shows the Giant’s unkind attitude softening when he saw the crying child.',
        storySentence: 'The Giant’s hard heart melted at last.',
        clozeSentence: 'Seeing the stray kitten shivering in the rain ____ everyone’s heart.',
        clozeAnswer: 'melted'
      },
      {
        word: 'gently',
        partOfSpeech: 'adverb',
        cefr: 'A2+',
        definition: 'In a soft, kind, and careful manner without roughness.',
        contextClue: 'How the Giant lifted the small boy up into the tree.',
        storySentence: 'He walked softly downstairs, gently lifted the little boy into the tree, and knocked down the stone wall with an axe.',
        clozeSentence: 'Place the fragile bird’s nest ____ back onto the branch.',
        clozeAnswer: 'gently'
      }
    ],
    questions: [
      {
        id: 'q7-1',
        type: 'multiple-choice',
        prompt: 'Why did the Giant build a high wall around his garden?',
        options: [
          'To protect his peach trees from wild deer.',
          'Because he did not want to share his garden with the children.',
          'To block out cold winter winds from the north.',
          'Because the village mayor asked him to.'
        ],
        correctIndex: 1,
        explanation: 'He declared "My own garden is my own garden!" and built the wall to keep the children out.'
      },
      {
        id: 'q7-2',
        type: 'multiple-choice',
        prompt: 'What happened in the garden after the children left?',
        options: [
          'The grass grew taller and turned bright gold.',
          'The birds stopped singing and winter stayed all year.',
          'The Giant planted new apple trees by himself.',
          'Neighbors came to pick ripe fruit.'
        ],
        correctIndex: 1,
        explanation: 'Spring skipped the garden; snow, frost, and north winds remained until the children returned.'
      },
      {
        id: 'q7-3',
        type: 'true-false',
        prompt: 'True or False: The Giant changed his mind after seeing a small boy who could not climb a tree.',
        options: ['True', 'False'],
        correctIndex: 0,
        explanation: 'True. Seeing the little boy crying in the wintry corner melted the Giant’s heart.'
      },
      {
        id: 'q7-4',
        type: 'inference',
        prompt: 'What does the stone wall symbolize in this story?',
        options: [
          'Good architecture in small villages.',
          'Selfishness that separates people from joy and community.',
          'Hard work during the spring season.',
          'Protection against dangerous wild animals.'
        ],
        correctIndex: 1,
        explanation: 'The wall represents selfishness; knocking it down restores warmth, community, and spring.'
      }
    ]
  },
  {
    id: 8,
    number: '08',
    slug: 'the-happy-prince',
    title: 'The Happy Prince',
    origin: 'Oscar Wilde (Adapted)',
    theme: 'Compassion & Sacrifice',
    mypPhase: 'Phase 2',
    cefrLevel: 'B1',
    wordCount: 375,
    illustrationKey: 'happy-prince',
    illustrationCaption: 'High above the city rooftops, a gilded statue and a small swallow share their last warmth.',
    summary:
      'A golden statue who never knew sadness while alive asks a migrating swallow to deliver his jewels and gold leaf to suffering families below.',
    paragraphs: [
      'High above a bustling grey city stood the tall statue of the Happy Prince. He was covered from head to foot in thin leaves of bright gold, with two clear sapphires for eyes and a glowing red ruby on the handle of his sword. Everyone walking past admired his beauty.',
      'One crisp autumn night, a small swallow stopped to rest between the Prince’s golden feet before flying south to warm Egypt. Suddenly, a cool drop of water fell onto the bird’s wing. Looking up in surprise, the swallow saw tears running down the statue’s cheeks.',
      '"Why are you weeping?" asked the swallow kindly. "When I lived inside the palace, I never saw sorrow," replied the Prince softly. "Now that I stand high above the streets, I see all the hunger and poverty in my city. Through a distant window, a tired seamstress is sewing a gown while her sick son cries for oranges. Please, little swallow, take the red ruby from my sword and carry it to her."',
      'Even though winter was coming, the swallow felt moved by the Prince’s compassion and delivered the ruby gently onto the woman’s table. Over the following nights, the swallow stayed to help again. First he carried one sapphire eye to a freezing young writer, and the next night he carried the second sapphire to a poor girl selling matches in the square.',
      'Now completely blind, the Prince asked his loyal friend to peel away the fine gold leaves covering his body and give them to hungry children across the alleys. Soon snow began to fall, and the brave swallow grew too weak to fly south. He kissed the Prince’s cheek one last time before resting forever at his feet. Though the city leaders later melted the dull statue down, they could never melt its broken lead heart, which had given everything out of love.'
    ],
    moralOrTakeaway: 'True beauty lies in compassion and the willingness to help those in need.',
    vocabulary: [
      {
        word: 'bustling',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Full of busy movement, activity, and noise.',
        contextClue: 'Describes the active city below the tall statue.',
        storySentence: 'High above a bustling grey city stood the tall statue of the Happy Prince.',
        clozeSentence: 'On Saturday morning, the ____ harbor market is filled with fishermen and shoppers.',
        clozeAnswer: 'bustling'
      },
      {
        word: 'weeping',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Crying quietly with tears because of deep sadness.',
        contextClue: 'The swallow saw tears running down the statue’s face and asked why he was doing this.',
        storySentence: '"Why are you weeping?" asked the swallow kindly.',
        clozeSentence: 'After hearing the sad news, she sat silently ____ by the window.',
        clozeAnswer: 'weeping'
      },
      {
        word: 'poverty',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'The state of being very poor and lacking basic needs like food or warm clothes.',
        contextClue: 'Paired with hunger to describe the hard lives of people in the streets.',
        storySentence: '"Now that I stand high above the streets, I see all the hunger and poverty in my city."',
        clozeSentence: 'Community food banks help families who are struggling with ____.',
        clozeAnswer: 'poverty'
      },
      {
        word: 'compassion',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'A deep feeling of care and sympathy for someone who is suffering, plus a desire to help.',
        contextClue: 'Moved the swallow to delay his trip south and deliver the ruby.',
        storySentence: 'Even though winter was coming, the swallow felt moved by the Prince’s compassion and delivered the ruby gently onto the woman’s table.',
        clozeSentence: 'Volunteering at the animal shelter taught the students true ____.',
        clozeAnswer: 'compassion'
      },
      {
        word: 'loyal',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Faithful and staying by a friend even when things become difficult.',
        contextClue: 'Describes the swallow who stayed through the cold to help the blind Prince.',
        storySentence: 'Now completely blind, the Prince asked his loyal friend to peel away the fine gold leaves covering his body and give them to hungry children across the alleys.',
        clozeSentence: 'A ____ friend listens carefully and stands beside you during hard times.',
        clozeAnswer: 'loyal'
      },
      {
        word: 'dull',
        partOfSpeech: 'adjective',
        cefr: 'A2+',
        definition: 'Not bright, shiny, or colorful anymore.',
        contextClue: 'How the statue looked after all its gold leaves and jewels were given away.',
        storySentence: 'Though the city leaders later melted the dull statue down, they could never melt its broken lead heart, which had given everything out of love.',
        clozeSentence: 'After polishing the old silver spoon, its ____ surface shone like a mirror.',
        clozeAnswer: 'dull'
      }
    ],
    questions: [
      {
        id: 'q8-1',
        type: 'multiple-choice',
        prompt: 'Why was the Happy Prince crying when the swallow met him?',
        options: [
          'He wanted to fly to Egypt with the birds.',
          'He saw the poverty and suffering of people across the city.',
          'The autumn rain was washing away his gold.',
          'Nobody stopped to look at his statue anymore.'
        ],
        correctIndex: 1,
        explanation: 'From his high column, the Prince saw hunger and poverty he had never noticed inside his palace.'
      },
      {
        id: 'q8-2',
        type: 'multiple-choice',
        prompt: 'Who received the red ruby from the Prince’s sword?',
        options: [
          'A young writer in an attic',
          'A tired seamstress with a sick son',
          'A girl selling matches in the square',
          'The city mayor and his council'
        ],
        correctIndex: 1,
        explanation: 'The swallow carried the ruby to the tired seamstress whose sick son needed help.'
      },
      {
        id: 'q8-3',
        type: 'true-false',
        prompt: 'True or False: The swallow flew away to warm Egypt before the first snow fell.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'False. The swallow stayed to help the blind Prince distribute his gold leaves until winter arrived.'
      },
      {
        id: 'q8-4',
        type: 'inference',
        prompt: 'What contrast does the ending highlight between the city leaders and the Happy Prince?',
        options: [
          'Leaders judged value by outward shine, while the Prince valued love and sacrifice.',
          'Leaders wanted more statues made of sapphire.',
          'The Prince disliked gold jewelry from the beginning.',
          'The city leaders did not know winter was coming.'
        ],
        correctIndex: 0,
        explanation: 'The leaders discarded the dull statue, missing the deeper moral beauty of the Prince’s sacrifice.'
      }
    ]
  },
  {
    id: 9,
    number: '09',
    slug: 'the-gift-of-the-magi',
    title: 'The Gift of the Magi',
    origin: 'O. Henry (Adapted)',
    theme: 'Love & Wisdom',
    mypPhase: 'Phase 2',
    cefrLevel: 'B1',
    wordCount: 372,
    illustrationKey: 'gift-magi',
    illustrationCaption: 'Two modest treasures sacrificed silently for the happiness of another.',
    summary:
      'A young husband and wife with very little money each sell their most prized possession to buy a meaningful Christmas gift for the other.',
    paragraphs: [
      'One dollar and eighty-seven cents. That was every coin Della had saved for months by bargaining carefully at the grocery shop. Tomorrow was Christmas Eve, and she longed to buy something truly worthy of her kind husband, Jim, who worked long hours to pay for their small city apartment.',
      'Jim and Della owned two treasures they felt deeply proud of. One was Jim’s antique gold pocket watch, which had belonged to his grandfather. The other was Della’s long, shining brown hair, which cascaded like a dark waterfall below her knees.',
      'Putting on her old brown coat, Della walked briskly down the snowy avenue until she reached a shop that bought hair. Without hesitating, she sold her beautiful hair for twenty dollars. With that money, she rushed from store to store and finally found a simple, handsome platinum chain for Jim’s watch.',
      'That evening, Jim came home tired from work and stopped at the doorway in surprise when he saw Della’s short curls. Yet his eyes showed neither anger nor disappointment—only quiet tenderness. Slowly, he handed her a small wrapped parcel. Inside lay a set of polished tortoiseshell combs with sparkling edges—the exact combs Della had admired in a shop window for months.',
      'Smiling through happy tears, Della held out the new platinum chain for Jim’s watch. Jim sat down on the sofa, smiled warmly, and told her the secret: he had sold his gold watch earlier that afternoon to buy her the combs! Even though neither gift could be used right away, both understood they had received something far richer: proof of generous, selfless love.'
    ],
    moralOrTakeaway: 'The most meaningful gifts are measured not by usefulness or price, but by the love behind them.',
    vocabulary: [
      {
        word: 'bargaining',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Discussing prices with a seller to pay less money.',
        contextClue: 'How Della tried to save coins at the grocery shop.',
        storySentence: 'That was every coin Della had saved for months by bargaining carefully at the grocery shop.',
        clozeSentence: 'Travelers spent the afternoon ____ with cloth sellers at the open bazaar.',
        clozeAnswer: 'bargaining'
      },
      {
        word: 'antique',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Old and valuable because of its age, craft, or family history.',
        contextClue: 'Describes the gold watch that had belonged to Jim’s grandfather.',
        storySentence: 'One was Jim’s antique gold pocket watch, which had belonged to his grandfather.',
        clozeSentence: 'An ____ brass clock stood quietly on the library mantelpiece.',
        clozeAnswer: 'antique'
      },
      {
        word: 'cascaded',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Fell or flowed downward smoothly in large amounts, like water.',
        contextClue: 'Compared to a dark waterfall flowing below her knees.',
        storySentence: 'The other was Della’s long, shining brown hair, which cascaded like a dark waterfall below her knees.',
        clozeSentence: 'Ivy leaves ____ over the top of the old brick garden wall.',
        clozeAnswer: 'cascaded'
      },
      {
        word: 'hesitating',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Pausing briefly because you feel unsure or nervous before acting.',
        contextClue: 'Della made up her mind immediately and sold her hair right away.',
        storySentence: 'Without hesitating, she sold her beautiful hair for twenty dollars.',
        clozeSentence: 'Without ____, the student raised her hand to help the new classmate.',
        clozeAnswer: 'hesitating'
      },
      {
        word: 'tenderness',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'Warm gentleness, kindness, and deep affection.',
        contextClue: 'What Jim’s eyes showed instead of anger when he saw her short hair.',
        storySentence: 'Yet his eyes showed neither anger nor disappointment—only quiet tenderness.',
        clozeSentence: 'She spoke with great ____ while calming her nervous little sister.',
        clozeAnswer: 'tenderness'
      },
      {
        word: 'selfless',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Caring more about another person’s happiness than your own.',
        contextClue: 'Each partner gave up their greatest treasure just to make the other smile.',
        storySentence: 'Even though neither gift could be used right away, both understood they had received something far richer: proof of generous, selfless love.',
        clozeSentence: 'Rescuers showed ____ bravery during the river flood.',
        clozeAnswer: 'selfless'
      }
    ],
    questions: [
      {
        id: 'q9-1',
        type: 'multiple-choice',
        prompt: 'What were the two possessions Jim and Della prized most?',
        options: [
          'A silver ring and an old violin',
          'Jim’s grandfather’s gold watch and Della’s long brown hair',
          'A winter coat and a leather briefcase',
          'A set of books and a small parlor lamp'
        ],
        correctIndex: 1,
        explanation: 'Paragraph 2 identifies Jim’s antique gold pocket watch and Della’s long, shining brown hair.'
      },
      {
        id: 'q9-2',
        type: 'multiple-choice',
        prompt: 'Why could neither of them use their Christmas gift immediately?',
        options: [
          'Both gifts were the wrong size and had to be returned.',
          'Della cut her hair to buy a watch chain, while Jim sold his watch to buy hair combs.',
          'The gifts were accidentally left at the grocery shop.',
          'They decided to wait until New Year’s Day to open them.'
        ],
        correctIndex: 1,
        explanation: 'Each sold the very item the other’s gift was meant to match.'
      },
      {
        id: 'q9-3',
        type: 'true-false',
        prompt: 'True or False: Jim became angry when he saw that Della had cut her hair.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'False. His eyes showed neither anger nor disappointment—only quiet tenderness.'
      },
      {
        id: 'q9-4',
        type: 'inference',
        prompt: 'Why does the ending describe Jim and Della as receiving "something far richer"?',
        options: [
          'They planned to sell both gifts the next morning.',
          'Their mutual sacrifice proved how deeply they loved each other.',
          'The platinum chain was worth ten gold watches.',
          'Their landlord lowered their apartment rent.'
        ],
        correctIndex: 1,
        explanation: 'Even without practical use, the gifts revealed unconditional care and generosity.'
      }
    ]
  },
  {
    id: 10,
    number: '10',
    slug: 'the-emperors-new-clothes',
    title: "The Emperor's New Clothes",
    origin: 'Hans Christian Andersen (Classic English Canon)',
    theme: 'Truth & Peer Pressure',
    mypPhase: 'Phase 1',
    cefrLevel: 'A2+',
    wordCount: 350,
    illustrationKey: 'emperor-clothes',
    illustrationCaption: 'Two empty looms and a crowd too afraid to speak until one child tells the plain truth.',
    summary:
      'Two clever weavers trick a vain ruler into marching in an invisible suit until a young child speaks the simple truth nobody else dares say.',
    paragraphs: [
      'Many years ago lived an Emperor who cared more about fine outfits than anything else in his kingdom. Instead of reviewing laws or meeting citizens, he spent every afternoon inside his dressing room trying on silk coats and velvet capes.',
      'One day, two clever strangers arrived in the capital claiming to be master weavers. They announced that they could weave magical cloth with an extraordinary quality: it became completely invisible to anyone who was foolish or unfit for their job! Hoping to test his ministers, the Emperor paid the weavers generously in gold.',
      'The strangers set up two grand wooden looms and pretended to work late into the night, though the looms were completely empty. After a week, the Emperor sent his wise old prime minister to check the cloth. Standing before the empty frames, the minister gasped silently—he saw nothing at all! Afraid of appearing foolish, he praised the imaginary colors and delicate patterns.',
      'Soon the Emperor himself came to inspect the finished suit. Looking at the bare air, his heart sank, yet he refused to admit he saw nothing. "Magnificent!" he declared loudly, and prepared to wear the invisible robes in the grand royal parade.',
      'Along the crowded avenue, townspeople whispered nervously and clapped for the "splendid silk," because nobody wanted to sound foolish in front of their neighbors. Then a small child standing on his father’s shoulders pointed directly at the parade and cried out clearly, "Look! The Emperor has nothing on!" Soon the honest whisper spread through the entire crowd, teaching the ruler that true wisdom listens to honesty rather than flattery.'
    ],
    moralOrTakeaway: 'Honesty takes courage when everyone around you is afraid to speak the truth.',
    vocabulary: [
      {
        word: 'extraordinary',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Very unusual, remarkable, or surprising.',
        contextClue: 'Describes the special "magical" quality claimed by the weavers.',
        storySentence: 'They announced that they could weave magical cloth with an extraordinary quality: it became completely invisible to anyone who was foolish or unfit for their job!',
        clozeSentence: 'The young pianist showed ____ skill during her first concert.',
        clozeAnswer: 'extraordinary'
      },
      {
        word: 'looms',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'Frames or machines used for weaving threads into cloth.',
        contextClue: 'The wooden frames where the strangers pretended to weave silk.',
        storySentence: 'The strangers set up two grand wooden looms and pretended to work late into the night, though the looms were completely empty.',
        clozeSentence: 'In the craft museum, visitors watched artisans weaving wool on traditional ____.',
        clozeAnswer: 'looms'
      },
      {
        word: 'pretended',
        partOfSpeech: 'verb',
        cefr: 'A2+',
        definition: 'Acted as if something were true when it was actually false.',
        contextClue: 'The weavers moved their hands on empty frames as though making real cloth.',
        storySentence: 'The strangers set up two grand wooden looms and pretended to work late into the night, though the looms were completely empty.',
        clozeSentence: 'During drama class, we ____ to be explorers crossing a frozen sea.',
        clozeAnswer: 'pretended'
      },
      {
        word: 'inspect',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'To look at something carefully to check its condition or quality.',
        contextClue: 'The Emperor came to examine the finished suit himself.',
        storySentence: 'Soon the Emperor himself came to inspect the finished suit.',
        clozeSentence: 'Engineers arrived early to ____ the safety cables on the suspension bridge.',
        clozeAnswer: 'inspect'
      },
      {
        word: 'parade',
        partOfSpeech: 'noun',
        cefr: 'A2',
        definition: 'A public celebration where people march or walk down a street while crowds watch.',
        contextClue: 'The grand royal walk along the crowded avenue.',
        storySentence: '"Magnificent!" he declared loudly, and prepared to wear the invisible robes in the grand royal parade.',
        clozeSentence: 'Musicians and colorful floats marched past during the autumn ____.',
        clozeAnswer: 'parade'
      },
      {
        word: 'flattery',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'Insincere praise given to please someone or gain favor.',
        contextClue: 'False compliments spoken by people afraid of losing their status.',
        storySentence: '...teaching the ruler that true wisdom listens to honesty rather than flattery.',
        clozeSentence: 'A fair judge looks at real evidence instead of listening to ____.',
        clozeAnswer: 'flattery'
      }
    ],
    questions: [
      {
        id: 'q10-1',
        type: 'multiple-choice',
        prompt: 'What special trick did the two strangers claim about their cloth?',
        options: [
          'It changed colors every hour.',
          'It was invisible to anyone who was foolish or unfit for their job.',
          'It kept the wearer warm in snow and cool in summer.',
          'It could only be sewn at midnight.'
        ],
        correctIndex: 1,
        explanation: 'They claimed only smart, capable people could see the fabric, which trapped everyone in silence.'
      },
      {
        id: 'q10-2',
        type: 'multiple-choice',
        prompt: 'Why did the prime minister praise the cloth even though he saw nothing?',
        options: [
          'He wanted the weavers to stay in the city.',
          'He feared people would think he was foolish or unfit for his office.',
          'He forgot to wear his reading glasses.',
          'He thought the Emperor was playing a fun game.'
        ],
        correctIndex: 1,
        explanation: 'He was afraid of appearing foolish, so he praised imaginary colors and patterns.'
      },
      {
        id: 'q10-3',
        type: 'true-false',
        prompt: 'True or False: The crowd shouted the truth as soon as the Emperor stepped outside.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'False. The crowd clapped nervously at first until one honest child spoke out.'
      },
      {
        id: 'q10-4',
        type: 'inference',
        prompt: 'Why did a child succeed in telling the truth when adults stayed quiet?',
        options: [
          'The child had better eyesight than the ministers.',
          'The child did not worry about status, reputation, or peer pressure.',
          'The child worked for the two weavers.',
          'The child wanted to lead the royal parade.'
        ],
        correctIndex: 1,
        explanation: 'Unlike the adults, the child spoke plainly without fear of sounding foolish.'
      }
    ]
  }
];
