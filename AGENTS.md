# AGENTS.md

Curated prompt data for AI music generators, aimed at DJs.

- Edit `data/genres.json`, `data/types.json` or `data/tested.json`, then run `node scripts/build.js`. Never edit `data/prompts.json`, `prompts/*.md` or the generated README blocks by hand.
- `node test/run.js` validates the data; CI also runs `node scripts/build.js --check`.
- Facts (BPM ranges, keys) must match the linked hablamusic.com genre guide. Tested prompts need a real audio URL and measured values.
- No artist names, no copyrighted lyrics. Author is HablaMusic; no personal names.
