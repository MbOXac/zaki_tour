"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { Image as ImageIcon, Loader2, Upload } from "lucide-react";

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  folder?: "zaki-tours/excursions" | "zaki-tours/trips" | "zaki-tours/gallery";
  getAuthToken: () => Promise<string | null>;
  demoMode?: boolean;
}

/**
 * Compresses an image file client-side via HTML5 Canvas before direct
 * signed upload to Cloudinary (matching tankech's ImageUploader pattern).
 */
async function compressImageOnCanvas(
  file: File,
  maxWidth = 1600,
  quality = 0.82
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new window.Image();
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const targetW = Math.round(img.width * scale);
        const targetH = Math.round(img.height * scale);

        const canvas = document.createElement("canvas");
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas unavailable"));
          return;
        }
        ctx.drawImage(img, 0, 0, targetW, targetH);
        canvas.toBlob(
          (blob) => {
            if (!blob) {
              reject(new Error("Image compression failed"));
              return;
            }
            resolve(blob);
          },
          "image/jpeg",
          quality
        );
      };
      img.onerror = () => reject(new Error("Could not read image"));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error("Failed to open file"));
    reader.readAsDataURL(file);
  });
}

export default function ImageUploader({
  value,
  onChange,
  folder = "zaki-tours/excursions",
  getAuthToken,
  demoMode = false,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileSelect(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setUploading(true);

    try {
      const compressedBlob = await compressImageOnCanvas(file);

      if (demoMode) {
        const previewUrl = URL.createObjectURL(compressedBlob);
        onChange(previewUrl);
        return;
      }

      const token = await getAuthToken();
      if (!token) {
        throw new Error(
          "Sign in with Firebase Admin credentials to upload directly to Cloudinary, or paste an image URL below."
        );
      }

      const signRes = await fetch("/api/admin/upload/sign", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ folder }),
      });

      const signData = (await signRes.json()) as {
        cloudName?: string;
        apiKey?: string;
        folder?: string;
        timestamp?: number;
        signature?: string;
        error?: string;
      };

      if (!signRes.ok || !signData.signature || !signData.cloudName || !signData.apiKey) {
        throw new Error(signData.error || "Upload signature failed.");
      }

      const formData = new FormData();
      formData.append("file", compressedBlob, file.name.replace(/\.\w+$/, ".jpg"));
      formData.append("api_key", signData.apiKey);
      formData.append("timestamp", String(signData.timestamp));
      formData.append("folder", signData.folder || folder);
      formData.append("signature", signData.signature);

      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${signData.cloudName}/image/upload`,
        {
          method: "POST",
          body: formData,
        }
      );

      const uploadData = (await uploadRes.json()) as {
        secure_url?: string;
        error?: { message?: string };
      };

      if (!uploadRes.ok || !uploadData.secure_url) {
        throw new Error(uploadData.error?.message || "Cloudinary upload failed.");
      }

      onChange(uploadData.secure_url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-2.5">
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/atlas-hiking.jpg or Cloudinary URL"
          className="flex-1 rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm text-forest focus:border-forest focus:bg-white focus:outline-none"
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-forest/20 bg-forest px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold transition hover:bg-forest-deep disabled:opacity-60"
        >
          {uploading ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Upload className="h-4 w-4" />
          )}
          {uploading ? "Uploading..." : "Upload Photo"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {value && (
        <div className="flex items-center gap-3 rounded-xl border border-sand bg-sand-soft/40 p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Preview"
            className="h-12 w-16 rounded-lg object-cover"
          />
          <div className="min-w-0 flex-1 text-xs text-muted">
            <p className="flex items-center gap-1 font-medium text-forest">
              <ImageIcon className="h-3.5 w-3.5 text-gold-dark" />
              Active cover image
            </p>
            <p className="truncate">{value}</p>
          </div>
        </div>
      )}

      {error && (
        <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
          {error}
        </p>
      )}
    </div>
  );
}
