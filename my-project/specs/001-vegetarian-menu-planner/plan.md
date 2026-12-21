# Implementation Plan: Vegetarian Menu Planner

**Branch**: `001-vegetarian-menu-planner` | **Date**: 2026-12-11 | **Spec**: [spec.md](./spec.md)

## Summary

Build a Chrome-targeted web application that accepts an eater count from 1 through 8 and generates
exactly three distinct vegetarian dish suggestions, each capped at 30 minutes. A TypeScript frontend
presents the suggestions, while a TypeScript backend validates requests, scales ingredients,
selects Chefkoch-sourced recipes through an authorized connector, and exposes one menu-generation
endpoint.
The interface provides English and German presentation and each menu card includes a representative
photo with localized alternative text.

## Technical Context

**Language/Version**: TypeScript 5; Node.js 20

**Primary Dependencies**: React, Vite, Express, Zod, Vitest, and Playwright

**Storage**: SQLite cache for normalized recipe records and generation metadata

**Testing**: Vitest for unit and contract tests; Playwright for Chrome end-to-end tests

**Target Platform**: Desktop Chrome and responsive modern browsers

**Project Type**: Web application with frontend and backend

**Performance Goals**: Return a complete menu set within 5 seconds for cached data; display a clear
loading state after generation starts

**Constraints**: Recipe access must be authorized and terms-compliant; preparation times must be
30 minutes or less; the UI must not expose raw third-party content that lacks attribution;
photos must have fallbacks and English/German alternative text; stale cached recipes may be used
only when clearly labeled, with no maximum cache age

**Scale/Scope**: A small public web app for one concurrent user session per request; approximately
three generated dishes and 10 to 30 ingredients per dish

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- Specification and acceptance criteria are present: Pass.
- Test-first and measurable verification are required: Pass.
- Small reviewable frontend/backend separation is justified: Pass.
- Chefkoch access requires documented authorization: Pass only if the connector is approved and
  tested; unresolved terms must block live integration.
- Secret-free, server-side source access: Pass.

## Project Structure

### Documentation (this feature)

```text
specs/001-vegetarian-menu-planner/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   └── menu-api.yaml
└── tasks.md
```

### Source Code (repository root)

```text
backend/
├── src/
│   ├── api/
│   ├── models/
│   ├── recipes/
│   └── services/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/

package.json
```

**Structure Decision**: Use a frontend/backend split because the browser must remain independent of
recipe-source access and source credentials. Chefkoch ingestion and normalization occur in the
backend; the frontend handles eater-count input and result presentation.

## Complexity Tracking

No constitution violations require an exception.

## Phase 1 Constitution Re-check

- Testability: The API contract and quickstart guide define measurable verification for all primary
  behaviors.
- Data protection: Recipe-source access and cache configuration remain server-side and secret-free.
- Scope: The frontend/backend split is limited to the requested menu workflow.
- Source compliance: Live Chefkoch access remains gated on documented permission or an approved
  content-access method.
