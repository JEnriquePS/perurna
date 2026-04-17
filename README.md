<div align="center">
  <img src="public/favicon.svg" width="72" height="72" alt="Perurna" />
  <h1>PERURNA</h1>
  <p>Dashboard de resultados electorales en tiempo real — Elecciones Presidenciales Perú 2026</p>

  [![Deploy](https://github.com/JEnriquePS/perurna/actions/workflows/deploy.yml/badge.svg)](https://github.com/JEnriquePS/perurna/actions/workflows/deploy.yml)
  [![Live](https://img.shields.io/badge/live-jenriqueps.github.io%2Fperurna-red)](https://jenriqueps.github.io/perurna/)
</div>

---

## ¿Qué es?

Perurna consume la API de la [ONPE](https://resultadoelectoral.onpe.gob.pe) y presenta los resultados presidenciales con actualización automática: votos por candidato, tendencia histórica, brecha entre primeros y participación ciudadana.

## Stack

| Capa | Tecnología |
|------|-----------|
| Frontend | React 18 + TypeScript + Vite |
| Estilos | Tailwind CSS |
| Estado | Zustand + TanStack Query |
| Gráficas | Recharts + lightweight-charts |
| Mapas | react-simple-maps |
| Proxy | Cloudflare Worker |
| Deploy | GitHub Pages (CI/CD automático) |

## Arquitectura

```
Browser → GitHub Pages (SPA)
              ↓
    Cloudflare Worker (proxy CORS)
              ↓
    ONPE API (resultadoelectoral.onpe.gob.pe)
```

El worker es necesario porque la API de la ONPE bloquea peticiones desde dominios externos. El worker reenvía las requests con los headers correctos.

## Desarrollo local

```bash
pnpm install
pnpm dev
```

El servidor de desarrollo incluye un proxy local a la ONPE en `/onpe`. No necesitas el worker para desarrollo.

## Variables de entorno

| Variable | Descripción |
|----------|-------------|
| `VITE_ONPE_BASE` | URL base del Cloudflare Worker en producción |

## Deploy

El deploy a GitHub Pages es automático al hacer push a `main`. Requiere el secret `VITE_ONPE_BASE` configurado en el repositorio.

Para desplegar el worker:

```bash
cd worker
npx wrangler deploy
```

## Estructura

```
src/
├── components/     # CandidateCard, StockChart, Ticker, TurnoutBar…
├── hooks/          # usePoller, useLatestSnapshot, useSeries, useGaps…
├── pages/          # Dashboard
└── lib/

worker/
└── index.js        # Cloudflare Worker proxy
```
