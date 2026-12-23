// The echo of the valley, and the long tail behind the glass: eight delay lines that feed each other (a feedback delay network).
// It runs at half the sample rate, because an echo is dark anyway, and sleeps while nothing sounds: a few percent of what a
// convolution of the same length costs. Options: seconds to fall 60 dB, size (length of the lines), bright 0..1, hits [[seconds, gain]]
// for single echoes that come back from the mountains.
const LINES = [1433, 1601, 1867, 2053, 2251, 2399, 2617, 2797], SOFT = [142, 379, 107, 277], N = 8192, HALF = Math.SQRT1_2 / 2;

class Echo extends AudioWorkletProcessor {
  constructor({ processorOptions: { seconds = 3, size = 1, bright = .5, hits = [] } }) {
    super(); const fs = sampleRate / 2, k = fs / 24000;
    this.len = Int32Array.from(LINES, n => Math.min(N - 40, Math.round(n * k * size))); this.gain = Float64Array.from(this.len, n => 10 ** (-3 * n / seconds / fs)); this.damp = .10 + .75 * bright;
    this.mem = new Float32Array(8 * N); this.low = new Float64Array(8); this.s = new Float64Array(8);
    this.soft = SOFT.map(n => Math.round(n * k)); this.smear = new Float32Array(8 * 1024);
    this.far = hits.length && new Float32Array(65536); this.hits = hits.map(([t, g]) => ({ n: Math.round(t * fs), g, l: 0 }));
    this.i = 0; this.quiet = 1e9; this.hp = [0, 0]; this.old = [0, 0]; this.now = new Float64Array(4); this.step = new Float64Array(4); for (let j = 0; j < 4; j++) this.now[j] = this.drift(j, 0);
  }
  drift(k, i) { return this.len[k] + 9 + 8 * Math.sin(i * (.000031 + k * .000013) + k * 1.7); } // four of the lines slowly change length: no metal, a shimmer
  process([input], [out]) {
    const n = out[0].length, a = input[0], b = input[1] || a; let loud = 0;
    if (a) for (let j = 0; j < n; j += 8) loud = Math.max(loud, Math.abs(a[j]), Math.abs(b[j]));
    if (loud > 1e-6) this.quiet = 0; else if (this.quiet > 2e4) return true; // asleep: the output stays silent
    const { len, gain, damp, mem, low, s, soft, smear, far, hits, now, step } = this, A = out[0], B = out[1] || out[0]; let i = this.i, peak = 0, [hl, hr] = this.hp, [pl, pr] = this.old;
    for (let k = 0; k < 4; k++) step[k] = (this.drift(k, i + n / 2) - now[k]) / (n / 2);
    for (let j = 0; j < n; j += 2, i++) {
      // in: half rate, without the lowest rumble, smeared by short all-pass filters so that a click does not come back as clicks
      let l = 0, r = 0; if (a) { l = (a[j] + a[j + 1]) * .5; r = (b[j] + b[j + 1]) * .5; } l -= hl += (l - hl) * .03; r -= hr += (r - hr) * .03;
      if (far) { far[i & 65535] = (l + r) * .5; for (let k = 0; k < hits.length; k++) { const h = hits[k]; h.l += (far[(i - h.n) & 65535] - h.l) * .22; const v = h.l * h.g; if (k & 1) { l += v; r += v * .3; } else { r += v; l += v * .3; } } }
      for (let k = 0; k < 4; k++) { const x = k * 2048, y = x + 1024, m = k < 2 ? .7 : .55, d = smear[x + ((i - soft[k]) & 1023)], e = smear[y + ((i - soft[k] - 7) & 1023)], v = l - m * d, w = r - m * e; smear[x + (i & 1023)] = v; smear[y + (i & 1023)] = w; l = d + m * v; r = e + m * w; }
      for (let k = 0; k < 8; k++) {
        const o = k * N; let v; if (k < 4) { const d = now[k] += step[k], f = d | 0, g = d - f; v = mem[o + ((i - f) & (N - 1))] * (1 - g) + mem[o + ((i - f - 1) & (N - 1))] * g; } else v = mem[o + ((i - len[k]) & (N - 1))];
        s[k] = (low[k] += (v - low[k]) * damp) * gain[k];
      }
      const s0 = s[0], s1 = s[1], s2 = s[2], s3 = s[3], s4 = s[4], s5 = s[5], s6 = s[6], s7 = s[7], L = s0 - s2 + s4 - s6, R = s1 - s3 + s5 - s7;
      // every line feeds every other: a Hadamard matrix in three rounds of sums and differences
      const a0 = s0 + s1, a1 = s0 - s1, a2 = s2 + s3, a3 = s2 - s3, a4 = s4 + s5, a5 = s4 - s5, a6 = s6 + s7, a7 = s6 - s7, b0 = a0 + a2, b1 = a1 + a3, b2 = a0 - a2, b3 = a1 - a3, b4 = a4 + a6, b5 = a5 + a7, b6 = a4 - a6, b7 = a5 - a7, w = i & (N - 1); l *= .5; r *= .5;
      mem[w] = (b0 + b4) * HALF + l; mem[N + w] = (b1 + b5) * HALF + r; mem[2 * N + w] = (b2 + b6) * HALF - l; mem[3 * N + w] = (b3 + b7) * HALF - r; mem[4 * N + w] = (b0 - b4) * HALF + l; mem[5 * N + w] = (b1 - b5) * HALF + r; mem[6 * N + w] = (b2 - b6) * HALF - l; mem[7 * N + w] = (b3 - b7) * HALF - r;
      A[j] = (pl + L) * .5; A[j + 1] = pl = L; B[j] = (pr + R) * .5; B[j + 1] = pr = R; const e = Math.abs(L) + Math.abs(R); if (e > peak) peak = e;
    }
    if (!(Math.abs(pl) + Math.abs(pr) < 64)) { mem.fill(0); smear.fill(0); low.fill(0); far?.fill?.(0); for (const h of hits) h.l = 0; hl = hr = pl = pr = 0; } // one broken number would go round for ever
    this.i = i; this.hp[0] = hl; this.hp[1] = hr; this.old[0] = pl; this.old[1] = pr; this.quiet = peak > 1.5e-5 || loud > 1e-6 ? 0 : this.quiet + n; return true;
  }
}
registerProcessor('echo', Echo);
