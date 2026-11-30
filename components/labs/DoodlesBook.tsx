"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { DOODLE_SPREADS, type DoodleSpread } from "@/data/doodles";
import { useTheme } from "@/components/ThemeProvider";

type PaperRuling = "dots" | "grid" | "blank";

interface InkOption {
  id: string;
  label: string;
  lightHex: string;
  darkHex: string;
}

const INK_OPTIONS: InkOption[] = [
  { id: "graphite", label: "Graphite", lightHex: "#1c242b", darkHex: "#edf2f7" },
  { id: "terracotta", label: "Crimson", lightHex: "#9e2a2b", darkHex: "#f28482" },
  { id: "evergreen", label: "Evergreen", lightHex: "#1f5c3a", darkHex: "#7bd3a8" },
  { id: "cobalt", label: "Cobalt", lightHex: "#1d4ed8", darkHex: "#7cb7ff" },
  { id: "ochre", label: "Ochre", lightHex: "#a16207", darkHex: "#f6c453" },
];

const NIB_OPTIONS = [
  { id: "fine", label: "Fine", width: 2 },
  { id: "sketch", label: "Sketch", width: 4 },
  { id: "marker", label: "Marker", width: 8.5 },
] as const;

interface Point {
  x: number;
  y: number;
}

interface Stroke {
  points: Point[];
  inkId: string;
  width: number;
}

function MonogramSketchSvg() {
  return (
    <svg
      viewBox="0 0 420 310"
      role="img"
      aria-label="Hand-drafted geometric study of the double-track S monogram showing concentric arc guides and optical counter spacing"
      className="doodle-svg"
    >
      {/* Construction guides */}
      <g stroke="currentColor" strokeOpacity="0.22" strokeDasharray="3 4" fill="none" strokeWidth="1">
        <line x1="42" y1="54" x2="378" y2="54" />
        <line x1="42" y1="155" x2="378" y2="155" />
        <line x1="42" y1="256" x2="378" y2="256" />
        <line x1="152" y1="26" x2="152" y2="282" />
        <line x1="268" y1="26" x2="268" y2="282" />
        <circle cx="152" cy="104.5" r="50.5" />
        <circle cx="268" cy="205.5" r="50.5" />
      </g>

      {/* Concentric center marks */}
      <g stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2">
        <path d="M148 104.5 h8 M152 100.5 v8" />
        <path d="M264 205.5 h8 M268 201.5 v8" />
      </g>

      {/* Double-track S ribbon */}
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer track */}
        <path
          d="M 314 66 H 152 A 44.5 44.5 0 0 0 152 155 H 268 A 44.5 44.5 0 0 1 268 244 H 106"
          strokeWidth="12"
        />
        {/* Inner parallel ribbon */}
        <path
          d="M 314 86 H 152 A 24.5 24.5 0 0 0 152 135 H 268 A 24.5 24.5 0 0 1 268 224 H 106"
          strokeWidth="7.5"
          strokeOpacity="0.72"
        />
      </g>

      {/* Handwritten-style technical callouts */}
      <g fill="currentColor" fontFamily="var(--font-mono)" fontSize="10" opacity="0.78">
        <text x="44" y="45">cap height 90u</text>
        <text x="278" y="45">open counter +14%</text>
        <text x="16" y="149">inflection</text>
        <text x="44" y="276">userSpaceOnUse gradient</text>
        <text x="278" y="276">16px -&gt; 180px</text>
      </g>

      {/* Callout leader arrows */}
      <g stroke="currentColor" strokeOpacity="0.55" fill="none" strokeWidth="1.1">
        <path d="M274 49 Q254 66 238 74" />
        <path d="M238 74 l6 -1 M238 74 l2 -6" />
      </g>
    </svg>
  );
}

function WatchOsSketchSvg() {
  return (
    <svg
      viewBox="0 0 420 310"
      role="img"
      aria-label="Wireframe sketchbook comparison contrasting a rejected 4-tap watch list against the chosen 2-tap inline confirmation watch face"
      className="doodle-svg"
    >
      {/* Rejected 4-tap watch (left) */}
      <g transform="translate(36, 44)">
        <text x="0" y="-12" fill="currentColor" fontFamily="var(--font-mono)" fontSize="10" opacity="0.72">
          x rejected · 4 taps
        </text>
        <rect
          x="0"
          y="0"
          width="112"
          height="140"
          rx="26"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.45"
          strokeWidth="1.6"
        />
        <rect x="14" y="20" width="84" height="16" rx="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.35" />
        <rect x="14" y="44" width="84" height="16" rx="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.35" />
        <rect x="14" y="68" width="84" height="16" rx="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.35" />
        <rect x="14" y="92" width="84" height="16" rx="4" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeOpacity="0.35" />
        {/* Hand-drawn strike-through */}
        <path d="M-8 134 L120 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.65" />
        <text x="0" y="164" fill="currentColor" fontFamily="var(--font-mono)" fontSize="9.5" opacity="0.72">
          too dense mid-shift
        </text>
      </g>

      {/* Flow arrow */}
      <g stroke="currentColor" strokeWidth="1.5" fill="none" strokeOpacity="0.6">
        <path d="M162 114 Q188 100 210 114" />
        <path d="M203 108 L211 114 L203 120" />
      </g>

      {/* Chosen 2-tap watch (right) */}
      <g transform="translate(226, 32)">
        <text x="0" y="-10" fill="currentColor" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
          chosen · 2 taps max
        </text>
        {/* Outer watch casing + digital crown */}
        <rect x="136" y="34" width="8" height="28" rx="3" fill="currentColor" fillOpacity="0.3" />
        <rect
          x="0"
          y="0"
          width="136"
          height="168"
          rx="32"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <text x="20" y="28" fill="currentColor" fontFamily="var(--font-mono)" fontSize="9.5" opacity="0.75">
          08:15 · NEXT
        </text>
        <text x="20" y="54" fill="currentColor" fontFamily="var(--font-display)" fontSize="13.5" fontWeight="600">
          Morning meds
        </text>
        <text x="20" y="72" fill="currentColor" fontFamily="var(--font-mono)" fontSize="9.5" opacity="0.72">
          1. tap card -&gt; expand
        </text>
        {/* Full-width 48pt confirm pill */}
        <rect x="16" y="92" width="104" height="46" rx="14" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.8" />
        <text x="68" y="119" textAnchor="middle" fill="currentColor" fontFamily="var(--font-mono)" fontSize="11" fontWeight="600">
          2. Log it ✓
        </text>
        {/* Hand-circled highlight */}
        <ellipse
          cx="68"
          cy="115"
          rx="62"
          ry="31"
          fill="none"
          stroke="currentColor"
          strokeDasharray="4 3"
          strokeWidth="1.3"
          strokeOpacity="0.55"
        />
        <text x="0" y="194" fill="currentColor" fontFamily="var(--font-mono)" fontSize="9.5" opacity="0.78">
          48pt thumb target · 2s glance
        </text>
      </g>

      {/* Bottom hand-annotated rhythm note */}
      <g fill="currentColor" fontFamily="var(--font-mono)" fontSize="10" opacity="0.78">
        <line x1="36" y1="258" x2="384" y2="258" stroke="currentColor" strokeOpacity="0.2" />
        <text x="36" y="278">watch = next task  ·  phone = flat shift  ·  web = audit log</text>
      </g>
    </svg>
  );
}

function VascularSketchSvg() {
  return (
    <svg
      viewBox="0 0 420 310"
      role="img"
      aria-label="Pen geometry sketch showing Murray's Law tree-to-coronary vessel branching and a Quadratic Bezier color curve through champagne gold"
      className="doodle-svg"
    >
      {/* Left: fractal tree -> vessel bifurcation */}
      <g fill="none" stroke="currentColor" strokeLinecap="round">
        {/* Trunk */}
        <path d="M 106 238 C 106 196, 108 172, 114 142" strokeWidth="6.5" />
        {/* Primary limbs / arteries */}
        <path d="M 114 142 C 98 112, 74 96, 56 64" strokeWidth="4.2" />
        <path d="M 114 142 C 130 112, 152 94, 168 62" strokeWidth="4.2" />
        {/* Secondary bifurcations */}
        <path d="M 80 104 C 66 94, 52 98, 40 90" strokeWidth="2.4" strokeOpacity="0.8" />
        <path d="M 142 104 C 158 96, 172 102, 186 92" strokeWidth="2.4" strokeOpacity="0.8" />
        <path d="M 114 142 C 114 106, 112 78, 114 48" strokeWidth="3.2" strokeOpacity="0.85" />
        {/* Root flare */}
        <path d="M 106 238 C 92 254, 72 260, 56 266" strokeWidth="3.2" strokeOpacity="0.7" />
        <path d="M 106 238 C 120 254, 140 262, 160 266" strokeWidth="3.2" strokeOpacity="0.7" />
      </g>

      {/* Branch node dots (instanced spheres motif) */}
      <g fill="currentColor" opacity="0.75">
        <circle cx="114" cy="142" r="4.5" />
        <circle cx="80" cy="104" r="3.2" />
        <circle cx="142" cy="104" r="3.2" />
        <circle cx="56" cy="64" r="2.8" />
        <circle cx="114" cy="48" r="2.8" />
        <circle cx="168" cy="62" r="2.8" />
      </g>

      {/* Right: Quadratic Bezier color arc */}
      <g transform="translate(214, 52)">
        <text x="0" y="0" fill="currentColor" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
          Murray&apos;s Law
        </text>
        <text x="0" y="18" fill="currentColor" fontFamily="var(--font-mono)" fontSize="10" opacity="0.78">
          r0³ = r1³ + r2³
        </text>

        <text x="0" y="64" fill="currentColor" fontFamily="var(--font-mono)" fontSize="10" fontWeight="600">
          Bezier Color Bridge
        </text>

        {/* Muddy straight line (crossed out) */}
        <line x1="12" y1="158" x2="162" y2="158" stroke="currentColor" strokeOpacity="0.28" strokeDasharray="3 3" strokeWidth="1.4" />
        <text x="87" y="174" textAnchor="middle" fill="currentColor" fontFamily="var(--font-mono)" fontSize="8.8" opacity="0.65">
          linear RGB = muddy gray
        </text>

        {/* Luminous Bezier arch via gold */}
        <path d="M 12 158 Q 87 72 162 158" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="12" cy="158" r="6" fill="#224D1B" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="87" cy="115" r="6" fill="#D79952" stroke="currentColor" strokeWidth="1.2" />
        <circle cx="162" cy="158" r="6" fill="#B01717" stroke="currentColor" strokeWidth="1.2" />

        <text x="12" y="192" textAnchor="middle" fill="currentColor" fontFamily="var(--font-mono)" fontSize="8.5" opacity="0.8">
          #224D1B
        </text>
        <text x="87" y="99" textAnchor="middle" fill="currentColor" fontFamily="var(--font-mono)" fontSize="8.5" opacity="0.88">
          gold #D79952
        </text>
        <text x="162" y="192" textAnchor="middle" fill="currentColor" fontFamily="var(--font-mono)" fontSize="8.5" opacity="0.8">
          #B01717
        </text>
      </g>

      <text x="36" y="294" fill="currentColor" fontFamily="var(--font-mono)" fontSize="9.8" opacity="0.75">
        6,200 instanced spheres · tree -&gt; vessels -&gt; 68 BPM heart
      </text>
    </svg>
  );
}

export function DoodlesBook() {
  const { theme } = useTheme();
  const [spreadIdx, setSpreadIdx] = useState(0);
  const [inkId, setInkId] = useState<string>("graphite");
  const [nibWidth, setNibWidth] = useState<number>(4);
  const [ruling, setRuling] = useState<PaperRuling>("dots");
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [statusMsg, setStatusMsg] = useState<string>("");

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const currentStrokeRef = useRef<Stroke | null>(null);

  const spread: DoodleSpread = DOODLE_SPREADS[spreadIdx];
  const isDarkSurface = theme === "dark";

  const resolveInkColor = useCallback(
    (id: string) => {
      const opt = INK_OPTIONS.find((item) => item.id === id) ?? INK_OPTIONS[0];
      if (theme === "contrast") {
        return id === "graphite" ? "#000000" : opt.lightHex;
      }
      return isDarkSurface ? opt.darkHex : opt.lightHex;
    },
    [isDarkSurface, theme]
  );

  const drawStrokePath = useCallback(
    (ctx: CanvasRenderingContext2D, stroke: Stroke) => {
      if (stroke.points.length === 0) return;
      ctx.save();
      ctx.strokeStyle = resolveInkColor(stroke.inkId);
      ctx.fillStyle = resolveInkColor(stroke.inkId);
      ctx.lineWidth = stroke.width;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      if (stroke.points.length === 1) {
        ctx.beginPath();
        ctx.arc(stroke.points[0].x, stroke.points[0].y, stroke.width / 2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return;
      }

      ctx.beginPath();
      ctx.moveTo(stroke.points[0].x, stroke.points[0].y);
      for (let i = 1; i < stroke.points.length - 1; i++) {
        const midX = (stroke.points[i].x + stroke.points[i + 1].x) / 2;
        const midY = (stroke.points[i].y + stroke.points[i + 1].y) / 2;
        ctx.quadraticCurveTo(stroke.points[i].x, stroke.points[i].y, midX, midY);
      }
      const last = stroke.points[stroke.points.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
      ctx.restore();
    },
    [resolveInkColor]
  );

  const renderCanvas = useCallback(
    (list: Stroke[], active: Stroke | null = null) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const targetW = Math.round(rect.width * dpr);
      const targetH = Math.round(rect.height * dpr);
      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, rect.width, rect.height);

      for (const s of list) {
        drawStrokePath(ctx, s);
      }
      if (active) {
        drawStrokePath(ctx, active);
      }
    },
    [drawStrokePath]
  );

  useEffect(() => {
    if (spread.kind !== "scratchpad") return;
    renderCanvas(strokes);
    const onResize = () => renderCanvas(strokes);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [spread.kind, strokes, renderCanvas]);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>): Point => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const onPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    const stroke: Stroke = {
      points: [getLocalPoint(e)],
      inkId,
      width: nibWidth,
    };
    currentStrokeRef.current = stroke;
    renderCanvas(strokes, stroke);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!drawingRef.current || !currentStrokeRef.current) return;
    currentStrokeRef.current.points.push(getLocalPoint(e));
    renderCanvas(strokes, currentStrokeRef.current);
  };

  const finishStroke = () => {
    if (!drawingRef.current || !currentStrokeRef.current) return;
    const finished = currentStrokeRef.current;
    drawingRef.current = false;
    currentStrokeRef.current = null;
    setStrokes((prev) => [...prev, finished]);
    setStatusMsg("");
  };

  const handleUndo = () => {
    setStrokes((prev) => {
      if (prev.length === 0) return prev;
      setStatusMsg("Undid last stroke.");
      return prev.slice(0, -1);
    });
  };

  const handleClear = () => {
    setStrokes([]);
    setStatusMsg("Cleared scratchpad page.");
  };

  const handleDownloadPng = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const exportCanvas = document.createElement("canvas");
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const ctx = exportCanvas.getContext("2d");
    if (!ctx) return;
    ctx.fillStyle = isDarkSurface ? "#141c21" : "#fefcfa";
    ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    ctx.drawImage(canvas, 0, 0);
    const link = document.createElement("a");
    link.download = "selenyel-doodle.png";
    link.href = exportCanvas.toDataURL("image/png");
    link.click();
    setStatusMsg("Saved selenyel-doodle.png.");
  };

  const goPrev = () =>
    setSpreadIdx((i) => (i - 1 + DOODLE_SPREADS.length) % DOODLE_SPREADS.length);
  const goNext = () =>
    setSpreadIdx((i) => (i + 1) % DOODLE_SPREADS.length);

  const onBookKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <div className="doodle-book-wrap" data-inspect-box="doodles-book">
      {/* Spread selector tabs + Prev/Next controls */}
      <div className="doodle-toolbar">
        <div className="seg" role="tablist" aria-label="Doodles book spreads">
          {DOODLE_SPREADS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`doodle-tab-${item.id}`}
              aria-selected={spreadIdx === idx}
              aria-controls="doodle-spread-panel"
              className="seg-btn"
              onClick={() => setSpreadIdx(idx)}
            >
              {item.tabLabel}
            </button>
          ))}
        </div>

        <div className="doodle-pager" aria-label="Page navigation">
          <button
            type="button"
            className="pill-btn"
            onClick={goPrev}
            style={{ padding: "0.34rem 0.78rem", fontSize: "0.78rem" }}
          >
            <span aria-hidden="true">←</span> Prev
          </button>
          <span className="spec" style={{ minWidth: "4.6rem", textAlign: "center" }}>
            0{spreadIdx + 1} / 0{DOODLE_SPREADS.length}
          </span>
          <button
            type="button"
            className="pill-btn"
            onClick={goNext}
            style={{ padding: "0.34rem 0.78rem", fontSize: "0.78rem" }}
          >
            Next <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      {/* Tactile open two-page sketchbook */}
      <div
        id="doodle-spread-panel"
        role="tabpanel"
        aria-labelledby={`doodle-tab-${spread.id}`}
        tabIndex={0}
        onKeyDown={onBookKeyDown}
        className="doodle-book"
      >
        <div className="doodle-spread">
          {/* LEFT PAGE: Artwork or Live Canvas */}
          <div className="doodle-page doodle-page-left" data-ruling={spread.kind === "scratchpad" ? ruling : "dots"}>
            <div className="doodle-page-meta">
              <span className="spec">{spread.pageLeft}</span>
              <span className="spec">{spread.medium}</span>
            </div>

            {spread.imageSrc ? (
              <figure className="doodle-art-frame">
                <img
                  src={spread.imageSrc}
                  alt={spread.imageAlt ?? spread.title}
                  className="doodle-art-img"
                  loading="lazy"
                />
              </figure>
            ) : spread.kind === "monogram" ? (
              <div className="doodle-art-frame">
                <MonogramSketchSvg />
              </div>
            ) : spread.kind === "watchos" ? (
              <div className="doodle-art-frame">
                <WatchOsSketchSvg />
              </div>
            ) : spread.kind === "vascular" ? (
              <div className="doodle-art-frame">
                <VascularSketchSvg />
              </div>
            ) : (
              <div className="doodle-canvas-wrap">
                <canvas
                  ref={canvasRef}
                  className="doodle-canvas"
                  aria-label="Interactive doodle scratchpad canvas. Draw with mouse, touch, or stylus."
                  onPointerDown={onPointerDown}
                  onPointerMove={onPointerMove}
                  onPointerUp={finishStroke}
                  onPointerCancel={finishStroke}
                />
                {strokes.length === 0 && (
                  <span className="doodle-canvas-hint spec" aria-hidden="true">
                    Draw anywhere on this page...
                  </span>
                )}
              </div>
            )}

            <div className="doodle-page-foot">
              <span className="spec">{spread.date}</span>
              <span className="spec">
                {spread.kind === "scratchpad"
                  ? `${strokes.length} ${strokes.length === 1 ? "stroke" : "strokes"}`
                  : "drafting study"}
              </span>
            </div>
          </div>

          {/* CENTER STITCHED SPINE */}
          <div className="doodle-spine" aria-hidden="true">
            <span className="doodle-stitch" />
            <span className="doodle-stitch" />
            <span className="doodle-stitch" />
          </div>

          {/* RIGHT PAGE: Margin Notes OR Live Drawing Controls */}
          <div className="doodle-page doodle-page-right" data-ruling="dots">
            <div className="doodle-page-meta">
              <span className="spec">MARGIN NOTES</span>
              <span className="spec">{spread.pageRight}</span>
            </div>

            <div className="doodle-notes-body">
              <h3 style={{ fontSize: "var(--step-1)", marginBottom: "0.5rem" }}>
                {spread.title}
              </h3>
              <p style={{ margin: "0 0 1rem", color: "var(--graphite)", fontSize: "var(--step--1)", lineHeight: 1.6 }}>
                {spread.caption}
              </p>

              {spread.kind === "scratchpad" ? (
                <div className="doodle-pad-controls">
                  <div>
                    <div className="spec" id="doodle-ink-label" style={{ marginBottom: "0.4rem" }}>
                      Ink
                    </div>
                    <div className="doodle-chip-row" role="group" aria-labelledby="doodle-ink-label">
                      {INK_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          className="pill-btn"
                          aria-pressed={inkId === opt.id}
                          onClick={() => setInkId(opt.id)}
                          style={{ padding: "0.28rem 0.68rem", fontSize: "0.76rem" }}
                        >
                          <span
                            aria-hidden="true"
                            style={{
                              width: "10px",
                              height: "10px",
                              borderRadius: "50%",
                              background: resolveInkColor(opt.id),
                              border: "1px solid currentColor",
                              flex: "none",
                            }}
                          />
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
                    <div>
                      <div className="spec" id="doodle-nib-label" style={{ marginBottom: "0.4rem" }}>
                        Nib
                      </div>
                      <div className="doodle-chip-row" role="group" aria-labelledby="doodle-nib-label">
                        {NIB_OPTIONS.map((n) => (
                          <button
                            key={n.id}
                            type="button"
                            className="pill-btn"
                            aria-pressed={nibWidth === n.width}
                            onClick={() => setNibWidth(n.width)}
                            style={{ padding: "0.26rem 0.66rem", fontSize: "0.75rem" }}
                          >
                            {n.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="spec" id="doodle-paper-label" style={{ marginBottom: "0.4rem" }}>
                        Paper
                      </div>
                      <div className="doodle-chip-row" role="group" aria-labelledby="doodle-paper-label">
                        {(
                          [
                            { id: "dots", label: "Dots" },
                            { id: "grid", label: "Grid" },
                            { id: "blank", label: "Blank" },
                          ] as const
                        ).map((p) => (
                          <button
                            key={p.id}
                            type="button"
                            className="pill-btn"
                            aria-pressed={ruling === p.id}
                            onClick={() => setRuling(p.id)}
                            style={{ padding: "0.26rem 0.66rem", fontSize: "0.75rem" }}
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="doodle-chip-row" style={{ paddingTop: "0.35rem" }}>
                    <button
                      type="button"
                      className="pill-btn"
                      onClick={handleUndo}
                      disabled={strokes.length === 0}
                      style={{ padding: "0.32rem 0.78rem", fontSize: "0.78rem" }}
                    >
                      Undo
                    </button>
                    <button
                      type="button"
                      className="pill-btn"
                      onClick={handleClear}
                      disabled={strokes.length === 0}
                      style={{ padding: "0.32rem 0.78rem", fontSize: "0.78rem" }}
                    >
                      Clear page
                    </button>
                    <button
                      type="button"
                      className="pill-btn pill-btn-primary"
                      onClick={handleDownloadPng}
                      disabled={strokes.length === 0}
                      style={{ padding: "0.32rem 0.82rem", fontSize: "0.78rem" }}
                    >
                      Save PNG
                    </button>
                  </div>

                  <p className="spec" role="status" aria-live="polite" style={{ margin: 0, minHeight: "1.1em" }}>
                    {statusMsg}
                  </p>
                </div>
              ) : (
                <ul className="doodle-notes-list">
                  {spread.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              )}
            </div>

            <div className="doodle-callout">
              <span className="spec" style={{ fontSize: "0.68rem", textTransform: "uppercase" }}>
                Margin rule
              </span>
              <p style={{ margin: "0.2rem 0 0", fontSize: "0.84rem", fontWeight: 500, color: "var(--ink)" }}>
                {spread.marginCallout}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
