import mongoose, { Schema, Document, Model } from "mongoose";

export interface IRepaymentSchedule extends Document {
  loanId: mongoose.Types.ObjectId;
  installmentNumber: number;
  dueDate: Date;
  amount: number;
  paidAmount: number;
  status: "pending" | "paid" | "partial" | "missed";
  createdAt: Date;
  updatedAt: Date;
}

const RepaymentScheduleSchema = new Schema<IRepaymentSchedule>(
  {
    loanId: { type: Schema.Types.ObjectId, ref: "Loan", required: true },
    installmentNumber: { type: Number, required: true },
    dueDate: { type: Date, required: true },
    amount: { type: Number, required: true },
    paidAmount: { type: Number, default: 0 },
    status: {
      type: String,
      enum: ["pending", "paid", "partial", "missed"],
      default: "pending",
    },
  },
  { timestamps: true }
);

export const RepaymentSchedule: Model<IRepaymentSchedule> =
  mongoose.models.RepaymentSchedule ||
  mongoose.model<IRepaymentSchedule>(
    "RepaymentSchedule",
    RepaymentScheduleSchema
  );
