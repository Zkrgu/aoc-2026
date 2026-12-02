import { readFileSync } from "node:fs";

const input = readFileSync(process.stdin.fd, "utf-8").trim();

let part1 = 0;
let part2 = 0;

const patterns = "roygbv";

let curCol = "r";
let dist = 0;

for (const char of input) {
    const curColIndex = patterns.indexOf(curCol);
    const newColIndex = patterns.indexOf(char);

    let stepDist = newColIndex - curColIndex;
    if (stepDist <= 0) stepDist += patterns.length;
    curCol = char;
    dist += stepDist;
}

part1 = dist;

curCol = "r";
dist = 0;

const sortPatterns = patterns.slice(0, 1) + patterns.slice(1).split('').reverse().join();
const sortedInputs = input.split('').sort((a, b) => sortPatterns.indexOf(a) - sortPatterns.indexOf(b))

for (const char of sortedInputs) {
    const curColIndex = patterns.indexOf(curCol);
    const newColIndex = patterns.indexOf(char);

    let stepDist = newColIndex - curColIndex;
    if (stepDist <= 0) stepDist += patterns.length;
    curCol = char;
    dist += stepDist;
}

part2 = dist;

console.log(part1);
console.log(part2);
