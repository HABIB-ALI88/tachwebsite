import { NextResponse } from "next/server";

interface ContactPayload {
  name?: string;
  email?: string;
  service?: string;
  details?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const service = body.service?.trim() ?? "";
    const details = body.details?.trim() ?? "";

    if (name.length < 2 || !EMAIL_PATTERN.test(email) || details.length < 10) {
      return NextResponse.json(
        { ok: false, error: "Invalid inquiry fields" },
        { status: 400 }
      );
    }

    const referenceId = `TS-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        received: {
          name,
          email,
          service: service || "general",
        },
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: "Unable to process request" },
      { status: 400 }
    );
  }
}
