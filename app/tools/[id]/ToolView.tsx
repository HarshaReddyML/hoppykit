'use client';
import ToolShell from '@/components/ToolShell';
import Trace from '@/tools/Trace';
import Phonics from '@/tools/Phonics';
import CountIt from '@/tools/CountIt';
import ClockReader from '@/tools/ClockReader';
import DrawingPad from '@/tools/DrawingPad';
import MusicKeys from '@/tools/MusicKeys';
import MemoryMatch from '@/tools/MemoryMatch';

const views: Record<string, { title: string; hint: string; speak: string; el: React.ReactNode }> = {
  'letter-tracing': { title: 'Letter tracing', hint: 'Follow the dotted letter with your finger or mouse. Fill most of it to win a star.', speak: 'Trace the letter with your finger. Fill it in to win a star!', el: <Trace mode="letters" /> },
  'number-tracing': { title: 'Number tracing', hint: 'Follow the dotted number. Fill most of it to win a star.', speak: 'Trace the number with your finger. Fill it in to win a star!', el: <Trace mode="numbers" /> },
  phonics: { title: 'Phonics sound board', hint: 'Tap a letter to hear its sound. Then press Quiz me!', speak: 'Tap a letter to hear the sound it makes. When you are ready, press quiz me.', el: <Phonics /> },
  'count-it': { title: 'Count it!', hint: 'Count the pictures, then tap the right number.', speak: 'Count the pictures, then tap the right number.', el: <CountIt /> },
  'clock-reader': { title: 'Clock reader', hint: 'Look at the hands and pick the right time.', speak: 'Look at the clock. The short hand shows the hour, and the long hand shows the minutes. Pick the right time.', el: <ClockReader /> },
  'drawing-pad': { title: 'Drawing pad', hint: 'Pick a colour and draw anything you like.', speak: 'Pick a colour and draw anything you like!', el: <DrawingPad /> },
  'music-keys': { title: 'Music keys', hint: 'Tap the colours to play notes, or press keys 1 to 8. Try a song!', speak: 'Tap the colours to play music. Try playing a song!', el: <MusicKeys /> },
  'memory-match': { title: 'Memory match', hint: 'Flip two cards at a time and find all the pairs.', speak: 'Flip two cards. If they match, they stay open. Find all the pairs!', el: <MemoryMatch /> },
};

export default function ToolView({ id }: { id: string }) {
  const v = views[id];
  if (!v) return null;
  return <ToolShell title={v.title} hint={v.hint} speak={v.speak}>{v.el}</ToolShell>;
}
