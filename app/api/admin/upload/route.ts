import { NextResponse } from "next/server";
import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { getAdminSession } from "@/lib/admin-auth";

const ALLOWED_EXTENSIONS = new Set([
  ".glb",
  ".gltf",
  ".webp",
  ".png",
  ".jpg",
  ".jpeg",
]);
const MAX_UPLOAD_BYTES = 15 * 1024 * 1024;

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session.authenticated) {
    return NextResponse.json({ error: "Akses ditolak." }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Pilih berkas .glb atau gambar terlebih dahulu." },
        { status: 400 }
      );
    }

    if (file.size === 0 || file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: "Ukuran berkas harus antara 1 byte hingga 15 MB." },
        { status: 400 }
      );
    }

    const originalName = path.basename(file.name);
    const ext = path.extname(originalName).toLowerCase();
    if (!ALLOWED_EXTENSIONS.has(ext)) {
      return NextResponse.json(
        {
          error:
            "Format berkas tidak didukung. Gunakan .glb, .gltf, .webp, .png, atau .jpg.",
        },
        { status: 400 }
      );
    }

    const base = path
      .basename(originalName, ext)
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .slice(0, 40);
    const safeFileName = `${base || "aset"}-${crypto.randomBytes(4).toString("hex")}${ext}`;
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadDir, { recursive: true });

    const buffer = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(uploadDir, safeFileName), buffer);

    return NextResponse.json(
      {
        url: `/uploads/${safeFileName}`,
        fileName: safeFileName,
        sizeBytes: file.size,
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Gagal mengunggah berkas.",
      },
      { status: 500 }
    );
  }
}
