// The view in setup. One number, the height, decides everything: at 0 it is
// night over the rooftops, at 1 it is daylight above the clouds. A cat walks
// along the roofs and leaps while the view climbs.
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const css = (c, a = 1) => `rgba(${c.map(Math.round)},${a})`;
const smooth = (from, to, x) => {
  const t = Math.max(0, Math.min(1, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};
// Sky at the top, middle and horizon, and the color of the nearest roofs.
const light = [
  ["#08090a", "#17181b", "#4a4c54", "#060607"],
  ["#17181b", "#44464e", "#a5a8b2", "#0c0d0f"],
  ["#777a85", "#b4b7c0", "#f3f4f7", "#3b3d44"],
].map((row) => row.map(hex));
const daylight = [
  ["#8ec8ff", "#c4dcff", "#ffe3ea", "#5a62b8"],
  ["#6db4ff", "#b9d8ff", "#fff0e6", "#5a62b8"],
  ["#4aa0ff", "#a5d2ff", "#ffffff", "#4c58b0"],
].map((row) => row.map(hex));
// A row of houses: flat roofs with a chimney, and pointed ones.
function roofs(seed, size) {
  const tops = [];
  for (let n = 0; tops.length < 241; n++) {
    const wide = Math.round((14 + hash(seed + n) * 14) * size);
    const tall = 0.25 + hash(seed + n * 3 + 1) * 0.45;
    const pointed = hash(seed + n * 5 + 2) > 0.55;
    for (let i = 0; i < wide; i++) {
      const slope = 1 - Math.abs((2 * i) / (wide - 1) - 1);
      tops.push(tall + (pointed ? slope * 0.2 : i > 1 && i < 5 ? 0.09 : 0));
    }
  }
  return tops.slice(0, 241);
}
// Where a cat can walk: over chimneys and gaps, without sudden steps.
function walkway(tops) {
  const near = (list, i, n) => list.slice(Math.max(0, i - n), i + n + 1);
  const high = tops.map((_, i) => Math.max(...near(tops, i, 3)));
  return high.map((_, i) => {
    const part = near(high, i, 4);
    return part.reduce((sum, v) => sum + v, 0) / part.length;
  });
}
function drawCat(c, x, y, step, leap, color) {
  c.save();
  c.translate(x, y - leap * 64);
  c.rotate(-0.2 * leap);
  c.fillStyle = c.strokeStyle = color;
  c.lineCap = "round";
  c.lineWidth = 3.2;
  c.beginPath();
  for (const [i, leg] of [-9, -5, 7, 11].entries()) {
    const swing = Math.sin(step + i * 2.2) * 3.5 * (1 - leap);
    c.moveTo(leg, -11);
    c.lineTo(leg + swing + (i < 2 ? -9 : 9) * leap, -1 - 3 * leap);
  }
  c.moveTo(-12, -15);
  c.quadraticCurveTo(-24, -14, -25 + Math.sin(step / 3) * 4, -29 + 12 * leap);
  c.stroke();
  c.beginPath();
  c.ellipse(0, -14, 14, 6, 0, 0, 2 * Math.PI);
  c.fill();
  c.beginPath();
  c.arc(16, -21, 6.5, 0, 2 * Math.PI);
  c.fill();
  c.beginPath();
  for (const [a, tip, b] of [
    [10, 10.5, 15],
    [16, 21, 22],
  ]) {
    c.moveTo(a, -23);
    c.lineTo(tip, -33);
    c.lineTo(b, -25);
  }
  c.fill();
  c.fillStyle = "#ffd98a";
  c.beginPath();
  c.arc(18.5, -21.5, 1.3, 0, 2 * Math.PI);
  c.fill();
  c.restore();
}
const rows = [
  [292, 150, 0.6, 3],
  [342, 140, 0.75, 41],
  [396, 128, 0.95, 87],
  [462, 112, 1.15, 133],
  [540, 96, 1.4, 211],
].map(([y, tall, size, seed]) => {
  const heights = roofs(seed, size);
  return { y, tall, heights, walk: walkway(heights) };
});
function puff(seed, flat) {
  const canvas = document.createElement("canvas");
  canvas.width = 420;
  canvas.height = 200;
  const c = canvas.getContext("2d");
  for (const [color, drop] of [
    ["170,172,182", 14],
    ["255,255,255", 0],
  ])
    for (let i = 0; i < 64; i++) {
      const u = hash(seed + i) + hash(seed + i + 99) - 1;
      const x = 210 + u * 165;
      const r = (16 + hash(seed + i * 3) * 36) * (1 - Math.abs(u) * 0.5);
      const y =
        142 - hash(seed + i * 7) * (flat ? 20 : 74) * (1 - Math.abs(u)) + drop;
      const g = c.createRadialGradient(x, y - r * 0.25, 0, x, y, r);
      g.addColorStop(0, `rgba(${color},.5)`);
      g.addColorStop(1, `rgba(${color},0)`);
      c.fillStyle = g;
      c.fillRect(x - r, y - r, 2 * r, 2 * r);
    }
  return canvas;
}
class Sky {
  constructor(canvas) {
    this.canvas = canvas;
    this.height = this.target = 0;
    this.still = matchMedia("(prefers-reduced-motion: reduce)");
    this.day = matchMedia("(prefers-color-scheme: light)");
    this.day.addEventListener("change", () => this.run());
    this.clouds = [puff(5), puff(23), puff(61), puff(90, true)];
    this.last = this.leap = 0;
    document.addEventListener("visibilitychange", () => this.run());
  }
  climb(to) {
    this.from = this.height;
    this.target = to;
    this.began = performance.now();
    this.run();
  }
  run() {
    if (this.frame || document.hidden) return;
    const step = (time) => {
      this.frame = null;
      if (document.hidden) return;
      // 30 frames a second is enough for mist and stars.
      if (time - this.last > 30) {
        this.last = time;
        const t = this.still.matches
          ? 1
          : Math.min(1, (time - (this.began ?? 0)) / 1400);
        this.leap = this.from === this.target ? 0 : Math.sin(Math.PI * t);
        const ease = 1 - (1 - t) ** 3;
        this.height =
          (this.from ?? 0) + (this.target - (this.from ?? 0)) * ease;
        this.draw(this.still.matches ? 52000 : time);
        if (this.still.matches) return;
      }
      this.frame = requestAnimationFrame(step);
    };
    this.frame = requestAnimationFrame(step);
  }
  draw(time) {
    const { canvas, height: up } = this;
    const ratio = Math.min(2, devicePixelRatio) || 1;
    const width = Math.round(720 * ratio);
    if (canvas.width !== width) {
      canvas.width = width;
      canvas.height = Math.round(596 * ratio);
    }
    const c = canvas.getContext("2d");
    const half = up < 0.5 ? 0 : 1;
    const t = (up - half * 0.5) / 0.5;
    const day = this.day.matches;
    const colors = day ? daylight : light;
    const [top, middle, horizon, ink] = colors[half].map((color, i) =>
      mix(color, colors[half + 1][i], t),
    );
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    let g = c.createLinearGradient(0, 0, 0, 470);
    g.addColorStop(0, css(top));
    g.addColorStop(0.55, css(middle));
    g.addColorStop(1, css(horizon));
    c.fillStyle = g;
    c.fillRect(0, 0, 720, 600);
    const stars = 1 - smooth(0.1, 0.5, up);
    if (stars > 0 && !day)
      for (let i = 0; i < 120; i++) {
        const y = hash(i + 9) * 340;
        const twinkle = 0.75 + 0.25 * Math.sin(time / 900 + i);
        const size = hash(i + 200) > 0.93 ? 1.9 : 1.05;
        c.fillStyle = `rgba(225,240,255,${stars * (0.2 + 0.7 * hash(i + 50)) * (1 - y / 400) * twinkle})`;
        c.fillRect(hash(i) * 720, y + up * 90, size, size);
      }
    if (stars > 0) {
      c.globalAlpha = stars;
      const moon = 104 + up * 160;
      c.shadowColor = c.fillStyle = day ? "#fff6d0" : "#ffe9d6";
      c.shadowBlur = 46 * ratio;
      c.beginPath();
      c.arc(566, moon, 31, 0, 2 * Math.PI);
      c.fill();
      c.shadowBlur = 0;
      c.fillStyle = "#e9c3bd";
      const craters = [
        [556, -8, 7],
        [576, 9, 5],
        [562, 14, 3],
      ];
      for (const [x, y, r] of day ? [] : craters) {
        c.beginPath();
        c.arc(x, moon + y, r, 0, 2 * Math.PI);
        c.fill();
      }
      c.globalAlpha = 1;
    }
    const glow = 330 - up * 60;
    g = c.createRadialGradient(540, glow, 0, 540, glow, 380);
    g.addColorStop(0, css(mix(horizon, [255, 255, 255], 0.5), 0.5));
    g.addColorStop(1, css(horizon, 0));
    c.fillStyle = g;
    c.fillRect(0, 0, 720, 600);
    const fall = smooth(0.68, 1, up);
    for (const [depth, row] of rows.entries()) {
      const y = row.y + up * 26 * depth + fall * (120 + depth * 95);
      const color = mix(
        mix(horizon, middle, 0.35),
        ink,
        [0.2, 0.42, 0.63, 0.83, 0.97][depth],
      );
      c.beginPath();
      c.moveTo(0, 600);
      for (let i = 0; i <= 240; i++)
        c.lineTo(i * 3, y - (row.heights[i] - 0.42) * row.tall * 1.5);
      c.lineTo(720, 600);
      c.closePath();
      g = c.createLinearGradient(0, y - 80, 0, y + 130);
      g.addColorStop(0, css(color));
      g.addColorStop(
        1,
        css(mix(color, horizon, depth < 4 ? 0.42 - depth * 0.08 : 0)),
      );
      c.fillStyle = g;
      c.fill();
      c.strokeStyle = css(
        mix(color, [255, 255, 255], 0.5),
        0.34 - depth * 0.06,
      );
      c.lineWidth = 1;
      c.stroke();
      const lit = depth && depth < 4 ? 1 - smooth(0.3, 0.7, up) : 0;
      if (lit > 0)
        for (let n = 0; n < 34; n++) {
          if (Math.sin(time / 5000 + n * 7) < -0.7) continue;
          const i = Math.floor(hash(n * 3 + depth * 50) * 236) + 2;
          const under = 16 + Math.floor(hash(n + depth * 90) * 4) * 15;
          c.fillStyle = `rgba(255,206,128,${lit * (0.34 + 0.05 * depth)})`;
          c.fillRect(
            i * 3,
            y - (row.heights[i] - 0.42) * row.tall * 1.5 + under,
            2.5 + depth,
            3.5 + depth,
          );
        }
      if (depth === 2) {
        const x = ((time / 1000) * 20 + 150) % 780;
        const top =
          row.walk[Math.max(0, Math.min(240, Math.round(x / 3 - 10)))];
        const roof = y - (top - 0.42) * row.tall * 1.5;
        drawCat(c, x - 30, roof, time / 130, this.leap, css(ink));
      }
      if (depth < 4 && up < 0.9) {
        const drift = ((time / 1000) * (0.4 + depth * 0.35)) % 360;
        c.globalAlpha = 0.13 * (1 - fall);
        c.drawImage(this.clouds[3], drift - 240, y - 70, 560, 150);
        c.drawImage(this.clouds[3], drift + 150, y - 60, 560, 150);
        c.globalAlpha = 1;
      }
    }
    const cover = smooth(0.66, 0.98, up);
    if (cover <= 0) return;
    c.globalAlpha = cover;
    for (let r = 0; r < 5; r++)
      for (let i = 0; i < 6; i++) {
        const scale = (0.9 + r * 0.32) * 0.8;
        const x =
          ((i * 190 + r * 83 + (time / 1000) * (2 + r * 2.2)) % 1140) - 330;
        const y = 292 + r * 62 + (1 - cover) * 260;
        c.drawImage(this.clouds[(i + r) % 3], x, y, 420 * scale, 200 * scale);
      }
    c.globalAlpha = 1;
    g = c.createLinearGradient(0, 400, 0, 560);
    g.addColorStop(0, "rgba(246,246,249,0)");
    g.addColorStop(1, `rgba(246,246,249,${0.96 * cover})`);
    c.fillStyle = g;
    c.fillRect(0, 400, 720, 200);
  }
}
