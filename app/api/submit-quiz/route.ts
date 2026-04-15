import { db } from "@/lib/db";
import type { RowDataPacket, ResultSetHeader } from "mysql2";

// ===============================
// TYPES
// ===============================
type QuizQuestionRow = RowDataPacket & {
  question_number: number;
  correct_answer: string;
};

type ExistingRow = RowDataPacket & {
  id: number;
};

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const email: string = body.email;
    const name: string = body.name || "";
    const answers: string[] = body.answers;

    // ===============================
    // VALIDATION
    // ===============================
    if (!email) {
      return Response.json(
        { success: false, error: "Email is required" },
        { status: 400 }
      );
    }

    if (!Array.isArray(answers) || answers.length !== 6) {
      return Response.json(
        { success: false, error: "Incomplete answers" },
        { status: 400 }
      );
    }

    // ===============================
    // CHECK IF ALREADY SUBMITTED
    // ===============================
    const [existing] = await db.query<ExistingRow[]>(
      `SELECT id FROM quiz_responses WHERE email = ? LIMIT 1`,
      [email]
    );

    if (existing.length > 0) {
      return Response.json(
        {
          success: false,
          error: "Quiz already submitted",
        },
        { status: 409 }
      );
    }

    // ===============================
    // FETCH QUESTIONS
    // ===============================
    const [rows] = await db.query<QuizQuestionRow[]>(
      `SELECT question_number, correct_answer
       FROM quiz_question_bank
       ORDER BY question_number ASC`
    );

    // ===============================
    // SCORE CALCULATION
    // ===============================
    let score = 0;

    rows.forEach((q, index) => {
      if (answers[index] === q.correct_answer) {
        score++;
      }
    });

    // ===============================
    // INSERT RESULT
    // ===============================
    const [result] = await db.query<ResultSetHeader>(
      `INSERT INTO quiz_responses (
        email,
        name,
        q1_answer,
        q2_answer,
        q3_answer,
        q4_answer,
        q5_answer,
        q6_answer,
        score
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        email,
        name,
        answers[0],
        answers[1],
        answers[2],
        answers[3],
        answers[4],
        answers[5],
        score,
      ]
    );

    if (!result.affectedRows) {
      return Response.json(
        { success: false, error: "Failed to save quiz" },
        { status: 500 }
      );
    }

    // ===============================
    // SUCCESS
    // ===============================
    return Response.json({
      success: true,
      score,
      totalQuestions: rows.length,
    });

  } catch (err: unknown) {
    return Response.json(
      {
        success: false,
        error: "Quiz submission failed",
        details: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}