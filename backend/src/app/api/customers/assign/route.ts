import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import { Customer } from "@/models/Customer";
import { AuditLog } from "@/models/AuditLog";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { customerIds, employeeId, remarks } = body;

    if (!Array.isArray(customerIds) || customerIds.length === 0) {
      return NextResponse.json(
        { error: "customerIds array is required" },
        { status: 400 }
      );
    }

    await connectDB();
    const assignedDate = new Date().toISOString().split("T")[0];

    for (const cid of customerIds) {
      const existing = await Customer.findById(cid);
      if (!existing) continue;

      const prevEmp = existing.assignedEmployeeId
        ? existing.assignedEmployeeId.toString()
        : "Unassigned";

      existing.assignedEmployeeId = employeeId || undefined;
      existing.assignedDate = employeeId ? assignedDate : undefined;
      await existing.save();

      await AuditLog.create({
        action: employeeId ? "ASSIGN_EMPLOYEE" : "REMOVE_ASSIGNMENT",
        entityType: "Customer",
        entityId: existing.customerId,
        previousValue: prevEmp,
        newValue: employeeId || "Unassigned",
        remarks: remarks || "Customer assignment updated",
      });
    }

    return NextResponse.json({
      message: `Updated assignment for ${customerIds.length} customer(s)`,
    });
  } catch (error) {
    console.error("POST /api/customers/assign error:", error);
    return NextResponse.json(
      { error: "Failed to assign customers" },
      { status: 500 }
    );
  }
}
