import { readdirSync, readFileSync, writeFileSync } from "fs";
const input = process.env.MAKEFUN_INPUT_DIR || "/input";
const output = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(input)[0];
const lines = readFileSync(input + "/" + name, "latin1").split("\n");
lines.pop();
const seen = new Set<string>();
const kept: string[] = [];
for (let i = lines.length - 1; i >= 0; i--) {
  const line = lines[i];
  if (!seen.has(line)) {
    seen.add(line);
    kept.push(line);
  }
}
kept.reverse();
writeFileSync(output + "/" + name.replace(".in", ".out"), kept.join("\n") + "\n", "latin1");
