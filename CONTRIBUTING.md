# Contributing

- **New genre**: add an entry to `data/genres.json` (tempo range, common keys, sound words, drum words, guide page), run `node scripts/build.js`.
- **New tool type**: add a template to `data/types.json`.
- **Tested prompt**: add it to `data/tested.json` with the audio URL, the model/service, and the BPM and key you measured (bpm-key-finder or another named tool).
- Prompts describe sound, never artists. Keep them under 400 characters.

Run `node test/run.js` and `node scripts/build.js --check` before opening a pull request.
