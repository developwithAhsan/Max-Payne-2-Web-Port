# Max Payne 2 Web Port

**[Play Max Payne 2 online](https://maxpayne2.net/) · [Open the standalone player](https://maxpayne2.net/embed) · [Player guide](https://maxpayne2.net/guide/)**

This repository brings together the WebAssembly port source, browser runtime and a responsive embed for [MaxPayne2.net](https://maxpayne2.net/). The hosted player runs the single-player campaign of *Max Payne 2: The Fall of Max Payne* in a compatible browser.

If you want to play, open the hosted version. This source snapshot contains no commercial game files or prebuilt game binary.

## Start playing

| What you want to do | Where to go |
| --- | --- |
| Check your PC, phone or Chromebook before loading | [Device requirements](https://maxpayne2.net/guide/#devices) |
| Find the keyboard, mouse, gamepad or touch controls | [Controls and Bullet Time](https://maxpayne2.net/guide/#controls) |
| Continue a chapter on the same browser profile | [Browser saves](https://maxpayne2.net/guide/#saves) |
| Investigate a paused download or graphics warning | [Loading help](https://maxpayne2.net/loading-fix/) |
| Identify a chapter by location | [Missions and chapter index](https://maxpayne2.net/missions/) |
| Compare simulated launch results | [Browser compatibility tests](https://maxpayne2.net/device-tests/) |
| Follow the path from the graphics probe to browser saves | [How the player works](https://maxpayne2.net/how-it-works/) |
| Report a problem with the hosted player | [Contact Ahsan](https://maxpayne2.net/contact/) |

## Embed the player

The [player URL](https://maxpayne2.net/embed) opens the game area without the homepage article or footer. For an isolated HTTPS host, use this responsive iframe.

```html
<iframe
  src="https://maxpayne2.net/embed"
  title="Max Payne 2 on MaxPayne2.net"
  loading="lazy"
  allow="cross-origin-isolated; fullscreen; gamepad; autoplay"
  allowfullscreen
  style="display:block;width:100%;aspect-ratio:16/9;min-height:320px;border:0;background:#090a0c">
</iframe>
```

WebAssembly threads require cross-origin isolation. If your site cannot provide it, use a direct link to [open the player in its own tab](https://maxpayne2.net/embed). The [standalone example](web/embed.html) checks the host before creating an iframe and keeps that link available.

[Integration guide](docs/embedding.md) · [Embed setup on MaxPayne2.net](https://maxpayne2.net/guide/#embed-setup)

## Explore the source

| Component | Start here |
| --- | --- |
| Native compatibility layer | [Host runtime](host/) and [graphics notes](docs/gpu.md) |
| WebAssembly port tooling | [Recompilation tools](tools/recomp/) and [technical notes](docs/web.md) |
| Browser rendering | [WebGPU](web/gpu.js) and [WebGL 2 fallback](web/webgpu_gl.js) |
| Player input | [Keyboard and mouse](web/input.js), [touch](web/touch.js) and [gamepad](web/gamepad.js) |
| Browser storage | [Save handling](web/saves.js) |
| Integration checks | [Embed tests](tests/embed.test.mjs) |

The [runtime shell](web/index.html) expects external build products. For an integration that uses the hosted version directly, start with [web/embed.html](web/embed.html). Run the following command with Node.js 20 or newer to test its fallback and frame configuration without downloading the game.

```sh
node --test tests/embed.test.mjs
```

## Provenance and credits

This edition is maintained by [Ahsan](https://muhammad-ahsan.pages.dev/) for [MaxPayne2.net](https://maxpayne2.net/about/). The browser port comes from [Angel Miranda (Caliko06) and contributors](https://github.com/Caliko06/max-payne-2-browser/tree/3fea11a10310261da0e293b8196b0455b173d2c6). See the [source inventory](docs/source.md) for the exact scope of this snapshot.

The port code carries the [MIT license](LICENSE) and [third-party notices](host/NOTICE). Remedy Entertainment developed the original game and Rockstar Games published it. This independent project has no official endorsement. Game content and trademarks remain with their respective owners.

[Privacy](https://maxpayne2.net/privacy-policy/) · [Terms](https://maxpayne2.net/terms-of-service/) · [Copyright inquiries](https://maxpayne2.net/dmca/)
