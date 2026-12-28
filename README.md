# Observatorio Ley IA Perú

Guía editorial interactiva sobre la **Ley N.° 31814** y su Reglamento (**D.S. N.° 115-2025-PCM**) de Inteligencia Artificial del Perú.

- **Sitio en vivo:** [ley-ia-peru.vercel.app](https://ley-ia-peru.vercel.app)
- **Especificaciones (`spec-factory`):** [`specs/001-observatorio-ley-ia/`](./specs/001-observatorio-ley-ia) y [`changes/editorial-ui-redesign/`](./changes/editorial-ui-redesign)

## Funcionalidades
- **Portada editorial y cronología regulatoria** (2023 → 2029) + matriz de niveles de riesgo.
- **Guía didáctica de los 12 principios rectores** (Art. 7 del D.S. N.° 115-2025-PCM, literales a–l) + **simulador interactivo de riesgo**.
- **Autoevaluación de madurez** (12 controles ponderados en 4 dominios, persistidos localmente en `localStorage` con validación Zod *fail-closed*; inicia honestamente en **0%**).
- **Cuestionario de 10 preguntas** con explicación y base normativa citada.
- **Tablero en tiempo real** con gráficos `Recharts` (madurez ponderada por dominio, ventanas sectoriales 1–4 años e historial de cuestionarios).

## Stack
- Vite + React 19 + TypeScript (strict)
- Recharts (lazy-loaded en `DashboardView`)
- Zod (`localStorage` schema validation)
- Vitest

## Comandos
```bash
npm ci
npm run dev
npm run typecheck
npm run build
npm test
npm audit --omit=dev
```

## Aviso legal
Material educativo y de referencia. **No constituye asesoría legal.** Contrasta siempre con el texto oficial publicado en el Diario Oficial El Peruano.

## Licencia
[MIT](./LICENSE)
