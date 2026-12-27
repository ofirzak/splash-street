# Splash Street

A 3D water-fight game for kids that practises maths and English, in Hebrew and English. Noa or Adam crosses the neighbourhood to bring Mitzi the cat home, splashing the rivals who have the right answers above their heads. Works with keyboard and mouse, or touch.

Pick summer or winter on the start screen. Winter swaps the water for snowball launchers, snow piles and throwable snowmen.

Game controllers work too, including Switch Joy-Cons and the Pro Controller. When two or more are connected, the start screen offers two players on a split screen: each has their own lives, tank and view, and they answer the same questions together. A left and a right Joy-Con count as one controller in Chrome. The buttons are listed under "How to play" once a controller is in use.

## Play it locally

```bash
npm start
```

Then open http://localhost:8080. The game needs a web server; opening `index.html` directly will not work.

## What is where

- `game/` is the page itself. `game/src` is a link to `src/`, so on Windows turn on git's `core.symlinks` before cloning.
- `game/models/` takes models made in Blender. Its README explains how; `src/models.js` loads them.
- `src/questions.js` holds the questions, words and the topics for each grade.
- `src/game.js` holds the levels, places, rivals and camera. `src/text.js` holds every on-screen text in both languages.
- `src/saves.js` keeps the saved games, one for each child: in the browser, and also in the player's own Claude account when the game runs as a Claude artifact.
- `src/pads.js` reads the controllers and holds the button layout. What belongs to one player is listed at the top of the `Game` part of `src/game.js`.
- `src/winter.js` holds everything that belongs to winter: launchers, snowmen, snow piles, colours and falling snow.
- `src/nook.js` holds the hidden places: two houses with an open door and the ladder of the tree house lead into side-on worlds of running and jumping, with a question at each gate, answered by splashing the right water balloon. Their maps and the rules of movement are in `src/side-level.js`; `board/check-side.mjs` proves that everything in them can be reached.
- `board/` holds the checks and the design-board scripts. `project/` holds the design board's pages.

`npm run build` writes a copy to `dist/` with the link replaced by real files and the models packed as `.json` (some hosts refuse `.glb`), ready to host. `npm test` checks the questions, the routes and the models. The other checks, such as `node board/bot.cjs 0 mix 3`, also need Playwright.

## Licences

The fonts and three.js keep their own licences, in `licenses/`.
