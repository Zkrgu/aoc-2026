import { readFileSync } from "node:fs";

const input = readFileSync(process.stdin.fd, "utf-8").trim();

const lines = input.trim().split('\n');

const adj = new Map();

function addEdge(node, otherNode) {
    if (adj.has(node)) adj.set(node, adj.get(node).add(otherNode))
    else adj.set(node, new Set([otherNode]));
}

for (const line of lines) {
    const [node, rest] = line.split('-');
    const connectedTo = rest.split(',');

    for (const otherNode of connectedTo) {
        addEdge(node, otherNode);
        addEdge(otherNode, node);
    }
}

const corners = [...adj.entries()].filter(([, v]) => v.size === 2);

const sideLength = Math.sqrt(adj.size)
let grid = new Array(sideLength).fill(0)

function bfs(start, end) {
    const queue = [[start, []]];
    const visited = new Set();
    while (queue.length > 0) {
        const [node, path] = queue.shift();
        if (visited.has(node)) continue;
        if (node === end) return [...path, end];
        visited.add(node)
        const neighs = adj.get(node);
        if (neighs.size > 3) continue;
        for (const neigh of neighs) {
            queue.push([neigh, [...path, node]])
        }
    }
}

const posMap = new Map()

const mid = Math.floor(sideLength / 2);
let part1;

for (const [c1] of corners) {
    if (grid[0] !== 0) break;
    for (const [c2] of corners) {
        if (c1 === c2) continue;
        const path = bfs(c1, c2);
        if (path.length === sideLength) {
            let queue = path.map(e => [e, 0]);
            while (queue.length > 0) {
                const [node, depth] = queue.shift();
                if (posMap.has(node)) continue;
                const idx = grid[depth];
                ++grid[depth]

                if (depth === mid && idx === mid) part1 = node;
                posMap.set(node, [idx, depth]);

                for (const neigh of adj.get(node)) {
                    if (posMap.has(neigh)) continue;
                    queue.push([neigh, depth + 1]);
                }
            }
            break;
        }
    }
}

const D4 = [
    [[1, 0],
    [0, 1]],
    [[-1, 0],
    [0, -1]],
    [[1, 0],
    [0, -1]],
    [[-1, 0],
    [0, 1]],
    [[0, -1],
    [1, 0]],
    [[0, 1],
    [-1, 0]],
    [[0, 1],
    [1, 0]],
    [[0, -1],
    [-1, 0]],
]


function transform(vector, matrix) {
    const [[a, b], [c, d]] = matrix;
    const [x, y] = vector;
    return [a * x + b * y, c * x + d * y];
}

const positions = [posMap.get("1"), posMap.get("2"), posMap.get("3"), posMap.get("2026")];

const shouldBe = [[47, 30], [29, 59], [56, 35]];

let part2;

for (const trans of D4) {
    const transPos = positions.map(e => transform(e, trans))

    const diff = transPos.slice(0, shouldBe.length).map((e, i) => [e[0] - shouldBe[i][0], e[1] - shouldBe[i][1]]);

    if (diff.every((e, i) => i === 0 || (e[0] === diff[i - 1][0] && e[1] === diff[i - 1][1]))) {
        part2 = [transPos[3][0] - diff[0][0], transPos[3][1] - diff[0][1]].join(',')
    }

}

console.log(part1);
console.log(part2);
