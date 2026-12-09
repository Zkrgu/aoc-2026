import { readFileSync } from "node:fs";

const input = readFileSync(process.stdin.fd, "utf-8").trim();

const grid = input.trim().split('\n').map(e => e.split(''));

const height = grid.length;
const width = grid[0].length;
const wallCount = grid.reduce((p, c) => p + c.reduce((q, d) => q + (d == "#" ? 1 : 0), 0), 0);
const cellCount = width * height - wallCount;

function toIdx(x, y) {
    return y * width + x;
}

const baseTime = new Map([
    ['|', 2],
    ['-', 3],
    ['F', 5],
    ['7', 7],
    ['L', 11],
    ['J', 13],
])

const dirsToSymb = new Map([
    ['DL', '7'],
    ['DR', 'F'],
    ['DU', '|'],
    ['LR', '-'],
    ['LU', 'J'],
    ['RU', 'L'],
]);

function getPrintTime(x, y, trace) {
    const base = baseTime.get(trace);
    return base * (1 + 1000 * x + y);
}

function applyTrivial(grid, link, size) {
    let changed = true;
    while (changed) {
        changed = false;
        for (let y = 0; y < height; ++y) {
            for (let x = 0; x < width; ++x) {
                if (grid[y][x] != '.') continue;
                const candidate = findCandidates(x, y, grid);
                if (Array.isArray(candidate)) {
                    if (candidate[0].length > 2) return false;
                    continue;
                }
                const canChange = tryPlace(x, y, grid, candidate, link, size);
                if (!canChange) return false;
                changed = true;
            }
        }
    }
    return true;
}

function getTotalPrintTime(grid) {
    let printTime = 0;
    for (let y = 0; y < height; ++y) {
        for (let x = 0; x < width; ++x) {
            if (![".", "#"].includes(grid[y][x]))
                printTime += getPrintTime(x, y, grid[y][x]);
        }
    }
    return printTime;
}

function findCandidates(x, y, grid) {
    const certain = [];
    const maybe = [];

    if (x > 0) {
        if (["F", "L", "-"].includes(grid[y][x - 1]))
            certain.push("L");
        else if (grid[y][x - 1] === ".")
            maybe.push("L")
    }
    if (x < width - 1) {
        if (["7", "J", "-"].includes(grid[y][x + 1]))
            certain.push("R");
        else if (grid[y][x + 1] === ".")
            maybe.push("R")
    }
    if (y > 0) {
        if (["F", "7", "|"].includes(grid[y - 1][x]))
            certain.push("U");
        else if (grid[y - 1][x] === ".")
            maybe.push("U")
    }
    if (y < height - 1) {
        if (["L", "J", "|"].includes(grid[y + 1][x]))
            certain.push("D");
        else if (grid[y + 1][x] === ".")
            maybe.push("D")
    }
    if (certain.length === 2) {
        return twoToDir(certain);
    }
    const joined = certain.concat(maybe);
    if (joined.length === 2) {
        return twoToDir(joined)
    }
    return [certain, maybe];
}

function twoToDir(arr) {
    return dirsToSymb.get(arr.sort().join(''))
}

function copyGrid(grid) {
    return grid.map(e => e.join('').split(''));
}

const link = grid.flatMap((row, i) => row.map((_, j) => toIdx(j, i)));
const size = new Array(width * height).fill(1);
function find(link, x) {
    if (x == link[x]) return x;
    link[x] = find(link, link[x]);
    return link[x];
}
function unite(link, size, x, y) {
    x = find(link, x);
    y = find(link, y);
    if (size[x] < size[y]) {
        const tmp = x;
        x = y;
        y = tmp;
    }
    size[x] += size[y];
    link[y] = x;
}

function tryPlace(x, y, grid, symb, link, size) {
    const key = toIdx(x, y);
    const neighs = getNeigh(x, y, symb);

    const n1Key = toIdx(...neighs[0])
    const n2Key = toIdx(...neighs[1])

    if (find(link, n1Key) == find(link, n2Key) && size[find(link, n1Key)] !== cellCount - 1) {
        return false;
    }
    grid[y][x] = symb;
    for (const neigh of neighs) {
        const nKey = toIdx(...neigh);
        if (["#", "."].includes(grid[neigh[1]][neigh[0]])) continue;
        unite(link, size, key, nKey);
    }
    return true
}

for (let x = 0; x < width; ++x) for (let y = 0; y < height; ++y) {
    if (["#", "."].includes(grid[y][x])) continue;
    const key = toIdx(x, y);
    for (const neigh of getNeigh(x, y, grid[y][x])) {
        if (["#", "."].includes(grid[neigh[1]][neigh[0]])) continue;
        const nKey = toIdx(...neigh);
        if (find(link, key) === find(link, nKey)) continue;
        unite(link, size, key, nKey);
    }
}

function tryBacktracking(grid, link, size) {
    for (let y = 0; y < height; ++y) {
        for (let x = 0; x < width; ++x) {
            if (grid[y][x] != '.') continue;
            const candidate = findCandidates(x, y, grid);
            if (Array.isArray(candidate)) {
                const first = candidate[0].length > 0 ? candidate[0] : candidate[1]
                for (const dir1 of first) {
                    for (const dir2 of candidate[1]) {
                        if (dir1 === dir2) continue;
                        const newSymb = twoToDir([dir1, dir2]);
                        const newGrid = copyGrid(grid);
                        const newLink = [...link];
                        const newSize = [...size];
                        const placed = tryPlace(x, y, newGrid, newSymb, newLink, newSize);
                        if (!placed) continue;
                        const trivialWorks = applyTrivial(newGrid, newLink, newSize);
                        if (!trivialWorks) continue;
                        const ret = tryBacktracking(newGrid, newLink, newSize);
                        if (ret) return ret;
                    }
                }
                return false;
            }
        }
    }
    return grid;
}

function getNeigh(x, y, symb) {
    switch (symb) {
        case 'F':
            return [[x + 1, y], [x, y + 1]]
        case '7':
            return [[x - 1, y], [x, y + 1]]
        case 'L':
            return [[x + 1, y], [x, y - 1]]
        case 'J':
            return [[x - 1, y], [x, y - 1]]
        case '-':
            return [[x - 1, y], [x + 1, y]]
        case '|':
            return [[x, y - 1], [x, y + 1]]
    }
    return [];
}

applyTrivial(grid, link, size)
console.log(getTotalPrintTime(grid));
const newGrid = tryBacktracking(grid, link, size);
console.log(getTotalPrintTime(newGrid));
