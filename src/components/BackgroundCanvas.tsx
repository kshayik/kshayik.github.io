import { useEffect, useRef } from 'react';

// ── External Blueprint Gear ───────────────────────────────────────────────────
function drawBlueprintGear(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  outer: number,
  inner: number,
  pitch: number,
  teeth: number,
  angle: number,
  color: string,
  accentColor: string,
  lineWidth: number,
  detailed = true,
) {
  const step = (Math.PI * 2) / teeth;
  ctx.save();

  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const base = angle + i * step;
    const a0 = base - 0.20 * step;
    const a1 = base + 0.20 * step;
    const a2 = base + 0.35 * step;
    const a3 = base + 0.65 * step;
    const a4 = base + 0.80 * step;
    if (i === 0) ctx.moveTo(cx + Math.cos(a0) * inner, cy + Math.sin(a0) * inner);
    ctx.lineTo(cx + Math.cos(a1) * inner, cy + Math.sin(a1) * inner);
    ctx.lineTo(cx + Math.cos(a2) * outer, cy + Math.sin(a2) * outer);
    ctx.lineTo(cx + Math.cos(a3) * outer, cy + Math.sin(a3) * outer);
    ctx.lineTo(cx + Math.cos(a4) * inner, cy + Math.sin(a4) * inner);
  }
  ctx.closePath();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.stroke();

  // Dashed pitch circle
  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.arc(cx, cy, pitch, 0, Math.PI * 2);
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 0.8;
  ctx.stroke();
  ctx.restore();

  // Inner structural rim
  const rimR = inner * 0.80;
  ctx.beginPath();
  ctx.arc(cx, cy, rimR, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.stroke();

  if (detailed) {
    ctx.beginPath();
    ctx.arc(cx, cy, inner * 0.68, 0, Math.PI * 2);
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  // Hub rings
  const hubR = inner * 0.30;
  ctx.beginPath();
  ctx.arc(cx, cy, hubR, 0, Math.PI * 2);
  ctx.lineWidth = lineWidth;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, hubR * 0.45, 0, Math.PI * 2);
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 1;
  ctx.stroke();

  // Spokes
  const spokeCount = detailed ? 6 : 5;
  for (let i = 0; i < spokeCount; i++) {
    const a = angle + (i / spokeCount) * Math.PI * 2;
    const rStart = hubR;
    const rEnd = detailed ? inner * 0.68 : rimR;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * rStart, cy + Math.sin(a) * rStart);
    ctx.lineTo(cx + Math.cos(a) * rEnd, cy + Math.sin(a) * rEnd);
    ctx.strokeStyle = color;
    ctx.lineWidth = detailed ? 1.1 : 0.9;
    ctx.stroke();
  }

  // Center crosshair
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(cx - 8, cy);
  ctx.lineTo(cx + 8, cy);
  ctx.moveTo(cx, cy - 8);
  ctx.lineTo(cx, cy + 8);
  ctx.stroke();

  ctx.restore();
}

// ── Internal Ring Gear (cached in offscreen static layer) ─────────────────────
function drawInternalRingGear(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  toothTipInner: number,
  toothRootOuter: number,
  pitch: number,
  housingOuter: number,
  teeth: number,
  angle: number,
  color: string,
  accentColor: string,
) {
  const step = (Math.PI * 2) / teeth;
  ctx.save();

  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const base = angle + i * step;
    const a0 = base - 0.20 * step;
    const a1 = base + 0.20 * step;
    const a2 = base + 0.35 * step;
    const a3 = base + 0.65 * step;
    const a4 = base + 0.80 * step;
    if (i === 0) ctx.moveTo(cx + Math.cos(a0) * toothRootOuter, cy + Math.sin(a0) * toothRootOuter);
    ctx.lineTo(cx + Math.cos(a1) * toothRootOuter, cy + Math.sin(a1) * toothRootOuter);
    ctx.lineTo(cx + Math.cos(a2) * toothTipInner, cy + Math.sin(a2) * toothTipInner);
    ctx.lineTo(cx + Math.cos(a3) * toothTipInner, cy + Math.sin(a3) * toothTipInner);
    ctx.lineTo(cx + Math.cos(a4) * toothRootOuter, cy + Math.sin(a4) * toothRootOuter);
  }
  ctx.closePath();
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.arc(cx, cy, pitch, 0, Math.PI * 2);
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 0.8;
  ctx.stroke();
  ctx.restore();

  ctx.beginPath();
  ctx.arc(cx, cy, housingOuter * 0.92, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(cx, cy, housingOuter, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = 1.6;
  ctx.stroke();

  const boltR = housingOuter * 0.96;
  for (let i = 0; i < 12; i++) {
    const ba = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(ba) * boltR, cy + Math.sin(ba) * boltR, 3, 0, Math.PI * 2);
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }

  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  for (let i = 0; i < 72; i++) {
    const ta = (i / 72) * Math.PI * 2;
    const len = i % 6 === 0 ? 9 : 4;
    ctx.moveTo(cx + Math.cos(ta) * (housingOuter + 3), cy + Math.sin(ta) * (housingOuter + 3));
    ctx.lineTo(cx + Math.cos(ta) * (housingOuter + 3 + len), cy + Math.sin(ta) * (housingOuter + 3 + len));
  }
  ctx.stroke();

  ctx.restore();
}

// ── Blueprint Robotic Arm (thicker links) ─────────────────────────────────────
function drawBlueprintArm(
  ctx: CanvasRenderingContext2D,
  bx: number,
  by: number,
  seg1: number,
  seg2: number,
  t1: number,
  t2: number,
  lineColor: string,
  goldColor: string,
) {
  const j1x = bx + Math.cos(t1) * seg1;
  const j1y = by + Math.sin(t1) * seg1;
  const t2abs = t1 + t2;
  const eex = j1x + Math.cos(t2abs) * seg2;
  const eey = j1y + Math.sin(t2abs) * seg2;

  ctx.save();

  // Dashed reach-envelope arc around base
  ctx.save();
  ctx.setLineDash([3, 6]);
  ctx.beginPath();
  ctx.arc(bx, by, seg1 + seg2, -Math.PI * 0.95, -Math.PI * 0.05);
  ctx.strokeStyle = 'rgba(234, 179, 8, 0.14)';
  ctx.lineWidth = 0.9;
  ctx.stroke();
  ctx.restore();

  // Pedestal base
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(bx - 24, by + 6);
  ctx.lineTo(bx + 24, by + 6);
  ctx.moveTo(bx - 16, by + 6);
  ctx.lineTo(bx - 11, by - 6);
  ctx.lineTo(bx + 11, by - 6);
  ctx.lineTo(bx + 16, by + 6);
  ctx.stroke();

  // Segment 1 (thicker double-rail + centerline)
  const p1x = -Math.sin(t1) * 8.5;
  const p1y = Math.cos(t1) * 8.5;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.moveTo(bx + p1x, by + p1y);
  ctx.lineTo(j1x + p1x, j1y + p1y);
  ctx.moveTo(bx - p1x, by - p1y);
  ctx.lineTo(j1x - p1x, j1y - p1y);
  ctx.stroke();

  ctx.save();
  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = goldColor;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.lineTo(j1x, j1y);
  ctx.stroke();
  ctx.restore();

  // Segment 2 (thicker double-rail)
  const p2x = -Math.sin(t2abs) * 6;
  const p2y = Math.cos(t2abs) * 6;
  ctx.strokeStyle = lineColor;
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(j1x + p2x, j1y + p2y);
  ctx.lineTo(eex + p2x, eey + p2y);
  ctx.moveTo(j1x - p2x, j1y - p2y);
  ctx.lineTo(eex - p2x, eey - p2y);
  ctx.stroke();

  // Joint bearings
  for (const [jx, jy, r] of [
    [bx, by, 10],
    [j1x, j1y, 8],
    [eex, eey, 5.5],
  ] as [number, number, number][]) {
    ctx.beginPath();
    ctx.arc(jx, jy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#0B0907';
    ctx.fill();
    ctx.strokeStyle = goldColor;
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(jx, jy, r * 0.45, 0, Math.PI * 2);
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }

  // End-effector gripper
  const clawLen = 17;
  const spread = 0.42;
  ctx.strokeStyle = goldColor;
  ctx.lineWidth = 2.2;
  for (const side of [-1, 1]) {
    const ca = t2abs + side * spread;
    const midX = eex + Math.cos(ca) * (clawLen * 0.65);
    const midY = eey + Math.sin(ca) * (clawLen * 0.65);
    const tipX = midX + Math.cos(t2abs - side * 0.15) * (clawLen * 0.55);
    const tipY = midY + Math.sin(t2abs - side * 0.15) * (clawLen * 0.55);
    ctx.beginPath();
    ctx.moveTo(eex, eey);
    ctx.lineTo(midX, midY);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();
  }

  ctx.restore();
}

// ── Main component ────────────────────────────────────────────────────────────
export default function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const startTime = performance.now();
    let lastDraw = 0;

    // Offscreen cache for static background elements (drafting lines, margin ticks, stationary ring gear)
    const staticCanvas = document.createElement('canvas');
    const staticCtx = staticCanvas.getContext('2d');

    const buildStaticLayer = () => {
      const W = canvas.width;
      const H = canvas.height;
      staticCanvas.width = W;
      staticCanvas.height = H;
      if (!staticCtx) return;
      staticCtx.clearRect(0, 0, W, H);

      const planetCx = W * 0.80;
      const planetCy = H * 0.34;
      const planetModule = Math.max(3.0, Math.min(5.2, Math.min(W, H) * 0.0058));
      const zRing = 34;
      const pitchRing = planetModule * zRing;
      const gold = 'rgba(251, 191, 36, 0.44)';
      const softGold = 'rgba(252, 211, 77, 0.30)';

      // Drafting reference lines
      staticCtx.save();
      staticCtx.strokeStyle = 'rgba(245, 158, 11, 0.10)';
      staticCtx.lineWidth = 1;
      staticCtx.beginPath();
      staticCtx.moveTo(0, planetCy); staticCtx.lineTo(W, planetCy);
      staticCtx.moveTo(planetCx, 0); staticCtx.lineTo(planetCx, H);
      staticCtx.moveTo(W * 0.11, 0); staticCtx.lineTo(W * 0.11, H);
      staticCtx.stroke();

      // Gold dimension tick marks along left margin
      staticCtx.strokeStyle = 'rgba(250, 204, 21, 0.14)';
      staticCtx.beginPath();
      for (let y = 60; y < H - 40; y += 28) {
        const len = y % 112 === 60 ? 12 : 6;
        staticCtx.moveTo(16, y);
        staticCtx.lineTo(16 + len, y);
      }
      staticCtx.stroke();
      staticCtx.restore();

      // Stationary Ring Gear + Housing + Carrier Pitch Circle
      drawInternalRingGear(
        staticCtx,
        planetCx,
        planetCy,
        pitchRing - 0.85 * planetModule,
        pitchRing + 1.05 * planetModule,
        pitchRing,
        pitchRing + 5.2 * planetModule,
        zRing,
        0,
        gold,
        softGold,
      );

      const carrierR = planetModule * (14 + 10);
      staticCtx.save();
      staticCtx.setLineDash([5, 5]);
      staticCtx.beginPath();
      staticCtx.arc(planetCx, planetCy, carrierR, 0, Math.PI * 2);
      staticCtx.strokeStyle = softGold;
      staticCtx.lineWidth = 0.9;
      staticCtx.stroke();
      staticCtx.restore();
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      buildStaticLayer();
    };
    resize();
    window.addEventListener('resize', resize);

    // Secondary meshed gear pair (bottom-left — bright gold & warm amber)
    const sidePair = {
      xf: 0.11,
      yf: 0.78,
      phi: -0.58,
      m: 4.0,
      g1: { teeth: 16, speed: 0.18, dir: 1, color: 'rgba(253, 224, 71, 0.48)', accent: 'rgba(245, 158, 11, 0.38)' },
      g2: { teeth: 10, color: 'rgba(245, 158, 11, 0.46)', accent: 'rgba(253, 224, 71, 0.36)' },
    };

    // Two articulated blueprint robotic arms
    const arms = [
      { xf: 0.12, yf: 0.38, seg1: 82, seg2: 62, baseAngle: -0.95, swing1: 0.30, swing2: 0.48, speed: 0.38, phase: 0.8, line: 'rgba(251, 191, 36, 0.34)', gold: 'rgba(217, 119, 6, 0.46)' },
      { xf: 0.86, yf: 0.84, seg1: 78, seg2: 58, baseAngle: -2.1, swing1: 0.30, swing2: 0.48, speed: 0.42, phase: 2.1, line: 'rgba(251, 191, 36, 0.32)', gold: 'rgba(217, 119, 6, 0.44)' },
    ];

    const draw = (now: number) => {
      animId = requestAnimationFrame(draw);
      if (document.hidden || now - lastDraw < 33) return; // ~30fps cap & pause when tab hidden
      lastDraw = now;

      const t = (now - startTime) / 1000;
      const W = canvas.width;
      const H = canvas.height;

      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(staticCanvas, 0, 0);

      // ── Dynamic Planetary Sun & 3 Planets ──
      const planetCx = W * 0.80;
      const planetCy = H * 0.34;
      const planetModule = Math.max(3.0, Math.min(5.2, Math.min(W, H) * 0.0058));
      const zSun = 14;
      const zPlanet = 10;
      const zRing = 34;
      const pitchSun = planetModule * zSun;
      const pitchPlanet = planetModule * zPlanet;
      const carrierR = pitchSun + pitchPlanet;
      const carrierAngle = t * 0.18;
      const sunAngle = carrierAngle * (1 + zRing / zSun);

      const brightGold = 'rgba(253, 224, 71, 0.50)';
      const warmAmber = 'rgba(245, 158, 11, 0.46)';

      const planetCenters: [number, number, number][] = [];
      for (let k = 0; k < 3; k++) {
        const phi = carrierAngle + (k * Math.PI * 2) / 3;
        planetCenters.push([planetCx + Math.cos(phi) * carrierR, planetCy + Math.sin(phi) * carrierR, phi]);
      }

      ctx.save();
      ctx.strokeStyle = 'rgba(252, 211, 77, 0.28)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let k = 0; k < 3; k++) {
        ctx.moveTo(planetCx, planetCy);
        ctx.lineTo(planetCenters[k][0], planetCenters[k][1]);
      }
      ctx.stroke();
      ctx.restore();

      drawBlueprintGear(ctx, planetCx, planetCy, pitchSun + 0.85 * planetModule, pitchSun - 1.05 * planetModule, pitchSun, zSun, sunAngle, brightGold, warmAmber, 1.5, true);
      for (const [px, py, phi] of planetCenters) {
        const planetAngle = phi - 0.5 * ((Math.PI * 2) / zPlanet) - phi * (zRing / zPlanet);
        drawBlueprintGear(ctx, px, py, pitchPlanet + 0.85 * planetModule, pitchPlanet - 1.05 * planetModule, pitchPlanet, zPlanet, planetAngle, warmAmber, brightGold, 1.4, false);
      }

      // ── Secondary Meshed Gear Pair (bottom-left) ──
      {
        const cx1 = sidePair.xf * W;
        const cy1 = sidePair.yf * H;
        const m = sidePair.m;
        const pitch1 = m * sidePair.g1.teeth;
        const pitch2 = m * sidePair.g2.teeth;
        const dist = pitch1 + pitch2;
        const cx2 = cx1 + Math.cos(sidePair.phi) * dist;
        const cy2 = cy1 + Math.sin(sidePair.phi) * dist;

        const angle1 = t * sidePair.g1.speed * sidePair.g1.dir;
        const angle2 =
          sidePair.phi +
          Math.PI -
          Math.PI / sidePair.g2.teeth -
          (angle1 - sidePair.phi) * (sidePair.g1.teeth / sidePair.g2.teeth);

        drawBlueprintGear(ctx, cx1, cy1, pitch1 + 0.85 * m, pitch1 - 1.05 * m, pitch1, sidePair.g1.teeth, angle1, sidePair.g1.color, sidePair.g1.accent, 1.3, true);
        drawBlueprintGear(ctx, cx2, cy2, pitch2 + 0.85 * m, pitch2 - 1.05 * m, pitch2, sidePair.g2.teeth, angle2, sidePair.g2.color, sidePair.g2.accent, 1.3, false);
      }

      // ── Blueprint Robotic Arms ──
      for (const a of arms) {
        const t1 = a.baseAngle + Math.sin(t * a.speed + a.phase) * a.swing1;
        const t2 = Math.sin(t * a.speed * 1.3 + a.phase + 1) * a.swing2;
        drawBlueprintArm(ctx, a.xf * W, a.yf * H, a.seg1, a.seg2, t1, t2, a.line, a.gold);
      }
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
