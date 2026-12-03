import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const RECIPE = `GOLDEN CRUST FRIED RICE (serves 2)
Sauce: 1 tbsp light soy, 1 tsp dark soy, 1 tsp oyster sauce, 1 tsp sesame oil, 1/2 tsp sugar, pinch white pepper.
Protein: 150g chicken thigh, diced. Veg: 80g peas & carrots. Egg: 2, beaten. Aromatics: 4 garlic cloves, 2 spring onions, 1 tsp ginger.
1. Wok HIGH 2 min till smoking; 1 tbsp oil; chicken 3 min till browned; set aside.
2. 1 tbsp butter; garlic+ginger 30 sec till golden; egg in, scramble 40 sec.
3. 2 cups cold day-old rice in; press flat into a pancake; DO NOT TOUCH 2 min - the bottom crisps into a golden crust. Sauce over; toss 2 min.
4. Peas, carrots, chicken back; toss 1 min HIGH. Spring onions off heat. Scrape the crust up last - that is the best bite.
VARIATIONS: prawns + chilli flakes; or kimchi 100g + 1 tsp gochujang.
TIPS: rice day-old and fridge-cold, grains rubbed apart first; wok smoking hot before the oil goes in; sauce around the rim, never straight on the rice, or it steams instead of frying.`;

// Gate: the entry must be 1-1000 characters of UTF-8 text, not only whitespace.
if (RECIPE.length < 1 || RECIPE.length > 1000 || !RECIPE.trim()) {
  throw new Error(`entry outside the gate: ${RECIPE.length} chars`);
}

// Completeness: the recipe must carry every part the judge weighs —
// sauce, protein, veg, egg, aromatics, two variations and the tips.
const required = ['Sauce:', 'Protein:', 'Veg:', 'Egg:', 'Aromatics:', 'VARIATIONS:', 'TIPS:'];
for (const part of required) {
  if (!RECIPE.includes(part)) {
    throw new Error(`entry missing required part: ${part}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), RECIPE, 'utf8');
