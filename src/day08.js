import { readFileSync } from "node:fs";

const input = readFileSync(process.stdin.fd, "utf-8").trim();

const lines = input.trim().split('\n');

const seed = lines[0].split(': ')[1]
let start = +lines[1].split(': ')[1]
const length = +lines[2].split(': ')[1]

function getChar(i) {
    while (i >= seed.length) {
        const sum = i - seed.length;
        const n = Math.floor((1 + Math.floor(Math.sqrt(1 + 8 * sum))) / 2)
        const xsum = n * (n - 1) / 2
        const offset = sum - xsum;
        const prev = 2 * n - 2 - offset;
        i = prev;
    }
    return seed[i];
}

let part1 = "";
let part2 = "";
for (let i = start - 1; i < start + length - 1; ++i) {
    part1 += getChar(i);
    part2 += getChar(i + 100000000000000);
}

console.log(part1);
console.log(part2);
