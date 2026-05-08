import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { amount, isMonthly, name, email, program } = body;

    if (!amount || amount < 1) {
      return NextResponse.json(
        { error: "Invalid donation amount" },
        { status: 400 }
      );
    }

    // In production: integrate with Razorpay, Stripe, etc.
    // For hackathon: simulate success
    const donation = {
      id: `DON-${Date.now()}`,
      amount,
      isMonthly,
      name,
      email,
      program: program || "general",
      timestamp: new Date().toISOString(),
      status: "success",
      receiptNumber: `FB-${new Date().getFullYear()}-${Math.floor(Math.random() * 100000)}`,
    };

    return NextResponse.json({
      success: true,
      donation,
      message: `Thank you ${name}! Your donation of ₹${amount} has been received.`,
    });
  } catch {
    return NextResponse.json(
      { error: "Failed to process donation" },
      { status: 500 }
    );
  }
}
