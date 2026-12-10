import { Story } from '../types/story';

export const storiesPart3: Story[] = [
  {
    id: 11,
    number: '11',
    slug: 'alice-down-the-rabbit-hole',
    title: 'Alice in Wonderland: Down the Rabbit-Hole',
    origin: 'Lewis Carroll (Adapted)',
    theme: 'Curiosity & Imagination',
    mypPhase: 'Phase 2',
    cefrLevel: 'B1',
    wordCount: 368,
    illustrationPath: '/src/assets/images/illus_alice_rabbit_1796866266634.jpg',
    illustrationKey: 'alice-rabbit',
    illustrationCaption: 'A waistcoat, a brass pocket watch, and the doorway to an impossible world.',
    summary:
      'Bored beside a quiet riverbank, Alice follows a talking white rabbit wearing a waistcoat and discovers a curious underground hall of locked doors.',
    paragraphs: [
      'Alice was growing very tired of sitting beside her sister on the grassy riverbank with nothing to do. Once or twice she glanced into the book her sister was reading, yet it had no pictures or conversations inside. "What is the use of a book," thought Alice drowsily, "without pictures or conversations?"',
      'Just then, a white rabbit with pink eyes trotted briskly past the wildflowers. There was nothing especially unusual about seeing a rabbit, except when it pulled a real brass pocket watch out of its waistcoat pocket and muttered anxiously, "Oh dear! Oh dear! I shall be too late!"',
      'Startled by this sight, Alice sprang to her feet and dashed across the meadow after the rabbit. Just in time, she saw it pop down a large tunnel beneath the roots of an ancient oak tree. Without pausing to think how she would climb back out, Alice followed right down the rabbit-hole.',
      'Suddenly the tunnel dropped straight down like a deep well, though Alice fell surprisingly slowly. Along the earthy walls she passed wooden cupboards, shelves of orange marmalade, and framed maps hanging quietly in the dim light. At last she landed safely upon a heap of dry leaves inside a long, low hall lit by glass lamps.',
      'In front of her stood rows of locked doors, none of which would open. On a small glass table rested a tiny golden key that fit only one little door fifteen inches high. Peering through it, Alice glimpsed the loveliest garden of bright flowerbeds and cool fountains—and realized her strangest adventure had only just begun.'
    ],
    moralOrTakeaway: 'Curiosity opens the door to imagination, though every adventure brings new puzzles to solve.',
    vocabulary: [
      {
        word: 'drowsily',
        partOfSpeech: 'adverb',
        cefr: 'B1',
        definition: 'In a sleepy, tired, and half-awake way.',
        contextClue: 'Matches how Alice felt sitting with nothing to do on a warm bank.',
        storySentence: '"What is the use of a book," thought Alice drowsily, "without pictures or conversations?"',
        clozeSentence: 'After a long afternoon walk, the puppy blinked ____ in front of the fire.',
        clozeAnswer: 'drowsily'
      },
      {
        word: 'anxiously',
        partOfSpeech: 'adverb',
        cefr: 'B1',
        definition: 'With worry or nervousness about what might happen.',
        contextClue: 'The rabbit checked his watch and worried about being late.',
        storySentence: '...except when it pulled a real brass pocket watch out of its waistcoat pocket and muttered anxiously, "Oh dear! Oh dear! I shall be too late!"',
        clozeSentence: 'Students waited ____ outside the hall before the competition results were read.',
        clozeAnswer: 'anxiously'
      },
      {
        word: 'startled',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Suddenly surprised or mildly shocked by something unexpected.',
        contextClue: 'Describes Alice’s reaction to seeing a talking rabbit with a pocket watch.',
        storySentence: 'Startled by this sight, Alice sprang to her feet and dashed across the meadow after the rabbit.',
        clozeSentence: 'The ____ deer leaped behind the bushes when a branch snapped.',
        clozeAnswer: 'startled'
      },
      {
        word: 'dim',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Not bright; having only a faint or soft amount of light.',
        contextClue: 'Describes the faint lighting inside the deep underground tunnel.',
        storySentence: 'Along the earthy walls she passed wooden cupboards, shelves of orange marmalade, and framed maps hanging quietly in the dim light.',
        clozeSentence: 'It is hard to read small print in a ____ room without a reading lamp.',
        clozeAnswer: 'dim'
      },
      {
        word: 'peering',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Looking closely or carefully through a small opening or in low light.',
        contextClue: 'How Alice looked through the tiny fifteen-inch door.',
        storySentence: 'Peering through it, Alice glimpsed the loveliest garden of bright flowerbeds and cool fountains—and realized her strangest adventure had only just begun.',
        clozeSentence: 'We stood ____ through the frosted window to see if the snow had stopped.',
        clozeAnswer: 'peering'
      },
      {
        word: 'glimpsed',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Saw something briefly or for only a quick moment.',
        contextClue: 'Alice caught a quick view of the bright garden through the tiny doorway.',
        storySentence: 'Peering through it, Alice glimpsed the loveliest garden of bright flowerbeds and cool fountains...',
        clozeSentence: 'From the train window, we ____ the snowy peaks before entering the tunnel.',
        clozeAnswer: 'glimpsed'
      }
    ],
    questions: [
      {
        id: 'q11-1',
        type: 'multiple-choice',
        prompt: 'Why was Alice bored at the beginning of the story?',
        options: [
          'Her sister refused to let her swim in the river.',
          'She was reading a book with no pictures or conversations.',
          'It was raining hard outside.',
          'She lost her favorite hat in the meadow.'
        ],
        correctIndex: 1,
        explanation: 'Alice felt sleepy and bored because her sister’s book had neither pictures nor dialogue.'
      },
      {
        id: 'q11-2',
        type: 'multiple-choice',
        prompt: 'What made the White Rabbit seem truly unusual to Alice?',
        options: [
          'It was wearing a waistcoat, carrying a pocket watch, and speaking.',
          'It could fly above the oak trees.',
          'It was carrying a basket of oranges.',
          'It invited Alice to a tea party immediately.'
        ],
        correctIndex: 0,
        explanation: 'Alice noticed it wore a waistcoat, checked a brass pocket watch, and worried aloud about being late.'
      },
      {
        id: 'q11-3',
        type: 'true-false',
        prompt: 'True or False: The tiny golden key opened every large door in the underground hall.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'False. The tiny key fit only one small door that was fifteen inches high.'
      },
      {
        id: 'q11-4',
        type: 'inference',
        prompt: 'What does Alice’s decision to jump down the tunnel tell us about her character?',
        options: [
          'She prefers sitting quietly indoors.',
          'She is very curious and acts before worrying about risks.',
          'She is afraid of animals in the meadow.',
          'She never loses track of time.'
        ],
        correctIndex: 1,
        explanation: 'Alice dashed straight down the rabbit-hole without pausing to think how she would get back out.'
      }
    ]
  },
  {
    id: 12,
    number: '12',
    slug: 'robin-hood-and-little-john',
    title: 'Robin Hood and Little John',
    origin: 'English Legend',
    theme: 'Fairness & Friendship',
    mypPhase: 'Phase 2',
    cefrLevel: 'A2+',
    wordCount: 356,
    illustrationKey: 'robin-hood',
    illustrationCaption: 'A narrow log bridge over Sherwood stream turns two rivals into lifelong companions.',
    summary:
      'Robin Hood meets a tall stranger on a narrow wooden bridge, and a spirited contest ends in laughter and loyal friendship.',
    paragraphs: [
      'Long ago in green Sherwood Forest, Robin Hood led a band of merry outlaws who defended poor villagers against unfair taxes. One crisp autumn morning, Robin told his companions he was going to explore the eastern woods alone. "If I need your help," he smiled, "I will blow three clear notes on my hunting horn."',
      'Walking beside a rushing forest stream, Robin came to a narrow log bridge wide enough for only one traveler at a time. At that exact moment, a stranger nearly seven feet tall stepped onto the opposite end of the log, carrying a sturdy oak staff.',
      '"Step back and let the better man cross first!" called the tall stranger good-naturedly. "I never step back without a fair contest," replied Robin, cutting a strong staff of his own from a nearby tree. Neither traveler wished to yield the center of the bridge.',
      'For several lively minutes, wood clacked sharply against wood as both men balanced above the sparkling water. Robin moved swiftly and struck first, yet the giant stranger held his footing firmly. With one sweeping turn of his staff, the stranger knocked Robin off balance—splash!—straight into the cool stream.',
      'Climbing onto the mossy bank, Robin shook water from his green cloak and burst out laughing. "You won the bridge fairly!" he declared, blowing three loud notes on his horn. When his companions hurried out of the trees ready to defend him, Robin held up a hand. "No harm done! Meet my new friend, John Little—though from today, let us call him Little John." And the tall stranger gladly joined Sherwood’s band.'
    ],
    moralOrTakeaway: 'Good sportsmanship and humility can turn an opponent into a trusted friend.',
    vocabulary: [
      {
        word: 'companions',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'Friends or people who travel, work, or spend time with you.',
        contextClue: 'Robin’s fellow outlaws waiting in Sherwood Forest.',
        storySentence: 'One crisp autumn morning, Robin told his companions he was going to explore the eastern woods alone.',
        clozeSentence: 'My hiking ____ carried extra water and a compass for the trail.',
        clozeAnswer: 'companions'
      },
      {
        word: 'sturdy',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Strongly built and not easily broken or bent.',
        contextClue: 'Describes the solid oak walking staff carried by the tall stranger.',
        storySentence: 'At that exact moment, a stranger nearly seven feet tall stepped onto the opposite end of the log, carrying a sturdy oak staff.',
        clozeSentence: 'We built a ____ wooden bench that could hold four people easily.',
        clozeAnswer: 'sturdy'
      },
      {
        word: 'yield',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'To give way or let someone else go first or win.',
        contextClue: 'Neither traveler wanted to step backward off the narrow bridge.',
        storySentence: 'Neither traveler wished to yield the center of the bridge.',
        clozeSentence: 'Cars entering the roundabout must ____ to traffic already inside.',
        clozeAnswer: 'yield'
      },
      {
        word: 'swiftly',
        partOfSpeech: 'adverb',
        cefr: 'B1',
        definition: 'Moving very quickly and smoothly.',
        contextClue: 'Shows how fast Robin moved during the staff contest.',
        storySentence: 'Robin moved swiftly and struck first, yet the giant stranger held his footing firmly.',
        clozeSentence: 'A swallow dived ____ across the river to catch an evening insect.',
        clozeAnswer: 'swiftly'
      },
      {
        word: 'defend',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'To protect someone or something from harm or unfair attack.',
        contextClue: 'Why Robin’s friends rushed forward when they heard his horn.',
        storySentence: 'When his companions hurried out of the trees ready to defend him, Robin held up a hand.',
        clozeSentence: 'The goalkeeper leaped high to ____ the corner of the net.',
        clozeAnswer: 'defend'
      },
      {
        word: 'gladly',
        partOfSpeech: 'adverb',
        cefr: 'A2+',
        definition: 'Happily and willingly, without hesitation.',
        contextClue: 'The tall stranger was pleased to accept Robin’s offer to join the band.',
        storySentence: 'And the tall stranger gladly joined Sherwood’s band.',
        clozeSentence: 'When asked to help organize the school book drive, she ____ agreed.',
        clozeAnswer: 'gladly'
      }
    ],
    questions: [
      {
        id: 'q12-1',
        type: 'multiple-choice',
        prompt: 'Why couldn’t Robin Hood and the stranger pass each other on the bridge?',
        options: [
          'The bridge was broken in the middle.',
          'The narrow log bridge was wide enough for only one person at a time.',
          'Sherwood guards closed the bridge.',
          'The stream had flooded over the path.'
        ],
        correctIndex: 1,
        explanation: 'Paragraph 2 explains the log bridge was wide enough for only one traveler at a time.'
      },
      {
        id: 'q12-2',
        type: 'multiple-choice',
        prompt: 'How did the contest on the bridge end?',
        options: [
          'Robin knocked the stranger into the forest.',
          'Both men walked away angrily.',
          'The stranger knocked Robin off balance into the stream.',
          'Robin’s companions stopped the match before it finished.'
        ],
        correctIndex: 2,
        explanation: 'The tall stranger swept his staff and knocked Robin cleanly into the cool stream.'
      },
      {
        id: 'q12-3',
        type: 'true-false',
        prompt: 'True or False: Robin Hood ordered his men to punish the stranger for knocking him into the water.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'False. Robin laughed, admitted the stranger won fairly, and welcomed him as a friend.'
      },
      {
        id: 'q12-4',
        type: 'inference',
        prompt: 'What quality did Robin show when he climbed out of the stream?',
        options: [
          'Fairness and good humor in defeat',
          'Fear of walking across wooden bridges',
          'Anger at being wet in autumn',
          'A wish to leave Sherwood Forest forever'
        ],
        correctIndex: 0,
        explanation: 'Laughing and praising a rival who beat you fairly shows fairness, humility, and good humor.'
      }
    ]
  },
  {
    id: 13,
    number: '13',
    slug: 'king-arthur-sword-in-the-stone',
    title: 'King Arthur and the Sword in the Stone',
    origin: 'Arthurian Legend',
    theme: 'Character & Leadership',
    mypPhase: 'Phase 2',
    cefrLevel: 'B1',
    wordCount: 368,
    illustrationPath: '/src/assets/images/illus_king_arthur_1796866266038.jpg',
    illustrationKey: 'king-arthur',
    illustrationCaption: 'Not the strongest knight, but a dutiful squire drew the gleaming blade from the stone.',
    summary:
      'While knights compete in vain to pull a magic sword from a stone anvil, young Arthur draws it effortlessly out of simple loyalty to his brother.',
    paragraphs: [
      'After Britain’s old king passed away without an heir, the country fell into confusion. Lords argued over who should wear the crown, while villages hoped for a fair ruler to restore peace. One winter morning, an extraordinary sight appeared inside the quiet courtyard of a stone abbey in London.',
      'Resting upon a heavy marble block stood an iron anvil, and embedded straight into the steel rose a gleaming sword. Around the stone shone golden letters: "Whoso pulleth out this sword of this stone and anvil is rightwise king born of all England."',
      'Soon famous knights and proud dukes traveled from every corner of the land to try their strength. They pulled with both hands, leaned back with mighty shoulders, and strained until their faces turned red—yet the blade never moved even a fraction of an inch. Eventually, the lords organized a great New Year’s tournament nearby.',
      'Among the visitors rode Sir Ector, his ambitious son Sir Kay, and young Arthur, who served loyally as Kay’s squire. On the morning of the tournament, Sir Kay reached for his belt and realized he had left his own sword back at their inn. "Arthur, ride back quickly and fetch my blade!" Kay urged.',
      'Finding the inn locked up tight, Arthur remembered the gleaming sword resting unattended in the abbey courtyard. Wanting only to help his older brother, Arthur walked calmly up to the anvil, wrapped his hands around the hilt, and pulled it free as smoothly as drawing a blade from butter! When Sir Ector saw the sword and heard the truth, he knelt humbly before the modest boy, recognizing that true leadership belongs to character rather than pride.'
    ],
    moralOrTakeaway: 'True leadership often comes from humility, duty, and helping others rather than seeking power.',
    vocabulary: [
      {
        word: 'heir',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'A person who legally receives a title, throne, or property after someone dies.',
        contextClue: 'Because the old king had no child or successor, lords argued over the crown.',
        storySentence: 'After Britain’s old king passed away without an heir, the country fell into confusion.',
        clozeSentence: 'The princess was trained from childhood to become the next ____ to the throne.',
        clozeAnswer: 'heir'
      },
      {
        word: 'restore',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'To bring back a good condition, feeling, or situation that existed before.',
        contextClue: 'Villages hoped a fair ruler would bring peace back to the country.',
        storySentence: 'Lords argued over who should wear the crown, while villages hoped for a fair ruler to restore peace.',
        clozeSentence: 'Volunteers planted new trees to ____ the forest after the summer fire.',
        clozeAnswer: 'restore'
      },
      {
        word: 'embedded',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Fixed firmly and deeply inside a solid surface.',
        contextClue: 'The sword was stuck deep inside the iron anvil and marble stone.',
        storySentence: 'Resting upon a heavy marble block stood an iron anvil, and embedded straight into the steel rose a gleaming sword.',
        clozeSentence: 'Fossil shells were ____ inside the grey limestone cliff.',
        clozeAnswer: 'embedded'
      },
      {
        word: 'strained',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Used all your physical effort to push, pull, or lift something very hard.',
        contextClue: 'The proud knights pulled until their faces turned red.',
        storySentence: 'They pulled with both hands, leaned back with mighty shoulders, and strained until their faces turned red—yet the blade never moved even a fraction of an inch.',
        clozeSentence: 'Two horses ____ together to pull the heavy wagon out of the mud.',
        clozeAnswer: 'strained'
      },
      {
        word: 'ambitious',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Having a strong wish to achieve success, fame, or high rank.',
        contextClue: 'Describes Sir Kay, who wanted to win glory at the New Year’s tournament.',
        storySentence: 'Among the visitors rode Sir Ector, his ambitious son Sir Kay, and young Arthur, who served loyally as Kay’s squire.',
        clozeSentence: 'The ____ young architect dreamed of designing bridges across wide rivers.',
        clozeAnswer: 'ambitious'
      },
      {
        word: 'humbly',
        partOfSpeech: 'adverb',
        cefr: 'B1',
        definition: 'In a modest, respectful way without pride or arrogance.',
        contextClue: 'How Sir Ector knelt before young Arthur once he knew the truth.',
        storySentence: 'When Sir Ector saw the sword and heard the truth, he knelt humbly before the modest boy, recognizing that true leadership belongs to character rather than pride.',
        clozeSentence: 'The award winner thanked her teachers ____ during the assembly.',
        clozeAnswer: 'humbly'
      }
    ],
    questions: [
      {
        id: 'q13-1',
        type: 'multiple-choice',
        prompt: 'What did the golden letters on the stone say?',
        options: [
          'Only the strongest knight in London may keep this iron anvil.',
          'Whoever pulls out the sword is the rightful king of England.',
          'Bring a new blade to the New Year’s tournament.',
          'Wait seven years before touching the abbey gate.'
        ],
        correctIndex: 1,
        explanation: 'The inscription declared that whoever pulled out the sword was the rightful king of England.'
      },
      {
        id: 'q13-2',
        type: 'multiple-choice',
        prompt: 'Why did Arthur go to the abbey courtyard in the first place?',
        options: [
          'He secretly wanted to become king himself.',
          'He needed a sword for his brother Sir Kay because their inn was locked.',
          'Sir Ector dared him to test his strength.',
          'He wanted to read the golden letters.'
        ],
        correctIndex: 1,
        explanation: 'Arthur rode back to fetch Kay’s sword, found the inn locked, and simply wanted to help his brother.'
      },
      {
        id: 'q13-3',
        type: 'true-false',
        prompt: 'True or False: Arthur struggled for several minutes before the sword came out.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'False. He pulled it free smoothly and effortlessly on his first try.'
      },
      {
        id: 'q13-4',
        type: 'inference',
        prompt: 'Why could Arthur draw the sword when famous knights failed?',
        options: [
          'He wore iron gloves from the inn.',
          'He acted out of loyal duty and humility rather than selfish pride.',
          'The stone had cracked in the cold winter weather.',
          'Nobody else visited the abbey courtyard.'
        ],
        correctIndex: 1,
        explanation: 'Unlike the proud knights seeking power, Arthur showed selfless character and quiet service.'
      }
    ]
  },
  {
    id: 14,
    number: '14',
    slug: 'a-christmas-carol-scrooge',
    title: "A Christmas Carol: Scrooge's Awakening",
    origin: 'Charles Dickens (Adapted)',
    theme: 'Empathy & Second Chances',
    mypPhase: 'Phase 2',
    cefrLevel: 'B1',
    wordCount: 378,
    illustrationKey: 'christmas-carol',
    illustrationCaption: 'A lantern-lit winter morning brings a generous second chance to a frozen heart.',
    summary:
      'Miserly Ebenezer Scrooge learns through a haunting winter night that wealth without kindness leaves a lonely life, and wakes ready to change.',
    paragraphs: [
      'Ebenezer Scrooge was a wealthy London banker with a cold heart and a sharp tongue. Although his counting-house safe held stacks of gold coins, he kept only one tiny lump of coal burning in his stove while his polite clerk, Bob Cratchit, shivered at a wooden desk. Whenever neighbors spoke warmly of kindness or winter charity, Scrooge muttered crossly, "Humbug!"',
      'On a freezing Christmas Eve, Scrooge returned alone to his dark, silent house. After locking the heavy front door, he heard chains rattling up the stairs and saw three mysterious spirits in a dreamlike night. First, he remembered his lonely boyhood and the cheerful employer who once treated him kindly. Next, he witnessed Bob Cratchit’s small family sharing a modest supper with warmth and gratitude despite having almost nothing.',
      'Finally, the third spirit led him silently through foggy streets toward a forgotten cemetery. Seeing how lonely his future would be if he never cared for another person, Scrooge trembled and promised earnestly to change his ways. "Tell me it is not too late!" he cried.',
      'When morning bells rang across snowy London, Scrooge woke up in his own bed—alive, thankful, and filled with joy! Throwing open his frosty bedroom window, he called down to a boy passing in the street and sent the biggest prize turkey straight to Bob Cratchit’s home.',
      'That afternoon, Scrooge walked out smiling to greet everyone he met, donated generously to help poor families, and raised Bob’s salary the very next morning. From that winter day forward, people in London said no man knew how to keep kindness alive better than reformed Ebenezer Scrooge.'
    ],
    moralOrTakeaway: 'It is never too late to choose empathy, generosity, and genuine connection with others.',
    vocabulary: [
      {
        word: 'charity',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'Money, food, or help given freely to people who are in need.',
        contextClue: 'Kindness and donations offered to help poor neighbors in winter.',
        storySentence: 'Whenever neighbors spoke warmly of kindness or winter charity, Scrooge muttered crossly, "Humbug!"',
        clozeSentence: 'Our school organized a winter coat drive for a local ____.',
        clozeAnswer: 'charity'
      },
      {
        word: 'witnessed',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Saw an event or scene happen with your own eyes.',
        contextClue: 'Scrooge watched the Cratchit family eating together.',
        storySentence: 'Next, he witnessed Bob Cratchit’s small family sharing a modest supper with warmth and gratitude despite having almost nothing.',
        clozeSentence: 'Hundreds of spectators ____ the solar eclipse from the observatory roof.',
        clozeAnswer: 'witnessed'
      },
      {
        word: 'gratitude',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'A warm feeling of thankfulness for what you have or receive.',
        contextClue: 'The Cratchit family felt thankful for their simple meal together.',
        storySentence: '...sharing a modest supper with warmth and gratitude despite having almost nothing.',
        clozeSentence: 'She wrote a thoughtful letter to express her ____ to her coach.',
        clozeAnswer: 'gratitude'
      },
      {
        word: 'earnestly',
        partOfSpeech: 'adverb',
        cefr: 'B1',
        definition: 'In a serious, honest, and deeply felt way.',
        contextClue: 'Scrooge sincerely promised to change when seeing his lonely future.',
        storySentence: 'Seeing how lonely his future would be if he never cared for another person, Scrooge trembled and promised earnestly to change his ways.',
        clozeSentence: 'The mayor spoke ____ about protecting the town’s clean river.',
        clozeAnswer: 'earnestly'
      },
      {
        word: 'donated',
        partOfSpeech: 'verb',
        cefr: 'A2+',
        definition: 'Gave money, goods, or time to help a cause or organization.',
        contextClue: 'Scrooge gave money freely to support poor families in London.',
        storySentence: 'That afternoon, Scrooge walked out smiling to greet everyone he met, donated generously to help poor families, and raised Bob’s salary the very next morning.',
        clozeSentence: 'Local businesses ____ new science kits to our middle school.',
        clozeAnswer: 'donated'
      },
      {
        word: 'reformed',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Changed for the better after improving bad habits or behavior.',
        contextClue: 'Describes Scrooge after turning from cold and selfish to warm and generous.',
        storySentence: 'From that winter day forward, people in London said no man knew how to keep kindness alive better than reformed Ebenezer Scrooge.',
        clozeSentence: 'After learning to listen carefully, the ____ bully became a helpful mentor.',
        clozeAnswer: 'reformed'
      }
    ],
    questions: [
      {
        id: 'q14-1',
        type: 'multiple-choice',
        prompt: 'What kind of person was Scrooge at the start of the story?',
        options: [
          'Poor, friendly, and generous',
          'Wealthy, cold-hearted, and unwilling to share',
          'Busy traveling across Europe with friends',
          'Cheerful toward every neighbor in London'
        ],
        correctIndex: 1,
        explanation: 'Scrooge had stacks of gold coins yet barely warmed his office and mocked charity.'
      },
      {
        id: 'q14-2',
        type: 'multiple-choice',
        prompt: 'What surprised Scrooge when he watched Bob Cratchit’s family?',
        options: [
          'They owned a grand house with velvet chairs.',
          'They shared warmth and thankfulness even though they had very little.',
          'Bob Cratchit had left his job at the bank.',
          'They refused to eat supper together.'
        ],
        correctIndex: 1,
        explanation: 'The Cratchit family showed genuine love and gratitude despite having very little money.'
      },
      {
        id: 'q14-3',
        type: 'true-false',
        prompt: 'True or False: After waking up, Scrooge waited several weeks before helping Bob Cratchit.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'False. He sent a prize turkey to Bob’s house that very morning and raised Bob’s salary the next day.'
      },
      {
        id: 'q14-4',
        type: 'inference',
        prompt: 'What finally motivated Scrooge to change his life?',
        options: [
          'He lost all the gold in his counting-house safe.',
          'He realized that selfishness leads to loneliness, and he still had time to care for others.',
          'His clerk threatened to close the office.',
          'He wanted to become famous in London newspapers.'
        ],
        correctIndex: 1,
        explanation: 'Seeing his lonely future alongside the Cratchits’ warmth taught him that love matters more than hoarded gold.'
      }
    ]
  },
  {
    id: 15,
    number: '15',
    slug: 'sherlock-holmes-red-headed-mystery',
    title: 'Sherlock Holmes: The Red-Headed Mystery',
    origin: 'Arthur Conan Doyle (Adapted)',
    theme: 'Observation & Logic',
    mypPhase: 'Phase 2',
    cefrLevel: 'B1',
    wordCount: 382,
    illustrationPath: '/src/assets/images/illus_sherlock_holmes_1796866267493.jpg',
    illustrationKey: 'sherlock-holmes',
    illustrationCaption: 'Beneath London’s gaslamps, careful observation uncovers a hidden tunnel behind an ordinary shop.',
    summary:
      'A baffled pawnbroker hires Sherlock Holmes after a strangely well-paid copying club disappears overnight, leading the detective to uncover a clever bank tunnel.',
    paragraphs: [
      'One foggy afternoon at 221B Baker Street, Mr. Jabez Wilson visited Sherlock Holmes with a puzzling story. Mr. Wilson owned a quiet pawnshop and had bright red hair. Eight weeks earlier, his young assistant, Vincent Spaulding, showed him an unusual newspaper advertisement: "The Red-Headed League" promised four pounds a week to any red-haired man willing to copy an encyclopedia for four hours each morning.',
      'Mr. Wilson won the easy position and spent every morning inside a tiny office copying pages by hand. Then, just this morning, he found the office door locked with a brief card saying the League was dissolved. Perplexed, he asked Holmes how such a generous club could vanish overnight.',
      'Holmes listened carefully, tapping his fingertips together. "Tell me about your assistant, Spaulding," Holmes asked sharply. "Why did he accept half wages, and why does he spend so much time developing photographs down in your cellar?"',
      'That afternoon, Holmes and Dr. Watson walked to Mr. Wilson’s quiet square. Holmes tapped the pavement firmly with his wooden walking stick and observed a tall bank standing directly behind the pawnshop. He also noticed Spaulding’s trouser knees were stained with fresh dirt. "The mystery is clear," Holmes murmured. "Every morning while Mr. Wilson sat copying books miles away, his assistant was digging a secret tunnel beneath the cellar floor toward the bank’s gold!"',
      'That very night, Holmes waited silently inside the dark bank vault with Dr. Watson and a police inspector. Just after midnight, a stone slab shifted, and Vincent Spaulding—actually a notorious thief—climbed up with a lantern, straight into the waiting hands of the law. Mr. Wilson’s odd job was simply a clever distraction, solved entirely through calm observation.'
    ],
    moralOrTakeaway: 'Careful observation and logical questions reveal truths hidden behind unusual appearances.',
    vocabulary: [
      {
        word: 'puzzling',
        partOfSpeech: 'adjective',
        cefr: 'A2+',
        definition: 'Confusing and hard to explain or understand.',
        contextClue: 'Describes Mr. Wilson’s strange experience with the Red-Headed League.',
        storySentence: 'One foggy afternoon at 221B Baker Street, Mr. Jabez Wilson visited Sherlock Holmes with a puzzling story.',
        clozeSentence: 'Scientists studied the ____ footprints left in the dry canyon rock.',
        clozeAnswer: 'puzzling'
      },
      {
        word: 'dissolved',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Officially closed or ended an organization or group.',
        contextClue: 'The card on the locked door announced the League no longer existed.',
        storySentence: 'Then, just this morning, he found the office door locked with a brief card saying the League was dissolved.',
        clozeSentence: 'After the festival ended, the planning committee was politely ____.',
        clozeAnswer: 'dissolved'
      },
      {
        word: 'perplexed',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Completely confused because something does not make sense.',
        contextClue: 'How Mr. Wilson felt when the generous club vanished overnight.',
        storySentence: 'Perplexed, he asked Holmes how such a generous club could vanish overnight.',
        clozeSentence: 'The travelers looked ____ when both trails ended at the same waterfall.',
        clozeAnswer: 'perplexed'
      },
      {
        word: 'observed',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Noticed or watched something carefully to gather details.',
        contextClue: 'Holmes noticed the tall bank directly behind the pawnshop.',
        storySentence: 'Holmes tapped the pavement firmly with his wooden walking stick and observed a tall bank standing directly behind the pawnshop.',
        clozeSentence: 'During biology lab, we ____ tiny pond cells under the microscope.',
        clozeAnswer: 'observed'
      },
      {
        word: 'notorious',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Well known for something bad, dishonest, or criminal.',
        contextClue: 'Describes Vincent Spaulding’s real identity as a famous thief.',
        storySentence: 'Just after midnight, a stone slab shifted, and Vincent Spaulding—actually a notorious thief—climbed up with a lantern, straight into the waiting hands of the law.',
        clozeSentence: 'A ____ pirate once hid stolen silver coins along the rocky coast.',
        clozeAnswer: 'notorious'
      },
      {
        word: 'distraction',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'Something designed to take a person’s attention away from what is really happening.',
        contextClue: 'The copying job kept Mr. Wilson out of his shop while the tunnel was dug.',
        storySentence: 'Mr. Wilson’s odd job was simply a clever distraction, solved entirely through calm observation.',
        clozeSentence: 'Turn off phone notifications so you can study without any ____.',
        clozeAnswer: 'distraction'
      }
    ],
    questions: [
      {
        id: 'q15-1',
        type: 'multiple-choice',
        prompt: 'What work did Mr. Wilson do for the Red-Headed League?',
        options: [
          'He guarded a bank vault at night.',
          'He copied pages from an encyclopedia inside an office.',
          'He delivered newspapers in Baker Street.',
          'He developed photographs in a cellar.'
        ],
        correctIndex: 1,
        explanation: 'He was paid four pounds a week to copy an encyclopedia for four hours every morning.'
      },
      {
        id: 'q15-2',
        type: 'multiple-choice',
        prompt: 'Which physical clue helped Sherlock Holmes solve the case?',
        options: [
          'A torn map inside the encyclopedia.',
          'Dirt stains on Spaulding’s trouser knees and the hollow sound of the pavement near the bank.',
          'Red paint on the pawnshop door.',
          'A letter left by the police inspector.'
        ],
        correctIndex: 1,
        explanation: 'Holmes tapped the pavement, saw the bank behind the shop, and noticed fresh dirt on Spaulding’s knees.'
      },
      {
        id: 'q15-3',
        type: 'true-false',
        prompt: 'True or False: Vincent Spaulding really worked in the cellar to develop photographs.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'False. He used photography as an excuse while secretly digging a tunnel toward the bank vault.'
      },
      {
        id: 'q15-4',
        type: 'inference',
        prompt: 'Why did the thieves invent the Red-Headed League in the first place?',
        options: [
          'To support red-haired writers across London.',
          'To keep Mr. Wilson safely away from his shop every morning while they dug the tunnel.',
          'To test how fast Mr. Wilson could write.',
          'To collect rare encyclopedias.'
        ],
        correctIndex: 1,
        explanation: 'Paying him to copy books miles away kept the shop empty each morning so they could dig undisturbed.'
      }
    ]
  }
];
