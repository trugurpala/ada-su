import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const html = read("index.html");
const app = read("app.js").replaceAll("su-fermani-state-v1", "storage-key");
const readme = read("README.md");
const visibleCopy = `${html}\n${app}\n${readme}`;

test("arayüz Seda Su adını ve güncel ana mesajları kullanır", () => {
  assert.match(html, /<title>Seda Su<\/title>/u);
  assert.match(visibleCopy, /Bugün kendine iyi bak\./u);
  assert.match(visibleCopy, /Su zamanı/u);
});

test("kullanıcıya görünen metinlerde Osmanlı teması kalmaz", () => {
  assert.doesNotMatch(
    visibleCopy,
    /ferman|sultan|padişah|saray|nöbetçi|hüküm|hünkâr|mahsus|devlet/iu,
  );
});

test("sosyal motivasyon yüzeyi açık ve doğrudan metinler kullanır", () => {
  assert.match(visibleCopy, /Bugünün meydan okuması/u);
  assert.match(visibleCopy, /Arkadaşlarına meydan oku/u);
  assert.match(visibleCopy, /Rozetler/u);
  assert.match(visibleCopy, /günlük seri/u);
});

test("Divan iterasyonu Seda ve arkadaş yarışı metinlerini gösterir", () => {
  assert.match(visibleCopy, /23 yaşında, İstanbul temposunda/u);
  assert.match(visibleCopy, /Yakın hedef/u);
  assert.match(visibleCopy, /Arkadaş ritmi/u);
  assert.match(visibleCopy, /Haftalık ritim/u);
});
