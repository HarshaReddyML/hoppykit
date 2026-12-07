'use client';
import ToolShell from '@/components/ToolShell';
import Trace from '@/tools/Trace';
import Phonics from '@/tools/Phonics';
import CountIt from '@/tools/CountIt';
import ClockReader from '@/tools/ClockReader';
import DrawingPad from '@/tools/DrawingPad';
import MusicKeys from '@/tools/MusicKeys';
import MemoryMatch from '@/tools/MemoryMatch';
import SightWords from '@/tools/SightWords';
import AddApples from '@/tools/AddApples';
import CoinCounter from '@/tools/CoinCounter';
import Colouring from '@/tools/Colouring';
import Animals from '@/tools/Animals';
import { RhymeMatch, CaseMatch, TakeAway, TimesTables, ShapeSorter, Weather, BodyParts, Patterns, Feelings, PlantGrowth } from '@/tools/QuizTools';
import { Planets, SpellPicture, StoryMaker, StickerScene, DrumPad, CopyTune, Jigsaw } from '@/tools/MoreTools';

const views: Record<string, { title: string; hint: string; speak: string; el: React.ReactNode }> = {
  'letter-tracing': { title: 'Letter tracing', hint: 'Follow the dotted letter with your finger or mouse. Fill most of it to win a star.', speak: 'Trace the letter with your finger. Fill it in to win a star!', el: <Trace mode="letters" /> },
  'number-tracing': { title: 'Number tracing', hint: 'Follow the dotted number. Fill most of it to win a star.', speak: 'Trace the number with your finger. Fill it in to win a star!', el: <Trace mode="numbers" /> },
  phonics: { title: 'Phonics sound board', hint: 'Tap a letter to hear its sound. Then press Quiz me!', speak: 'Tap a letter to hear the sound it makes. When you are ready, press quiz me.', el: <Phonics /> },
  'count-it': { title: 'Count it!', hint: 'Count the pictures, then tap the right number.', speak: 'Count the pictures, then tap the right number.', el: <CountIt /> },
  'clock-reader': { title: 'Clock reader', hint: 'Look at the hands and pick the right time.', speak: 'Look at the clock. The short hand shows the hour, and the long hand shows the minutes. Pick the right time.', el: <ClockReader /> },
  'drawing-pad': { title: 'Drawing pad', hint: 'Pick a colour and draw anything you like.', speak: 'Pick a colour and draw anything you like!', el: <DrawingPad /> },
  'music-keys': { title: 'Music keys', hint: 'Tap the colours to play notes, or press keys 1 to 8. Try a song!', speak: 'Tap the colours to play music. Try playing a song!', el: <MusicKeys /> },
  'sight-words': { title: 'Sight-word flashcards', hint: 'Tap the word to hear it. Then try Listen & find.', speak: 'Look at the word and say it out loud. Tap it to hear it.', el: <SightWords /> },
  'add-apples': { title: 'Add with apples', hint: 'Count the red and green apples together, then pick the answer.', speak: 'Count all the apples together, then tap the answer.', el: <AddApples /> },
  'coin-counter': { title: 'Coin counter', hint: 'Add up the coins and pick how much money it is.', speak: 'Add up all the coins. How much money is it?', el: <CoinCounter /> },
  colouring: { title: 'Colouring pages', hint: 'Pick a colour, then tap a part of the picture to fill it.', speak: 'Pick a colour, then tap the picture to colour it in.', el: <Colouring /> },
  animals: { title: 'Animal sounds', hint: 'Tap an animal to hear its sound and where it lives.', speak: 'Tap an animal to hear what it says and where it lives.', el: <Animals /> },
  'spell-picture': { title: 'Spell the picture', hint: 'Tap the letters in order to spell the word.', speak: 'Look at the picture and spell the word by tapping the letters.', el: <SpellPicture /> },
  'rhyme-match': { title: 'Rhyme match', hint: 'Find the word that sounds the same at the end.', speak: 'Find the word that rhymes.', el: <RhymeMatch /> },
  'story-maker': { title: 'Story maker', hint: 'Pick a hero, a place and a problem, then make your story.', speak: 'Pick a hero, a place, and what happens. Then press make my story.', el: <StoryMaker /> },
  'case-match': { title: 'Big & little letters', hint: 'Match each letter with its partner.', speak: 'Find the matching letter.', el: <CaseMatch /> },
  'take-away': { title: 'Take-away birds', hint: 'Some birds fly away. How many are left?', speak: 'Some birds fly away. Count how many are left.', el: <TakeAway /> },
  'times-tables': { title: 'Times-table spinner', hint: 'Pick a table and count the rows of dots.', speak: 'Pick a times table and find the answer.', el: <TimesTables /> },
  'shape-sorter': { title: 'Shape sorter', hint: 'Find the shape Hoppy asks for.', speak: 'Listen and find the right shape.', el: <ShapeSorter /> },
  planets: { title: 'Planet explorer', hint: 'Tap a planet to visit it, then try the quiz.', speak: 'Tap a planet to learn about it.', el: <Planets /> },
  weather: { title: 'Weather dress-up', hint: 'Look at the weather and pick what to wear.', speak: 'Look at the weather. What should you wear?', el: <Weather /> },
  'body-parts': { title: 'Body parts', hint: 'Find the body part Hoppy names.', speak: 'Listen and find the body part.', el: <BodyParts /> },
  'plant-growth': { title: 'Plant growth', hint: 'Tap the pictures in the order a plant grows.', speak: 'How does a plant grow? Tap the pictures in order.', el: <PlantGrowth /> },
  'sticker-scene': { title: 'Sticker scene', hint: 'Pick a sticker and tap the scene to place it.', speak: 'Pick a sticker and tap the picture to stick it on.', el: <StickerScene /> },
  patterns: { title: 'Pattern maker', hint: 'Look at the pattern and pick what comes next.', speak: 'What comes next in the pattern?', el: <Patterns /> },
  'drum-pad': { title: 'Drum pad', hint: 'Tap the pads to make a beat, or play along with a loop.', speak: 'Tap the drums to make music!', el: <DrumPad /> },
  'copy-tune': { title: 'Copy the tune', hint: 'Listen to the notes, then tap them in the same order.', speak: 'Listen to the tune, then copy it.', el: <CopyTune /> },
  jigsaw: { title: 'Jigsaw', hint: 'Tap two pieces to swap them until the picture is whole.', speak: 'Swap the pieces to fix the picture.', el: <Jigsaw /> },
  feelings: { title: 'Feelings faces', hint: 'Look at the face and pick the feeling.', speak: 'How does this face feel?', el: <Feelings /> },
  'memory-match': { title: 'Memory match', hint: 'Flip two cards at a time and find all the pairs.', speak: 'Flip two cards. If they match, they stay open. Find all the pairs!', el: <MemoryMatch /> },
};

export default function ToolView({ id }: { id: string }) {
  const v = views[id];
  if (!v) return null;
  return <ToolShell title={v.title} hint={v.hint} speak={v.speak}>{v.el}</ToolShell>;
}
