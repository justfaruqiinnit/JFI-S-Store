import fs from "node:fs";
import path from "node:path";

const dir = "src/assets";
const out = "public/images";
fs.mkdirSync(out, { recursive: true });

const looks = {
  hero: ["#141414", "#efe8dc", "STREET"],
  look: ["#2a241c", "#f3efe6", "ROOFTOP"],
  collection: ["#e7e1d6", "#1c1c1c", "EVERYDAY"],
  hoodies: ["#1b1b1b", "#f7f4ee", "HOODIE"],
  sweatshirts: ["#d9d4cc", "#1c1c1c", "CREW"],
  tshirts: ["#cfc8bc", "#1c1c1c", "TEE"],
  joggers: ["#3a3a3a", "#f4f1ea", "JOGGERS"],
  jackets: ["#243328", "#f4f1ea", "JACKET"],
  caps: ["#111111", "#f4f1ea", "CAP"],
  accessories: ["#1e2428", "#f4f1ea", "BAG"],
};

for (const file of fs.readdirSync(dir)) {
  if (!file.endsWith(".asset.json")) continue;
  const name = file.replace(".jpg.asset.json", "");
  const [bg, fg, label] = looks[name] ?? ["#111111", "#ffffff", name.toUpperCase()];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1000">
  <rect width="800" height="1000" fill="${bg}"/>
  <circle cx="400" cy="210" r="72" fill="${fg}"/>
  <path d="M250 320h300v430c0 28-22 48-50 48H300c-28 0-50-20-50-48z" fill="${fg}"/>
  <rect x="330" y="470" width="140" height="14" rx="7" fill="#3d8f5a"/>
  <text x="400" y="900" text-anchor="middle" fill="${fg}" font-family="Arial, sans-serif" font-size="42" font-weight="700" letter-spacing="8">${label}</text>
</svg>`;
  fs.writeFileSync(path.join(out, `${name}.svg`), svg);
  const jsonPath = path.join(dir, file);
  const json = JSON.parse(fs.readFileSync(jsonPath, "utf8"));
  json.url = `/images/${name}.svg`;
  fs.writeFileSync(jsonPath, `${JSON.stringify(json, null, 2)}\n`);
}

fs.writeFileSync(
  "public/favicon.svg",
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="6" fill="#141414"/><text x="16" y="21" text-anchor="middle" fill="#fff" font-family="Arial" font-size="11" font-weight="700">JFI</text><rect x="8" y="25" width="16" height="2" rx="1" fill="#3d8f5a"/></svg>`,
);

console.log("assets updated");
