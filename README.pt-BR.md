# ARA 1653 — Explorador de Nanotecnologia

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="ARA 1653 logo">

> Amplie de átomos a fios de cabelo, uma ordem de grandeza por vez.

## O que faz

Explorador de Nanotecnologia é um agente TypeScript local e privado (scale zoom ladder, acento #34d399), com interface completa EN/PT/ES (inglês padrão, preferência salva), API JSON e CLI. Zero dependências, só biblioteca padrão, sem rede externa, sem telemetria.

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

![Print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Como rodar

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

## Testes

```bash
make test    # core logic + trilingual (EN/PT/ES keys, selector, README links)
make check   # tests + deterministic chart diff + demo + example
```

## Privacidade

Tudo roda na sua máquina em 127.0.0.1:16530. Nenhum dado sai do dispositivo; a demo usa dados fictícios fixos e funciona totalmente offline.

## Limites honestos

Tamanhos são ordens de grandeza típicas; objetos reais variam. Aplicações são exemplos educativos, não alegações de produto ou médicas.

## Licença

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
