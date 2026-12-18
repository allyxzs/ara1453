# ARA 1453 · Explorador de los Gigantes de Hielo

[English](README.md) · [Português](README.pt-BR.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

> Urano tumbado de lado, Neptuno en el azul profundo: la frontera lejana.

## Qué hace

Los dos gigantes de hielo son los mundos menos visitados del sistema solar. Elige uno y una fecha: este explorador estima su longitud heliocéntrica, distancia, tamaño angular y brillo, pone su inclinación axial y lunas junto a las de su hermano y calcula cuánto tardaría tu velocidad de crucero en llegar.

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Demo (determinista, sin conexión)

```console
$ ./bin/ara1453 demo
ARA 1453 · Ice Giants Explorer — Uranus 2026-12-18
  19.19 AU from Sun · longitude 71.76° · disc 3.84 arcsec · mag 5.7
  tilt 97.77° · 28 moons · period 84.02 yr · trip 5.08 yr · visible
```

## Cómo ejecutarlo

Cero dependencias, solo biblioteca estándar. El servidor escucha solo en `127.0.0.1`: nada sale de tu máquina. La interfaz web es trilingüe (EN por defecto, PT, ES) con preferencia de idioma guardada.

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

## Pruebas

`make check` runs the full suite (core math, trilingual UI key parity across EN/PT/ES, README links, server health), regenerates `assets/grafico.svg` and diffs it byte for byte.

## Privacidad

Local por diseño: sin cuentas, sin telemetría, sin peticiones externas, sin CDN. Tus datos nunca salen de esta computadora.

## Límites honestos

Aproximación por longitud media: buena para escala y planificación, no para apuntar un telescopio. Las magnitudes son valores típicos a la distancia calculada.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA de agentes locales y privados.
