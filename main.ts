import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(inDir)[0];
const buf = readFileSync(inDir + '/' + name);
const b = new Uint8Array(buf.buffer, buf.byteOffset, buf.length);

// Table sized to the file: at most 2^21 slots, at least 2^10.
let bits = 10;
while (bits < 21 && (1 << bits) < b.length / 2) bits++;
const t = new Int32Array(1 << bits);
const MASK = t.length - 1;
const SHIFT = 32 - bits;

let e = b.length - 1; // index of the final LF; lines end just before it
let w = b.length; // kept lines are compacted backwards from here

lines: for (let s; e > 0; e = s - 1) {
  s = e;
  let h = 0x811c9dc5 | 0;
  while (s > 0 && b[s - 1] !== 10) h = Math.imul(h ^ b[--s], 16777619);
  const n = e - s;
  let p = Math.imul(h, 2654435761) >>> SHIFT;
  let v;
  while ((v = t[p]) !== 0) {
    const q = v - 1;
    if (b[q + n] === 10) {
      let j = 0;
      while (j < n && b[s + j] === b[q + j]) j++;
      if (j === n) continue lines; // seen later in the file: drop this copy
    }
    p = (p + 1) & MASK;
  }
  w -= n + 1;
  t[p] = w + 1;
  if (w !== s) for (let j = n; j >= 0; j--) b[w + j] = b[s + j];
}

writeFileSync(outDir + '/' + name.slice(0, -2) + 'out', buf.subarray(w));
