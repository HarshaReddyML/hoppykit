export type SubjectId = 'reading' | 'math' | 'science' | 'art' | 'music' | 'puzzles';
export type AgeBand = '3-4' | '5-6' | '7-9';

export const subjects: { id: SubjectId; name: string; blurb: string; tone: number }[] = [
  { id: 'reading', name: 'Letters & Reading', blurb: 'Trace letters, hear sounds, read words.', tone: 0 },
  { id: 'math', name: 'Numbers & Math', blurb: 'Count, add, tell time and more.', tone: 1 },
  { id: 'science', name: 'Science', blurb: 'Planets, animals, weather and your body.', tone: 2 },
  { id: 'art', name: 'Art', blurb: 'Draw, colour and make scenes.', tone: 3 },
  { id: 'music', name: 'Music', blurb: 'Play notes, drums and tunes.', tone: 4 },
  { id: 'puzzles', name: 'Puzzles & Life skills', blurb: 'Memory, jigsaws and feelings.', tone: 5 },
];

export type Tool = {
  id: string; name: string; subject: SubjectId; ages: AgeBand[]; mark: string; desc: string; ready: boolean;
};

const all: AgeBand[] = ['3-4', '5-6', '7-9'];

export const tools: Tool[] = [
  { id: 'letter-tracing', name: 'Letter tracing', subject: 'reading', ages: ['3-4', '5-6'], mark: 'Aa', desc: 'Trace every letter from A to Z.', ready: true },
  { id: 'phonics', name: 'Phonics sound board', subject: 'reading', ages: ['3-4', '5-6'], mark: 'b·a', desc: 'Tap a letter to hear its sound.', ready: true },
  { id: 'sight-words', name: 'Sight-word flashcards', subject: 'reading', ages: ['5-6'], mark: 'the', desc: 'Learn the most common words.', ready: false },
  { id: 'spell-picture', name: 'Spell the picture', subject: 'reading', ages: ['5-6', '7-9'], mark: 'c_t', desc: 'Drag letters to spell a word.', ready: false },
  { id: 'rhyme-match', name: 'Rhyme match', subject: 'reading', ages: ['5-6', '7-9'], mark: 'cat hat', desc: 'Find words that rhyme.', ready: false },
  { id: 'story-maker', name: 'Story maker', subject: 'reading', ages: ['5-6', '7-9'], mark: '★', desc: 'Pick a hero and hear a story.', ready: false },
  { id: 'case-match', name: 'Big & little letters', subject: 'reading', ages: ['3-4', '5-6'], mark: 'Bb', desc: 'Match uppercase and lowercase.', ready: false },
  { id: 'count-it', name: 'Count it!', subject: 'math', ages: ['3-4', '5-6'], mark: '123', desc: 'Count the apples, tap the number.', ready: true },
  { id: 'number-tracing', name: 'Number tracing', subject: 'math', ages: ['3-4', '5-6'], mark: '0–9', desc: 'Trace the numbers 0 to 9.', ready: true },
  { id: 'clock-reader', name: 'Clock reader', subject: 'math', ages: ['5-6', '7-9'], mark: '3:00', desc: 'Read the clock and pick the time.', ready: true },
  { id: 'add-apples', name: 'Add with apples', subject: 'math', ages: ['5-6'], mark: '2+3', desc: 'Picture addition.', ready: false },
  { id: 'take-away', name: 'Take-away birds', subject: 'math', ages: ['5-6'], mark: '5−2', desc: 'Picture subtraction.', ready: false },
  { id: 'coin-counter', name: 'Coin counter', subject: 'math', ages: ['5-6', '7-9'], mark: '¢', desc: 'Count coins from your country.', ready: false },
  { id: 'times-tables', name: 'Times-table spinner', subject: 'math', ages: ['7-9'], mark: '3×4', desc: 'Spin and multiply.', ready: false },
  { id: 'shape-sorter', name: 'Shape sorter', subject: 'math', ages: ['3-4'], mark: '△', desc: 'Sort circles, squares and triangles.', ready: false },
  { id: 'planets', name: 'Planet explorer', subject: 'science', ages: ['5-6', '7-9'], mark: '◯', desc: 'Visit every planet.', ready: false },
  { id: 'animals', name: 'Animal sounds', subject: 'science', ages: ['3-4', '5-6'], mark: 'moo', desc: 'Hear animals and where they live.', ready: false },
  { id: 'weather', name: 'Weather dress-up', subject: 'science', ages: ['3-4', '5-6'], mark: '☂', desc: 'Dress for the weather.', ready: false },
  { id: 'body-parts', name: 'Body parts puzzle', subject: 'science', ages: ['3-4', '5-6'], mark: '♥', desc: 'Name the parts of the body.', ready: false },
  { id: 'plant-growth', name: 'Plant growth', subject: 'science', ages: ['5-6', '7-9'], mark: '✿', desc: 'From seed to flower.', ready: false },
  { id: 'drawing-pad', name: 'Drawing pad', subject: 'art', ages: all, mark: '~', desc: 'Draw anything with lots of colours.', ready: true },
  { id: 'colouring', name: 'Colouring pages', subject: 'art', ages: all, mark: '▨', desc: 'Tap to fill pictures with colour.', ready: false },
  { id: 'sticker-scene', name: 'Sticker scene', subject: 'art', ages: ['3-4', '5-6'], mark: '✦', desc: 'Make a scene with stickers.', ready: false },
  { id: 'patterns', name: 'Pattern maker', subject: 'art', ages: ['3-4', '5-6'], mark: '●○●', desc: 'Finish the pattern.', ready: false },
  { id: 'music-keys', name: 'Music keys', subject: 'music', ages: all, mark: 'Do', desc: 'Play notes and songs.', ready: true },
  { id: 'drum-pad', name: 'Drum pad', subject: 'music', ages: all, mark: '◎', desc: 'Make a beat.', ready: false },
  { id: 'copy-tune', name: 'Copy the tune', subject: 'music', ages: ['5-6', '7-9'], mark: '♪♪', desc: 'Listen and play it back.', ready: false },
  { id: 'memory-match', name: 'Memory match', subject: 'puzzles', ages: all, mark: '??', desc: 'Flip cards to find pairs.', ready: true },
  { id: 'jigsaw', name: 'Jigsaw', subject: 'puzzles', ages: all, mark: '⧉', desc: 'Puzzles from 4 to 16 pieces.', ready: false },
  { id: 'feelings', name: 'Feelings faces', subject: 'puzzles', ages: ['3-4', '5-6'], mark: ':)', desc: 'Name the feeling.', ready: false },
];

export const toolById = (id: string) => tools.find(t => t.id === id);
export const subjectById = (id: string) => subjects.find(s => s.id === id);
export const ageLabel: Record<AgeBand, string> = { '3-4': '3–4', '5-6': '5–6', '7-9': '7–9' };

/** Coin counter currencies, picked from the device region; grown-ups can change it. */
export const currencies = [
  { code: 'INR', name: 'Indian rupee', symbol: '₹', regions: ['IN'] },
  { code: 'CNY', name: 'Chinese yuan', symbol: '¥', regions: ['CN'] },
  { code: 'EUR', name: 'Euro', symbol: '€', regions: ['DE', 'FR', 'IT', 'ES', 'NL', 'BE', 'AT', 'PT', 'IE', 'FI', 'GR', 'SK', 'SI', 'LT', 'LV', 'EE', 'LU', 'MT', 'CY', 'HR', 'BG'] },
  { code: 'USD', name: 'US dollar', symbol: '$', regions: ['US', 'EC', 'SV', 'PA'] },
  { code: 'IDR', name: 'Indonesian rupiah', symbol: 'Rp', regions: ['ID'] },
  { code: 'NGN', name: 'Nigerian naira', symbol: '₦', regions: ['NG'] },
  { code: 'BRL', name: 'Brazilian real', symbol: 'R$', regions: ['BR'] },
  { code: 'XOF', name: 'West African CFA franc', symbol: 'CFA', regions: ['CI', 'NE', 'ML', 'BF', 'SN', 'BJ', 'TG', 'GW'] },
  { code: 'RUB', name: 'Russian ruble', symbol: '₽', regions: ['RU'] },
  { code: 'MXN', name: 'Mexican peso', symbol: '$', regions: ['MX'] },
  { code: 'JPY', name: 'Japanese yen', symbol: '¥', regions: ['JP'] },
  { code: 'GBP', name: 'British pound', symbol: '£', regions: ['GB'] },
];
