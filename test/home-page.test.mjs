import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const homepage = await readFile(new URL("../.next/server/app/index.html", import.meta.url), "utf8");
const galleryFallback = await readFile(new URL("../lib/site.ts", import.meta.url), "utf8");

test("the built homepage leads with the CBO's wider youth and community mission", () => {
  assert.ok(homepage.includes("Empowering young people."));
  assert.ok(homepage.includes("creative arts, sports and enterprise"));
  assert.ok(homepage.includes("Community impact"));
  assert.ok(homepage.includes("Programs built around young people"));
  assert.ok(homepage.includes("Our vision"));
  assert.ok(homepage.includes("Be part of the change"));
  assert.ok(homepage.includes("Mtwapa Premier CBO leaders at a youth empowerment event"));
  assert.ok(homepage.includes("home-pillar-scroller"));
  assert.ok(!galleryFallback.includes("IMG-20261130-WA0000"));
  assert.ok(!galleryFallback.includes("IMG-20261130-WA0001"));
});
