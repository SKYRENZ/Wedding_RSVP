"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { GuestInfo, getGuestTableLabel } from "@/data/seatingData";

interface SeatingMapModalProps {
  guest: GuestInfo;
  isOpen: boolean;
  onClose: () => void;
}

interface TableNode {
  tableNumber: number; // -1 for VIP 1, -2 for VIP 2, 1..17 for regular
  label: string;
  shortLabel: string;
  cx: number;
  cy: number;
  isVip?: boolean;
}

const MAP_WIDTH = 1000;
const MAP_HEIGHT = 740;
const MIN_ZOOM = 0.28;
const MAX_ZOOM = 2.6;

/**
 * Authoritative floor plan table coordinates matching the official venue layout
 * (VIP 1, VIP 2, and Tables 1-17) inside the 1000x740 logical canvas.
 */
const FLOORPLAN_TABLES: TableNode[] = [
  // VIP Tables (flanking the Main Aisle near the Stage)
  { tableNumber: -1, label: "VIP 1", shortLabel: "VIP 1", cx: 368, cy: 234, isVip: true },
  { tableNumber: -2, label: "VIP 2", shortLabel: "VIP 2", cx: 594, cy: 234, isVip: true },

  // Left Side & Middle-Left
  { tableNumber: 1, label: "Table 1", shortLabel: "1", cx: 230, cy: 218 },
  { tableNumber: 2, label: "Table 2", shortLabel: "2", cx: 232, cy: 318 },
  { tableNumber: 3, label: "Table 3", shortLabel: "3", cx: 382, cy: 368 },
  { tableNumber: 4, label: "Table 4", shortLabel: "4", cx: 234, cy: 418 },
  { tableNumber: 5, label: "Table 5", shortLabel: "5", cx: 334, cy: 468 },
  { tableNumber: 6, label: "Table 6", shortLabel: "6", cx: 222, cy: 516 },
  { tableNumber: 7, label: "Table 7", shortLabel: "7", cx: 392, cy: 568 },
  { tableNumber: 8, label: "Table 8", shortLabel: "8", cx: 294, cy: 582 },

  // Middle-Right & Right Side
  { tableNumber: 9, label: "Table 9", shortLabel: "9", cx: 720, cy: 216 },
  { tableNumber: 10, label: "Table 10", shortLabel: "10", cx: 716, cy: 312 },
  { tableNumber: 11, label: "Table 11", shortLabel: "11", cx: 572, cy: 370 },
  { tableNumber: 12, label: "Table 12", shortLabel: "12", cx: 734, cy: 406 },
  { tableNumber: 13, label: "Table 13", shortLabel: "13", cx: 650, cy: 422 },
  { tableNumber: 14, label: "Table 14", shortLabel: "14", cx: 568, cy: 486 },
  { tableNumber: 15, label: "Table 15", shortLabel: "15", cx: 732, cy: 500 },
  { tableNumber: 16, label: "Table 16", shortLabel: "16", cx: 646, cy: 556 },
  { tableNumber: 17, label: "Table 17", shortLabel: "17", cx: 736, cy: 590 },
];

const ROUND_CHAIR_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

function clamp(val: number, min: number, max: number) {
  return Math.min(max, Math.max(min, val));
}

export default function SeatingMapModal({
  guest,
  isOpen,
  onClose,
}: SeatingMapModalProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState({ x: 0, y: 0, scale: 1 });
  const [isAnimating, setIsAnimating] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [viewportSize, setViewportSize] = useState({ w: 0, h: 0 });
  const [forceLandscapeOnPortrait, setForceLandscapeOnPortrait] = useState(true);

  // Track window dimensions so we can auto-rotate into landscape on portrait phones
  useEffect(() => {
    if (typeof window === "undefined") return;
    const updateSize = () => {
      setViewportSize({ w: window.innerWidth, h: window.innerHeight });
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const isPortraitPhone =
    viewportSize.w > 0 &&
    viewportSize.w < 768 &&
    viewportSize.h > viewportSize.w;

  const isRotatedLandscape = isPortraitPhone && forceLandscapeOnPortrait;

  // Pointer / touch gesture tracking
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const dragStartRef = useRef<{
    x: number;
    y: number;
    originX: number;
    originY: number;
  } | null>(null);
  const pinchStartRef = useRef<{
    dist: number;
    scale: number;
    midX: number;
    midY: number;
    originX: number;
    originY: number;
  } | null>(null);

  // Convert screen (clientX, clientY) into local unrotated viewport coordinates
  const toLocalPoint = useCallback(
    (clientX: number, clientY: number) => {
      const vp = viewportRef.current;
      if (!vp) return { x: clientX, y: clientY };

      if (isRotatedLandscape) {
        // Container is rotated 90deg clockwise: translateX(vw) rotate(90deg)
        // Local x runs along screen +Y; local y runs along screen -X from right edge.
        // Header height is vp.offsetTop in local coordinates.
        return {
          x: clientY - vp.offsetTop,
          y: viewportSize.w - clientX - vp.offsetLeft,
        };
      }

      const rect = vp.getBoundingClientRect();
      return {
        x: clientX - rect.left,
        y: clientY - rect.top,
      };
    },
    [isRotatedLandscape, viewportSize.w]
  );

  // Logical unrotated width & height of the map viewport
  const getLogicalViewportSize = useCallback(() => {
    const vp = viewportRef.current;
    if (!vp) return { width: 800, height: 500 };
    return {
      width: vp.clientWidth,
      height: vp.clientHeight,
    };
  }, []);

  const computeFitTransform = useCallback(() => {
    const { width, height } = getLogicalViewportSize();
    const pad = isRotatedLandscape ? 14 : 24;
    const scaleX = (width - pad * 2) / MAP_WIDTH;
    const scaleY = (height - pad * 2) / MAP_HEIGHT;
    const scale = clamp(Math.min(scaleX, scaleY), MIN_ZOOM, 1.15);
    const x = (width - MAP_WIDTH * scale) / 2;
    const y = (height - MAP_HEIGHT * scale) / 2;
    return { x, y, scale };
  }, [getLogicalViewportSize, isRotatedLandscape]);

  const computeFocusTableTransform = useCallback(
    (tableNumber: number) => {
      const target = FLOORPLAN_TABLES.find((t) => t.tableNumber === tableNumber);
      if (!target) return computeFitTransform();

      const { width, height } = getLogicalViewportSize();
      const fit = computeFitTransform();
      const targetScale = clamp(
        Math.max(fit.scale * 1.45, 0.72),
        MIN_ZOOM,
        1.45
      );

      // Center on the assigned table, slightly nudged toward the hall center for context
      const focusX = target.cx * 0.8 + MAP_WIDTH * 0.48 * 0.2;
      const focusY = target.cy * 0.82 + MAP_HEIGHT * 0.42 * 0.18;

      const x = width / 2 - focusX * targetScale;
      const y = height / 2 - focusY * targetScale;
      return { x, y, scale: targetScale };
    },
    [computeFitTransform, getLogicalViewportSize]
  );

  // Auto-focus on the guest's assigned table when opened or orientation changes
  useEffect(() => {
    if (!isOpen) return;
    const id = window.requestAnimationFrame(() => {
      setIsAnimating(false);
      setTransform(computeFocusTableTransform(guest.tableNumber));
    });
    return () => window.cancelAnimationFrame(id);
  }, [isOpen, guest.tableNumber, isRotatedLandscape, computeFocusTableTransform]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const zoomAroundPoint = useCallback(
    (nextScaleRaw: number, clientX: number, clientY: number, animate = false) => {
      const { x: px, y: py } = toLocalPoint(clientX, clientY);

      setIsAnimating(animate);
      setTransform((prev) => {
        const nextScale = clamp(nextScaleRaw, MIN_ZOOM, MAX_ZOOM);
        const ratio = nextScale / prev.scale;
        return {
          scale: nextScale,
          x: px - (px - prev.x) * ratio,
          y: py - (py - prev.y) * ratio,
        };
      });
    },
    [toLocalPoint]
  );

  const zoomAroundCenter = useCallback(
    (factor: number) => {
      const { width, height } = getLogicalViewportSize();
      const px = width / 2;
      const py = height / 2;
      setIsAnimating(true);
      setTransform((prev) => {
        const nextScale = clamp(prev.scale * factor, MIN_ZOOM, MAX_ZOOM);
        const ratio = nextScale / prev.scale;
        return {
          scale: nextScale,
          x: px - (px - prev.x) * ratio,
          y: py - (py - prev.y) * ratio,
        };
      });
    },
    [getLogicalViewportSize]
  );

  const handleResetView = () => {
    setIsAnimating(true);
    setTransform(computeFitTransform());
  };

  const handleFocusMyTable = () => {
    setIsAnimating(true);
    setTransform(computeFocusTableTransform(guest.tableNumber));
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    zoomAroundPoint(transform.scale * factor, e.clientX, e.clientY, false);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    const local = toLocalPoint(e.clientX, e.clientY);
    pointersRef.current.set(e.pointerId, local);
    setIsAnimating(false);

    if (pointersRef.current.size === 1) {
      setIsDragging(true);
      dragStartRef.current = {
        x: local.x,
        y: local.y,
        originX: transform.x,
        originY: transform.y,
      };
      pinchStartRef.current = null;
    } else if (pointersRef.current.size === 2) {
      setIsDragging(false);
      dragStartRef.current = null;
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const midX = (pts[0].x + pts[1].x) / 2;
      const midY = (pts[0].y + pts[1].y) / 2;
      pinchStartRef.current = {
        dist,
        scale: transform.scale,
        midX,
        midY,
        originX: transform.x,
        originY: transform.y,
      };
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    const local = toLocalPoint(e.clientX, e.clientY);
    pointersRef.current.set(e.pointerId, local);

    if (pointersRef.current.size === 2 && pinchStartRef.current) {
      const pts = Array.from(pointersRef.current.values());
      const dist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const pinch = pinchStartRef.current;
      const nextScale = clamp(
        pinch.scale * (dist / Math.max(pinch.dist, 1)),
        MIN_ZOOM,
        MAX_ZOOM
      );
      const ratio = nextScale / pinch.scale;
      setTransform({
        scale: nextScale,
        x: pinch.midX - (pinch.midX - pinch.originX) * ratio,
        y: pinch.midY - (pinch.midY - pinch.originY) * ratio,
      });
    } else if (pointersRef.current.size === 1 && dragStartRef.current) {
      const { x: startX, y: startY, originX, originY } = dragStartRef.current;
      const dx = local.x - startX;
      const dy = local.y - startY;
      setTransform((prev) => ({
        ...prev,
        x: originX + dx,
        y: originY + dy,
      }));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) {
      pinchStartRef.current = null;
    }
    if (pointersRef.current.size === 1) {
      const remaining = Array.from(pointersRef.current.values())[0];
      dragStartRef.current = {
        x: remaining.x,
        y: remaining.y,
        originX: transform.x,
        originY: transform.y,
      };
      setIsDragging(true);
    } else if (pointersRef.current.size === 0) {
      dragStartRef.current = null;
      setIsDragging(false);
    }
  };

  if (!isOpen) return null;

  const assignedLabel = getGuestTableLabel(guest);

  const rotatedStyle: React.CSSProperties | undefined = isRotatedLandscape
    ? {
        width: `${viewportSize.h}px`,
        height: `${viewportSize.w}px`,
        top: 0,
        left: 0,
        transformOrigin: "top left",
        transform: `translateX(${viewportSize.w}px) rotate(90deg)`,
      }
    : undefined;

  return (
    <div
      style={rotatedStyle}
      className={`fixed z-50 bg-[#faf6ef] text-[#24140a] select-none overflow-hidden ${
        isRotatedLandscape ? "" : "inset-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Venue Seating Map"
    >
      <div className="w-full h-full flex flex-col animate-fadeIn">
      {/* Top Header */}
      <header
        className={`relative z-20 shrink-0 border-b border-[#c4a882]/45 bg-[#faf6ef]/95 backdrop-blur-sm ${
          isRotatedLandscape ? "px-4 py-2" : "px-3 sm:px-6 py-2.5 sm:py-3.5"
        }`}
      >
        <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 min-h-[38px] px-2.5 sm:px-3 py-1 rounded-md border border-[#c4a882]/60 bg-[#fdfaf4] text-[#6d1a36] hover:bg-[#eddcd2]/45 text-xs sm:text-[13px] font-serif uppercase tracking-[0.14em] transition-colors duration-150 cursor-pointer shrink-0"
            aria-label="Close seating map"
          >
            <svg
              className="w-4 h-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5" />
              <path d="m12 19-7-7 7-7" />
            </svg>
            <span>Back</span>
          </button>

          <div className="text-center min-w-0 flex-1">
            <h1
              className={`font-bold text-[#6d1a36] tracking-wide leading-tight ${
                isRotatedLandscape ? "text-base" : "text-base sm:text-2xl"
              }`}
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Find Your Table
            </h1>
            <p
              className={`font-serif italic text-[#6b4c3b] tracking-wide leading-tight ${
                isRotatedLandscape ? "text-[11px]" : "text-[11px] sm:text-sm"
              }`}
            >
              Your place at our celebration
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-2 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-md bg-[#6d1a36] text-[#faf6ef] border border-[#c4a882]/60">
            <span className="hidden sm:inline text-[11px] uppercase tracking-[0.16em] opacity-85">
              Assigned
            </span>
            <span
              className="text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {assignedLabel}
            </span>
          </div>
        </div>
      </header>

      {/* Interactive Pan & Zoom Viewport */}
      <div
        ref={viewportRef}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative flex-1 overflow-hidden touch-none bg-[#f5ede0] ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Subtle radial ivory vignette */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at center, rgba(250,246,239,0.5) 0%, rgba(237,220,210,0.45) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Transformed Floor Plan Canvas */}
        <div
          style={{
            width: `${MAP_WIDTH}px`,
            height: `${MAP_HEIGHT}px`,
            transform: `translate3d(${transform.x}px, ${transform.y}px, 0) scale(${transform.scale})`,
            transformOrigin: "0 0",
            transition: isAnimating
              ? "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)"
              : "none",
          }}
          className="relative will-change-transform"
        >
          {/* Outer Venue Surround */}
          <div className="absolute inset-0 rounded-xl bg-[#f3e7d8] border border-[#c4a882]/55 shadow-sm" />

          {/* Main Reception Hall */}
          <div
            className="absolute rounded-lg bg-[#fcf9f2] border-[1.5px] border-[#c4a882]/75 shadow-[inset_0_0_24px_rgba(196,168,130,0.12)]"
            style={{ left: 165, top: 16, width: 615, height: 618 }}
          />

          {/* ─── TOP VENUE AREAS (Stage, LED Wall, Sound System) ─── */}
          <div
            className="absolute rounded-md bg-[#f5ebe0] border border-[#c4a882]/70 flex items-center justify-center"
            style={{ left: 205, top: 58, width: 46, height: 112 }}
          >
            <span className="-rotate-90 whitespace-nowrap text-[11px] font-serif font-semibold uppercase tracking-[0.14em] text-[#6d1a36]/85">
              Sound System
            </span>
          </div>

          <div
            className="absolute rounded-md bg-[#2b1d17] border border-[#c4a882]/80 shadow-sm flex flex-col items-center justify-center gap-1"
            style={{ left: 272, top: 36, width: 108, height: 66 }}
          >
            <span className="text-[11px] font-serif font-semibold uppercase tracking-[0.15em] text-[#faf6ef]">
              LED Wall
            </span>
          </div>

          <div
            className="absolute rounded-md bg-gradient-to-b from-[#f5ebe0] to-[#eddcd2]/85 border-[1.5px] border-[#c4a882] shadow-sm flex flex-col items-center justify-center"
            style={{ left: 396, top: 30, width: 170, height: 96 }}
          >
            <div className="w-16 h-px bg-[#c4a882]/80 mb-1.5" />
            <span
              className="text-base font-bold uppercase tracking-[0.22em] text-[#6d1a36]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Stage
            </span>
            <div className="w-16 h-px bg-[#c4a882]/80 mt-1.5" />
          </div>

          {/* ─── CENTER: MAIN AISLE ─── */}
          <div
            className="absolute rounded-b-md bg-gradient-to-b from-[#7b223d] via-[#6d1a36] to-[#7b223d] border-x border-b border-[#d4bc9a]/80 shadow-inner flex items-center justify-center"
            style={{ left: 441, top: 126, width: 80, height: 454 }}
          >
            <div className="absolute inset-y-2 left-1.5 w-px bg-[#d4bc9a]/35" />
            <div className="absolute inset-y-2 right-1.5 w-px bg-[#d4bc9a]/35" />
            <span className="-rotate-90 whitespace-nowrap text-xs font-serif font-medium uppercase tracking-[0.3em] text-[#faf6ef]/90">
              Main Aisle
            </span>
          </div>

          {/* ─── RIGHT SIDE AREAS (Gazebo Area, Grazing Table, Buffet Area) ─── */}
          <div
            className="absolute rounded-md bg-[#faf6ef]/90 border border-[#c4a882]/75 flex items-center justify-center px-3"
            style={{ left: 805, top: 24, width: 170, height: 68 }}
          >
            <span
              className="text-sm font-semibold tracking-[0.12em] uppercase text-[#6d1a36] text-center"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Gazebo Area
            </span>
          </div>

          <div
            className="absolute rounded-md bg-[#faf6ef]/90 border border-[#c4a882]/75 flex items-center justify-center"
            style={{ left: 912, top: 125, width: 66, height: 235 }}
          >
            <span className="-rotate-90 whitespace-nowrap text-xs font-serif font-semibold uppercase tracking-[0.18em] text-[#6d1a36]">
              Grazing Table
            </span>
          </div>

          <div
            className="absolute rounded-md bg-[#faf6ef]/90 border border-[#c4a882]/75 flex items-center justify-center"
            style={{ left: 912, top: 376, width: 66, height: 248 }}
          >
            <span className="-rotate-90 whitespace-nowrap text-xs font-serif font-semibold uppercase tracking-[0.18em] text-[#6d1a36]">
              Buffet Area
            </span>
          </div>

          {/* ─── BOTTOM AREAS (Photobooth, Registration, Selfie Mirror Booth) ─── */}
          <div
            className="absolute rounded-md bg-[#faf6ef]/95 border border-[#c4a882]/75 flex items-center justify-center px-2"
            style={{ left: 165, top: 652, width: 116, height: 52 }}
          >
            <span className="text-xs font-serif font-semibold uppercase tracking-[0.12em] text-[#6d1a36] text-center">
              Photobooth
            </span>
          </div>

          <div
            className="absolute rounded-md bg-[#faf6ef]/95 border border-[#c4a882]/75 flex items-center justify-center px-2"
            style={{ left: 290, top: 652, width: 126, height: 52 }}
          >
            <span className="text-xs font-serif font-semibold uppercase tracking-[0.12em] text-[#6d1a36] text-center">
              Registration
            </span>
          </div>

          <div
            className="absolute rounded-md bg-[#faf6ef]/95 border border-[#c4a882]/75 flex items-center justify-center px-2"
            style={{ left: 545, top: 652, width: 142, height: 52 }}
          >
            <span className="text-[11px] font-serif font-semibold uppercase tracking-[0.11em] text-[#6d1a36] text-center leading-tight">
              Selfie Mirror Booth
            </span>
          </div>

          {/* ─── TABLES (VIP 1–2 & Tables 1–17) ─── */}
          {FLOORPLAN_TABLES.map((table) => {
            const isSelected = table.tableNumber === guest.tableNumber;

            if (table.isVip) {
              return (
                <div
                  key={table.label}
                  style={{
                    left: table.cx,
                    top: table.cy,
                    transform: "translate(-50%, -50%)",
                  }}
                  className={`absolute ${isSelected ? "z-20" : "z-10"}`}
                >
                  {isSelected && (
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-[#6d1a36] text-[#faf6ef] border border-[#d4bc9a] text-[10px] font-serif font-semibold uppercase tracking-[0.14em] shadow-sm">
                      Your Table
                    </div>
                  )}

                  <div className="relative w-[84px] h-[142px] flex items-center justify-center">
                    <span
                      className={`absolute top-0 left-1/2 -translate-x-1/2 w-4 h-2.5 rounded-t-full border ${
                        isSelected
                          ? "bg-[#d4bc9a] border-[#6d1a36]"
                          : "bg-[#dfd0bc] border-[#b49670]"
                      }`}
                    />
                    <span
                      className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-2.5 rounded-b-full border ${
                        isSelected
                          ? "bg-[#d4bc9a] border-[#6d1a36]"
                          : "bg-[#dfd0bc] border-[#b49670]"
                      }`}
                    />

                    {[24, 52, 80, 108].map((topPx) => (
                      <React.Fragment key={topPx}>
                        <span
                          style={{ top: topPx }}
                          className={`absolute left-0 w-2.5 h-4 rounded-l-full border ${
                            isSelected
                              ? "bg-[#d4bc9a] border-[#6d1a36]"
                              : "bg-[#dfd0bc] border-[#b49670]"
                          }`}
                        />
                        <span
                          style={{ top: topPx }}
                          className={`absolute right-0 w-2.5 h-4 rounded-r-full border ${
                            isSelected
                              ? "bg-[#d4bc9a] border-[#6d1a36]"
                              : "bg-[#dfd0bc] border-[#b49670]"
                          }`}
                        />
                      </React.Fragment>
                    ))}

                    <div
                      className={`w-[58px] h-[118px] rounded-md flex flex-col items-center justify-center transition-colors ${
                        isSelected
                          ? "bg-[#6d1a36] text-[#faf6ef] border-2 border-[#d4bc9a] ring-4 ring-[#c4a882]/45 shadow-[0_0_22px_rgba(196,168,130,0.65)]"
                          : "bg-[#faf6ef] text-[#6d1a36] border-[1.5px] border-[#c4a882] shadow-[0_3px_10px_rgba(36,20,10,0.08)]"
                      }`}
                    >
                      <span
                        className="text-sm font-bold tracking-[0.12em] leading-tight text-center"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        VIP
                        <br />
                        {table.tableNumber === -1 ? "1" : "2"}
                      </span>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={table.label}
                style={{
                  left: table.cx,
                  top: table.cy,
                  transform: "translate(-50%, -50%)",
                }}
                className={`absolute ${isSelected ? "z-20" : "z-10"}`}
              >
                {isSelected && (
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-0.5 rounded-full bg-[#6d1a36] text-[#faf6ef] border border-[#d4bc9a] text-[10px] font-serif font-semibold uppercase tracking-[0.14em] shadow-sm">
                    Your Table
                  </div>
                )}

                <div className="relative w-[78px] h-[78px] flex items-center justify-center">
                  {ROUND_CHAIR_ANGLES.map((deg) => (
                    <span
                      key={deg}
                      style={{
                        transform: `rotate(${deg}deg) translateY(-33px)`,
                      }}
                      className={`absolute w-3.5 h-2.5 rounded-t-full border ${
                        isSelected
                          ? "bg-[#d4bc9a] border-[#6d1a36]"
                          : "bg-[#dfd0bc] border-[#b49670]"
                      }`}
                    />
                  ))}

                  <div
                    className={`w-[54px] h-[54px] rounded-full flex items-center justify-center transition-colors ${
                      isSelected
                        ? "bg-[#6d1a36] text-[#faf6ef] border-2 border-[#d4bc9a] ring-4 ring-[#c4a882]/45 shadow-[0_0_20px_rgba(196,168,130,0.7)]"
                        : "bg-[#faf6ef] text-[#6d1a36] border-[1.5px] border-[#c4a882] shadow-[0_2px_8px_rgba(36,20,10,0.08)]"
                    }`}
                  >
                    <span
                      className="text-base font-bold tracking-tight"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {table.shortLabel}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom-Right Interactive Map Controls */}
        <div
          className={`pointer-events-auto absolute z-30 flex flex-col gap-2 ${
            isRotatedLandscape ? "bottom-3 right-3" : "bottom-4 right-4"
          }`}
        >
          <div className="flex flex-col rounded-lg border border-[#c4a882]/75 bg-[#faf6ef]/95 shadow-md overflow-hidden divide-y divide-[#c4a882]/40">
            <button
              type="button"
              onClick={() => zoomAroundCenter(1.25)}
              className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#6d1a36] hover:bg-[#eddcd2]/50 text-lg font-medium transition-colors cursor-pointer"
              aria-label="Zoom in"
              title="Zoom in"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => zoomAroundCenter(0.8)}
              className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#6d1a36] hover:bg-[#eddcd2]/50 text-lg font-medium transition-colors cursor-pointer"
              aria-label="Zoom out"
              title="Zoom out"
            >
              −
            </button>
            <button
              type="button"
              onClick={handleFocusMyTable}
              className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#6d1a36] hover:bg-[#eddcd2]/50 transition-colors cursor-pointer"
              aria-label="Focus on your table"
              title="Focus on your table"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v4" />
                <path d="M12 18v4" />
                <path d="M2 12h4" />
                <path d="M18 12h4" />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleResetView}
              className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center text-[#6d1a36] hover:bg-[#eddcd2]/50 text-[10px] font-serif font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              aria-label="Reset to full venue view"
              title="Reset view"
            >
              Fit
            </button>
            {isPortraitPhone && (
              <button
                type="button"
                onClick={() => setForceLandscapeOnPortrait((v) => !v)}
                className="w-10 h-10 flex items-center justify-center text-[#6d1a36] hover:bg-[#eddcd2]/50 transition-colors cursor-pointer"
                aria-label="Toggle portrait or landscape orientation"
                title="Rotate view"
              >
                <svg
                  className="w-4 h-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
                  <path d="M21 3v5h-5" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Bottom-Left Subtle Legend */}
        <div
          className={`pointer-events-none absolute z-30 flex items-center gap-2 sm:gap-3 px-3 py-1.5 rounded-md border border-[#c4a882]/60 bg-[#faf6ef]/92 shadow-sm text-[11px] sm:text-xs font-serif text-[#4a3224] ${
            isRotatedLandscape ? "bottom-3 left-3" : "bottom-4 left-4 hidden sm:flex"
          }`}
        >
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#6d1a36] border border-[#d4bc9a]" />
            <span>Your Table ({assignedLabel})</span>
          </span>
          <span className="text-[#c4a882]">|</span>
          <span>Drag to pan · Pinch to zoom</span>
        </div>
      </div>
      </div>
    </div>
  );
}
