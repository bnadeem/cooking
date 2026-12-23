# Batch-Cook Recipes

High-protein, one-pot batch-cook recipes with a servings scaler. Pick a recipe, choose how many meals you want, and every ingredient amount rescales (teaspoons roll up into tablespoons and cups, counted items round sensibly).

**Live site:** https://bnadeem.github.io/cooking/

- Plain HTML, CSS and JavaScript — no build step.
- Recipe data lives in `recipes.js`; scaling and formatting in `scale.js`.
- Tap an ingredient to tick it off while you shop or cook. Your chosen serving size is remembered per recipe in your browser.

To add a recipe, copy an entry in `recipes.js`. Each ingredient is `{ q: amount, u: unit, i: "item" }` (add `hi` for a range), or `{ t: "To serve", i: "item" }` for amounts that don't scale. `base` is how many meals the listed amounts make.
