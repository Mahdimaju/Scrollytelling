import Link from "next/link";
import { TopAppBar } from "@/components/top-app-bar";

export default function NotFound() {
  return (
    <div className="min-h-[100dvh] bg-surface text-on-surface">
      <TopAppBar />
      <main
        id="konten-utama"
        className="mx-auto flex min-h-[100dvh] max-w-xl flex-col items-center justify-center px-6 pt-20 text-center"
      >
        <p className="font-mono-tabular text-xs uppercase tracking-[0.08em] text-primary">
          404 · Koordinat Tidak Ditemukan
        </p>
        <h1 className="mt-2 font-display text-5xl text-on-surface">
          Jalur Pendakian Tidak Tersedia
        </h1>
        <p className="mt-3 text-sm text-on-surface-variant sm:text-base">
          Halaman gunung atau tautan yang Anda buka tidak ditemukan pada peta 7 Summits Indonesia.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="m3-interactive inline-flex min-h-[48px] items-center rounded-full bg-primary px-6 text-sm font-semibold text-on-primary"
          >
            Kembali ke Peta Nusantara
          </Link>
          <Link
            href="/perbandingan"
            className="m3-interactive inline-flex min-h-[48px] items-center rounded-full border border-outline-variant bg-surface-high px-6 text-sm font-medium text-on-surface"
          >
            Bandingkan 7 Puncak
          </Link>
        </div>
      </main>
    </div>
  );
}
