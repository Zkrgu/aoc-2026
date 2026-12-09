import { readFileSync } from "node:fs";

const input = readFileSync(process.stdin.fd, "utf-8").trim();

const grid = input.trim().split('\n').map(e => e.split(''));

const height = grid.length;
const width = grid[0].length;

const baseTime = new Map([
    ['|', 2],
    ['-', 3],
    ['F', 5],
    ['7', 7],
    ['L', 11],
    ['J', 13],
])

function getPrintTime(x, y, trace) {
    const base = baseTime.get(trace);
    return base * (1 + 1000 * x + y);
}

function applyTrivial(grid) {
    let changed = true;
    while (changed) {
        changed = false;
        for (let y = 0; y < height; ++y) {
            for (let x = 0; x < width; ++x) {
                if (grid[y][x] != '.') continue;
                const candidate = findCandidates(x, y, grid);
                if (Array.isArray(candidate)) continue;
                grid[y][x] = candidate;
                changed = true;
            }
        }
    }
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


applyTrivial(grid)
console.log(getTotalPrintTime(grid));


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
    switch (arr.sort().join('')) {
        case 'DL':
            return '7'
        case 'DR':
            return 'F'
        case 'DU':
            return '|'
        case 'LR':
            return '-'
        case 'LU':
            return 'J'
        case 'RU':
            return 'L'
    }
}

function copyGrid(grid) {
    return grid.map(e => e.join('').split(''));
}

function tryBacktracking(grid) {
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
                        newGrid[y][x] = newSymb;
                        applyTrivial(newGrid);
                        if (hasLoop(newGrid) === "loop") continue;
                        const ret = tryBacktracking(newGrid)
                        if (ret) return ret;
                    }
                }
                return false;
            }
        }
    }
    if (isComplete(grid)) return grid;
}

const newGrid = tryBacktracking(grid);
console.log(getTotalPrintTime(newGrid));

function hasLoop(grid) {
    const visited = new Set();
    const wallCount = grid.reduce((p, c) => p + c.reduce((q, d) => q + (d == "#" ? 1 : 0), 0), 0);
    const cellCount = width * height - wallCount;


    for (let y = 0; y < height; ++y)
        for (let x = 0; x < width; ++x) {
            if (grid[y][x] === "#" || grid[y][x] === ".") continue
            if (visited.has(`${x},${y}`)) continue;
            const queue = [[x, y]];

            while (queue.length > 0) {
                const node = queue.shift();
                const key = node.join(',');
                if (visited.has(key)) continue;
                visited.add(key);
                const symb = grid[node[1]][node[0]]
                const neighs = getNeigh(node[0], node[1], symb);
                let added = 0;
                for (const neigh of neighs) {
                    const nkey = neigh.join(',');
                    if (visited.has(nkey)) continue;
                    ++added;
                    queue.push(neigh);
                }
                if (added == 0 && neighs.length > 0 && visited.size !== cellCount) {
                    return 'loop';
                }
            }
        }
}

function isComplete(grid) {
    const queue = [[0, 0]];

    const visited = new Set();

    const wallCount = grid.reduce((p, c) => p + c.reduce((q, d) => q + (d == "#" ? 1 : 0), 0), 0);
    const cellCount = width * height - wallCount;

    while (queue.length > 0) {
        const node = queue.shift();
        const key = node.join(',');
        if (visited.has(key)) continue;
        visited.add(key);
        const symb = grid[node[1]][node[0]]
        const neighs = getNeigh(node[0], node[1], symb);
        let added = 0;
        for (const neigh of neighs) {
            const nkey = neigh.join(',');
            if (visited.has(nkey)) continue;
            ++added;
            queue.push(neigh);
        }
        if (added == 0 && neighs.length > 0 && visited.size !== cellCount) {
            return 'loop';
        }
    }
    return visited.size == cellCount;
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
