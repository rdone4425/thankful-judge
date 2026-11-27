// Thankful entry: one fixed text, written to /output/entry.txt.
// Deterministic: no clock, no environment, no randomness, no network.

import { mkdirSync, writeFileSync } from 'node:fs';

const TEXT =
  'The hallway is dark when you get in, but someone has left the lamp on. ' +
  'Not the big light \u2014 just the small one by the door, the one that says ' +
  "someone knew you'd be late and didn't want you to come home to the dark." +
  '\n\n' +
  "In the kitchen there's a bowl with a cloth over it. Still warm. " +
  'Nobody made a speech about it.' +
  '\n\n' +
  "It's just there. Waiting the way a chair waits when it's been pulled out " +
  "a little, for someone who hasn't sat down yet." +
  '\n\n' +
  "There's no hurry. The light isn't going anywhere.";

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', TEXT, 'utf8');
