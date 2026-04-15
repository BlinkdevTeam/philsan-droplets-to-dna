import { db } from "@/lib/db";
import { RowDataPacket } from "mysql2";

type SurveyRow = RowDataPacket & {
  id: number;
};

export async function POST(req: Request) {
  try {
    const { email } = await req.json();

    if (!email) {
      return Response.json({ completed: false });
    }

    const [rows] = await db.query<SurveyRow[]>(
      `
      SELECT id 
      FROM seminar_feedback_responses
      WHERE email = ?
      LIMIT 1
      `,
      [email]
    );

    return Response.json({
      completed: rows.length > 0,
    });
  } catch (err) {
    return new Response(
      JSON.stringify({
        completed: false,
        error: err instanceof Error ? err.message : "Server error",
      }),
      { status: 500 }
    );
  }
}