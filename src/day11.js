import { readFileSync } from "node:fs";

const input = readFileSync(process.stdin.fd, "utf-8").trim();

const lines = input.trim().split('\n');

let part1 = 2026;

for (const line of lines) {
    const words = line.split(' ');
    const rhs = words.slice(2);
    const a = rhs[0];
    const b = rhs[2];
    const op = rhs[1];
    let cond = true;
    if (rhs.length > 3) {
        const cmp = rhs[5];
        const val = +rhs[6];
        cond = ((cmp === "<" && part1 < val) || (cmp === ">" && part1 > val))
    }
    if (cond) {
        if (op === "-") {
            part1 = +a - part1;
        } else if (op === "+") {
            part1 += +b;
        }
    }
}

let accs = [[2026, 2026]];
for (const line of lines.reverse()) {
    const words = line.split(' ');
    const rhs = words.slice(2);
    const a = rhs[0];
    const b = rhs[2];
    const op = rhs[1];
    let nextAccs;
    if (op === "-") {
        nextAccs = accs.map(interval => [+a - interval[1], +a - interval[0]])
    } else if (op === "+") {
        nextAccs = accs.map(interval => interval.map((n) => n - +b))
    }
    if (rhs.length > 3) {
        const cmp = rhs[5];
        const val = +rhs[6];
        if (cmp === "<") {
            nextAccs = nextAccs.map(interval => [interval[0], Math.min(interval[1], val - 1)]).concat(accs.map(interval => [Math.max(interval[0], val), interval[1]]))
        } else if (cmp === ">") {
            nextAccs = nextAccs.map(interval => [Math.max(interval[0], val + 1), interval[1]]).concat(accs.map(interval => [interval[0], Math.min(val, interval[1])]))
        }
    }
    nextAccs = nextAccs.filter(interval => interval[0] <= interval[1]).sort((a, b) => a[0] - b[0]);

    accs = [nextAccs[0]];
    for (const interval of nextAccs.slice(1)) {
        const [start, end] = interval;
        const [lastStart, lastEnd] = accs[accs.length - 1];
        if (start - 1 <= lastEnd) {
            if (end > lastEnd) accs[accs.length - 1][1] = end
        }
        else accs.push(interval);
    }
}

const part2 = accs.reduce((p, c) => p + (c[1] - c[0] + 1), 0);

console.log(part1);
console.log(part2);
