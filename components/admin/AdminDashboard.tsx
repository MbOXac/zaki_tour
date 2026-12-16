"use client";

import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { onAuthStateChanged, signOut, type User } from "firebase/auth";
import {
  CalendarCheck,
  Check,
  ChevronDown,
  ChevronUp,
  Compass,
  Copy,
  Database,
  Download,
  ExternalLink,
  Images,
  Inbox,
  LayoutDashboard,
  Link2,
  LogOut,
  Menu,
  MessageCircle,
  Pencil,
  Plus,
  Receipt,
  RefreshCw,
  Sparkles,
  Star,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { getDirectWhatsAppUrl } from "@/data/siteConfig";
import { exportToExcelCsv } from "@/lib/exportExcel";
import {
  VALID_DIFFICULTY_LEVELS,
  VALID_SEASONS,
  type DifficultyLevel,
  type SeasonKey,
} from "@/lib/readiness";
import {
  getFirebaseClientAuth,
  isFirebaseClientConfigured,
} from "@/lib/firebaseClient";
import AdminLogin from "@/components/admin/AdminLogin";
import ImageUploader from "@/components/admin/ImageUploader";
import AdminGalleryPanel from "@/components/admin/AdminGalleryPanel";
import AdminDeparturesPanel from "@/components/admin/AdminDeparturesPanel";
import {
  ADMIN_CURRENCIES,
  ADMIN_CURRENCY_STORAGE_KEY,
  DEFAULT_ADMIN_RATES,
  formatAdminMoney,
  fromEur,
  getCurrencyUnit,
  toEur,
  type AdminCurrency,
} from "@/components/admin/adminCurrency";
import type {
  AdminBooking,
  AdminExcursion,
  AdminExpense,
  AdminInquiry,
  AdminTeamMember,
  AdminTestimonial,
  BookingStatus,
  InquiryStatus,
} from "@/components/admin/AdminTypes";
import {
  demoBookings,
  demoExcursions,
  demoExpenses,
  demoInquiries,
  demoTeam,
  demoTestimonials,
} from "@/components/admin/demoData";

type AdminTab =
  | "overview"
  | "inquiries"
  | "bookings"
  | "excursions"
  | "departures"
  | "gallery"
  | "team"
  | "expenses"
  | "testimonials";

const CATEGORY_OPTIONS = [
  { slug: "atlas-hiking", label: "Atlas Hiking & Trekking" },
  { slug: "desert-adventures", label: "Desert Adventures" },
  { slug: "amazigh-culture", label: "Amazigh Culture & Local Experiences" },
  { slug: "multiday-tours", label: "Multi-Day Tours & Private Trips" },
];

const EXPENSE_CATEGORIES = [
  "Transport",
  "Camp / Riad",
  "Guide & Crew",
  "Meals & Tea",
  "Equipment",
  "Other",
];

function badgeStyle(status: string): string {
  switch (status) {
    case "new":
      return "bg-amber-100 text-amber-800 border-amber-200";
    case "contacted":
      return "bg-sky-100 text-sky-800 border-sky-200";
    case "confirmed":
    case "completed":
      return "bg-emerald-100 text-emerald-800 border-emerald-200";
    case "in_progress":
      return "bg-gold/25 text-forest border-gold/50";
    case "cancelled":
    case "archived":
      return "bg-neutral-100 text-neutral-600 border-neutral-200";
    default:
      return "bg-sand-soft text-forest border-sand";
  }
}

export default function AdminDashboard() {
  const [authLoading, setAuthLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [demoMode, setDemoMode] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // ERP State
  const [inquiries, setInquiries] = useState<AdminInquiry[]>([]);
  const [bookings, setBookings] = useState<AdminBooking[]>([]);
  const [excursions, setExcursions] = useState<AdminExcursion[]>([]);
  const [team, setTeam] = useState<AdminTeamMember[]>([]);
  const [expenses, setExpenses] = useState<AdminExpense[]>([]);
  const [testimonials, setTestimonials] = useState<AdminTestimonial[]>([]);

  // Filters
  const [inquiryFilter, setInquiryFilter] = useState<"all" | InquiryStatus>("all");
  const [collapsedSpecIds, setCollapsedSpecIds] = useState<Record<string, boolean>>({});

  // Forms visibility & fields
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [bookingDraft, setBookingDraft] = useState({
    travelerName: "",
    email: "",
    phone: "",
    excursionTitle: "",
    category: CATEGORY_OPTIONS[0].label,
    startDate: "",
    endDate: "",
    travelers: "2",
    assignedGuide: "",
    totalEur: "180",
    depositEur: "50",
    notes: "",
    sourceInquiryId: "",
  });

  const [showExcursionForm, setShowExcursionForm] = useState(false);
  const [editingExcursionId, setEditingExcursionId] = useState<string | null>(
    null
  );
  const [seedingCatalog, setSeedingCatalog] = useState(false);
  const [excursionDraft, setExcursionDraft] = useState({
    title: "",
    category: CATEGORY_OPTIONS[0].slug,
    duration: "1 Full Day",
    location: "High Atlas, Morocco",
    groupType: "Private",
    difficulty: "Moderate",
    difficultyLevel: "moderate" as DifficultyLevel,
    maxAltitudeMeters: "",
    bestSeasons: ["spring", "summer", "autumn"] as SeasonKey[],
    gearChecklist: "",
    priceEur: "75",
    image: "/images/gallery/mgoun-tarkeddit-base-camp-snow-peaks.jpg",
    galleryImages: [] as string[],
    summary: "",
    highlights: "",
    featured: true,
  });

  const [teamDraft, setTeamDraft] = useState({
    name: "",
    role: "Mountain Guide",
    phone: "",
    languages: "EN, FR, Amazigh",
    dailyRateEur: "65",
    region: "Aït Bougmez / High Atlas",
  });

  const [expenseDraft, setExpenseDraft] = useState({
    label: "",
    category: EXPENSE_CATEGORIES[0],
    amountEur: "",
    bookingCode: "",
    date: new Date().toISOString().slice(0, 10),
    notes: "",
  });

  const [reviewDraft, setReviewDraft] = useState({
    author: "",
    country: "",
    tourTaken: "",
    rating: "5",
    quote: "",
  });

  const [adminCurrency, setAdminCurrencyState] = useState<AdminCurrency>("EUR");
  const [rates, setRates] =
    useState<Record<AdminCurrency, number>>(DEFAULT_ADMIN_RATES);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(
        ADMIN_CURRENCY_STORAGE_KEY
      ) as AdminCurrency | null;
      if (saved === "EUR" || saved === "MAD" || saved === "USD") {
        setAdminCurrencyState(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch("/api/rates")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { rates?: Record<string, number> } | null) => {
        if (!active || !data?.rates) return;
        setRates({
          EUR: 1,
          MAD:
            typeof data.rates.MAD === "number" && data.rates.MAD > 0
              ? data.rates.MAD
              : DEFAULT_ADMIN_RATES.MAD,
          USD:
            typeof data.rates.USD === "number" && data.rates.USD > 0
              ? data.rates.USD
              : DEFAULT_ADMIN_RATES.USD,
        });
      })
      .catch(() => {
        // Keep static fallback rates
      });
    return () => {
      active = false;
    };
  }, []);

  const setAdminCurrency = useCallback(
    (next: AdminCurrency) => {
      if (next === adminCurrency) return;
      const convertDraft = (raw: string) => {
        const num = Number(raw);
        if (!raw.trim() || !Number.isFinite(num)) return raw;
        const eurVal = toEur(num, adminCurrency, rates);
        return String(fromEur(eurVal, next, rates));
      };
      setBookingDraft((d) => ({
        ...d,
        totalEur: convertDraft(d.totalEur),
        depositEur: convertDraft(d.depositEur),
      }));
      setExcursionDraft((d) => ({
        ...d,
        priceEur: convertDraft(d.priceEur),
      }));
      setTeamDraft((d) => ({
        ...d,
        dailyRateEur: convertDraft(d.dailyRateEur),
      }));
      setExpenseDraft((d) => ({
        ...d,
        amountEur: convertDraft(d.amountEur),
      }));
      setAdminCurrencyState(next);
      try {
        window.localStorage.setItem(ADMIN_CURRENCY_STORAGE_KEY, next);
      } catch {
        // Ignore storage write errors
      }
    },
    [adminCurrency, rates]
  );

  const fmtMoney = useCallback(
    (amountEur: number) => formatAdminMoney(amountEur, adminCurrency, rates),
    [adminCurrency, rates]
  );
  const currencyUnit = getCurrencyUnit(adminCurrency);

  const showNotice = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 3500);
  }, []);

  useEffect(() => {
    if (!isFirebaseClientConfigured()) {
      setAuthLoading(false);
      return;
    }
    const auth = getFirebaseClientAuth();
    if (!auth) {
      setAuthLoading(false);
      return;
    }
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  const getAuthToken = useCallback(async (): Promise<string | null> => {
    if (!user) return null;
    return user.getIdToken();
  }, [user]);

  const apiCall = useCallback(
    async <T,>(url: string, options?: RequestInit): Promise<T> => {
      const token = await getAuthToken();
      if (!token) {
        throw new Error("Session expired. Please sign in again.");
      }
      const res = await fetch(url, {
        ...options,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
          ...(options?.headers || {}),
        },
      });
      const data = (await res.json()) as T & { error?: string };
      if (!res.ok) {
        throw new Error(data.error || "Request failed.");
      }
      return data;
    },
    [getAuthToken]
  );

  const loadAllData = useCallback(async () => {
    if (demoMode) {
      setInquiries(demoInquiries);
      setBookings(demoBookings);
      setExcursions(demoExcursions);
      setTeam(demoTeam);
      setExpenses(demoExpenses);
      setTestimonials(demoTestimonials);
      return;
    }
    if (!user) return;

    setSyncing(true);
    try {
      const [inq, bkg, exc, tm, exp, rev] = await Promise.all([
        apiCall<{ items: AdminInquiry[] }>("/api/admin/inquiries"),
        apiCall<{ items: AdminBooking[] }>("/api/admin/bookings"),
        apiCall<{ items: AdminExcursion[] }>("/api/admin/excursions"),
        apiCall<{ items: AdminTeamMember[] }>("/api/admin/team"),
        apiCall<{ items: AdminExpense[] }>("/api/admin/expenses"),
        apiCall<{ items: AdminTestimonial[] }>("/api/admin/testimonials"),
      ]);
      setInquiries(inq.items || []);
      setBookings(bkg.items || []);
      setExcursions(exc.items || []);
      setTeam(tm.items || []);
      setExpenses(exp.items || []);
      setTestimonials(rev.items || []);
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Could not load records.");
    } finally {
      setSyncing(false);
    }
  }, [apiCall, demoMode, showNotice, user]);

  useEffect(() => {
    if (user || demoMode) {
      loadAllData();
    }
  }, [user, demoMode, loadAllData]);

  // Derived KPI metrics
  const kpis = useMemo(() => {
    const newInquiries = inquiries.filter((i) => i.status === "new").length;
    const activeBookings = bookings.filter(
      (b) => b.status === "confirmed" || b.status === "in_progress"
    ).length;
    const totalRevenue = bookings
      .filter((b) => b.status !== "cancelled")
      .reduce((sum, b) => sum + Number(b.totalEur || 0), 0);
    const totalExpenses = expenses.reduce(
      (sum, e) => sum + Number(e.amountEur || 0),
      0
    );
    return {
      newInquiries,
      activeBookings,
      totalRevenue,
      totalExpenses,
      netMargin: totalRevenue - totalExpenses,
    };
  }, [bookings, expenses, inquiries]);

  // Handlers
  async function handleInquiryStatus(id: string, status: InquiryStatus) {
    setInquiries((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
    if (demoMode) {
      showNotice(`Inquiry ${id} marked as ${status}.`);
      return;
    }
    try {
      await apiCall("/api/admin/inquiries", {
        method: "PATCH",
        body: JSON.stringify({ id, status }),
      });
      showNotice("Inquiry status updated.");
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Update failed.");
      loadAllData();
    }
  }

  async function handleDeleteInquiry(id: string) {
    setInquiries((prev) => prev.filter((item) => item.id !== id));
    if (demoMode) {
      showNotice("Inquiry removed (demo).");
      return;
    }
    try {
      await apiCall(`/api/admin/inquiries?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      showNotice("Inquiry deleted.");
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Delete failed.");
      loadAllData();
    }
  }

  function convertInquiryToBooking(inq: AdminInquiry) {
    setBookingDraft({
      travelerName: inq.fullName,
      email: inq.email,
      phone: inq.phone || "",
      excursionTitle: inq.excursionTitle || inq.category,
      category: inq.category,
      startDate: inq.preferredDate && inq.preferredDate !== "Flexible" ? inq.preferredDate : "",
      endDate: "",
      travelers: String(inq.travelers || 2),
      assignedGuide: team[0]?.name || "",
      totalEur: String(fromEur(250, adminCurrency, rates)),
      depositEur: String(fromEur(80, adminCurrency, rates)),
      notes: inq.message || "",
      sourceInquiryId: inq.id,
    });
    setActiveTab("bookings");
    setShowBookingForm(true);
  }

  async function handleCreateBooking(e: FormEvent) {
    e.preventDefault();
    const payload = {
      ...bookingDraft,
      travelers: Number(bookingDraft.travelers) || 2,
      totalEur: toEur(Number(bookingDraft.totalEur) || 0, adminCurrency, rates),
      depositEur: toEur(
        Number(bookingDraft.depositEur) || 0,
        adminCurrency,
        rates
      ),
    };

    if (demoMode) {
      const code = `ZT-${Math.floor(100000 + Math.random() * 899999)}`;
      const item: AdminBooking = {
        id: code,
        code,
        pin: String(Math.floor(1000 + Math.random() * 9000)),
        travelerName: payload.travelerName,
        email: payload.email,
        phone: payload.phone,
        excursionTitle: payload.excursionTitle,
        category: payload.category,
        startDate: payload.startDate || new Date().toISOString().slice(0, 10),
        endDate: payload.endDate,
        travelers: payload.travelers,
        assignedGuide: payload.assignedGuide,
        totalEur: payload.totalEur,
        depositEur: payload.depositEur,
        spentEur: 0,
        status: "confirmed",
        notes: payload.notes,
        createdAt: new Date().toISOString(),
      };
      setBookings((prev) => [item, ...prev]);
      if (payload.sourceInquiryId) {
        setInquiries((prev) =>
          prev.map((i) =>
            i.id === payload.sourceInquiryId
              ? { ...i, status: "confirmed", bookingCode: code }
              : i
          )
        );
      }
      setShowBookingForm(false);
      showNotice(`Booking ${code} created.`);
      return;
    }

    try {
      const res = await apiCall<{ item: AdminBooking }>("/api/admin/bookings", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setBookings((prev) => [res.item, ...prev]);
      setShowBookingForm(false);
      showNotice(`Booking ${res.item.code} saved to Firestore.`);
      if (payload.sourceInquiryId) loadAllData();
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Could not create booking.");
    }
  }

  async function handleBookingStatus(id: string, status: BookingStatus) {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
    if (demoMode) {
      showNotice(`Booking ${id} set to ${status}.`);
      return;
    }
    try {
      await apiCall("/api/admin/bookings", {
        method: "PATCH",
        body: JSON.stringify({ id, status }),
      });
      showNotice("Booking updated.");
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Update failed.");
      loadAllData();
    }
  }

  function openNewExcursionForm() {
    setEditingExcursionId(null);
    setExcursionDraft({
      title: "",
      category: CATEGORY_OPTIONS[0].slug,
      duration: "1 Full Day",
      location: "High Atlas, Morocco",
      groupType: "Private",
      difficulty: "Moderate",
      difficultyLevel: "moderate",
      maxAltitudeMeters: "",
      bestSeasons: ["spring", "summer", "autumn"],
      gearChecklist: "",
      priceEur: String(fromEur(75, adminCurrency, rates)),
      image: "/images/gallery/mgoun-tarkeddit-base-camp-snow-peaks.jpg",
      galleryImages: [],
      summary: "",
      highlights: "",
      featured: true,
    });
    setShowExcursionForm(true);
  }

  function openEditExcursionForm(exc: AdminExcursion) {
    setEditingExcursionId(exc.id);
    setExcursionDraft({
      title: exc.title,
      category: exc.category,
      duration: exc.duration,
      location: exc.location,
      groupType: exc.groupType || "Private",
      difficulty: exc.difficulty || "Moderate",
      difficultyLevel: exc.difficultyLevel || "moderate",
      maxAltitudeMeters: exc.maxAltitudeMeters
        ? String(exc.maxAltitudeMeters)
        : "",
      bestSeasons:
        exc.bestSeasons && exc.bestSeasons.length > 0
          ? exc.bestSeasons
          : ["spring", "summer", "autumn"],
      gearChecklist: (exc.gearChecklist || []).join("\n"),
      priceEur: String(fromEur(exc.priceEur ?? 0, adminCurrency, rates)),
      image: exc.image || "/images/gallery/mgoun-tarkeddit-base-camp-snow-peaks.jpg",
      galleryImages: Array.isArray(exc.galleryImages) ? exc.galleryImages : [],
      summary: exc.summary || "",
      highlights: (exc.highlights || []).join("\n"),
      featured: Boolean(exc.featured),
    });
    setShowExcursionForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleDraftSeason(season: SeasonKey) {
    setExcursionDraft((d) => {
      const exists = d.bestSeasons.includes(season);
      const next = exists
        ? d.bestSeasons.filter((s) => s !== season)
        : [...d.bestSeasons, season];
      return {
        ...d,
        bestSeasons: next.length > 0 ? next : [season],
      };
    });
  }

  async function copyBookingPortalLink(booking: AdminBooking) {
    const origin =
      typeof window !== "undefined"
        ? window.location.origin
        : "https://www.zakitours.com";
    const url = `${origin}/en/booking/${encodeURIComponent(booking.code)}`;
    const text = booking.pin
      ? `Your Zaki Tours Trip Portal: ${url}\nBooking Code: ${booking.code} | PIN: ${booking.pin}`
      : `Your Zaki Tours Trip Portal: ${url}`;
    try {
      await navigator.clipboard.writeText(text);
      showNotice(`Copied portal link & PIN for ${booking.code}.`);
    } catch {
      showNotice(`Portal URL: ${url}`);
    }
  }

  async function handleCreateExcursion(e: FormEvent) {
    e.preventDefault();
    const catObj =
      CATEGORY_OPTIONS.find((c) => c.slug === excursionDraft.category) ||
      CATEGORY_OPTIONS[0];
    const parsedAlt = Number(excursionDraft.maxAltitudeMeters);
    const payload = {
      ...excursionDraft,
      categoryLabel: catObj.label,
      priceEur: toEur(
        Number(excursionDraft.priceEur) || 0,
        adminCurrency,
        rates
      ),
      maxAltitudeMeters:
        Number.isFinite(parsedAlt) && parsedAlt > 0
          ? Math.round(parsedAlt)
          : undefined,
      bestSeasons: excursionDraft.bestSeasons,
      gearChecklist: excursionDraft.gearChecklist
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      highlights: excursionDraft.highlights
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    if (editingExcursionId) {
      if (demoMode) {
        setExcursions((prev) =>
          prev.map((item) =>
            item.id === editingExcursionId ? { ...item, ...payload } : item
          )
        );
        setShowExcursionForm(false);
        setEditingExcursionId(null);
        showNotice("Excursion updated (demo).");
        return;
      }

      try {
        await apiCall("/api/admin/excursions", {
          method: "PATCH",
          body: JSON.stringify({ id: editingExcursionId, ...payload }),
        });
        setExcursions((prev) =>
          prev.map((item) =>
            item.id === editingExcursionId ? { ...item, ...payload } : item
          )
        );
        setShowExcursionForm(false);
        setEditingExcursionId(null);
        showNotice("Excursion updated & synced to public site.");
      } catch (err) {
        showNotice(
          err instanceof Error ? err.message : "Could not update excursion."
        );
      }
      return;
    }

    if (demoMode) {
      const slug = payload.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      const item: AdminExcursion = {
        id: slug || `exc-${Date.now()}`,
        slug: slug || `exc-${Date.now()}`,
        title: payload.title,
        category: payload.category,
        categoryLabel: payload.categoryLabel,
        duration: payload.duration,
        location: payload.location,
        groupType: payload.groupType,
        difficulty: payload.difficulty,
        difficultyLevel: payload.difficultyLevel,
        maxAltitudeMeters: payload.maxAltitudeMeters,
        bestSeasons: payload.bestSeasons,
        gearChecklist: payload.gearChecklist,
        priceEur: payload.priceEur,
        image: payload.image,
        summary: payload.summary,
        highlights: payload.highlights,
        active: true,
        featured: payload.featured,
        order: excursions.length + 1,
      };
      setExcursions((prev) => [item, ...prev]);
      setShowExcursionForm(false);
      showNotice("Excursion added (demo).");
      return;
    }

    try {
      const res = await apiCall<{ item: AdminExcursion }>("/api/admin/excursions", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setExcursions((prev) => [res.item, ...prev]);
      setShowExcursionForm(false);
      showNotice("Excursion saved & live on the public website!");
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Could not save excursion.");
    }
  }

  async function handleDeleteExcursion(exc: AdminExcursion) {
    if (!window.confirm(`Delete "${exc.title}" from the catalog?`)) return;
    if (demoMode) {
      setExcursions((prev) => prev.filter((item) => item.id !== exc.id));
      showNotice("Excursion deleted (demo).");
      return;
    }
    try {
      await apiCall(
        `/api/admin/excursions?id=${encodeURIComponent(exc.id)}`,
        { method: "DELETE" }
      );
      setExcursions((prev) => prev.filter((item) => item.id !== exc.id));
      showNotice("Excursion deleted & public site updated.");
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Delete failed.");
    }
  }

  async function handleSeedExcursions() {
    if (demoMode) {
      showNotice("Starter catalog is already loaded in demo mode.");
      return;
    }
    setSeedingCatalog(true);
    try {
      const res = await apiCall<{ importedCount: number }>(
        "/api/admin/excursions/seed",
        { method: "POST" }
      );
      await loadAllData();
      showNotice(
        res.importedCount > 0
          ? `Imported ${res.importedCount} starter excursions into Firestore.`
          : "All starter excursions are already in Firestore."
      );
    } catch (err) {
      showNotice(
        err instanceof Error ? err.message : "Failed to import starter catalog."
      );
    } finally {
      setSeedingCatalog(false);
    }
  }

  async function handleToggleExcursion(
    id: string,
    field: "active" | "featured",
    nextVal: boolean
  ) {
    setExcursions((prev) =>
      prev.map((e) => (e.id === id ? { ...e, [field]: nextVal } : e))
    );
    if (demoMode) return;
    try {
      await apiCall("/api/admin/excursions", {
        method: "PATCH",
        body: JSON.stringify({ id, [field]: nextVal }),
      });
      showNotice("Catalog updated.");
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Update failed.");
      loadAllData();
    }
  }

  async function handleAddTeam(e: FormEvent) {
    e.preventDefault();
    const payload = {
      ...teamDraft,
      dailyRateEur: toEur(
        Number(teamDraft.dailyRateEur) || 0,
        adminCurrency,
        rates
      ),
    };

    if (demoMode) {
      setTeam((prev) => [
        { id: `team-${Date.now()}`, ...payload, active: true },
        ...prev,
      ]);
      setTeamDraft({
        name: "",
        role: "Mountain Guide",
        phone: "",
        languages: "EN, FR, Amazigh",
        dailyRateEur: String(fromEur(65, adminCurrency, rates)),
        region: "Aït Bougmez / High Atlas",
      });
      showNotice("Team member added (demo).");
      return;
    }

    try {
      const res = await apiCall<{ item: AdminTeamMember }>("/api/admin/team", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setTeam((prev) => [res.item, ...prev]);
      setTeamDraft({
        name: "",
        role: "Mountain Guide",
        phone: "",
        languages: "EN, FR, Amazigh",
        dailyRateEur: String(fromEur(65, adminCurrency, rates)),
        region: "Aït Bougmez / High Atlas",
      });
      showNotice("Guide / driver added.");
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Could not add member.");
    }
  }

  async function handleDeleteTeam(id: string) {
    setTeam((prev) => prev.filter((m) => m.id !== id));
    if (demoMode) return;
    try {
      await apiCall(`/api/admin/team?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      showNotice("Team member removed.");
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Delete failed.");
      loadAllData();
    }
  }

  async function handleAddExpense(e: FormEvent) {
    e.preventDefault();
    const rawAmount = Number(expenseDraft.amountEur);
    if (!expenseDraft.label.trim() || !rawAmount || rawAmount <= 0) return;
    const amountEur = toEur(rawAmount, adminCurrency, rates);
    if (!amountEur || amountEur <= 0) return;

    const payload = { ...expenseDraft, amountEur };

    if (demoMode) {
      const item: AdminExpense = {
        id: `exp-${Date.now()}`,
        label: payload.label,
        category: payload.category,
        amountEur: payload.amountEur,
        bookingCode: payload.bookingCode || null,
        date: payload.date,
        notes: payload.notes,
      };
      setExpenses((prev) => [item, ...prev]);
      if (payload.bookingCode) {
        setBookings((prev) =>
          prev.map((b) =>
            b.code === payload.bookingCode
              ? { ...b, spentEur: (b.spentEur || 0) + payload.amountEur }
              : b
          )
        );
      }
      setExpenseDraft((prev) => ({ ...prev, label: "", amountEur: "", notes: "" }));
      showNotice("Expense recorded & linked trip synced.");
      return;
    }

    try {
      const res = await apiCall<{ item: AdminExpense }>("/api/admin/expenses", {
        method: "POST",
        body: JSON.stringify(payload),
      });
      setExpenses((prev) => [res.item, ...prev]);
      setExpenseDraft((prev) => ({ ...prev, label: "", amountEur: "", notes: "" }));
      showNotice("Expense saved & booking spend synced.");
      if (payload.bookingCode) loadAllData();
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Could not save expense.");
    }
  }

  async function handleDeleteExpense(item: AdminExpense) {
    setExpenses((prev) => prev.filter((e) => e.id !== item.id));
    if (demoMode) {
      if (item.bookingCode) {
        setBookings((prev) =>
          prev.map((b) =>
            b.code === item.bookingCode
              ? { ...b, spentEur: Math.max(0, (b.spentEur || 0) - item.amountEur) }
              : b
          )
        );
      }
      return;
    }
    try {
      await apiCall(`/api/admin/expenses?id=${encodeURIComponent(item.id)}`, {
        method: "DELETE",
      });
      showNotice("Expense removed.");
      if (item.bookingCode) loadAllData();
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Delete failed.");
      loadAllData();
    }
  }

  async function handleAddReview(e: FormEvent) {
    e.preventDefault();
    const payload = {
      ...reviewDraft,
      rating: Number(reviewDraft.rating) || 5,
      published: true,
    };

    if (demoMode) {
      setTestimonials((prev) => [
        {
          id: `rev-${Date.now()}`,
          ...payload,
          dateLabel: new Date().toLocaleDateString("en-US", {
            month: "long",
            year: "numeric",
          }),
        },
        ...prev,
      ]);
      setReviewDraft({ author: "", country: "", tourTaken: "", rating: "5", quote: "" });
      showNotice("Review published (demo).");
      return;
    }

    try {
      const res = await apiCall<{ item: AdminTestimonial }>(
        "/api/admin/testimonials",
        {
          method: "POST",
          body: JSON.stringify(payload),
        }
      );
      setTestimonials((prev) => [res.item, ...prev]);
      setReviewDraft({ author: "", country: "", tourTaken: "", rating: "5", quote: "" });
      showNotice("Review saved & site updated.");
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Could not save review.");
    }
  }

  async function handleToggleReview(id: string, published: boolean) {
    setTestimonials((prev) =>
      prev.map((r) => (r.id === id ? { ...r, published } : r))
    );
    if (demoMode) return;
    try {
      await apiCall("/api/admin/testimonials", {
        method: "PATCH",
        body: JSON.stringify({ id, published }),
      });
      showNotice(
        published
          ? "Review approved and published live on the site."
          : "Review hidden from public site."
      );
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Update failed.");
      loadAllData();
    }
  }

  async function handleDeleteReview(id: string) {
    if (!window.confirm("Delete this guest review permanently?")) return;
    setTestimonials((prev) => prev.filter((r) => r.id !== id));
    if (demoMode) return;
    try {
      await apiCall(`/api/admin/testimonials?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      showNotice("Review deleted.");
    } catch (err) {
      showNotice(err instanceof Error ? err.message : "Delete failed.");
      loadAllData();
    }
  }

  async function handleSignOut() {
    if (demoMode) {
      setDemoMode(false);
      return;
    }
    const auth = getFirebaseClientAuth();
    if (auth) await signOut(auth);
  }

  // Auth Loading / Login Gate
  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-forest text-gold">
        <RefreshCw className="h-6 w-6 animate-spin" />
      </div>
    );
  }

  if (!user && !demoMode) {
    return <AdminLogin onEnterDemoMode={() => setDemoMode(true)} />;
  }

  const navItems: {
    id: AdminTab;
    label: string;
    icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    {
      id: "inquiries",
      label: "Trip Inquiries",
      icon: Inbox,
      badge: kpis.newInquiries || undefined,
    },
    { id: "bookings", label: "Bookings & Trips", icon: CalendarCheck },
    { id: "excursions", label: "Excursions Catalog", icon: Compass },
    { id: "departures", label: "Group Departures", icon: CalendarCheck },
    { id: "gallery", label: "Photo Gallery", icon: Images },
    { id: "team", label: "Guides & Drivers", icon: Users },
    { id: "expenses", label: "Trip Expenses", icon: Receipt },
    { id: "testimonials", label: "Guest Reviews", icon: Star },
  ];

  const filteredInquiries =
    inquiryFilter === "all"
      ? inquiries
      : inquiries.filter((i) => i.status === inquiryFilter);

  return (
    <div className="flex min-h-screen bg-sand-soft text-forest">
      {/* Sidebar Desktop + Mobile Drawer */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-68 flex-col bg-forest text-sand transition-transform duration-300 lg:static lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-gold/20 px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-12 shrink-0">
              <Image
                src="/images/zaki-emblem.png"
                alt="Zaki Tours"
                fill
                sizes="48px"
                className="object-contain"
              />
            </div>
            <div>
              <p className="font-serif text-lg font-semibold tracking-[0.14em] text-gold leading-none">
                ZAKI ADMIN
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-sand/70">
                Agency ERP
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1.5 text-sand/75 hover:bg-white/10 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 px-3 py-5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                  active
                    ? "bg-gold/15 text-gold shadow-sm"
                    : "text-sand/85 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </span>
                {item.badge ? (
                  <span className="rounded-full bg-gold px-2 py-0.5 text-[11px] font-bold text-forest">
                    {item.badge}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-gold/20 p-4 space-y-2">
          <Link
            href="/en"
            target="_blank"
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-gold/30 bg-white/5 px-4 py-2.5 text-xs font-medium text-sand transition hover:border-gold hover:text-white"
          >
            <ExternalLink className="h-3.5 w-3.5 text-gold" />
            View Public Site
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-medium text-sand/75 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut className="h-3.5 w-3.5" />
            {demoMode ? "Exit Preview" : "Sign Out"}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-sand bg-white/95 px-4 py-3.5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-sand p-2 text-forest lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-serif text-2xl font-semibold text-forest capitalize">
                {navItems.find((n) => n.id === activeTab)?.label}
              </h1>
              <p className="text-xs text-muted">
                {demoMode
                  ? "Local Demo Preview — Add Firebase keys in .env.local for live Firestore persistence"
                  : `Signed in as ${user?.email || "Admin"}`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Admin Currency Switcher (EUR / MAD DH / USD) */}
            <div
              className="inline-flex items-center rounded-full border border-sand bg-sand-soft p-0.5"
              role="group"
              aria-label="Admin Display Currency"
            >
              {ADMIN_CURRENCIES.map((c) => {
                const active = adminCurrency === c.code;
                return (
                  <button
                    key={c.code}
                    type="button"
                    onClick={() => setAdminCurrency(c.code)}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-semibold tracking-wider transition ${
                      active
                        ? "bg-forest text-gold shadow-sm"
                        : "text-forest/75 hover:text-forest"
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={loadAllData}
              disabled={syncing}
              className="inline-flex items-center gap-2 rounded-full border border-sand bg-sand-soft px-4 py-2 text-xs font-semibold text-forest transition hover:border-forest"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`} />
              Refresh
            </button>
          </div>
        </header>

        {toast && (
          <div className="fixed right-6 bottom-6 z-50 rounded-xl border border-gold/50 bg-forest px-5 py-3 text-xs font-medium text-gold shadow-2xl">
            {toast}
          </div>
        )}

        <main className="mx-auto w-full max-w-7xl flex-1 p-4 sm:p-8">
          {/* OVERVIEW TAB */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                <div className="rounded-2xl border border-sand bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    New Inquiries
                  </p>
                  <p className="mt-2 font-serif text-4xl font-semibold text-forest">
                    {kpis.newInquiries}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {inquiries.length} total leads recorded
                  </p>
                </div>

                <div className="rounded-2xl border border-sand bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Active Trips
                  </p>
                  <p className="mt-2 font-serif text-4xl font-semibold text-forest">
                    {kpis.activeBookings}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    {bookings.length} total bookings
                  </p>
                </div>

                <div className="rounded-2xl border border-sand bg-white p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Booked Revenue
                  </p>
                  <p className="mt-2 font-serif text-4xl font-semibold text-forest">
                    {fmtMoney(kpis.totalRevenue)}
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    Expenses: {fmtMoney(kpis.totalExpenses)}
                  </p>
                </div>

                <div className="rounded-2xl border border-gold/40 bg-forest p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                    Net Trip Margin
                  </p>
                  <p className="mt-2 font-serif text-4xl font-semibold text-white">
                    {fmtMoney(kpis.netMargin)}
                  </p>
                  <p className="mt-1 text-xs text-sand/80">
                    {excursions.filter((e) => e.active).length} active catalog tours
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                {/* Recent Inquiries */}
                <div className="rounded-2xl border border-sand bg-white p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-medium text-forest">
                      Recent Inquiries
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("inquiries")}
                      className="text-xs font-semibold uppercase tracking-wider text-gold-dark hover:text-forest"
                    >
                      View All
                    </button>
                  </div>
                  <div className="mt-4 divide-y divide-sand-soft">
                    {inquiries.slice(0, 5).map((inq) => (
                      <div
                        key={inq.id}
                        className="flex items-center justify-between gap-3 py-3.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-forest">
                            {inq.fullName}{" "}
                            <span className="font-normal text-muted">
                              ({inq.travelers} pax)
                            </span>
                          </p>
                          <p className="truncate text-xs text-muted">
                            {inq.excursionTitle || inq.category} ·{" "}
                            {inq.preferredDate || "Flexible"}
                          </p>
                        </div>
                        <span
                          className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize ${badgeStyle(
                            inq.status
                          )}`}
                        >
                          {inq.status}
                        </span>
                      </div>
                    ))}
                    {inquiries.length === 0 && (
                      <p className="py-6 text-center text-sm text-muted">
                        No inquiries yet.
                      </p>
                    )}
                  </div>
                </div>

                {/* Upcoming Bookings */}
                <div className="rounded-2xl border border-sand bg-white p-6">
                  <div className="flex items-center justify-between">
                    <h2 className="font-serif text-2xl font-medium text-forest">
                      Active Bookings
                    </h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab("bookings")}
                      className="text-xs font-semibold uppercase tracking-wider text-gold-dark hover:text-forest"
                    >
                      Manage
                    </button>
                  </div>
                  <div className="mt-4 divide-y divide-sand-soft">
                    {bookings.slice(0, 5).map((b) => (
                      <div
                        key={b.id}
                        className="flex items-center justify-between gap-3 py-3.5"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-forest">
                            {b.code} · {b.travelerName}
                          </p>
                          <p className="truncate text-xs text-muted">
                            {b.excursionTitle} · {b.startDate || "TBD"} · Guide:{" "}
                            {b.assignedGuide || "Unassigned"}
                          </p>
                        </div>
                        <div className="shrink-0 text-right">
                          <p className="text-sm font-semibold text-forest">
                            {fmtMoney(b.totalEur)}
                          </p>
                          <p className="text-[11px] text-muted">
                            Spent {fmtMoney(b.spentEur || 0)}
                          </p>
                        </div>
                      </div>
                    ))}
                    {bookings.length === 0 && (
                      <p className="py-6 text-center text-sm text-muted">
                        No bookings yet.
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* INQUIRIES TAB */}
          {activeTab === "inquiries" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2">
                  {(["all", "new", "contacted", "confirmed", "archived"] as const).map(
                    (st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setInquiryFilter(st)}
                        className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                          inquiryFilter === st
                            ? "bg-forest text-gold"
                            : "border border-sand bg-white text-forest/80 hover:border-forest"
                        }`}
                      >
                        {st}
                      </button>
                    )
                  )}
                </div>
                <button
                  type="button"
                  onClick={() =>
                    exportToExcelCsv(
                      "zaki-inquiries.csv",
                      [
                        "Reference",
                        "Name",
                        "Email",
                        "Phone",
                        "Category",
                        "Excursion",
                        "Date",
                        "Travelers",
                        "Status",
                        "Hub",
                        "Custom Zones",
                        "Pace",
                        "Stay",
                        `Est. (${adminCurrency})`,
                        "Dietary",
                        "Message",
                      ],
                      filteredInquiries.map((i) => [
                        i.reference,
                        i.fullName,
                        i.email,
                        i.phone,
                        i.category,
                        i.excursionTitle,
                        i.preferredDate,
                        i.travelers,
                        i.status,
                        i.customTripSpec?.startEndHub || "",
                        i.customTripSpec?.regions?.join(", ") || "",
                        i.customTripSpec?.pace || "",
                        i.customTripSpec?.accommodation || "",
                        i.customTripSpec
                          ? `${fmtMoney(i.customTripSpec.estimatedMinEur)}–${fmtMoney(i.customTripSpec.estimatedMaxEur)}`
                          : "",
                        i.customTripSpec?.dietaryNotes || "",
                        i.message,
                      ])
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-sand bg-white px-4 py-2 text-xs font-semibold text-forest transition hover:border-forest"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export Excel
                </button>
              </div>

              <div className="space-y-4">
                {filteredInquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="rounded-2xl border border-sand bg-white p-6 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="rounded-lg bg-forest px-2.5 py-1 text-xs font-semibold tracking-wider text-gold">
                            {inq.reference}
                          </span>
                          <h3 className="font-serif text-xl font-semibold text-forest">
                            {inq.fullName}
                          </h3>
                          <span
                            className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium capitalize ${badgeStyle(
                              inq.status
                            )}`}
                          >
                            {inq.status}
                          </span>
                          {inq.customTripSpec && (
                            <button
                              type="button"
                              onClick={() =>
                                setCollapsedSpecIds((prev) => ({
                                  ...prev,
                                  [inq.id]: !prev[inq.id],
                                }))
                              }
                              className="inline-flex items-center gap-1 rounded-full border border-gold/60 bg-forest/10 px-2.5 py-0.5 text-[11px] font-semibold text-forest transition hover:bg-forest hover:text-gold"
                            >
                              <Sparkles className="h-3 w-3 text-gold-dark" />
                              Custom Trip Specs
                              {collapsedSpecIds[inq.id] ? (
                                <ChevronDown className="h-3 w-3" />
                              ) : (
                                <ChevronUp className="h-3 w-3" />
                              )}
                            </button>
                          )}
                        </div>
                        <p className="mt-1.5 text-xs text-muted">
                          {inq.email} {inq.phone ? `· ${inq.phone}` : ""} ·{" "}
                          {inq.travelers} travelers · Date:{" "}
                          {inq.preferredDate || "Flexible"}
                        </p>
                        <p className="mt-2 text-sm font-medium text-forest">
                          {inq.excursionTitle || inq.category}
                        </p>
                        {inq.customTripSpec && !collapsedSpecIds[inq.id] && (
                          <div className="mt-3 rounded-2xl border border-gold/40 bg-forest/5 p-4 text-xs text-forest">
                            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sand pb-2.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-[0.14em] text-gold-dark">
                                  <Sparkles className="h-3.5 w-3.5" />
                                  Custom Trip Specs
                                </span>
                                {(inq.preferredContactMethod ||
                                  inq.customTripSpec.preferredContactMethod) && (
                                  <span className="rounded-full border border-sand bg-white px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-forest">
                                    Prefers:{" "}
                                    {(inq.preferredContactMethod ||
                                      inq.customTripSpec.preferredContactMethod) ===
                                    "email"
                                      ? "Email"
                                      : (inq.preferredContactMethod ||
                                            inq.customTripSpec
                                              .preferredContactMethod) ===
                                          "whatsapp"
                                        ? "WhatsApp"
                                        : "Email & WhatsApp"}
                                  </span>
                                )}
                              </div>
                              <div className="flex flex-wrap items-center gap-2">
                                <a
                                  href={`/api/custom-trip/pdf?ref=${encodeURIComponent(
                                    inq.reference
                                  )}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full border border-gold/60 bg-white px-3 py-1 text-[11px] font-semibold text-forest transition hover:bg-forest hover:text-gold"
                                >
                                  <Download className="h-3 w-3 text-gold-dark" />
                                  Proposal PDF
                                </a>
                                <span className="rounded-full bg-forest px-3 py-1 font-mono text-[11px] font-bold text-gold">
                                  Est.{" "}
                                  {fmtMoney(inq.customTripSpec.estimatedMinEur)}
                                  –
                                  {fmtMoney(inq.customTripSpec.estimatedMaxEur)}
                                  {adminCurrency !== "EUR"
                                    ? ` (€${Math.round(inq.customTripSpec.estimatedMinEur)}–€${Math.round(inq.customTripSpec.estimatedMaxEur)})`
                                    : ""}
                                </span>
                              </div>
                            </div>

                            <div className="mt-3 grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
                              <div>
                                <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted">
                                  Start / End Hub
                                </span>
                                <span className="font-semibold text-forest">
                                  {inq.customTripSpec.startEndHub || "Marrakech"}
                                </span>
                              </div>
                              <div>
                                <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted">
                                  Duration
                                </span>
                                <span className="font-semibold text-forest">
                                  {inq.customTripSpec.durationDays} days
                                  {inq.customTripSpec.durationAdvisory
                                    ? ` · ${inq.customTripSpec.durationAdvisory}`
                                    : ""}
                                </span>
                              </div>
                              <div>
                                <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted">
                                  Group Breakdown
                                </span>
                                <span className="font-semibold text-forest">
                                  {inq.customTripSpec.adults} adults
                                  {inq.customTripSpec.children > 0
                                    ? `, ${inq.customTripSpec.children} children`
                                    : ""}
                                </span>
                              </div>
                              <div>
                                <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted">
                                  Timing &amp; Flexibility
                                </span>
                                <span className="font-medium text-forest">
                                  {inq.customTripSpec.travelMonth || "Flexible"}
                                  {inq.customTripSpec.dateFlexibility
                                    ? ` (${inq.customTripSpec.dateFlexibility})`
                                    : ""}
                                </span>
                              </div>
                              <div>
                                <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted">
                                  Pace / Activity
                                </span>
                                <span className="font-medium text-forest">
                                  {inq.customTripSpec.pace}
                                </span>
                              </div>
                              <div>
                                <span className="block text-[10px] font-semibold uppercase tracking-wider text-muted">
                                  Accommodation Style
                                </span>
                                <span className="font-medium text-forest">
                                  {inq.customTripSpec.accommodation}
                                </span>
                              </div>
                            </div>

                            <div className="mt-3 flex flex-wrap items-center gap-1.5">
                              <span className="text-[10px] font-semibold uppercase tracking-wider text-muted mr-1">
                                Zones:
                              </span>
                              {inq.customTripSpec.regions.map((zone) => (
                                <span
                                  key={zone}
                                  className="rounded-full border border-sand bg-white px-2.5 py-0.5 text-[11px] font-medium text-forest"
                                >
                                  {zone}
                                </span>
                              ))}
                            </div>

                            {inq.customTripSpec.dietaryNotes && (
                              <p className="mt-2.5 border-t border-sand pt-2 text-xs text-forest/90">
                                <strong className="text-forest">Dietary:</strong>{" "}
                                {inq.customTripSpec.dietaryNotes}
                              </p>
                            )}
                          </div>
                        )}
                        {inq.message && (
                          <p className="mt-2 rounded-xl bg-sand-soft/70 p-3 text-sm text-forest/90">
                            {inq.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          aria-label="Update status"
                          value={inq.status}
                          onChange={(e) =>
                            handleInquiryStatus(
                              inq.id,
                              e.target.value as InquiryStatus
                            )
                          }
                          className="rounded-xl border border-sand bg-sand-soft/40 px-3 py-2 text-xs font-medium text-forest focus:border-forest focus:outline-none"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="archived">Archived</option>
                        </select>

                        {inq.phone && (
                          <a
                            href={getDirectWhatsAppUrl(
                              inq.phone,
                              [
                                `Salam ${inq.fullName}! This is Zaki Tours & Adventures following up on your inquiry (${inq.reference}) for ${
                                  inq.excursionTitle || inq.category
                                }.`,
                                inq.customTripSpec && typeof window !== "undefined"
                                  ? `Here is your Custom Trip Proposal PDF: ${window.location.origin}/api/custom-trip/pdf?ref=${encodeURIComponent(
                                      inq.reference
                                    )}`
                                  : "",
                              ]
                                .filter(Boolean)
                                .join("\n\n")
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-xl border border-sand bg-white px-3 py-2 text-xs font-semibold text-forest transition hover:border-forest"
                          >
                            <MessageCircle className="h-3.5 w-3.5 text-gold-dark" />
                            WhatsApp Client
                          </a>
                        )}

                        {!inq.bookingCode && (
                          <button
                            type="button"
                            onClick={() => convertInquiryToBooking(inq)}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-forest px-3.5 py-2 text-xs font-semibold text-gold transition hover:bg-forest-deep"
                          >
                            <Check className="h-3.5 w-3.5" />
                            Convert to Booking
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => handleDeleteInquiry(inq.id)}
                          className="rounded-xl border border-red-100 p-2 text-red-600 transition hover:bg-red-50"
                          aria-label="Delete inquiry"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
                {filteredInquiries.length === 0 && (
                  <p className="rounded-2xl border border-sand bg-white py-12 text-center text-sm text-muted">
                    No inquiries match this filter.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* BOOKINGS TAB */}
          {activeTab === "bookings" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowBookingForm((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold transition hover:bg-forest-deep"
                >
                  <Plus className="h-4 w-4" />
                  New Confirmed Booking
                </button>
                <button
                  type="button"
                  onClick={() =>
                    exportToExcelCsv(
                      "zaki-bookings.csv",
                      [
                        "Code",
                        "PIN",
                        "Traveler",
                        "Excursion",
                        "Start Date",
                        "Travelers",
                        "Guide",
                        `Total (${adminCurrency})`,
                        `Deposit (${adminCurrency})`,
                        `Spent (${adminCurrency})`,
                        `Net (${adminCurrency})`,
                        "Status",
                      ],
                      bookings.map((b) => [
                        b.code,
                        b.pin,
                        b.travelerName,
                        b.excursionTitle,
                        b.startDate,
                        b.travelers,
                        b.assignedGuide,
                        fromEur(b.totalEur, adminCurrency, rates),
                        fromEur(b.depositEur, adminCurrency, rates),
                        fromEur(b.spentEur || 0, adminCurrency, rates),
                        fromEur(b.totalEur - (b.spentEur || 0), adminCurrency, rates),
                        b.status,
                      ])
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-sand bg-white px-4 py-2 text-xs font-semibold text-forest transition hover:border-forest"
                >
                  <Download className="h-3.5 w-3.5" />
                  Export Excel
                </button>
              </div>

              {showBookingForm && (
                <form
                  onSubmit={handleCreateBooking}
                  className="rounded-2xl border border-gold/40 bg-white p-6 shadow-md space-y-4"
                >
                  <h2 className="font-serif text-2xl font-medium text-forest">
                    Create Confirmed Trip Booking
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <input
                      required
                      placeholder="Traveler Name *"
                      value={bookingDraft.travelerName}
                      onChange={(e) =>
                        setBookingDraft((d) => ({
                          ...d,
                          travelerName: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      placeholder="Email"
                      value={bookingDraft.email}
                      onChange={(e) =>
                        setBookingDraft((d) => ({ ...d, email: e.target.value }))
                      }
                      className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      placeholder="Phone / WhatsApp"
                      value={bookingDraft.phone}
                      onChange={(e) =>
                        setBookingDraft((d) => ({ ...d, phone: e.target.value }))
                      }
                      className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      required
                      placeholder="Excursion / Circuit Title *"
                      value={bookingDraft.excursionTitle}
                      onChange={(e) =>
                        setBookingDraft((d) => ({
                          ...d,
                          excursionTitle: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm sm:col-span-2"
                    />
                    <input
                      placeholder="Assigned Guide / Driver"
                      value={bookingDraft.assignedGuide}
                      onChange={(e) =>
                        setBookingDraft((d) => ({
                          ...d,
                          assignedGuide: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="date"
                      value={bookingDraft.startDate}
                      onChange={(e) =>
                        setBookingDraft((d) => ({
                          ...d,
                          startDate: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="number"
                      min="1"
                      placeholder="Travelers"
                      value={bookingDraft.travelers}
                      onChange={(e) =>
                        setBookingDraft((d) => ({
                          ...d,
                          travelers: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="number"
                        min="0"
                        placeholder={`Total (${currencyUnit})`}
                        value={bookingDraft.totalEur}
                        onChange={(e) =>
                          setBookingDraft((d) => ({
                            ...d,
                            totalEur: e.target.value,
                          }))
                        }
                        className="rounded-xl border border-sand bg-sand-soft/40 px-3 py-2.5 text-sm"
                      />
                      <input
                        type="number"
                        min="0"
                        placeholder={`Deposit (${currencyUnit})`}
                        value={bookingDraft.depositEur}
                        onChange={(e) =>
                          setBookingDraft((d) => ({
                            ...d,
                            depositEur: e.target.value,
                          }))
                        }
                        className="rounded-xl border border-sand bg-sand-soft/40 px-3 py-2.5 text-sm"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowBookingForm(false)}
                      className="rounded-xl border border-sand px-4 py-2 text-xs font-semibold text-forest"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-forest px-5 py-2 text-xs font-semibold uppercase tracking-wider text-gold"
                    >
                      Save Booking
                    </button>
                  </div>
                </form>
              )}

              <div className="overflow-x-auto rounded-2xl border border-sand bg-white">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-sand bg-sand-soft/60 text-[11px] uppercase tracking-wider text-muted">
                    <tr>
                      <th className="px-5 py-3.5">Code &amp; PIN</th>
                      <th className="px-5 py-3.5">Traveler &amp; Tour</th>
                      <th className="px-5 py-3.5">Dates &amp; Guide</th>
                      <th className="px-5 py-3.5">Financials ({currencyUnit})</th>
                      <th className="px-5 py-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-sand-soft">
                    {bookings.map((b) => {
                      const profit = b.totalEur - (b.spentEur || 0);
                      return (
                        <tr key={b.id} className="hover:bg-sand-soft/30">
                          <td className="px-5 py-4 align-top">
                            <p className="font-semibold text-forest">{b.code}</p>
                            {b.pin && (
                              <p className="text-xs text-muted">PIN: {b.pin}</p>
                            )}
                            <div className="mt-2 flex flex-wrap items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => copyBookingPortalLink(b)}
                                className="inline-flex items-center gap-1 rounded-lg border border-gold/50 bg-sand-soft px-2.5 py-1 text-[11px] font-semibold text-forest transition hover:bg-forest hover:text-gold"
                                title="Copy Client Portal Link & PIN"
                              >
                                <Copy className="h-3 w-3" />
                                Copy Portal Link
                              </button>
                              <Link
                                href={`/en/booking/${encodeURIComponent(b.code)}`}
                                target="_blank"
                                className="inline-flex items-center gap-1 rounded-lg border border-sand px-2 py-1 text-[11px] font-medium text-muted transition hover:border-forest hover:text-forest"
                                title="Open Client Portal"
                              >
                                <Link2 className="h-3 w-3" />
                              </Link>
                            </div>
                          </td>
                          <td className="px-5 py-4 align-top">
                            <p className="font-semibold text-forest">
                              {b.travelerName} ({b.travelers} pax)
                            </p>
                            <p className="text-xs text-muted">
                              {b.excursionTitle}
                            </p>
                          </td>
                          <td className="px-5 py-4 align-top text-xs text-muted">
                            <p className="font-medium text-forest">
                              {b.startDate || "TBD"}
                            </p>
                            <p>Guide: {b.assignedGuide || "Unassigned"}</p>
                          </td>
                          <td className="px-5 py-4 align-top text-xs">
                            <p className="font-semibold text-forest">
                              Total: {fmtMoney(b.totalEur)} (Dep:{" "}
                              {fmtMoney(b.depositEur || 0)})
                            </p>
                            <p className="text-muted">
                              Spent: {fmtMoney(b.spentEur || 0)} ·{" "}
                              <span className="font-semibold text-emerald-700">
                                Net: {fmtMoney(profit)}
                              </span>
                            </p>
                            {adminCurrency !== "EUR" && (
                              <p className="mt-0.5 text-[10px] text-muted/80">
                                Base: €{b.totalEur} · Net €{profit}
                              </p>
                            )}
                          </td>
                          <td className="px-5 py-4 align-top">
                            <select
                              aria-label="Booking status"
                              value={b.status}
                              onChange={(e) =>
                                handleBookingStatus(
                                  b.id,
                                  e.target.value as BookingStatus
                                )
                              }
                              className={`rounded-full border px-3 py-1 text-xs font-medium ${badgeStyle(
                                b.status
                              )}`}
                            >
                              <option value="confirmed">Confirmed</option>
                              <option value="in_progress">In Progress</option>
                              <option value="completed">Completed</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* EXCURSIONS CATALOG TAB */}
          {activeTab === "excursions" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-muted">
                  Manage live excursions &amp; prices ({adminCurrency}) synced directly with the public website.
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="inline-flex items-center gap-1 rounded-xl border border-gold/50 bg-sand-soft/70 px-2.5 py-1.5">
                    <Download className="h-3.5 w-3.5 text-gold-dark" />
                    <span className="mr-1 text-[11px] font-semibold uppercase tracking-wider text-forest">
                      PDF Catalog:
                    </span>
                    {(["en", "fr", "de", "es", "zh"] as const).map((lang) => (
                      <a
                        key={lang}
                        href={`/${lang}/catalog`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-white px-2 py-1 text-[10px] font-bold uppercase text-forest transition hover:bg-forest hover:text-gold"
                        title={`Open ${lang.toUpperCase()} printable PDF catalog`}
                      >
                        {lang}
                      </a>
                    ))}
                  </div>
                  <button
                    type="button"
                    disabled={seedingCatalog}
                    onClick={handleSeedExcursions}
                    className="inline-flex items-center gap-2 rounded-xl border border-sand bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-forest transition hover:border-forest disabled:opacity-60"
                  >
                    <Database className="h-4 w-4 text-gold-dark" />
                    {seedingCatalog ? "Syncing..." : "Import Starter Tours"}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      showExcursionForm
                        ? (setShowExcursionForm(false), setEditingExcursionId(null))
                        : openNewExcursionForm()
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-gold"
                  >
                    <Plus className="h-4 w-4" />
                    Add Excursion
                  </button>
                </div>
              </div>

              {showExcursionForm && (
                <form
                  onSubmit={handleCreateExcursion}
                  className="space-y-4 rounded-2xl border border-gold/40 bg-white p-6 shadow-md"
                >
                  <h2 className="font-serif text-2xl font-medium text-forest">
                    {editingExcursionId
                      ? "Edit Excursion"
                      : "New Excursion or Private Tour"}
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      required
                      placeholder="Excursion Title *"
                      value={excursionDraft.title}
                      onChange={(e) =>
                        setExcursionDraft((d) => ({ ...d, title: e.target.value }))
                      }
                      className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                    />
                    <select
                      value={excursionDraft.category}
                      onChange={(e) =>
                        setExcursionDraft((d) => ({
                          ...d,
                          category: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                    >
                      {CATEGORY_OPTIONS.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.label}
                        </option>
                      ))}
                    </select>
                    <input
                      placeholder="Duration (e.g. 1 Full Day)"
                      value={excursionDraft.duration}
                      onChange={(e) =>
                        setExcursionDraft((d) => ({
                          ...d,
                          duration: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      placeholder="Region / Location"
                      value={excursionDraft.location}
                      onChange={(e) =>
                        setExcursionDraft((d) => ({
                          ...d,
                          location: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                    />
                    <input
                      type="number"
                      min="0"
                      placeholder={`Starting Price (${currencyUnit})`}
                      value={excursionDraft.priceEur}
                      onChange={(e) =>
                        setExcursionDraft((d) => ({
                          ...d,
                          priceEur: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                    />
                    <select
                      aria-label="Difficulty Level"
                      value={excursionDraft.difficultyLevel}
                      onChange={(e) => {
                        const lvl = e.target.value as DifficultyLevel;
                        const labelMap: Record<DifficultyLevel, string> = {
                          easy: "Easy",
                          moderate: "Moderate",
                          challenging: "Challenging",
                          expert: "Expert",
                        };
                        setExcursionDraft((d) => ({
                          ...d,
                          difficultyLevel: lvl,
                          difficulty: labelMap[lvl],
                        }));
                      }}
                      className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                    >
                      {VALID_DIFFICULTY_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          Difficulty: {lvl.charAt(0).toUpperCase() + lvl.slice(1)}
                        </option>
                      ))}
                    </select>
                    <input
                      type="number"
                      min="0"
                      max="4500"
                      placeholder="Max Altitude in meters (e.g. 4068)"
                      value={excursionDraft.maxAltitudeMeters}
                      onChange={(e) =>
                        setExcursionDraft((d) => ({
                          ...d,
                          maxAltitudeMeters: e.target.value,
                        }))
                      }
                      className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-forest">
                      Best Seasons
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {VALID_SEASONS.map((season) => {
                        const active =
                          excursionDraft.bestSeasons.includes(season);
                        return (
                          <button
                            key={season}
                            type="button"
                            onClick={() => toggleDraftSeason(season)}
                            className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold capitalize transition ${
                              active
                                ? "border-forest bg-forest text-gold"
                                : "border-sand bg-sand-soft/40 text-forest hover:border-gold"
                            }`}
                          >
                            {season}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-forest">
                      Cover Photo (Canvas-Compressed Cloudinary Upload)
                    </label>
                    <ImageUploader
                      value={excursionDraft.image}
                      onChange={(url) =>
                        setExcursionDraft((d) => ({ ...d, image: url }))
                      }
                      folder="zaki-tours/excursions"
                      getAuthToken={getAuthToken}
                      demoMode={demoMode}
                    />
                  </div>

                  {/* Multi-Photo Trip Gallery (6–7 Photos) */}
                  <div className="rounded-2xl border border-sand bg-sand-soft/35 p-4 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <label className="text-xs font-semibold uppercase tracking-wider text-forest">
                        Trip Gallery Photos ({excursionDraft.galleryImages.length} photos)
                      </label>
                      <span className="text-[11px] text-muted">
                        Recommended: 6–7 photos shown in hero &amp; trip gallery
                      </span>
                    </div>

                    {excursionDraft.galleryImages.length > 0 && (
                      <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-6">
                        {excursionDraft.galleryImages.map((imgUrl, idx) => (
                          <div
                            key={`${imgUrl}-${idx}`}
                            className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-sand bg-forest"
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={imgUrl}
                              alt={`Trip photo ${idx + 1}`}
                              className="h-full w-full object-cover"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setExcursionDraft((d) => ({
                                  ...d,
                                  galleryImages: d.galleryImages.filter(
                                    (_, i) => i !== idx
                                  ),
                                }))
                              }
                              className="absolute right-1 top-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white shadow transition hover:bg-red-700"
                              title="Remove photo"
                              aria-label="Remove photo"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}

                    <ImageUploader
                      value=""
                      onChange={(url) => {
                        const clean = url.trim();
                        if (!clean) return;
                        setExcursionDraft((d) => ({
                          ...d,
                          galleryImages: d.galleryImages.includes(clean)
                            ? d.galleryImages
                            : [...d.galleryImages, clean],
                        }));
                      }}
                      folder="zaki-tours/excursions"
                      getAuthToken={getAuthToken}
                      demoMode={demoMode}
                    />
                  </div>

                  <textarea
                    rows={3}
                    placeholder="Short editorial description..."
                    value={excursionDraft.summary}
                    onChange={(e) =>
                      setExcursionDraft((d) => ({ ...d, summary: e.target.value }))
                    }
                    className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                  />

                  <textarea
                    rows={3}
                    placeholder="Highlights (one per line)"
                    value={excursionDraft.highlights}
                    onChange={(e) =>
                      setExcursionDraft((d) => ({
                        ...d,
                        highlights: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                  />

                  <textarea
                    rows={3}
                    placeholder="Recommended Packing & Gear Checklist (one item per line — leave blank for smart Atlas/Sahara defaults)"
                    value={excursionDraft.gearChecklist}
                    onChange={(e) =>
                      setExcursionDraft((d) => ({
                        ...d,
                        gearChecklist: e.target.value,
                      }))
                    }
                    className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                  />

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setShowExcursionForm(false);
                        setEditingExcursionId(null);
                      }}
                      className="rounded-xl border border-sand px-4 py-2 text-xs font-semibold text-forest"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-xl bg-forest px-5 py-2 text-xs font-semibold uppercase tracking-wider text-gold"
                    >
                      {editingExcursionId ? "Update Excursion" : "Save Excursion"}
                    </button>
                  </div>
                </form>
              )}

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {excursions.map((exc) => (
                  <div
                    key={exc.id}
                    className="flex flex-col overflow-hidden rounded-2xl border border-sand bg-white"
                  >
                    <div className="relative h-40 w-full bg-forest">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={exc.image}
                        alt={exc.title}
                        className="h-full w-full object-cover"
                      />
                      <span className="absolute right-3 bottom-3 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-bold text-forest">
                        {fmtMoney(exc.priceEur)}
                        {adminCurrency !== "EUR" && (
                          <span className="ml-1 font-normal text-muted">
                            (€{exc.priceEur})
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-gold-dark">
                          {exc.categoryLabel} · {exc.duration}
                        </p>
                        <h3 className="mt-1 font-serif text-xl font-medium text-forest">
                          {exc.title}
                        </h3>
                        {exc.location && (
                          <p className="mt-1 text-xs text-muted">{exc.location}</p>
                        )}
                      </div>

                      <div className="mt-4 space-y-3 border-t border-sand-soft pt-3 text-xs">
                        <div className="flex items-center justify-between">
                          <label className="inline-flex items-center gap-1.5 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={exc.active}
                              onChange={(e) =>
                                handleToggleExcursion(
                                  exc.id,
                                  "active",
                                  e.target.checked
                                )
                              }
                              className="accent-forest"
                            />
                            Published
                          </label>
                          <label className="inline-flex items-center gap-1.5 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={exc.featured}
                              onChange={(e) =>
                                handleToggleExcursion(
                                  exc.id,
                                  "featured",
                                  e.target.checked
                                )
                              }
                              className="accent-forest"
                            />
                            Featured
                          </label>
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => openEditExcursionForm(exc)}
                            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-sand bg-sand-soft/50 px-3 py-1.5 font-semibold text-forest transition hover:border-forest hover:bg-white"
                          >
                            <Pencil className="h-3.5 w-3.5 text-gold-dark" />
                            Edit
                          </button>
                          <Link
                            href={`/en/excursions/${exc.slug}`}
                            target="_blank"
                            className="inline-flex items-center justify-center gap-1 rounded-lg border border-sand px-2.5 py-1.5 font-medium text-muted transition hover:border-forest hover:text-forest"
                            title="View on public site"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                          <button
                            type="button"
                            onClick={() => handleDeleteExcursion(exc)}
                            className="inline-flex items-center justify-center rounded-lg border border-red-200 px-2.5 py-1.5 text-red-600 transition hover:bg-red-50"
                            title="Delete excursion"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TEAM / GUIDES & DRIVERS TAB */}
          {activeTab === "team" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <form
                onSubmit={handleAddTeam}
                className="space-y-4 rounded-2xl border border-sand bg-white p-6 lg:col-span-4 h-fit"
              >
                <h2 className="font-serif text-2xl font-medium text-forest">
                  Add Guide or Driver
                </h2>
                <input
                  required
                  placeholder="Full Name *"
                  value={teamDraft.name}
                  onChange={(e) =>
                    setTeamDraft((d) => ({ ...d, name: e.target.value }))
                  }
                  className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                />
                <input
                  placeholder="Role (Mountain Guide, Driver, Muleteer)"
                  value={teamDraft.role}
                  onChange={(e) =>
                    setTeamDraft((d) => ({ ...d, role: e.target.value }))
                  }
                  className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                />
                <input
                  placeholder="Phone / WhatsApp"
                  value={teamDraft.phone}
                  onChange={(e) =>
                    setTeamDraft((d) => ({ ...d, phone: e.target.value }))
                  }
                  className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                />
                <input
                  placeholder="Languages (e.g. EN, FR, ES, Amazigh)"
                  value={teamDraft.languages}
                  onChange={(e) =>
                    setTeamDraft((d) => ({ ...d, languages: e.target.value }))
                  }
                  className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    placeholder="Region"
                    value={teamDraft.region}
                    onChange={(e) =>
                      setTeamDraft((d) => ({ ...d, region: e.target.value }))
                    }
                    className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="number"
                    min="0"
                    placeholder={`Daily Rate (${currencyUnit})`}
                    value={teamDraft.dailyRateEur}
                    onChange={(e) =>
                      setTeamDraft((d) => ({
                        ...d,
                        dailyRateEur: e.target.value,
                      }))
                    }
                    className="rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-xl bg-forest py-3 text-xs font-semibold uppercase tracking-wider text-gold"
                >
                  Add to Team
                </button>
              </form>

              <div className="space-y-4 lg:col-span-8">
                {team.map((member) => (
                  <div
                    key={member.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-sand bg-white p-5"
                  >
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-forest">
                        {member.name}
                      </h3>
                      <p className="text-xs font-medium text-gold-dark">
                        {member.role} · {member.region}
                      </p>
                      <p className="mt-1 text-xs text-muted">
                        Languages: {member.languages} · {member.phone || "No phone"}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-xl bg-sand-soft px-3 py-1.5 text-xs font-semibold text-forest">
                        {fmtMoney(member.dailyRateEur)}/day
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteTeam(member.id)}
                        className="rounded-xl border border-red-100 p-2 text-red-600 hover:bg-red-50"
                        aria-label="Remove member"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* EXPENSES TAB */}
          {activeTab === "expenses" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <form
                onSubmit={handleAddExpense}
                className="space-y-4 rounded-2xl border border-sand bg-white p-6 lg:col-span-4 h-fit"
              >
                <h2 className="font-serif text-2xl font-medium text-forest">
                  Record Trip Expense
                </h2>
                <input
                  required
                  placeholder="Description (e.g. Merzouga camp, fuel) *"
                  value={expenseDraft.label}
                  onChange={(e) =>
                    setExpenseDraft((d) => ({ ...d, label: e.target.value }))
                  }
                  className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={expenseDraft.category}
                    onChange={(e) =>
                      setExpenseDraft((d) => ({ ...d, category: e.target.value }))
                    }
                    className="rounded-xl border border-sand bg-sand-soft/40 px-3 py-2.5 text-sm"
                  >
                    {EXPENSE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  <input
                    required
                    type="number"
                    min="1"
                    placeholder={`Amount (${currencyUnit}) *`}
                    value={expenseDraft.amountEur}
                    onChange={(e) =>
                      setExpenseDraft((d) => ({
                        ...d,
                        amountEur: e.target.value,
                      }))
                    }
                    className="rounded-xl border border-sand bg-sand-soft/40 px-3 py-2.5 text-sm"
                  />
                </div>
                <select
                  value={expenseDraft.bookingCode}
                  onChange={(e) =>
                    setExpenseDraft((d) => ({
                      ...d,
                      bookingCode: e.target.value,
                    }))
                  }
                  className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                >
                  <option value="">Link to Booking (auto-syncs spend)</option>
                  {bookings.map((b) => (
                    <option key={b.code} value={b.code}>
                      {b.code} — {b.travelerName}
                    </option>
                  ))}
                </select>
                <input
                  type="date"
                  value={expenseDraft.date}
                  onChange={(e) =>
                    setExpenseDraft((d) => ({ ...d, date: e.target.value }))
                  }
                  className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-forest py-3 text-xs font-semibold uppercase tracking-wider text-gold"
                >
                  Save Expense
                </button>
              </form>

              <div className="space-y-4 lg:col-span-8">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-forest">
                    Total Recorded: {fmtMoney(kpis.totalExpenses)}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      exportToExcelCsv(
                        "zaki-expenses.csv",
                        [
                          "Date",
                          "Description",
                          "Category",
                          "Booking",
                          `Amount (${adminCurrency})`,
                        ],
                        expenses.map((e) => [
                          e.date,
                          e.label,
                          e.category,
                          e.bookingCode || "",
                          fromEur(e.amountEur, adminCurrency, rates),
                        ])
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-xl border border-sand bg-white px-4 py-2 text-xs font-semibold text-forest"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Export Excel
                  </button>
                </div>

                <div className="divide-y divide-sand-soft rounded-2xl border border-sand bg-white">
                  {expenses.map((exp) => (
                    <div
                      key={exp.id}
                      className="flex items-center justify-between gap-4 p-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-forest">
                          {exp.label}
                        </p>
                        <p className="text-xs text-muted">
                          {exp.date} · {exp.category}
                          {exp.bookingCode ? ` · Trip ${exp.bookingCode}` : ""}
                        </p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-semibold text-forest">
                          {fmtMoney(exp.amountEur)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleDeleteExpense(exp)}
                          className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                          aria-label="Delete expense"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TESTIMONIALS TAB */}
          {activeTab === "testimonials" && (
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <form
                onSubmit={handleAddReview}
                className="space-y-4 rounded-2xl border border-sand bg-white p-6 lg:col-span-4 h-fit"
              >
                <h2 className="font-serif text-2xl font-medium text-forest">
                  Add Guest Review
                </h2>
                <input
                  required
                  placeholder="Guest Name *"
                  value={reviewDraft.author}
                  onChange={(e) =>
                    setReviewDraft((d) => ({ ...d, author: e.target.value }))
                  }
                  className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                />
                <input
                  placeholder="Country"
                  value={reviewDraft.country}
                  onChange={(e) =>
                    setReviewDraft((d) => ({ ...d, country: e.target.value }))
                  }
                  className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                />
                <input
                  placeholder="Excursion Taken"
                  value={reviewDraft.tourTaken}
                  onChange={(e) =>
                    setReviewDraft((d) => ({ ...d, tourTaken: e.target.value }))
                  }
                  className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                />
                <textarea
                  required
                  rows={4}
                  placeholder="Review text *"
                  value={reviewDraft.quote}
                  onChange={(e) =>
                    setReviewDraft((d) => ({ ...d, quote: e.target.value }))
                  }
                  className="w-full rounded-xl border border-sand bg-sand-soft/40 px-3.5 py-2.5 text-sm"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-forest py-3 text-xs font-semibold uppercase tracking-wider text-gold"
                >
                  Publish Review
                </button>
              </form>

              <div className="space-y-4 lg:col-span-8">
                {testimonials.length === 0 ? (
                  <div className="rounded-2xl border border-sand bg-white p-8 text-center text-sm text-muted">
                    No guest reviews saved in Firestore yet. Reviews submitted on the website will appear here for 1-click approval.
                  </div>
                ) : (
                  testimonials.map((rev) => (
                    <div
                      key={rev.id}
                      className={`rounded-2xl border bg-white p-5 ${
                        rev.published
                          ? "border-sand"
                          : "border-amber-300 bg-amber-50/30"
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <p className="font-serif text-xl font-semibold text-forest">
                              {rev.author}
                            </p>
                            <span className="rounded-full bg-gold/15 px-2.5 py-0.5 text-[11px] font-semibold text-gold-dark">
                              ★ {rev.rating || 5}/5
                            </span>
                            {!rev.published ? (
                              <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
                                Pending Approval
                              </span>
                            ) : (
                              <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800">
                                Live
                              </span>
                            )}
                            {rev.verifiedBookingCode && (
                              <span className="rounded-full bg-forest px-2.5 py-0.5 text-[11px] font-semibold text-gold">
                                Verified · {rev.verifiedBookingCode}
                              </span>
                            )}
                          </div>
                          <p className="mt-1 text-xs text-muted">
                            {rev.country || "Traveler"} · {rev.tourTaken} ·{" "}
                            {rev.dateLabel}
                          </p>
                          <p className="mt-2.5 text-sm leading-relaxed text-forest/90">
                            “{rev.quote}”
                          </p>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-sand bg-white px-3 py-1.5 text-xs font-semibold text-forest">
                            <input
                              type="checkbox"
                              checked={rev.published}
                              onChange={(e) =>
                                handleToggleReview(rev.id, e.target.checked)
                              }
                              className="accent-forest"
                            />
                            {rev.published ? "Live" : "Approve"}
                          </label>
                          <button
                            type="button"
                            onClick={() => handleDeleteReview(rev.id)}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-red-200 text-red-600 transition hover:bg-red-50"
                            title="Delete review"
                            aria-label="Delete review"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {activeTab === "departures" && (
            <AdminDeparturesPanel
              demoMode={demoMode}
              getAuthToken={getAuthToken}
              showNotice={showNotice}
              currency={adminCurrency}
              rates={rates}
            />
          )}

          {activeTab === "gallery" && (
            <AdminGalleryPanel
              demoMode={demoMode}
              getAuthToken={getAuthToken}
              showNotice={showNotice}
            />
          )}
        </main>
      </div>
    </div>
  );
}
