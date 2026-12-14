"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Calendar, CheckCircle2, Plus, Trash2, Users } from "lucide-react";
import { getLocalizedExcursions } from "@/data/excursions";
import type { GroupDeparture } from "@/lib/guidesAndDeparturesRepo";
import {
  formatAdminMoney,
  fromEur,
  getCurrencyUnit,
  toEur,
  type AdminCurrency,
} from "@/components/admin/adminCurrency";

interface AdminDeparturesPanelProps {
  demoMode: boolean;
  getAuthToken: () => Promise<string | null>;
  showNotice: (msg: string) => void;
  currency: AdminCurrency;
  rates: Record<AdminCurrency, number>;
}

export default function AdminDeparturesPanel({
  demoMode,
  getAuthToken,
  showNotice,
  currency,
  rates,
}: AdminDeparturesPanelProps) {
  const starterTours = getLocalizedExcursions("en");
  const [items, setItems] = useState<GroupDeparture[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [excursionSlug, setExcursionSlug] = useState(
    starterTours[0]?.slug || "mgoun-7-day-trek"
  );
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [priceInput, setPriceInput] = useState(() =>
    fromEur(starterTours[0]?.priceEur || 560, currency, rates)
  );
  const [maxSpots, setMaxSpots] = useState(8);
  const [spotsLeft, setSpotsLeft] = useState(4);
  const [guaranteed, setGuaranteed] = useState(true);
  const [notes, setNotes] = useState("");
  const unit = getCurrencyUnit(currency);

  useEffect(() => {
    const found = starterTours.find((t) => t.slug === excursionSlug);
    if (found?.priceEur) {
      setPriceInput(fromEur(found.priceEur, currency, rates));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency]);

  const apiCall = useCallback(
    async <T,>(url: string, options?: RequestInit): Promise<T> => {
      const token = await getAuthToken();
      const res = await fetch(url, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
          ...(options?.headers || {}),
        },
      });
      const data = (await res.json()) as T & { error?: string };
      if (!res.ok) throw new Error(data.error || "Request failed");
      return data;
    },
    [getAuthToken]
  );

  const loadDepartures = useCallback(async () => {
    if (demoMode) {
      setLoading(false);
      return;
    }
    try {
      const data = await apiCall<{ items: GroupDeparture[] }>(
        "/api/admin/departures"
      );
      setItems(data.items || []);
    } catch (err) {
      showNotice(
        err instanceof Error ? err.message : "Failed to load departures."
      );
    } finally {
      setLoading(false);
    }
  }, [apiCall, demoMode, showNotice]);

  useEffect(() => {
    loadDepartures();
  }, [loadDepartures]);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    if (demoMode) {
      showNotice("Demo mode: connect Firebase to save live group departures.");
      return;
    }
    setSaving(true);
    try {
      const matched = starterTours.find((t) => t.slug === excursionSlug);
      await apiCall("/api/admin/departures", {
        method: "POST",
        body: JSON.stringify({
          excursionSlug,
          excursionTitle: matched?.title || excursionSlug,
          startDate,
          endDate,
          priceEur: toEur(priceInput, currency, rates),
          maxSpots,
          spotsLeft,
          guaranteed,
          notes,
        }),
      });
      setStartDate("");
      setEndDate("");
      setNotes("");
      await loadDepartures();
      showNotice("Scheduled group departure published to the website!");
    } catch (err) {
      showNotice(
        err instanceof Error ? err.message : "Could not add departure."
      );
    } finally {
      setSaving(false);
    }
  };

  const handleToggleGuaranteed = async (item: GroupDeparture) => {
    if (demoMode) return;
    try {
      await apiCall("/api/admin/departures", {
        method: "PATCH",
        body: JSON.stringify({ id: item.id, guaranteed: !item.guaranteed }),
      });
      await loadDepartures();
      showNotice("Departure status updated.");
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Update failed.");
    }
  };

  const handleAdjustSpots = async (item: GroupDeparture, delta: number) => {
    if (demoMode) return;
    const next = Math.max(0, Math.min(item.maxSpots, item.spotsLeft + delta));
    try {
      await apiCall("/api/admin/departures", {
        method: "PATCH",
        body: JSON.stringify({ id: item.id, spotsLeft: next }),
      });
      await loadDepartures();
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Update failed.");
    }
  };

  const handleDelete = async (id: string) => {
    if (demoMode) return;
    try {
      await apiCall(`/api/admin/departures?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      await loadDepartures();
      showNotice("Departure removed.");
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Delete failed.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-sand bg-white p-6 shadow-sm">
        <h2 className="flex items-center gap-2 font-serif text-2xl font-medium text-forest">
          <Calendar className="h-5 w-5 text-gold-dark" />
          Schedule an Open Small-Group Departure
        </h2>
        <p className="mt-1 text-xs text-muted">
          Published departures appear on the public Excursions page so solo travelers and couples can join and split group costs.
        </p>

        <form
          onSubmit={handleCreate}
          className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="sm:col-span-2">
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Excursion *
            </label>
            <select
              value={excursionSlug}
              onChange={(e) => {
                setExcursionSlug(e.target.value);
                const found = starterTours.find((t) => t.slug === e.target.value);
                if (found?.priceEur) {
                  setPriceInput(fromEur(found.priceEur, currency, rates));
                }
              }}
              className="mt-1 w-full rounded-xl border border-sand bg-sand-soft/40 px-3 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
            >
              {starterTours.map((t) => (
                <option key={t.slug} value={t.slug}>
                  {t.title} ({t.duration})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Start Date *
            </label>
            <input
              type="date"
              required
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="mt-1 w-full rounded-xl border border-sand bg-sand-soft/40 px-3 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-forest">
              End Date
            </label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="mt-1 w-full rounded-xl border border-sand bg-sand-soft/40 px-3 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Group Price ({unit} / person)
            </label>
            <input
              type="number"
              min={0}
              value={priceInput}
              onChange={(e) => setPriceInput(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-sand bg-sand-soft/40 px-3 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
            />
            {currency !== "EUR" && (
              <p className="mt-1 text-[10px] text-muted">
                ≈ €{toEur(priceInput, currency, rates)} EUR saved
              </p>
            )}
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Max Group Size
            </label>
            <input
              type="number"
              min={1}
              max={30}
              value={maxSpots}
              onChange={(e) => setMaxSpots(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-sand bg-sand-soft/40 px-3 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-forest">
              Spots Remaining
            </label>
            <input
              type="number"
              min={0}
              max={maxSpots}
              value={spotsLeft}
              onChange={(e) => setSpotsLeft(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-sand bg-sand-soft/40 px-3 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>

          <div className="flex items-end">
            <label className="flex w-full cursor-pointer items-center gap-2 rounded-xl border border-sand bg-sand-soft/40 px-3 py-2.5 text-xs font-semibold text-forest">
              <input
                type="checkbox"
                checked={guaranteed}
                onChange={(e) => setGuaranteed(e.target.checked)}
                className="h-4 w-4 accent-forest"
              />
              Guaranteed Departure
            </label>
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Optional note (e.g. English/French speaking guide, 2 solo travelers already joined)"
              className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold transition hover:bg-forest-deep disabled:opacity-60"
            >
              <Plus className="h-4 w-4" />
              {saving ? "Publishing..." : "Add Departure"}
            </button>
          </div>
        </form>
      </div>

      {/* Scheduled List */}
      <div className="space-y-3">
        {loading ? (
          <p className="text-sm text-muted">Loading scheduled departures...</p>
        ) : items.length === 0 ? (
          <p className="rounded-2xl border border-sand bg-white p-8 text-center text-sm text-muted">
            No custom Firestore departures yet—the website currently displays 4 starter seasonal departures until you publish your own dates above.
          </p>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sand bg-white p-5 shadow-sm"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-forest/10 px-2.5 py-0.5 text-xs font-semibold text-forest">
                    {item.startDate}
                    {item.endDate ? ` → ${item.endDate}` : ""}
                  </span>
                  {item.guaranteed && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      <CheckCircle2 className="h-3 w-3" />
                      Guaranteed
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-dark">
                    <Users className="h-3.5 w-3.5" />
                    {item.spotsLeft}/{item.maxSpots} spots left ·{" "}
                    {formatAdminMoney(item.priceEur, currency, rates)}
                    {currency !== "EUR" ? ` (€${item.priceEur})` : ""}
                  </span>
                </div>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-forest">
                  {item.excursionTitle}
                </h3>
                {item.notes && (
                  <p className="mt-0.5 text-xs text-muted">{item.notes}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleAdjustSpots(item, -1)}
                  className="rounded-lg border border-sand px-2.5 py-1 text-xs font-bold text-forest hover:border-forest"
                >
                  -1 Spot
                </button>
                <button
                  type="button"
                  onClick={() => handleAdjustSpots(item, 1)}
                  className="rounded-lg border border-sand px-2.5 py-1 text-xs font-bold text-forest hover:border-forest"
                >
                  +1 Spot
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleGuaranteed(item)}
                  className="rounded-lg border border-sand px-3 py-1.5 text-xs font-semibold text-forest hover:border-forest"
                >
                  {item.guaranteed ? "Unmark Guaranteed" : "Mark Guaranteed"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  aria-label="Delete departure"
                  className="rounded-lg border border-red-100 p-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
