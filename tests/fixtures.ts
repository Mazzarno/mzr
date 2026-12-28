import { test as base, expect } from "@playwright/test";

export const test = base.extend<{ consoleErrors: string[] }>({
  // Aucune requête ne sort de la machine.
  page: async ({ page }, provide) => {
    await page.route(
      (url) => url.hostname !== "127.0.0.1",
      (route) => route.abort()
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
