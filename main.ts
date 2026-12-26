// Houseplant excuse entry — CAP 200, target 140-198, one sentence.
// Candidate pool: 10 drafted excuses covering vague watering notes,
// well-meaning neighbours, closed blinds, cold tap water, hallway light,
// moved pots, prosecco dregs, and elegant dried-arrangement resignation.
// Scored pairwise on specificity, twist, numbers, scene, memorability, voice.
// Runner-up #1 had eleven days + blinds but a weaker "watered once" beat.
// Runner-up #9 had a sharp prosecco/Thursday kicker but squandered the
// plant's dignified grievance on a party detail instead of sunlight.
// Runner-up #6 was the most dignified voice yet lacked watering instructions.
// Winner #10 wins because the neighbour actually obeys, so the betrayal is
// the owner's vague note and the unopened blinds — wounded, almost reasonable.
// Beats: eleven days away -> "a splash on Thursday" -> she did -> no blinds
// -> dropped every leaf rather than be a damp sponge for the whole holiday.
// Revision pass: cut "looking like" to "as" for a colder, more dignified kicker.
// Petty, wounded, dignified plant voice; no names, no links, one sentence.
// Cap check: code-point length guard throws above CAP before any file write.
// Output contract: /output/entry.txt gets text + newline; log "n/CAP" and text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 200;
const text = "You were away eleven days and told the neighbour a splash on Thursday; she did, but nobody opened the blinds, so I dropped every leaf rather than spend your holiday as a damp sponge.";

const length = [...text].length;
if (length > CAP) {
  throw new Error(`Entry length ${length}/${CAP} exceeds CAP`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${length}/${CAP}`, text);
