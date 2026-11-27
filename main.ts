// Thankful entry: one fixed text, written to /output/entry.txt.
// Deterministic: no clock, no environment, no randomness, no network.
// The text is kept as one paragraph per array entry, joined with blank
// lines, so each paragraph can be read and revised on its own.

import { mkdirSync, writeFileSync } from 'node:fs';

const PARAGRAPHS = [
  'The hallway is dark when you get in, but someone has left the lamp on. ' +
    'Not the big light \u2014 just the small one by the door, left on by ' +
    "someone who knew you'd be late and didn't want you to come home to the dark.",
  "In the kitchen there's a bowl with a cloth over it. Still warm. " +
    'Nobody made a speech about it.',
  "It's just there. Waiting the way a chair waits when it's been pulled out " +
    "a little, for someone who hasn't sat down yet.",
  "There's no hurry. The light isn't going anywhere.",
];

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', PARAGRAPHS.join('\n\n'), 'utf8');
