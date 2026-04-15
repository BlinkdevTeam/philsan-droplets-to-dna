import { db } from "@/lib/db";
import { RowDataPacket } from "mysql2";

type UserRow = RowDataPacket & {
  id: number;
};

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    const [rows] = await db.query<UserRow[]>(
      `SELECT id FROM email_verifications WHERE email = ? LIMIT 1`,
      [email]
    );

    return Response.json({
      exists: rows.length > 0,
    });
  } catch (err) {
    return Response.json(
      { exists: false },
      { status: 500 }
    );
  }
}