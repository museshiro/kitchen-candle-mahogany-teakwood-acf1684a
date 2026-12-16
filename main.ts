import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Amounts check: 5 + 4 + 3 + 2 = 14 g fragrance; 14 / 175 = 8.0% load; 175 + 14 = 189 g fill.
const entry: string = `Kitchen Candle: Mahogany Teakwood (inspired-by)
My own blend from the public notes only — rich mahogany, black teakwood, dark oak, frosted lavender. Not the original formula.

One 200 ml glass jar (75 mm inner diameter), single wick:
- 175 g soy-coconut wax
- 14 g fragrance (8.0% load on wax): 5 g mahogany, 4 g black teakwood, 3 g dark oak, 2 g frosted lavender
- 1 cotton CD-14 wick, centered
Total fill: 189 g. Woods lead; lavender is a cool lift on top.

Melt wax in a double boiler to about 75°C. Off the heat, cool to about 60°C, stir in the 14 g fragrance slowly for 2 minutes. Pour gently into the wicked jar, leaving headspace, wick centered. Let it set undisturbed at room temperature.

Cure 7 days before first burn. Safety: burn first until the melt pool reaches the edges (about 2 hours); never over 4 hours, never unattended, keep away from anything flammable.
`;

const target: string = "/output/entry.txt";

try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry, "utf8");
} catch {
  try {
    writeFileSync("./entry.txt", entry, "utf8");
  } catch {
    // Nothing else to try; never remove the output directory.
  }
}
