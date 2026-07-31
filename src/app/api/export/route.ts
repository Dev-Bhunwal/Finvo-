import { NextResponse } from "next/server";
import { verifySubscription } from "@/lib/verifySubscription";

export async function POST(req: Request) {
  try {
    const reqClone = req.clone();
    const verification = await verifySubscription(req);

    if (!verification.success) {
      return NextResponse.json(
        { error: verification.error },
        { status: verification.statusCode }
      );
    }

    // Process export format for authorized user
    const { data, format, filename } = await reqClone.json().catch(() => ({}));

    if (format === "csv") {
      return new NextResponse(data || "", {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": `attachment; filename=${filename || "export.csv"}`,
        },
      });
    }

    return NextResponse.json({
      success: true,
      message: "Export compiled successfully",
      uid: verification.uid,
    });
  } catch (error: any) {
    console.error("Export API error:", error);
    return NextResponse.json({ error: "Failed to compile export data" }, { status: 500 });
  }
}
