import { readFileSync } from "node:fs";

const input = readFileSync(process.stdin.fd, "utf-8").trim();

const lines = input.trim().split('\n');

function getShortestSequence(line) {
    for (let i = 1; i <= line.length; ++i) {
        if (line.split('').every((char, j) => {
            if (j < i) return true;

            let firstNonQ = line[j % i];
            for (let k = j % i; firstNonQ === "?" && k < line.length; k += i) {
                firstNonQ = line[k]
            }
            return char === "?" || char === firstNonQ
        })) {
            return i;
        }
    }
}

const part1 = lines.map(e => getShortestSequence(e)).reduce((p, c) => p + c);
const part2 = getShortestSequence(lines.join(''))

console.log(part1);
console.log(part2);
