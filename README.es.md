# ARA 1653 — Explorador de Nanotecnología

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1653 logo">

> Amplía de átomos a cabellos, un orden de magnitud a la vez.

## Qué hace

Explorador de Nanotecnología es un agente TypeScript local y privado (scale zoom ladder, acento #34d399), con interfaz completa EN/PT/ES (inglés por defecto, preferencia guardada), API JSON y CLI. Cero dependencias, solo biblioteca estándar, sin red externa, sin telemetría.

## Demostración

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

![Captura](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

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

## Pruebas

```bash
make test    # core logic + trilingual (EN/PT/ES keys, selector, README links)
make check   # tests + deterministic chart diff + demo + example
```

## Privacidad

Todo funciona en tu máquina en 127.0.0.1:16530. Ningún dato sale del dispositivo; la demostración usa datos ficticios fijos y funciona totalmente sin conexión.

## Límites honestos

Los tamaños son órdenes de magnitud típicos; los objetos reales varían. Las aplicaciones son ejemplos educativos, no afirmaciones de producto o médicas.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
