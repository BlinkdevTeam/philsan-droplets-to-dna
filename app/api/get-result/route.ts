import { db } from "@/lib/db";
import type { RowDataPacket } from "mysql2";

type Row = RowDataPacket & {
  name: string;
  score: number;
};

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return Response.json(
        { success: false, error: "Email required" },
        { status: 400 }
      );
    }

    const [rows] = await db.query<Row[]>(
      `SELECT name, score 
       FROM quiz_responses 
       WHERE email = ? 
       LIMIT 1`,
      [email]
    );

    if (rows.length === 0) {
      return Response.json(
        { success: false, error: "No quiz found" },
        { status: 404 }
      );
    }

    return Response.json({
      success: true,
      name: rows[0].name,
      score: rows[0].score,
    });
  } catch (err: unknown) {
    return Response.json(
      {
        success: false,
        error: "Server error",
        details: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}