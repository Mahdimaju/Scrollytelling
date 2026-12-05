"use client";

import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { TopAppBar } from "@/components/top-app-bar";
import { useAppUi } from "@/components/theme-provider";
import {
  IconCheck,
  IconClose,
  IconMenu,
  IconPeak,
  IconPlus,
} from "@/components/icons";
import type { CameraSnapshot } from "@/components/three/camera-picker-scene";
import type {
  AltitudeZone,
  Mountain,
  MountainThemeSeed,
  MountainType,
  QuizQuestion,
} from "@/lib/types";

const CameraPickerScene = dynamic(
  () =>
    import("@/components/three/camera-picker-scene").then(
      (m) => m.CameraPickerScene
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-72 items-center justify-center rounded-2xl border border-outline-variant bg-surface-low text-xs font-mono-tabular text-on-surface-variant">
        Memuat pratinjau kamera 3D...
      </div>
    ),
  }
);

type AdminTab = "mountain" | "zones" | "quizzes";

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  initialEmail?: string;
  initialMountains: Mountain[];
}

export function AdminDashboard({
  initialAuthenticated,
  initialEmail,
  initialMountains,
}: AdminDashboardProps) {
  const { theme } = useAppUi();
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [adminEmail, setAdminEmail] = useState(initialEmail ?? "");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);

  const [mountains, setMountains] = useState<Mountain[]>(initialMountains);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMountainId, setSelectedMountainId] = useState<string>(
    initialMountains[0]?.id ?? ""
  );
  const [activeTab, setActiveTab] = useState<AdminTab>("mountain");
  const [mobileRailOpen, setMobileRailOpen] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    kind: "ok" | "error";
    text: string;
  } | null>(null);
  const [busyAction, setBusyAction] = useState(false);

  // Selected mountain editable form state
  const selectedMountain = useMemo(
    () => mountains.find((m) => m.id === selectedMountainId) ?? mountains[0] ?? null,
    [mountains, selectedMountainId]
  );

  const [mForm, setMForm] = useState({
    name: "",
    localTitle: "",
    slug: "",
    island: "",
    province: "",
    elevationMeters: 3000,
    mountainType: "Vulkanik" as MountainType,
    themeSeed: "sunrise" as MountainThemeSeed,
    summary: "",
    preloaderFact: "",
    modelUrl: "",
    isPublished: true,
  });

  // Selected zone editable state
  const [selectedZoneId, setSelectedZoneId] = useState<string>("");
  const selectedZone = useMemo(
    () =>
      selectedMountain?.zones.find((z) => z.id === selectedZoneId) ??
      selectedMountain?.zones[0] ??
      null,
    [selectedMountain, selectedZoneId]
  );

  const [zForm, setZForm] = useState({
    title: "",
    elevationRange: "",
    minMeters: 1000,
    maxMeters: 2000,
    narrative: "",
    geologyNote: "",
    cultureNote: "",
    camPosX: 6,
    camPosY: 3,
    camPosZ: 6,
    camTargetX: 0,
    camTargetY: 1.5,
    camTargetZ: 0,
    fogColor: "#1a2824",
    fogDensity: 0.024,
  });

  // New quiz form state
  const [newQuiz, setNewQuiz] = useState({
    question: "",
    optionA: "",
    optionB: "",
    optionC: "",
    optionD: "",
    correctIndex: 0,
    explanation: "",
  });

  useEffect(() => {
    if (!selectedMountain) return;
    setMForm({
      name: selectedMountain.name,
      localTitle: selectedMountain.localTitle,
      slug: selectedMountain.slug,
      island: selectedMountain.island,
      province: selectedMountain.province,
      elevationMeters: selectedMountain.elevationMeters,
      mountainType: selectedMountain.mountainType,
      themeSeed: selectedMountain.themeSeed,
      summary: selectedMountain.summary,
      preloaderFact: selectedMountain.preloaderFact,
      modelUrl: selectedMountain.modelUrl,
      isPublished: selectedMountain.isPublished,
    });
    setSelectedZoneId(selectedMountain.zones[0]?.id ?? "");
  }, [selectedMountain]);

  useEffect(() => {
    if (!selectedZone) return;
    setZForm({
      title: selectedZone.title,
      elevationRange: selectedZone.elevationRange,
      minMeters: selectedZone.minMeters,
      maxMeters: selectedZone.maxMeters,
      narrative: selectedZone.narrative,
      geologyNote: selectedZone.geologyNote,
      cultureNote: selectedZone.cultureNote,
      camPosX: selectedZone.camPosX,
      camPosY: selectedZone.camPosY,
      camPosZ: selectedZone.camPosZ,
      camTargetX: selectedZone.camTargetX,
      camTargetY: selectedZone.camTargetY,
      camTargetZ: selectedZone.camTargetZ,
      fogColor: selectedZone.fogColor,
      fogDensity: selectedZone.fogDensity,
    });
  }, [selectedZone]);

  useEffect(() => {
    if (!mobileRailOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileRailOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileRailOpen]);

  const reloadMountains = async () => {
    const res = await fetch("/api/admin/mountains", { cache: "no-store" });
    if (!res.ok) throw new Error("Gagal menyegarkan data gunung.");
    const data = (await res.json()) as { mountains: Mountain[] };
    setMountains(data.mountains);
    return data.mountains;
  };

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoginError("");
    if (!loginEmail.trim() || !loginPassword) {
      setLoginError("Masukkan email dan kata sandi admin.");
      return;
    }

    setLoginBusy(true);
    try {
      const res = await fetch("/api/admin/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: loginEmail, password: loginPassword }),
      });
      const data = (await res.json()) as {
        authenticated?: boolean;
        email?: string;
        error?: string;
      };
      if (!res.ok || !data.authenticated) {
        setLoginError(data.error ?? "Gagal masuk ke Admin CMS.");
        return;
      }
      setAuthenticated(true);
      setAdminEmail(data.email ?? loginEmail);
      const list = await reloadMountains();
      if (list[0]) setSelectedMountainId(list[0].id);
    } catch {
      setLoginError("Koneksi ke server autentikasi gagal. Coba lagi.");
    } finally {
      setLoginBusy(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/auth", { method: "DELETE" });
    setAuthenticated(false);
    setAdminEmail("");
    setLoginPassword("");
  };

  const handleSaveMountain = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedMountain) return;
    setBusyAction(true);
    setStatusMessage(null);
    try {
      const res = await fetch(`/api/admin/mountains/${selectedMountain.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(mForm),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Gagal menyimpan perubahan.");
      await reloadMountains();
      setStatusMessage({
        kind: "ok",
        text: `Perubahan data ${mForm.name} berhasil disimpan ke penyimpanan lokal.`,
      });
    } catch (err) {
      setStatusMessage({
        kind: "error",
        text: err instanceof Error ? err.message : "Gagal menyimpan gunung.",
      });
    } finally {
      setBusyAction(false);
    }
  };

  const handleUploadAsset = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setBusyAction(true);
    setStatusMessage(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Gagal mengunggah berkas.");
      }
      setMForm((prev) => ({ ...prev, modelUrl: data.url! }));
      setStatusMessage({
        kind: "ok",
        text: `Berkas terunggah ke ${data.url}. Klik Simpan Data Gunung untuk menerapkan.`,
      });
    } catch (err) {
      setStatusMessage({
        kind: "error",
        text: err instanceof Error ? err.message : "Gagal mengunggah berkas.",
      });
    } finally {
      setBusyAction(false);
      event.target.value = "";
    }
  };

  const handleCreateMountain = async () => {
    setBusyAction(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/mountains", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: `Puncak Baru ${mountains.length + 1}`,
          slug: `puncak-baru-${Date.now().toString().slice(-4)}`,
          island: "Nusantara",
          province: "Indonesia",
          elevationMeters: 3100,
          mountainType: "Vulkanik",
          summary: "Deskripsi singkat gunung ekspedisi baru.",
          isPublished: false,
        }),
      });
      const data = (await res.json()) as { mountain?: Mountain; error?: string };
      if (!res.ok || !data.mountain) {
        throw new Error(data.error ?? "Gagal membuat gunung baru.");
      }
      await reloadMountains();
      setSelectedMountainId(data.mountain.id);
      setActiveTab("mountain");
      setMobileRailOpen(false);
      setStatusMessage({
        kind: "ok",
        text: `Draf "${data.mountain.name}" dibuat. Lengkapi rinciannya lalu publikasikan.`,
      });
    } catch (err) {
      setStatusMessage({
        kind: "error",
        text: err instanceof Error ? err.message : "Gagal menambah gunung.",
      });
    } finally {
      setBusyAction(false);
    }
  };

  const handleSaveZone = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedZone) return;
    setBusyAction(true);
    setStatusMessage(null);
    try {
      const res = await fetch(`/api/admin/zones/${selectedZone.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(zForm),
      });
      const data = (await res.json()) as { error?: string };
      if (!res.ok) throw new Error(data.error ?? "Gagal menyimpan zona.");
      await reloadMountains();
      setStatusMessage({
        kind: "ok",
        text: `Zona "${zForm.title}" dan koordinat kamera 3D berhasil diperbarui.`,
      });
    } catch (err) {
      setStatusMessage({
        kind: "error",
        text: err instanceof Error ? err.message : "Gagal menyimpan zona.",
      });
    } finally {
      setBusyAction(false);
    }
  };

  const handleAddZone = async () => {
    if (!selectedMountain) return;
    setBusyAction(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/zones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mountainId: selectedMountain.id,
          title: `Zona Elevasi Baru ${selectedMountain.zones.length + 1}`,
          elevationRange: "2.000 - 2.600 mdpl",
          minMeters: 2000,
          maxMeters: 2600,
          narrative: "Narasi zona ekosistem baru.",
        }),
      });
      const data = (await res.json()) as { zone?: AltitudeZone; error?: string };
      if (!res.ok || !data.zone) {
        throw new Error(data.error ?? "Gagal menambah zona.");
      }
      await reloadMountains();
      setSelectedZoneId(data.zone.id);
      setStatusMessage({
        kind: "ok",
        text: `Zona "${data.zone.title}" berhasil ditambahkan.`,
      });
    } catch (err) {
      setStatusMessage({
        kind: "error",
        text: err instanceof Error ? err.message : "Gagal menambah zona.",
      });
    } finally {
      setBusyAction(false);
    }
  };

  const handleDeleteZone = async (zoneId: string) => {
    setBusyAction(true);
    setStatusMessage(null);
    try {
      const res = await fetch(`/api/admin/zones/${zoneId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Gagal menghapus zona.");
      await reloadMountains();
      setStatusMessage({ kind: "ok", text: "Zona elevasi telah dihapus." });
    } catch (err) {
      setStatusMessage({
        kind: "error",
        text: err instanceof Error ? err.message : "Gagal menghapus zona.",
      });
    } finally {
      setBusyAction(false);
    }
  };

  const handleAddQuiz = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedMountain) return;
    const options = [
      newQuiz.optionA,
      newQuiz.optionB,
      newQuiz.optionC,
      newQuiz.optionD,
    ]
      .map((s) => s.trim())
      .filter(Boolean);
    if (!newQuiz.question.trim() || options.length < 2) {
      setStatusMessage({
        kind: "error",
        text: "Isi pertanyaan dan minimal dua pilihan jawaban.",
      });
      return;
    }

    setBusyAction(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/quizzes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mountainId: selectedMountain.id,
          question: newQuiz.question,
          options,
          correctIndex: newQuiz.correctIndex,
          explanation: newQuiz.explanation,
        }),
      });
      const data = (await res.json()) as { quiz?: QuizQuestion; error?: string };
      if (!res.ok) throw new Error(data.error ?? "Gagal menambah soal.");
      await reloadMountains();
      setNewQuiz({
        question: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        correctIndex: 0,
        explanation: "",
      });
      setStatusMessage({ kind: "ok", text: "Soal kuis baru berhasil ditambahkan." });
    } catch (err) {
      setStatusMessage({
        kind: "error",
        text: err instanceof Error ? err.message : "Gagal menambah soal.",
      });
    } finally {
      setBusyAction(false);
    }
  };

  const handleDeleteQuiz = async (quizId: string) => {
    setBusyAction(true);
    setStatusMessage(null);
    try {
      const res = await fetch(`/api/admin/quizzes/${quizId}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Gagal menghapus soal.");
      await reloadMountains();
      setStatusMessage({ kind: "ok", text: "Soal kuis telah dihapus." });
    } catch (err) {
      setStatusMessage({
        kind: "error",
        text: err instanceof Error ? err.message : "Gagal menghapus soal.",
      });
    } finally {
      setBusyAction(false);
    }
  };

  const handleResetSeed = async () => {
    setBusyAction(true);
    setStatusMessage(null);
    try {
      const res = await fetch("/api/admin/mountains", { method: "PUT" });
      if (!res.ok) throw new Error("Gagal memulihkan data bawaan.");
      const data = (await res.json()) as { mountains: Mountain[] };
      setMountains(data.mountains);
      if (data.mountains[0]) setSelectedMountainId(data.mountains[0].id);
      setStatusMessage({
        kind: "ok",
        text: "Seluruh data 7 Summits berhasil dipulihkan ke data bawaan.",
      });
    } catch (err) {
      setStatusMessage({
        kind: "error",
        text: err instanceof Error ? err.message : "Gagal memulihkan data.",
      });
    } finally {
      setBusyAction(false);
    }
  };

  const filteredMountains = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return mountains;
    return mountains.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.island.toLowerCase().includes(q) ||
        m.slug.toLowerCase().includes(q)
    );
  }, [mountains, searchQuery]);

  const initialCamera: CameraSnapshot = useMemo(
    () => ({
      camPosX: zForm.camPosX,
      camPosY: zForm.camPosY,
      camPosZ: zForm.camPosZ,
      camTargetX: zForm.camTargetX,
      camTargetY: zForm.camTargetY,
      camTargetZ: zForm.camTargetZ,
    }),
    // Only reset 3D picker viewpoint when switching zone or mountain.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedZone?.id, selectedMountain?.id]
  );

  if (!authenticated) {
    return (
      <div className="min-h-[100dvh] bg-surface text-on-surface">
        <TopAppBar subtitle="Admin CMS" />
        <main
          id="konten-utama"
          className="mx-auto flex min-h-[100dvh] max-w-md flex-col justify-center px-4 pt-24 pb-12"
        >
          <section className="rounded-[28px] border border-outline-variant bg-surface-container p-6 sm:p-8">
            <p className="font-mono-tabular text-xs uppercase tracking-[0.08em] text-primary">
              Panel Pengelola Konten
            </p>
            <h1 className="mt-2 font-display text-4xl text-on-surface">
              Masuk Admin CMS
            </h1>
            <p className="mt-2 text-sm text-on-surface-variant">
              Kelola data 7 gunung, susun zona elevasi beserta koordinat kamera 3D, dan perbarui soal kuis.
            </p>

            <form onSubmit={handleLogin} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-email"
                  className="block text-xs font-medium text-on-surface-variant"
                >
                  Email Admin
                </label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="admin@atapnusantara.id"
                  className="mt-1.5 min-h-[48px] w-full rounded-xl border border-outline bg-surface-low px-3.5 text-sm text-on-surface"
                />
              </div>

              <div>
                <label
                  htmlFor="admin-password"
                  className="block text-xs font-medium text-on-surface-variant"
                >
                  Kata Sandi
                </label>
                <input
                  id="admin-password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="mt-1.5 min-h-[48px] w-full rounded-xl border border-outline bg-surface-low px-3.5 text-sm text-on-surface"
                />
              </div>

              {loginError ? (
                <p
                  role="alert"
                  className="rounded-xl px-3.5 py-2.5 text-xs font-medium"
                  style={{
                    backgroundColor: "var(--md-caldera-bg)",
                    color: "var(--md-caldera-fg)",
                  }}
                >
                  {loginError}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={loginBusy}
                className="m3-interactive min-h-[48px] w-full rounded-full bg-primary text-sm font-semibold text-on-primary"
              >
                {loginBusy ? "Memeriksa sesi..." : "Masuk ke Dashboard"}
              </button>
            </form>

            <div className="mt-6 rounded-2xl border border-outline-variant bg-surface-low p-3.5 text-xs text-on-surface-variant">
              <p className="font-semibold text-on-surface">
                Kredensial Pengembangan Lokal
              </p>
              <p className="mt-1 font-mono-tabular">
                Email: admin@atapnusantara.id
              </p>
              <p className="font-mono-tabular">Sandi: nusantara2026</p>
            </div>
          </section>
        </main>
      </div>
    );
  }

  const railContent = (
    <div className="flex h-full flex-col gap-4">
      <div>
        <label
          htmlFor="cari-gunung-admin"
          className="block font-mono-tabular text-[11px] uppercase tracking-[0.08em] text-on-surface-variant"
        >
          Daftar Gunung ({mountains.length})
        </label>
        <input
          id="cari-gunung-admin"
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari nama atau pulau..."
          className="mt-2 min-h-[44px] w-full rounded-xl border border-outline bg-surface-low px-3 text-sm text-on-surface"
        />
      </div>

      <div className="flex flex-1 flex-col gap-1.5 overflow-y-auto">
        {filteredMountains.length === 0 ? (
          <div className="rounded-2xl border border-outline-variant bg-surface-low p-4 text-xs text-on-surface-variant">
            <p>Tidak ada gunung yang cocok dengan pencarian.</p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="m3-interactive mt-2 inline-flex min-h-[36px] items-center rounded-full bg-surface-high px-3 font-medium text-on-surface"
            >
              Reset pencarian
            </button>
          </div>
        ) : (
          filteredMountains.map((m) => {
            const active = selectedMountain?.id === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setSelectedMountainId(m.id);
                  setMobileRailOpen(false);
                }}
                aria-current={active ? "true" : undefined}
                className={`m3-interactive flex min-h-[54px] items-center justify-between gap-2 rounded-2xl px-3.5 py-2 text-left ${
                  active
                    ? "bg-primary-container text-on-primary-container font-semibold"
                    : "bg-surface-low text-on-surface"
                }`}
              >
                <div className="min-w-0">
                  <span className="block truncate text-sm">{m.name}</span>
                  <span className="block font-mono-tabular text-[11px] opacity-80">
                    {m.island} · {m.elevationMeters.toLocaleString("id-ID")}m
                  </span>
                </div>
                <span
                  title={m.isPublished ? "Terbit" : "Draf"}
                  aria-label={m.isPublished ? "Status terbit" : "Status draf"}
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{
                    backgroundColor: m.isPublished
                      ? "var(--md-moss-solid)"
                      : "var(--md-caldera-solid)",
                  }}
                />
              </button>
            );
          })
        )}
      </div>

      <div className="space-y-2 border-t border-outline-variant pt-3">
        <button
          type="button"
          disabled={busyAction}
          onClick={handleCreateMountain}
          className="m3-interactive flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-primary text-xs font-semibold text-on-primary"
        >
          <IconPlus size={16} />
          <span>Tambah Gunung Baru</span>
        </button>
        <button
          type="button"
          disabled={busyAction}
          onClick={handleResetSeed}
          className="m3-interactive flex min-h-[44px] w-full items-center justify-center rounded-full border border-outline-variant bg-surface-high text-xs font-medium text-on-surface"
        >
          Pulihkan Data Bawaan
        </button>
      </div>
    </div>
  );

  return (
    <div
      data-seed={selectedMountain?.themeSeed ?? "sunrise"}
      className="min-h-[100dvh] bg-surface text-on-surface"
    >
      <TopAppBar subtitle="Admin CMS" />

      <main
        id="konten-utama"
        className="mx-auto grid max-w-[1440px] grid-cols-1 gap-6 px-4 pt-22 pb-12 md:px-6 lg:grid-cols-12"
      >
        {/* Desktop Material 3 Navigation Rail */}
        <aside
          aria-label="Navigasi daftar gunung Admin"
          className="hidden lg:col-span-3 lg:block"
        >
          <div className="sticky top-22 rounded-[24px] border border-outline-variant bg-surface-container p-4">
            {railContent}
          </div>
        </aside>

        {/* Main Editor Workspace */}
        <section className="lg:col-span-9 space-y-5">
          {/* Header & Mobile Mountain Picker Trigger */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[24px] border border-outline-variant bg-surface-container p-5">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileRailOpen(true)}
                aria-expanded={mobileRailOpen}
                aria-controls="drawer-gunung-admin"
                className="m3-interactive inline-flex h-11 items-center gap-2 rounded-full border border-outline-variant bg-surface-high px-4 text-xs font-semibold text-on-surface lg:hidden"
              >
                <IconMenu size={16} />
                <span>Daftar Gunung</span>
              </button>
              <div>
                <p className="font-mono-tabular text-xs uppercase tracking-[0.08em] text-on-surface-variant">
                  Admin CMS · {adminEmail}
                </p>
                <h1 className="mt-0.5 font-display text-3xl text-on-surface sm:text-4xl">
                  {selectedMountain?.name ?? "Pilih Gunung"}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {selectedMountain ? (
                <Link
                  href={`/gunung/${selectedMountain.slug}`}
                  className="m3-interactive inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-outline-variant bg-surface-high px-4 text-xs font-semibold text-on-surface"
                >
                  <IconPeak size={16} />
                  <span>Pratinjau Halaman 3D</span>
                </Link>
              ) : null}

              <button
                type="button"
                onClick={handleLogout}
                className="m3-interactive inline-flex min-h-[44px] items-center rounded-full border border-outline-variant bg-surface-low px-4 text-xs font-medium text-on-surface"
              >
                Keluar
              </button>
            </div>
          </div>

          {statusMessage ? (
            <div
              role={statusMessage.kind === "error" ? "alert" : "status"}
              aria-live="polite"
              className="flex items-center justify-between gap-3 rounded-2xl px-4 py-3 text-sm font-medium"
              style={
                statusMessage.kind === "ok"
                  ? {
                      backgroundColor: "var(--md-moss-bg)",
                      color: "var(--md-moss-fg)",
                    }
                  : {
                      backgroundColor: "var(--md-caldera-bg)",
                      color: "var(--md-caldera-fg)",
                    }
              }
            >
              <span className="flex items-center gap-2">
                {statusMessage.kind === "ok" ? (
                  <IconCheck size={18} />
                ) : (
                  <IconClose size={18} />
                )}
                <span>{statusMessage.text}</span>
              </span>
              <button
                type="button"
                onClick={() => setStatusMessage(null)}
                aria-label="Tutup pesan status"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full"
              >
                <IconClose size={16} />
              </button>
            </div>
          ) : null}

          {/* Editor Tabs */}
          {selectedMountain ? (
            <div className="rounded-[24px] border border-outline-variant bg-surface-container p-5 sm:p-6">
              <div
                role="tablist"
                aria-label="Bagian penyuntingan gunung"
                className="flex flex-wrap gap-2 border-b border-outline-variant pb-4"
              >
                {(
                  [
                    { id: "mountain", label: "Data Gunung & Aset .GLB" },
                    {
                      id: "zones",
                      label: `Zona & Kamera 3D (${selectedMountain.zones.length})`,
                    },
                    {
                      id: "quizzes",
                      label: `Kuis Mini (${selectedMountain.quizzes.length})`,
                    },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={activeTab === tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`m3-interactive min-h-[44px] rounded-full px-4 text-xs font-semibold sm:text-sm ${
                      activeTab === tab.id
                        ? "bg-primary text-on-primary"
                        : "bg-surface-high text-on-surface"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* TAB 1: Mountain Data & .GLB Asset Upload */}
              {activeTab === "mountain" ? (
                <form
                  onSubmit={handleSaveMountain}
                  className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2"
                >
                  <div>
                    <label
                      htmlFor="m-name"
                      className="block text-xs font-medium text-on-surface-variant"
                    >
                      Nama Gunung
                    </label>
                    <input
                      id="m-name"
                      type="text"
                      required
                      value={mForm.name}
                      onChange={(e) =>
                        setMForm((p) => ({ ...p, name: e.target.value }))
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-outline bg-surface-low px-3.5 text-sm text-on-surface"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="m-local"
                      className="block text-xs font-medium text-on-surface-variant"
                    >
                      Nama Puncak / Julukan Lokal
                    </label>
                    <input
                      id="m-local"
                      type="text"
                      value={mForm.localTitle}
                      onChange={(e) =>
                        setMForm((p) => ({ ...p, localTitle: e.target.value }))
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-outline bg-surface-low px-3.5 text-sm text-on-surface"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="m-slug"
                      className="block text-xs font-medium text-on-surface-variant"
                    >
                      Slug URL (/gunung/...)
                    </label>
                    <input
                      id="m-slug"
                      type="text"
                      required
                      value={mForm.slug}
                      onChange={(e) =>
                        setMForm((p) => ({ ...p, slug: e.target.value }))
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-outline bg-surface-low px-3.5 font-mono-tabular text-sm text-on-surface"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="m-elevation"
                      className="block text-xs font-medium text-on-surface-variant"
                    >
                      Elevasi (mdpl)
                    </label>
                    <input
                      id="m-elevation"
                      type="number"
                      min={100}
                      max={9000}
                      required
                      value={mForm.elevationMeters}
                      onChange={(e) =>
                        setMForm((p) => ({
                          ...p,
                          elevationMeters: Number(e.target.value),
                        }))
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-outline bg-surface-low px-3.5 font-mono-tabular text-sm text-on-surface"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="m-island"
                      className="block text-xs font-medium text-on-surface-variant"
                    >
                      Pulau
                    </label>
                    <input
                      id="m-island"
                      type="text"
                      value={mForm.island}
                      onChange={(e) =>
                        setMForm((p) => ({ ...p, island: e.target.value }))
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-outline bg-surface-low px-3.5 text-sm text-on-surface"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="m-province"
                      className="block text-xs font-medium text-on-surface-variant"
                    >
                      Provinsi
                    </label>
                    <input
                      id="m-province"
                      type="text"
                      value={mForm.province}
                      onChange={(e) =>
                        setMForm((p) => ({ ...p, province: e.target.value }))
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-outline bg-surface-low px-3.5 text-sm text-on-surface"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="m-type"
                      className="block text-xs font-medium text-on-surface-variant"
                    >
                      Tipe Geologi
                    </label>
                    <select
                      id="m-type"
                      value={mForm.mountainType}
                      onChange={(e) =>
                        setMForm((p) => ({
                          ...p,
                          mountainType: e.target.value as MountainType,
                        }))
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-outline bg-surface-low px-3.5 text-sm text-on-surface"
                    >
                      <option value="Vulkanik">Vulkanik</option>
                      <option value="Non-Vulkanik">Non-Vulkanik</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="m-seed"
                      className="block text-xs font-medium text-on-surface-variant"
                    >
                      Palet Dinamis Material You
                    </label>
                    <select
                      id="m-seed"
                      value={mForm.themeSeed}
                      onChange={(e) =>
                        setMForm((p) => ({
                          ...p,
                          themeSeed: e.target.value as MountainThemeSeed,
                        }))
                      }
                      className="mt-1.5 min-h-[46px] w-full rounded-xl border border-outline bg-surface-low px-3.5 text-sm text-on-surface"
                    >
                      <option value="sunrise">Sunrise (Emas Sabana)</option>
                      <option value="caldera">Caldera (Terakota Vulkanik)</option>
                      <option value="moss">Moss (Lumut Montane)</option>
                      <option value="alpine">Alpine (Salju Gamping)</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="m-summary"
                      className="block text-xs font-medium text-on-surface-variant"
                    >
                      Ringkasan Ekspedisi
                    </label>
                    <textarea
                      id="m-summary"
                      rows={3}
                      value={mForm.summary}
                      onChange={(e) =>
                        setMForm((p) => ({ ...p, summary: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-outline bg-surface-low p-3.5 text-sm text-on-surface"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="m-model-url"
                      className="block text-xs font-medium text-on-surface-variant"
                    >
                      URL Model 3D (.glb Draco) atau Unggah Berkas Lokal
                    </label>
                    <div className="mt-1.5 flex flex-col gap-2 sm:flex-row">
                      <input
                        id="m-model-url"
                        type="text"
                        value={mForm.modelUrl}
                        onChange={(e) =>
                          setMForm((p) => ({ ...p, modelUrl: e.target.value }))
                        }
                        placeholder="Kosongkan untuk memakai terrain 3D prosedural bawaan"
                        className="min-h-[46px] flex-1 rounded-xl border border-outline bg-surface-low px-3.5 font-mono-tabular text-xs text-on-surface"
                      />
                      <label className="m3-interactive inline-flex min-h-[46px] items-center justify-center rounded-full border border-outline-variant bg-surface-high px-4 text-xs font-semibold text-on-surface">
                        <span>Unggah .GLB</span>
                        <input
                          type="file"
                          accept=".glb,.gltf,.webp,.png,.jpg,.jpeg"
                          onChange={handleUploadAsset}
                          className="sr-only"
                        />
                      </label>
                    </div>
                  </div>

                  <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 border-t border-outline-variant pt-4">
                    <label className="inline-flex min-h-[44px] items-center gap-2.5 text-sm text-on-surface">
                      <input
                        type="checkbox"
                        checked={mForm.isPublished}
                        onChange={(e) =>
                          setMForm((p) => ({
                            ...p,
                            isPublished: e.target.checked,
                          }))
                        }
                        className="h-5 w-5 accent-[color:var(--md-primary)]"
                      />
                      <span>Publikasikan di halaman publik</span>
                    </label>

                    <button
                      type="submit"
                      disabled={busyAction}
                      className="m3-interactive inline-flex min-h-[48px] items-center rounded-full bg-primary px-6 text-sm font-semibold text-on-primary"
                    >
                      {busyAction ? "Menyimpan..." : "Simpan Data Gunung"}
                    </button>
                  </div>
                </form>
              ) : null}

              {/* TAB 2: Altitude Zones + Visual 3D Camera Picker */}
              {activeTab === "zones" ? (
                <div className="mt-6 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-2">
                      {selectedMountain.zones.map((z) => (
                        <button
                          key={z.id}
                          type="button"
                          onClick={() => setSelectedZoneId(z.id)}
                          aria-pressed={selectedZone?.id === z.id}
                          className={`m3-interactive min-h-[44px] rounded-full border px-4 text-xs font-semibold ${
                            selectedZone?.id === z.id
                              ? "border-primary bg-primary-container text-on-primary-container"
                              : "border-outline-variant bg-surface-low text-on-surface"
                          }`}
                        >
                          0{z.orderIndex}. {z.title}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      disabled={busyAction}
                      onClick={handleAddZone}
                      className="m3-interactive inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-surface-high px-4 text-xs font-semibold text-on-surface"
                    >
                      <IconPlus size={16} />
                      <span>Tambah Zona</span>
                    </button>
                  </div>

                  {selectedZone ? (
                    <>
                      <CameraPickerScene
                        mountain={selectedMountain}
                        initialCamera={initialCamera}
                        lightTheme={theme === "light"}
                        onCapture={(snap) =>
                          setZForm((prev) => ({
                            ...prev,
                            ...snap,
                          }))
                        }
                      />

                      <form
                        onSubmit={handleSaveZone}
                        className="grid grid-cols-1 gap-4 md:grid-cols-2"
                      >
                        <div>
                          <label
                            htmlFor="z-title"
                            className="block text-xs font-medium text-on-surface-variant"
                          >
                            Judul Zona Elevasi
                          </label>
                          <input
                            id="z-title"
                            type="text"
                            required
                            value={zForm.title}
                            onChange={(e) =>
                              setZForm((p) => ({ ...p, title: e.target.value }))
                            }
                            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-outline bg-surface-low px-3.5 text-sm text-on-surface"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="z-range"
                            className="block text-xs font-medium text-on-surface-variant"
                          >
                            Rentang Ketinggian
                          </label>
                          <input
                            id="z-range"
                            type="text"
                            value={zForm.elevationRange}
                            onChange={(e) =>
                              setZForm((p) => ({
                                ...p,
                                elevationRange: e.target.value,
                              }))
                            }
                            className="mt-1.5 min-h-[46px] w-full rounded-xl border border-outline bg-surface-low px-3.5 font-mono-tabular text-sm text-on-surface"
                          />
                        </div>

                        <div className="md:col-span-2">
                          <label
                            htmlFor="z-narrative"
                            className="block text-xs font-medium text-on-surface-variant"
                          >
                            Narasi Ekosistem
                          </label>
                          <textarea
                            id="z-narrative"
                            rows={3}
                            value={zForm.narrative}
                            onChange={(e) =>
                              setZForm((p) => ({
                                ...p,
                                narrative: e.target.value,
                              }))
                            }
                            className="mt-1.5 w-full rounded-xl border border-outline bg-surface-low p-3.5 text-sm text-on-surface"
                          />
                        </div>

                        {/* 6 Camera Keyframe Coordinates */}
                        <div className="md:col-span-2 grid grid-cols-2 gap-3 rounded-2xl border border-outline-variant bg-surface-low p-4 sm:grid-cols-3 lg:grid-cols-6">
                          {(
                            [
                              ["camPosX", "camPosX"],
                              ["camPosY", "camPosY"],
                              ["camPosZ", "camPosZ"],
                              ["camTargetX", "targetX"],
                              ["camTargetY", "targetY"],
                              ["camTargetZ", "targetZ"],
                            ] as const
                          ).map(([key, label]) => (
                            <div key={key}>
                              <label
                                htmlFor={`z-${key}`}
                                className="block font-mono-tabular text-[11px] text-on-surface-variant"
                              >
                                {label}
                              </label>
                              <input
                                id={`z-${key}`}
                                type="number"
                                step="0.01"
                                value={zForm[key]}
                                onChange={(e) =>
                                  setZForm((p) => ({
                                    ...p,
                                    [key]: Number(e.target.value),
                                  }))
                                }
                                className="mt-1 min-h-[42px] w-full rounded-xl border border-outline bg-surface-container px-2.5 font-mono-tabular text-xs text-on-surface"
                              />
                            </div>
                          ))}
                        </div>

                        <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-2">
                          <button
                            type="button"
                            disabled={busyAction}
                            onClick={() => handleDeleteZone(selectedZone.id)}
                            className="m3-interactive inline-flex min-h-[44px] items-center rounded-full px-4 text-xs font-semibold"
                            style={{
                              backgroundColor: "var(--md-caldera-bg)",
                              color: "var(--md-caldera-fg)",
                            }}
                          >
                            Hapus Zona Ini
                          </button>

                          <button
                            type="submit"
                            disabled={busyAction}
                            className="m3-interactive inline-flex min-h-[48px] items-center rounded-full bg-primary px-6 text-sm font-semibold text-on-primary"
                          >
                            {busyAction
                              ? "Menyimpan..."
                              : "Simpan Zona & Kamera"}
                          </button>
                        </div>
                      </form>
                    </>
                  ) : (
                    <div className="rounded-2xl border border-outline-variant bg-surface-low p-6 text-center text-sm text-on-surface-variant">
                      Belum ada zona elevasi pada gunung ini. Klik Tambah Zona untuk mulai menyusun alur scrollytelling.
                    </div>
                  )}
                </div>
              ) : null}

              {/* TAB 3: Quiz Manager */}
              {activeTab === "quizzes" ? (
                <div className="mt-6 space-y-6">
                  {selectedMountain.quizzes.length === 0 ? (
                    <p className="rounded-2xl border border-outline-variant bg-surface-low p-5 text-sm text-on-surface-variant">
                      Belum ada soal kuis untuk {selectedMountain.name}. Tambahkan pertanyaan pertama lewat formulir di bawah.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {selectedMountain.quizzes.map((q, idx) => (
                        <article
                          key={q.id}
                          className="rounded-2xl border border-outline-variant bg-surface-low p-4"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <p className="font-mono-tabular text-[11px] uppercase text-on-surface-variant">
                                Soal 0{idx + 1} · Jawaban benar:{" "}
                                {String.fromCharCode(65 + q.correctIndex)}
                              </p>
                              <h3 className="mt-1 text-sm font-semibold text-on-surface sm:text-base">
                                {q.question}
                              </h3>
                            </div>
                            <button
                              type="button"
                              disabled={busyAction}
                              onClick={() => handleDeleteQuiz(q.id)}
                              className="m3-interactive inline-flex min-h-[40px] shrink-0 items-center rounded-full px-3.5 text-xs font-semibold"
                              style={{
                                backgroundColor: "var(--md-caldera-bg)",
                                color: "var(--md-caldera-fg)",
                              }}
                            >
                              Hapus
                            </button>
                          </div>
                          <ul className="mt-3 grid gap-1.5 text-xs text-on-surface-variant sm:grid-cols-2">
                            {q.options.map((opt, optIdx) => (
                              <li
                                key={`${q.id}-${optIdx}`}
                                className={`rounded-xl px-3 py-2 ${
                                  optIdx === q.correctIndex
                                    ? "bg-primary-container font-semibold text-on-primary-container"
                                    : "bg-surface-container"
                                }`}
                              >
                                {String.fromCharCode(65 + optIdx)}. {opt}
                              </li>
                            ))}
                          </ul>
                        </article>
                      ))}
                    </div>
                  )}

                  <form
                    onSubmit={handleAddQuiz}
                    className="space-y-4 rounded-2xl border border-outline-variant bg-surface-low p-5"
                  >
                    <h3 className="font-display text-2xl text-on-surface">
                      Tambah Soal Kuis Baru
                    </h3>

                    <div>
                      <label
                        htmlFor="q-question"
                        className="block text-xs font-medium text-on-surface-variant"
                      >
                        Pertanyaan
                      </label>
                      <input
                        id="q-question"
                        type="text"
                        required
                        value={newQuiz.question}
                        onChange={(e) =>
                          setNewQuiz((p) => ({ ...p, question: e.target.value }))
                        }
                        placeholder="Tulis pertanyaan edukatif seputar gunung ini"
                        className="mt-1.5 min-h-[46px] w-full rounded-xl border border-outline bg-surface-container px-3.5 text-sm text-on-surface"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {(
                        [
                          ["optionA", "Pilihan A"],
                          ["optionB", "Pilihan B"],
                          ["optionC", "Pilihan C"],
                          ["optionD", "Pilihan D"],
                        ] as const
                      ).map(([field, label]) => (
                        <div key={field}>
                          <label
                            htmlFor={`q-${field}`}
                            className="block text-xs font-medium text-on-surface-variant"
                          >
                            {label}
                          </label>
                          <input
                            id={`q-${field}`}
                            type="text"
                            required={field === "optionA" || field === "optionB"}
                            value={newQuiz[field]}
                            onChange={(e) =>
                              setNewQuiz((p) => ({
                                ...p,
                                [field]: e.target.value,
                              }))
                            }
                            placeholder={`Isi ${label.toLowerCase()}`}
                            className="mt-1 min-h-[44px] w-full rounded-xl border border-outline bg-surface-container px-3 text-sm text-on-surface"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      <div>
                        <label
                          htmlFor="q-correct"
                          className="block text-xs font-medium text-on-surface-variant"
                        >
                          Kunci Jawaban
                        </label>
                        <select
                          id="q-correct"
                          value={newQuiz.correctIndex}
                          onChange={(e) =>
                            setNewQuiz((p) => ({
                              ...p,
                              correctIndex: Number(e.target.value),
                            }))
                          }
                          className="mt-1 min-h-[46px] w-full rounded-xl border border-outline bg-surface-container px-3 text-sm text-on-surface"
                        >
                          <option value={0}>Pilihan A</option>
                          <option value={1}>Pilihan B</option>
                          <option value={2}>Pilihan C</option>
                          <option value={3}>Pilihan D</option>
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="q-explanation"
                          className="block text-xs font-medium text-on-surface-variant"
                        >
                          Penjelasan Singkat
                        </label>
                        <input
                          id="q-explanation"
                          type="text"
                          value={newQuiz.explanation}
                          onChange={(e) =>
                            setNewQuiz((p) => ({
                              ...p,
                              explanation: e.target.value,
                            }))
                          }
                          placeholder="Penjelasan singkat setelah pengunjung menjawab"
                          className="mt-1 min-h-[46px] w-full rounded-xl border border-outline bg-surface-container px-3.5 text-sm text-on-surface"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={busyAction}
                      className="m3-interactive inline-flex min-h-[48px] items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-on-primary"
                    >
                      <IconPlus size={18} />
                      <span>Simpan Soal Kuis</span>
                    </button>
                  </form>
                </div>
              ) : null}
            </div>
          ) : null}
        </section>
      </main>

      {/* Mobile Mountain List Sheet Drawer */}
      {mobileRailOpen ? (
        <div
          id="drawer-gunung-admin"
          role="dialog"
          aria-modal="true"
          aria-label="Pilih gunung untuk disunting"
          className="fixed inset-0 z-50 flex lg:hidden"
        >
          <div
            className="fixed inset-0 bg-[color:var(--md-surface-scrim)]"
            onClick={() => setMobileRailOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[88vw] flex-col border-r border-outline-variant bg-surface-container p-5">
            <div className="mb-3 flex items-center justify-between border-b border-outline-variant pb-3">
              <span className="font-display text-2xl">Pilih Gunung</span>
              <button
                type="button"
                onClick={() => setMobileRailOpen(false)}
                aria-label="Tutup daftar gunung"
                className="m3-interactive inline-flex h-11 w-11 items-center justify-center rounded-full bg-surface-high text-on-surface"
              >
                <IconClose size={20} />
              </button>
            </div>
            {railContent}
          </div>
        </div>
      ) : null}
    </div>
  );
}
