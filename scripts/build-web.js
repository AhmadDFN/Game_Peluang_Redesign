// Menyalin file statis web app Probify ke www/ untuk dibungkus Capacitor.
// Hanya index.html, privacy.html, css/, js/, dan assets/ — bukan docs/, tests/, android/, atau node_modules/.
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const target = path.join(root, "www");
const items = ["index.html", "privacy.html", "css", "js", "assets"];

fs.rmSync(target, { recursive: true, force: true });
fs.mkdirSync(target, { recursive: true });

for (const item of items) {
  fs.cpSync(path.join(root, item), path.join(target, item), { recursive: true });
}

const count = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).reduce(
    (sum, entry) => sum + (entry.isDirectory() ? count(path.join(dir, entry.name)) : 1),
    0
  );
console.log(`www/ siap: ${count(target)} file dari ${items.join(", ")}.`);
