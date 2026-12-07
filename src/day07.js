import { readFileSync } from "node:fs";

const input = readFileSync(process.stdin.fd, "utf-8").trim();

const lines = input.trim().split('\n');

const eqs = [];

for (const line of lines) {
    const isAt = line.match(/(\w+) is at (\d+),(\d+)/)
    const isBetween = line.match(/(\w+) is between (\w+) and (\w+)/)
    const deltaFrom = line.match(/(\w+) is ([+-]\d+),([+-]\d+) from (\w+)/)

    if (isAt) {
        eqs.push({
            [isAt[1]]: 1,
            x: +isAt[2],
            y: +isAt[3]
        })
    }
    else if (isBetween) {
        eqs.push({
            [isBetween[1]]: 2,
            [isBetween[2]]: -1,
            [isBetween[3]]: -1,
            x: 0,
            y: 0
        })
    }
    else if (deltaFrom) {
        eqs.push({
            [deltaFrom[1]]: 1,
            [deltaFrom[4]]: -1,
            x: parseInt(deltaFrom[2]),
            y: parseInt(deltaFrom[3]),
        })
    }
}

for (const eq of eqs) {
    const [pivot, val] = Object.entries(eq).find(([k, v]) => k !== "x" && k !== "y" && v !== 0);
    Object.keys(eq).forEach(key => eq[key] /= val);
    for (const eq2 of eqs) {
        if (eq === eq2) continue;
        const val2 = eq2[pivot];
        if (val2 === undefined) continue;
        Object.keys(eq).forEach(key => eq2[key] = (eq2[key] ?? 0) - eq[key] * val2);
    }
}

const shovel = eqs.find(eq => eq.hasOwnProperty("SHOVEL"))
const x = eqs.find(eq => eq.hasOwnProperty("X"))
console.log(`${shovel.x},${shovel.y}`);
console.log(`${x.x},${x.y}`);
