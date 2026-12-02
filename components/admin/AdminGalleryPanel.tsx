"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { Plus, Trash2 } from "lucide-react";
import { getLocalizedGallery } from "@/data/gallery";
import ImageUploader from "@/components/admin/ImageUploader";

interface AdminGalleryPhoto {
  id: string;
  image: string;
  title: string;
  description: string;
  location: string;
  category: string;
  orientation: "landscape" | "portrait";
  active: boolean;
}

interface AdminGalleryPanelProps {
  demoMode: boolean;
  getAuthToken: () => Promise<string | null>;
  showNotice: (msg: string) => void;
}

const CATEGORIES = [
  { slug: "atlas-hiking", label: "Atlas Hiking & Trekking" },
  { slug: "desert-adventures", label: "Desert Adventures" },
  { slug: "amazigh-culture", label: "Amazigh Culture & Local Experiences" },
  { slug: "multiday-tours", label: "Multi-Day Tours & Private Trips" },
];

export default function AdminGalleryPanel({
  demoMode,
  getAuthToken,
  showNotice,
}: AdminGalleryPanelProps) {
  const [photos, setPhotos] = useState<AdminGalleryPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState({
    title: "",
    location: "High Atlas Mountains",
    category: "atlas-hiking",
    orientation: "landscape" as "landscape" | "portrait",
    image: "",
    description: "",
  });

  const loadPhotos = useCallback(async () => {
    if (demoMode) {
      setPhotos(
        getLocalizedGallery("en").map((g) => ({
          id: g.id,
          image: g.image,
          title: g.title,
          description: g.description,
          location: g.location,
          category: g.category,
          orientation: g.orientation,
          active: true,
        }))
      );
      setLoading(false);
      return;
    }

    setLoading(true);
    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/gallery", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = (await res.json()) as { items?: AdminGalleryPhoto[] };
      if (res.ok && Array.isArray(data.items) && data.items.length > 0) {
        setPhotos(data.items);
      } else {
        setPhotos(
          getLocalizedGallery("en").map((g) => ({
            id: g.id,
            image: g.image,
            title: g.title,
            description: g.description,
            location: g.location,
            category: g.category,
            orientation: g.orientation,
            active: true,
          }))
        );
      }
    } catch {
      // Keep fallback
    } finally {
      setLoading(false);
    }
  }, [demoMode, getAuthToken]);

  useEffect(() => {
    loadPhotos();
  }, [loadPhotos]);

  async function handleAddPhoto(e: FormEvent) {
    e.preventDefault();
    if (!draft.image || !draft.title.trim()) {
      showNotice("Please upload an image and enter a title.");
      return;
    }

    if (demoMode) {
      setPhotos((prev) => [
        {
          id: `gal-${Date.now()}`,
          ...draft,
          active: true,
        },
        ...prev,
      ]);
      setDraft({
        title: "",
        location: "High Atlas Mountains",
        category: "atlas-hiking",
        orientation: "landscape",
        image: "",
        description: "",
      });
      setShowForm(false);
      showNotice("Photo added to gallery (demo).");
      return;
    }

    try {
      const token = await getAuthToken();
      const res = await fetch("/api/admin/gallery", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify(draft),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        item?: AdminGalleryPhoto;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.item) {
        throw new Error(data.error || "Could not save gallery photo.");
      }
      setPhotos((prev) => [data.item!, ...prev]);
      setDraft({
        title: "",
        location: "High Atlas Mountains",
        category: "atlas-hiking",
        orientation: "landscape",
        image: "",
        description: "",
      });
      setShowForm(false);
      showNotice("Photo uploaded & published to gallery.");
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Upload failed.");
    }
  }

  async function handleDelete(id: string) {
    if (demoMode) {
      setPhotos((prev) => prev.filter((p) => p.id !== id));
      showNotice("Photo removed (demo).");
      return;
    }

    try {
      const token = await getAuthToken();
      const res = await fetch(
        `/api/admin/gallery?id=${encodeURIComponent(id)}`,
        {
          method: "DELETE",
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      );
      if (res.ok) {
        setPhotos((prev) => prev.filter((p) => p.id !== id));
        showNotice("Photo removed from Firestore gallery.");
      }
    } catch {
      showNotice("Could not remove photo.");
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-serif text-2xl font-medium text-forest">
            Photo Gallery ({photos.length})
          </h2>
          <p className="text-xs text-muted">
            Upload new field photos via Cloudinary or manage curated gallery items.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl bg-forest px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold transition hover:bg-forest-deep"
        >
          <Plus className="h-4 w-4" />
          Add Gallery Photo
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleAddPhoto}
          className="space-y-4 rounded-2xl border border-sand bg-white p-6"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input
              required
              placeholder="Photo Title"
              value={draft.title}
              onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
              className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
            />
            <input
              placeholder="Location (e.g. Aït Bougmez Valley)"
              value={draft.location}
              onChange={(e) =>
                setDraft((d) => ({ ...d, location: e.target.value }))
              }
              className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
            />
            <select
              value={draft.category}
              onChange={(e) =>
                setDraft((d) => ({ ...d, category: e.target.value }))
              }
              className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
            >
              {CATEGORIES.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.label}
                </option>
              ))}
            </select>
            <select
              value={draft.orientation}
              onChange={(e) =>
                setDraft((d) => ({
                  ...d,
                  orientation:
                    e.target.value === "portrait" ? "portrait" : "landscape",
                }))
              }
              className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
            >
              <option value="landscape">Landscape (4:3)</option>
              <option value="portrait">Portrait (3:4)</option>
            </select>
          </div>

          <ImageUploader
            value={draft.image}
            onChange={(url) => setDraft((d) => ({ ...d, image: url }))}
            folder="zaki-tours/gallery"
            getAuthToken={getAuthToken}
            demoMode={demoMode}
          />

          <textarea
            rows={2}
            placeholder="Short grounded description of what is visible in the photo..."
            value={draft.description}
            onChange={(e) =>
              setDraft((d) => ({ ...d, description: e.target.value }))
            }
            className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
          />

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="rounded-xl border border-sand px-4 py-2 text-xs font-semibold text-forest"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-forest px-5 py-2 text-xs font-semibold uppercase tracking-wider text-gold"
            >
              Save Photo
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p className="text-sm text-muted">Loading gallery photos...</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="overflow-hidden rounded-2xl border border-sand bg-white"
            >
              <div className="relative h-40 w-full bg-forest">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.image}
                  alt={photo.title}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => handleDelete(photo.id)}
                  aria-label="Delete photo"
                  className="absolute top-2.5 right-2.5 rounded-full bg-forest/80 p-1.5 text-white transition hover:bg-red-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="p-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-gold-dark">
                  {photo.location}
                </p>
                <h3 className="mt-0.5 truncate font-serif text-base font-medium text-forest">
                  {photo.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-[11px] text-muted">
                  {photo.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
