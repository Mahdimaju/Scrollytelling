import { NextResponse } from "next/server";
import { getMountainBySlug } from "@/lib/store";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const mountain = await getMountainBySlug(slug, false);
    if (!mountain) {
      return NextResponse.json(
        { error: "Data gunung tidak ditemukan." },
        { status: 404 }
      );
    }
    return NextResponse.json({ mountain });
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Gagal memuat detail gunung.",
      },
      { status: 500 }
    );
  }
}
