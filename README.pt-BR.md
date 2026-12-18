# ARA 1453 · Explorador dos Gigantes de Gelo

[English](README.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Urano deitado de lado, Netuno no azul profundo — a fronteira distante.

## O que faz

Os dois gigantes de gelo são os mundos menos visitados do sistema solar. Escolha um e uma data: este explorador estima sua longitude heliocêntrica, distância, tamanho angular e brilho, coloca sua inclinação axial e luas ao lado das do irmão e calcula quanto tempo sua velocidade de cruzeiro levaria para chegar lá.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (determinística, offline)

```console
$ ./bin/ara1453 demo
ARA 1453 · Ice Giants Explorer — Uranus 2026-12-18
  19.19 AU from Sun · longitude 71.76° · disc 3.84 arcsec · mag 5.7
  tilt 97.77° · 28 moons · period 84.02 yr · trip 5.08 yr · visible
```

## Como rodar

Zero dependências, só biblioteca padrão. O servidor escuta só em `127.0.0.1` — nada sai da sua máquina. A interface web é trilíngue (EN padrão, PT, ES) com preferência de idioma salva.

```bash
./bin/ara1453 demo                 # deterministic offline demo
./bin/ara1453 explore exemplo/gigantes.json
./bin/ara1453 grafico assets/grafico.svg
./bin/ara1453 serve                # http://127.0.0.1:14530
make check                        # tests + chart diff + demo + example
```

## API local

- `GET /api/health` → `{"ok":true,"agente":"ara1453","porta":14530}`
- `GET /api/demo` → demo result as JSON
- `POST /api/explore` → JSON body like `exemplo/gigantes.json`, result as JSON

## Testes

`make check` runs the full suite (core math, trilingual UI key parity across EN/PT/ES, README links, server health), regenerates `assets/grafico.svg` and diffs it byte for byte.

## Privacidade

Local por desenho: sem contas, sem telemetria, sem requisições externas, sem CDN. Suas entradas nunca saem deste computador.

## Limites honestos

Aproximação por longitude média: boa para escala e planejamento, não para apontar telescópio. As magnitudes são valores típicos na distância calculada.

## Licença

MIT © 2026 allyxzs. Parte da família ARA de agentes locais e privados.
