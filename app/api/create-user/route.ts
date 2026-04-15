import { db } from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { email, name } = await req.json();

    await db.query(
      "INSERT INTO quiz_users (email, full_name) VALUES (?, ?)",
      [email, name]
    );

    return Response.json({ success: true });
  } catch (err: unknown) {
    return new Response(
      JSON.stringify({
        error: "Failed",
        details: err instanceof Error ? err.message : String(err),
      }),
      { status: 500 }
    );
  }
}