import { Schema, model, models } from "mongoose";

const anonymousDraftSchema = new Schema(
  {
    // 쿠키에 든 무작위 토큰 자체는 DB에 저장하지 않고 해시만 저장합니다.
    tokenHash: { type: String, required: true, unique: true },
    content: { type: String, required: true, trim: true, maxlength: 1000 },
    expiresAt: { type: Date, required: true },
  },
  { timestamps: true },
);

// MongoDB가 만료된 초안을 정리합니다. 조회 시에도 expiresAt을 확인합니다.
anonymousDraftSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export const AnonymousDraft = models.AnonymousDraft || model("AnonymousDraft", anonymousDraftSchema);
