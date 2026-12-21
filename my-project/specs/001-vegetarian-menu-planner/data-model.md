# Data Model

## Eater Count

- **count**: Positive integer
- **Validation**: Integer from 1 through 8
- **Source**: User input

## Recipe

- **id**: Stable normalized identifier
- **name**: Display name
- **sourceUrl**: Approved Chefkoch source location
- **sourceAttribution**: Required attribution label
- **vegetarian**: Boolean, derived and reviewed by the validation rule
- **preparationTimeMinutes**: Integer capped at 30
- **sourceServings**: Positive number used to calculate scaled quantities
- **ingredients**: One or more normalized ingredient records
- **preparationSteps**: Ordered instruction records
- **cacheStatus**: Fresh or stale; stale records may be shown only when the result set is labeled as cached
- **photoUrl**: Approved representative photo URL
- **photoAltText**: Localized accessible photo description
- **nameTranslations**: English and German display names

## Ingredient

- **name**: Normalized ingredient name
- **quantity**: Decimal quantity
- **unit**: Optional normalized unit
- **displayQuantity**: Human-readable quantity after scaling
- **sourceOriginalQuantity**: Optional original source quantity for audit
- **nameTranslations**: English and German ingredient names

## Preparation Step

- **position**: Positive integer ordering value
- **instruction**: Complete action for this step
- **instructionTranslations**: English and German step text

## Menu

- **id**: Stable result-set identifier
- **name**: Short menu name
- **preparationTimeMinutes**: Maximum total preparation time
- **ingredients**: Ingredient records scaled for the eater count
- **preparationSteps**: Ordered preparation-step records
- **sourceRecipes**: Source recipe identifiers and attribution
- **photoUrl**: Representative dish photo URL
- **photoAltText**: Localized accessible photo description

## Relationships

- One Eater Count is used to scale many Ingredient records across a Menu.
- One Menu contains many Ingredient records and Preparation Steps.
- One Menu is composed of one or more approved source Recipes.
- A Recipe cache record may produce many Menu results over time.
