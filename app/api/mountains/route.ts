import { NextResponse } from "next/server";
import { getAllMountains } from "@/lib/store";

export async function GET() {
  try {
    const mountains = await getAllMountains(false);
    return NextResponse.json({ mountains });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Gagal memuat daftar gunung.",
      },
      { status: 500 }
    );
  }
}
