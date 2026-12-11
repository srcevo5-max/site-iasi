// Static checks for the site pages: structure, shared assets, local links.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const srcDir = join(dirname(fileURLToPath(import.meta.url)), "..", "src");
const pages = readdirSync(srcDir).filter((f) => f.endsWith(".html"));
const hillIds = ["copou", "breazu", "sorogari", "repedea", "bucium", "galata", "cetatuia"];

test("expected pages exist", () => {
  for (const p of ["index.html", "coline.html", "obiective.html", "istorie.html"]) {
    assert.ok(pages.includes(p), `missing ${p}`);
  }
});

for (const page of pages) {
  const html = readFileSync(join(srcDir, page), "utf8");

  test(`${page}: basic structure`, () => {
    assert.match(html, /^<!DOCTYPE html>/i);
    assert.match(html, /<html lang="ro">/);
    assert.match(html, /<meta charset="UTF-8">/);
    assert.match(html, /<title>[^<]+<\/title>/);
    assert.match(html, /href="css\/style\.css"/);
    assert.match(html, /src="js\/main\.js"/);
    assert.match(html, /aria-current="page"/);
  });

  test(`${page}: local links and anchors resolve`, () => {
    const refs = [...html.matchAll(/(?:href|src)="([^"]+)"/g)].map((m) => m[1]);
    for (const ref of refs) {
      if (/^(https?:|mailto:|#)/.test(ref)) continue;
      const [file, anchor] = ref.split("#");
      const target = join(srcDir, file);
      assert.ok(existsSync(target), `${page}: broken link ${ref}`);
      if (anchor) {
        const targetHtml = readFileSync(target, "utf8");
        assert.match(targetHtml, new RegExp(`id="${anchor}"`), `${page}: missing anchor ${ref}`);
      }
    }
  });
}

test("seven hills on home panorama and detail page", () => {
  const index = readFileSync(join(srcDir, "index.html"), "utf8");
  const coline = readFileSync(join(srcDir, "coline.html"), "utf8");
  const panoramaIds = [...index.matchAll(/data-id="([^"]+)"/g)].map((m) => m[1]);
  assert.deepEqual(panoramaIds, hillIds);
  for (const id of hillIds) assert.match(coline, new RegExp(`id="${id}"`));
});
