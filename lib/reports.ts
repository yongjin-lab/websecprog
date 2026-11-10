import "server-only";
import mongoose, { Types } from "mongoose";
import { connectDB } from "@/lib/mongodb";
import { Post as PostModel } from "@/models/Post";
import { Report as ReportModel } from "@/models/Report";
import type { Post } from "@/lib/posts";

type ReportDoc = {
  _id: unknown;
  postId: unknown;
  reporterId: unknown;
  reason: string;
  status: "pending" | "reviewed";
  resolution?: "hidden" | "restored" | "removed";
  resolutionNote?: string;
  handledBy?: unknown;
  handledAt?: Date;
  createdAt: Date;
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

export async function createReport(input: { postId: string; reporterId: string; reason: string }) {
  await connectDB();
  return ReportModel.create(input);
}

export async function getPendingReports() {
  await connectDB();
  const reports = await ReportModel.find({ status: "pending" })
    .sort({ createdAt: 1 })
    .limit(100)
    .lean<ReportDoc[]>();
  const postIds = reports.map((report) => report.postId);
  const posts = postIds.length
    ? await PostModel.find({ _id: { $in: postIds } }).lean<PostDoc[]>()
    : [];
  const postMap = new Map(posts.map((post) => [String(post._id), toPost(post)]));

  return reports.map((report) => ({
    id: String(report._id),
    postId: String(report.postId),
    reporterId: String(report.reporterId),
    reason: report.reason,
    createdAt: report.createdAt.toISOString(),
    post: postMap.get(String(report.postId)) ?? null,
  }));
}

export async function resolveReport(input: {
  reportId: string;
  handledBy: string;
  resolution: "hidden" | "restored" | "removed";
  note: string;
}): Promise<{ postId: string } | null> {
  if (!Types.ObjectId.isValid(input.reportId) || !Types.ObjectId.isValid(input.handledBy)) return null;
  await connectDB();
  const session = await mongoose.startSession();
  let result: { postId: string } | null = null;

  try {
    await session.withTransaction(async () => {
      result = null;
      const report = await ReportModel.findOneAndUpdate(
        { _id: input.reportId, status: "pending" },
        {
          $set: {
            status: "reviewed",
            handledBy: input.handledBy,
            handledAt: new Date(),
            resolution: input.resolution,
            resolutionNote: input.note,
          },
        },
        { new: true, runValidators: true, session },
      ).lean<{ postId: unknown } | null>();

      if (!report) return;
      const postId = String(report.postId);
      if (input.resolution === "removed") {
        await PostModel.deleteOne({ _id: postId }, { session });
      } else {
        await PostModel.updateOne(
          { _id: postId },
          { $set: { status: input.resolution === "hidden" ? "hidden" : "published" } },
          { runValidators: true, session },
        );
      }
      result = { postId };
    });
    return result;
  } finally {
    await session.endSession();
  }
}
