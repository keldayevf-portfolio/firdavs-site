import { readFile, writeFile, mkdir, unlink } from "node:fs/promises";
import path from "node:path";
import { randomBytes } from "node:crypto";

export const UPLOAD_DIR = process.env.UPLOAD_DIR || path.join(process.cwd(), "data", "uploads");

const IMAGE_TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

export const MIME_BY_EXT: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  avif: "image/avif",
  gif: "image/gif",
  pdf: "application/pdf",
};

export async function saveUpload(
  file: File,
  kind: "image" | "pdf",
): Promise<{ url: string } | { error: string }> {
  const maxBytes = kind === "pdf" ? 8 * 1024 * 1024 : 8 * 1024 * 1024;
  if (!file || file.size === 0) return { error: "empty" };
  if (file.size > maxBytes) return { error: "too-large" };

  let ext: string;
  if (kind === "image") {
    ext = IMAGE_TYPES[file.type] ?? "";
    if (!ext) return { error: "type" };
  } else {
    if (file.type !== "application/pdf") return { error: "type" };
    ext = "pdf";
  }

  const name = `${Date.now()}-${randomBytes(6).toString("hex")}.${ext}`;
  await mkdir(UPLOAD_DIR, { recursive: true });
  const buffer = Buffer.from(await file.arrayBuffer());
  await writeFile(path.join(UPLOAD_DIR, name), buffer);
  return { url: `/api/media/${name}` };
}

export async function readUpload(name: string): Promise<Buffer | null> {
  if (!/^[a-zA-Z0-9._-]+$/.test(name)) return null;
  try {
    return await readFile(path.join(UPLOAD_DIR, name));
  } catch {
    return null;
  }
}

export async function removeUpload(url: string) {
  if (!url.startsWith("/api/media/")) return;
  const name = url.replace("/api/media/", "");
  if (!/^[a-zA-Z0-9._-]+$/.test(name)) return;
  try {
    await unlink(path.join(UPLOAD_DIR, name));
  } catch {
    /* file already gone */
  }
}
