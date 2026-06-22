import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { amount, currency, plan } = await req.json();
    
    // Simulate Razorpay order creation response payload
    const mockOrder = {
      id: "order_" + Math.random().toString(36).substring(2, 11),
      entity: "order",
      amount: amount || 49900, // paise
      amount_paid: 0,
      amount_due: amount || 49900,
      currency: currency || "INR",
      receipt: "receipt_" + Math.random().toString(36).substring(2, 8),
      status: "created",
      attempts: 0,
      notes: { plan: plan || "pro" },
      created_at: Math.floor(Date.now() / 1000)
    };

    return NextResponse.json(mockOrder);
  } catch (error) {
    return NextResponse.json({ error: "Invalid payment payload" }, { status: 400 });
  }
}
