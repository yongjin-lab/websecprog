import { Schema, model, models } from "mongoose";

const reportSchema = new Schema(
  {
    postId: { type: Schema.Types.ObjectId, ref: "Post", required: true },
    reporterId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    reason: { type: String, required: true, trim: true, maxlength: 500 },
    status: { type: String, enum: ["pending", "reviewed"], default: "pending", index: true },
    resolution: { type: String, enum: ["hidden", "restored", "removed"], default: undefined },
    resolutionNote: { type: String, trim: true, maxlength: 500, default: "" },
    handledBy: { type: Schema.Types.ObjectId, ref: "User", default: undefined },
    handledAt: { type: Date, default: undefined },
  },
  { timestamps: true },
);

// 한 사용자가 같은 게시물을 신고함으로 도배하지 못하게 합니다.
reportSchema.index({ postId: 1, reporterId: 1 }, { unique: true });
reportSchema.index({ status: 1, createdAt: -1 });

export const Report = models.Report || model("Report", reportSchema);
