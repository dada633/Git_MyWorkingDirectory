# Tasks: Vegetarian Menu Planner

**Input**: Design documents from `/specs/001-vegetarian-menu-planner/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Organization**: Tasks are grouped by user story to support independent implementation and testing.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Initialize the TypeScript frontend and backend.

- [ ] T001 Create the frontend/backend project structure from plan.md in `frontend/`, `backend/`, and `package.json`
- [ ] T002 Initialize the root npm workspace with React, Vite, Express, Zod, Vitest, Playwright, and TypeScript dependencies in `package.json`
- [ ] T003 [P] Configure TypeScript, Vite, and root scripts in `frontend/vite.config.ts`, `frontend/tsconfig.json`, `backend/tsconfig.json`, and `package.json`
- [ ] T004 [P] Configure Vitest and Playwright for unit, contract, and Chrome testing in `vitest.config.ts` and `playwright.config.ts`
- [ ] T005 [P] Configure linting and formatting in `.eslintrc.cjs` and `.prettierrc.json`
- [ ] T006 [P] Create environment configuration templates and source-access placeholders in `.env.example` and `backend/src/config/environment.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Implement shared infrastructure required by every user story.

**CRITICAL**: No user story work should begin until this phase is complete.

- [ ] T007 Create shared normalized data types for eater count, recipe, ingredient, menu, and preparation step in `backend/src/models/menu-types.ts`
- [ ] T008 Implement positive integer eater-count validation in `backend/src/services/eater-count-validator.ts`
- [ ] T009 Implement shared API error handling and validation responses in `backend/src/api/error-handler.ts`
- [ ] T010 [P] Implement the Express application and route registration in `backend/src/api/app.ts`
- [ ] T011 [P] Create the SQLite recipe cache and migration setup in `backend/src/recipes/cache.ts`
- [ ] T012 [P] Implement a Chefkoch connector interface and terms-compliant authorization boundary in `backend/src/recipes/chefkoch-connector.ts`
- [ ] T013 [P] Create normalized vegetarian and preparation-time filters in `backend/src/recipes/recipe-normalizer.ts`
- [ ] T014 [P] Implement frontend API client types and HTTP error handling in `frontend/src/services/menu-api.ts`
- [ ] T015 [P] Add shared loading, empty, and source-failure states in `frontend/src/components/ResultState.tsx`

**Checkpoint**: Foundation ready; user story implementation can begin.

---

## Phase 3: User Story 1 - Generate Three Quick Vegetarian Menus (Priority: P1) MVP

**Goal**: Let a user enter an eater count and receive exactly three distinct menu options within
30 minutes.

**Independent Test**: Enter a valid count, click Generate Menus, and verify exactly three vegetarian
menus with preparation times and distinct names are displayed.

### Tests for User Story 1

> Write these tests first and verify that they fail before implementation.

- [ ] T016 [P] [US1] Add API contract tests for POST `/api/menu-suggestions`, exactly three result menus, and invalid 400 responses in `backend/tests/contract/menu-api.test.ts`
- [ ] T017 [P] [US1] Add unit tests for vegetarian filtering and the 30-minute maximum based on `data-model.md` Recipe.vegetarian and Recipe.preparationTimeMinutes in `backend/tests/unit/recipe-normalizer.test.ts`
- [ ] T018 [P] [US1] Add Chrome end-to-end tests for valid generation and exactly three visible results in `frontend/tests/menu-generation.spec.ts`

### Implementation for User Story 1

- [ ] T019 [P] [US1] Implement the normalized `Recipe` model from `data-model.md`, including Recipe.vegetarian and Recipe.preparationTimeMinutes capped at 30, in `backend/src/models/recipe.ts`
- [ ] T020 [P] [US1] Implement the `Menu` model from `data-model.md`, including Menu.ingredients and Menu.preparationSteps, in `backend/src/models/menu.ts`
- [ ] T021 [US1] Implement menu selection to return exactly three distinct recipes in `backend/src/services/menu-generator.ts`
- [ ] T022 [US1] Implement POST `/api/menu-suggestions` according to `contracts/menu-api.yaml` in `backend/src/api/menu-suggestions.ts`
- [ ] T023 [P] [US1] Implement the eater-count input and Generate Menus button in `frontend/src/components/EaterCountForm.tsx`
- [ ] T024 [P] [US1] Implement menu result cards in `frontend/src/components/MenuResultList.tsx`
- [ ] T025 [US1] Integrate generation state and API responses in `frontend/src/pages/MenuPlannerPage.tsx`
- [ ] T026 [US1] Prevent duplicate submissions and replace prior results after successful generation in `frontend/src/services/menu-api.ts`

**Checkpoint**: User Story 1 works independently as a complete MVP.

---

## Phase 4: User Story 2 - Review Preparations and Ingredients (Priority: P2)

**Goal**: Display complete ingredient lists and ordered preparation steps for each suggested menu.

**Independent Test**: Generate one result set and verify every menu shows named ingredients,
quantities, source attribution, and ordered instructions.

### Tests for User Story 2

- [ ] T027 [P] [US2] Add unit tests for complete menu output and `Preparation Step.position` ordering based on `data-model.md` in `backend/tests/unit/menu-output.test.ts`
- [ ] T028 [P] [US2] Add Chrome tests for ingredient and step readability in `frontend/tests/menu-details.spec.ts`

### Implementation for User Story 2

- [ ] T029 [P] [US2] Implement normalized ingredient and preparation-step types from `data-model.md` in `backend/src/models/menu-detail-types.ts`
- [ ] T030 [US2] Include source attribution and complete ordered preparation steps in every API menu response in `backend/src/services/menu-generator.ts`
- [ ] T031 [P] [US2] Render the menu ingredient list and source attribution in `frontend/src/components/IngredientList.tsx`
- [ ] T032 [P] [US2] Render ordered preparation steps in `frontend/src/components/PreparationSteps.tsx`
- [ ] T033 [US2] Integrate ingredient and step components into `frontend/src/components/MenuResultList.tsx`

**Checkpoint**: User Stories 1 and 2 work and can be demonstrated independently.

---

## Phase 5: User Story 3 - Adjust the Number of Eaters (Priority: P3)

**Goal**: Recalculate ingredient quantities whenever the user changes the eater count.

**Independent Test**: Generate for 2 eaters, change to 6, generate again, and verify quantities scale
consistently across every ingredient.

### Tests for User Story 3

- [ ] T034 [P] [US3] Add scaling tests for `Ingredient.quantity`, `Ingredient.unit`, and `Ingredient.displayQuantity` based on `data-model.md` in `backend/tests/unit/ingredient-scaling.test.ts`
- [ ] T035 [P] [US3] Add Chrome tests for positive-count validation and repeat generation in `frontend/tests/eater-count.spec.ts`

### Implementation for User Story 3

- [ ] T036 [US3] Implement `EaterCount.count` scaling and validation against `data-model.md` in `backend/src/services/ingredient-scaler.ts`
- [ ] T037 [US3] Apply scaling during menu generation for every `Menu.ingredients` entry in `backend/src/services/menu-generator.ts`
- [ ] T038 [P] [US3] Add visible positive-whole-number validation to `frontend/src/components/EaterCountForm.tsx`
- [ ] T039 [US3] Re-generate and replace the full result set when a valid count changes in `frontend/src/pages/MenuPlannerPage.tsx`

**Checkpoint**: All three user stories are independently functional.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Complete source safeguards, accessibility, and validation.

- [ ] T040 [P] Add source-failure handling so no partial menu set is displayed in `frontend/src/components/ResultState.tsx`
- [ ] T041 [P] Add recipe cache freshness and malformed-record safeguards in `backend/src/recipes/cache.ts`
- [ ] T042 [P] Improve keyboard, label, and Chrome responsive usability in `frontend/src/styles/app.css`
- [ ] T043 [P] Add backend unit tests for cache failures and malformed source data in `backend/tests/unit/source-failure.test.ts`
- [ ] T044 Run all unit, contract, and Chrome checks with `npm test`, `npm run test:chrome`, and `npm run check`
- [ ] T045 Validate the implementation against `specs/001-vegetarian-menu-planner/quickstart.md`
- [ ] T046 Review final source attribution, secret handling, and terms-compliance documentation in `backend/src/recipes/chefkoch-connector.ts`
- [X] T047 [P] [US4] Add localized English and German menu labels and validation messages to `frontend/src/pages/MenuPlannerPage.tsx`
- [X] T048 [P] [US4] Add an accessible English/German language switch in `frontend/src/components/EaterCountForm.tsx`
- [X] T049 [US4] Accept `language` in POST `/api/menu-suggestions` and return menu text in the selected language in `backend/src/services/menu-generator.ts`
- [X] T050 [P] [US4] Add Chrome tests for switching between English and German in `frontend/tests/language-and-photos.spec.ts`
- [X] T051 [P] [US5] Add representative photo URLs and localized alternative text to `data-model.md` recipes in `backend/src/recipes/chefkoch-connector.ts`
- [X] T052 [P] [US5] Add `photo` to the menu API contract and response model in `backend/src/models/menu-types.ts` and `specs/001-vegetarian-menu-planner/contracts/menu-api.yaml`
- [X] T053 [US5] Render one representative photo with accessible alternative text and an image fallback in `frontend/src/components/MenuResultList.tsx`
- [X] T054 [P] [US5] Add Chrome tests for photo display and fallback behavior in `frontend/tests/language-and-photos.spec.ts`

---

## Dependencies & Execution Order

### Phase Dependencies

- Setup (Phase 1) has no dependencies.
- Foundational (Phase 2) depends on Setup and blocks all user stories.
- User Stories 1, 2, and 3 depend on Foundational completion.
- Polish (Phase 6) depends on all requested user stories.

### User Story Dependencies

- US1: Independent after Foundation.
- US2: Uses US1 menu presentation but has an independently testable details view.
- US3: Uses US1 generation and US2 menu records but has independently testable scaling behavior.

### Parallel Opportunities

- T003-T006 can run in parallel.
- T010-T015 can run in parallel after shared types exist.
- US1 tests T016-T018 can run in parallel.
- US1 models T019-T020 and UI components T023-T024 can run in parallel.
- US2 detail components T031-T032 can run in parallel.
- US3 scaling tests T034-T035 can run in parallel.

---

## Parallel Example: User Story 1

```text
T016 Contract test for menu API
T017 Recipe filtering unit tests
T018 Chrome generation tests
T019 Recipe model
T020 Menu model
T023 Eater-count form
T024 Menu result cards
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phases 1 and 2.
2. Complete Phase 3, User Story 1.
3. Stop and validate the MVP independently in Chrome.
4. Demonstrate or deploy before continuing with P2 and P3.

### Incremental Delivery

1. Foundation complete.
2. Add US1 and validate generation.
3. Add US2 and validate menu details.
4. Add US3 and validate dynamic scaling.
5. Complete cross-cutting polish and final validation.

## Notes

- `- [P]` tasks affect different files and have no dependency on an incomplete task.
- User-story tasks are labeled US1, US2, or US3.
- Every task includes an exact file path.
- Tests are included because the project constitution requires test-first quality.
