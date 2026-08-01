import test from "node:test";
import assert from "node:assert/strict";

import { buildShareText } from "../share-card.js";

test("paylaşım metni ilerleme, puan, seri ve kişisel sonraki hedefi içerir", () => {
  const text = buildShareText({ glasses: 6, goal: 8, score: 60, streak: 2, milestoneName: "Günlük hedef", cupsRemaining: 2 });

  assert.match(text, /Ada bugün 6 \/ 8 bardak içti/u);
  assert.match(text, /60 puan/u);
  assert.match(text, /2 günlük seri/u);
  assert.match(text, /Sıradaki hedef: Günlük hedef\. 2 bardak daha/u);
  assert.match(text, /Sen de bugünkü ritmini yakala\./u);
  assert.doesNotMatch(text, /Beni geçebilir misin|Yakın hedef|Ece/u);
});
