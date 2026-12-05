import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/admin-auth";
import { createZone } from "@/lib/store";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const mountainId = String(body.mountainId ?? "");
    const zone = await createZone(mountainId, body);
    return NextResponse.json({ zone }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Gagal menambahkan zona.",
      },
      { status: 400 }
    );
  }
}
