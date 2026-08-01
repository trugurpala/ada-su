import test from "node:test";
import assert from "node:assert/strict";

import { buildShareText } from "../share-card.js";

test("paylaşım metni ilerleme, puan, seri ve meydan okuma içerir", () => {
  const text = buildShareText({ glasses: 6, goal: 8, score: 60, streak: 2 });

  assert.match(text, /Seda bugün 6 \/ 8 bardak içti/u);
  assert.match(text, /60 puan/u);
  assert.match(text, /2 günlük seri/u);
  assert.match(text, /Beni geçebilir misin\?/u);
});

test("paylaşım metni yakın hedefi de içerir", () => {
  const text = buildShareText({
    glasses: 5,
    goal: 8,
    score: 50,
    streak: 1,
    rivalName: "Ece",
    cupsToPass: 2,
  });

  assert.match(text, /Yakın hedef: Ece/u);
  assert.match(text, /2 bardak/u);
});
