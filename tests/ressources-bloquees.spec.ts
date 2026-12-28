import { expect, test } from "./fixtures";
import en from "../locales/en.json";
import fr from "../locales/fr.json";

// Le contenu s'affiche même si le navigateur refuse une ressource.
test.describe("affichage quand une ressource est bloquée", () => {
  test("stockage du navigateur bloqué", async ({ page, consoleErrors }) => {
    await page.addInitScript(() => {
      for (const storage of ["localStorage", "sessionStorage"]) {
        Object.defineProperty(window, storage, {
          get() {
            throw new DOMException("Accès refusé", "SecurityError");
          },
        });
      }
    });

    await page.goto("/");
    const title = page.getByRole("heading", { level: 1 });
    await expect(title).toHaveText(fr.home.heroTitle);

    await page
      .getByRole("button", { name: "Switch to English" })
      .first()
      .click();
    await expect(title).toHaveText(en.home.heroTitle);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    expect(consoleErrors).toEqual([]);
  });

  test("fond 3D bloqué", async ({ page }) => {
    await page.route("**/3d/**", (route) => route.abort());
    const blockedFile = page.waitForRequest("**/3d/**");

    await page.goto("/");
    await blockedFile;
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(
      fr.home.heroTitle
    );
    // La scène est retirée, pas laissée vide ou en erreur.
    await expect(page.locator("canvas[data-engine]")).toHaveCount(0);
  });
});
