import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const RECIPE = `LIME-PEANUT TOM YUM NOODLES
1 pack instant noodles, seasoning kept. Broth boost: 1 tbsp peanut butter, 1 tsp fish sauce, juice of 1/2 lime, 1 tsp sriracha. Protein: 1 egg + 50 g firm tofu, cubed, fried 3 min a side. Veg: 40 g shredded carrot, 1 spring onion, sliced; baby spinach. Toppings: 1 tbsp crushed peanuts, 1 tsp chilli oil, coriander.
1. Boil 500 ml water, high heat. Add noodles, cook 2 min, stirring once.
2. Whisk peanut butter, fish sauce, lime and sriracha into the seasoning; stir in, simmer 1 min.
3. Soft-boil the egg: 6 min, then cold water, peel, halve.
4. Add carrot and spinach, 30 sec. Lift noodles into a bowl, pour over broth, add tofu, egg, spring onion, peanuts, chilli oil, coriander.
VARIATIONS: (1) Swap tofu for 60 g cooked prawns. (2) Swap peanut butter for 1 tbsp tahini + 1 tsp honey.
TIPS: (1) Cook noodles 30 sec short of the packet time; they finish in the hot broth. (2) Add lime off the boil so it stays bright. (3) Serve at once; noodles go soggy in 5 min.`;

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe must be 1-1000 characters, got ${RECIPE.length}`);
}

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, RECIPE, "utf8");
