import { readFileSync } from "node:fs";

const input = readFileSync(process.stdin.fd, "utf-8").trim();

const lines = input.trim().split('\n');

function getShortestSequence(line) {
    for (let i = 1; i <= line.length; ++i) {
        if (line.split('').every((char, j) => {

            let firstNonQ = line[j % i];
            for (let k = 0; k < (line.length / i); ++k) {
                firstNonQ = line[(j % i) + i * k]
                if (firstNonQ !== "?") break;
            }
            return char === "?" || line[j] === firstNonQ || firstNonQ === "?"
        })) {
            return i;
        }
    }
}

const part1 = lines.map(e => getShortestSequence(e)).reduce((p, c) => p + c);
const part2 = getShortestSequence(lines.join(''))

console.log(part1);
console.log(part2);
