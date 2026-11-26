#!/usr/bin/env node
// Builds data/prompts.json, prompts/<genre>.md and the generated blocks of README*.md from data/*.json.
// Zero dependencies. Run: node scripts/build.js   (CI runs it with --check and fails if anything is stale)
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (p) => JSON.parse(readFileSync(join(ROOT, p), "utf8"));
const genres = read("data/genres.json");
const types = read("data/types.json");
const tested = read("data/tested.json");
const check = process.argv.includes("--check");
const SITE = "https://hablamusic.com";
const utm = (path, medium = "readme") => `${SITE}${path}?utm_source=github&utm_medium=${medium}&utm_campaign=awesome-ai-dj-prompts`;

const CAM = { major: [8, 3, 10, 5, 12, 7, 2, 9, 4, 11, 6, 1], minor: [5, 12, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10] };
const PC = { C: 0, "C#": 1, Db: 1, D: 2, "D#": 3, Eb: 3, E: 4, F: 5, "F#": 6, Gb: 6, G: 7, "G#": 8, Ab: 8, A: 9, "A#": 10, Bb: 10, B: 11 };
export const camelot = (key) => { const [n, m] = key.split(" "); return `${CAM[m][PC[n]]}${m === "minor" ? "A" : "B"}`; };

const L = {
  en: { genre: "Genre", bpm: "BPM", keys: "Common keys", type: "Type", prompt: "Prompt", use: "Use", page: "Guide", mix: "Mixes with", feel: "feels half-time", tempo: "Tempo change", how: "How", from: "From", to: "To",
        prompted: "Prompt asked for", measured: "bpm-key-finder", reference: "essentia", listen: "Listen", direct: "1:1", half: "half/double time", genrePage: "genre page" },
  es: { genre: "Género", bpm: "BPM", keys: "Tonalidades comunes", type: "Tipo", prompt: "Prompt", use: "Uso", page: "Guía", mix: "Mezcla con", feel: "se siente a la mitad", tempo: "Cambio de tempo", how: "Cómo", from: "De", to: "A",
        prompted: "El prompt pidió", measured: "bpm-key-finder", reference: "essentia", listen: "Escuchar", direct: "1:1", half: "mitad/doble tiempo", genrePage: "página del género" },
  pt: { genre: "Gênero", bpm: "BPM", keys: "Tons comuns", type: "Tipo", prompt: "Prompt", use: "Uso", page: "Guia", mix: "Mixa com", feel: "soa em meio tempo", tempo: "Mudança de tempo", how: "Como", from: "De", to: "Para",
        prompted: "O prompt pediu", measured: "bpm-key-finder", reference: "essentia", listen: "Ouvir", direct: "1:1", half: "meio/dobro do tempo", genrePage: "página do gênero" },
};
const gname = (g, lang) => (lang === "es" ? g.name_es : lang === "pt" ? g.name_pt : g.name);
const tname = (t, lang) => (lang === "es" ? t.name_es : lang === "pt" ? t.name_pt : t.name);
const pageFor = (g, lang) => (lang === "pt" && g.id === "reggaeton" ? "/pt/genres/reggaeton" : lang === "en" && g.page_en ? g.page_en : g.page);

// 1. Prompts: every genre x every type, at the middle of the genre's tempo range, in its first common key.
const prompts = [];
for (const g of genres) {
  const bpm = Math.round((g.bpm[0] + g.bpm[1]) / 2);
  const key = g.keys[0];
  for (const t of types) {
    const text = t.template.replace("{genre}", g.name.toLowerCase()).replace("{bpm}", bpm).replace("{key}", key).replace("{sound}", g.sound).replace("{drums}", g.drums);
    prompts.push({ id: `${g.id}/${t.id}`, genre: g.id, type: t.id, bpm, key: t.id === "drum-tool" ? null : key, camelot: t.id === "drum-tool" ? null : camelot(key), prompt: text, status: "written-for" });
  }
}

// 2. Genre bridges: pairs whose tempos meet within 6 % directly or at half/double time.
const mid = (g) => (g.bpm[0] + g.bpm[1]) / 2;
const bridges = [];
for (let i = 0; i < genres.length; i++) for (let j = i + 1; j < genres.length; j++) {
  const a = genres[i], b = genres[j];
  const opts = [{ r: mid(b) / mid(a), how: "direct" }, { r: (mid(b) / 2) / mid(a), how: "half" }, { r: (mid(b) * 2) / mid(a), how: "half" }];
  const best = opts.sort((x, y) => Math.abs(Math.log(x.r)) - Math.abs(Math.log(y.r)))[0];
  const pct = Math.round((best.r - 1) * 1000) / 10;
  if (Math.abs(pct) <= 6) bridges.push({ from: a.id, to: b.id, how: best.how, tempoChangePercent: pct });
}

const out = { _generated: "by scripts/build.js from data/genres.json and data/types.json; edit those, not this file", prompts, bridges };
const files = new Map();
files.set("data/prompts.json", JSON.stringify(out, null, 2) + "\n");

// 3. Markdown blocks.
function genreTable(lang) {
  const l = L[lang];
  const rows = genres.map((g) => `| [${gname(g, lang)}](prompts/${g.id}.md) | ${g.bpm[0]}-${g.bpm[1]}${g.half_time ? ` (${l.feel})` : ""} | ${g.keys.map((k) => `${k} (${camelot(k)})`).join(", ")} | [${l.genrePage}](${utm(pageFor(g, lang))}) |`);
  return [`| ${l.genre} | ${l.bpm} | ${l.keys} | ${l.page} |`, "|---|---|---|---|", ...rows].join("\n");
}
function sampleBlock(lang) {
  const l = L[lang];
  const pick = ["reggaeton/intro", "dembow/remix-bed", "cumbia/outro", "corridos-tumbados/remix-bed", "house/build-drop", "latin-trap/drum-tool"];
  return [`| ${l.genre} | ${l.type} | ${l.prompt} |`, "|---|---|---|", ...pick.map((id) => {
    const p = prompts.find((x) => x.id === id), g = genres.find((x) => x.id === p.genre), t = types.find((x) => x.id === p.type);
    return `| ${gname(g, lang)} | ${tname(t, lang)} | \`${p.prompt}\` |`;
  })].join("\n");
}
function bridgeTable(lang) {
  const l = L[lang];
  const name = (id) => gname(genres.find((g) => g.id === id), lang);
  return [`| ${l.from} | ${l.to} | ${l.how} | ${l.tempo} |`, "|---|---|---|---|", ...bridges.map((b) => `| ${name(b.from)} | ${name(b.to)} | ${b.how === "direct" ? l.direct : l.half} | ${b.tempoChangePercent > 0 ? "+" : ""}${b.tempoChangePercent}% |`)].join("\n");
}
function testedTable(lang) {
  const l = L[lang];
  return [`| ${l.genre} | ${l.prompted} | ${l.measured} | ${l.reference} | ${l.listen} |`, "|---|---|---|---|---|", ...tested.map((t) =>
    `| ${t.genre} | ${t.prompt_bpm} BPM, ${t.prompt_key} | ${t.measured.bpm} BPM, ${t.measured.key} (${t.measured.camelot}) | ${t.reference.bpm} BPM, ${t.reference.key} | [mp3](${t.audio}) · [${l.page.toLowerCase()}](${utm(new URL(t.page).pathname)}) |`)].join("\n");
}
const testedStats = (() => {
  const bpmOk = tested.filter((t) => Math.abs(t.reference.bpm - t.prompt_bpm) <= 2).length;
  const keyOk = tested.filter((t) => t.reference.key === t.prompt_key).length;
  return { n: tested.length, bpmOk, keyOk };
})();
const STATS = { en: `${testedStats.bpmOk} of ${testedStats.n}`, es: `${testedStats.bpmOk} de ${testedStats.n}`, pt: `${testedStats.bpmOk} de ${testedStats.n}` };
const KSTATS = { en: `${testedStats.keyOk} of ${testedStats.n}`, es: `${testedStats.keyOk} de ${testedStats.n}`, pt: `${testedStats.keyOk} de ${testedStats.n}` };

for (const [lang, file] of [["en", "README.md"], ["es", "README.es.md"], ["pt", "README.pt-BR.md"]]) {
  const p = join(ROOT, file);
  if (!existsSync(p)) continue;
  let s = readFileSync(p, "utf8");
  const blocks = { GENRES: genreTable(lang), SAMPLES: sampleBlock(lang), BRIDGES: bridgeTable(lang), TESTED: testedTable(lang) };
  for (const [k, v] of Object.entries(blocks)) s = s.replace(new RegExp(`(<!-- ${k}:start -->)[\\s\\S]*?(<!-- ${k}:end -->)`), `$1\n${v}\n$2`);
  s = s.replace(/<!-- N_PROMPTS -->\d*/g, `<!-- N_PROMPTS -->${prompts.length}`).replace(/<!-- N_GENRES -->\d*/g, `<!-- N_GENRES -->${genres.length}`)
    .replace(/<!-- BPM_OK -->[^<]*<!-- \/ -->/g, `<!-- BPM_OK -->${STATS[lang]}<!-- / -->`).replace(/<!-- KEY_OK -->[^<]*<!-- \/ -->/g, `<!-- KEY_OK -->${KSTATS[lang]}<!-- / -->`);
  files.set(file, s);
}

// 4. One page per genre.
for (const g of genres) {
  const ps = prompts.filter((p) => p.genre === g.id);
  const tx = tested.filter((t) => new URL(t.page).pathname === g.page);
  const lines = [
    `# ${g.name} AI prompts for DJs`, "",
    `${g.name}: ${g.bpm[0]}-${g.bpm[1]} BPM${g.half_time ? " (written tempo; it feels half-time)" : ""}, common keys ${g.keys.map((k) => `${k} (${camelot(k)})`).join(", ")}. Sound words: ${g.sound}.`, "",
    `Genre guide with audio examples: ${utm(pageFor(g, "en"), "prompts")}`, "",
    "Change the BPM and key to match the track you are mixing with. Measure them with [bpm-key-finder](https://github.com/hablamusic/bpm-key-finder).", "",
    ...ps.flatMap((p) => { const t = types.find((x) => x.id === p.type); return [`## ${t.name}`, "", t.use, "", "```text", p.prompt, "```", ""]; }),
  ];
  if (tx.length) {
    lines.push("## Tested on HablaMusic (Lyria)", "", "These prompts were generated on hablamusic.com. Measured with bpm-key-finder and essentia.", "");
    for (const t of tx) lines.push(`- \`${t.prompt}\`  \n  measured: ${t.measured.bpm} BPM, ${t.measured.key} (bpm-key-finder) · ${t.reference.bpm} BPM, ${t.reference.key} (essentia) · [mp3](${t.audio})`);
    lines.push("");
  }
  lines.push("---", "", `Back to the [list](../README.md) · Made by [HablaMusic](${utm("/", "prompts")})`);
  files.set(`prompts/${g.id}.md`, lines.join("\n") + "\n");
}

let stale = 0;
for (const [rel, text] of files) {
  const p = join(ROOT, rel);
  const old = existsSync(p) ? readFileSync(p, "utf8") : null;
  if (old === text) continue;
  if (check) { console.error(`stale: ${rel}`); stale++; continue; }
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, text);
  console.log(`wrote ${rel}`);
}
if (check && stale) { console.error("run: node scripts/build.js"); process.exit(1); }
console.log(`${prompts.length} prompts, ${genres.length} genres, ${bridges.length} bridges, ${tested.length} tested`);
