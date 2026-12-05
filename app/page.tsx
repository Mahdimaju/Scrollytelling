import { Suspense } from "react";
import { getAllMountains } from "@/lib/store";
import { LandingExperience } from "@/components/landing-experience";

async function LandingContent() {
  const mountains = await getAllMountains(false);
  return <LandingExperience mountains={mountains} />;
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-[100dvh] items-center justify-center bg-surface text-on-surface">
          <p className="font-mono-tabular text-xs uppercase tracking-[0.08em] text-on-surface-variant">
            Menyiapkan peta 3D 7 Summits Indonesia...
          </p>
        </div>
      }
    >
      <LandingContent />
    </Suspense>
  );
}
