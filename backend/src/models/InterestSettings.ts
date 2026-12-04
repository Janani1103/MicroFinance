import mongoose, { Schema, Document, Model } from "mongoose";

export interface IInterestSettings extends Document {
  interestType: "flat" | "reducing";
  normalInterestRate: number;
  calculationBasis: "daily" | "monthly" | "loan_period";
  latePaymentInterestRate: number;
  arrearsInterestRate: number;
  penaltyMethod: "fixed" | "percentage";
  penaltyValue: number;
  gracePeriodDays: number;
  arrearsStartAfterDays: number;
  lateInterestFrequency: "daily" | "per_missed_installment";
  compoundingMethod: "simple" | "compound";
  maxPenaltyAmount: number;
  dailyCollectionEnabled?: boolean;
  partialPaymentsEnabled?: boolean;
  advancePaymentsEnabled?: boolean;
  allowMultipleActiveLoans?: boolean;
  guarantorRequired?: boolean;
  updatedAt: Date;
}

const InterestSettingsSchema = new Schema<IInterestSettings>(
  {
    interestType: { type: String, enum: ["flat", "reducing"], default: "flat" },
    normalInterestRate: { type: Number, default: 0.5 },
    calculationBasis: {
      type: String,
      enum: ["daily", "monthly", "loan_period"],
      default: "daily",
    },
    latePaymentInterestRate: { type: Number, default: 2 },
    arrearsInterestRate: { type: Number, default: 2 },
    penaltyMethod: {
      type: String,
      enum: ["fixed", "percentage"],
      default: "percentage",
    },
    penaltyValue: { type: Number, default: 2 },
    gracePeriodDays: { type: Number, default: 0 },
    arrearsStartAfterDays: { type: Number, default: 1 },
    lateInterestFrequency: {
      type: String,
      enum: ["daily", "per_missed_installment"],
      default: "daily",
    },
    compoundingMethod: {
      type: String,
      enum: ["simple", "compound"],
      default: "simple",
    },
    maxPenaltyAmount: { type: Number, default: 5000 },
    dailyCollectionEnabled: { type: Boolean, default: true },
    partialPaymentsEnabled: { type: Boolean, default: true },
    advancePaymentsEnabled: { type: Boolean, default: true },
    allowMultipleActiveLoans: { type: Boolean, default: true },
    guarantorRequired: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export const InterestSettings: Model<IInterestSettings> =
  mongoose.models.InterestSettings ||
  mongoose.model<IInterestSettings>("InterestSettings", InterestSettingsSchema);
