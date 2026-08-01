import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const html = read("index.html");
const app = read("app.js").replaceAll("su-fermani-state-v1", "storage-key");
const readme = read("README.md");
const manifest = read("manifest.webmanifest");
const visibleCopy = `${html}\n${app}\n${readme}`;

test("arayüz Ada Su adını ve güncel ana mesajları kullanır", () => {
  assert.match(html, /<title>Ada Su<\/title>/u);
  assert.match(visibleCopy, /Ada için sakin su hatırlatıcısı/u);
  assert.match(visibleCopy, /Bugün kendine iyi bak\./u);
  assert.match(visibleCopy, /Su zamanı/u);
});

test("kullanıcıya görünen metinlerde Osmanlı teması kalmaz", () => {
  assert.doesNotMatch(
    visibleCopy,
    /ferman|sultan|padişah|saray|nöbetçi|hüküm|hünkâr|mahsus|devlet/iu,
  );
});

test("public yüzeylerde eski Seda ve Divan iç jargon izleri kalmaz", () => {
  assert.doesNotMatch(
    visibleCopy,
    /Seda Su|Günaydın Seda|23 yaşında|Divan karar günlüğü|ADOPT|ADAPT|REFERENCE|REJECT/u,
  );
  assert.match(visibleCopy, /Proje ilkeleri/u);
});

test("motivasyon yüzeyi dürüst ve kişisel metinler kullanır", () => {
  assert.match(visibleCopy, /Ritmini paylaş/u);
  assert.match(visibleCopy, /Başarı kartını paylaş/u);
  assert.match(visibleCopy, /Rozetler/u);
  assert.match(visibleCopy, /günlük seri/u);
});

test("Ada kişisel ritim ve hedef metinlerini gösterir", () => {
  assert.match(visibleCopy, /Ada için sakin su hatırlatıcısı/u);
  assert.match(visibleCopy, /Sıradaki hedef/u);
  assert.match(visibleCopy, /Ada'nın ritmi/u);
  assert.doesNotMatch(visibleCopy, /Arkadaş ritmi|yerel yarış|Ece|Mina|Duru|Arkadaşlarına meydan oku/u);
  assert.match(visibleCopy, /Haftalık ritim/u);
});

test("iPhone ana ekran kurulumu için meta ve manifest bağlantısı bulunur", () => {
  assert.match(html, /rel="manifest" href="\.\/manifest\.webmanifest"/u);
  assert.match(html, /apple-mobile-web-app-capable/u);
  assert.match(html, /apple-touch-icon/u);
  assert.match(manifest, /"display": "standalone"/u);
});
