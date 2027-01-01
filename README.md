# Gravitate

Live at https://gravitate.fiftypifs.dev

Makes random GraviTrax tracks you can build from the sets you own. It gives you a 3D view, step-by-step instructions, a plan from above, a parts list and a short code to share each track.

## Run it

It is a static site with no build step.

```sh
python3 -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` straight from disk also works, but makes tracks without a background worker.

## Publish it

GitHub Pages serves the `main` branch, root folder. `CNAME` sets the custom domain, so keep that file.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page and styles |
| `app.js` | Controls, instructions, plan and 3D view |
| `core.js` | Set contents, track generator, checker and share codes |
| `worker.js` | Runs the generator in the background |
| `vendor/three.min.js` | three.js 0.160.0 (MIT) |
| `test/` | Generator tests: `node test/generator.test.js` |

## Changing it

- Share codes store set and piece positions in the `SETS` and `PARTS` lists in `core.js`. Add new ones at the end, never in the middle.
- A code stores settings and a random seed, not the track. Changing the generator or a set's contents can change what an old code makes.
- Heights are in half tiles (5 mm). A zipline spans three empty spaces and drops 4.5 cm, measured on a real build.

## Credits

Set contents come from retailer listings, the GraviTrax fan wiki and the MarbleTrax database. This is an unofficial fan tool. GraviTrax is a trademark of Ravensburger.
