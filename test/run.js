// Data checks: node test/run.js
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const read = (p) => JSON.parse(readFileSync(new URL(`../${p}`, import.meta.url), "utf8"));
const genres = read("data/genres.json"), types = read("data/types.json"), tested = read("data/tested.json"), built = read("data/prompts.json");
const KEY = /^(C|C#|Db|D|D#|Eb|E|F|F#|Gb|G|G#|Ab|A|A#|Bb|B) (major|minor)$/;
let n = 0;
for (const g of genres) {
  assert.ok(g.id && g.name && g.name_es && g.name_pt, `names ${g.id}`);
  assert.ok(g.bpm[0] >= 60 && g.bpm[1] <= 200 && g.bpm[0] < g.bpm[1], `bpm ${g.id}`);
  for (const k of g.keys) assert.match(k, KEY, `${g.id} key ${k}`);
  assert.match(g.page, /^\/(es\/|pt\/)?genres\//, `page ${g.id}`);
  n++;
}
for (const t of types) { for (const f of ["{genre}", "{bpm}"]) assert.ok(t.template.includes(f), `${t.id} ${f}`); n++; }
assert.equal(built.prompts.length, genres.length * types.length, "run node scripts/build.js");
for (const p of built.prompts) { assert.ok(!/\{\w+\}/.test(p.prompt), `unfilled ${p.id}`); assert.ok(p.prompt.length < 400, `long ${p.id}`); assert.ok(!/in the style of|sounds like/i.test(p.prompt), `artist ${p.id}`); n++; }
for (const t of tested) { assert.match(t.audio, /^https:\/\/hablamusic\.com\/examples\//); assert.ok(t.measured && t.reference, t.audio); assert.match(t.prompt_key, KEY); n++; }
console.log(`${n} checks passed`);
