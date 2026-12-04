import { NextResponse } from "next/server";
import { readUpload, MIME_BY_EXT } from "@/lib/uploads";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const extent = name.split(".").pop()?.toLowerCase() ?? "";
  const buffer = await readUpload(name);
  if (!buffer) return new NextResponse("Not found", { status: 404 });

  const download = new URL(request.url).searchParams.get("download") === "1";
  const headers: Record<string, string> = {
    "Content-Type": MIME_BY_EXT[extent] ?? "application/octet-stream",
    "Content-Length": String(buffer.byteLength),
    "Cache-Control": "public, max-age=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
    "Content-Security-Policy": "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'",
  };
  if (download) {
    headers["Content-Disposition"] = `attachment; filename="firdavs-cv.${extent}"`;
  }

  return new NextResponse(new Uint8Array(buffer), { headers });
}
