import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    advertiser: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    budget: { type: Number, required: true, min: 0 },
    impressionsServed: { type: Number, default: 0 },
    targetCountries: { type: [String], required: true },
    status: {
      type: String,
      enum: ["active", "paused", "ended"],
      default: "active",
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    id: true,
  },
);

export default mongoose.model("Campaign", campaignSchema);
