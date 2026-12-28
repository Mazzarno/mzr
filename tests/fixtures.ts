import { test as base, expect } from "@playwright/test";

// Éclairage uni de 64 × 32 pixels, au format Radiance HDR.
const plainHdr = Buffer.concat([
  Buffer.from("#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y 32 +X 64\n"),
  Buffer.alloc(64 * 32 * 4, 128),
]);

export const test = base.extend<{ consoleErrors: string[] }>({
  // Aucune requête ne sort de la machine. L'éclairage 3D, pris chez un tiers,
  // est remplacé : sans lui la page tombe, et le test dépendrait de ce tiers.
  page: async ({ page }, provide) => {
    await page.route(
      (url) => url.hostname !== "127.0.0.1",
      (route) =>
        route.request().url().endsWith(".hdr")
          ? route.fulfill({
              body: plainHdr,
              headers: { "Access-Control-Allow-Origin": "*" },
            })
          : route.abort()
    );
    await provide(page);
  },
  consoleErrors: async ({ page }, provide) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(String(error)));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await provide(errors);
  },
});

export { expect };
