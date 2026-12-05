import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { createMountain, getAllMountains, resetSeedData } from "@/lib/store";

async function requireAdmin() {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json(
      { error: "Sesi admin diperlukan untuk mengakses fitur ini." },
      { status: 401 }
    );
  }
  return null;
}

export async function GET() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const mountains = await getAllMountains(true);
  return NextResponse.json({ mountains });
}

export async function POST(request: Request) {
  const denied = await requireAdmin();
  if (denied) return denied;

  try {
    const body = await request.json();
    const mountain = await createMountain(body);
    return NextResponse.json({ mountain }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Gagal menambahkan data gunung.",
      },
      { status: 400 }
    );
  }
}

export async function PUT() {
  const denied = await requireAdmin();
  if (denied) return denied;
  const mountains = await resetSeedData();
  return NextResponse.json({ mountains });
}
