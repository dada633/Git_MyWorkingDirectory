# Feature Specification: Vegetarian Menu Planner

**Feature Branch**: `001-vegetarian-menu-planner`

**Created**: 2026-12-11

**Status**: Draft

**Input**: User description: "Create an application that, after the user clicks a button, proposes three vegetarian menues, all prepared within maximum 30 minutes, with preparation instructions, ingredients list, for a dynamic amount of eaters."

## Clarifications

### Session 2026-12-21

- Q: Which recipe-content mode should the application use for its first deliverable?
  A: An authorized live Chefkoch connector.
- Q: What should one “menu” contain?
  A: One vegetarian dish.
- Q: What maximum eater count should the application accept?
  A: 8 eaters.
- Q: If the live Chefkoch connector fails, may the app use stale cached recipes?
  A: Yes, but only when the displayed menu set is clearly labeled as cached.
- Q: How old may a cached recipe be before it is no longer usable as a fallback?
  A: No age limit.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Generate Three Quick Vegetarian Menus (Priority: P1)

As a user planning a meal, I can enter the number of eaters and click one button so that I receive
three different complete vegetarian dishes that can each be prepared within 30 minutes.

**Why this priority**: This is the primary value of the application and represents the minimum
usable product.

**Independent Test**: Can be fully tested by entering a valid eater count, starting menu
generation, and confirming that exactly three distinct vegetarian menus appear with timing
information.

**Acceptance Scenarios**:

1. **Given** the user has entered a valid number of eaters, **When** they click the Generate Menus
   button, **Then** the application displays exactly three vegetarian dish options.
2. **Given** a menu has been generated, **When** the user reviews it, **Then** each menu shows
   a preparation time of 30 minutes or less.
3. **Given** three menus are displayed, **When** the user compares them, **Then** each menu uses
   a distinct overall dish selection.

---

### User Story 2 - Review Preparations and Ingredients (Priority: P2)

As a cook, I can review a clear ingredients list and step-by-step preparation instructions for each
menu so that I can prepare the meal for the entered number of eaters.

**Why this priority**: Ingredients and instructions turn menu suggestions into actionable meal
plans.

**Independent Test**: Can be fully tested by selecting or viewing a generated menu and checking
that it contains a complete ingredient list and ordered preparation steps.

**Acceptance Scenarios**:

1. **Given** a generated menu is visible, **When** the user opens or views that menu, **Then** the
   ingredients are grouped and quantities are appropriate for the entered eater count.
2. **Given** a generated menu is visible, **When** the user reviews preparation instructions,
   **Then** the steps are ordered, understandable, and include enough detail to complete the dish.

---

### User Story 3 - Adjust the Number of Eaters (Priority: P3)

As a user hosting a meal, I can change the eater count and generate a new set of menus so that
ingredients are recalculated for the size of the group.

**Why this priority**: Dynamic scaling is essential, but it builds on successful generation and
menu presentation.

**Independent Test**: Can be fully tested by generating menus for one eater count, changing the
count, and generating again while confirming that ingredient quantities change appropriately.

**Acceptance Scenarios**:

1. **Given** the user enters a new valid eater count, **When** they generate menus again, **Then**
   every ingredient quantity for the new suggestions reflects the updated count.
2. **Given** the user enters a value outside the accepted range, **When** they attempt to generate
   menus, **Then** the application explains that the eater count must be a positive whole number
   from 1 through 8.

---

### User Story 4 - Switch Menu Language (Priority: P2)

As a German or English-speaking user, I can switch the application language so that menu names,
ingredient lists, preparation instructions, labels, and validation messages are shown in my
selected language.

**Why this priority**: Language switching makes the application usable for the two intended
audiences and is a core presentation requirement.

**Independent Test**: Can be fully tested by switching from English to German and confirming that
the page controls and a generated menu's text are consistently translated.

**Acceptance Scenarios**:

1. **Given** the application is open in English, **When** the user selects German, **Then** the
   interface labels and generated menu content switch to German.
2. **Given** a menu set is displayed, **When** the user changes language, **Then** the existing
   menu set remains visible and is presented in the selected language.

---

### User Story 5 - View a Photo for Each Menu (Priority: P2)

As a user choosing among menus, I can see one representative photo for each suggested menu so that
I can compare the options visually.

**Why this priority**: Representative photos make menu choices easier to understand and compare.

**Independent Test**: Can be fully tested by generating menus and confirming that exactly one
photo is visible with each menu card.

**Acceptance Scenarios**:

1. **Given** a menu set has been generated, **When** the cards are displayed, **Then** each card
   contains exactly one visible representative photo.
2. **Given** a menu photo cannot be loaded, **When** the card is rendered, **Then** an accessible
   text alternative or fallback treatment remains visible.

### Edge Cases

- The user enters a fraction or non-numeric eater count; the application does not generate menus
  and provides an input correction message.
- The user enters an eater count above 8; the application rejects it with a correction message.
- Live menu data is unavailable or malformed; the application may use stale cached recipes only when
  the menu set is clearly labeled as cached, otherwise it presents a clear failure message and does
  not show partial or misleading menu results.
- Repeated button clicks occur while results are loading; the application prevents duplicate menu
  sets or clearly replaces the prior set with a single new set.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The system MUST allow the user to specify a positive whole number of eaters from 1
  through 8.
- **FR-002**: The system MUST validate the eater count before menu generation begins.
- **FR-003**: The system MUST generate exactly three vegetarian dish options after a single user
  action.
- **FR-004**: Each menu MUST contain only vegetarian ingredients.
- **FR-005**: Each menu MUST declare a total preparation time of no more than 30 minutes.
- **FR-006**: Each menu MUST include a name or short description that distinguishes its dish from the
  other two suggestions.
- **FR-007**: Each menu MUST include a complete ingredient list with quantities scaled for the
  entered eater count.
- **FR-008**: Each menu MUST include ordered, step-by-step preparation instructions.
- **FR-009**: The application MUST use the entered eater count consistently across all ingredients
  in a generated menu.
- **FR-010**: The application MUST provide a visible validation or error message when the eater
  count is not a positive whole number from 1 through 8.
- **FR-011**: The application MUST replace prior results when a successful new menu generation
  request is made.
- **FR-012**: The application MUST present the three menu results in a single, easily reviewable
  view.
- **FR-013**: The application MUST provide English and German language options.
- **FR-014**: When German is selected, menu names, ingredient names, preparation instructions,
  interface labels, validation messages, and source labels MUST be displayed in German.
- **FR-015**: Language changes MUST update the displayed menu content without replacing the eater
  count or requiring a new menu generation.
- **FR-016**: Every menu card MUST include one representative photo.
- **FR-017**: Each photo MUST provide an accessible text alternative describing the represented
  dish.
- **FR-018**: If a photo cannot be loaded, the application MUST show a visible fallback without
  hiding the menu details.

### Key Entities *(include if feature involves data)*

- **Eater Count**: A positive whole number supplied by the user that determines ingredient
  quantities.
- **Vegetarian Menu**: One suggested complete vegetarian dish, with a name, preparation time, ingredient
  list, and ordered preparation instructions.
- **Menu Photo**: One representative image associated with a menu, with accessible alternative
  text and a source attribution.
- **Ingredient**: A menu component with a name, unit, and quantity scaled for the eater count.
- **Preparation Step**: An ordered instruction associated with a menu.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In usability testing, at least 90% of participants can enter an eater count, generate
  menus, and identify all required menu details on their first attempt.
- **SC-002**: 100% of generated menus are vegetarian and declare a preparation time of 30 minutes
  or less.
- **SC-003**: For 100% of valid eater counts in accepted test ranges, every displayed ingredient
  quantity remains consistent with the selected count.
- **SC-004**: Exactly three distinct menu options are visible after every successful generation
  request.
- **SC-005**: At least 95% of participants can understand the ingredient list and preparation steps
  without additional assistance.
- **SC-006**: At least 95% of participants can switch between English and German and continue
  generation without confusion.
- **SC-007**: 100% of displayed menu cards contain a visible photo or visible fallback treatment.

## Assumptions

- The application serves a general audience and does not require account login or saved profiles.
- The accepted eater count is a positive whole number from 1 through 8.
- Menu content comes from an authorized live Chefkoch connector.
- If the live connector fails, stale cached recipes may be shown only when the menu set is clearly
  labeled as cached; cached recipes have no maximum age.
- Ingredient and menu quantities are generated for eating and cooking purposes, not for nutritional
  or medical use.
- Vegetarian excludes meat and fish; eggs and dairy are allowed unless the final audience requires
  a stricter diet.
- The live Chefkoch connector must be approved and terms-compliant before it can serve menu content.
