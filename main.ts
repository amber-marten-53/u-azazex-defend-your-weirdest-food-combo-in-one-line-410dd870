import { writeFileSync, mkdirSync } from "node:fs";

function main() {
  // One-line defense of a weird food combo under 200 chars
  // Must name the foods, give a concrete reason (texture/temperature/contrast/memory), be funny/original
  const message = "Peanut butter on a cheeseburger: the salt-crunch of nuts cuts the grease like a flavor reset button, and the melt makes every bite taste like the first.";

  const outputDir = "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(`${outputDir}/entry.txt`, message, "utf-8");
  console.log("Entry written:", message);
}

main();