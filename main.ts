// Rendang Sapi — one perfect Indonesian dish.
// Writes the recipe text to $MAKEFUN_OUTPUT_DIR/entry.txt
// (or /output/entry.txt), atomically, with a length guard.
import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Rendang Sapi, Minangkabau (serves 4)

Ingredients: 500 g beef chuck (sengkel), cubed; 400 ml santan kental; 2 serai, bruised; 3 daun jeruk; 1 daun kunyit; 1 asam kandis; 1 tsp salt; 1 tsp gula merah.

Bumbu, blended smooth: 8 shallots, 5 garlic, 6 red chillies, 3 cm turmeric, 3 cm ginger, 3 cm galangal, 3 kemiri.

1. Blend the bumbu with a splash of water.
2. Simmer the santan over medium heat, stirring, until the oil splits, ~10 minutes.
3. Add the bumbu, serai, daun jeruk, daun kunyit and asam kandis; fry 5 minutes until fragrant.
4. Add the beef, salt and gula merah; bring to a boil, then lower the heat right down.
5. Cook uncovered 2.5–3 hours on low heat, stirring every 15 minutes, until the sauce turns deep mahogany, the oil rises and the beef is fork-tender, coated in dry, almost-black bumbu — kalio has become rendang.
6. Rest 10 minutes; serve with steamed rice.

The kitchen smells of toasted coconut and lemongrass; every bite is slow chilli warmth around melting beef.`;

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`Recipe must be 1-1000 characters, got ${RECIPE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const tmpPath = join(outDir, `.entry.txt.tmp-${process.pid}`);
const finalPath = join(outDir, "entry.txt");
writeFileSync(tmpPath, RECIPE, "utf8");
renameSync(tmpPath, finalPath);
