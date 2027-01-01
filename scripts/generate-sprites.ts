// Draws every sprite sheet and icon in dist/assets/images. Run `bun run sprites` after an edit.
import { deflateSync } from "node:zlib";

// One character per logical pixel: "." is transparent, a digit is a stop on the ramp:
// 0 void, 1 hole, 2 panel, 3 danger, 4 beam, 5 debris, 6 ship, 7 text.
type Grid = string[];

const root = new URL("../", import.meta.url);
const css = await Bun.file(new URL("dist/styles/essential.css", root)).text();
const ramp = [...css.matchAll(/--c-[a-z]+:\s*#([0-9a-f]{6})/g)].map((match) => match[1]);
const CLEAR = ramp.length;

const draw = (width: number, height: number, pixel: (x: number, y: number) => string): Grid =>
  Array.from({ length: height }, (_, y) =>
    Array.from({ length: width }, (_, x) => pixel(x, y)).join(""),
  );

const at = (grid: Grid, x: number, y: number) => grid[y]?.[x] ?? ".";

const pad = (grid: Grid, width: number, height: number, left: number, top: number) =>
  draw(width, height, (x, y) => at(grid, x - left, y - top));

// Void edge around the shape, so it stays readable on top of stars and Beams.
const outline = (grid: Grid) =>
  draw(grid[0].length, grid.length, (x, y) => {
    const near = [at(grid, x - 1, y), at(grid, x + 1, y), at(grid, x, y - 1), at(grid, x, y + 1)];
    return at(grid, x, y) === "." && near.some((c) => c !== ".") ? "0" : at(grid, x, y);
  });

const chunk = (type: string, data: Uint8Array) => {
  const body = Buffer.concat([Buffer.from(type), data]);
  const length = Buffer.alloc(4);
  const crc = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  crc.writeUInt32BE(Bun.hash.crc32(body));
  return Buffer.concat([length, body, crc]);
};

const save = async (name: string, frames: Grid[], scale = 1) => {
  const rows = frames[0].map((_, y) => frames.map((frame) => frame[y]).join(""));
  const header = Buffer.alloc(13);
  header.writeUInt32BE(rows[0].length * scale, 0);
  header.writeUInt32BE(rows.length * scale, 4);
  // 8 bits per pixel, indexed colour.
  header.set([8, 3], 8);
  const lines = rows.flatMap((row) => {
    const pixels = [...row].flatMap((c) => Array(scale).fill(c === "." ? CLEAR : Number(c)));
    return Array(scale).fill(Buffer.from([0, ...pixels]));
  });
  const png = Buffer.concat([
    Buffer.from("\x89PNG\r\n\x1a\n", "latin1"),
    chunk("IHDR", header),
    chunk("PLTE", Buffer.from(`${ramp.join("")}000000`, "hex")),
    chunk("tRNS", Buffer.from([...ramp.map(() => 255), 0])),
    chunk("IDAT", deflateSync(Buffer.concat(lines), { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  await Bun.write(new URL(`dist/assets/images/${name}.png`, root), png);
};

// #region Ship: idle A, idle B (lights swap), hit
const hull = [
  ".....4444.....",
  "....477444....",
  "....474444....",
  "....444444....",
  ".666666666666.",
  "66777766666666",
  "56666666666665",
  ".5A55B55A55B5.",
  "...55555555...",
  ".....5555.....",
];
const ship = (a: string, b: string) =>
  outline(
    pad(
      hull.map((row) => row.replace(/A/g, a).replace(/B/g, b)),
      16,
      16,
      1,
      3,
    ),
  );
const idle = ship("7", "4");
await save("ship", [idle, ship("4", "7"), idle.map((row) => row.replace(/\d/g, "7"))]);
await save("favicon", [idle], 8);
await save("app-icon-192", [idle], 12);
await save("app-icon-512", [idle], 32);
// #endregion

// #region Thruster puff
const puff = [
  [
    "....56777765....",
    ".....677776.....",
    ".....567765.....",
    "......6776......",
    "......5665......",
    ".......55.......",
  ],
  [
    "....55677655....",
    "...5667777665...",
    "...5677667765...",
    "....56655665....",
    ".....55..55.....",
    "...5...55...5...",
    "......5..5......",
  ],
  [
    "................",
    "..55........55..",
    ".5665..55..5665.",
    "..55..5..5..55..",
    "................",
    "....5......5....",
    ".......55.......",
    "..5..........5..",
  ],
];
await save(
  "thruster-puff",
  puff.map((frame) => pad(frame, 16, 16, 0, 0)),
);
// #endregion

// #region Debris: one grid ("#" body, "o" crater), quarter turns, lit from the top left each time
const debrisGrid = [
  "....#####.....",
  "..#########...",
  ".###########..",
  ".###oo######..",
  "###oooo######.",
  "###oooo#######",
  "####oo########",
  "##########oo##",
  "##########oo##",
  ".##oo########.",
  ".##oo#######..",
  "..##########..",
  "...########...",
  ".....####.....",
];
const turn = (grid: Grid) => draw(14, 14, (x, y) => at(grid, y, 13 - x));
const light = (grid: Grid) =>
  draw(14, 14, (x, y) => {
    const here = at(grid, x, y);
    const above = at(grid, x - 1, y - 1);
    if (here === ".") return ".";
    if (here === "o") return at(grid, x - 1, y) === "#" && at(grid, x, y - 1) === "#" ? "0" : "3";
    if (at(grid, x + 1, y + 1) === ".") return "3";
    return above === "." || above === "o" ? "6" : "5";
  });
const turns = [debrisGrid];
while (turns.length < 4) turns.push(turn(turns[turns.length - 1]));
const debris = turns.map((grid) => outline(pad(light(grid), 16, 16, 1, 1)));
await save("debris", debris);

// Heavy: a dark riveted slab. Frames are damage taken, so it cracks instead of tumbling.
const heavyGrid = [
  ".############.",
  "##############",
  "##R########R##",
  "##############",
  "##############",
  "####RRRRRR####",
  "####R####R####",
  "####R####R####",
  "####RRRRRR####",
  "##############",
  "##############",
  "##R########R##",
  "##############",
  ".############.",
];
const heavyCracks = [
  ["3,1", "4,2", "4,3", "5,4", "4,5", "3,6", "2,7"],
  ["10,1", "9,2", "9,3", "8,4", "9,5", "10,6", "11,7", "10,8", "9,9", "9,10", "8,11", "8,12"],
  ["4,8", "4,9", "5,10", "4,11", "5,12"],
];
const heavyLit = light(heavyGrid.map((row) => row.replace(/R/g, "#"))).map((row, y) =>
  [...row]
    .map((c, x) => (at(heavyGrid, x, y) === "R" ? "6" : ({ 3: "2", 5: "3", 6: "5" }[c] ?? c)))
    .join(""),
);
const heavy = [0, 1, 2, 3].map((damage) => {
  const cracked = new Set(heavyCracks.slice(0, damage).flat());
  return outline(
    pad(
      draw(14, 14, (x, y) => (cracked.has(`${x},${y}`) ? "0" : at(heavyLit, x, y))),
      16,
      16,
      1,
      1,
    ),
  );
});
await save("debris-heavy", heavy);

// Drifter: a tall spindle with side fins and a blinking eye, so it reads as moving up and down.
const drifterGrid = [
  "......##......",
  ".....####.....",
  ".....####.....",
  "....######....",
  "#...######...#",
  "##.########.##",
  "######EE######",
  "######EE######",
  "##.########.##",
  "#...######...#",
  "....######....",
  ".....####.....",
  ".....####.....",
  "......##......",
];
const drifterLit = light(drifterGrid.map((row) => row.replace(/E/g, "#")));
const drifter = ["7", "7", "0", "0"].map((eye) =>
  outline(
    pad(
      draw(14, 14, (x, y) => (at(drifterGrid, x, y) === "E" ? eye : at(drifterLit, x, y))),
      16,
      16,
      1,
      1,
    ),
  ),
);
await save("debris-drifter", drifter);
// #endregion

// #region Debris disintegrate: it splits around these points and each piece flies outward
const seeds = [
  [11, 10],
  [17, 9],
  [21, 14],
  [15, 15],
  [10, 17],
  [20, 20],
  [14, 21],
];
const whole = pad(light(debrisGrid), 32, 32, 9, 9);
const burst = [
  { travel: 0.12, size: 9, spark: 0 },
  { travel: 0.45, size: 4, spark: 9 },
  { travel: 0.8, size: 3, spark: 12 },
  { travel: 1.1, size: 2.2, spark: 14 },
  { travel: 1.35, size: 1.4, spark: 0 },
  { travel: 1.55, size: 0.7, spark: 0 },
];
const shatter = ({ travel, size, spark }: (typeof burst)[number]) =>
  draw(32, 32, (x, y) => {
    for (const [sx, sy] of seeds) {
      const fromX = x - Math.round((sx - 15.5) * travel);
      const fromY = y - Math.round((sy - 15.5) * travel);
      const reach = Math.hypot(fromX - sx, fromY - sy);
      const nearest = Math.min(...seeds.map(([px, py]) => Math.hypot(fromX - px, fromY - py)));
      if (reach === nearest && reach <= size && at(whole, fromX, fromY) !== ".") {
        return at(whole, fromX, fromY);
      }
    }
    // Eight sparks on a ring, ahead of the pieces.
    const isSpark = [...Array(8).keys()].some((i) => {
      const angle = ((i + 0.5) * Math.PI) / 4;
      return (
        x === Math.round(15.5 + Math.cos(angle) * spark) &&
        y === Math.round(15.5 + Math.sin(angle) * spark)
      );
    });
    return spark && isSpark ? "7" : ".";
  });
await save("debris-disintegrate", burst.map(shatter));
// #endregion

// #region Beam and Event Horizon tiles
await save("beam-tile", [["4", "4", "4", "2", "4", "4", "2", "2"].map((c) => c.repeat(8))]);
await save("gap-cap", [["7", "7", "4", "4"].map((c) => c.repeat(8))]);
await save("event-horizon-rim", [["33333...", ".33333.."]]);
// #endregion

// #region Black Hole vortex: two spiral arms; specks orbit faster on the inner rings
const FRAMES = 6;
const bayer = ["0819", "C4D5", "3B2A", "F7E6"].map((row) => [...row].map((c) => parseInt(c, 16)));
const orbits = [
  { radius: 0.42, count: 3 },
  { radius: 0.62, count: 5 },
  { radius: 0.84, count: 8 },
];
const vortex = (frame: number) =>
  draw(64, 32, (x, y) => {
    const dx = (x - 31.5) / 32;
    const dy = (y - 15.5) / 16;
    const radius = Math.hypot(dx, dy);
    if (radius > 1) return ".";
    if (radius < 0.24) return "0";
    if (radius < 0.31) return "5";
    const angle = Math.atan2(dy, dx) / (2 * Math.PI);
    const turned = frame / FRAMES;
    for (const orbit of orbits) {
      const slot = angle * orbit.count - turned;
      const behind = Math.ceil(slot) - slot;
      if (Math.abs(radius - orbit.radius) < 0.035 && behind < 0.12) return "5";
    }
    const arm = 0.5 + 0.5 * Math.cos(2 * Math.PI * (angle * 2 - turned + Math.log(radius) * 1.6));
    const dither = (bayer[y % 4][x % 4] + 0.5) / 16;
    if (radius > 0.86 && arm < dither) return ".";
    return arm * 1.3 - 0.25 > dither ? "2" : "1";
  });
await save(
  "black-hole-vortex",
  Array.from({ length: FRAMES }, (_, frame) => vortex(frame)),
);
// #endregion

const comet = [
  ".............2222222222....22",
  ".......22244444444442222",
  "...44444444442222......222",
  ".44777444444444444422222222222",
  "447777744444444422222",
  ".4477744442222222....22222",
  "...444444444444442222",
  ".........2222222222222222",
];
const meteor = [
  ".......33...33",
  "....335555533333333....33",
  "..3355566666555533333",
  ".3222555556666655533333333",
  "32111222555555555555533333333",
  "32121112556666555333333",
  ".32111255555555333...333",
  "..3222555333333333",
  ".....33333",
];
const distantHole = vortex(0).map((row) => row.replace(/5/g, "4"));
const nova = draw(32, 32, (column, row) => {
  const dx = Math.abs(column - 15.5);
  const dy = Math.abs(row - 15.5);
  const radius = Math.hypot(dx, dy);
  if (radius < 3) return "7";
  if (dx * dy < 10) return radius < 8 ? "6" : "5";
  if (Math.abs(dx - dy) < 1 && radius < 12) return "5";
  if (Math.abs(radius - 10) < 0.5) return "3";
  return radius < 7 ? "2" : ".";
});
const cruiser = [
  "..............44",
  "............4422",
  ".......4444442222222",
  ".....4477744444444422..44",
  "..444444444444444442244444444",
  "442222422422422422222...444",
  "..2222111111111111122",
  ".......2222244422",
  "............222244",
];
await save("sky-events", [
  pad(comet, 32, 32, 1, 12),
  pad(meteor, 32, 32, 1, 11),
  draw(32, 32, (column, row) => at(distantHole, column * 2, row * 2 - 16)),
  nova,
  pad(cruiser, 32, 32, 1, 11),
]);

// #region Icons
const cog = [
  ".....7777.....",
  ".77..7777..77.",
  ".777777777777.",
  "..7777777777..",
  "..777....777..",
  "7777......7777",
  "7777......7777",
  "7777......7777",
  "7777......7777",
  "..777....777..",
  "..7777777777..",
  ".777777777777.",
  ".77..7777..77.",
  ".....7777.....",
];
const cross = [
  "77........77",
  "777......777",
  ".777....777.",
  "..777..777..",
  "...777777...",
  "....7777....",
  "....7777....",
  "...777777...",
  "..777..777..",
  ".777....777.",
  "777......777",
  "77........77",
];
const speaker = [
  ".....77",
  "....777",
  "...7777",
  "7777777",
  "7777777",
  "7777777",
  "7777777",
  "...7777",
  "....777",
  ".....77",
];
const waves = [
  "....7..",
  ".....7.",
  ".7...7.",
  "..7...7",
  "..7...7",
  "..7...7",
  "..7...7",
  ".7...7.",
  ".....7.",
  "....7..",
];
const silent = [
  ".......",
  ".......",
  ".77..77",
  "..7777.",
  "...77..",
  "...77..",
  "..7777.",
  ".77..77",
  ".......",
  ".......",
];
const beside = (left: Grid, right: Grid) => left.map((row, y) => row + right[y]);
await save("settings", [outline(pad(cog, 16, 16, 1, 1))]);
await save("close", [outline(pad(cross, 16, 16, 2, 2))]);
await save("sound-on", [outline(pad(beside(speaker, waves), 16, 16, 1, 3))]);
await save("mute", [outline(pad(beside(speaker, silent), 16, 16, 1, 3))]);
// #endregion
