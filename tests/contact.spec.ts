import { expect, test } from "./fixtures";
import fr from "../locales/fr.json";

const address = "contact@alexis-germain.fr";

test("le contact donne l'adresse e-mail, la copie et annonce un échec de copie", async ({
  page,
}) => {
  // Presse-papiers simulé : celui de la machine reste intact.
  let refused = false;
  const copied: string[] = [];
  await page.exposeFunction("writeClipboard", (text: string) => {
    if (refused) throw new Error("Copie refusée");
    copied.push(text);
  });
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "clipboard", {
      value: {
        writeText: (text: string) =>
          Reflect.get(window, "writeClipboard")(text),
      },
    });
  });

  await page.goto("/");
  const link = page.getByRole("link", { name: address });
  await link.scrollIntoViewIfNeeded();
  await expect(link).toHaveAttribute("href", `mailto:${address}`);
  await expect(link).toBeInViewport();
  // La section apparaît en fondu : le lien ne doit pas rester transparent.
  await expect
    .poll(() =>
      link.evaluate((el) => el.checkVisibility({ opacityProperty: true }))
    )
    .toBe(true);

  const status = page.getByRole("status");
  const copy = page.getByRole("button", { name: fr.contact.copy });
  await copy.click();
  await expect(status).toHaveText(fr.contact.copied);
  expect(copied).toEqual([address]);

  // Le bouton reprend son texte, puis la copie est refusée.
  refused = true;
  await copy.click();
  await expect(status).toHaveText(fr.contact.copyError);
  await expect(status).toBeVisible();
  expect(copied).toHaveLength(1);

  // Un formulaire sans service pour le recevoir perdrait les messages.
  await expect(page.locator("form, input, textarea")).toHaveCount(0);
});
