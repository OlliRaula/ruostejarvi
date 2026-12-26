import { readdirSync } from "node:fs";

// [folder under src/doccarit, heading on the Dokumentit page]
const CATEGORIES = [
  ["Yhdistystoiminta", "Yhdistystoiminta"],
  ["Lehtijutut-historia", "Lehtijutut & Historia"],
  ["Tiedotteet-raportit", "Tiedotteet ja raportit"],
];

export default () =>
  CATEGORIES.map(([folder, title]) => ({
    title,
    files: readdirSync(`src/doccarit/${folder}`)
      .filter((name) => !name.startsWith("."))
      .sort((a, b) => b.localeCompare(a, "fi", { numeric: true }))
      .map((name) => ({ name, url: `/doccarit/${folder}/${encodeURIComponent(name)}` })),
  }));
