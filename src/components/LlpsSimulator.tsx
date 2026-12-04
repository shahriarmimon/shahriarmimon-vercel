"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Thermometer } from "lucide-react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  kind: "rbp" | "mrna";
  cluster: number;
  radius: number;
}

interface Nucleus {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const PARTICLE_COUNT = 64;
const CLUSTER_COUNT = 3;

function createSimulationState(width: number, height: number) {
  const nuclei: Nucleus[] = [
    { x: width * 0.26, y: height * 0.45, vx: 0.14, vy: -0.1 },
    { x: width * 0.54, y: height * 0.57, vx: -0.11, vy: 0.12 },
    { x: width * 0.77, y: height * 0.36, vx: 0.1, vy: 0.11 },
  ];

  const particles: Particle[] = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const isRbp = i % 3 !== 0;
    const angle = (i * 2.39996) % (Math.PI * 2);
    const speed = 0.55 + (i % 5) * 0.12;
    particles.push({
      x: 24 + ((i * 73) % Math.max(40, width - 48)),
      y: 24 + ((i * 59) % Math.max(40, height - 48)),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      kind: isRbp ? "rbp" : "mrna",
      cluster: i % CLUSTER_COUNT,
      radius: isRbp ? 4.4 : 3.3,
    });
  }

  return { nuclei, particles };
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

export function LlpsSimulator() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [temp, setTemp] = useState(38);
  const [running, setRunning] = useState(true);
  const [stats, setStats] = useState({
    phase: "Phase Separated (LLPS)",
    droplets: 3,
    sequesteredPct: 79,
  });

  const tempRef = useRef(temp);
  const runningRef = useRef(running);
  const inViewRef = useRef(true);
  const reducedMotionRef = useRef(false);
  const sizeRef = useRef({ width: 720, height: 280 });
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const simRef = useRef(createSimulationState(720, 280));
  const frameCountRef = useRef(0);

  useEffect(() => {
    tempRef.current = temp;
  }, [temp]);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  const drawFrame = useCallback((advancePhysics: boolean) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = sizeRef.current;
    const dpr = window.devicePixelRatio || 1;
    if (
      canvas.width !== Math.round(width * dpr) ||
      canvas.height !== Math.round(height * dpr)
    ) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    const currentTemp = tempRef.current;
    const phaseFactor = clamp((currentTemp - 30.5) / 9.5, 0, 1);
    const thermalAgitation = 0.35 + ((currentTemp - 22) / 20) * 0.45;
    const { nuclei, particles } = simRef.current;

    if (advancePhysics) {
      for (const n of nuclei) {
        n.x += n.vx * (0.4 + phaseFactor * 0.3);
        n.y += n.vy * (0.4 + phaseFactor * 0.3);
        if (n.x < 72 || n.x > width - 72) n.vx *= -1;
        if (n.y < 54 || n.y > height - 54) n.vy *= -1;
        n.x = clamp(n.x, 72, width - 72);
        n.y = clamp(n.y, 54, height - 54);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const target = nuclei[p.cluster];

        if (phaseFactor > 0.08) {
          const dx = target.x - p.x;
          const dy = target.y - p.y;
          const dist = Math.hypot(dx, dy) || 1;
          const pull = phaseFactor * 0.03 * (p.kind === "rbp" ? 1.15 : 0.88);
          p.vx += (dx / dist) * pull;
          p.vy += (dy / dist) * pull;

          if (dist < 15) {
            p.vx -= (dx / dist) * 0.055;
            p.vy -= (dy / dist) * 0.055;
          }
        } else {
          p.vx += (Math.random() - 0.5) * 0.14 * thermalAgitation;
          p.vy += (Math.random() - 0.5) * 0.14 * thermalAgitation;
        }

        p.vx += (Math.random() - 0.5) * 0.08 * thermalAgitation;
        p.vy += (Math.random() - 0.5) * 0.08 * thermalAgitation;

        if (pointerRef.current.active) {
          const pdx = p.x - pointerRef.current.x;
          const pdy = p.y - pointerRef.current.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist > 1 && pdist < 64) {
            const push = ((64 - pdist) / 64) * 0.45;
            p.vx += (pdx / pdist) * push;
            p.vy += (pdy / pdist) * push;
          }
        }

        const damping = phaseFactor > 0.25 ? 0.91 : 0.965;
        p.vx *= damping;
        p.vy *= damping;

        const speed = Math.hypot(p.vx, p.vy);
        const maxSpeed = phaseFactor > 0.25 ? 2.1 : 1.7;
        if (speed > maxSpeed) {
          p.vx = (p.vx / speed) * maxSpeed;
          p.vy = (p.vy / speed) * maxSpeed;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 14 || p.x > width - 14) {
          p.vx *= -0.85;
          p.x = clamp(p.x, 14, width - 14);
        }
        if (p.y < 14 || p.y > height - 14) {
          p.vy *= -0.85;
          p.y = clamp(p.y, 14, height - 14);
        }
      }
    } else if (reducedMotionRef.current) {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const target = nuclei[p.cluster];
        const angle = (i * 2.39996) % (Math.PI * 2);
        const spread = (1 - phaseFactor) * 95 + 12 + (i % 4) * 5;
        p.x = clamp(target.x + Math.cos(angle) * spread, 16, width - 16);
        p.y = clamp(target.y + Math.sin(angle) * spread * 0.72, 16, height - 16);
      }
    }

    // Confocal dark-field microscopy backdrop
    ctx.fillStyle = "#050E0B";
    ctx.fillRect(0, 0, width, height);

    // Subtle confocal radial vignette
    const bgGlow = ctx.createRadialGradient(
      width * 0.5,
      height * 0.5,
      20,
      width * 0.5,
      height * 0.5,
      width * 0.65
    );
    bgGlow.addColorStop(0, "rgba(16, 185, 129, 0.08)");
    bgGlow.addColorStop(1, "rgba(5, 14, 11, 0)");
    ctx.fillStyle = bgGlow;
    ctx.fillRect(0, 0, width, height);

    // Fine teal confocal reticle grid
    ctx.strokeStyle = "rgba(52, 211, 153, 0.07)";
    ctx.lineWidth = 1;
    for (let x = 44; x < width; x += 44) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 44; y < height; y += 44) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    let sequesteredMrna = 0;
    let totalMrna = 0;
    let activeDroplets = 0;

    // Glowing GFP / Cyan Stress Granule Condensate Halos
    for (let c = 0; c < CLUSTER_COUNT; c++) {
      const n = nuclei[c];
      let nearbyCount = 0;
      for (const p of particles) {
        if (Math.hypot(p.x - n.x, p.y - n.y) < 46) {
          nearbyCount++;
        }
      }

      if (phaseFactor > 0.14 && nearbyCount >= 4) {
        activeDroplets++;
        const haloRadius = 28 + phaseFactor * 22;
        const grad = ctx.createRadialGradient(
          n.x,
          n.y,
          4,
          n.x,
          n.y,
          haloRadius
        );
        grad.addColorStop(0, `rgba(52, 211, 153, ${0.32 * phaseFactor})`);
        grad.addColorStop(0.55, `rgba(56, 189, 248, ${0.14 * phaseFactor})`);
        grad.addColorStop(1, "rgba(52, 211, 153, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = `rgba(52, 211, 153, ${0.65 * phaseFactor})`;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(n.x, n.y, haloRadius * 0.82, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Fluorescent particles with subtle glow
    for (const p of particles) {
      const target = nuclei[p.cluster];
      const inCondensate =
        phaseFactor > 0.14 && Math.hypot(p.x - target.x, p.y - target.y) < 44;

      if (p.kind === "mrna") {
        totalMrna++;
        if (inCondensate) sequesteredMrna++;
      }

      ctx.save();
      if (p.kind === "rbp") {
        ctx.shadowColor = "rgba(52, 211, 153, 0.85)";
        ctx.shadowBlur = inCondensate ? 10 : 5;
        ctx.fillStyle = inCondensate ? "#6EE7B7" : "#34D399";
      } else {
        ctx.shadowColor = "rgba(56, 189, 248, 0.9)";
        ctx.shadowBlur = inCondensate ? 11 : 5;
        ctx.fillStyle = inCondensate ? "#7DD3FC" : "#38BDF8";
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Luminous confocal scale bar
    ctx.fillStyle = "rgba(214, 229, 223, 0.85)";
    ctx.fillRect(width - 68, height - 18, 48, 2);
    ctx.font = "500 10px monospace";
    ctx.fillText("10 um", width - 68, height - 24);

    ctx.restore();

    frameCountRef.current += 1;
    if (frameCountRef.current % 12 === 0 || !advancePhysics) {
      const pct =
        totalMrna > 0 ? Math.round((sequesteredMrna / totalMrna) * 100) : 0;
      const phaseLabel =
        phaseFactor < 0.14
          ? "Dilute Cytoplasm"
          : phaseFactor < 0.45
          ? "Nucleating Condensates"
          : "Phase Separated (LLPS)";
      setStats({
        phase: phaseLabel,
        droplets: activeDroplets,
        sequesteredPct: pct,
      });
    }
  }, []);

  useEffect(() => {
    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    reducedMotionRef.current = mql.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      drawFrame(false);
    };
    mql.addEventListener("change", onMotionChange);

    const container = containerRef.current;
    const resizeObs = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(280, Math.floor(entry.contentRect.width));
        const h = w < 520 ? 225 : 285;
        if (w !== sizeRef.current.width || h !== sizeRef.current.height) {
          sizeRef.current = { width: w, height: h };
          for (const n of simRef.current.nuclei) {
            n.x = clamp(n.x, 72, w - 72);
            n.y = clamp(n.y, 54, h - 54);
          }
          drawFrame(false);
        }
      }
    });
    if (container) resizeObs.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    if (container) io.observe(container);

    let rafId = 0;
    const loop = () => {
      if (
        runningRef.current &&
        inViewRef.current &&
        !reducedMotionRef.current
      ) {
        drawFrame(true);
      }
      rafId = window.requestAnimationFrame(loop);
    };

    drawFrame(!reducedMotionRef.current);
    rafId = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      io.disconnect();
      mql.removeEventListener("change", onMotionChange);
    };
  }, [drawFrame]);

  useEffect(() => {
    if (reducedMotionRef.current || !running) {
      drawFrame(false);
    }
  }, [temp, running, drawFrame]);

  const handleReset = () => {
    const { width, height } = sizeRef.current;
    simRef.current = createSimulationState(width, height);
    setTemp(38);
    setRunning(true);
    drawFrame(true);
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#091511] text-white shadow-[0_24px_64px_rgba(0,0,0,0.45)]">
      {/* Header & Presets */}
      <div className="flex flex-col justify-between gap-3 border-b border-white/10 px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-0.5 font-mono text-[0.7rem] font-semibold tracking-[0.09em] text-[#34D399] uppercase">
            Confocal Simulation &middot; Live Biophysical Model
          </div>
          <h3 className="font-serif text-[1.22rem] font-medium text-white">
            Plant Stress Granule Phase Separation (LLPS)
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {[
            { label: "24°C Ambient", val: 24 },
            { label: "34°C Threshold", val: 34 },
            { label: "41°C Heat Shock", val: 41 },
          ].map((preset) => (
            <button
              key={preset.val}
              type="button"
              onClick={() => setTemp(preset.val)}
              className={`rounded-full border px-3 py-1 font-mono text-[0.73rem] font-medium transition-all ${
                Math.abs(temp - preset.val) <= 1
                  ? "border-[#34D399] bg-[#10B981]/20 text-[#6EE7B7] shadow-[0_0_14px_rgba(16,185,129,0.28)]"
                  : "border-white/15 bg-white/5 text-[#A4BDB3] hover:border-white/30 hover:text-white"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Confocal Canvas Viewport */}
      <div
        ref={containerRef}
        className="relative w-full border-b border-white/10 bg-[#050E0B]"
      >
        <canvas
          ref={canvasRef}
          onPointerMove={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            pointerRef.current = {
              x: e.clientX - rect.left,
              y: e.clientY - rect.top,
              active: true,
            };
          }}
          onPointerLeave={() => {
            pointerRef.current.active = false;
          }}
          className="block h-[225px] w-full cursor-crosshair touch-none sm:h-[285px]"
          aria-label="Interactive confocal simulation showing GFP-green stress proteins and cyan mRNAs condensing into stress granules above 31 degrees Celsius"
        />

        {/* Legend pill */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap items-center gap-3 rounded-full border border-white/15 bg-[#091511]/85 px-3 py-1 font-mono text-[0.7rem] text-[#D6E5DF] backdrop-blur-md">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#34D399] shadow-[0_0_6px_#34D399]" />
            <span>GFP-RBP</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#38BDF8] shadow-[0_0_6px_#38BDF8]" />
            <span>mRNA Cargo</span>
          </span>
        </div>
      </div>

      {/* Slider & Playback Controls */}
      <div className="flex flex-col gap-3 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-3">
          <span className="inline-flex items-center gap-1.5 font-mono text-[0.82rem] font-semibold text-[#34D399]">
            <Thermometer className="h-4 w-4" />
            <span>{temp}°C</span>
          </span>
          <input
            type="range"
            min={22}
            max={42}
            step={1}
            value={temp}
            onChange={(e) => setTemp(Number(e.target.value))}
            aria-label="Cellular stress temperature in degrees Celsius"
            className="h-1.5 w-full max-w-[280px] cursor-pointer accent-[#10B981]"
          />
          <span className="hidden font-mono text-[0.72rem] text-[#8FA89E] sm:inline">
            Move cursor over field to agitate molecules
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[0.75rem] font-medium text-white transition-colors hover:border-[#34D399]/50 hover:bg-white/10"
          >
            {running ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#34D399]" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 text-[#34D399]" />
                <span>Run</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset simulation"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-[0.75rem] font-medium text-[#A4BDB3] transition-colors hover:border-white/30 hover:bg-white/10 hover:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Glowing Dark-Glass Telemetry Bar */}
      <div className="grid grid-cols-2 gap-2.5 border-t border-white/10 bg-[#050E0B]/70 px-5 py-3.5 font-mono text-[0.76rem] sm:grid-cols-4">
        <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
          <span className="block text-[0.65rem] text-[#8FA89E] uppercase">
            Temperature
          </span>
          <span className="font-semibold text-white">{temp}°C</span>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
          <span className="block text-[0.65rem] text-[#8FA89E] uppercase">
            State
          </span>
          <span
            className={`font-semibold ${
              temp >= 34
                ? "text-[#34D399]"
                : temp >= 31
                ? "text-[#38BDF8]"
                : "text-[#D6E5DF]"
            }`}
          >
            {stats.phase}
          </span>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
          <span className="block text-[0.65rem] text-[#8FA89E] uppercase">
            Condensates
          </span>
          <span className="font-semibold text-white">{stats.droplets}</span>
        </div>
        <div className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
          <span className="block text-[0.65rem] text-[#8FA89E] uppercase">
            Sequestered mRNA
          </span>
          <span className="font-semibold text-[#38BDF8]">
            {stats.sequesteredPct}%
          </span>
        </div>
      </div>
    </div>
  );
}
