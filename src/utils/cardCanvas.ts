import { ELEMENT_META } from '../data/sajuContent';
import type { Language, SajuReport } from '../types/saju';

const CARD_WIDTH = 1080;
const CARD_HEIGHT = 1920;

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius);
  ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius);
  ctx.closePath();
}

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 3
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  const pushCharWrap = (segment: string) => {
    let chunk = '';
    for (const ch of segment) {
      if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
        lines.push(chunk);
        chunk = ch;
      } else {
        chunk += ch;
      }
    }
    return chunk;
  };

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else if (!current) {
      current = pushCharWrap(word);
    } else {
      lines.push(current);
      current = ctx.measureText(word).width > maxWidth ? pushCharWrap(word) : word;
    }
    if (lines.length >= maxLines) break;
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines.slice(0, maxLines);
}

function drawBotanicalSprig(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  flipX: number,
  flipY: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flipX, flipY);
  ctx.strokeStyle = 'rgba(109, 132, 104, 0.42)';
  ctx.fillStyle = 'rgba(109, 132, 104, 0.16)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';

  // Stem curve
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(44, 18, 92, 76);
  ctx.stroke();

  // Leaves
  const leaves = [
    { cx: 28, cy: 14, rx: 14, ry: 7, rot: -0.45 },
    { cx: 52, cy: 36, rx: 16, ry: 7.5, rot: 0.7 },
    { cx: 70, cy: 48, rx: 14, ry: 6.5, rot: -0.35 },
    { cx: 88, cy: 70, rx: 13, ry: 6, rot: 0.5 },
  ];
  for (const leaf of leaves) {
    ctx.save();
    ctx.translate(leaf.cx, leaf.cy);
    ctx.rotate(leaf.rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, leaf.rx, leaf.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function drawPawCrest(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  radius: number,
  hanja: string,
  accentHex: string
) {
  // Soft inner paper disc
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fillStyle = '#F3EFE7';
  ctx.fill();

  // Subtle decorative ring
  ctx.beginPath();
  ctx.arc(cx, cy, radius - 14, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(58, 47, 42, 0.14)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Paw silhouette subtle behind
  ctx.fillStyle = `${accentHex}26`;
  ctx.beginPath();
  ctx.ellipse(cx, cy + 36, 42, 32, 0, 0, Math.PI * 2);
  ctx.fill();
  const toes = [
    { dx: -44, dy: -10, r: 15 },
    { dx: -16, dy: -32, r: 16 },
    { dx: 16, dy: -32, r: 16 },
    { dx: 44, dy: -10, r: 15 },
  ];
  for (const toe of toes) {
    ctx.beginPath();
    ctx.arc(cx + toe.dx, cy + toe.dy, toe.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dominant Hanja emblem
  ctx.fillStyle = '#3A2F2A';
  ctx.font = '600 94px "Gowun Batang", "Fraunces", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(hanja, cx, cy + 4);
  ctx.restore();
}

export async function renderFortuneCardToCanvas(
  canvas: HTMLCanvasElement,
  report: SajuReport,
  lang: Language,
  photoDataUrl: string | null
): Promise<void> {
  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed gracefully with loaded fonts
    }
  }

  const domMeta = ELEMENT_META[report.dominantElement];

  // 1. Warm cream paper background (clean, zero watermark)
  ctx.fillStyle = '#F7F6F2';
  ctx.fillRect(0, 0, CARD_WIDTH, CARD_HEIGHT);

  // Subtle warm radial glow behind portrait
  const glow = ctx.createRadialGradient(CARD_WIDTH / 2, 340, 40, CARD_WIDTH / 2, 340, 460);
  glow.addColorStop(0, `${domMeta.barColor}22`);
  glow.addColorStop(1, 'rgba(247, 246, 242, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, CARD_WIDTH, 860);

  // Outer editorial frame
  drawRoundedRect(ctx, 56, 56, CARD_WIDTH - 112, CARD_HEIGHT - 112, 42);
  ctx.fillStyle = '#FDFCFA';
  ctx.fill();
  ctx.strokeStyle = 'rgba(58, 47, 42, 0.12)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Botanical sprigs in top corners
  drawBotanicalSprig(ctx, 88, 88, 1, 1);
  drawBotanicalSprig(ctx, CARD_WIDTH - 88, 88, -1, 1);

  // Top quiet editorial kicker
  ctx.fillStyle = '#70625A';
  ctx.font = '500 26px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    lang === 'ko' ? '우리 강아지 오행 사주 리포트' : 'Five Elements Pup Report',
    CARD_WIDTH / 2,
    122
  );

  // 2. Circular Portrait Frame at top (photo cropped to circle or botanical crest)
  const centerX = CARD_WIDTH / 2;
  const avatarY = 296;
  const avatarR = 124;

  // Outer terracotta ring
  ctx.beginPath();
  ctx.arc(centerX, avatarY, avatarR + 11, 0, Math.PI * 2);
  ctx.strokeStyle = '#D97757';
  ctx.lineWidth = 4;
  ctx.stroke();

  if (photoDataUrl) {
    try {
      const img = await loadImage(photoDataUrl);
      ctx.save();
      ctx.beginPath();
      ctx.arc(centerX, avatarY, avatarR, 0, Math.PI * 2);
      ctx.closePath();
      ctx.clip();

      const scale = Math.max((avatarR * 2) / img.width, (avatarR * 2) / img.height);
      const drawW = img.width * scale;
      const drawH = img.height * scale;
      ctx.drawImage(img, centerX - drawW / 2, avatarY - drawH / 2, drawW, drawH);
      ctx.restore();
    } catch {
      drawPawCrest(ctx, centerX, avatarY, avatarR, domMeta.hanja, domMeta.barColor);
    }
  } else {
    drawPawCrest(ctx, centerX, avatarY, avatarR, domMeta.hanja, domMeta.barColor);
  }

  // 3. Name & quiet metadata line
  ctx.fillStyle = '#3A2F2A';
  ctx.font = '700 58px "Fraunces", "Gowun Batang", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(report.profile.name, centerX, 488);

  const genderText =
    lang === 'ko'
      ? report.profile.gender === 'male'
        ? '남아'
        : '여아'
      : report.profile.gender === 'male'
        ? 'Boy'
        : 'Girl';
  const dateTag = report.profile.isAdoptionDate
    ? lang === 'ko'
      ? `가족이 된 날 ${report.profile.date}`
      : `Gotcha Day ${report.profile.date}`
    : report.profile.date;
  const metaLine = `${report.breedDisplay[lang]} · ${genderText} · ${dateTag}`;

  ctx.fillStyle = '#70625A';
  ctx.font = '500 26px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
  ctx.fillText(metaLine, centerX, 542);

  // Dominant element line
  const pillarMeta =
    lang === 'ko'
      ? `${domMeta.ko}(${domMeta.hanja}) 기운 · ${report.pillars.day.labelKo} 일주`
      : `${domMeta.en} (${domMeta.hanja}) Spirit · ${report.pillars.day.labelEn}`;
  ctx.fillStyle = '#D97757';
  ctx.font = '600 27px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
  ctx.fillText(pillarMeta, centerX, 588);

  // Hairline divider
  ctx.beginPath();
  ctx.moveTo(148, 630);
  ctx.lineTo(CARD_WIDTH - 148, 630);
  ctx.strokeStyle = 'rgba(58, 47, 42, 0.11)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // 4. One-line Saju Title
  ctx.fillStyle = '#3A2F2A';
  ctx.font = '700 40px "Gowun Batang", "Fraunces", Georgia, serif';
  const titleLines = wrapTextLines(ctx, `“${report.oneLineTitle[lang]}”`, CARD_WIDTH - 240, 2);
  let cursorY = 690;
  for (const line of titleLines) {
    ctx.fillText(line, centerX, cursorY);
    cursorY += 54;
  }

  // 5. Five Elements Mini Bar Graph
  const barSectionTop = cursorY + 26;
  ctx.textAlign = 'left';
  ctx.fillStyle = '#70625A';
  ctx.font = '600 25px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
  ctx.fillText(
    lang === 'ko' ? '오행 밸런스 (목 · 화 · 토 · 금 · 수)' : 'Five Elements Balance',
    132,
    barSectionTop
  );

  const barStartY = barSectionTop + 38;
  const barTrackX = 276;
  const barTrackW = 574;
  const barHeight = 24;
  const rowStep = 50;

  report.elements.forEach((item, idx) => {
    const meta = ELEMENT_META[item.element];
    const rowY = barStartY + idx * rowStep;

    ctx.fillStyle = '#3A2F2A';
    ctx.font = '600 25px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
    ctx.textAlign = 'left';
    const label = lang === 'ko' ? `${meta.ko} ${meta.hanja}` : `${meta.en}`;
    ctx.fillText(label, 132, rowY + 12);

    // Track
    drawRoundedRect(ctx, barTrackX, rowY, barTrackW, barHeight, 12);
    ctx.fillStyle = '#EFECE4';
    ctx.fill();

    // Fill
    const fillW = Math.max(24, (barTrackW * item.percent) / 100);
    drawRoundedRect(ctx, barTrackX, rowY, fillW, barHeight, 12);
    ctx.fillStyle = meta.barColor;
    ctx.fill();

    // Percent
    ctx.fillStyle = '#3A2F2A';
    ctx.font = '600 25px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${item.percent}%`, CARD_WIDTH - 132, rowY + 12);
  });

  // 6. Lucky Color & Walk Time Row
  const luckyY = barStartY + 5 * rowStep + 22;
  drawRoundedRect(ctx, 128, luckyY, CARD_WIDTH - 256, 134, 24);
  ctx.fillStyle = '#F7F6F2';
  ctx.fill();

  // Left: Lucky Color
  ctx.textAlign = 'left';
  ctx.fillStyle = '#70625A';
  ctx.font = '500 23px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
  ctx.fillText(lang === 'ko' ? '행운의 색상' : 'Lucky Color', 164, luckyY + 42);

  ctx.beginPath();
  ctx.arc(182, luckyY + 92, 16, 0, Math.PI * 2);
  ctx.fillStyle = report.luckyColor.hex;
  ctx.fill();
  ctx.strokeStyle = 'rgba(58, 47, 42, 0.16)';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#3A2F2A';
  ctx.font = '600 27px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
  ctx.fillText(report.luckyColor.name[lang], 212, luckyY + 94);

  // Divider inside lucky box
  ctx.beginPath();
  ctx.moveTo(496, luckyY + 24);
  ctx.lineTo(496, luckyY + 110);
  ctx.strokeStyle = 'rgba(58, 47, 42, 0.12)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Right: Lucky Walk Time
  ctx.fillStyle = '#70625A';
  ctx.font = '500 23px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
  ctx.fillText(lang === 'ko' ? '행운의 산책 시간' : 'Best Walk Time', 528, luckyY + 42);

  ctx.fillStyle = '#3A2F2A';
  ctx.font = '600 26px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
  const walkTimeText = report.luckyWalkTime[lang].split('·')[0].trim();
  ctx.fillText(walkTimeText, 528, luckyY + 94);

  // 7. Owner Match (if present)
  let tipsTop = luckyY + 168;
  if (report.ownerMatch) {
    drawRoundedRect(ctx, 128, tipsTop, CARD_WIDTH - 256, 124, 24);
    ctx.fillStyle = '#F9EDE8';
    ctx.fill();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#D97757';
    ctx.font = '700 25px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
    ctx.fillText(
      lang === 'ko'
        ? `견주 × ${report.profile.name} 찰떡 궁합 ${report.ownerMatch.score}점`
        : `Guardian × ${report.profile.name} Match · ${report.ownerMatch.score}/100`,
      164,
      tipsTop + 38
    );

    ctx.fillStyle = '#3A2F2A';
    ctx.font = '500 23px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
    const matchLines = wrapTextLines(ctx, report.ownerMatch.oneLiner[lang], CARD_WIDTH - 332, 2);
    matchLines.forEach((line, i) => {
      ctx.fillText(line, 164, tipsTop + 76 + i * 30);
    });
    tipsTop += 156;
  }

  // 8. 3-line Element Tips (놀이 · 간식 · 산책)
  ctx.textAlign = 'left';
  ctx.fillStyle = '#70625A';
  ctx.font = '600 25px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
  ctx.fillText(
    lang === 'ko' ? '오행 맞춤 놀이 · 간식 · 산책 팁' : 'Element-Tailored Daily Tips',
    132,
    tipsTop + 14
  );

  const tipRows = [
    { key: lang === 'ko' ? '놀이' : 'Play', color: '#D97757', text: report.tips.play[lang] },
    { key: lang === 'ko' ? '간식' : 'Treat', color: '#6D8468', text: report.tips.treat[lang] },
    { key: lang === 'ko' ? '산책' : 'Walk', color: '#5B7C8D', text: report.tips.walk[lang] },
  ];

  let tipCursor = tipsTop + 60;
  tipRows.forEach((row) => {
    ctx.fillStyle = row.color;
    ctx.font = '700 24px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
    ctx.fillText(row.key, 132, tipCursor);

    ctx.fillStyle = '#3A2F2A';
    ctx.font = '400 24px "Plus Jakarta Sans", "Noto Sans KR", sans-serif';
    const lines = wrapTextLines(ctx, row.text, CARD_WIDTH - 348, 2);
    lines.forEach((ln, idx) => {
      ctx.fillText(ln, 218, tipCursor + idx * 32);
    });
    tipCursor += Math.max(54, lines.length * 32 + 22);
  });

  // Symmetrical bottom botanical corner sprigs
  drawBotanicalSprig(ctx, 88, CARD_HEIGHT - 88, 1, -1);
  drawBotanicalSprig(ctx, CARD_WIDTH - 88, CARD_HEIGHT - 88, -1, -1);

  // Subtle viral source credit in bottom margin matching editorial palette
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = 'rgba(112, 98, 90, 0.72)';
  ctx.font = '500 22px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif';
  ctx.fillText('paw.showyourpw.com', centerX, CARD_HEIGHT - 96);
}

export interface GeneratedCardAsset {
  dataUrl: string;
  blob: Blob | null;
  file: File | null;
  filename: string;
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob | null> {
  return new Promise((resolve) => {
    if (typeof canvas.toBlob !== 'function') {
      resolve(null);
      return;
    }
    canvas.toBlob((blob) => resolve(blob), 'image/png');
  });
}

export async function generateFortuneCardAsset(
  report: SajuReport,
  lang: Language,
  photoDataUrl: string | null
): Promise<GeneratedCardAsset> {
  const canvas = document.createElement('canvas');
  await renderFortuneCardToCanvas(canvas, report, lang, photoDataUrl);
  const dataUrl = canvas.toDataURL('image/png');
  const blob = await canvasToBlob(canvas);
  const safeName = report.profile.name.replace(/[^a-zA-Z0-9가-힣_-]/g, '') || 'pup';
  const filename = `${safeName}_paw_fortune.png`;
  const file =
    blob && typeof File !== 'undefined'
      ? new File([blob], filename, { type: 'image/png' })
      : null;

  return { dataUrl, blob, file, filename };
}

export function triggerAnchorDownload(dataUrl: string, filename: string): void {
  const link = document.createElement('a');
  link.download = filename;
  link.href = dataUrl;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function downloadFortuneCardPng(
  report: SajuReport,
  lang: Language,
  photoDataUrl: string | null
): Promise<string> {
  const asset = await generateFortuneCardAsset(report, lang, photoDataUrl);
  triggerAnchorDownload(asset.dataUrl, asset.filename);
  return asset.dataUrl;
}
