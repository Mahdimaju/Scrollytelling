import { Suspense } from "react";
import type { Metadata } from "next";
import { getCompareMountains } from "@/lib/store";
import { ComparisonExperience } from "@/components/comparison-experience";

export const metadata: Metadata = {
  title: "Perbandingan Skala 3D 7 Summits",
  description:
    "Bandingkan ketinggian 7 puncak tertinggi Indonesia secara berdampingan dalam skala 3D proporsional.",
};

async function ComparisonLoader() {
  const mountains = await getCompareMountains();
  return <ComparisonExperience mountains={mountains} />;
}

export default function PerbandinganPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100dvh] items-center justify-center bg-surface text-on-surface">
          <p className="font-mono-tabular text-xs uppercase tracking-[0.08em] text-on-surface-variant">
            Memuat data perbandingan 7 puncak...
          </p>
        </div>
      }
    >
      <ComparisonLoader />
    </Suspense>
  );
}
