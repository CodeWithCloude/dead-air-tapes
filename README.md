# Dead Air Tapes

Play: https://codewithcloude.github.io/dead-air-tapes/

Short analog-horror games for the browser: visual novel reading with point-and-click rooms. Pick a tape from the shelf, read the back of the box, play it in one sitting, reach one of four endings.

```
npm install
npm run dev      # http://localhost:5183
npm run check    # text coverage + every ending reachable
npm run build    # static site in dist/
```

- Each tape lives in `games/<id>/`; the shared engine is in `src/engine/`.
- Docs start at `systems/INDEX.md`.
