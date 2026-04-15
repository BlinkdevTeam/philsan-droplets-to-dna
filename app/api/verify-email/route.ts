import { db } from "@/lib/db";
import { RowDataPacket, ResultSetHeader } from "mysql2";

type EmailRow = RowDataPacket & {
  id: number;
  email: string;
  is_verified: number;
  expires_at: string | null;
};

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return Response.json(
        { valid: false, details: "Email is required" },
        { status: 400 }
      );
    }

    const [rows] = await db.query<EmailRow[]>(
      `
      SELECT id, email, is_verified, expires_at
      FROM email_verifications
      WHERE email = ?
      AND (expires_at IS NULL OR expires_at > NOW())
      LIMIT 1
      `,
      [email]
    );

    // ❌ not found or expired
    if (rows.length === 0) {
      return Response.json({
        valid: false,
        details: "Email not found or expired",
      });
    }

    const record = rows[0];

    // ✅ mark as verified ONLY (no is_used anymore)
    await db.query<ResultSetHeader>(
      `
      UPDATE email_verifications
      SET is_verified = 1
      WHERE id = ?
      `,
      [record.id]
    );

    return Response.json({
      valid: true,
    });

  } catch (err: unknown) {
    console.error(err);

    return new Response(
      JSON.stringify({
        valid: false,
        details: err instanceof Error ? err.message : "Server error",
      }),
      { status: 500 }
    );
  }
}