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

  // Gear teeth outline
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

// ── Internal Ring Gear (for Planetary Gearbox) ────────────────────────────────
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

  // Internal teeth (valley center at angle + i*step, tooth tip pointing inward at +0.5*step)
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const base = angle + i * step;
    const a0 = base - 0.20 * step; // root
    const a1 = base + 0.20 * step; // root -> flank inward
    const a2 = base + 0.35 * step; // inward tip start
    const a3 = base + 0.65 * step; // inward tip end
    const a4 = base + 0.80 * step; // flank outward -> root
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

  // Dashed pitch circle
  ctx.save();
  ctx.setLineDash([4, 4]);
  ctx.beginPath();
  ctx.arc(cx, cy, pitch, 0, Math.PI * 2);
  ctx.strokeStyle = accentColor;
  ctx.lineWidth = 0.8;
  ctx.stroke();
  ctx.restore();

  // Outer housing rings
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

  // Mounting bolt holes around outer flange
  const boltR = housingOuter * 0.96;
  for (let i = 0; i < 12; i++) {
    const ba = (i / 12) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(ba) * boltR, cy + Math.sin(ba) * boltR, 3, 0, Math.PI * 2);
    ctx.strokeStyle = accentColor;
    ctx.lineWidth = 0.9;
    ctx.stroke();
  }

  // Degree graduation ticks outside housing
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

// ── Big Blueprint Planetary Gearbox ───────────────────────────────────────────
function drawPlanetaryGearbox(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  m: number,
  t: number,
  isLight: boolean,
) {
  // Tooth counts satisfying (Z_ring + Z_sun) / 3 = integer and Z_ring = Z_sun + 2 * Z_planet
  const zSun = 14;
  const zPlanet = 10;
  const zRing = 34;

  const pitchSun = m * zSun;
  const pitchPlanet = m * zPlanet;
  const pitchRing = m * zRing;
  const carrierR = pitchSun + pitchPlanet;

  // Kinematics with stationary ring (omega_ring = 0)
  const carrierAngle = t * 0.18;
  const sunAngle = carrierAngle * (1 + zRing / zSun);
  const ringAngle = 0;

  const brightGold = isLight ? 'rgba(180, 83, 9, 0.28)' : 'rgba(253, 224, 71, 0.50)';
  const gold = isLight ? 'rgba(146, 64, 14, 0.24)' : 'rgba(251, 191, 36, 0.44)';
  const warmAmber = isLight ? 'rgba(120, 53, 15, 0.28)' : 'rgba(245, 158, 11, 0.46)';
  const softGold = isLight ? 'rgba(180, 83, 9, 0.18)' : 'rgba(252, 211, 77, 0.30)';

  // 1. Stationary Ring Gear + Housing
  drawInternalRingGear(
    ctx,
    cx,
    cy,
    pitchRing - 0.85 * m,
    pitchRing + 1.05 * m,
    pitchRing,
    pitchRing + 5.2 * m,
    zRing,
    ringAngle,
    gold,
    softGold,
  );

  // 2. Orbiting Planet Carrier (dashed circle + triangular arm frame in bright gold)
  ctx.save();
  ctx.setLineDash([5, 5]);
  ctx.beginPath();
  ctx.arc(cx, cy, carrierR, 0, Math.PI * 2);
  ctx.strokeStyle = softGold;
  ctx.lineWidth = 0.9;
  ctx.stroke();
  ctx.restore();

  const planetCenters: [number, number, number][] = [];
  for (let k = 0; k < 3; k++) {
    const phi = carrierAngle + (k * Math.PI * 2) / 3;
    planetCenters.push([cx + Math.cos(phi) * carrierR, cy + Math.sin(phi) * carrierR, phi]);
  }

  // Carrier spider arms
  ctx.save();
  ctx.strokeStyle = isLight ? 'rgba(146, 64, 14, 0.18)' : 'rgba(252, 211, 77, 0.28)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  for (let k = 0; k < 3; k++) {
    ctx.moveTo(cx, cy);
    ctx.lineTo(planetCenters[k][0], planetCenters[k][1]);
  }
  ctx.stroke();
  ctx.restore();

  // 3. Sun Gear (center — bright gold)
  drawBlueprintGear(
    ctx,
    cx,
    cy,
    pitchSun + 0.85 * m,
    pitchSun - 1.05 * m,
    pitchSun,
    zSun,
    sunAngle,
    brightGold,
    warmAmber,
    1.5,
    true,
  );

  // 4. Three Meshed Planet Gears
  for (const [px, py, phi] of planetCenters) {
    const planetAngle =
      phi - 0.5 * ((Math.PI * 2) / zPlanet) - (phi - ringAngle) * (zRing / zPlanet);
    drawBlueprintGear(
      ctx,
      px,
      py,
      pitchPlanet + 0.85 * m,
      pitchPlanet - 1.05 * m,
      pitchPlanet,
      zPlanet,
      planetAngle,
      warmAmber,
      brightGold,
      1.4,
      false,
    );
  }
}

// ── Blueprint Robotic Arm ─────────────────────────────────────────────────────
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
  jointFill: string,
  reachColor: string,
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
  ctx.strokeStyle = reachColor;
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
    ctx.fillStyle = jointFill;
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
export default function BackgroundCanvas({ theme = 'dark' }: { theme?: 'dark' | 'light' }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isLight = theme === 'light';

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const startTime = performance.now();

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Secondary meshed gear pair (bottom-left)
    const sidePair = {
      xf: 0.11,
      yf: 0.78,
      phi: -0.58,
      m: 4.0,
      g1: {
        teeth: 16,
        speed: 0.18,
        dir: 1,
        color: isLight ? 'rgba(180, 83, 9, 0.25)' : 'rgba(253, 224, 71, 0.48)',
        accent: isLight ? 'rgba(120, 53, 15, 0.22)' : 'rgba(245, 158, 11, 0.38)',
      },
      g2: {
        teeth: 10,
        color: isLight ? 'rgba(120, 53, 15, 0.26)' : 'rgba(245, 158, 11, 0.46)',
        accent: isLight ? 'rgba(180, 83, 9, 0.20)' : 'rgba(253, 224, 71, 0.36)',
      },
    };

    // Two articulated blueprint robotic arms
    const arms = [
      {
        xf: 0.12, yf: 0.38, seg1: 82, seg2: 62, baseAngle: -0.95, swing1: 0.30, swing2: 0.48, speed: 0.38, phase: 0.8,
        line: isLight ? 'rgba(146, 64, 14, 0.26)' : 'rgba(251, 191, 36, 0.34)',
        gold: isLight ? 'rgba(180, 83, 9, 0.34)' : 'rgba(217, 119, 6, 0.46)',
      },
      {
        xf: 0.86, yf: 0.84, seg1: 78, seg2: 58, baseAngle: -2.1, swing1: 0.30, swing2: 0.48, speed: 0.42, phase: 2.1,
        line: isLight ? 'rgba(146, 64, 14, 0.24)' : 'rgba(251, 191, 36, 0.32)',
        gold: isLight ? 'rgba(180, 83, 9, 0.32)' : 'rgba(217, 119, 6, 0.44)',
      },
    ];

    const jointFill = isLight ? '#F5EDE2' : '#0B0907';
    const reachColor = isLight ? 'rgba(180, 83, 9, 0.14)' : 'rgba(234, 179, 8, 0.14)';

    const draw = (now: number) => {
      const t = (now - startTime) / 1000;
      const W = canvas.width;
      const H = canvas.height;

      ctx.clearRect(0, 0, W, H);

      // ── Subtle drafting lines & margin ticks ──
      const planetCx = W * 0.80;
      const planetCy = H * 0.34;

      ctx.save();
      ctx.strokeStyle = isLight ? 'rgba(146, 64, 14, 0.08)' : 'rgba(245, 158, 11, 0.10)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, planetCy); ctx.lineTo(W, planetCy);
      ctx.moveTo(planetCx, 0); ctx.lineTo(planetCx, H);
      ctx.moveTo(W * 0.11, 0); ctx.lineTo(W * 0.11, H);
      ctx.stroke();

      // Gold dimension tick marks along left margin
      ctx.strokeStyle = isLight ? 'rgba(180, 83, 9, 0.16)' : 'rgba(250, 204, 21, 0.14)';
      ctx.beginPath();
      for (let y = 60; y < H - 40; y += 28) {
        const len = y % 112 === 60 ? 12 : 6;
        ctx.moveTo(16, y);
        ctx.lineTo(16 + len, y);
      }
      ctx.stroke();
      ctx.restore();

      // ── Big Blueprint Planetary Gearbox ──
      const planetModule = Math.max(3.0, Math.min(5.2, Math.min(W, H) * 0.0058));
      drawPlanetaryGearbox(ctx, planetCx, planetCy, planetModule, t, isLight);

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
        drawBlueprintArm(ctx, a.xf * W, a.yf * H, a.seg1, a.seg2, t1, t2, a.line, a.gold, jointFill, reachColor);
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [isLight]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}
