import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function GET() {
  try {
    // Check in public/apk/app-release.apk or apk/app-release.apk
    let filePath = path.join(process.cwd(), "public", "apk", "app-release.apk");
    if (!fs.existsSync(filePath)) {
      filePath = path.join(process.cwd(), "apk", "app-release.apk");
    }

    if (!fs.existsSync(filePath)) {
      return new NextResponse("APK file not found", { status: 404 });
    }

    const fileStream = fs.createReadStream(filePath);
    const stats = fs.statSync(filePath);

    // Stream the response for optimal memory usage
    // @ts-expect-error - ReadableStream type compatibility with Next.js Response
    return new NextResponse(fileStream, {
      headers: {
        "Content-Type": "application/vnd.android.package-archive",
        "Content-Disposition": 'attachment; filename="Finvo-v2.4.0.apk"',
        "Content-Length": stats.size.toString(),
        "Cache-Control": "public, max-age=3600, must-revalidate",
      },
    });
  } catch (error) {
    console.error("Error serving APK download:", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
