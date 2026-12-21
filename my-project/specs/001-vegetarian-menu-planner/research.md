# Phase 0 Research: Vegetarian Menu Planner

## Decision: Authorized Chefkoch Recipe Connector

The backend will integrate with Chefkoch only through an approved API, feed, licensed content
agreement, or other access method permitted by Chefkoch. Live HTML scraping is not selected as the
default. The connector must return normalized recipe metadata, source attribution, ingredients,
instructions, and preparation duration.

**Rationale:** Chefkoch is the designated source, but direct extraction can conflict with terms,
change unexpectedly, and expose copyrighted recipe text. A documented connector and cache minimize
the integration risk and keep third-party access server-side.

**Alternatives considered:** Browser-side requests were rejected because they would expose source
behavior and weaken legal, security, and reliability controls. Unsourced internal recipe creation
was rejected because it would no longer use Chefkoch as the designated source.

## Decision: Server-Side Normalization and Scaling

The backend will normalize source servings and units, scale ingredient quantities from the entered
eater count, and filter recipes whose normalized preparation duration exceeds 30 minutes.

**Rationale:** Centralized validation prevents the browser from receiving inconsistent quantities
and makes source-format differences testable.

**Alternatives considered:** Browser-side scaling was rejected because it would duplicate rules and
could be manipulated; direct source quantities were rejected because serving sizes vary.

## Decision: TypeScript Web Application

Use React and Vite in the browser, Express and Node.js on the server, SQLite for cache data,
Zod for validation, Vitest for unit/contract tests, and Playwright for Chrome tests.

**Rationale:** This combination provides a simple full-stack implementation with clear test tooling
and Chrome-specific browser validation.

**Alternatives considered:** A static-only application was rejected because it cannot safely
maintain server-side source authorization or cache. A database server was rejected as unnecessary
for the initial scale.

## Decision: Fallback and Failure Behavior

The application will make no partial result if fewer than three valid vegetarian recipes are
available. It will display a clear source-unavailable message and preserve the last valid results
only if explicitly labeled as cached.

**Rationale:** Partial or stale menus could mislead the user and violate the exactly-three and
30-minute requirements.

**Alternatives considered:** Showing two or fewer suggestions was rejected because the primary
acceptance scenario requires exactly three.
