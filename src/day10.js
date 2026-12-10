import { readFileSync } from "node:fs";

const input = readFileSync(process.stdin.fd, "utf-8").trim();

const mazes = input.trim().split('\n\n').map(e => e.split('\n').map(f => f.split('')));

let part1 = 1;
let part2 = 1;

for (const maze of mazes) {
    let starts = [];
    let ends = [];

    for (let y = 0; y < maze.length; ++y) {
        for (let x = 0; x < maze[0].length; ++x) {
            if (maze[y][x] === "@") starts.push([x, y]);
            else if (maze[y][x] === "S") ends.push([x, y]);
        }
    }

    const dist = new Map(ends.map(end => [end.join(','), 0]));
    const queue = ends

    while (queue.length > 0) {
        const node = queue.shift();
        for (const neigh of getNeighs(maze, node)) {
            if (dist.has(neigh.join(','))) continue
            dist.set(neigh.join(','), dist.get(node.join(',')) + 1);
            queue.push(neigh)
        }
    }

    let psum = 0;

    for (const start of starts) {
        psum += dist.get(start.join(','));
    }

    const p2Num = searchAtTheSameTime(maze, dist, starts);
    part1 *= psum;
    part2 *= p2Num;
}

function searchAtTheSameTime(maze, dist, starts) {
    let queue = [[max(starts, dist), starts, 0]];
    const best = new Map();

    while (queue.length > 0) {
        const [_, nodes, depth] = queue.shift();
        const key = nodes.map(e => e.join(',')).join(';');
        const bestsc = best.get(key) ?? Number.POSITIVE_INFINITY;
        if (depth > bestsc) continue;

        if (nodes.every(node => maze[node[1]][node[0]] === "S")) return depth;

        for (const neigh of getMultNeighs(maze, nodes)) {
            const nKey = neigh.map(e => e.join(',')).join(';');
            const bestnsc = best.get(nKey) ?? Number.POSITIVE_INFINITY;
            if (depth + 1 < bestnsc) {
                best.set(nKey, depth + 1)
                insertSorted(queue, [depth + 1 + max(neigh, dist), neigh, depth + 1])
            }
        }
    }
    return -1;
}

function max(nodes, dist) {
    return Math.max(...nodes.map(e => dist.get(e.join(','))));
}


function insertSorted(array, val) {
    let low = 0;
    let high = array.length;

    while (low < high) {
        let mid = (low + high) >>> 1;
        if (array[mid][0] < val[0]) low = mid + 1;
        else high = mid;
    }

    array.splice(low, 0, val);
}

function getMultNeighs(maze, nodes) {
    const neighs = [];
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nodeNeighs = [];
        for (const node of nodes) {
            const [x, y] = node;
            if (x + dx >= 0 && x + dx < maze[0].length && y + dy >= 0 && y + dy < maze.length && maze[y + dy][x + dx] != "#") {
                nodeNeighs.push([x + dx, y + dy])
            } else nodeNeighs.push([x, y]);
        }
        neighs.push(nodeNeighs);
    }
    return neighs;
}

function getNeighs(maze, node) {
    const [x, y] = node;
    const neighs = [];
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        if (x + dx >= 0 && x + dx < maze[0].length && y + dy >= 0 && y + dy < maze.length && maze[y + dy][x + dx] != "#") {
            neighs.push([x + dx, y + dy])
        }
    }
    return neighs;
}

console.log(part1);
console.log(part2);
