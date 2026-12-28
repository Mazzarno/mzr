import { defineConfig, devices } from "@playwright/test";

const url = "http://127.0.0.1:3410";

export default defineConfig({
  testDir: "./tests",
  forbidOnly: !!process.env.CI,
  // Un seul à la fois : aussi rapide au total. Sans carte graphique, deux pages
  // 3D ouvertes ensemble se ralentissent et peuvent dépasser le délai.
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 20_000 },
  reporter: process.env.CI ? [["list"], ["github"]] : "list",
  use: {
    ...devices["Desktop Chrome"],
    baseURL: url,
    trace: "retain-on-failure",
    // La 3D ne tourne plus en continu : sans carte graphique, comme chez GitHub,
    // elle occupait tout le processeur et les tests dépassaient leur délai.
    reducedMotion: "reduce",
    // Facultatif : chemin d'un Chromium déjà installé.
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
  },
  webServer: {
    command: "npm run start -- -H 127.0.0.1 -p 3410",
    url,
  },
});
