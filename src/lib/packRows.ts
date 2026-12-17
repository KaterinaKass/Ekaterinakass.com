/**
 * Раскладка элементов для flex-wrap без «дыр» в конце строк (телефон).
 * Перебором (динамика по подмножествам, до ~16 элементов) ищется разбиение на строки, где свободное место
 * в строках распределено как можно ровнее (минимум суммы квадратов пустот). Строка с самой большой пустотой
 * ставится последней — там неровный край выглядит естественно. Возвращает строки как списки индексов.
 */
export function packRowsGrouped(widths: number[], rowWidth: number, gap: number): number[][] {
  const n = widths.length;
  if (n === 0) return [];
  if (n > 16) return [widths.map((_, i) => i)];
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

/** То же, плоским списком индексов. */
export function packRows(widths: number[], rowWidth: number, gap: number): number[] {
  return packRowsGrouped(widths, rowWidth, gap).flat();
}

export const PACK_MQ = "(max-width: 767px)";
