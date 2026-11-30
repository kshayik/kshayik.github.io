import { useEffect, useRef } from 'react';

// ── Gear drawing ──────────────────────────────────────────────────────────────
function drawGear(
  ctx: CanvasRenderingContext2D,
  cx: number, cy: number,
  outer: number, inner: number,
  teeth: number, angle: number,
  color: string, lineWidth: number,
) {
  const step = (Math.PI * 2) / teeth;
  ctx.beginPath();
  for (let i = 0; i < teeth; i++) {
    const a1 = angle + i * step;
    const a2 = angle + (i + 0.35) * step;
    const a3 = angle + (i + 0.65) * step;
    const a4 = angle + (i + 1)    * step;
    if (i === 0) ctx.moveTo(Math.cos(a1) * inner + cx, Math.sin(a1) * inner + cy);
    ctx.lineTo(Math.cos(a1) * inner + cx, Math.sin(a1) * inner + cy);
    ctx.lineTo(Math.cos(a2) * outer + cx, Math.sin(a2) * outer + cy);
    ctx.lineTo(Math.cos(a3) * outer + cx, Math.sin(a3) * outer + cy);
    ctx.lineTo(Math.cos(a4) * inner + cx, Math.sin(a4) * inner + cy);
  }
  ctx.closePath();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
  // hub circle
  ctx.beginPath();
  ctx.arc(cx, cy, inner * 0.28, 0, Math.PI * 2);
  ctx.stroke();
  // spoke lines
  for (let i = 0; i < 6; i++) {
    const a = angle + (i / 6) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * inner * 0.28, Math.sin(a) * inner * 0.28);
    ctx.moveTo(cx + Math.cos(a) * inner * 0.3, cy + Math.sin(a) * inner * 0.3);
    ctx.lineTo(cx + Math.cos(a) * inner * 0.72, cy + Math.sin(a) * inner * 0.72);
    ctx.stroke();
  }
}

// ── Robotic arm drawing ───────────────────────────────────────────────────────
function drawArm(
  ctx: CanvasRenderingContext2D,
  bx: number, by: number,
  seg1: number, seg2: number,
  t1: number, t2: number,
  color: string,
) {
  const j1x = bx + Math.cos(t1) * seg1;
  const j1y = by + Math.sin(t1) * seg1;
  const t2abs = t1 + t2;
  const eex  = j1x + Math.cos(t2abs) * seg2;
  const eey  = j1y + Math.sin(t2abs) * seg2;

  ctx.lineWidth = 2;
  ctx.strokeStyle = color;
  ctx.lineCap = 'round';

  // Base mount
  ctx.beginPath();
  ctx.moveTo(bx - 14, by + 2); ctx.lineTo(bx + 14, by + 2);
  ctx.moveTo(bx, by + 2); ctx.lineTo(bx, by);
  ctx.stroke();

  // Segment 1
  ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(j1x, j1y); ctx.stroke();

  // Segment 2
  ctx.beginPath(); ctx.moveTo(j1x, j1y); ctx.lineTo(eex, eey); ctx.stroke();

  // Joints
  for (const [jx, jy, r] of [[bx, by, 5], [j1x, j1y, 4], [eex, eey, 3]] as [number,number,number][]) {
    ctx.beginPath(); ctx.arc(jx, jy, r, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
  }

  // End-effector claw
  const clawAngle = t2abs;
  const clawLen = 10;
  const spread  = 0.35;
  for (const side of [-1, 1]) {
    const ca = clawAngle + side * spread;
    ctx.beginPath();
    ctx.moveTo(eex, eey);
    ctx.lineTo(eex + Math.cos(ca) * clawLen, eey + Math.sin(ca) * clawLen);
    ctx.stroke();
  }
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
    let startTime = performance.now();

    const resize = () => {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    // Gear config: { x%, y%, outerR, innerR, teeth, speed, dir }
    const gears = [
      { xf: 0.08, yf: 0.18, outer: 68, inner: 52, teeth: 16, speed: 0.18, dir: 1  },
      { xf: 0.92, yf: 0.72, outer: 90, inner: 70, teeth: 22, speed: 0.12, dir: -1 },
      { xf: 0.82, yf: 0.14, outer: 48, inner: 36, teeth: 12, speed: 0.26, dir:  1 },
      { xf: 0.15, yf: 0.78, outer: 55, inner: 42, teeth: 14, speed: 0.20, dir: -1 },
    ];

    // Arm config: { bx%, by%, seg1, seg2, baseAngle, swing1, swing2, speed }
    const arms = [
      { xf: 0.72, yf: 0.42, seg1: 80, seg2: 60, baseAngle: -1.3, swing1: 0.5, swing2: 0.6, speed: 0.4, phase: 0     },
      { xf: 0.22, yf: 0.55, seg1: 70, seg2: 55, baseAngle: -1.8, swing1: 0.4, swing2: 0.5, speed: 0.35, phase: 1.2  },
    ];

    const draw = (now: number) => {
      const t = (now - startTime) / 1000;
      const W = canvas.width, H = canvas.height;

      ctx.clearRect(0, 0, W, H);

      // ── Gears ──
      const gearColor = 'rgba(96,165,250,0.09)'; // blue-400 at low opacity
      for (const g of gears) {
        const angle = t * g.speed * g.dir;
        drawGear(ctx, g.xf * W, g.yf * H, g.outer, g.inner, g.teeth, angle, gearColor, 1.2);
      }

      // ── Subtle floating particles / nodes ──
      const nodeColor = 'rgba(96,165,250,0.18)';
      ctx.fillStyle = nodeColor;
      const nodes = [
        [0.35, 0.22], [0.60, 0.65], [0.48, 0.80], [0.78, 0.35], [0.12, 0.50],
      ];
      for (const [xf, yf] of nodes) {
        const drift = Math.sin(t * 0.4 + xf * 10) * 4;
        ctx.beginPath();
        ctx.arc(xf * W, yf * H + drift, 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // ── Thin connection lines between nearby nodes ──
      ctx.strokeStyle = 'rgba(96,165,250,0.05)';
      ctx.lineWidth = 0.8;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const ax = nodes[i][0] * W, ay = nodes[i][1] * H;
          const bx = nodes[j][0] * W, by = nodes[j][1] * H;
          const d = Math.hypot(ax - bx, ay - by);
          if (d < 320) {
            ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
          }
        }
      }

      // ── Robotic arms ──
      const armColor = 'rgba(96,165,250,0.18)';
      for (const a of arms) {
        const t1 = a.baseAngle + Math.sin(t * a.speed + a.phase) * a.swing1;
        const t2 = Math.sin(t * a.speed * 1.3 + a.phase + 1) * a.swing2;
        drawArm(ctx, a.xf * W, a.yf * H, a.seg1, a.seg2, t1, t2, armColor);
      }

      animId = requestAnimationFrame(draw);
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
      style={{ opacity: 1 }}
    />
  );
}

