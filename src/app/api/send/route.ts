import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { answers, contact } = body;

    // Validate contact fields
    if (
      !contact?.firstName?.trim() ||
      !contact?.lastName?.trim() ||
      !contact?.phone?.trim() ||
      !contact?.email?.trim()
    ) {
      return NextResponse.json(
        { error: "All contact fields are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(contact.email)) {
      return NextResponse.json(
        { error: "Invalid email address" },
        { status: 400 }
      );
    }

    // Validate phone format
    const phoneRegex = /^[\d\s+()-]{7,20}$/;
    if (!phoneRegex.test(contact.phone)) {
      return NextResponse.json(
        { error: "Invalid phone number" },
        { status: 400 }
      );
    }

    // Validate quiz answers exist
    if (!answers || typeof answers !== "object") {
      return NextResponse.json(
        { error: "Quiz answers are required" },
        { status: 400 }
      );
    }

    // TODO: Wire up email delivery (e.g., Resend)
    // For the prototype, log and return success
    console.log("Enquiry received:", { answers, contact });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
