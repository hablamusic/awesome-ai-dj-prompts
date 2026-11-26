<div align="center">

<a href="https://hablamusic.github.io/awesome-ai-dj-prompts/es/"><img alt="Prompts de IA para DJ de HablaMusic: 60 prompts para intros, outros y bases de remix en 12 géneros, 19 probados" src="assets/social-preview.jpg" width="1280" height="640"></a>

[![Licencia: CC BY 4.0](https://img.shields.io/badge/licencia-CC_BY_4.0-fb5607?style=flat-square&labelColor=1a1d20)](LICENSE)
[![Prompts](https://img.shields.io/badge/prompts-60-fb5607?style=flat-square&labelColor=1a1d20)](data/prompts.json)
[![Hecho por HablaMusic](https://img.shields.io/badge/hecho_por-HablaMusic-fb5607?style=flat-square&labelColor=1a1d20)](https://hablamusic.com/es/learn/dj-mashup-prompts?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts)

**Prompts de texto a música que le dan al DJ herramientas útiles: intros para entrar, outros para salir, bases instrumentales para acapellas, loops de percusión y subidas con drop, con el BPM y la tonalidad Camelot ya escritos. Primero los géneros latinos.**

<a href="https://hablamusic.github.io/awesome-ai-dj-prompts/es/"><b>▶ Busca y copia prompts</b></a> · filtra por género y uso, escucha los resultados probados

</div>

[English](README.md) · Español · [Português (BR)](README.pt-BR.md)

# Prompts de IA para DJ: reggaetón, dembow, cumbia, corridos, house y más

Una lista curada de <!-- N_PROMPTS -->60 prompts para generadores de música con IA (Google Lyria, modelos tipo Suno y otros modelos de texto a música), organizados como herramientas de DJ en <!-- N_GENRES -->12 géneros: reggaetón, dembow dominicano, cumbia, bachata, corridos tumbados, trap latino, afrobeats, amapiano, house, techno, drum and bass y phonk. Cada prompt indica tempo y tonalidad para que el resultado entre directo en tu set, y cada género enlaza a una guía con ejemplos de audio. Los datos están en JSON ([`data/`](data)), el Markdown se genera a partir de ellos, y 19 prompts reales aparecen con lo que el modelo produjo de verdad, medido con [bpm-key-finder](https://github.com/hablamusic/bpm-key-finder).

Los prompts están en inglés a propósito: los modelos de música los siguen mejor así. Si quieres voces en español, añade `Spanish-language vocals`.

## Empieza aquí

1. **Abre el [buscador de prompts](https://hablamusic.github.io/awesome-ai-dj-prompts/es/)**: filtra por género (reggaetón, dembow, cumbia, house…) y uso (intro, outro, base para remix, drum tool, build-drop) y pulsa *Copiar*.
2. **Pégalo en un generador de música con IA**, por ejemplo [HablaMusic](https://hablamusic.com/es/ai-music-generator?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts). Deja el BPM y la tonalidad en el prompt.
3. **Revisa lo que salió** con el [detector de BPM y tonalidad](https://hablamusic.github.io/bpm-key-finder/es/) gratis antes de etiquetarlo: la IA respeta el tempo y casi nunca la tonalidad.

¿Prefieres archivos? Cada género tiene su página Markdown en [`prompts/`](prompts/) y todos los prompts están en [`data/prompts.json`](data/prompts.json).

## Géneros

Los rangos de tempo y las tonalidades comunes vienen de las guías de género de HablaMusic enlazadas en cada fila.

<!-- GENRES:start -->
| Género | BPM | Tonalidades comunes | Guía |
|---|---|---|---|
| [Reggaetón](prompts/reggaeton.md) | 88-100 | A minor (8A), F minor (4A), G minor (6A) | [página del género](https://hablamusic.com/es/genres/reggaeton?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Dembow dominicano](prompts/dembow.md) | 110-130 | D minor (7A), F minor (4A), A minor (8A) | [página del género](https://hablamusic.com/es/genres/dembow?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Cumbia](prompts/cumbia.md) | 85-105 | G major (9B), A minor (8A), E minor (9A) | [página del género](https://hablamusic.com/es/genres/cumbia?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Bachata](prompts/bachata.md) | 115-135 | E minor (9A), A minor (8A), D minor (7A) | [página del género](https://hablamusic.com/es/genres/bachata?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Corridos tumbados](prompts/corridos-tumbados.md) | 120-150 (se siente a la mitad) | A minor (8A), E minor (9A), G major (9B) | [página del género](https://hablamusic.com/es/genres/corridos?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Trap latino](prompts/latin-trap.md) | 130-150 (se siente a la mitad) | C minor (5A), F minor (4A), G minor (6A) | [página del género](https://hablamusic.com/es/genres/latin-trap?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Afrobeats](prompts/afrobeats.md) | 98-110 | F minor (4A), G major (9B) | [página del género](https://hablamusic.com/genres/afrobeats?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Amapiano](prompts/amapiano.md) | 110-115 | F minor (4A) | [página del género](https://hablamusic.com/genres/afrobeats?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [House](prompts/house.md) | 120-128 | A minor (8A) | [página del género](https://hablamusic.com/genres/electronic?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Techno](prompts/techno.md) | 126-140 | F minor (4A) | [página del género](https://hablamusic.com/genres/electronic?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Drum and bass](prompts/drum-and-bass.md) | 170-176 | G minor (6A) | [página del género](https://hablamusic.com/genres/electronic?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| [Phonk](prompts/phonk.md) | 130-150 | F minor (4A), G minor (6A), C minor (5A) | [página del género](https://hablamusic.com/genres/phonk?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
<!-- GENRES:end -->

## Ejemplos

<!-- SAMPLES:start -->
| Género | Tipo | Prompt |
|---|---|---|
| Reggaetón | Intro para DJ | `reggaeton, 94 BPM, A minor, DJ intro, instrumental, no vocals, starts with drums and percussion only, dembow drums, deep 808 bass, plucked synth, perreo percussion, bass and chords enter later, steady groove, clean mix` |
| Dembow dominicano | Base para remix (instrumental para un acapella) | `dominican dembow instrumental, 120 BPM, D minor, remix beat, no vocals, fast dembow drums, dry snare, deep 808, sparse synth stabs, crowd shouts, simple chord loop that leaves room for a lead vocal, punchy and clean, steady tempo` |
| Cumbia | Outro para DJ | `cumbia, 95 BPM, G major, DJ outro, instrumental, no vocals, güiro, congas, accordion or keyboard organ lead, syncopated bass, melody fades out first, drums and bass keep a steady groove until the end, no tempo change` |
| Corridos tumbados | Base para remix (instrumental para un acapella) | `corridos tumbados instrumental, 135 BPM, A minor, remix beat, no vocals, 12-string requinto guitar, acoustic bass guitar (tololoche), trap hi-hats, soft 808, simple chord loop that leaves room for a lead vocal, punchy and clean, steady tempo` |
| House | Subida y drop | `house, 124 BPM, A minor, energetic, rising build-up with snare roll and filter sweep, short silence, then a full drop, four-on-the-floor kick, offbeat open hats, piano stabs, deep bassline, festival energy, instrumental` |
| Trap latino | Herramienta de percusión | `latin trap percussion loop, 140 BPM, drums and percussion only, no melody, no bass, no vocals, trap kick, snare on beat 3, rolling triplet hi-hats, tight groove, DJ tool` |
<!-- SAMPLES:end -->

Los <!-- N_PROMPTS -->60 prompts: [`data/prompts.json`](data/prompts.json) o una página por género en [`prompts/`](prompts).

## Anatomía del prompt

Los modelos de texto a música dan más peso al inicio del prompt, así que el orden es fijo:

```text
género, BPM, tonalidad, función (DJ intro / outro / remix beat), instrumental, no vocals, sonidos, pista de estructura, palabras de mezcla
```

1. **Primero el género**, en palabras simples (`dominican dembow`, sin nombres de artistas; la mayoría de los servicios los rechaza).
2. **BPM y tonalidad** del tema con el que vas a mezclar. Encuéntralos con [bpm-key-finder](https://github.com/hablamusic/bpm-key-finder) o con el [detector de BPM y tonalidad online](https://hablamusic.com/es/dj-tools/bpm-key-finder?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts).
3. **Función y `no vocals`**: las herramientas de DJ son instrumentales salvo que quieras un gancho.
4. **Sonidos** que definen el género: instrumentos y patrón de batería, no adjetivos.
5. **Pista de estructura** (`starts with drums only`, `melody fades out first`). Los modelos la siguen a medias; recorta el resultado en tu DAW o software de DJ.

## Prompts probados: lo que la IA entrega de verdad

Generamos estos 19 prompts con Google Lyria en [hablamusic.com](https://hablamusic.com/es?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) y medimos el resultado con bpm-key-finder y, como referencia, con la librería open source [essentia](https://essentia.upf.edu/) (perfil de tonalidad EDM).

- El modelo clavó el tempo pedido, con un margen de 2 BPM, en <!-- BPM_OK -->17 de 19<!-- / --> temas (essentia).
- Llegó a la tonalidad pedida en <!-- KEY_OK -->0 de 19<!-- / --> temas (essentia). **Pide un BPM y confía en él; pide una tonalidad y mídela antes de mezclar.**

<!-- TESTED:start -->
| Género | El prompt pidió | bpm-key-finder | essentia | Escuchar |
|---|---|---|---|---|
| bachata | 132 BPM, C minor | 130 BPM, F minor (4A) | 129.8 BPM, Bb minor | [mp3](https://hablamusic.com/examples/genres-bachata/1.mp3) · [guía](https://hablamusic.com/es/genres/bachata?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| bachata urbana | 124 BPM, A minor | 124 BPM, B minor (10A) | 124.1 BPM, A major | [mp3](https://hablamusic.com/examples/genres-bachata/2.mp3) · [guía](https://hablamusic.com/es/genres/bachata?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| bachata | 118 BPM, D minor | 119 BPM, B minor (10A) | 118.8 BPM, B minor | [mp3](https://hablamusic.com/examples/genres-bachata/3.mp3) · [guía](https://hablamusic.com/es/genres/bachata?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| corridos tumbados | 140 BPM, A minor | 140.4 BPM, A major (11B) | 139.8 BPM, A major | [mp3](https://hablamusic.com/examples/genres-corridos/1.mp3) · [guía](https://hablamusic.com/es/genres/corridos?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| corrido | 120 BPM, G major | 120 BPM, Eb major (5B) | 122.4 BPM, Eb major | [mp3](https://hablamusic.com/examples/genres-corridos/2.mp3) · [guía](https://hablamusic.com/es/genres/corridos?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| corridos tumbados | 132 BPM, E minor | 133 BPM, F# major (2B) | 132.2 BPM, B major | [mp3](https://hablamusic.com/examples/genres-corridos/3.mp3) · [guía](https://hablamusic.com/es/genres/corridos?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| cumbia | 92 BPM, G major | 92 BPM, C minor (5A) | 91.9 BPM, C minor | [mp3](https://hablamusic.com/examples/genres-cumbia/1.mp3) · [guía](https://hablamusic.com/es/genres/cumbia?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| cumbia sonidera | 96 BPM, A minor | 96 BPM, C minor (5A) | 96 BPM, C minor | [mp3](https://hablamusic.com/examples/genres-cumbia/2.mp3) · [guía](https://hablamusic.com/es/genres/cumbia?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| cumbia villera | 100 BPM, E minor | 100 BPM, A minor (8A) | 100 BPM, C major | [mp3](https://hablamusic.com/examples/genres-cumbia/3.mp3) · [guía](https://hablamusic.com/es/genres/cumbia?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| dembow | 118 BPM, D minor | 118 BPM, C major (8B) | 117.9 BPM, C minor | [mp3](https://hablamusic.com/examples/genres-dembow/1.mp3) · [guía](https://hablamusic.com/es/genres/dembow?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| dembow | 122 BPM, F minor | 122 BPM, G major (9B) | 122.2 BPM, G minor | [mp3](https://hablamusic.com/examples/genres-dembow/2.mp3) · [guía](https://hablamusic.com/es/genres/dembow?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| dembow | 115 BPM, A minor | 92 BPM, Bb minor (3A) | 114.9 BPM, C# major | [mp3](https://hablamusic.com/examples/genres-dembow/3.mp3) · [guía](https://hablamusic.com/es/genres/dembow?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| latin trap | 140 BPM, C minor | 140 BPM, E major (12B) | 140.1 BPM, A minor | [mp3](https://hablamusic.com/examples/genres-latin-trap/1.mp3) · [guía](https://hablamusic.com/es/genres/latin-trap?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| latin trap | 136 BPM, F minor | 135 BPM, B major (1B) | 134.9 BPM, B major | [mp3](https://hablamusic.com/examples/genres-latin-trap/2.mp3) · [guía](https://hablamusic.com/es/genres/latin-trap?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| latin trap | 145 BPM, G minor | 145 BPM, Ab major (4B) | 144.9 BPM, Eb major | [mp3](https://hablamusic.com/examples/genres-latin-trap/3.mp3) · [guía](https://hablamusic.com/es/genres/latin-trap?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| reggaeton | 94 BPM, A minor | 94 BPM, Bb minor (3A) | 93.9 BPM, Bb minor | [mp3](https://hablamusic.com/examples/genres-reggaeton/1.mp3) · [guía](https://hablamusic.com/es/genres/reggaeton?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| perreo | 96 BPM, F minor | 96 BPM, C major (8B) | 96 BPM, C major | [mp3](https://hablamusic.com/examples/genres-reggaeton/2.mp3) · [guía](https://hablamusic.com/es/genres/reggaeton?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| latin pop | 98 BPM, G minor | 98 BPM, C major (8B) | 98 BPM, C major | [mp3](https://hablamusic.com/examples/genres-reggaeton/3.mp3) · [guía](https://hablamusic.com/es/genres/reggaeton?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
| reggaeton | 90 BPM, A minor | 90 BPM, A minor (8A) | 89.8 BPM, E minor | [mp3](https://hablamusic.com/examples/genres-reggaeton/4.mp3) · [guía](https://hablamusic.com/es/genres/reggaeton?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) |
<!-- TESTED:end -->

## Puentes entre géneros

Géneros cuyos tempos habituales se cruzan con menos de un 6 % de diferencia, para pasar de uno a otro sin corte brusco:

<!-- BRIDGES:start -->
| De | A | Cómo | Cambio de tempo |
|---|---|---|---|
| Reggaetón | Cumbia | 1:1 | +1.1% |
| Dembow dominicano | Bachata | 1:1 | +4.2% |
| Dembow dominicano | House | 1:1 | +3.3% |
| Bachata | House | 1:1 | -0.8% |
| Corridos tumbados | Trap latino | 1:1 | +3.7% |
| Corridos tumbados | Techno | 1:1 | -1.5% |
| Corridos tumbados | Phonk | 1:1 | +3.7% |
| Trap latino | Techno | 1:1 | -5% |
| Trap latino | Phonk | 1:1 | 0% |
| Techno | Phonk | 1:1 | +5.3% |
<!-- BRIDGES:end -->

Para comprobar si las tonalidades de los dos temas combinan, usa [camelot-wheel](https://github.com/hablamusic/camelot-wheel): `camelot mix 96 8A 100 9A`.

## Preguntas frecuentes

**¿Cuál es un buen prompt de IA para una intro de DJ?**
Género, BPM y tonalidad primero, luego `DJ intro, instrumental, no vocals, starts with drums and percussion only`, los sonidos de batería y bajo del género y `bass and chords enter later, steady groove`. Mira la intro de cualquier [página de género](prompts).

**¿Puedo hacer un remix de una canción con IA?**
Separa la voz del original (por ejemplo con el [quitavoces gratis en el navegador](https://hablamusic.com/es/dj-tools/vocal-remover?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts)), mide su BPM y tonalidad, genera una base de remix en otro género con el mismo BPM y tonalidad y pon el acapella encima. Remezcla solo canciones que tengas derecho a usar. El proceso completo está en [cómo hacer un remix](https://hablamusic.com/es/learn/how-to-remix-a-song?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts).

**¿La IA respeta el BPM y la tonalidad del prompt?**
En nuestra prueba, el tempo sí (<!-- BPM_OK -->17 de 19<!-- / --> dentro de 2 BPM), la tonalidad casi nunca (<!-- KEY_OK -->0 de 19<!-- / -->).

**¿Qué BPM tiene el reggaetón, el dembow o la cumbia?**
Reggaetón 88-100 BPM, dembow dominicano 110-130, cumbia 85-105, bachata 115-135, corridos tumbados 120-150 (se sienten a la mitad), trap latino 130-150. Detalles y audio: [guía de reggaetón](https://hablamusic.com/es/genres/reggaeton?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts), [dembow](https://hablamusic.com/es/genres/dembow?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts), [cumbia](https://hablamusic.com/es/genres/cumbia?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts).

## Relacionado

- [bpm-key-finder](https://github.com/hablamusic/bpm-key-finder): detector de BPM y tonalidad · [camelot-wheel](https://github.com/hablamusic/camelot-wheel): rueda Camelot y mezcla armónica · [suno-latin-producer](https://github.com/hablamusic/suno-latin-producer): prompts para Suno y revisor de letras
- Guías: [prompts para mashups de DJ](https://hablamusic.com/es/learn/dj-mashup-prompts?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) · [cómo hacer un mashup](https://hablamusic.com/es/learn/how-to-make-a-mashup?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) · [cómo empezar a ser DJ](https://hablamusic.com/es/learn/how-to-start-djing?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts)

## Licencia

Prompts y datos: [CC BY 4.0](LICENSE) (menciona "HablaMusic" con un enlace). Scripts: MIT. Hecho por [HablaMusic](https://hablamusic.com/es?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts), generador de música con IA con herramientas de DJ gratis en el navegador, en español, inglés y portugués.

## Autor

Creado por **Vlad Yasinski**, consultor de crecimiento con IA ([roimobi.com](https://www.roimobi.com/?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts) · [LinkedIn](https://www.linkedin.com/in/vlad-yasinski-ua5er/)), como parte de [HablaMusic](https://hablamusic.com/es?utm_source=github&utm_medium=readme&utm_campaign=awesome-ai-dj-prompts). Más herramientas DJ gratis: [github.com/hablamusic](https://github.com/hablamusic) · [hablamusic.github.io](https://hablamusic.github.io/).
