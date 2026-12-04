import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import { Loan } from "@/models/Loan";
import { AuditLog } from "@/models/AuditLog";
import { RepaymentSchedule } from "@/models/RepaymentSchedule";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      loanId,
      disbursementMethod,
      bankAccount,
      transactionRef,
      disbursedBy,
    } = body;

    if (!loanId || !disbursementMethod) {
      return NextResponse.json(
        { error: "loanId and disbursementMethod are required" },
        { status: 400 }
      );
    }

    await connectDB();
    const loan = await Loan.findById(loanId);
    if (!loan || loan.status !== "approved") {
      return NextResponse.json(
        { error: "Approved loan not found" },
        { status: 404 }
      );
    }

    loan.status = "active";
    await loan.save();

    // Auto-generate daily repayment schedule
    const existingSchedule = await RepaymentSchedule.countDocuments({
      loanId: loan._id,
    });
    if (existingSchedule === 0) {
      const startDate = new Date();
      const items = [];
      for (let i = 1; i <= loan.durationDays; i++) {
        const dueDate = new Date(startDate);
        dueDate.setDate(startDate.getDate() + i);
        items.push({
          loanId: loan._id,
          installmentNumber: i,
          dueDate,
          amount: loan.dailyInstallment,
          paidAmount: 0,
          status: "pending",
        });
      }
      await RepaymentSchedule.insertMany(items);
    }

    await AuditLog.create({
      action: "DISBURSE_LOAN",
      entityType: "Loan",
      entityId: loan.loanId,
      previousValue: "approved",
      newValue: "active",
      performedBy: disbursedBy || "Admin",
      remarks: `Disbursed Rs. ${loan.approvedAmount || loan.principalAmount} via ${disbursementMethod}${
        bankAccount ? ` (${bankAccount})` : ""
      }${transactionRef ? ` Ref: ${transactionRef}` : ""}`,
    });

    return NextResponse.json({ loan });
  } catch (error) {
    console.error("POST /api/loans/disburse error:", error);
    return NextResponse.json(
      { error: "Failed to disburse loan" },
      { status: 500 }
    );
  }
}
