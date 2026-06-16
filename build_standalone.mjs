import fs from "node:fs/promises";

const html = await fs.readFile("index.html", "utf8");
const css = await fs.readFile("styles.css", "utf8");
const js = await fs.readFile("app.js", "utf8");

const standalone = html
  .replace(/    <link rel="manifest" href="manifest\.webmanifest" \/>\r?\n/, "")
  .replace(/    <link rel="icon" href="icon\.svg" type="image\/svg\+xml" \/>\r?\n/, "")
  .replace(/    <link rel="apple-touch-icon" href="icon\.svg" \/>\r?\n/, "")
  .replace('    <link rel="stylesheet" href="styles.css" />', `    <style>\n${css}\n    </style>`)
  .replace('    <script src="app.js"></script>', `    <script>\n${js.replace(
    /if \("serviceWorker" in navigator\) \{[\s\S]*?\n\}/,
    "",
  )}\n    </script>`);

await fs.writeFile("rutiny-iphone.html", standalone, "utf8");
