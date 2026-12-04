import { NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import { User } from "@/models/User";

export async function GET() {
  try {
    await connectDB();
    const employees = await User.find({ role: "employee", isActive: true })
      .select("_id name email phone")
      .sort({ name: 1 });
    return NextResponse.json({ employees });
  } catch (error) {
    console.error("GET /api/employees error:", error);
    return NextResponse.json(
      { error: "Failed to fetch employees" },
      { status: 500 }
    );
  }
}
