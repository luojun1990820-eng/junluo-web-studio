import fs from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const outDir = path.resolve(__dirname, "..", "public", "images");
await fs.mkdir(outDir, { recursive: true });

function svg({ width = 800, height = 600, stops, accent, shapes }) {
  const gradientId = "bg";
  const stopEls = stops
    .map(
      (s, i) =>
        `<stop offset="${Math.round((i / (stops.length - 1)) * 100)}%" stop-color="${s}"/>`
    )
    .join("");
  const shapeEls = shapes
    .map((s) => {
      if (s.type === "circle") {
        return `<circle cx="${s.cx}" cy="${s.cy}" r="${s.r}" fill="${s.fill ?? "#ffffff"}" fill-opacity="${s.opacity ?? 0.12}"/>`;
      }
      if (s.type === "rect") {
        return `<rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="${s.rx ?? 0}" fill="${s.fill ?? "#ffffff"}" fill-opacity="${s.opacity ?? 0.1}"/>`;
      }
      if (s.type === "line") {
        return `<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="${s.stroke ?? "#ffffff"}" stroke-width="${s.width ?? 2}" stroke-opacity="${s.opacity ?? 0.2}"/>`;
      }
      return "";
    })
    .join("");

  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}">
  <defs>
    <linearGradient id="${gradientId}" x1="0" y1="0" x2="1" y2="1">
      ${stopEls}
    </linearGradient>
  </defs>
  <rect width="${width}" height="${height}" fill="url(#${gradientId})"/>
  ${shapeEls}
</svg>`;
}

const images = [
  {
    file: "restaurant.svg",
    stops: ["#f6d365", "#fda085"],
    shapes: [
      { type: "circle", cx: 620, cy: 140, r: 140 },
      { type: "rect", x: 80, y: 380, w: 360, h: 220, rx: 32, opacity: 0.12 },
      { type: "rect", x: 480, y: 460, w: 240, h: 100, rx: 20, opacity: 0.14 },
    ],
  },
  {
    file: "hair-salon.svg",
    stops: ["#fbcfe8", "#e9d5ff"],
    shapes: [
      { type: "circle", cx: 180, cy: 180, r: 120 },
      { type: "rect", x: 520, y: 120, w: 220, h: 360, rx: 24, opacity: 0.14 },
      { type: "rect", x: 120, y: 420, w: 300, h: 120, rx: 24, opacity: 0.1 },
    ],
  },
  {
    file: "dental-clinic.svg",
    stops: ["#bfdbfe", "#e0f2fe"],
    shapes: [
      { type: "circle", cx: 600, cy: 180, r: 130 },
      { type: "rect", x: 100, y: 140, w: 280, h: 360, rx: 28, opacity: 0.16 },
      { type: "rect", x: 460, y: 440, w: 260, h: 120, rx: 20, opacity: 0.12 },
    ],
  },
  {
    file: "cleaning-service.svg",
    stops: ["#99f6e4", "#cffafe"],
    shapes: [
      { type: "circle", cx: 200, cy: 420, r: 150 },
      { type: "rect", x: 500, y: 160, w: 260, h: 320, rx: 24, opacity: 0.14 },
      { type: "rect", x: 120, y: 120, w: 200, h: 140, rx: 20, opacity: 0.1 },
    ],
  },
  {
    file: "auto-repair.svg",
    stops: ["#94a3b8", "#cbd5e1"],
    shapes: [
      { type: "circle", cx: 640, cy: 160, r: 120 },
      { type: "rect", x: 100, y: 360, w: 360, h: 200, rx: 28, opacity: 0.14 },
      { type: "rect", x: 520, y: 400, w: 220, h: 120, rx: 20, opacity: 0.12 },
    ],
  },
  {
    file: "pet-grooming.svg",
    stops: ["#fde68a", "#fed7aa"],
    shapes: [
      { type: "circle", cx: 180, cy: 200, r: 130 },
      { type: "rect", x: 480, y: 140, w: 260, h: 340, rx: 28, opacity: 0.13 },
      { type: "rect", x: 160, y: 440, w: 240, h: 120, rx: 20, opacity: 0.1 },
    ],
  },
  {
    file: "fitness.svg",
    stops: ["#fdba74", "#fca5a5"],
    shapes: [
      { type: "circle", cx: 620, cy: 150, r: 130 },
      { type: "rect", x: 120, y: 380, w: 340, h: 180, rx: 28, opacity: 0.13 },
      { type: "rect", x: 500, y: 460, w: 220, h: 100, rx: 20, opacity: 0.11 },
    ],
  },
  {
    file: "professional-services.svg",
    stops: ["#c7d2fe", "#e0e7ff"],
    shapes: [
      { type: "circle", cx: 200, cy: 180, r: 120 },
      { type: "rect", x: 520, y: 120, w: 240, h: 360, rx: 24, opacity: 0.14 },
      { type: "rect", x: 140, y: 420, w: 280, h: 120, rx: 20, opacity: 0.1 },
    ],
  },
  // Services
  {
    file: "design.svg",
    stops: ["#e5e5e5", "#d4d4d4"],
    shapes: [
      { type: "rect", x: 200, y: 140, w: 400, h: 320, rx: 24, opacity: 0.25 },
      { type: "circle", cx: 400, cy: 300, r: 60, opacity: 0.2 },
      { type: "rect", x: 320, y: 260, w: 160, h: 80, rx: 16, opacity: 0.2 },
    ],
  },
  {
    file: "development.svg",
    stops: ["#e5e5e5", "#d4d4d4"],
    shapes: [
      { type: "rect", x: 160, y: 160, w: 480, h: 280, rx: 24, opacity: 0.25 },
      { type: "rect", x: 220, y: 220, w: 360, h: 24, rx: 8, opacity: 0.18 },
      { type: "rect", x: 220, y: 280, w: 260, h: 24, rx: 8, opacity: 0.18 },
      { type: "rect", x: 220, y: 340, w: 320, h: 24, rx: 8, opacity: 0.18 },
    ],
  },
  {
    file: "redesign.svg",
    stops: ["#e5e5e5", "#d4d4d4"],
    shapes: [
      { type: "rect", x: 140, y: 180, w: 240, h: 240, rx: 16, opacity: 0.18 },
      { type: "rect", x: 420, y: 180, w: 240, h: 240, rx: 16, opacity: 0.25 },
      { type: "line", x1: 400, y1: 180, x2: 400, y2: 420, width: 3, opacity: 0.25 },
    ],
  },
  {
    file: "mobile.svg",
    stops: ["#e5e5e5", "#d4d4d4"],
    shapes: [
      { type: "rect", x: 300, y: 120, w: 200, h: 360, rx: 28, opacity: 0.25 },
      { type: "rect", x: 330, y: 170, w: 140, h: 220, rx: 8, opacity: 0.18 },
      { type: "circle", cx: 400, cy: 430, r: 20, opacity: 0.2 },
    ],
  },
  {
    file: "contact.svg",
    stops: ["#e5e5e5", "#d4d4d4"],
    shapes: [
      { type: "rect", x: 180, y: 200, w: 440, h: 200, rx: 24, opacity: 0.25 },
      { type: "circle", cx: 280, cy: 300, r: 40, opacity: 0.2 },
      { type: "rect", x: 360, y: 270, w: 200, h: 20, rx: 6, opacity: 0.18 },
      { type: "rect", x: 360, y: 310, w: 160, h: 20, rx: 6, opacity: 0.18 },
    ],
  },
  {
    file: "maps.svg",
    stops: ["#e5e5e5", "#d4d4d4"],
    shapes: [
      { type: "rect", x: 160, y: 140, w: 480, h: 320, rx: 24, opacity: 0.2 },
      { type: "circle", cx: 400, cy: 300, r: 50, opacity: 0.25 },
      { type: "line", x1: 200, y1: 200, x2: 600, y2: 400, width: 2, opacity: 0.15 },
      { type: "line", x1: 600, y1: 200, x2: 200, y2: 400, width: 2, opacity: 0.15 },
    ],
  },
  {
    file: "seo.svg",
    stops: ["#e5e5e5", "#d4d4d4"],
    shapes: [
      { type: "circle", cx: 360, cy: 260, r: 110, opacity: 0.18 },
      { type: "line", x1: 450, y1: 350, x2: 560, y2: 460, width: 6, opacity: 0.25 },
      { type: "circle", cx: 570, cy: 470, r: 30, opacity: 0.25 },
    ],
  },
  {
    file: "deploy.svg",
    stops: ["#e5e5e5", "#d4d4d4"],
    shapes: [
      { type: "rect", x: 220, y: 260, w: 360, h: 120, rx: 20, opacity: 0.25 },
      { type: "circle", cx: 400, cy: 220, r: 60, opacity: 0.18 },
      { type: "rect", x: 300, y: 300, w: 200, h: 40, rx: 8, opacity: 0.18 },
    ],
  },
  // How it works
  {
    file: "step-1.svg",
    stops: ["#f3f4f6", "#e5e7eb"],
    shapes: [
      { type: "rect", x: 200, y: 200, w: 400, h: 200, rx: 24, opacity: 0.25 },
      { type: "circle", cx: 300, cy: 300, r: 40, opacity: 0.18 },
      { type: "rect", x: 380, y: 270, w: 160, h: 20, rx: 6, opacity: 0.15 },
      { type: "rect", x: 380, y: 310, w: 120, h: 20, rx: 6, opacity: 0.15 },
    ],
  },
  {
    file: "step-2.svg",
    stops: ["#f3f4f6", "#e5e7eb"],
    shapes: [
      { type: "rect", x: 160, y: 160, w: 480, h: 280, rx: 24, opacity: 0.25 },
      { type: "rect", x: 240, y: 220, w: 320, h: 20, rx: 6, opacity: 0.15 },
      { type: "rect", x: 240, y: 270, w: 240, h: 20, rx: 6, opacity: 0.15 },
      { type: "rect", x: 240, y: 320, w: 280, h: 20, rx: 6, opacity: 0.15 },
    ],
  },
  {
    file: "step-3.svg",
    stops: ["#f3f4f6", "#e5e7eb"],
    shapes: [
      { type: "rect", x: 180, y: 180, w: 440, h: 240, rx: 24, opacity: 0.25 },
      { type: "circle", cx: 280, cy: 300, r: 36, opacity: 0.2 },
      { type: "circle", cx: 400, cy: 300, r: 36, opacity: 0.2 },
      { type: "circle", cx: 520, cy: 300, r: 36, opacity: 0.2 },
    ],
  },
  {
    file: "step-4.svg",
    stops: ["#f3f4f6", "#e5e7eb"],
    shapes: [
      { type: "rect", x: 200, y: 220, w: 400, h: 160, rx: 24, opacity: 0.25 },
      { type: "circle", cx: 400, cy: 300, r: 50, opacity: 0.18 },
      { type: "rect", x: 300, y: 360, w: 200, h: 20, rx: 6, opacity: 0.15 },
    ],
  },
  // About
  {
    file: "about-studio.svg",
    stops: ["#e5e5e5", "#d4d4d4"],
    shapes: [
      { type: "rect", x: 140, y: 180, w: 520, h: 240, rx: 24, opacity: 0.25 },
      { type: "rect", x: 200, y: 240, w: 200, h: 120, rx: 12, opacity: 0.18 },
      { type: "rect", x: 440, y: 240, w: 180, h: 120, rx: 12, opacity: 0.18 },
    ],
  },
  {
    file: "about-dev.svg",
    stops: ["#e5e5e5", "#d4d4d4"],
    shapes: [
      { type: "rect", x: 180, y: 160, w: 440, h: 280, rx: 24, opacity: 0.25 },
      { type: "rect", x: 240, y: 220, w: 320, h: 20, rx: 6, opacity: 0.18 },
      { type: "rect", x: 240, y: 270, w: 260, h: 20, rx: 6, opacity: 0.18 },
      { type: "rect", x: 240, y: 320, w: 300, h: 20, rx: 6, opacity: 0.18 },
    ],
  },
  {
    file: "about-mobile.svg",
    stops: ["#e5e5e5", "#d4d4d4"],
    shapes: [
      { type: "rect", x: 260, y: 120, w: 120, h: 360, rx: 20, opacity: 0.25 },
      { type: "rect", x: 420, y: 160, w: 120, h: 280, rx: 20, opacity: 0.18 },
      { type: "rect", x: 290, y: 170, w: 60, h: 200, rx: 8, opacity: 0.15 },
    ],
  },
  // Redesign
  {
    file: "redesign-old.svg",
    stops: ["#d4d4d4", "#a3a3a3"],
    shapes: [
      { type: "rect", x: 180, y: 160, w: 440, h: 280, rx: 8, opacity: 0.25 },
      { type: "rect", x: 240, y: 220, w: 320, h: 16, rx: 4, opacity: 0.2 },
      { type: "rect", x: 240, y: 260, w: 260, h: 16, rx: 4, opacity: 0.2 },
      { type: "rect", x: 240, y: 300, w: 300, h: 16, rx: 4, opacity: 0.2 },
    ],
  },
  {
    file: "redesign-new.svg",
    stops: ["#3b82f6", "#60a5fa"],
    shapes: [
      { type: "rect", x: 180, y: 160, w: 440, h: 280, rx: 24, opacity: 0.25 },
      { type: "rect", x: 240, y: 220, w: 320, h: 20, rx: 6, opacity: 0.2 },
      { type: "rect", x: 240, y: 270, w: 260, h: 20, rx: 6, opacity: 0.2 },
      { type: "rect", x: 240, y: 320, w: 300, h: 20, rx: 6, opacity: 0.2 },
    ],
  },
];

for (const img of images) {
  const content = svg(img);
  await fs.writeFile(path.join(outDir, img.file), content, "utf8");
  console.log(`Generated ${img.file}`);
}

console.log(`\nGenerated ${images.length} SVG images in ${outDir}`);
