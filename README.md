# ZenSport install guide

How to put the [ZenSport](https://zensport.ro) icon on a phone's home screen, so it opens like an app. For iPhone and Android, in English and Romanian.

**The guide lives at [portal.zensport.ro/install](https://portal.zensport.ro/install)** ([iPhone](https://portal.zensport.ro/install/iphone), [Android](https://portal.zensport.ro/install/android)). This project draws and narrates its videos and slides; its old web pages send people there.

The phone screens are drawn, not recorded. Button names follow Apple's iPhone User Guide (iOS 27) and Chrome for Android's own texts; the captions name the older buttons too.

## Changing something

When a button is renamed, edit the captions in `guide.js` and the spoken lines in `tools/narration.json`, then:

```sh
python tools/narrate.py      # pip install supertonic
node tools/render.cjs        # npm install playwright-core, plus ffmpeg; see the notes in the file
node tools/render-app.cjs <zensport>/frontend/public/media/install   # the lighter copies portal.zensport.ro serves
```

The words beside the videos on portal.zensport.ro are in ZenSport's `lang/{en,ro}/install.php`: change them together.

`player.html?os=ios&lang=ro` plays the whole animation in a browser without rendering.

## Credits

- The voice is computer-generated, with [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) (OpenRAIL-M licence).
- Fonts: Inter and Barlow Condensed, SIL Open Font License (see `assets/`).
- The ZenSport name, logo and screenshots belong to ZenSport.
