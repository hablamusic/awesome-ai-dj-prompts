<div align="center">

<a href="https://hablamusic.github.io/awesome-ai-dj-prompts/"><img alt="AI DJ Prompts by HablaMusic: 60 prompts for DJ intros, outros and remix beds in 12 genres, 19 tested" src="assets/social-preview.jpg" width="1280" height="640"></a>

[![Awesome](https://img.shields.io/badge/awesome-list-fb5607?style=flat-square&labelColor=1a1d20)](#genres)
[![License: CC BY 4.0](https://img.shields.io/badge/license-CC_BY_4.0-fb5607?style=flat-square&labelColor=1a1d20)](LICENSE)
[![Prompts](https://img.shields.io/badge/prompts-60-fb5607?style=flat-square&labelColor=1a1d20)](data/prompts.json)
[![Made by HablaMusic](https://img.shields.io/badge/made_by-HablaMusic-fb5607?style=flat-square&labelColor=1a1d20)](https://hablamusic.com/learn/dj-mashup-prompts?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts)

**Text-to-music prompts that give DJs usable tools: intros to mix in, outros to mix out, instrumental remix beds for acapellas, drum loops and build-drops, with the BPM and Camelot key written in. Latin genres first.**

<a href="https://hablamusic.github.io/awesome-ai-dj-prompts/"><b>▶ Browse and copy prompts</b></a> · filter by genre and job, listen to tested results

[Genres](#genres) · [Examples](#examples) · [Prompt anatomy](#prompt-anatomy) · [Tested prompts](#tested-prompts-what-ai-models-actually-deliver) · [Genre bridges](#genre-bridges) · [FAQ](#faq)

</div>

English · [Español](README.es.md) · [Português (BR)](README.pt-BR.md)

# Awesome AI DJ Prompts: reggaeton, dembow, cumbia, corridos, house and more

A curated set of <!-- N_PROMPTS -->60 prompts for AI music generators (Google Lyria, Suno-class and other text-to-music models), organised as DJ tools across <!-- N_GENRES -->12 genres: reggaeton, Dominican dembow, cumbia, bachata, corridos tumbados, Latin trap, afrobeats, amapiano, house, techno, drum and bass and drift phonk. Every prompt names the tempo and key so the result drops into a set, and every genre page links to a guide with audio examples. The data lives in JSON ([`data/`](data)), the Markdown is generated from it, and 19 real prompts are listed with what the model actually produced, measured with [bpm-key-finder](https://github.com/hablamusic/bpm-key-finder).

| **Built for the booth** | **Latin first** | **Honest about results** |
|:---|:---|:---|
| Five tool types per genre: DJ intro, DJ outro, remix bed, drum tool, build and drop. | Reggaeton, dembow, cumbia, bachata, corridos tumbados and Latin trap, with Spanish and Portuguese READMEs. | Written prompts are marked as such; tested ones show the measured BPM and key next to the requested ones. |

## Start here

1. **Open the [prompt browser](https://hablamusic.github.io/awesome-ai-dj-prompts/)**: filter by genre (reggaeton, dembow, cumbia, house…) and job (intro, outro, remix bed, drum tool, build-drop), then press *Copy*.
2. **Paste it into an AI music generator**, for example [HablaMusic](https://hablamusic.com/ai-music-generator?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts). Keep the BPM and key in the prompt.
3. **Check what you got** with the free [BPM and key finder](https://hablamusic.github.io/bpm-key-finder/) before you tag it: AI follows the tempo, rarely the key ([data below](#tested-prompts-what-ai-models-actually-deliver)).

Prefer files? Every genre has a Markdown page in [`prompts/`](prompts/) and all prompts are in [`data/prompts.json`](data/prompts.json).

## Genres

Tempo ranges and common keys come from the HablaMusic genre guides linked in each row.

<!-- GENRES:start -->
| Genre | BPM | Common keys | Guide |
|---|---|---|---|
| [Reggaeton](prompts/reggaeton.md) | 88-100 | A minor (8A), F minor (4A), G minor (6A) | [genre page](https://hablamusic.com/genres/reggaeton?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Dominican dembow](prompts/dembow.md) | 110-130 | D minor (7A), F minor (4A), A minor (8A) | [genre page](https://hablamusic.com/es/genres/dembow?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Cumbia](prompts/cumbia.md) | 85-105 | G major (9B), A minor (8A), E minor (9A) | [genre page](https://hablamusic.com/es/genres/cumbia?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Bachata](prompts/bachata.md) | 115-135 | E minor (9A), A minor (8A), D minor (7A) | [genre page](https://hablamusic.com/es/genres/bachata?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Corridos tumbados](prompts/corridos-tumbados.md) | 120-150 (feels half-time) | A minor (8A), E minor (9A), G major (9B) | [genre page](https://hablamusic.com/es/genres/corridos?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Latin trap](prompts/latin-trap.md) | 130-150 (feels half-time) | C minor (5A), F minor (4A), G minor (6A) | [genre page](https://hablamusic.com/es/genres/latin-trap?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Afrobeats](prompts/afrobeats.md) | 98-110 | F minor (4A), G major (9B) | [genre page](https://hablamusic.com/genres/afrobeats?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Amapiano](prompts/amapiano.md) | 110-115 | F minor (4A) | [genre page](https://hablamusic.com/genres/afrobeats?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [House](prompts/house.md) | 120-128 | A minor (8A) | [genre page](https://hablamusic.com/genres/electronic?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Techno](prompts/techno.md) | 126-140 | F minor (4A) | [genre page](https://hablamusic.com/genres/electronic?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Drum and bass](prompts/drum-and-bass.md) | 170-176 | G minor (6A) | [genre page](https://hablamusic.com/genres/electronic?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Drift phonk](prompts/phonk.md) | 130-150 | F minor (4A), G minor (6A), C minor (5A) | [genre page](https://hablamusic.com/genres/phonk?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
<!-- GENRES:end -->

## Examples

<!-- SAMPLES:start -->
| Genre | Type | Prompt |
|---|---|---|
| Reggaeton | DJ intro | `reggaeton, 94 BPM, A minor, DJ intro, instrumental, no vocals, starts with drums and percussion only, dembow drums, deep 808 bass, plucked synth, perreo percussion, bass and chords enter later, steady groove, clean mix` |
| Dominican dembow | Remix bed (instrumental for an acapella) | `dominican dembow instrumental, 120 BPM, D minor, remix beat, no vocals, fast dembow drums, dry snare, deep 808, sparse synth stabs, crowd shouts, simple chord loop that leaves room for a lead vocal, punchy and clean, steady tempo` |
| Cumbia | DJ outro | `cumbia, 95 BPM, G major, DJ outro, instrumental, no vocals, güiro, congas, accordion or keyboard organ lead, syncopated bass, melody fades out first, drums and bass keep a steady groove until the end, no tempo change` |
| Corridos tumbados | Remix bed (instrumental for an acapella) | `corridos tumbados instrumental, 135 BPM, A minor, remix beat, no vocals, 12-string requinto guitar, acoustic bass guitar (tololoche), trap hi-hats, soft 808, simple chord loop that leaves room for a lead vocal, punchy and clean, steady tempo` |
| House | Build and drop | `house, 124 BPM, A minor, energetic, rising build-up with snare roll and filter sweep, short silence, then a full drop, four-on-the-floor kick, offbeat open hats, piano stabs, deep bassline, festival energy, instrumental` |
| Latin trap | Drum tool | `latin trap percussion loop, 140 BPM, drums and percussion only, no melody, no bass, no vocals, trap kick, snare on beat 3, rolling triplet hi-hats, tight groove, DJ tool` |
<!-- SAMPLES:end -->

All <!-- N_PROMPTS -->60 prompts: [`data/prompts.json`](data/prompts.json) or one page per genre in [`prompts/`](prompts).

## Prompt anatomy

Text-to-music models weigh the start of a prompt most, so the order is fixed:

```text
genre, BPM, key, role (DJ intro / outro / remix beat), instrumental, no vocals, sound words, structure hint, mix words
```

1. **Genre first**, in plain words (`dominican dembow`, not a reference to an artist; most services refuse artist names).
2. **BPM and key** of the track you will mix with. Find them with [bpm-key-finder](https://github.com/hablamusic/bpm-key-finder) or the [online BPM and key finder](https://hablamusic.com/dj-tools/bpm-key-finder?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts).
3. **Role and `no vocals`**: DJ tools are instrumental unless you want a hook.
4. **Sound words** that define the genre: instruments and drum pattern, not adjectives.
5. **Structure hint** (`starts with drums only`, `melody fades out first`). Models follow these loosely; trim the result in your DAW or DJ software.

## Tested prompts: what AI models actually deliver

We generated these 19 prompts with Google Lyria on [hablamusic.com](https://hablamusic.com/?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) and measured the results with bpm-key-finder and, as a reference, the open-source [essentia](https://essentia.upf.edu/) library (EDM key profile).

- The model hit the requested tempo within 2 BPM in <!-- BPM_OK -->17 of 19<!-- / --> tracks (essentia).
- It landed on the requested key in <!-- KEY_OK -->0 of 19<!-- / --> tracks (essentia). **Ask for a BPM and trust it; ask for a key, then measure it before you mix.**

<!-- TESTED:start -->
| Genre | Prompt asked for | bpm-key-finder | essentia | Listen |
|---|---|---|---|---|
| bachata | 132 BPM, C minor | 130 BPM, F minor (4A) | 129.8 BPM, Bb minor | [mp3](https://hablamusic.com/examples/genres-bachata/1.mp3) · [guide](https://hablamusic.com/es/genres/bachata?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| bachata urbana | 124 BPM, A minor | 124 BPM, B minor (10A) | 124.1 BPM, A major | [mp3](https://hablamusic.com/examples/genres-bachata/2.mp3) · [guide](https://hablamusic.com/es/genres/bachata?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| bachata | 118 BPM, D minor | 119 BPM, B minor (10A) | 118.8 BPM, B minor | [mp3](https://hablamusic.com/examples/genres-bachata/3.mp3) · [guide](https://hablamusic.com/es/genres/bachata?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| corridos tumbados | 140 BPM, A minor | 140.4 BPM, A major (11B) | 139.8 BPM, A major | [mp3](https://hablamusic.com/examples/genres-corridos/1.mp3) · [guide](https://hablamusic.com/es/genres/corridos?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| corrido | 120 BPM, G major | 120 BPM, Eb major (5B) | 122.4 BPM, Eb major | [mp3](https://hablamusic.com/examples/genres-corridos/2.mp3) · [guide](https://hablamusic.com/es/genres/corridos?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| corridos tumbados | 132 BPM, E minor | 133 BPM, F# major (2B) | 132.2 BPM, B major | [mp3](https://hablamusic.com/examples/genres-corridos/3.mp3) · [guide](https://hablamusic.com/es/genres/corridos?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| cumbia | 92 BPM, G major | 92 BPM, C minor (5A) | 91.9 BPM, C minor | [mp3](https://hablamusic.com/examples/genres-cumbia/1.mp3) · [guide](https://hablamusic.com/es/genres/cumbia?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| cumbia sonidera | 96 BPM, A minor | 96 BPM, C minor (5A) | 96 BPM, C minor | [mp3](https://hablamusic.com/examples/genres-cumbia/2.mp3) · [guide](https://hablamusic.com/es/genres/cumbia?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| cumbia villera | 100 BPM, E minor | 100 BPM, A minor (8A) | 100 BPM, C major | [mp3](https://hablamusic.com/examples/genres-cumbia/3.mp3) · [guide](https://hablamusic.com/es/genres/cumbia?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| dembow | 118 BPM, D minor | 118 BPM, C major (8B) | 117.9 BPM, C minor | [mp3](https://hablamusic.com/examples/genres-dembow/1.mp3) · [guide](https://hablamusic.com/es/genres/dembow?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| dembow | 122 BPM, F minor | 122 BPM, G major (9B) | 122.2 BPM, G minor | [mp3](https://hablamusic.com/examples/genres-dembow/2.mp3) · [guide](https://hablamusic.com/es/genres/dembow?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| dembow | 115 BPM, A minor | 92 BPM, Bb minor (3A) | 114.9 BPM, C# major | [mp3](https://hablamusic.com/examples/genres-dembow/3.mp3) · [guide](https://hablamusic.com/es/genres/dembow?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| latin trap | 140 BPM, C minor | 140 BPM, E major (12B) | 140.1 BPM, A minor | [mp3](https://hablamusic.com/examples/genres-latin-trap/1.mp3) · [guide](https://hablamusic.com/es/genres/latin-trap?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| latin trap | 136 BPM, F minor | 135 BPM, B major (1B) | 134.9 BPM, B major | [mp3](https://hablamusic.com/examples/genres-latin-trap/2.mp3) · [guide](https://hablamusic.com/es/genres/latin-trap?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| latin trap | 145 BPM, G minor | 145 BPM, Ab major (4B) | 144.9 BPM, Eb major | [mp3](https://hablamusic.com/examples/genres-latin-trap/3.mp3) · [guide](https://hablamusic.com/es/genres/latin-trap?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| reggaeton | 94 BPM, A minor | 94 BPM, Bb minor (3A) | 93.9 BPM, Bb minor | [mp3](https://hablamusic.com/examples/genres-reggaeton/1.mp3) · [guide](https://hablamusic.com/es/genres/reggaeton?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| perreo | 96 BPM, F minor | 96 BPM, C major (8B) | 96 BPM, C major | [mp3](https://hablamusic.com/examples/genres-reggaeton/2.mp3) · [guide](https://hablamusic.com/es/genres/reggaeton?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| latin pop | 98 BPM, G minor | 98 BPM, C major (8B) | 98 BPM, C major | [mp3](https://hablamusic.com/examples/genres-reggaeton/3.mp3) · [guide](https://hablamusic.com/es/genres/reggaeton?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| reggaeton | 90 BPM, A minor | 90 BPM, A minor (8A) | 89.8 BPM, E minor | [mp3](https://hablamusic.com/examples/genres-reggaeton/4.mp3) · [guide](https://hablamusic.com/es/genres/reggaeton?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
<!-- TESTED:end -->

## Genre bridges

Genres whose usual tempos meet within 6 %, so you can blend from one to the other without a hard cut (prompt the bridge track at the tempo where they meet):

<!-- BRIDGES:start -->
| From | To | How | Tempo change |
|---|---|---|---|
| Reggaeton | Cumbia | 1:1 | +1.1% |
| Dominican dembow | Bachata | 1:1 | +4.2% |
| Dominican dembow | House | 1:1 | +3.3% |
| Bachata | House | 1:1 | -0.8% |
| Corridos tumbados | Latin trap | 1:1 | +3.7% |
| Corridos tumbados | Techno | 1:1 | -1.5% |
| Corridos tumbados | Drift phonk | 1:1 | +3.7% |
| Latin trap | Techno | 1:1 | -5% |
| Latin trap | Drift phonk | 1:1 | 0% |
| Techno | Drift phonk | 1:1 | +5.3% |
<!-- BRIDGES:end -->

For key compatibility between the two tracks, use [camelot-wheel](https://github.com/hablamusic/camelot-wheel): `camelot mix 96 8A 100 9A`.

## FAQ

**What is a good AI prompt for a DJ intro?**
Genre, BPM and key first, then `DJ intro, instrumental, no vocals, starts with drums and percussion only`, the genre's drum and bass words, and `bass and chords enter later, steady groove`. See the intro prompt on any [genre page](prompts).

**Can I make a remix of a song with AI?**
Split the vocal from the original (for example with the free in-browser [vocal remover](https://hablamusic.com/dj-tools/vocal-remover?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts)), measure its BPM and key, then generate a remix bed in another genre at the same BPM and key and lay the acapella on top. Only remix songs you have the rights to use. The full workflow is in [how to remix a song](https://hablamusic.com/learn/how-to-remix-a-song?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts).

**Do AI music models follow the BPM and key in the prompt?**
In our test, tempo yes (<!-- BPM_OK -->17 of 19<!-- / --> within 2 BPM), key almost never (<!-- KEY_OK -->0 of 19<!-- / -->). See [Tested prompts](#tested-prompts-what-ai-models-actually-deliver).

**Which tools do these prompts work with?**
They are plain text for any text-to-music model. The tested ones ran on Google Lyria through HablaMusic. Field names and limits differ per service, so keep prompts short and put the most important words first.

**What tempo is reggaeton, dembow or cumbia?**
Reggaeton 88-100 BPM, Dominican dembow 110-130, cumbia 85-105, bachata 115-135, corridos tumbados 120-150 (felt half-time), Latin trap 130-150. Details and audio: [Spanish genre guides](https://hablamusic.com/es/genres/reggaeton?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts).

## Contributing

Add a genre to `data/genres.json` or a tool type to `data/types.json`, run `node scripts/build.js`, and open a pull request. Tested prompts need the audio link and measured values. No artist names, no copyrighted lyrics. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Related

- [bpm-key-finder](https://github.com/hablamusic/bpm-key-finder) · [camelot-wheel](https://github.com/hablamusic/camelot-wheel) · [suno-latin-producer](https://github.com/hablamusic/suno-latin-producer): Suno prompts and lyrics checker
- Guides: [DJ mashup prompts](https://hablamusic.com/learn/dj-mashup-prompts?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) · [how to make a mashup](https://hablamusic.com/learn/how-to-make-a-mashup?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) · [how to start DJing](https://hablamusic.com/learn/how-to-start-djing?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts)

## License

Prompts, data and docs: CC BY 4.0 ([LICENSE](LICENSE)), credit "HablaMusic" with a link. Scripts: MIT ([LICENSE-CODE](LICENSE-CODE)). Which paths fall under which: see [NOTICE](NOTICE). Made by [HablaMusic](https://hablamusic.com/?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts), an AI music generator with free in-browser DJ tools in English, Spanish and Portuguese.

## Author

Built by **Vlad Yasinski**, AI growth consultant ([roimobi.com](https://www.roimobi.com/?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) · [LinkedIn](https://www.linkedin.com/in/vlad-yasinski-ua5er/)), as part of [HablaMusic](https://hablamusic.com/?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts). More free DJ tools: [github.com/hablamusic](https://github.com/hablamusic) · [hablamusic.github.io](https://hablamusic.github.io/).
