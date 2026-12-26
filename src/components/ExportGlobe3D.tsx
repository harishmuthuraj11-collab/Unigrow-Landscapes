import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Compass,
  Globe2,
  MapPin,
  Package,
  Pause,
  Play,
  RotateCcw,
  Ship,
} from "lucide-react";
import {
  EXPORT_DESTINATIONS,
  EXPORT_ORIGIN,
  type ExportDestination,
} from "../data/exports";

interface ExportGlobe3DProps {
  onOpenQuote: (defaultService?: string, defaultProduct?: string) => void;
}

const REGIONS = [
  "All Routes",
  "Middle East (GCC)",
  "South Asia & Indian Ocean",
  "Europe",
  "East & Southeast Asia",
] as const;

// Continental landmass boxes [latMin, latMax, lonMin, lonMax, step]
const LANDMASS_BOXES: Array<[number, number, number, number, number]> = [
  // India & South Asia
  [8, 33, 69, 89, 2.8],
  [20, 28, 89, 97, 3.2],
  // Middle East / Arabian Peninsula
  [13, 33, 35, 60, 3.2],
  // Europe (with purple/amber city-light accent)
  [37, 58, -8, 30, 3.5],
  [55, 70, 6, 32, 4.2],
  // Central, East & Southeast Asia
  [30, 56, 62, 132, 4.2],
  [10, 28, 97, 112, 3.5],
  [31, 44, 126, 142, 3.2],
  // Africa
  [15, 35, -16, 35, 4.0],
  [-33, 15, 10, 42, 4.2],
  // Australia
  [-36, -13, 114, 152, 4.2],
  // North America
  [25, 62, -125, -62, 4.8],
  [15, 25, -105, -85, 4.2],
  // South America
  [-50, 10, -78, -36, 4.5],
];

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface LandDot extends Vec3 {
  kind: "polar" | "europe" | "city" | "land";
  brightness: number;
  size: number;
}

function latLonToVec3(latDeg: number, lonDeg: number, radius = 1): Vec3 {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180;
  const cosLat = Math.cos(lat);
  return {
    x: radius * cosLat * Math.sin(lon),
    y: -radius * Math.sin(lat),
    z: radius * cosLat * Math.cos(lon),
  };
}

function rotatePoint(p: Vec3, rotX: number, rotY: number): Vec3 {
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

function slerpVec3(a: Vec3, b: Vec3, t: number): Vec3 {
  const dot = Math.max(-1, Math.min(1, a.x * b.x + a.y * b.y + a.z * b.z));
  const omega = Math.acos(dot);
  if (omega < 0.0001) {
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      z: a.z + (b.z - a.z) * t,
    };
  }
  const sinOmega = Math.sin(omega);
  const s0 = Math.sin((1 - t) * omega) / sinOmega;
  const s1 = Math.sin(t * omega) / sinOmega;
  return {
    x: s0 * a.x + s1 * b.x,
    y: s0 * a.y + s1 * b.y,
    z: s0 * a.z + s1 * b.z,
  };
}

export function ExportGlobe3D({ onOpenQuote }: ExportGlobe3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [selectedRegion, setSelectedRegion] =
    useState<(typeof REGIONS)[number]>("All Routes");
  const [selectedId, setSelectedId] = useState<string>(
    EXPORT_DESTINATIONS[4].id
  );
  const [autoRotate, setAutoRotate] = useState(true);

  const visibleDestinations = useMemo(
    () =>
      selectedRegion === "All Routes"
        ? EXPORT_DESTINATIONS
        : EXPORT_DESTINATIONS.filter((d) => d.region === selectedRegion),
    [selectedRegion]
  );

  const activeDestination: ExportDestination = useMemo(
    () =>
      visibleDestinations.find((d) => d.id === selectedId) ||
      visibleDestinations[0] ||
      EXPORT_DESTINATIONS[0],
    [visibleDestinations, selectedId]
  );

  // Precompute 3D continental city-lights + polar ice dots (modeled on the Earth-at-night reference)
  const landDots = useMemo<LandDot[]>(() => {
    const pts: LandDot[] = [];
    let seed = 17;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (const [latMin, latMax, lonMin, lonMax, step] of LANDMASS_BOXES) {
      for (let lat = latMin; lat <= latMax; lat += step) {
        for (let lon = lonMin; lon <= lonMax; lon += step) {
          const jLat = lat + (rand() - 0.5) * step * 0.7;
          const jLon = lon + (rand() - 0.5) * step * 0.7;
          const v = latLonToVec3(jLat, jLon, 1);
          const isEurope = jLat > 36 && jLon > -10 && jLon < 28;
          const isCity = rand() > 0.48;
          pts.push({
            ...v,
            kind: isEurope && isCity ? "europe" : isCity ? "city" : "land",
            brightness: 0.45 + rand() * 0.55,
            size: isCity ? 1.1 + rand() * 1.1 : 1.7 + rand() * 0.8,
          });
        }
      }
    }

    // Northern polar ice cap dots (matching the sunlit Arctic rim in reference)
    for (let lat = 68; lat <= 84; lat += 3.2) {
      for (let lon = -180; lon < 180; lon += 7) {
        const v = latLonToVec3(lat, lon, 1);
        pts.push({
          ...v,
          kind: "polar",
          brightness: 0.55 + rand() * 0.35,
          size: 1.6 + rand() * 1.0,
        });
      }
    }

    return pts;
  }, []);

  // Background starfield
  const stars = useMemo(
    () =>
      Array.from({ length: 110 }, (_, i) => ({
        nx: ((i * 73 + 19) % 100) / 100,
        ny: ((i * 41 + 37) % 100) / 100,
        r: 0.5 + (i % 3) * 0.45,
        phase: i * 0.7,
      })),
    []
  );

  // Rotation state centered near India / Middle East / Europe (~26°N, ~58°E)
  const rotRef = useRef({
    x: 0.42,
    y: -1.02,
    targetX: null as number | null,
    targetY: null as number | null,
  });

  const dragRef = useRef<{
    dragging: boolean;
    lastX: number;
    lastY: number;
    moved: boolean;
  }>({ dragging: false, lastX: 0, lastY: 0, moved: false });

  const projectedPinsRef = useRef<
    Array<{ id: string; sx: number; sy: number; z: number }>
  >([]);

  const focusOnLatLon = (lat: number, lon: number) => {
    rotRef.current.targetY = -(lon * Math.PI) / 180;
    rotRef.current.targetX = Math.max(
      -0.65,
      Math.min(0.65, ((lat * Math.PI) / 180) * 0.75)
    );
  };

  const handleSelectDestination = (dest: ExportDestination) => {
    setSelectedId(dest.id);
    setAutoRotate(false);
    focusOnLatLon(dest.lat, dest.lon);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let t = 0;
    let lastNow = performance.now();

    const originVec = latLonToVec3(EXPORT_ORIGIN.lat, EXPORT_ORIGIN.lon, 1);

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - lastNow) / 1000);
      lastNow = now;
      t += dt;

      const rot = rotRef.current;
      if (rot.targetX !== null && rot.targetY !== null) {
        rot.x += (rot.targetX - rot.x) * 0.08;
        const diffY = Math.atan2(
          Math.sin(rot.targetY - rot.y),
          Math.cos(rot.targetY - rot.y)
        );
        rot.y += diffY * 0.08;
        if (Math.abs(rot.targetX - rot.x) < 0.005 && Math.abs(diffY) < 0.005) {
          rot.targetX = null;
          rot.targetY = null;
        }
      } else if (autoRotate && !dragRef.current.dragging) {
        rot.y += dt * 0.14;
      }

      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const cx = w / 2;
      const cy = h / 2;
      const R = Math.min(w, h) * 0.4;

      ctx.clearRect(0, 0, w, h);

      // Deep Space Starfield
      for (const s of stars) {
        const twinkle = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.4 + s.phase));
        ctx.fillStyle = `rgba(226, 232, 240, ${twinkle.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.nx * w, s.ny * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Outer Atmospheric Blue-Silver Halo
      const halo = ctx.createRadialGradient(cx, cy, R * 0.88, cx, cy, R * 1.24);
      halo.addColorStop(0, "rgba(148, 197, 255, 0.22)");
      halo.addColorStop(0.55, "rgba(56, 118, 184, 0.08)");
      halo.addColorStop(1, "rgba(2, 4, 8, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // Realistic Night-Earth Sphere Body
      const sphereGrad = ctx.createRadialGradient(
        cx + R * 0.35,
        cy - R * 0.38,
        R * 0.08,
        cx - R * 0.15,
        cy + R * 0.15,
        R * 1.15
      );
      sphereGrad.addColorStop(0, "#1D3652");
      sphereGrad.addColorStop(0.38, "#0D1A2B");
      sphereGrad.addColorStop(0.75, "#070E18");
      sphereGrad.addColorStop(1, "#03060B");
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Subtle Orbital Horizon Rim
      ctx.strokeStyle = "rgba(148, 197, 255, 0.38)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Upper-Right Orbital Sunrise Flare (Reference Match)
      const sunX = cx + R * 0.62;
      const sunY = cy - R * 0.78;
      const flare = ctx.createRadialGradient(sunX, sunY, 1, sunX, sunY, R * 0.42);
      flare.addColorStop(0, "rgba(255, 253, 240, 0.96)");
      flare.addColorStop(0.12, "rgba(254, 240, 199, 0.62)");
      flare.addColorStop(0.35, "rgba(147, 197, 253, 0.22)");
      flare.addColorStop(1, "rgba(147, 197, 253, 0)");
      ctx.fillStyle = flare;
      ctx.beginPath();
      ctx.arc(sunX, sunY, R * 0.42, 0, Math.PI * 2);
      ctx.fill();

      // Subtle Lat/Lon Graticule
      ctx.lineWidth = 0.5;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 8) {
          const p = rotatePoint(latLonToVec3(lat, lon, 1), rot.x, rot.y);
          if (p.z > 0) {
            const sx = cx + p.x * R;
            const sy = cy + p.y * R;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
        ctx.stroke();
      }

      // 3D Continental Landmasses & Glowing Night City Lights
      for (let i = 0; i < landDots.length; i++) {
        const d = landDots[i];
        const p = rotatePoint(d, rot.x, rot.y);
        if (p.z <= 0.02) continue;

        const sx = cx + p.x * R;
        const sy = cy + p.y * R;
        const depthFade = 0.35 + p.z * 0.65;

        if (d.kind === "polar") {
          ctx.fillStyle = `rgba(226, 238, 248, ${(d.brightness * depthFade * 0.55).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, d.size, 0, Math.PI * 2);
          ctx.fill();
        } else if (d.kind === "land") {
          ctx.fillStyle = `rgba(22, 27, 24, ${(0.65 * depthFade).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, d.size * 1.4, 0, Math.PI * 2);
          ctx.fill();
        } else if (d.kind === "europe") {
          const pulse = 0.8 + 0.2 * Math.sin(t * 2 + i);
          ctx.fillStyle = `rgba(192, 132, 252, ${(d.brightness * depthFade * pulse).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, d.size, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Golden-amber city lights (like India, Middle East, East Asia in reference)
          const pulse = 0.82 + 0.18 * Math.sin(t * 2.2 + i);
          ctx.fillStyle = `rgba(253, 224, 118, ${(d.brightness * depthFade * pulse).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, d.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 3D Elevated Export Flight Arcs + Animated Cargo Pulses
      visibleDestinations.forEach((dest, idx) => {
        const isSelected = dest.id === activeDestination.id;
        const destVec = latLonToVec3(dest.lat, dest.lon, 1);

        const dot = Math.max(
          -1,
          Math.min(
            1,
            originVec.x * destVec.x +
              originVec.y * destVec.y +
              originVec.z * destVec.z
          )
        );
        const angle = Math.acos(dot);
        const maxLift = 0.12 + (angle / Math.PI) * 0.34;

        const segments = 36;
        ctx.beginPath();
        let started = false;

        for (let s = 0; s <= segments; s++) {
          const u = s / segments;
          const v = slerpVec3(originVec, destVec, u);
          const lift = 1 + Math.sin(u * Math.PI) * maxLift;
          const elevated = rotatePoint(
            { x: v.x * lift, y: v.y * lift, z: v.z * lift },
            rot.x,
            rot.y
          );
          if (elevated.z > -0.15) {
            const sx = cx + elevated.x * R;
            const sy = cy + elevated.y * R;
            if (!started) {
              ctx.moveTo(sx, sy);
              started = true;
            } else {
              ctx.lineTo(sx, sy);
            }
          } else {
            started = false;
          }
        }

        ctx.strokeStyle = isSelected
          ? dest.accent
          : "rgba(180, 199, 145, 0.45)";
        ctx.lineWidth = isSelected ? 2.5 : 1.15;
        ctx.stroke();

        // Animated cargo pulse moving from Dharmapuri -> destination
        const pulseU = (t * (isSelected ? 0.5 : 0.32) + idx * 0.19) % 1;
        const pv = slerpVec3(originVec, destVec, pulseU);
        const pLift = 1 + Math.sin(pulseU * Math.PI) * maxLift;
        const pRot = rotatePoint(
          { x: pv.x * pLift, y: pv.y * pLift, z: pv.z * pLift },
          rot.x,
          rot.y
        );
        if (pRot.z > 0) {
          const px = cx + pRot.x * R;
          const py = cy + pRot.y * R;
          ctx.fillStyle = isSelected ? "#FFFFFF" : dest.accent;
          ctx.shadowColor = dest.accent;
          ctx.shadowBlur = isSelected ? 14 : 7;
          ctx.beginPath();
          ctx.arc(px, py, isSelected ? 4 : 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      // Origin Beacon (Dharmapuri, India)
      const oRot = rotatePoint(originVec, rot.x, rot.y);
      if (oRot.z > -0.05) {
        const ox = cx + oRot.x * R;
        const oy = cy + oRot.y * R;
        const pulseR = 6 + ((t * 14) % 12);
        ctx.strokeStyle = `rgba(251, 191, 36, ${Math.max(
          0,
          1 - (pulseR - 6) / 12
        ).toFixed(2)})`;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.arc(ox, oy, pulseR, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = "#FBBF24";
        ctx.beginPath();
        ctx.arc(ox, oy, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = "700 11px 'Plus Jakarta Sans', system-ui, sans-serif";
        ctx.fillStyle = "#FEF3C7";
        ctx.fillText("Dharmapuri, India", ox + 8, oy + 4);
      }

      // Destination Pins & Labels (Depth-Sorted)
      const pinList: Array<{
        dest: ExportDestination;
        sx: number;
        sy: number;
        z: number;
      }> = [];
      for (const dest of visibleDestinations) {
        const p = rotatePoint(latLonToVec3(dest.lat, dest.lon, 1), rot.x, rot.y);
        pinList.push({
          dest,
          sx: cx + p.x * R,
          sy: cy + p.y * R,
          z: p.z,
        });
      }
      pinList.sort((a, b) => a.z - b.z);
      projectedPinsRef.current = pinList.map((p) => ({
        id: p.dest.id,
        sx: p.sx,
        sy: p.sy,
        z: p.z,
      }));

      for (const item of pinList) {
        if (item.z < -0.05) continue;
        const isSelected = item.dest.id === activeDestination.id;
        const alpha = Math.min(1, 0.35 + item.z * 0.85);

        if (isSelected) {
          ctx.strokeStyle = item.dest.accent;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.arc(item.sx, item.sy, 9 + Math.sin(t * 4) * 2, 0, Math.PI * 2);
          ctx.stroke();
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = item.dest.accent;
        ctx.beginPath();
        ctx.arc(item.sx, item.sy, isSelected ? 5.2 : 3.6, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = isSelected
          ? "700 11.5px 'Plus Jakarta Sans', system-ui, sans-serif"
          : "600 10px 'Plus Jakarta Sans', system-ui, sans-serif";
        ctx.fillStyle = isSelected ? "#FFFFFF" : "#E7EFE0";
        ctx.fillText(item.dest.country, item.sx + 7, item.sy + 3);
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [landDots, stars, visibleDestinations, activeDestination.id, autoRotate]);

  return (
    <section className="py-14 sm:py-18 bg-[#F7F9F3] border-y border-[#E4EBE0]">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 space-y-8">
        {/* Header & Region Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="inline-flex items-center gap-1.5 text-sm font-semibold italic text-[#4E6E2A]">
              <Globe2 className="h-4 w-4" />
              <span>Interactive 3D Export Network</span>
            </p>
            <h2 className="mt-1.5 text-3xl sm:text-4xl font-extrabold text-[#182919]">
              3D Global Export Routes &amp; Products
            </h2>
            <p className="mt-2 max-w-2xl text-xs sm:text-sm text-[#526052] leading-relaxed">
              Drag the 3D globe to explore every international corridor from{" "}
              <strong className="text-[#1D3C20]">
                Thadangam, Dharmapuri (India)
              </strong>{" "}
              and click any destination pin to inspect the exact products shipped there.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {REGIONS.map((region) => {
              const active = selectedRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => {
                    setSelectedRegion(region);
                    const first =
                      region === "All Routes"
                        ? EXPORT_DESTINATIONS[0]
                        : EXPORT_DESTINATIONS.find((d) => d.region === region);
                    if (first) {
                      setSelectedId(first.id);
                      focusOnLatLon(first.lat, first.lon);
                    }
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? "bg-[#1D3C20] text-white shadow-xs"
                      : "bg-white border border-[#DCE5CA] text-[#4E5B4E] hover:bg-[#EAEFD9]"
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Globe Stage + Route Product Manifest */}
        <div className="grid gap-6 lg:grid-cols-12 items-stretch">
          {/* Left: Realistic 360° Earth-at-Night 3D Globe Canvas */}
          <div className="lg:col-span-7 relative min-h-[410px] sm:min-h-[490px] rounded-3xl border border-[#DCE5CA] bg-[#020408] overflow-hidden shadow-[0_18px_46px_rgba(7,12,22,0.32)]">
            {/* Top Overlay Controls */}
            <div className="absolute left-4 right-4 top-4 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-[#E7EFE0] pointer-events-auto">
                <Compass className="h-3.5 w-3.5 text-[#FBBF24]" />
                <span>Drag to Rotate 360° · Click Country Pin</span>
              </div>

              <div className="flex items-center gap-1.5 pointer-events-auto">
                <button
                  type="button"
                  onClick={() => setAutoRotate((a) => !a)}
                  aria-label={
                    autoRotate ? "Pause globe rotation" : "Resume globe rotation"
                  }
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 px-3 py-1.5 text-[11px] font-semibold text-white transition-colors cursor-pointer"
                >
                  {autoRotate ? (
                    <>
                      <Pause className="h-3 w-3" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3 w-3" />
                      <span>Spin</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAutoRotate(true);
                    rotRef.current.targetX = 0.42;
                    rotRef.current.targetY = -1.02;
                  }}
                  aria-label="Reset globe view to India"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white transition-colors cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <canvas
              ref={canvasRef}
              onPointerDown={(e) => {
                dragRef.current = {
                  dragging: true,
                  lastX: e.clientX,
                  lastY: e.clientY,
                  moved: false,
                };
                rotRef.current.targetX = null;
                rotRef.current.targetY = null;
                (e.target as HTMLElement).setPointerCapture(e.pointerId);
              }}
              onPointerMove={(e) => {
                if (!dragRef.current.dragging) return;
                const dx = e.clientX - dragRef.current.lastX;
                const dy = e.clientY - dragRef.current.lastY;
                if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
                  dragRef.current.moved = true;
                }
                dragRef.current.lastX = e.clientX;
                dragRef.current.lastY = e.clientY;
                rotRef.current.y += dx * 0.006;
                rotRef.current.x = Math.max(
                  -0.9,
                  Math.min(0.9, rotRef.current.x + dy * 0.006)
                );
              }}
              onPointerUp={(e) => {
                const wasMoved = dragRef.current.moved;
                dragRef.current.dragging = false;
                if (!wasMoved && canvasRef.current) {
                  const rect = canvasRef.current.getBoundingClientRect();
                  const mx = e.clientX - rect.left;
                  const my = e.clientY - rect.top;
                  let best: { id: string; dist: number } | null = null;
                  for (const pin of projectedPinsRef.current) {
                    if (pin.z < -0.05) continue;
                    const dist = Math.hypot(mx - pin.sx, my - pin.sy);
                    if (dist < 24 && (!best || dist < best.dist)) {
                      best = { id: pin.id, dist };
                    }
                  }
                  if (best) {
                    const match = visibleDestinations.find(
                      (d) => d.id === best!.id
                    );
                    if (match) handleSelectDestination(match);
                  }
                }
              }}
              className="h-full w-full block cursor-grab active:cursor-grabbing touch-none"
            />

            {/* Bottom Country Quick-Jump Chips */}
            <div className="absolute bottom-3 left-3 right-3 z-10 flex flex-wrap gap-1.5 justify-center">
              {visibleDestinations.map((dest) => {
                const active = dest.id === activeDestination.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => handleSelectDestination(dest)}
                    className={`rounded-full px-2.5 py-1 text-[10.5px] font-semibold backdrop-blur-md transition-all cursor-pointer ${
                      active
                        ? "bg-[#C9EE63] text-[#0A0E0B] shadow-xs scale-105"
                        : "bg-black/60 border border-white/15 text-[#E7EFE0] hover:bg-white/15"
                    }`}
                  >
                    {dest.country}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Selected Country Export Manifest */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl tpl-card p-6 sm:p-8 shadow-sm">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E7EFE0] px-3 py-1 text-[11px] font-bold text-[#4E6E2A]">
                    <MapPin className="h-3 w-3" />
                    {activeDestination.region}
                  </span>
                  <h3 className="mt-2.5 text-2xl sm:text-3xl font-extrabold text-[#182919]">
                    {activeDestination.country}
                  </h3>
                </div>
                <span
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#0A0E0B] shadow-xs"
                  style={{ backgroundColor: activeDestination.accent }}
                >
                  <Ship className="h-5 w-5" />
                </span>
              </div>

              <div className="rounded-2xl bg-[#F7F9F3] border border-[#E4EBE0] p-4 space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#4E6E2A]">
                  Route &amp; Transit Corridor
                </p>
                <p className="text-xs sm:text-sm font-semibold text-[#182919]">
                  {EXPORT_ORIGIN.city}, {EXPORT_ORIGIN.country} &rarr;{" "}
                  {activeDestination.country}
                </p>
                <p className="text-xs text-[#526052]">
                  {activeDestination.transitMode}
                </p>
              </div>

              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4E6E2A] mb-3">
                  <Package className="h-3.5 w-3.5" />
                  <span>Products Exported to {activeDestination.country}</span>
                </p>
                <ul className="grid gap-2 sm:grid-cols-2">
                  {activeDestination.products.map((prod) => (
                    <li
                      key={prod}
                      className="rounded-xl border border-[#DCE5CA] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#182919] shadow-2xs"
                    >
                      {prod}
                    </li>
                  ))}
                </ul>
              </div>

              <p className="text-xs sm:text-[13px] leading-relaxed text-[#526052]">
                {activeDestination.note}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E4EBE0] flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenQuote(
                    "Export & Bulk Supply",
                    `${activeDestination.country} — ${activeDestination.products[0]}`
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#4E6E2A] hover:bg-[#1D3C20] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors cursor-pointer"
              >
                <span>Quote for {activeDestination.country}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <span className="text-[11px] font-semibold text-[#6C786A]">
                {EXPORT_DESTINATIONS.length} Active Destinations
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
