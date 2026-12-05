import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SEED_MOUNTAINS } from "@/data/seed-mountains";
import { getAllMountains, getMountainBySlug } from "@/lib/store";
import { ScrollytellingExperience } from "@/components/scrollytelling-experience";

export async function generateStaticParams() {
  return SEED_MOUNTAINS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const mountain = await getMountainBySlug(slug, false);
  if (!mountain) {
    return { title: "Gunung Tidak Ditemukan" };
  }
  return {
    title: `${mountain.name} (${mountain.elevationMeters.toLocaleString("id-ID")} mdpl)`,
    description: mountain.summary,
  };
}

async function MountainDetailLoader({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [mountain, allMountains] = await Promise.all([
    getMountainBySlug(slug, false),
    getAllMountains(false),
  ]);

  if (!mountain) {
    notFound();
  }

  const idx = allMountains.findIndex((m) => m.slug === mountain.slug);
  const prev =
    idx > 0
      ? { slug: allMountains[idx - 1].slug, name: allMountains[idx - 1].name }
      : null;
  const next =
    idx >= 0 && idx < allMountains.length - 1
      ? { slug: allMountains[idx + 1].slug, name: allMountains[idx + 1].name }
      : null;

  return (
    <ScrollytellingExperience
      mountain={mountain}
      prevMountain={prev}
      nextMountain={next}
    />
  );
}

export default function MountainPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100dvh] items-center justify-center bg-surface text-on-surface">
          <p className="font-mono-tabular text-xs uppercase tracking-[0.08em] text-on-surface-variant">
            Menyiapkan ekspedisi 3D...
          </p>
        </div>
      }
    >
      <MountainDetailLoader params={params} />
    </Suspense>
  );
}
