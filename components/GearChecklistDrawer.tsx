"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  Backpack,
  Check,
  Copy,
  Printer,
  RotateCcw,
  X,
} from "lucide-react";
import type { Dictionary } from "@/lib/i18n";

interface GearChecklistDrawerProps {
  storageKey: string;
  tripTitle: string;
  items: string[];
  dict: Dictionary;
  buttonClassName?: string;
}

export default function GearChecklistDrawer({
  storageKey,
  tripTitle,
  items,
  dict,
  buttonClassName,
}: GearChecklistDrawerProps) {
  const [open, setOpen] = useState(false);
  const [checked, setChecked] = useState<Record<number, boolean>>({});
  const [copied, setCopied] = useState(false);

  const fullKey = `zaki_gear_${storageKey}`;

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(fullKey);
      if (saved) {
        setChecked(JSON.parse(saved) as Record<number, boolean>);
      }
    } catch {
      // Ignore storage access errors
    }
  }, [fullKey]);

  const toggleItem = (idx: number) => {
    setChecked((prev) => {
      const next = { ...prev, [idx]: !prev[idx] };
      try {
        window.localStorage.setItem(fullKey, JSON.stringify(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  const resetAll = () => {
    setChecked({});
    try {
      window.localStorage.removeItem(fullKey);
    } catch {
      // Ignore
    }
  };

  const copyChecklist = async () => {
    const text = [
      `${tripTitle} — ${dict.readiness.gearDrawerTitle}`,
      "",
      ...items.map((item, idx) => `${checked[idx] ? "[x]" : "[ ]"} ${item}`),
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard failures
    }
  };

  const packedCount = items.filter((_, idx) => Boolean(checked[idx])).length;
  const progressPct =
    items.length > 0 ? Math.round((packedCount / items.length) * 100) : 0;

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          buttonClassName ||
          "inline-flex items-center gap-2 rounded-full border border-gold/60 bg-forest-deep/90 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold transition hover:bg-gold hover:text-forest"
        }
      >
        <Backpack className="h-4 w-4" />
        <span>{dict.readiness.gearButton}</span>
        {packedCount > 0 && (
          <span className="rounded-full bg-gold/20 px-2 py-0.5 text-[10px]">
            {packedCount}/{items.length}
          </span>
        )}
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[100] flex h-[100dvh] w-screen justify-end bg-black/55 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={dict.readiness.gearDrawerTitle}
          >
          <div
            className="fixed inset-0"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />

          <div className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            {/* Header */}
            <div className="flex items-start justify-between border-b border-sand bg-forest p-6 text-white">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">
                  {tripTitle}
                </p>
                <h2 className="mt-1.5 font-serif text-2xl font-medium">
                  {dict.readiness.gearDrawerTitle}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-sand/80">
                  {dict.readiness.gearDrawerSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={dict.readiness.close}
                className="rounded-full border border-gold/30 p-2 text-gold transition hover:bg-white/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Progress Bar */}
            <div className="border-b border-sand bg-sand-soft/70 px-6 py-4">
              <div className="flex items-center justify-between text-xs font-semibold text-forest">
                <span>
                  {packedCount} / {items.length}{" "}
                  {dict.readiness.gearProgressLabel}
                </span>
                <span className="text-gold-dark">{progressPct}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-sand">
                <div
                  className="h-full rounded-full bg-forest transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Checklist Items */}
            <div className="flex-1 overflow-y-auto p-6">
              <ul className="space-y-2.5">
                {items.map((item, idx) => {
                  const isDone = Boolean(checked[idx]);
                  return (
                    <li key={`${idx}-${item}`}>
                      <button
                        type="button"
                        onClick={() => toggleItem(idx)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition ${
                          isDone
                            ? "border-forest/30 bg-forest/5 text-muted line-through"
                            : "border-sand bg-white text-forest hover:border-gold"
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                            isDone
                              ? "border-forest bg-forest text-gold"
                              : "border-sand bg-sand-soft"
                          }`}
                        >
                          {isDone && <Check className="h-3.5 w-3.5" />}
                        </span>
                        <span className="text-sm leading-snug">{item}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center gap-2 border-t border-sand bg-sand-soft/50 p-4">
              <button
                type="button"
                onClick={copyChecklist}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-forest px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold transition hover:bg-forest-deep"
              >
                {copied ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Copy className="h-3.5 w-3.5" />
                )}
                {copied ? dict.readiness.copiedList : dict.readiness.copyList}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-sand bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest transition hover:border-forest"
              >
                <Printer className="h-3.5 w-3.5" />
                {dict.readiness.printList}
              </button>
              <button
                type="button"
                onClick={resetAll}
                title={dict.readiness.resetList}
                className="inline-flex items-center justify-center rounded-xl border border-sand bg-white p-2.5 text-muted transition hover:border-forest hover:text-forest"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>,
          document.body
        )}
    </>
  );
}
