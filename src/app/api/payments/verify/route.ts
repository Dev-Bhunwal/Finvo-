import { NextResponse } from "next/server";
import crypto from "crypto";
import { adminAuth, adminDb } from "@/lib/firebaseAdmin";

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    let uid: string | null = null;

    if (authHeader && authHeader.startsWith("Bearer ")) {
      const token = authHeader.split("Bearer ")[1].trim();
      if (adminAuth) {
        try {
          const decoded = await adminAuth.verifyIdToken(token);
          uid = decoded.uid;
        } catch {
          // invalid token
        }
      } else if (process.env.NODE_ENV === "development") {
        uid = "dev_user";
      }
    }

    const { razorpay_order_id, razorpay_payment_id, razorpay_signature, plan } = await req.json().catch(() => ({}));

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { success: false, error: "Missing required payment verification parameters." },
        { status: 400 }
      );
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return NextResponse.json(
        { success: false, error: "Payment verification service is unavailable." },
        { status: 503 }
      );
    }

    // Verify Razorpay HMAC signature
    const hmac = crypto.createHmac("sha256", keySecret);
    hmac.update(razorpay_order_id + "|" + razorpay_payment_id);
    const generatedSignature = hmac.digest("hex");

    if (generatedSignature !== razorpay_signature) {
      return NextResponse.json(
        { success: false, error: "Payment signature verification failed. Untrusted payment." },
        { status: 400 }
      );
    }

    // Server-side upgrade of user's subscription record in Firestore if authenticated
    if (adminDb && uid && !uid.startsWith("dev_")) {
      try {
        const userRef = adminDb.collection("users").doc(uid);
        await userRef.set(
          {
            subscriptionPlan: plan || "pro",
            subscriptionStatus: "active",
            isPremium: true,
            updatedAt: new Date().toISOString(),
            lastPayment: {
              orderId: razorpay_order_id,
              paymentId: razorpay_payment_id,
              date: new Date().toISOString(),
            },
          },
          { merge: true }
        );
      } catch (dbError) {
        console.error("Firestore user subscription upgrade error:", dbError);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Payment verified and subscription activated successfully.",
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
    });
  } catch (error: any) {
    console.error("Razorpay verification error:", error);
    return NextResponse.json(
      { success: false, error: "Payment verification failed." },
      { status: 500 }
    );
  }
}
