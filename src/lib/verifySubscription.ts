import { adminAuth, adminDb } from "./firebaseAdmin";

export type VerificationResult =
  | { success: true; uid: string; plan: string; status: string }
  | { success: false; statusCode: 401 | 403 | 500; error: string };

/**
 * Reusable server-side helper to verify Firebase ID Token and check user's Pro/Admin subscription status in Firestore.
 * Enforces safe default-deny: missing fields, missing documents, or unhandled Firestore errors default to denial.
 * Strictly disables mock tokens in production builds.
 */
export async function verifySubscription(req: Request): Promise<VerificationResult> {
  let token: string | null = null;
  const isDev = process.env.NODE_ENV === "development";

  try {
    // 1. Extract Bearer token from Authorization header or request body
    const authHeader = req.headers.get("authorization");
    if (authHeader && authHeader.startsWith("Bearer ")) {
      token = authHeader.split("Bearer ")[1].trim();
    }

    if (!token) {
      try {
        const clonedReq = req.clone();
        const body = await clonedReq.json();
        if (body && typeof body.idToken === "string") {
          token = body.idToken.trim();
        }
      } catch {
        // Body was not JSON or cloning was unavailable
      }
    }

    if (!token) {
      return {
        success: false,
        statusCode: 401,
        error: "Authentication token required. Please provide a valid Firebase ID token.",
      };
    }

    let uid: string | null = null;

    // 2. Verify token with Firebase Admin Auth
    if (adminAuth) {
      try {
        const decodedToken = await adminAuth.verifyIdToken(token);
        uid = decodedToken.uid;
      } catch (err: any) {
        // Simulation / mock tokens strictly restricted to development mode
        if (isDev && (token === "mock_pro_token" || token.startsWith("mock_user_pro"))) {
          uid = "mock_user_pro";
        } else if (isDev && (token === "mock_free_token" || token.startsWith("mock_user_free"))) {
          uid = "mock_user_free";
        } else {
          return {
            success: false,
            statusCode: 401,
            error: "Invalid or expired authentication token. Please sign in again.",
          };
        }
      }
    } else {
      // Unconfigured Admin Auth fallback mode — strictly disallowed in production
      if (!isDev) {
        return {
          success: false,
          statusCode: 500,
          error: "Server authentication service configuration error.",
        };
      }
      if (token === "mock_free_token" || token.includes("free")) {
        uid = "mock_user_free";
      } else {
        uid = token.replace("bearer_", "").replace("token_", "") || "mock_user_pro";
      }
    }

    if (!uid) {
      return {
        success: false,
        statusCode: 401,
        error: "Failed to extract user ID from authentication token.",
      };
    }

    // 3. Server-side Subscription Verification directly from Firestore with safe default-deny
    let subscriptionPlan: string | undefined = undefined;
    let subscriptionStatus: string | undefined = undefined;

    if (adminDb && !uid.startsWith("mock_")) {
      try {
        const userDoc = await adminDb.collection("users").doc(uid).get();
        if (!userDoc.exists) {
          // Safe Default Deny: Document does not exist
          return {
            success: false,
            statusCode: 403,
            error: "User account profile not found. Access denied.",
          };
        }
        const userData = userDoc.data();
        subscriptionPlan = userData?.subscriptionPlan;
        subscriptionStatus = userData?.subscriptionStatus;
      } catch (dbError: any) {
        console.error("Firestore user subscription fetch error:", dbError);
        return {
          success: false,
          statusCode: 500,
          error: "Server error occurred while checking subscription status.",
        };
      }
    } else if (isDev) {
      // Simulation / Sandbox mock mapping in development mode
      if (uid === "mock_user_free" || token.includes("free")) {
        subscriptionPlan = "free";
        subscriptionStatus = "active";
      } else {
        subscriptionPlan = "pro";
        subscriptionStatus = "active";
      }
    } else {
      return {
        success: false,
        statusCode: 403,
        error: "Access denied.",
      };
    }

    // 4. Enforce Safe Default Deny for plan and status checks
    const normalizedPlan = (subscriptionPlan || "").toLowerCase();
    const normalizedStatus = (subscriptionStatus || "").toLowerCase();
    const isProOrAdmin = (normalizedPlan === "pro" || normalizedPlan === "premium" || normalizedPlan === "admin");

    if (!subscriptionPlan || !subscriptionStatus || !isProOrAdmin || normalizedStatus !== "active") {
      return {
        success: false,
        statusCode: 403,
        error: "Access denied. Active Pro or Admin subscription required for this feature.",
      };
    }

    return {
      success: true,
      uid,
      plan: normalizedPlan,
      status: normalizedStatus,
    };
  } catch (error: any) {
    console.error("Unhandled error in verifySubscription middleware:", error);
    return {
      success: false,
      statusCode: 500,
      error: "Internal server authentication error.",
    };
  }
}
