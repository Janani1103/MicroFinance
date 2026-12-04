import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import { Loan } from "@/models/Loan";
import { RepaymentSchedule } from "@/models/RepaymentSchedule";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    await connectDB();

    const loan = await Loan.findById(id).populate(
      "customerId",
      "customerId fullName phone"
    );
    if (!loan) {
      return NextResponse.json({ error: "Loan not found" }, { status: 404 });
    }

    const schedule = await RepaymentSchedule.find({ loanId: id }).sort({
      installmentNumber: 1,
    });

    return NextResponse.json({ loan, schedule });
  } catch (error) {
    console.error("GET /api/loans/[id]/schedule error:", error);
    return NextResponse.json(
      { error: "Failed to fetch repayment schedule" },
      { status: 500 }
    );
  }
}
