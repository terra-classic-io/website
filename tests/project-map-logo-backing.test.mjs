import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { resolveProjectMapLogoSrc, resolveProjectMapLogoImage } from "../src/components/project-map/types.ts";

const projectsSource = readFileSync(new URL("../src/data/projects.ts", import.meta.url), "utf8");
const stripPublic = (value) => value?.replace(/^\/public/, "");

// Read each project's logo / darkLogo straight from the projects definition.
const projectLogos = new Map();
for (const block of projectsSource.split(/\n  \{/).slice(1)) {
  const logo = block.match(/\n\s+logo: '([^']+)'/)?.[1];
  const darkLogo = block.match(/\n\s+darkLogo: '([^']+)'/)?.[1];
  if (logo) projectLogos.set(stripPublic(logo), stripPublic(darkLogo));
}

const withDarkLogo = [
  "cex/bybit.svg", "cex/lbank.svg", "cex/phemex.svg", "entertainment/galacticshift.png",
  "for-developers/github.svg", "infrastructure/nownodes.svg", "validators/discord.svg",
];
const withoutDarkLogo = [
  "applications/base.png", "applications/terra-classic-money.png", "cex/bitget.png",
  "cex/btcc.png", "dex/garuda.png", "tools/luncdash.png",
];

test("dark mode uses the project's darkLogo when one is defined", () => {
  for (const asset of withDarkLogo) {
    const logoSrc = `/logos/${asset}`;
    const darkLogoSrc = projectLogos.get(logoSrc);
    assert.ok(darkLogoSrc, `${asset} should define darkLogo in projects.ts`);
    assert.ok(existsSync(new URL(`../public${darkLogoSrc}`, import.meta.url)), darkLogoSrc);
    assert.equal(resolveProjectMapLogoSrc("dark", { logoSrc, darkLogoSrc }), darkLogoSrc, asset);
  }
});

test("light mode always uses logo, and dark mode falls back to logo without darkLogo", () => {
  for (const asset of [...withDarkLogo, ...withoutDarkLogo]) {
    const logoSrc = `/logos/${asset}`;
    const darkLogoSrc = projectLogos.get(logoSrc);
    assert.ok(projectLogos.has(logoSrc), `${asset} should be in projects.ts`);
    assert.equal(resolveProjectMapLogoSrc("light", { logoSrc, darkLogoSrc }), logoSrc, asset);
  }
  for (const asset of withoutDarkLogo) {
    const logoSrc = `/logos/${asset}`;
    assert.equal(projectLogos.get(logoSrc), undefined, `${asset} has no darkLogo`);
    assert.equal(resolveProjectMapLogoSrc("dark", { logoSrc }), logoSrc, asset);
  }
});

test("canvas image selection follows the same rule", () => {
  const logoImage = { complete: true, naturalWidth: 64 };
  const darkLogoImage = { complete: true, naturalWidth: 64 };
  const loadingDark = { complete: false, naturalWidth: 0 };
  assert.equal(resolveProjectMapLogoImage("dark", { logoImage, darkLogoImage }), darkLogoImage);
  assert.equal(resolveProjectMapLogoImage("light", { logoImage, darkLogoImage }), logoImage);
  assert.equal(resolveProjectMapLogoImage("dark", { logoImage, darkLogoImage: loadingDark }), logoImage);
  assert.equal(resolveProjectMapLogoImage("dark", { logoImage }), logoImage);
});
