# ARA 1653 — Nanotechnology Explorer

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1653 logo">

> Zoom from atoms to hair, one order of magnitude at a time.

## What it does

Nanotechnology Explorer is a local-first TypeScript agent for nanoscale size comparisons and applications. It serves a dark premium dashboard (scale zoom ladder, accent #34d399) with a complete EN/PT/ES interface (English by default, preference saved), a JSON API and a CLI. Zero dependencies, standard library only, no external network, no telemetry.

## Demo

```bash
./bin/ara1653 demo
./bin/ara1653 analyze exemplo/nano.json
```

Input (`exemplo/nano.json`):

```json
{
  "size_nm": 50
}
```

Output:

```json
{
  "size_nm": 50,
  "size_um": 0.05,
  "size_m": 5e-8,
  "log10_nm": 1.699,
  "zone": "nanoscale (1-100 nm)",
  "nearest_reference": "virus",
  "nearest_reference_nm": 100,
  "ratio_to_hair": 1600,
  "atoms_across_approx": 250,
  "applications": [
    "drug delivery research",
    "sensors",
    "catalysis",
    "coatings"
  ]
}
```

![Screenshot](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Run it

```bash
./bin/ara1653 serve        # http://127.0.0.1:16530
./bin/ara1653 --version
./bin/ara1653 grafico assets/grafico.svg
make check
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1653","porta":16530}`
- `GET /api/demo` → deterministic offline demo result
- `POST /api/analyze` → JSON body like `exemplo/nano.json`, returns the analysis

## Tests

```bash
make test    # core logic + trilingual (EN/PT/ES keys, selector, README links)
make check   # tests + deterministic chart diff + demo + example
```

## Privacy

Everything runs on your machine at 127.0.0.1:16530. No data leaves the device; the demo uses fixed fictional data and works fully offline.

## Honest limits

Sizes are typical orders of magnitude; real objects vary. Applications listed are educational examples, not product or medical claims.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
