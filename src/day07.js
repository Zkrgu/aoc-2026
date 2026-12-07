import { readFileSync } from "node:fs";

const input = readFileSync(process.stdin.fd, "utf-8").trim();

const lines = input.trim().split('\n');

const vars = new Set();
const eqs = [];

for (const line of lines) {
    const isAt = line.match(/(\w+) is at (\d+),(\d+)/)
    const isBetween = line.match(/(\w+) is between (\w+) and (\w+)/)
    const deltaFrom = line.match(/(\w+) is ([+-]\d+),([+-]\d+) from (\w+)/)

    if (isAt) {
        vars.add(isAt[1])
        eqs.push([[[isAt[1], 1]], [+isAt[2], +isAt[3]]])
    }
    else if (isBetween) {
        vars.add(isBetween[1])
        vars.add(isBetween[2])
        vars.add(isBetween[3])
        eqs.push([[[isBetween[1], 2], [isBetween[2], -1], [isBetween[3], -1]], [0, 0]])
    }
    else if (deltaFrom) {
        vars.add(deltaFrom[1])
        vars.add(deltaFrom[4])
        eqs.push([[[deltaFrom[1], 1], [deltaFrom[4], -1]], [parseInt(deltaFrom[2]), parseInt(deltaFrom[3])]])
    }
}

const allVars = [...vars.values()]

const rows = [];
for (const eq of eqs) {
    const newRow = new Array(allVars.length + 2).fill(0);

    for (const [name, value] of eq[0]) {
        const idx = allVars.indexOf(name);
        newRow[idx] = value;
    }

    newRow[newRow.length - 2] = eq[1][0];
    newRow[newRow.length - 1] = eq[1][1];

    rows.push(newRow);
}

function gaussElimintate(matrix) {
    const n = matrix[0].length - 2;
    const m = matrix.length;
    let h = 0;
    let k = 0;
    while (h < m && k < n) {
        let imax = -1;
        let max = 0;
        for (let i = h; i < m; ++i) {
            const val = Math.abs(matrix[i][k]);
            if (val > max) {
                imax = i;
                max = val;
            }
        }
        if (imax === -1) {
            ++k
        } else {
            let tmp = matrix[h];
            matrix[h] = matrix[imax];
            matrix[imax] = tmp;
            for (let i = 0; i < m; ++i) {
                if (i === h) continue;
                const f = matrix[i][k] / matrix[h][k];
                matrix[i][k] = 0;
                for (let j = k + 1; j < matrix[0].length; ++j) {
                    matrix[i][j] = matrix[i][j] - matrix[h][j] * f;
                }
            }
            ++h;
            ++k;
        }
    }
}

gaussElimintate(rows);

const map = new Map();

for (const row of rows) {
    let idx = -1;
    for (let i = 0; i < row.length - 2; ++i) {
        if (row[i] !== 0) {
            if (idx === -1) idx = i;
            else {
                idx = -1;
                break;
            }
        }
    }
    if (idx != -1) map.set(allVars[idx], row.slice(-2).map(e => e / row[idx]))
}

console.log(map.get("SHOVEL").join(','));
console.log((map.get("X") ?? []).join(','));
