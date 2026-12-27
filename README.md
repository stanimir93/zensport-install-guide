# ZenSport install guide

How to put the [ZenSport](https://zensport.ro) icon on a phone's home screen, so it opens like an app. For iPhone and Android, in English and Romanian.

- **[The website](https://stanimir93.github.io/zensport-install-guide/)** asks which phone you have, then shows how: as a **video** or as **slides**, with a big switch between them. It opens in the visitor's language, or go straight to [English](https://stanimir93.github.io/zensport-install-guide/en/) or [Romanian](https://stanimir93.github.io/zensport-install-guide/ro/).
- Links can skip the question: `/ro/#android` is the video, `/ro/#android-1` is the first slide.

The phone screens are drawn, not recorded. Button names follow Apple's iPhone User Guide (iOS 27) and Chrome for Android's own texts; the captions name the older buttons too.

## Changing something

When a button is renamed, edit the captions in `guide.js` and the spoken lines in `tools/narration.json`, then:

```sh
python tools/narrate.py      # pip install supertonic
node tools/render.cjs        # npm install playwright-core, plus ffmpeg; see the notes in the file
```

Run `python tools/stamp.py` before committing, so visitors never get an old saved script with a new page.

`player.html?os=ios&lang=ro` plays the whole animation in a browser without rendering.

## Credits

- The voice is computer-generated, with [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) (OpenRAIL-M licence).
- Fonts: Inter and Barlow Condensed, SIL Open Font License (see `assets/`).
- The ZenSport name, logo and screenshots belong to ZenSport.
