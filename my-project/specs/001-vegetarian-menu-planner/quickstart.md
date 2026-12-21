# Quickstart Validation

## Prerequisites

- Node.js 20 or newer
- Google Chrome
- An approved, terms-compliant live Chefkoch data-access method

## Install

```powershell
npm install
```

## Run the application

```powershell
npm run dev
```

Open the application in Chrome and confirm that the eater-count control is visible.

## Verify menu generation

1. Enter `4` as the eater count.
2. Click the Generate Menus button.
3. Confirm that exactly three distinct menus appear.
4. Confirm that every menu declares 30 minutes or less.
5. Confirm that every menu contains ingredients and ordered preparation steps.
6. Confirm that source attribution is visible for each recipe.

## Verify dynamic scaling

1. Generate menus for `2` eaters.
2. Record the displayed ingredient quantities.
3. Enter `6` eaters and generate again.
4. Confirm that quantities are recalculated consistently for the larger count.

## Verify invalid input

1. Enter `0`, `-1`, `1.5`, `9`, or text.
2. Click Generate Menus.
3. Confirm that no menu set appears and a correction message for a whole number from 1 through 8
   is shown.

## Verify source failure

1. Run the application with the source connector unavailable.
2. Generate menus.
3. If cached recipes are available, confirm that a complete menu set appears with a clear cached
   label. Otherwise, confirm that no partial menu set appears and a source-unavailable message is
   shown.

## Verify language switching

1. Generate menus in English.
2. Select **DE**.
3. Confirm that the heading, menu names, ingredients, preparation steps, and validation labels
   switch to German.
4. Confirm that the eater count and generated menu set remain in place.

## Verify menu photos

1. Generate three menus.
2. Confirm that each card contains one visible representative photo.
3. Confirm that each photo has a descriptive alternative text.
4. Confirm that a visible text fallback appears if photo loading fails.

## Automated checks

```powershell
npm test
npm run test:chrome
npm run check
```

The automated checks must confirm recipe validation, ingredient scaling, exactly-three output,
30-minute filtering, API contract behavior, and Chrome end-to-end interactions.
