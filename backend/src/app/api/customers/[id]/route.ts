import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import { Customer } from "@/models/Customer";
import { Loan } from "@/models/Loan";
import { Collection } from "@/models/Collection";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    await connectDB();

    const customer = await Customer.findById(id).populate(
      "assignedEmployeeId",
      "name email phone"
    );

    if (!customer) {
      return NextResponse.json(
        { error: "Customer not found" },
        { status: 404 }
      );
    }

    const loans = await Loan.find({ customerId: id })
      .populate("loanProductId", "name durationDays")
      .sort({ createdAt: -1 });

    const collections = await Collection.find({ customerId: id })
      .populate("loanId", "loanId dailyInstallment")
      .populate("employeeId", "name")
      .sort({ collectedAt: -1 });

    const totalLoans = loans.reduce((sum, l) => sum + l.principalAmount, 0);
    const outstandingBalance = loans.reduce(
      (sum, l) => sum + l.remainingBalance,
      0
    );
    const totalPaid = collections.reduce((sum, c) => sum + c.amountPaid, 0);
    const totalArrears = 0;

    return NextResponse.json({
      customer,
      loans,
      collections,
      summary: {
        totalLoans,
        outstandingBalance,
        totalPaid,
        totalArrears,
      },
    });
  } catch (error) {
    console.error("GET /api/customers/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch customer profile" },
      { status: 500 }
    );
  }
}
