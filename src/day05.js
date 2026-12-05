import { readFileSync } from "node:fs";

const input = readFileSync(process.stdin.fd, "utf-8").trim();

const words = input.trim().split(' ');

function parseOp(str) {
    const append = str.match(/\[(\d+)\]/)
    const mult = str.match(/\[\*(\d+)\]/)
    const div = str.match(/\[\/(\d+)\]/)
    const replace = str.match(/\[(\d+)->(\d+)\]/)
    const oct = str.match(/\[oct\]/)
    const bksp = str.match(/\[bksp\]/)
    if (append) {
        return ['append', +append[1]]
    }
    else if (mult) {
        return ['mult', +mult[1]]
    }
    else if (div) {
        return ['div', +div[1]]
    } else if (replace) {
        return ['replace', replace[1], replace[2]];
    } else if (oct) {
        return ['oct']
    } else if (bksp) {
        return ['div', 10];
    }
}

const ops = words.map(e => parseOp(e))

function applyOperation(value, op) {
    switch (op[0]) {
        case 'append':
            return +(value + "" + op[1]);
        case 'mult':
            return value * op[1];
        case 'div':
            return Math.floor(value / op[1]);
        case 'replace':
            return +(value.toString().replaceAll(op[1], op[2]));
        case 'oct':
            return +(value.toString(8));
    }
}

const set = new Set();
const p1set = new Set();

const queue = [[0, 0]];

while (queue.length > 0) {
    const [node, lvl] = queue.shift();
    if (set.has(node)) continue;
    if (lvl <= 3) p1set.add(node);
    set.add(node);

    for (const op of ops) {
        const res = applyOperation(node, op);
        if (set.has(res)) continue;
        if (res < 10000) queue.push([res, lvl + 1]);
    }
}

const part1 = [...p1set.keys()].reduce((p, c) => p + c);
const part2 = [...set.keys()].reduce((p, c) => p + c);

console.log(part1);
console.log(part2);
