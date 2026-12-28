import { expect, test } from "./fixtures";
import en from "../locales/en.json";
import fr from "../locales/fr.json";

test("l'accueil s'affiche en français, puis en anglais", async ({
  page,
  consoleErrors,
}) => {
  const html = page.locator("html");
  const title = page.getByRole("heading", { level: 1 });
  const copy = (label: string) => page.getByRole("button", { name: label });

  await page.goto("/");
  await expect(title).toHaveText(fr.home.heroTitle);
  await expect(copy(fr.contact.copy)).toBeVisible();
  await expect(html).toHaveAttribute("lang", "fr");
  // Rien n'est écrit sans action du visiteur.
  expect(await page.evaluate(() => Object.keys(localStorage))).toEqual([]);

  await page.getByRole("button", { name: "Switch to English" }).first().click();
  await expect(title).toHaveText(en.home.heroTitle);
  await expect(copy(en.contact.copy)).toBeVisible();
  await expect(html).toHaveAttribute("lang", "en");

  // Le choix est retenu.
  await page.reload();
  await expect(title).toHaveText(en.home.heroTitle);
  await expect(html).toHaveAttribute("lang", "en");
  expect(consoleErrors).toEqual([]);
});
