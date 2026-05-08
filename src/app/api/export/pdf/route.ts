import { NextRequest, NextResponse } from "next/server";
import { CvData } from "@/types/cv";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Ensure Playwright uses the project-local browser install (node_modules/playwright-core/.local-browsers)
// rather than a machine-specific user cache path.
process.env.PLAYWRIGHT_BROWSERS_PATH = "0";

function base64UrlEncodeUtf8(value: string) {
  return Buffer.from(value, "utf8")
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/g, "");
}

function getBaseUrl(req: NextRequest) {
  const forwardedProto = req.headers.get("x-forwarded-proto");
  const proto = forwardedProto ? forwardedProto.split(",")[0] : "http";
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (!host) return `${proto}://localhost:3000`;
  return `${proto}://${host}`;
}

export async function POST(req: NextRequest) {
  try {
    const { data, templateId } = (await req.json()) as {
      data: CvData;
      templateId?: string;
    };

    const encoded = base64UrlEncodeUtf8(JSON.stringify(data ?? {}));
    const baseUrl = getBaseUrl(req);
    const url = `${baseUrl}/print/pdf?d=${encodeURIComponent(encoded)}&t=${encodeURIComponent(
      templateId ?? "modern"
    )}`;

    const { chromium } = await import("playwright");
    const browser = await chromium.launch({
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

    try {
      const page = await browser.newPage({
        // A4 @ 96dpi (CSS px) for 1:1 rendering
        viewport: { width: 794, height: 1123 },
        deviceScaleFactor: 1,
      });
      await page.goto(url, { waitUntil: "domcontentloaded" });
      await page.waitForSelector("[data-print-root]", { timeout: 15_000 });
      await page.evaluate(() => (document as unknown as { fonts?: { ready: Promise<void> } }).fonts?.ready);

      const pdfBuffer = await page.pdf({
        format: "A4",
        printBackground: true,
        margin: { top: "0mm", right: "0mm", bottom: "0mm", left: "0mm" },
        preferCSSPageSize: true,
      });

      const pdfBytes = new Uint8Array(pdfBuffer);
      return new NextResponse(pdfBytes, {
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": 'attachment; filename="cv.pdf"',
          "Cache-Control": "no-store",
        },
      });
    } finally {
      await browser.close();
    }
  } catch (error: unknown) {
    console.error("PDF export error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to export PDF" },
      { status: 500 }
    );
  }
}

