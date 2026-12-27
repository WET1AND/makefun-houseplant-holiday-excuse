// Houseplant2 — CAP 200, aim 60-150, ONE sentence excuse for dying on holiday.
// Candidate pool of 10: sticky-note care plan, out-of-office reply, "immortal"
// sitter briefing, "dried arrangement" rebrand, postcard instead of water,
// "the easy one" label, cactus schedule, "low maintenance" downgrade,
// "don't touch anything" note, and "practically immortal" belief.
// Pairwise ranking on freshness, sting, brevity, voice, and holiday cue.
// Runner-up #2 ("promoted me to dried arrangement") had the best absurd
// reversal but explained the rebrand, not the death, so it lost on brief.
// Runner-up #3 ("told the sitter I was practically immortal") was tight
// yet reused the sitter setup from the losing 11-days/blinds version.
// Runner-up #8 ("low maintenance" downgrade) shared the same root joke.
// Winner #1 wins on an utterly new cause of death: the owner's own label.
// Beats: not thirst -> being called "the easy one" -> a self-fulfilling
// death sentence delivered in one dignified, petty, absurd sentence.
// Revision pass: cut "while you were away", "described as", and the trailing
// "left to prove it" so the label lands alone, colder and much shorter.
// Plain JS with node:fs; code-point guard throws above CAP before any write.
// Output contract: /output/entry.txt gets text + newline; log "n/CAP" and text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 200;
const text = "I didn't die of thirst—I died of being called 'the easy one.'";

const length = [...text].length;
if (length > CAP) {
  throw new Error(`Entry length ${length}/${CAP} exceeds CAP`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${length}/${CAP}`, text);
