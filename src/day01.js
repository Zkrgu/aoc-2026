import { readFileSync } from "node:fs";

const input = readFileSync(process.stdin.fd, "utf-8").trim();

const lines = input.trim().split('\n');

let part1 = 0;
let part2 = 0;

const map = new Map();

for (const line of lines) {
    if (map.has(line)) map.set(line, map.get(line) + 1)
    else map.set(line, 1);
}

const sorted = [...map.entries()].sort((b, a) => a[1] - b[1]).map(e => [+e[0], +e[1]]);
part1 = (sorted.slice(0, 3).reduce((p, c) => p * c[0], 1));
part2 = (sorted.slice(-3).reduce((p, c) => p * c[0], 1));

console.log(part1);
console.log(part2);
