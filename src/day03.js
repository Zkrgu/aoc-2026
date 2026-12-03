import { readFileSync } from "node:fs";

const input = readFileSync(process.stdin.fd, "utf-8").trim();

const grid = input.trim().split('\n').map(e => e.split(''));

let part1 = 0;
let part2 = 0;

for (let y = 0; y < grid.length; ++y) {
    for (let x = 0; x < grid[y].length; ++x) {
        if (grid[y][x] === ".") continue;
        for (let dx = 1; x + dx < grid[y].length && y + dx < grid.length; ++dx) {
            if (grid[y + dx][x + dx] === "#" && grid[y + dx][x] === "#" && grid[y][x + dx] === "#") {
                ++part1;
            }
            for (let dy = 0; y + dx + dy < grid.length && x - dy >= 0; ++dy) {
                const UR = grid[y + dy][x + dx];
                const LR = grid[y + dx + dy][x + dx - dy];
                const LL = grid[y + dx][x - dy]

                if (UR === "#" && LR === "#" && LL === "#") {
                    ++part2;
                }
            }
        }
    }
}

console.log(part1);
console.log(part2);
