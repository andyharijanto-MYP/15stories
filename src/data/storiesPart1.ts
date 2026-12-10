import { Story } from '../types/story';

export const storiesPart1: Story[] = [
  {
    id: 1,
    number: '01',
    slug: 'the-tortoise-and-the-hare',
    title: 'The Tortoise and the Hare',
    origin: "Aesop's Fables",
    theme: 'Perseverance & Humility',
    mypPhase: 'Phase 1',
    cefrLevel: 'A2',
    wordCount: 318,
    illustrationPath: '/src/assets/images/illus_tortoise_hare_1796866265330.jpg',
    illustrationKey: 'tortoise-hare',
    illustrationCaption: 'Along the sunlit woodland path, steady steps outlast sudden speed.',
    summary:
      'A proud hare laughs at a slow tortoise and agrees to a woodland race, learning that steady effort beats careless overconfidence.',
    paragraphs: [
      'One bright summer morning, a quick brown hare stood near a quiet woodland path. He loved to boast about his fast legs in front of the other forest animals. Whenever the slow tortoise walked past, the hare laughed loudly and made jokes about his short steps.',
      'Finally, the tortoise stopped and looked calmly at the hare. "You are certainly fast," said the tortoise, "but I believe I can beat you in a fair race." The hare burst into laughter and agreed immediately. The fox marked a long trail through the woods and shouted for the race to begin.',
      'The hare darted forward like the wind and soon disappeared behind a row of tall ferns. The tortoise moved forward at a steady pace, placing one heavy foot carefully after another. After running half the distance, the hare looked back and could not see the tortoise anywhere.',
      '"I have plenty of time," the hare thought proudly. He saw a shady spot beneath an old oak tree and lay down on the cool grass. Within minutes, he fell into a deep sleep while the summer breeze blew gently through the leaves.',
      'Meanwhile, the tortoise never paused to rest. Step by step, he passed the sleeping hare and continued toward the finish line near the stream. When the hare suddenly woke up, the sun was low in the sky. He sprinted as fast as he could, yet he arrived too late. The woodland animals cheered as the patient tortoise crossed the line first.'
    ],
    moralOrTakeaway: 'Slow and steady effort often succeeds where careless pride fails.',
    vocabulary: [
      {
        word: 'boast',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'To talk with too much pride about what you can do or what you own.',
        contextClue: 'The hare "laughed loudly and made jokes" right after doing this about his fast legs.',
        storySentence: 'He loved to boast about his fast legs in front of the other forest animals.',
        clozeSentence: 'Good teammates encourage others instead of trying to ____ about their own scores.',
        clozeAnswer: 'boast'
      },
      {
        word: 'steady',
        partOfSpeech: 'adjective',
        cefr: 'A2+',
        definition: 'Moving or continuing at an even, regular speed without stopping.',
        contextClue: 'Describes how the tortoise placed one foot carefully after another.',
        storySentence: 'The tortoise moved forward at a steady pace, placing one heavy foot carefully after another.',
        clozeSentence: 'Keep a ____ rhythm when you climb the mountain so you do not get tired.',
        clozeAnswer: 'steady'
      },
      {
        word: 'darted',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Moved suddenly and very quickly in one direction.',
        contextClue: 'Compared to "like the wind" when the race began.',
        storySentence: 'The hare darted forward like the wind and soon disappeared behind a row of tall ferns.',
        clozeSentence: 'A small silver fish ____ across the clear pond when we threw bread crumbs.',
        clozeAnswer: 'darted'
      },
      {
        word: 'shady',
        partOfSpeech: 'adjective',
        cefr: 'A2',
        definition: 'Protected from direct bright sunlight; cool and shadowed.',
        contextClue: 'Found beneath an old oak tree with cool grass.',
        storySentence: 'He saw a shady spot beneath an old oak tree and lay down on the cool grass.',
        clozeSentence: 'On hot afternoons, our dog prefers to sleep in a ____ corner of the garden.',
        clozeAnswer: 'shady'
      },
      {
        word: 'paused',
        partOfSpeech: 'verb',
        cefr: 'A2',
        definition: 'Stopped doing something for a short time before continuing.',
        contextClue: 'The tortoise kept moving and never stopped to rest.',
        storySentence: 'Meanwhile, the tortoise never paused to rest.',
        clozeSentence: 'The speaker ____ for two seconds so the students could write down the key word.',
        clozeAnswer: 'paused'
      },
      {
        word: 'patient',
        partOfSpeech: 'adjective',
        cefr: 'A2+',
        definition: 'Able to stay calm and keep trying without getting angry or rushing.',
        contextClue: 'Describes the tortoise who walked steadily until he crossed the finish line.',
        storySentence: 'The woodland animals cheered as the patient tortoise crossed the line first.',
        clozeSentence: 'Learning a new language takes time, so it helps to be ____ with yourself.',
        clozeAnswer: 'patient'
      }
    ],
    questions: [
      {
        id: 'q1-1',
        type: 'multiple-choice',
        prompt: 'Why did the hare fall asleep during the race?',
        options: [
          'He felt unwell after running up a steep hill.',
          'He was sure he had plenty of time to win easily.',
          'The fox told everyone to take a rest at noon.',
          'He got lost behind the tall oak trees.'
        ],
        correctIndex: 1,
        explanation: 'The hare looked back, could not see the tortoise, and thought he had plenty of time.'
      },
      {
        id: 'q1-2',
        type: 'true-false',
        prompt: 'True or False: The tortoise took one short rest near the stream before finishing.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'False. The story states that the tortoise "never paused to rest" during the entire race.'
      },
      {
        id: 'q1-3',
        type: 'multiple-choice',
        prompt: 'What happened when the hare finally woke up?',
        options: [
          'The tortoise was still miles behind him.',
          'The race had already been cancelled because of rain.',
          'The sun was low, and he could not catch up in time.',
          'The tortoise invited him to walk together.'
        ],
        correctIndex: 2,
        explanation: 'When the hare woke up late in the afternoon, he sprinted hard, yet arrived after the tortoise finished.'
      },
      {
        id: 'q1-4',
        type: 'inference',
        prompt: 'Which idea best expresses the central lesson of this fable?',
        options: [
          'Fast runners should never race in the summer.',
          'Consistent focus matters more than natural talent alone.',
          'It is wise to refuse challenges from proud friends.',
          'Always choose a short trail through the forest.'
        ],
        correctIndex: 1,
        explanation: 'The tortoise succeeded through steady, uninterrupted effort while the talented hare failed due to pride.'
      }
    ]
  },
  {
    id: 2,
    number: '02',
    slug: 'the-boy-who-cried-wolf',
    title: 'The Boy Who Cried Wolf',
    origin: "Aesop's Fables",
    theme: 'Honesty & Trust',
    mypPhase: 'Phase 1',
    cefrLevel: 'A2',
    wordCount: 312,
    illustrationKey: 'boy-wolf',
    illustrationCaption: 'When truth is broken too often, even urgent cries go unanswered.',
    summary:
      'A lonely shepherd boy tricks nearby villagers with false alarms until the day a real wolf approaches his flock.',
    paragraphs: [
      'A young shepherd boy spent long afternoons watching a flock of sheep on a green hillside above his village. His job was peaceful, yet the boy soon grew bored sitting alone with only grass and clouds around him. He wished for some excitement to pass the slow hours.',
      'One morning, a mischievous idea came into his mind. He ran toward the edge of the hill, cupped his hands around his mouth, and shouted, "Wolf! Wolf! A wolf is chasing the sheep!" Hearing his urgent voice, several villagers dropped their tools and hurried up the steep path to help him.',
      'When the breathless farmers reached the pasture, they saw the sheep eating grass calmly and no wolf anywhere. The boy laughed at their worried faces. "I only wanted some company," he admitted. The villagers frowned, shook their heads, and warned him never to tell a false alarm again.',
      'Three days later, the boy felt bored once more and repeated the exact same trick. Again the kind neighbors climbed the hill, and again the boy laughed when they found no danger. This time, the villagers walked back down in silence, feeling angry and foolish.',
      'Late the next evening, dark shadows moved near the stone wall. A real wolf crept silently toward the frightened sheep. Terrified, the boy shouted for help as loudly as he could. Down in the village, people heard his cries, yet nobody came up the hill. They believed it was another dishonest game, and the boy learned too late that people stop trusting a liar even when he tells the truth.'
    ],
    moralOrTakeaway: 'Trust is easily lost through dishonesty and hard to win back when it matters most.',
    vocabulary: [
      {
        word: 'flock',
        partOfSpeech: 'noun',
        cefr: 'A2+',
        definition: 'A group of sheep, goats, or birds staying together.',
        contextClue: 'Refers to the group of sheep the shepherd boy watched on the hillside.',
        storySentence: 'A young shepherd boy spent long afternoons watching a flock of sheep on a green hillside above his village.',
        clozeSentence: 'A large ____ of white birds flew across the lake before sunset.',
        clozeAnswer: 'flock'
      },
      {
        word: 'mischievous',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Liking to play tricks or cause minor trouble in a playful or naughty way.',
        contextClue: 'Describes the boy’s idea to trick the villagers with a fake warning.',
        storySentence: 'One morning, a mischievous idea came into his mind.',
        clozeSentence: 'With a ____ smile, my younger brother hid my shoes behind the sofa.',
        clozeAnswer: 'mischievous'
      },
      {
        word: 'urgent',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Needing immediate attention or quick action because of danger or importance.',
        contextClue: 'Made the villagers drop their tools immediately to run up the hill.',
        storySentence: 'Hearing his urgent voice, several villagers dropped their tools and hurried up the steep path to help him.',
        clozeSentence: 'The nurse answered the ____ phone call right away.',
        clozeAnswer: 'urgent'
      },
      {
        word: 'pasture',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'Land covered with grass where farm animals such as sheep or cows feed.',
        contextClue: 'The place where the farmers saw the sheep eating grass calmly.',
        storySentence: 'When the breathless farmers reached the pasture, they saw the sheep eating grass calmly and no wolf anywhere.',
        clozeSentence: 'Every morning, the farmer leads the horses out to the green ____.',
        clozeAnswer: 'pasture'
      },
      {
        word: 'crept',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Moved slowly and quietly so nobody would notice.',
        contextClue: 'Shows how the real wolf approached silently in the dark.',
        storySentence: 'A real wolf crept silently toward the frightened sheep.',
        clozeSentence: 'The cat ____ softly through the tall grass toward the butterfly.',
        clozeAnswer: 'crept'
      },
      {
        word: 'dishonest',
        partOfSpeech: 'adjective',
        cefr: 'A2+',
        definition: 'Not truthful; intending to trick or deceive other people.',
        contextClue: 'The villagers thought his third shout was another fake game.',
        storySentence: 'They believed it was another dishonest game, and the boy learned too late that people stop trusting a liar even when he tells the truth.',
        clozeSentence: 'Copying homework from a friend is ____ and stops you from learning.',
        clozeAnswer: 'dishonest'
      }
    ],
    questions: [
      {
        id: 'q2-1',
        type: 'multiple-choice',
        prompt: 'Why did the shepherd boy first shout "Wolf!" when there was no danger?',
        options: [
          'He saw a dog and mistook it for a wolf.',
          'He was bored and wanted excitement and company.',
          'The villagers asked him to test their speed.',
          'He wanted to practice singing loudly.'
        ],
        correctIndex: 1,
        explanation: 'The boy grew bored alone on the hill and wanted excitement and company.'
      },
      {
        id: 'q2-2',
        type: 'multiple-choice',
        prompt: 'How did the villagers react after the boy tricked them the second time?',
        options: [
          'They laughed together and stayed for lunch.',
          'They walked back down quietly, feeling angry and foolish.',
          'They brought another shepherd to join him.',
          'They moved the sheep into the town square.'
        ],
        correctIndex: 1,
        explanation: 'After the second false alarm, the villagers walked down in silence, angry and feeling foolish.'
      },
      {
        id: 'q2-3',
        type: 'true-false',
        prompt: 'True or False: When the real wolf appeared, the villagers could not hear the boy shouting.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'False. The villagers heard his cries, but they did not come because they thought it was another trick.'
      },
      {
        id: 'q2-4',
        type: 'inference',
        prompt: 'What lesson does the boy learn at the end of the story?',
        options: [
          'Wolves only hunt during sunny afternoons.',
          'Shepherds should never work without a guard dog.',
          'Once you lose people’s trust, they may not believe your truth.',
          'Villagers are too busy to help neighbors.'
        ],
        correctIndex: 2,
        explanation: 'Repeated lies destroyed his credibility, leaving him alone when real danger arrived.'
      }
    ]
  },
  {
    id: 3,
    number: '03',
    slug: 'the-lion-and-the-mouse',
    title: 'The Lion and the Mouse',
    origin: "Aesop's Fables",
    theme: 'Kindness & Mutual Help',
    mypPhase: 'Phase 1',
    cefrLevel: 'A2',
    wordCount: 305,
    illustrationKey: 'lion-mouse',
    illustrationCaption: 'Even the smallest friend can prove strong when kindness is remembered.',
    summary:
      'A mighty lion spares the life of a tiny mouse, and later discovers that small acts of mercy return in unexpected ways.',
    paragraphs: [
      'Deep in the warm savannah, a great lion was resting peacefully in the tall grass after a long morning hunt. Suddenly, a tiny grey mouse hurried past without looking carefully and accidentally ran right across the lion’s golden nose.',
      'The lion woke with an angry roar and trapped the trembling mouse beneath his heavy paw. "How dare you disturb my sleep!" growled the king of beasts. The mouse shook with fear, yet found the courage to speak politely.',
      '"Please spare my life, mighty Lion," whispered the mouse. "I did not mean to bother you. If you let me go free today, perhaps one day I can return your kindness and help you." The lion chuckled warmly at the idea that a creature smaller than his claw could ever assist him. Still, he felt generous and lifted his paw to set the mouse free.',
      'Weeks later, while walking through the forest edge, the lion stepped onto a hidden rope trap set by hunters. Thick cords pulled tight around his shoulders, lifting a heavy net over his strong body. The lion roared loudly and struggled for hours, yet the knots only grew tighter.',
      'Far across the clearing, the little mouse recognized the desperate roar of his friend. He raced through the grass until he found the trapped lion. Using his sharp front teeth, the mouse gnawed steadily through one thick rope after another. Before sunset, the net fell apart, and the grateful lion stepped free, realizing that no act of kindness is ever wasted.'
    ],
    moralOrTakeaway: 'No one is too small to make a big difference, and kindness is never wasted.',
    vocabulary: [
      {
        word: 'trembling',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Shaking slightly because you feel afraid, cold, or excited.',
        contextClue: 'Describes the tiny mouse caught under the lion’s heavy paw.',
        storySentence: 'The lion woke with an angry roar and trapped the trembling mouse beneath his heavy paw.',
        clozeSentence: 'She held the ____ puppy in a warm blanket after the thunderstorm.',
        clozeAnswer: 'trembling'
      },
      {
        word: 'spare',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'To choose not to harm or punish someone; to show mercy.',
        contextClue: 'The mouse begged the lion to let him live and go free.',
        storySentence: '"Please spare my life, mighty Lion," whispered the mouse.',
        clozeSentence: 'The kind king decided to ____ the prisoner after hearing his honest explanation.',
        clozeAnswer: 'spare'
      },
      {
        word: 'generous',
        partOfSpeech: 'adjective',
        cefr: 'A2+',
        definition: 'Willing to give help, kindness, or gifts freely to others.',
        contextClue: 'Explains why the lion lifted his paw and let the mouse go.',
        storySentence: 'Still, he felt generous and lifted his paw to set the mouse free.',
        clozeSentence: 'Our neighbor was very ____ and shared fresh mangoes from her tree.',
        clozeAnswer: 'generous'
      },
      {
        word: 'struggled',
        partOfSpeech: 'verb',
        cefr: 'A2+',
        definition: 'Tried very hard to do something difficult or to escape from something.',
        contextClue: 'The lion pulled against the net for hours, though the knots grew tighter.',
        storySentence: 'The lion roared loudly and struggled for hours, yet the knots only grew tighter.',
        clozeSentence: 'The cyclist ____ against the strong headwind on her way up the bridge.',
        clozeAnswer: 'struggled'
      },
      {
        word: 'desperate',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Feeling or showing great need for help because a situation is very serious.',
        contextClue: 'Describes the lion’s loud roar when trapped in the hunters’ net.',
        storySentence: 'Far across the clearing, the little mouse recognized the desperate roar of his friend.',
        clozeSentence: 'The lost hikers sent a ____ signal with their flashlight from the ridge.',
        clozeAnswer: 'desperate'
      },
      {
        word: 'gnawed',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Bit or chewed on something hard again and again.',
        contextClue: 'How the mouse used his sharp front teeth to break the thick ropes.',
        storySentence: 'Using his sharp front teeth, the mouse gnawed steadily through one thick rope after another.',
        clozeSentence: 'A beaver ____ through the wooden branch to build its dam across the river.',
        clozeAnswer: 'gnawed'
      }
    ],
    questions: [
      {
        id: 'q3-1',
        type: 'multiple-choice',
        prompt: 'Why did the lion originally catch the mouse?',
        options: [
          'The mouse stole food from the lion’s den.',
          'The mouse accidentally ran across the sleeping lion’s nose.',
          'The hunters sent the mouse to distract the lion.',
          'The mouse was making loud noises in a tree.'
        ],
        correctIndex: 1,
        explanation: 'The mouse hurried past without looking and ran right across the lion’s nose.'
      },
      {
        id: 'q3-2',
        type: 'multiple-choice',
        prompt: 'Why did the lion chuckle at the mouse’s promise?',
        options: [
          'He thought the mouse told a funny joke about hunters.',
          'He doubted that such a tiny creature could ever help a strong lion.',
          'He knew the mouse was going to move to another forest.',
          'He could not hear the mouse’s quiet voice.'
        ],
        correctIndex: 1,
        explanation: 'The lion found it hard to believe a creature smaller than his claw could assist him.'
      },
      {
        id: 'q3-3',
        type: 'true-false',
        prompt: 'True or False: The lion broke the hunters’ rope net by roaring and pulling harder.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'False. Pulling only tightened the knots; the mouse freed the lion by chewing through the ropes.'
      },
      {
        id: 'q3-4',
        type: 'inference',
        prompt: 'What is the main message of this fable?',
        options: [
          'Lions should avoid sleeping in tall grass.',
          'Kindness shown to anyone—even someone small—can come back to help you.',
          'Always travel in large groups through the forest.',
          'Sharp teeth are better than strong paws.'
        ],
        correctIndex: 1,
        explanation: 'The lion’s mercy toward the tiny mouse ultimately saved the lion’s own life.'
      }
    ]
  },
  {
    id: 4,
    number: '04',
    slug: 'town-mouse-and-country-mouse',
    title: 'The Town Mouse and the Country Mouse',
    origin: "Aesop's Fables",
    theme: 'Simple Living vs. Luxury',
    mypPhase: 'Phase 1',
    cefrLevel: 'A2',
    wordCount: 330,
    illustrationKey: 'town-country-mouse',
    illustrationCaption: 'A modest meal in peace often tastes sweeter than a feast in fear.',
    summary:
      'Two mouse cousins visit each other’s homes and discover why safety and peace can matter more than rich food.',
    paragraphs: [
      'A modest country mouse lived happily inside a cozy burrow beneath an old hedgerow. When his cousin from the big town came to visit, the country mouse proudly served a simple dinner of sweet corn, fresh berries, and cool spring water.',
      'The town mouse looked politely at the wooden table and sighed. "Dear cousin, you live like an ant out here in the dirt!" he said. "In the city, I dine inside a grand house filled with cheese, soft cake, and ripe fruit. Come back with me tonight and see real comfort."',
      'Curious about city life, the country mouse agreed and traveled with his cousin after dark. Together, they slipped quietly into a splendid dining room with tall silver candlesticks and velvet chairs. On the table sat trays of rich cheddar, honey biscuits, and sweet apples.',
      'Just as the country mouse lifted a piece of cheese, heavy footsteps echoed in the hallway. A large ginger cat leaped onto the carpet with glowing eyes, followed closely by a barking hound! Both mice raced frantically across the floor and squeezed into a tiny crack behind the wooden wall, hearts pounding fast.',
      'After waiting in silent darkness for nearly an hour, the town mouse whispered, "Wait a moment, the coast is clear—let us go back for cake!" The country mouse shook his head gently. "Thank you for showing me your rich feast," he replied, "but I prefer my simple barley and berries in peace rather than fine sweets eaten in constant fear." Then he walked quietly home under the stars.'
    ],
    moralOrTakeaway: 'Peace of mind and safety are worth more than luxury filled with worry.',
    vocabulary: [
      {
        word: 'modest',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Simple, ordinary, and not expensive or showy.',
        contextClue: 'Matches his simple burrow and dinner of corn, berries, and water.',
        storySentence: 'A modest country mouse lived happily inside a cozy burrow beneath an old hedgerow.',
        clozeSentence: 'Although the scientist won many awards, she lived in a ____ wooden cottage.',
        clozeAnswer: 'modest'
      },
      {
        word: 'splendid',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Very impressive, grand, and beautiful.',
        contextClue: 'Describes the city dining room with silver candlesticks and velvet chairs.',
        storySentence: 'Together, they slipped quietly into a splendid dining room with tall silver candlesticks and velvet chairs.',
        clozeSentence: 'From the top of the tower, we enjoyed a ____ view of the harbor.',
        clozeAnswer: 'splendid'
      },
      {
        word: 'echoed',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Sounded loudly and bounced off walls in a large space.',
        contextClue: 'Describes the sound of heavy footsteps in the hallway.',
        storySentence: 'Just as the country mouse lifted a piece of cheese, heavy footsteps echoed in the hallway.',
        clozeSentence: 'Our laughter ____ across the empty gymnasium after practice.',
        clozeAnswer: 'echoed'
      },
      {
        word: 'frantically',
        partOfSpeech: 'adverb',
        cefr: 'B1',
        definition: 'In a hurried, frightened, and excited way.',
        contextClue: 'Shows how the two mice ran to escape the cat and barking dog.',
        storySentence: 'Both mice raced frantically across the floor and squeezed into a tiny crack behind the wooden wall, hearts pounding fast.',
        clozeSentence: 'When the rain started, campers ____ packed their books into dry bags.',
        clozeAnswer: 'frantically'
      },
      {
        word: 'prefer',
        partOfSpeech: 'verb',
        cefr: 'A2',
        definition: 'To like one thing better than another.',
        contextClue: 'The country mouse chose his simple meal over the dangerous city feast.',
        storySentence: '"Thank you for showing me your rich feast," he replied, "but I prefer my simple barley and berries in peace rather than fine sweets eaten in constant fear."',
        clozeSentence: 'I ____ reading in a quiet library rather than studying in a noisy café.',
        clozeAnswer: 'prefer'
      },
      {
        word: 'constant',
        partOfSpeech: 'adjective',
        cefr: 'B1',
        definition: 'Happening all the time without stopping.',
        contextClue: 'Describes living with danger and fear every time you want to eat.',
        storySentence: '"...rather than fine sweets eaten in constant fear."',
        clozeSentence: 'The lighthouse provides a ____ beam of light for ships at night.',
        clozeAnswer: 'constant'
      }
    ],
    questions: [
      {
        id: 'q4-1',
        type: 'multiple-choice',
        prompt: 'What did the country mouse serve his cousin for dinner?',
        options: [
          'Cheddar cheese and honey biscuits',
          'Sweet corn, fresh berries, and spring water',
          'Warm bread and apple pie',
          'Roasted nuts and chocolate cake'
        ],
        correctIndex: 1,
        explanation: 'In paragraph 1, the country mouse served corn, fresh berries, and cool spring water.'
      },
      {
        id: 'q4-2',
        type: 'multiple-choice',
        prompt: 'What interrupted the mice while they were eating in the town house?',
        options: [
          'A thunderstorm broke a window.',
          'A cat and a barking dog entered the room.',
          'The candles burned out suddenly.',
          'The town mouse dropped a silver tray.'
        ],
        correctIndex: 1,
        explanation: 'Heavy footsteps came down the hallway, followed by a ginger cat and a barking hound.'
      },
      {
        id: 'q4-3',
        type: 'true-false',
        prompt: 'True or False: The country mouse decided to stay in the town house for one more week.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'False. He declined to go back for cake and walked home under the stars that same night.'
      },
      {
        id: 'q4-4',
        type: 'inference',
        prompt: 'Why did the country mouse return home so quickly?',
        options: [
          'He disliked the taste of cheddar cheese.',
          'He valued safety and peace more than fancy food.',
          'He forgot to lock his burrow door.',
          'He wanted to bring his friends to the city.'
        ],
        correctIndex: 1,
        explanation: 'He preferred simple food in peace over rich sweets accompanied by constant danger.'
      }
    ]
  },
  {
    id: 5,
    number: '05',
    slug: 'goldilocks-and-the-three-bears',
    title: 'Goldilocks and the Three Bears',
    origin: 'English Folktale',
    theme: 'Curiosity & Respect for Others',
    mypPhase: 'Phase 1',
    cefrLevel: 'A2',
    wordCount: 342,
    illustrationKey: 'goldilocks-bears',
    illustrationCaption: 'Three bowls, three chairs, and a quiet forest cottage awaiting its owners.',
    summary:
      'A curious girl enters an empty woodland cottage and tests everything inside before learning about boundaries when the bear family returns.',
    paragraphs: [
      'Near the edge of a pine forest stood a neat wooden cottage belonging to three bears: a huge Papa Bear, a kind Mama Bear, and a small Baby Bear. One cool morning, Mama Bear cooked a pot of warm porridge for breakfast. Because it was far too hot to eat, the three bears went out for a short walk in the woods while it cooled.',
      'While they were away, a curious girl named Goldilocks wandered down the forest trail and spotted the empty cottage. Without knocking or waiting for an invitation, she pushed open the wooden door and walked straight inside. On the kitchen table sat three steaming bowls of porridge.',
      'Goldilocks tasted the biggest bowl first, but it was much too hot. Next, she tried the middle bowl, which felt too cold. Finally, she tasted the tiny bowl, and it was just right—so she ate every last spoonful! Afterward, she looked around the parlor and tested three wooden chairs. Papa’s chair felt too hard, Mama’s chair felt too soft, and Baby Bear’s little chair was just right until—crack!—the seat broke into pieces.',
      'Feeling sleepy, Goldilocks climbed the stairs to the bedroom. The biggest bed was too firm, and the middle bed was too high, but the smallest bed felt wonderfully comfortable. Soon she pulled up the quilt and fell fast asleep.',
      'Before long, the three bears returned home hungry from their walk. "Someone has been eating my porridge!" growled Papa Bear. "And someone broke my little chair!" cried Baby Bear sadly. When they walked upstairs and saw Goldilocks sleeping in the smallest bed, the girl woke up in surprise. Realizing she had entered someone else’s home without asking, she apologized softly, hurried down the stairs, and promised herself never to touch another person’s belongings again.'
    ],
    moralOrTakeaway: 'Curiosity should always be paired with respect for other people’s homes and belongings.',
    vocabulary: [
      {
        word: 'porridge',
        partOfSpeech: 'noun',
        cefr: 'A2+',
        definition: 'A warm breakfast food made by boiling oats in milk or water.',
        contextClue: 'The hot breakfast Mama Bear cooked and left in three bowls to cool.',
        storySentence: 'One cool morning, Mama Bear cooked a pot of warm porridge for breakfast.',
        clozeSentence: 'On chilly winter mornings, my grandfather eats a warm bowl of ____ with honey.',
        clozeAnswer: 'porridge'
      },
      {
        word: 'wandered',
        partOfSpeech: 'verb',
        cefr: 'B1',
        definition: 'Walked slowly around an area without a clear plan or destination.',
        contextClue: 'How Goldilocks walked down the forest trail before seeing the cottage.',
        storySentence: 'While they were away, a curious girl named Goldilocks wandered down the forest trail and spotted the empty cottage.',
        clozeSentence: 'We ____ through the old bookshop for an hour, looking at maps and novels.',
        clozeAnswer: 'wandered'
      },
      {
        word: 'invitation',
        partOfSpeech: 'noun',
        cefr: 'A2',
        definition: 'A polite request asking someone to come to a place or event.',
        contextClue: 'Goldilocks walked inside without knocking or waiting to be asked in.',
        storySentence: 'Without knocking or waiting for an invitation, she pushed open the wooden door and walked straight inside.',
        clozeSentence: 'We received an ____ to attend the school science exhibition on Friday.',
        clozeAnswer: 'invitation'
      },
      {
        word: 'parlor',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'A sitting room in a traditional home used for relaxing or welcoming guests.',
        contextClue: 'The room where Goldilocks found and tested the three wooden chairs.',
        storySentence: 'Afterward, she looked around the parlor and tested three wooden chairs.',
        clozeSentence: 'Guests sat by the fireplace in the warm ____ while tea was prepared.',
        clozeAnswer: 'parlor'
      },
      {
        word: 'quilt',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'A warm bed cover made of soft padding stitched between layers of cloth.',
        contextClue: 'Something Goldilocks pulled over herself when lying in the bed.',
        storySentence: 'Soon she pulled up the quilt and fell fast asleep.',
        clozeSentence: 'My grandmother sewed a colorful patchwork ____ for my bedroom.',
        clozeAnswer: 'quilt'
      },
      {
        word: 'belongings',
        partOfSpeech: 'noun',
        cefr: 'B1',
        definition: 'The personal things or property that a person owns.',
        contextClue: 'Goldilocks promised never to touch what belongs to someone else again.',
        storySentence: '...and promised herself never to touch another person’s belongings again.',
        clozeSentence: 'Please check under your seat so you do not leave any ____ behind on the bus.',
        clozeAnswer: 'belongings'
      }
    ],
    questions: [
      {
        id: 'q5-1',
        type: 'multiple-choice',
        prompt: 'Why did the three bears leave their cottage before breakfast?',
        options: [
          'They needed to buy more oats from the market.',
          'They went for a walk while their hot porridge cooled down.',
          'They heard Goldilocks coming and wanted to hide.',
          'They wanted to repair a broken wooden chair.'
        ],
        correctIndex: 1,
        explanation: 'Mama Bear’s porridge was too hot to eat, so they took a short walk while it cooled.'
      },
      {
        id: 'q5-2',
        type: 'multiple-choice',
        prompt: 'What happened when Goldilocks sat on Baby Bear’s chair?',
        options: [
          'It felt too hard and made her stand up.',
          'It was comfortable at first, then the seat broke.',
          'It was too tall for her feet to touch the floor.',
          'Mama Bear called her from the kitchen.'
        ],
        correctIndex: 1,
        explanation: 'Baby Bear’s chair felt "just right," until it cracked and broke into pieces.'
      },
      {
        id: 'q5-3',
        type: 'true-false',
        prompt: 'True or False: Goldilocks left a note on the kitchen table before the bears came home.',
        options: ['True', 'False'],
        correctIndex: 1,
        explanation: 'False. She fell asleep upstairs and only woke up after the bears returned.'
      },
      {
        id: 'q5-4',
        type: 'inference',
        prompt: 'Which behavior caused the main problem in this story?',
        options: [
          'Cooking breakfast early in the morning.',
          'Entering someone’s home and using their things without permission.',
          'Walking slowly through a pine forest.',
          'Making chairs out of soft wood.'
        ],
        correctIndex: 1,
        explanation: 'Goldilocks entered uninvited, ate someone’s food, and broke a chair because she ignored personal boundaries.'
      }
    ]
  }
];
