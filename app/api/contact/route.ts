import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { sanitizeText } from "@/lib/security";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const fields = body as Record<string, unknown>;
  const get = (key: string) => typeof fields[key] === "string"
    ? sanitizeText(fields[key], key === "message" ? 2000 : 150)
    : "";
  const name = get("name");
  const email = get("email");
  const subject = get("subject");
  const message = get("message");

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json({ error: "Enter a valid name" }, { status: 400 });
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Enter a valid email" }, { status: 400 });
  }
  if (subject.length < 2 || subject.length > 150) {
    return NextResponse.json({ error: "Enter a valid subject" }, { status: 400 });
  }
  if (message.length < 10 || message.length > 2000) {
    return NextResponse.json({ error: "Enter a valid message" }, { status: 400 });
  }

  const supabase = await createClient();
  const { error } = await supabase.from("contact_messages").insert({
    name,
    email,
    subject,
    message,
  });
  if (error) {
    return NextResponse.json({ error: "The message could not be saved" }, { status: 500 });
  }
  return NextResponse.json({ ok: true });
}
