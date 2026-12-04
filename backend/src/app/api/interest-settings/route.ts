import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import { InterestSettings } from "@/models/InterestSettings";

export async function GET() {
  try {
    await connectDB();
    let settings = await InterestSettings.findOne();
    if (!settings) {
      settings = await InterestSettings.create({});
    }
    return NextResponse.json({ settings });
  } catch (error) {
    console.error("GET /api/interest-settings error:", error);
    return NextResponse.json(
      { error: "Failed to fetch interest settings" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    await connectDB();

    let settings = await InterestSettings.findOne();
    if (!settings) {
      settings = await InterestSettings.create(body);
    } else {
      Object.assign(settings, body);
      await settings.save();
    }

    return NextResponse.json({ settings });
  } catch (error) {
    console.error("POST /api/interest-settings error:", error);
    return NextResponse.json(
      { error: "Failed to save interest settings" },
      { status: 500 }
    );
  }
}
