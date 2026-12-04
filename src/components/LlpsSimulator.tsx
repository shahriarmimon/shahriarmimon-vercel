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

const PARTICLE_COUNT = 58;
const CLUSTER_COUNT = 3;

function createSimulationState(width: number, height: number) {
  const nuclei: Nucleus[] = [
    { x: width * 0.27, y: height * 0.45, vx: 0.14, vy: -0.1 },
    { x: width * 0.56, y: height * 0.58, vx: -0.11, vy: 0.12 },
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
      radius: isRbp ? 4.3 : 3.2,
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
    sequesteredPct: 78,
  });

  const tempRef = useRef(temp);
  const runningRef = useRef(running);
  const inViewRef = useRef(true);
  const reducedMotionRef = useRef(false);
  const sizeRef = useRef({ width: 720, height: 240 });
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });
  const simRef = useRef(createSimulationState(720, 240));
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

    // Phase parameter: 0 at <=31C (dilute), ramps up to 1 at 41C
    const currentTemp = tempRef.current;
    const phaseFactor = clamp((currentTemp - 30.5) / 9.5, 0, 1);
    const thermalAgitation = 0.35 + ((currentTemp - 22) / 20) * 0.45;
    const { nuclei, particles } = simRef.current;

    if (advancePhysics) {
      // Drift nucleation centers gently inside cytoplasm
      for (const n of nuclei) {
        n.x += n.vx * (0.4 + phaseFactor * 0.3);
        n.y += n.vy * (0.4 + phaseFactor * 0.3);
        if (n.x < 70 || n.x > width - 70) n.vx *= -1;
        if (n.y < 52 || n.y > height - 52) n.vy *= -1;
        n.x = clamp(n.x, 70, width - 70);
        n.y = clamp(n.y, 52, height - 52);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const target = nuclei[p.cluster];

        if (phaseFactor > 0.08) {
          const dx = target.x - p.x;
          const dy = target.y - p.y;
          const dist = Math.hypot(dx, dy) || 1;
          const pull = phaseFactor * 0.028 * (p.kind === "rbp" ? 1.15 : 0.85);
          p.vx += (dx / dist) * pull;
          p.vy += (dy / dist) * pull;

          // Soft core repulsion inside condensate
          if (dist < 14) {
            p.vx -= (dx / dist) * 0.05;
            p.vy -= (dy / dist) * 0.05;
          }
        } else {
          // Dispersal kick in dilute phase
          p.vx += (Math.random() - 0.5) * 0.14 * thermalAgitation;
          p.vy += (Math.random() - 0.5) * 0.14 * thermalAgitation;
        }

        // Subtle Brownian jitter
        p.vx += (Math.random() - 0.5) * 0.08 * thermalAgitation;
        p.vy += (Math.random() - 0.5) * 0.08 * thermalAgitation;

        // Interactive pointer perturbation
        if (pointerRef.current.active) {
          const pdx = p.x - pointerRef.current.x;
          const pdy = p.y - pointerRef.current.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist > 1 && pdist < 58) {
            const push = ((58 - pdist) / 58) * 0.42;
            p.vx += (pdx / pdist) * push;
            p.vy += (pdy / pdist) * push;
          }
        }

        // Damping & max speed clamp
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
      // Deterministic snapshot placement when prefers-reduced-motion is active
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const target = nuclei[p.cluster];
        const angle = (i * 2.39996) % (Math.PI * 2);
        const spread = (1 - phaseFactor) * 90 + 12 + (i % 4) * 5;
        p.x = clamp(target.x + Math.cos(angle) * spread, 16, width - 16);
        p.y = clamp(target.y + Math.sin(angle) * spread * 0.72, 16, height - 16);
      }
    }

    // Clear canvas & draw microscopic reticle grid
    ctx.fillStyle = "#FAFBF9";
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = "#E8EEEA";
    ctx.lineWidth = 1;
    for (let x = 40; x < width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 40; y < height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Measure droplet occupancy & draw condensate phase-boundary halos
    let sequesteredMrna = 0;
    let totalMrna = 0;
    let activeDroplets = 0;

    for (let c = 0; c < CLUSTER_COUNT; c++) {
      const n = nuclei[c];
      let nearbyCount = 0;
      for (const p of particles) {
        if (Math.hypot(p.x - n.x, p.y - n.y) < 44) {
          nearbyCount++;
        }
      }

      if (phaseFactor > 0.14 && nearbyCount >= 4) {
        activeDroplets++;
        const haloRadius = 24 + phaseFactor * 18;
        const grad = ctx.createRadialGradient(
          n.x,
          n.y,
          4,
          n.x,
          n.y,
          haloRadius
        );
        grad.addColorStop(0, `rgba(22, 101, 52, ${0.14 * phaseFactor})`);
        grad.addColorStop(0.7, `rgba(29, 78, 216, ${0.08 * phaseFactor})`);
        grad.addColorStop(1, "rgba(29, 78, 216, 0)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(n.x, n.y, haloRadius, 0, Math.PI * 2);
        ctx.fill();

        ctx.save();
        ctx.setLineDash([4, 3]);
        ctx.strokeStyle = `rgba(22, 101, 52, ${0.42 * phaseFactor})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(n.x, n.y, haloRadius * 0.85, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // Draw particles
    for (const p of particles) {
      const target = nuclei[p.cluster];
      const inCondensate =
        phaseFactor > 0.14 && Math.hypot(p.x - target.x, p.y - target.y) < 42;

      if (p.kind === "mrna") {
        totalMrna++;
        if (inCondensate) sequesteredMrna++;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      if (p.kind === "rbp") {
        ctx.fillStyle = inCondensate
          ? "rgba(22, 101, 52, 0.88)"
          : "rgba(22, 101, 52, 0.62)";
      } else {
        ctx.fillStyle = inCondensate
          ? "rgba(29, 78, 216, 0.9)"
          : "rgba(29, 78, 216, 0.65)";
      }
      ctx.fill();
    }

    // Subtle scale bar in bottom-right corner
    ctx.fillStyle = "#5C6F66";
    ctx.fillRect(width - 66, height - 18, 48, 2);
    ctx.font = "500 10px monospace";
    ctx.fillText("10 um", width - 66, height - 23);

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
        const h = w < 480 ? 210 : 240;
        if (w !== sizeRef.current.width || h !== sizeRef.current.height) {
          sizeRef.current = { width: w, height: h };
          for (const n of simRef.current.nuclei) {
            n.x = clamp(n.x, 70, w - 70);
            n.y = clamp(n.y, 52, h - 52);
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
    <div className="overflow-hidden rounded-2xl border border-[#DFE6E1] bg-white shadow-[0_4px_20px_rgba(16,33,26,0.04)]">
      {/* Header & Presets */}
      <div className="flex flex-col justify-between gap-3 border-b border-[#DFE6E1] px-5 py-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-0.5 font-mono text-[0.7rem] font-semibold tracking-[0.08em] text-[#166534] uppercase">
            Biophysics Lab Bench &middot; Interactive Model
          </div>
          <h3 className="font-serif text-[1.18rem] font-semibold text-[#10211A]">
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
              className={`rounded-full border px-2.5 py-1 font-mono text-[0.73rem] font-medium transition-colors ${
                Math.abs(temp - preset.val) <= 1
                  ? "border-[#166534] bg-[#ECFDF5] text-[#166534]"
                  : "border-[#DFE6E1] bg-[#FAFBF9] text-[#5C6F66] hover:border-[#166534]/40 hover:text-[#10211A]"
              }`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Canvas Viewport */}
      <div
        ref={containerRef}
        className="relative w-full border-b border-[#DFE6E1] bg-[#FAFBF9]"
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
          className="block h-[210px] w-full cursor-crosshair touch-none sm:h-[240px]"
          aria-label="Interactive simulation showing RNA-binding proteins and mRNA condensing into stress granules above 31 degrees Celsius"
        />

        {/* Legend pill */}
        <div className="pointer-events-none absolute top-2.5 left-3 flex flex-wrap items-center gap-3 rounded-full border border-[#DFE6E1] bg-white/90 px-2.5 py-1 font-mono text-[0.7rem] text-[#34453E] backdrop-blur-xs">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#166534]" />
            <span>Stress RBP</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-[#1D4ED8]" />
            <span>Housekeeping mRNA</span>
          </span>
        </div>
      </div>

      {/* Slider & Playback Controls */}
      <div className="flex flex-col gap-3 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-3">
          <span className="inline-flex items-center gap-1 font-mono text-[0.78rem] font-medium text-[#10211A]">
            <Thermometer className="h-4 w-4 text-[#166534]" />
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
            className="h-1.5 w-full max-w-[260px] cursor-pointer accent-[#166534]"
          />
          <span className="hidden font-mono text-[0.72rem] text-[#5C6F66] sm:inline">
            Adjust temperature to condense or dissolve
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#DFE6E1] bg-[#FAFBF9] px-3 py-1.5 font-mono text-[0.75rem] font-medium text-[#10211A] transition-colors hover:border-[#166534]/40 hover:bg-[#F1F5F2]"
          >
            {running ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                <span>Run</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset simulation"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#DFE6E1] bg-[#FAFBF9] px-3 py-1.5 font-mono text-[0.75rem] font-medium text-[#5C6F66] transition-colors hover:border-[#166534]/40 hover:bg-[#F1F5F2] hover:text-[#10211A]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Live Telemetry Bar */}
      <div className="grid grid-cols-2 gap-2 border-t border-[#DFE6E1] bg-[#FAFBF9] px-5 py-3 font-mono text-[0.75rem] sm:grid-cols-4">
        <div>
          <span className="block text-[0.66rem] text-[#5C6F66] uppercase">
            Temperature
          </span>
          <span className="font-semibold text-[#10211A]">{temp}°C</span>
        </div>
        <div>
          <span className="block text-[0.66rem] text-[#5C6F66] uppercase">
            State
          </span>
          <span
            className={`font-semibold ${
              temp >= 34
                ? "text-[#166534]"
                : temp >= 31
                ? "text-[#1D4ED8]"
                : "text-[#34453E]"
            }`}
          >
            {stats.phase}
          </span>
        </div>
        <div>
          <span className="block text-[0.66rem] text-[#5C6F66] uppercase">
            Condensates
          </span>
          <span className="font-semibold text-[#10211A]">{stats.droplets}</span>
        </div>
        <div>
          <span className="block text-[0.66rem] text-[#5C6F66] uppercase">
            Sequestered mRNA
          </span>
          <span className="font-semibold text-[#1D4ED8]">
            {stats.sequesteredPct}%
          </span>
        </div>
      </div>
    </div>
  );
}
