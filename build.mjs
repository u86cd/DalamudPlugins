import fs from "node:fs/promises";

const SOURCE =
  "https://raw.githubusercontent.com/u86cd/DalamudPlugins/main/";

const TARGET =
  "https://dalamud.u86cd.dev/";

// clean previous build
await fs.rm("dist", { recursive: true, force: true });
await fs.mkdir("dist", { recursive: true });

// copy plugins to dist
await fs.cp("plugins", "dist/plugins", {
  recursive: true
});

// get origin pluginmaster
const manifest = await fs.readFile(
  "pluginmaster.json",
  "utf8"
);

// replace urls
const output = JSON.stringify(
  JSON.parse(manifest),
  (key, value) => {
    if (
      typeof value === "string" &&
      value.startsWith(SOURCE)
    ) {
      return TARGET + value.slice(SOURCE.length);
    }
    return value;
  },
  2
);

// generate clouflare pluginmaster
await fs.writeFile(
  "dist/pluginmaster.json",
  output + "\n",
  "utf8"
);

console.log("Dalamud repository build completed.");