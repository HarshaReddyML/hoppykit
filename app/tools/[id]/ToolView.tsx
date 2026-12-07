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
  'memory-match': { title: 'Memory match', hint: 'Flip two cards at a time and find all the pairs.', speak: 'Flip two cards. If they match, they stay open. Find all the pairs!', el: <MemoryMatch /> },
};

export default function ToolView({ id }: { id: string }) {
  const v = views[id];
  if (!v) return null;
  return <ToolShell title={v.title} hint={v.hint} speak={v.speak}>{v.el}</ToolShell>;
}
