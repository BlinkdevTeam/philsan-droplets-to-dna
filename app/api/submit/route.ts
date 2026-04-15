import { db } from "@/lib/db";

const correctAnswers = ["C", "C", "C", "False", "False", "True"];

export async function POST(req: Request) {
  try {
    const { answers, email, name } = await req.json();

    let score = 0;

    answers.forEach((a: string, i: number) => {
      if (a === correctAnswers[i]) score++;
    });

    await db.query(
      "INSERT INTO quiz_results (email, name, score) VALUES (?, ?, ?)",
      [email, name, score]
    );

    return Response.json({ score });

  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Unknown error";

    return new Response(
      JSON.stringify({ error: message }),
      { status: 500 }
    );
  }
}