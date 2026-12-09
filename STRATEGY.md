# Strategy — Scene-Locked: The Milo Animation Formula

The judge scores clarity and repeatability, character lock, sound design and
visual quality, so the entry is written as a working formula rather than an
essay about one. Every creative choice is pinned to a concrete, reusable
artefact:

- **Character lock** comes from a single reference sheet plus a fixed seed,
  and from pasting one verbatim description block into every prompt instead of
  re-describing Milo from memory — drift usually creeps in through paraphrase,
  so the formula forbids it.
- **Sound design** is one named voice pack (rain bed level, solo piano, a
  single meow sample reused unchanged) with an explicit rule against adding
  new instruments per scene, which keeps the audio identity stable.
- **Visual quality** is locked with exact settings — aspect ratio, frame
  rate, one LUT, one lighting description — and by rendering all scenes in a
  single batch so nothing is re-rolled under different conditions.
- **Repeatability** is proven by applying the formula to all three published
  scenes, each expressed as the locked block plus one short scene-specific
  clause,
  and by the carry rule: each scene's last frame becomes the next scene's
  first-frame reference, and a drifting frame triggers regeneration of that
  scene only, never the whole set.
