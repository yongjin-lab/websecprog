import "server-only";
import { Types } from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { Post as PostModel } from "@/models/Post";

export const MAX_POST_LENGTH = 1000;

export type Post = {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  status: "published" | "hidden";
  createdAt: string;
  updatedAt: string;
};

type PostDoc = {
  _id: unknown;
  authorId: unknown;
  authorName: string;
  content: string;
  status: "published" | "hidden";
  createdAt: Date;
  updatedAt: Date;
};

function toPost(doc: PostDoc): Post {
  return {
    id: String(doc._id),
    authorId: String(doc.authorId),
    authorName: doc.authorName,
    content: doc.content,
    status: doc.status,
    createdAt: doc.createdAt.toISOString(),
    updatedAt: doc.updatedAt.toISOString(),
  };
}

export async function getPublishedPosts(): Promise<Post[]> {
  await connectDB();
  const docs = await PostModel.find({ status: "published" })
    .sort({ createdAt: -1 })
    .limit(50)
    .lean<PostDoc[]>();
  return docs.map(toPost);
}

export async function getPost(id: string): Promise<Post | null> {
  if (!Types.ObjectId.isValid(id)) return null;
  await connectDB();
  const doc = await PostModel.findById(id).lean<PostDoc | null>();
  return doc ? toPost(doc) : null;
}

export async function getPostsByAuthor(authorId: string): Promise<Post[]> {
  if (!Types.ObjectId.isValid(authorId)) return [];
  await connectDB();
  const docs = await PostModel.find({ authorId }).sort({ updatedAt: -1 }).lean<PostDoc[]>();
  return docs.map(toPost);
}

export async function createPost(input: {
  authorId: string;
  authorName: string;
  content: string;
}): Promise<Post> {
  await connectDB();
  const doc = await PostModel.create({ ...input, status: "published" });
  return toPost(doc.toObject() as PostDoc);
}

export async function updateOwnPost(id: string, authorId: string, content: string): Promise<boolean> {
  if (!Types.ObjectId.isValid(id) || !Types.ObjectId.isValid(authorId)) return false;
  await connectDB();
  const result = await PostModel.updateOne(
    { _id: id, authorId, status: "published" },
    { $set: { content } },
    { runValidators: true },
  );
  // 같은 내용을 다시 저장해 modifiedCount가 0이어도 소유자 조건이 맞으면 성공입니다.
  return result.matchedCount === 1;
}

export async function deleteOwnPost(id: string, authorId: string): Promise<boolean> {
  if (!Types.ObjectId.isValid(id) || !Types.ObjectId.isValid(authorId)) return false;
  await connectDB();
  const result = await PostModel.deleteOne({ _id: id, authorId });
  return result.deletedCount === 1;
}
