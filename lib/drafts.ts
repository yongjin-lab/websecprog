import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/mongodb";
import { AnonymousDraft as DraftModel } from "@/models/AnonymousDraft";
import { MAX_POST_LENGTH } from "@/lib/posts";

const DRAFT_COOKIE = "sns_draft";
const DRAFT_MAX_AGE = 60 * 60 * 24 * 7;
const TOKEN_PATTERN = /^[A-Za-z0-9_-]{40,50}$/;

export type AnonymousDraft = {
  content: string;
  expiresAt: string;
  updatedAt: string;
};

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

export async function getAnonymousDraft(): Promise<AnonymousDraft | null> {
  const store = await cookies();
  const token = store.get(DRAFT_COOKIE)?.value;
  if (!token || !TOKEN_PATTERN.test(token)) return null;

  await connectDB();
  const doc = await DraftModel.findOne({
    tokenHash: hashToken(token),
    expiresAt: { $gt: new Date() },
  }).lean<{ content: string; expiresAt: Date; updatedAt: Date } | null>();

  if (!doc) return null;
  return {
    content: doc.content,
    expiresAt: doc.expiresAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  };
}

export async function saveAnonymousDraft(content: string): Promise<void> {
  const store = await cookies();
  const existing = store.get(DRAFT_COOKIE)?.value;
  const token = existing && TOKEN_PATTERN.test(existing)
    ? existing
    : randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + DRAFT_MAX_AGE * 1000);

  await connectDB();
  await DraftModel.findOneAndUpdate(
    { tokenHash: hashToken(token) },
    { $set: { content, expiresAt } },
    { upsert: true, new: true, runValidators: true, setDefaultsOnInsert: true },
  );

  store.set(DRAFT_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DRAFT_MAX_AGE,
  });
}

export async function deleteAnonymousDraft(): Promise<void> {
  const store = await cookies();
  const token = store.get(DRAFT_COOKIE)?.value;
  if (token && TOKEN_PATTERN.test(token)) {
    await connectDB();
    await DraftModel.deleteOne({ tokenHash: hashToken(token) });
  }
  store.delete(DRAFT_COOKIE);
}

export function validatePostContent(content: string): string {
  const trimmed = content.trim();
  if (!trimmed) throw new Error("게시물 내용을 입력해주세요.");
  if (trimmed.length > MAX_POST_LENGTH) {
    throw new Error(`게시물은 ${MAX_POST_LENGTH}자까지 입력할 수 있습니다.`);
  }
  return trimmed;
}
