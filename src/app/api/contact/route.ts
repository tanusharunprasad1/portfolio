import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const topic = typeof body?.topic === "string" ? body.topic.trim() : "General";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email.includes("@") || message.length < 3) {
      return NextResponse.json(
        { error: "Please provide a valid name, email address, and message." },
        { status: 400 }
      );
    }

    // Optional: wire Resend, Postmark, or Nodemailer here using process.env keys
    console.log("Portfolio contact submission:", { name, email, topic, message });

    return NextResponse.json({ ok: true, topic });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
