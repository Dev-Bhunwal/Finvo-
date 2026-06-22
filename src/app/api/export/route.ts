import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { data, format, filename } = await req.json();

    if (format === "csv") {
      return new NextResponse(data, {
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": `attachment; filename=${filename || "export.csv"}`,
        },
      });
    }

    return NextResponse.json({ success: true, message: "Export compiled successfully" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to compile export data" }, { status: 500 });
  }
}
