import mongoose, { Schema, Document, Model } from "mongoose";

export interface ILoanProduct extends Document {
  name: string;
  productCode?: string;
  minLoanAmount?: number;
  maxLoanAmount?: number;
  durationDays: number;
  minDurationDays?: number;
  maxDurationDays?: number;
  interestMethod: "flat" | "reducing";
  repaymentMethod: "daily" | "weekly" | "monthly";
  dailyInterestRate: number;
  arrearsInterestRate: number;
  documentChargePercent: number;
  minDocumentCharge: number;
  maxDocumentCharge: number;
  gracePeriodDays: number;
  penaltyAmount: number;
  guarantorRequired?: boolean;
  earlySettlementAllowed?: boolean;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const LoanProductSchema = new Schema<ILoanProduct>(
  {
    name: { type: String, required: true, trim: true },
    productCode: { type: String, trim: true },
    minLoanAmount: { type: Number, default: 5000 },
    maxLoanAmount: { type: Number, default: 500000 },
    durationDays: { type: Number, required: true },
    minDurationDays: { type: Number, default: 30 },
    maxDurationDays: { type: Number, default: 180 },
    interestMethod: { type: String, enum: ["flat", "reducing"], default: "flat" },
    repaymentMethod: { type: String, enum: ["daily", "weekly", "monthly"], default: "daily" },
    dailyInterestRate: { type: Number, required: true },
    arrearsInterestRate: { type: Number, required: true, default: 2 },
    documentChargePercent: { type: Number, required: true, default: 10 },
    minDocumentCharge: { type: Number, default: 0 },
    maxDocumentCharge: { type: Number, default: 0 },
    gracePeriodDays: { type: Number, default: 0 },
    penaltyAmount: { type: Number, default: 0 },
    guarantorRequired: { type: Boolean, default: true },
    earlySettlementAllowed: { type: Boolean, default: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const LoanProduct: Model<ILoanProduct> =
  mongoose.models.LoanProduct ||
  mongoose.model<ILoanProduct>("LoanProduct", LoanProductSchema);
