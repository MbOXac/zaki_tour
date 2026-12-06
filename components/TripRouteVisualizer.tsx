"use client";

import { useMemo, useState } from "react";
import { Compass, MapPin, Mountain } from "lucide-react";
import type { RouteWaypoint } from "@/data/routeProfiles";
import { getGrowthDict } from "@/lib/i18n/growthFeatures";
import type { Locale } from "@/lib/i18n/config";

interface TripRouteVisualizerProps {
  locale: Locale;
  waypoints: RouteWaypoint[];
}

const MAP_W = 680;
const MAP_H = 310;
const PAD_X = 68;
const PAD_Y = 46;

const ELEV_W = 680;
const ELEV_H = 155;
const ELEV_PAD_X = 48;
const ELEV_PAD_TOP = 24;
const ELEV_PAD_BOTTOM = 30;

export default function TripRouteVisualizer({
  locale,
  waypoints,
}: TripRouteVisualizerProps) {
  const t = getGrowthDict(locale).routeMap;
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const projected = useMemo(() => {
    if (waypoints.length === 0) return [];

    const lats = waypoints.map((w) => w.lat);
    const lngs = waypoints.map((w) => w.lng);
    const minLat = Math.min(...lats);
    const maxLat = Math.max(...lats);
    const minLng = Math.min(...lngs);
    const maxLng = Math.max(...lngs);

    const latSpan = Math.max(0.45, maxLat - minLat);
    const lngSpan = Math.max(0.85, maxLng - minLng);

    const minAlt = Math.min(...waypoints.map((w) => w.altitudeM));
    const maxAlt = Math.max(...waypoints.map((w) => w.altitudeM));
    const altSpan = Math.max(400, maxAlt - minAlt);

    return waypoints.map((wp, idx) => {
      const normX = (wp.lng - (minLng - lngSpan * 0.08)) / (lngSpan * 1.16);
      const normY = 1 - (wp.lat - (minLat - latSpan * 0.12)) / (latSpan * 1.24);
      const mapX = PAD_X + Math.min(1, Math.max(0, normX)) * (MAP_W - PAD_X * 2);
      const mapY = PAD_Y + Math.min(1, Math.max(0, normY)) * (MAP_H - PAD_Y * 2);

      const elevX =
        waypoints.length === 1
          ? ELEV_W / 2
          : ELEV_PAD_X + (idx / (waypoints.length - 1)) * (ELEV_W - ELEV_PAD_X * 2);
      const elevNorm = (wp.altitudeM - minAlt) / altSpan;
      const elevY =
        ELEV_H -
        ELEV_PAD_BOTTOM -
        elevNorm * (ELEV_H - ELEV_PAD_TOP - ELEV_PAD_BOTTOM);

      return { ...wp, idx, mapX, mapY, elevX, elevY };
    });
  }, [waypoints]);

  if (projected.length === 0) return null;

  const active = projected[Math.min(activeIdx, projected.length - 1)];
  const peakAlt = Math.max(...projected.map((p) => p.altitudeM));

  const mapPolyline = projected
    .map((p) => `${p.mapX.toFixed(1)},${p.mapY.toFixed(1)}`)
    .join(" ");

  const elevLine = projected
    .map((p) => `${p.elevX.toFixed(1)},${p.elevY.toFixed(1)}`)
    .join(" ");

  const elevArea = `${projected[0].elevX.toFixed(1)},${(
    ELEV_H - ELEV_PAD_BOTTOM
  ).toFixed(1)} ${elevLine} ${projected[projected.length - 1].elevX.toFixed(
    1
  )},${(ELEV_H - ELEV_PAD_BOTTOM).toFixed(1)}`;

  return (
    <div className="overflow-hidden rounded-3xl border border-sand bg-white shadow-lg shadow-forest/5 print:hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand bg-forest px-5 py-4 text-white sm:px-6">
        <div>
          <p className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
            <Compass className="h-3.5 w-3.5" />
            {t.eyebrow}
          </p>
          <h2 className="mt-1 font-serif text-xl font-medium text-white sm:text-2xl">
            {t.title}
          </h2>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-white/10 px-3 py-1 font-semibold text-gold">
            <Mountain className="h-3.5 w-3.5" />
            {t.maxAltitudeLabel}: {peakAlt.toLocaleString("en-US")} {t.altitudeUnit}
          </span>
          <span className="hidden rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sand/85 sm:inline-flex">
            {projected.length} {t.stopsCountLabel}
          </span>
        </div>
      </div>

      {/* Topographical SVG Route Map */}
      <div className="relative bg-[#133329] p-3 sm:p-5">
        <svg
          viewBox={`0 0 ${MAP_W} ${MAP_H}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label={t.mapTabLabel}
        >
          <defs>
            <linearGradient id="zakiRouteStroke" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#E6CA8C" />
              <stop offset="50%" stopColor="#D5B46D" />
              <stop offset="100%" stopColor="#F5EFE3" />
            </linearGradient>
            <radialGradient id="zakiMapGlow" cx="50%" cy="45%" r="60%">
              <stop offset="0%" stopColor="#214F41" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#0E261E" stopOpacity="0.95" />
            </radialGradient>
          </defs>

          <rect width={MAP_W} height={MAP_H} rx="18" fill="url(#zakiMapGlow)" />

          {/* Subtle Topographical Contour Lines */}
          <path
            d="M 20 190 Q 190 95, 360 140 T 660 110"
            fill="none"
            stroke="#D5B46D"
            strokeOpacity="0.14"
            strokeWidth="1.2"
          />
          <path
            d="M 10 235 Q 210 155, 390 195 T 670 165"
            fill="none"
            stroke="#D5B46D"
            strokeOpacity="0.1"
            strokeWidth="1.2"
          />
          <path
            d="M 35 120 Q 220 45, 420 90 T 650 65"
            fill="none"
            stroke="#D5B46D"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <path
            d="M 40 275 Q 250 220, 440 255 T 660 235"
            fill="none"
            stroke="#E9DEC8"
            strokeOpacity="0.08"
            strokeWidth="1"
          />

          {/* Compass Rose Accent */}
          <g transform="translate(632, 38)" opacity="0.45">
            <circle cx="0" cy="0" r="14" fill="none" stroke="#D5B46D" strokeWidth="0.9" />
            <path d="M0 -11 L2.5 -2.5 L0 -4 L-2.5 -2.5 Z" fill="#D5B46D" />
            <text
              x="0"
              y="-17"
              textAnchor="middle"
              fill="#D5B46D"
              fontSize="8"
              fontWeight="700"
            >
              N
            </text>
          </g>

          {/* Route Polyline (glow + crisp dashed trail) */}
          {projected.length > 1 && (
            <>
              <polyline
                points={mapPolyline}
                fill="none"
                stroke="#D5B46D"
                strokeOpacity="0.28"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                points={mapPolyline}
                fill="none"
                stroke="url(#zakiRouteStroke)"
                strokeWidth="2.6"
                strokeDasharray="6 5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          )}

          {/* Clickable Waypoint Pins */}
          {projected.map((pt) => {
            const isSelected = pt.idx === active.idx;
            const labelAbove = pt.mapY > 82;
            return (
              <g
                key={`${pt.idx}-${pt.name}`}
                onClick={() => setActiveIdx(pt.idx)}
                className="cursor-pointer"
              >
                {isSelected && (
                  <circle
                    cx={pt.mapX}
                    cy={pt.mapY}
                    r="17"
                    fill="#D5B46D"
                    fillOpacity="0.24"
                  />
                )}
                <circle
                  cx={pt.mapX}
                  cy={pt.mapY}
                  r={isSelected ? "11" : "8.5"}
                  fill={isSelected ? "#D5B46D" : "#173D32"}
                  stroke="#E6CA8C"
                  strokeWidth={isSelected ? "2.4" : "1.8"}
                />
                <text
                  x={pt.mapX}
                  y={pt.mapY + 3.2}
                  textAnchor="middle"
                  fill={isSelected ? "#102B23" : "#F5EFE3"}
                  fontSize={isSelected ? "10" : "8.5"}
                  fontWeight="700"
                >
                  {pt.idx + 1}
                </text>
                <text
                  x={pt.mapX}
                  y={labelAbove ? pt.mapY - 16 : pt.mapY + 23}
                  textAnchor="middle"
                  fill={isSelected ? "#E6CA8C" : "#E9DEC8"}
                  fillOpacity={isSelected ? "1" : "0.8"}
                  fontSize={isSelected ? "11" : "9.5"}
                  fontWeight={isSelected ? "700" : "500"}
                >
                  {pt.name.length > 22 ? `${pt.name.slice(0, 20)}…` : pt.name}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Active Waypoint Detail Pill */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold/30 bg-forest-deep/90 px-4 py-3 text-white">
          <div className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold text-xs font-bold text-forest">
              {active.idx + 1}
            </span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                {active.dayLabel} · {active.altitudeM.toLocaleString("en-US")}{" "}
                {t.altitudeUnit}
              </p>
              <p className="font-serif text-lg font-medium leading-snug text-white">
                {active.name}
              </p>
              <p className="text-xs text-sand/85">{active.note}</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {projected.map((pt) => (
              <button
                key={`pill-${pt.idx}`}
                type="button"
                onClick={() => setActiveIdx(pt.idx)}
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold transition ${
                  pt.idx === active.idx
                    ? "bg-gold text-forest"
                    : "border border-gold/25 bg-white/5 text-sand/85 hover:border-gold/60"
                }`}
              >
                <MapPin className="h-3 w-3" />
                {pt.idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Elevation Profile Chart */}
      <div className="border-t border-sand bg-sand-soft/50 px-4 py-4 sm:px-6">
        <div className="mb-2 flex items-center justify-between">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest">
            {t.elevationTitle}
          </p>
          <p className="text-[11px] text-muted">{t.interactiveHint}</p>
        </div>

        <svg
          viewBox={`0 0 ${ELEV_W} ${ELEV_H}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label={t.elevationTitle}
        >
          <defs>
            <linearGradient id="zakiElevFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#173D32" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#173D32" stopOpacity="0.03" />
            </linearGradient>
          </defs>

          {/* Baseline Grid */}
          <line
            x1={ELEV_PAD_X}
            y1={ELEV_H - ELEV_PAD_BOTTOM}
            x2={ELEV_W - ELEV_PAD_X}
            y2={ELEV_H - ELEV_PAD_BOTTOM}
            stroke="#D5B46D"
            strokeOpacity="0.5"
            strokeWidth="1"
          />
          <line
            x1={ELEV_PAD_X}
            y1={ELEV_PAD_TOP}
            x2={ELEV_W - ELEV_PAD_X}
            y2={ELEV_PAD_TOP}
            stroke="#173D32"
            strokeOpacity="0.12"
            strokeDasharray="4 4"
            strokeWidth="1"
          />

          {projected.length > 1 && (
            <>
              <polygon points={elevArea} fill="url(#zakiElevFill)" />
              <polyline
                points={elevLine}
                fill="none"
                stroke="#173D32"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </>
          )}

          {projected.map((pt) => {
            const isSelected = pt.idx === active.idx;
            return (
              <g
                key={`elev-${pt.idx}`}
                onClick={() => setActiveIdx(pt.idx)}
                className="cursor-pointer"
              >
                <circle
                  cx={pt.elevX}
                  cy={pt.elevY}
                  r={isSelected ? "6.5" : "4.5"}
                  fill={isSelected ? "#D5B46D" : "#173D32"}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x={pt.elevX}
                  y={pt.elevY - 10}
                  textAnchor="middle"
                  fill={isSelected ? "#173D32" : "#55665F"}
                  fontSize={isSelected ? "10.5" : "9"}
                  fontWeight={isSelected ? "700" : "500"}
                >
                  {pt.altitudeM}m
                </text>
                <text
                  x={pt.elevX}
                  y={ELEV_H - 10}
                  textAnchor="middle"
                  fill="#55665F"
                  fontSize="9"
                  fontWeight={isSelected ? "700" : "500"}
                >
                  {pt.dayLabel}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
