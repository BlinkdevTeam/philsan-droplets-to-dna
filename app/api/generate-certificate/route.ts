import { NextRequest, NextResponse } from "next/server";
import path from "path";
import fs from "fs";

// ─── Types ────────────────────────────────────────────────────────────────────

interface GenerateCertificateBody {
  name: string;
  email: string;
}

// ─── POST /api/generate-certificate ──────────────────────────────────────────

export async function POST(req: NextRequest): Promise<NextResponse> {
  try {
    const body = (await req.json()) as Partial<GenerateCertificateBody>;

    const name = body.name?.trim();
    const email = body.email?.trim();

    if (!name || !email) {
      return NextResponse.json(
        { error: "Missing name or email" },
        { status: 400 }
      );
    }

    // Dynamically import server-only PDF libraries
    const { PDFDocument, rgb, StandardFonts } = await import("pdf-lib");
    const fontkit = (await import("@pdf-lib/fontkit")).default;

    // Load the certificate template image
    const templatePath = path.join(
      process.cwd(),
      "public",
      "certificate_template.jpg"
    );

    if (!fs.existsSync(templatePath)) {
      return NextResponse.json(
        { error: "Certificate template not found" },
        { status: 500 }
      );
    }

    const templateBytes = fs.readFileSync(templatePath);

    // Create a new PDF document (A4 portrait)
    const pdfDoc = await PDFDocument.create();
    pdfDoc.registerFontkit(fontkit);

    // A4 dimensions in points (72 dpi)
    const A4_W = 595.28;
    const A4_H = 841.89;

    const page = pdfDoc.addPage([A4_W, A4_H]);

    // Embed the certificate template as background
    const jpgImage = await pdfDoc.embedJpg(templateBytes);
    page.drawImage(jpgImage, {
      x: 0,
      y: 0,
      width: A4_W,
      height: A4_H,
    });

    // ── Name positioning ──────────────────────────────────────────────────────
    // Template image: 1240 x 1755 px
    // Name line (horizontal rule) is at pixel y ≈ 674 from top
    // Text baseline sits ~40px above the line
    // PDF coordinate origin is bottom-left, so:
    //   pdf_y = A4_H - (pixel_y_from_top * scale_y)
    const IMG_H = 1755;
    const scaleY = A4_H / IMG_H;
    const nameLinePxFromTop = 674;
    const textBaselinePxFromTop = nameLinePxFromTop - 40;
    const nameY = A4_H - textBaselinePxFromTop * scaleY;
    const nameX = A4_W / 2;

    // Embed Helvetica-Bold (built-in, no external font file needed)
    // If you have a custom font file, replace with pdfDoc.embedFont(fontBytes)
    const font = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    // Auto-size: start at 22pt, shrink if the name is too wide
    let fontSize = 22;
    const maxWidth = A4_W * 0.72; // 72% of page width
    while (font.widthOfTextAtSize(name.toUpperCase(), fontSize) > maxWidth && fontSize > 10) {
      fontSize -= 0.5;
    }

    const textWidth = font.widthOfTextAtSize(name.toUpperCase(), fontSize);

    page.drawText(name.toUpperCase(), {
      x: nameX - textWidth / 2,
      y: nameY,
      size: fontSize,
      font,
      color: rgb(0.08, 0.08, 0.08),
    });

    // Serialize PDF
    const pdfBytes = await pdfDoc.save();

    const safeFilename = name
      .replace(/[^a-zA-Z0-9 ]/g, "")
      .trim()
      .replace(/\s+/g, "_");

    return new NextResponse(Buffer.from(pdfBytes), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="Certificate_${safeFilename}.pdf"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[generate-certificate]", err);
    return NextResponse.json(
      { error: "Failed to generate certificate" },
      { status: 500 }
    );
  }
}