import { NextResponse } from "next/server";
import Razorpay from "razorpay";
import { adminAuth } from "@/lib/firebaseAdmin";

// Fixed server-side pricing schedule in paise (1 INR = 100 paise)
const PLAN_PRICES: Record<string, number> = {
  pro: 49900,         // ₹499
  pro_monthly: 49900, // ₹499
  pro_yearly: 499900, // ₹4,999
  enterprise: 999900, // ₹9,999
};

export async function POST(req: Request) {
  try {
    // 1. Authenticate user session
    const authHeader = req.headers.get("authorization");
    let uid: string | null = null;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split("Bearer ")[1].trim();
      if (adminAuth) {
        try {
          const decoded = await adminAuth.verifyIdToken(token);
          uid = decoded.uid;
        } catch {
          // Unverified token
        }
      } else if (process.env.NODE_ENV === "development") {
        uid = "dev_user";
      }
    }

    if (!uid && process.env.NODE_ENV !== "development") {
      return NextResponse.json(
        { error: "Authentication required to create a payment order." },
        { status: 401 }
      );
    }

    // 2. Extract requested plan (IGNORE any client-supplied amount to prevent price manipulation)
    const body = await req.json().catch(() => ({}));
    const requestedPlan = (body.plan || "pro").toString().toLowerCase();
    
    const serverCalculatedAmount = PLAN_PRICES[requestedPlan];
    if (!serverCalculatedAmount) {
      return NextResponse.json(
        { error: "Invalid plan selected. Please choose a valid plan." },
        { status: 400 }
      );
    }

    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret) {
      return NextResponse.json(
        { error: "Payment gateway service unavailable." },
        { status: 503 }
      );
    }

    const razorpay = new Razorpay({
      key_id: keyId,
      key_secret: keySecret,
    });

    const order = await razorpay.orders.create({
      amount: serverCalculatedAmount,
      currency: "INR",
      receipt: `rcpt_${uid || "guest"}_${Date.now()}`,
      notes: { 
        plan: requestedPlan,
        userId: uid || "anonymous" 
      }
    });

    return NextResponse.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      receipt: order.receipt,
      plan: requestedPlan
    });
  } catch (error: any) {
    console.error("Razorpay order creation error:", error);
    return NextResponse.json(
      { error: "Unable to process payment order creation." },
      { status: 500 }
    );
  }
}
