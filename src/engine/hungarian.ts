/**
 * Solves maximum-weight bipartite assignment using O(n^3) Kuhn-Munkres (Hungarian) algorithm.
 * Returns assigned column index for each row, or -1 if row exceeds available columns.
 */
export function solveMaxWeightAssignment(weights: number[][]): number[] {
  const numRows = weights.length;
  const numCols = numRows > 0 ? (weights[0]?.length ?? 0) : 0;
  if (numRows === 0 || numCols === 0) {
    return new Array(numRows).fill(-1);
  }

  const size = Math.max(numRows, numCols);
  let maxWeight = 0;
  for (let i = 0; i < numRows; i++) {
    for (let j = 0; j < numCols; j++) {
      const val = weights[i]?.[j] ?? 0;
      if (val > maxWeight) maxWeight = val;
    }
  }

  const cost: number[][] = Array.from({ length: size }, (_, i) =>
    Array.from({ length: size }, (_, j) => {
      const w = i < numRows && j < numCols ? (weights[i]?.[j] ?? 0) : 0;
      return maxWeight - w;
    }),
  );

  const u = new Array<number>(size + 1).fill(0);
  const v = new Array<number>(size + 1).fill(0);
  const p = new Array<number>(size + 1).fill(0);
  const way = new Array<number>(size + 1).fill(0);

  for (let i = 1; i <= size; i++) {
    p[0] = i;
    let j0 = 0;
    const minv = new Array<number>(size + 1).fill(Number.POSITIVE_INFINITY);
    const used = new Array<boolean>(size + 1).fill(false);

    do {
      used[j0] = true;
      const i0 = p[j0] ?? 0;
      let delta = Number.POSITIVE_INFINITY;
      let j1 = 0;

      for (let j = 1; j <= size; j++) {
        if (!used[j]) {
          const cur = (cost[i0 - 1]?.[j - 1] ?? 0) - (u[i0] ?? 0) - (v[j] ?? 0);
          if (cur < (minv[j] ?? Number.POSITIVE_INFINITY)) {
            minv[j] = cur;
            way[j] = j0;
          }
          if ((minv[j] ?? Number.POSITIVE_INFINITY) < delta) {
            delta = minv[j] ?? Number.POSITIVE_INFINITY;
            j1 = j;
          }
        }
      }

      for (let j = 0; j <= size; j++) {
        if (used[j]) {
          u[p[j] ?? 0] += delta;
          v[j] -= delta;
        } else {
          minv[j] -= delta;
        }
      }
      j0 = j1;
    } while ((p[j0] ?? 0) !== 0);

    do {
      const j1 = way[j0] ?? 0;
      p[j0] = p[j1] ?? 0;
      j0 = j1;
    } while (j0 !== 0);
  }

  const rowToCol = new Array<number>(numRows).fill(-1);
  for (let j = 1; j <= size; j++) {
    const row = (p[j] ?? 0) - 1;
    const col = j - 1;
    if (row >= 0 && row < numRows && col >= 0 && col < numCols) {
      rowToCol[row] = col;
    }
  }
  return rowToCol;
}
