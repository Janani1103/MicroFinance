import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/config/db";
import { Customer } from "@/models/Customer";

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const assignedEmployeeId = searchParams.get("assignedEmployeeId");
    const accountStatus = searchParams.get("accountStatus");
    const verificationStatus = searchParams.get("verificationStatus");
    const q = searchParams.get("q");

    const filter: Record<string, unknown> = { isActive: true };
    if (assignedEmployeeId) filter.assignedEmployeeId = assignedEmployeeId;
    if (accountStatus) filter.accountStatus = accountStatus;
    if (verificationStatus) filter.verificationStatus = verificationStatus;
    if (q) {
      const regex = new RegExp(q, "i");
      filter.$or = [
        { customerId: regex },
        { fullName: regex },
        { nic: regex },
        { phone: regex },
      ];
    }

    const customers = await Customer.find(filter)
      .populate("assignedEmployeeId", "name email")
      .sort({ createdAt: -1 });

    return NextResponse.json({ customers });
  } catch (error) {
    console.error("GET /api/customers error:", error);
    return NextResponse.json(
      { error: "Failed to fetch customers" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fullName, nic, phone, address } = body;

    if (!fullName || !nic || !phone || !address) {
      return NextResponse.json(
        { error: "Full name, NIC, phone, and address are required" },
        { status: 400 }
      );
    }

    await connectDB();
    const existingDuplicate = await Customer.findOne({
      $or: [{ nic: nic.trim() }, { phone: phone.trim() }],
    });
    if (existingDuplicate) {
      return NextResponse.json(
        {
          error: `Duplicate detected: A customer with this NIC or Mobile already exists (${existingDuplicate.customerId}).`,
        },
        { status: 409 }
      );
    }

    const count = await Customer.countDocuments();
    const customerId = `CUST-${String(count + 1).padStart(4, "0")}`;

    const customer = await Customer.create({
      ...body,
      customerId,
      monthlyIncome: Number(body.monthlyIncome) || 0,
      otherIncome: Number(body.otherIncome) || 0,
      monthlyExpenses: Number(body.monthlyExpenses) || 0,
      dailyIncome: Number(body.dailyIncome) || 0,
      assignedEmployeeId: body.assignedEmployeeId || undefined,
      accountStatus: "active",
      verificationStatus: "pending",
    });

    return NextResponse.json({ customer }, { status: 201 });
  } catch (error) {
    console.error("POST /api/customers error:", error);
    return NextResponse.json(
      { error: "Failed to create customer" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json(
        { error: "Customer id is required" },
        { status: 400 }
      );
    }

    await connectDB();
    const customer = await Customer.findByIdAndUpdate(id, updates, {
      new: true,
    }).populate("assignedEmployeeId", "name email");

    if (!customer) {
      return NextResponse.json(
        { error: "Customer not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ customer });
  } catch (error) {
    console.error("PATCH /api/customers error:", error);
    return NextResponse.json(
      { error: "Failed to update customer" },
      { status: 500 }
    );
  }
}
