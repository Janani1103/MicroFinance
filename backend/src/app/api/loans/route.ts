import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import { Loan } from "@/models/Loan";
import { LoanProduct } from "@/models/LoanProduct";
import { AuditLog } from "@/models/AuditLog";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status");
    const assignedEmployeeId = searchParams.get("assignedEmployeeId");

    const filter: Record<string, unknown> = {};
    if (status) filter.status = status;
    if (assignedEmployeeId) filter.assignedEmployeeId = assignedEmployeeId;

    const loans = await Loan.find(filter)
      .populate("customerId", "customerId fullName phone")
      .populate("loanProductId", "name durationDays")
      .sort({ createdAt: -1 });

    return NextResponse.json({ loans });
  } catch (error) {
    console.error("GET /api/loans error:", error);
    return NextResponse.json(
      { error: "Failed to fetch loans" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customerId, loanProductId, principalAmount, notes } = body;

    if (!customerId || !loanProductId || !principalAmount) {
      return NextResponse.json(
        { error: "customerId, loanProductId, and principalAmount are required" },
        { status: 400 }
      );
    }

    await connectDB();
    const product = await LoanProduct.findById(loanProductId);
    if (!product) {
      return NextResponse.json(
        { error: "Loan product not found" },
        { status: 404 }
      );
    }

    const principal = Number(principalAmount);
    const totalInterest =
      principal * (product.dailyInterestRate / 100) * product.durationDays;
    const totalPayable = Math.round((principal + totalInterest) * 100) / 100;
    const dailyInstallment =
      Math.round((totalPayable / product.durationDays) * 100) / 100;

    const count = await Loan.countDocuments();
    const loanId = `LN-${String(count + 1).padStart(5, "0")}`;

    const loan = await Loan.create({
      loanId,
      customerId,
      loanProductId,
      principalAmount: principal,
      durationDays: product.durationDays,
      dailyInterestRate: product.dailyInterestRate,
      arrearsInterestRate: product.arrearsInterestRate,
      documentChargePercent: product.documentChargePercent,
      dailyInstallment,
      totalPayable,
      remainingBalance: totalPayable,
      status: "pending",
      notes,
    });

    return NextResponse.json({ loan }, { status: 201 });
  } catch (error) {
    console.error("POST /api/loans error:", error);
    return NextResponse.json(
      { error: "Failed to apply for loan" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { loanId, status, assignedEmployeeId, approvedAmount, approvalNotes } = body;

    if (!loanId || !status) {
      return NextResponse.json(
        { error: "loanId and status are required" },
        { status: 400 }
      );
    }

    await connectDB();
    const existingLoan = await Loan.findById(loanId);
    if (!existingLoan) {
      return NextResponse.json({ error: "Loan not found" }, { status: 404 });
    }

    const update: Record<string, unknown> = { status };
    if (assignedEmployeeId) update.assignedEmployeeId = assignedEmployeeId;

    if (status === "active" || status === "approved") {
      const finalAmount = Number(approvedAmount || existingLoan.principalAmount);
      const totalInterest =
        finalAmount *
        (existingLoan.dailyInterestRate / 100) *
        existingLoan.durationDays;
      const totalPayable = Math.round((finalAmount + totalInterest) * 100) / 100;
      const dailyInstallment =
        Math.round((totalPayable / existingLoan.durationDays) * 100) / 100;

      update.approvedAmount = finalAmount;
      update.totalPayable = totalPayable;
      update.dailyInstallment = dailyInstallment;
      update.remainingBalance = totalPayable;
      update.approvedBy = "Admin";
      update.approvedAt = new Date();
      if (approvalNotes) update.approvalNotes = approvalNotes;
    } else if (approvalNotes) {
      update.approvalNotes = approvalNotes;
    }

    const loan = await Loan.findByIdAndUpdate(loanId, update, { new: true });

    await AuditLog.create({
      action: status === "rejected" ? "REJECT_LOAN" : "APPROVE_LOAN",
      entityType: "Loan",
      entityId: existingLoan.loanId,
      previousValue: existingLoan.status,
      newValue: status,
      remarks: approvalNotes || `Loan ${status}`,
    });

    return NextResponse.json({ loan });
  } catch (error) {
    console.error("PATCH /api/loans error:", error);
    return NextResponse.json(
      { error: "Failed to update loan" },
      { status: 500 }
    );
  }
}
