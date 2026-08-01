export function buildShareText({ glasses, goal, score, streak, milestoneName, cupsRemaining }) {
  const lines = [
    `Ada bugün ${glasses} / ${goal} bardak içti.`,
    `${score} puan · ${streak} günlük seri`,
  ];

  if (milestoneName && cupsRemaining) {
    lines.push(`Sıradaki hedef: ${milestoneName}. ${cupsRemaining} bardak daha.`);
  }

  lines.push("Sen de bugünkü ritmini yakala.");
  return lines.join("\n");
}

function roundedRect(context, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.arcTo(x + width, y, x + width, y + height, r);
  context.arcTo(x + width, y + height, x, y + height, r);
  context.arcTo(x, y + height, x, y, r);
  context.arcTo(x, y, x + width, y, r);
  context.closePath();
}

function drawCenteredText(context, text, y) {
  context.textAlign = "center";
  context.fillText(text, 540, y);
}

export function createShareCardBlob(canvas, data) {
  canvas.width = 1080;
  canvas.height = 1350;
  const context = canvas.getContext("2d");
  if (!context) return Promise.reject(new Error("Canvas kullanılamıyor"));

  context.fillStyle = "#F7F8F4";
  context.fillRect(0, 0, canvas.width, canvas.height);

  const glow = context.createRadialGradient(900, 130, 10, 900, 130, 420);
  glow.addColorStop(0, "rgba(217,205,235,.9)");
  glow.addColorStop(1, "rgba(217,205,235,0)");
  context.fillStyle = glow;
  context.fillRect(0, 0, canvas.width, 520);

  context.fillStyle = "#60715B";
  context.font = "700 32px -apple-system, BlinkMacSystemFont, sans-serif";
  context.letterSpacing = "4px";
  context.fillText("ADA SU", 88, 104);

  context.fillStyle = "#1C1C1E";
  context.font = "750 76px -apple-system, BlinkMacSystemFont, sans-serif";
  context.letterSpacing = "-3px";
  context.fillText("Bugünün", 88, 218);
  context.fillText("meydan okuması", 88, 302);

  context.beginPath();
  context.arc(540, 635, 235, 0, Math.PI * 2);
  context.fillStyle = "#A8B89A";
  context.fill();
  context.lineWidth = 24;
  context.strokeStyle = "rgba(255,255,255,.62)";
  context.stroke();
  context.beginPath();
  context.arc(540, 635, 205, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.min(1, data.glasses / data.goal));
  context.lineWidth = 18;
  context.lineCap = "round";
  context.strokeStyle = "#C8E0EB";
  context.stroke();

  context.fillStyle = "#1C1C1E";
  context.font = "750 156px -apple-system, BlinkMacSystemFont, sans-serif";
  drawCenteredText(context, String(data.glasses), 650);
  context.font = "700 31px -apple-system, BlinkMacSystemFont, sans-serif";
  context.fillStyle = "rgba(28,28,30,.58)";
  drawCenteredText(context, `/ ${data.goal} BARDAK`, 718);

  roundedRect(context, 88, 955, 904, 128, 40);
  context.fillStyle = "#D9CDEB";
  context.fill();
  context.fillStyle = "#1C1C1E";
  context.font = "750 43px -apple-system, BlinkMacSystemFont, sans-serif";
  context.fillText(`${data.score} puan`, 132, 1035);
  context.textAlign = "right";
  context.fillText(`🔥 ${data.streak} günlük seri`, 948, 1035);

  context.textAlign = "center";
  context.fillStyle = "#1C1C1E";
  context.font = "750 46px -apple-system, BlinkMacSystemFont, sans-serif";
  drawCenteredText(context, data.milestoneName ? `Sıradaki hedef: ${data.milestoneName}` : "Bugünkü ritim tamam", 1180);
  context.fillStyle = "#6F756D";
  context.font = "600 27px -apple-system, BlinkMacSystemFont, sans-serif";
  drawCenteredText(
    context,
    data.milestoneName ? `${data.cupsRemaining} bardak daha; ritmini paylaş.` : "Bugünkü ritmini paylaş.",
    1242,
  );

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Kart oluşturulamadı"));
    }, "image/png");
  });
}

export async function shareOrDownload(data, environment = {}) {
  const doc = environment.document ?? document;
  const nav = environment.navigator ?? navigator;
  const urlApi = environment.URL ?? URL;
  const FileType = environment.File ?? File;
  const canvas = environment.canvas ?? doc.createElement("canvas");
  const blob = await createShareCardBlob(canvas, data);
  const file = new FileType([blob], "ada-su-meydan-okuma.png", { type: "image/png" });
  const shareData = { files: [file], title: "Ada Su", text: buildShareText(data) };

  if (typeof nav.share === "function" && typeof nav.canShare === "function" && nav.canShare(shareData)) {
    await nav.share(shareData);
    return "shared";
  }

  const url = urlApi.createObjectURL(blob);
  const link = doc.createElement("a");
  link.href = url;
  link.download = file.name;
  doc.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => urlApi.revokeObjectURL(url), 1000);
  return "downloaded";
}
