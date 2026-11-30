import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const homepage = await readFile(new URL("../.next/server/app/index.html", import.meta.url), "utf8");
const galleryPage = await readFile(new URL("../.next/server/app/gallery.html", import.meta.url), "utf8");

test("the built homepage presents key sections and community photos", () => {
  assert.ok(homepage.includes("Community impact"));
  assert.ok(homepage.includes("Programs built around young people"));
  assert.ok(homepage.includes("Our vision"));
  assert.ok(homepage.includes("Be part of the change"));
  assert.ok(homepage.includes("/images/408A0008.jpg"));
  assert.ok(homepage.includes("home-photo-scroller"));
  assert.ok(!galleryPage.includes("IMG-20261130-WA0000"));
  assert.ok(!galleryPage.includes("IMG-20261130-WA0001"));
});
