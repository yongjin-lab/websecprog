import { Schema, model, models } from "mongoose";

const postSchema = new Schema(
  {
    authorId: { type: Schema.Types.ObjectId, ref: "User", required: true, index: true },
    authorName: { type: String, required: true, trim: true, maxlength: 80 },
    content: { type: String, required: true, trim: true, maxlength: 1000 },
    status: { type: String, enum: ["published", "hidden"], default: "published", index: true },
  },
  { timestamps: true },
);

postSchema.index({ status: 1, createdAt: -1 });
postSchema.index({ authorId: 1, createdAt: -1 });

export const Post = models.Post || model("Post", postSchema);
