import { NextResponse } from "next/server";
import { getCompareMountains } from "@/lib/store";

export async function GET() {
  try {
    const mountains = await getCompareMountains();
    return NextResponse.json({ mountains });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Gagal memuat data perbandingan 7 puncak.",
      },
      { status: 500 }
    );
  }
}
