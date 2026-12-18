# ARA 1453 · Ice Giants Explorer

[Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Uranus on its side, Neptune in the deep blue — the far frontier.

## What it does

The two ice giants are the least visited worlds in the solar system. Pick one and a date: this explorer estimates its heliocentric longitude, distance, angular size and brightness, sets its axial tilt and moons beside its sibling's, and works out how long your chosen cruise speed would take to get there.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (deterministic, offline)

```console
$ ./bin/ara1453 demo
ARA 1453 · Ice Giants Explorer — Uranus 2026-12-18
  19.19 AU from Sun · longitude 71.76° · disc 3.84 arcsec · mag 5.7
  tilt 97.77° · 28 moons · period 84.02 yr · trip 5.08 yr · visible
```

## Run it

Zero dependencies, standard library only. The server binds to `127.0.0.1` only — nothing leaves your machine. The web UI is trilingual (EN default, PT, ES) with a saved language preference.

```bash
./bin/ara1453 demo                 # deterministic offline demo
./bin/ara1453 explore exemplo/gigantes.json
./bin/ara1453 grafico assets/grafico.svg
./bin/ara1453 serve                # http://127.0.0.1:14530
make check                        # tests + chart diff + demo + example
```

## Local API

- `GET /api/health` → `{"ok":true,"agente":"ara1453","porta":14530}`
- `GET /api/demo` → demo result as JSON
- `POST /api/explore` → JSON body like `exemplo/gigantes.json`, result as JSON

## Tests

`make check` runs the full suite (core math, trilingual UI key parity across EN/PT/ES, README links, server health), regenerates `assets/grafico.svg` and diffs it byte for byte.

## Privacy

Local-first by design: no accounts, no telemetry, no external requests, no CDN. Your inputs never leave this computer.

## Honest limits

Mean-longitude approximation: fine for scale and planning, not for pointing a telescope. Magnitudes are typical values at the computed distance.

## License

MIT © 2026 allyxzs. Part of the ARA family of local, private agents.
