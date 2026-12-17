/**
 * Раскладка элементов для flex-wrap без «дыр» в конце строк.
 * Перебором (динамика по подмножествам, до ~16 элементов) ищется разбиение на строки, где свободное место
 * в строках распределено как можно ровнее (минимум суммы квадратов пустот). Строка с самой большой пустотой
 * ставится последней — там неровный край выглядит естественно. Возвращает строки как списки индексов.
 */
export function packRowsGrouped(widths: number[], rowWidth: number, gap: number): number[][] {
  const n = widths.length;
  if (n === 0) return [];
  if (n > 16) return packRowsHeuristic(widths, rowWidth, gap);
  const full = (1 << n) - 1;
  // ширина строки для каждого подмножества (или -1, если не влезает)
  const rowW = new Float64Array(1 << n);
  const count = new Uint8Array(1 << n);
  for (let m = 1; m <= full; m++) {
    const low = m & -m;
    const i = 31 - Math.clz32(low);
    const prev = m ^ low;
    count[m] = count[prev] + 1;
    rowW[m] = prev === 0 ? widths[i] : rowW[prev] < 0 ? -1 : rowW[prev] + gap + widths[i];
    if (rowW[m] > rowWidth + 0.5) rowW[m] = -1;
  }
  const cost = new Float64Array(1 << n).fill(Infinity);
  const pick = new Int32Array(1 << n);
  cost[0] = 0;
  for (let m = 0; m < full; m++) {
    if (cost[m] === Infinity) continue;
    const rest = full ^ m;
    // строка обязательно содержит младший из оставшихся элементов — так каждое разбиение считается один раз
    const low = rest & -rest;
    const others = rest ^ low;
    for (let s = others; ; s = (s - 1) & others) {
      const row = s | low;
      if (rowW[row] >= 0) {
        const left = rowWidth - rowW[row];
        const c = cost[m] + left * left;
        if (c < cost[m | row]) {
          cost[m | row] = c;
          pick[m | row] = row;
        }
      }
      if (s === 0) break;
    }
  }
  const rows: number[][] = [];
  for (let m = full; m; m ^= pick[m]) {
    const row: number[] = [];
    for (let i = 0; i < n; i++) if (pick[m] & (1 << i)) row.push(i);
    // внутри строки — сначала широкие
    row.sort((a, b) => widths[b] - widths[a]);
    rows.push(row);
  }
  const used = (r: number[]) => r.reduce((s, i) => s + widths[i], 0) + gap * (r.length - 1);
  // самые плотные строки сверху, самая свободная — внизу
  rows.sort((a, b) => used(b) - used(a));
  return rows;
}

/** Для больших наборов (перебор слишком долгий): «лучшее место» по убыванию ширины, затем обмены и переносы
 *  между строками, пока сумма квадратов пустот уменьшается. Результат — как у packRowsGrouped. */
function packRowsHeuristic(widths: number[], rowWidth: number, gap: number): number[][] {
  const used = (r: number[]) => (r.length ? r.reduce((s, i) => s + widths[i], 0) + gap * (r.length - 1) : 0);
  const rows: number[][] = [];
  [...widths.keys()]
    .sort((a, b) => widths[b] - widths[a])
    .forEach((i) => {
      let best = -1;
      let bestLeft = Infinity;
      rows.forEach((r, k) => {
        const left = rowWidth - used(r) - gap - widths[i];
        if (left >= -0.5 && left < bestLeft) [best, bestLeft] = [k, left];
      });
      if (best < 0) rows.push([i]);
      else rows[best].push(i);
    });
  const cost = (r: number[]) => (rowWidth - used(r)) ** 2;
  for (let pass = 0, improved = true; improved && pass < 200; pass++) {
    improved = false;
    for (let x = 0; x < rows.length && !improved; x++)
      for (let y = 0; y < rows.length && !improved; y++) {
        if (x === y) continue;
        const A = rows[x];
        const B = rows[y];
        const before = cost(A) + cost(B);
        for (let a = 0; a < A.length && !improved; a++) {
          // перенос элемента из A в B
          if (A.length > 1) {
            const nA = A.filter((_, k) => k !== a);
            const nB = [...B, A[a]];
            if (used(nB) <= rowWidth + 0.5 && cost(nA) + cost(nB) < before - 0.5) {
              [rows[x], rows[y], improved] = [nA, nB, true];
              break;
            }
          }
          // обмен элементами A и B
          for (let b = 0; b < B.length; b++) {
            const nA = A.map((v, k) => (k === a ? B[b] : v));
            const nB = B.map((v, k) => (k === b ? A[a] : v));
            if (used(nA) <= rowWidth + 0.5 && used(nB) <= rowWidth + 0.5 && cost(nA) + cost(nB) < before - 0.5) {
              [rows[x], rows[y], improved] = [nA, nB, true];
              break;
            }
          }
        }
      }
  }
  rows.forEach((r) => r.sort((a, b) => widths[b] - widths[a]));
  rows.sort((a, b) => used(b) - used(a));
  return rows;
}

/** То же, плоским списком индексов. */
export function packRows(widths: number[], rowWidth: number, gap: number): number[] {
  return packRowsGrouped(widths, rowWidth, gap).flat();
}

export const PACK_MQ = "(max-width: 767px)";
