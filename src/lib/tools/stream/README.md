# Stream tools

Browser apps for streamers: tier list, bingo, chat hotwords, spin wheel, tournament bracket, scene screens, and death counter. Chat is read only: Twitch anonymously over its public IRC WebSocket, or YouTube (and Twitch, if linked) through SimpleYTH with the streamer's SimpleYTH API key. Nothing is uploaded.

## How the pages are built

`src/pages/stream-tools/[tool].astro` renders one standalone document per tool at `/stream-tools/<id>/`. The tool pages (`src/data/tools/<id>.astro` with `src/components/tools/stream/StreamToolEmbed.astro`) embed that document in an iframe, and the same URL is what the stream window, OBS browser sources, and the download link use. That is why these documents carry no site chrome and inline their CSS, JavaScript, and logos: a downloaded copy has to work offline as a single file.

- `src/components/tools/stream/StreamToolHtml.astro` – the document shell (head, inline style and script, `noindex`).
- `src/components/tools/stream/KitToolApp.astro` – the shared app frame of the kit tools (top bar, stage, side panel, dialogs); `ChatCard.astro` and `LayoutCard.astro` are the shared side-panel cards.
- `src/components/tools/stream/<Tool>.astro` – the markup of one tool.
- `src/lib/tools/stream/brand.ts` – the logos and favicon from `public/` as data URIs.

## Sources in this folder

- `kit/` – the shared runtime of the kit tools: layout, stage scaling, DE/EN strings, chat (Twitch or SimpleYTH), stream window sync, branding.
- `<id>/config.js`, `logic.js`, `tool.css` – one kit tool. The scripts are not modules: `KitToolApp.astro` concatenates `config.js`, `kit/core.js`, and `logic.js` into one inline script after defining `KWM_BRAND`.
- `tier-list/` and `stream-bingo/` – the two older tools with their own complete runtime.

## Chat sources

All three chat runtimes (`kit/core.js`, `tier-list.js`, `stream-bingo.js`) speak the same IRC dialect and pick the socket from `state.chatSrc`:

- `twitch` – `wss://irc-ws.chat.twitch.tv:443`, anonymous (`PASS SCHMOOPIIE`, `NICK justinfan…`). `?irc=ws://localhost:PORT` points this path at a local socket for development.
- `syth` – SimpleYTH's partner socket `wss://syth.games-on-sale.de/kwmedia` (always the domain, never its IP). The key goes out as the `PASS` line, before `JOIN #<channel name or channel ID>`; the server confirms with `ROOMSTATE`. The prefix host of a `PRIVMSG` (`@youtube` or `@twitch`) tells the platform apart. A rejected key or channel stops the connection with a message instead of retrying; `Chat unavailable: internal error` reconnects with backoff. SimpleYTH sends no deletions or bans for YouTube.

Every line ends with `\r\n` (SimpleYTH ignores lines without it; Twitch accepts both), so all sends go through `ircSend`. Message IDs are de-duplicated for a short while.

The SimpleYTH key is a secret: it lives in its own `localStorage` entry (`kwm-syth-key`, shared by all tools on the same origin) and is entered in a password field without `data-key`, so it never ends up in the tool state that is saved, sent to the stream window, or exported, nor in a URL. An OBS browser source has its own storage, so the key is entered there once via “Interact”.

## Parameters

`?lang=de|en` fixes the language, and `?embed=1` hides the tool's own logo and language switch because the site provides both. Without parameters the apps pick the language from the saved setting or the browser.

`#stream` opens the stream view (also used by the stream window), and the scene screens accept `#stream-start`, `#stream-brb`, and `#stream-end` for fixed OBS sources.
