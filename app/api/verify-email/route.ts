import { db } from "@/lib/db";
import { RowDataPacket, ResultSetHeader } from "mysql2";

type EmailRow = RowDataPacket & {
  id: number;
  email: string;
  is_verified: number;
  is_used: number;
  expires_at: string | null;
};

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    const [rows] = await db.query<EmailRow[]>(
      `
      SELECT *
      FROM email_verifications
      WHERE email = ?
      AND (expires_at IS NULL OR expires_at > NOW())
      LIMIT 1
      `,
      [email]
    );

    if (rows.length === 0) {
      return Response.json({ valid: false });
    }

    const record = rows[0];

    // OPTIONAL: prevent reuse
    if (record.is_used === 1) {
      return Response.json({
        valid: false,
        details: "Email already used",
      });
    }

    // ✅ mark as used + verified
    await db.query<ResultSetHeader>(
      `
      UPDATE email_verifications
      SET is_verified = 1,
          is_used = 1
      WHERE id = ?
      `,
      [record.id]
    );

    return Response.json({ valid: true });

  } catch (err: unknown) {
    return new Response(
      JSON.stringify({
        valid: false,
        details: err instanceof Error ? err.message : "Server error",
      }),
      { status: 500 }
    );
  }
}