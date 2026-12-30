import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { getCurrentUser, isAdminRole } from "@/lib/auth";
import { Question } from "@/models/Question";
import { QuestionReport } from "@/models/QuestionReport";
import { User } from "@/models/User";

const createReportSchema = z.object({
  questionId: z.string().min(1),
  issueType: z.enum([
    "wrong_answer",
    "typo",
    "unclear_explanation",
    "duplicate",
    "other",
  ]),
  description: z.string().trim().min(3, "Describe the issue briefly").max(1000),
  suggestedCorrectKey: z.enum(["A", "B", "C", "D"]).nullable().optional(),
});

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (!isAdminRole(user.role)) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }

    await connectDB();
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status") || "open";

    const filter: Record<string, unknown> = {};
    if (status !== "all") filter.status = status;

    const reports = await QuestionReport.find(filter)
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();

    const qIds = reports.map((r) => r.questionId);
    const uIds = reports.map((r) => r.reportedBy);

    const [questions, users] = await Promise.all([
      Question.find({ _id: { $in: qIds } }).lean(),
      User.find({ _id: { $in: uIds } }).select("name mobileLocal").lean(),
    ]);

    const qMap = new Map(questions.map((q) => [q._id.toString(), q]));
    const uMap = new Map(users.map((u) => [u._id.toString(), u]));

    return NextResponse.json({
      reports: reports.map((r) => {
        const q = qMap.get(r.questionId.toString());
        const u = uMap.get(r.reportedBy.toString());
        return {
          id: r._id.toString(),
          questionId: r.questionId.toString(),
          issueType: r.issueType,
          description: r.description,
          suggestedCorrectKey: r.suggestedCorrectKey ?? null,
          status: r.status,
          resolutionNote: r.resolutionNote ?? "",
          createdAt: r.createdAt,
          resolvedAt: r.resolvedAt ?? null,
          reporter: u
            ? { name: u.name, mobileLocal: u.mobileLocal }
            : { name: "Unknown", mobileLocal: "" },
          question: q ? { ...q, id: q._id.toString() } : null,
        };
      }),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to load reports" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const parsed = createReportSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid report" },
        { status: 400 }
      );
    }

    if (!mongoose.isValidObjectId(parsed.data.questionId)) {
      return NextResponse.json({ error: "Invalid question ID" }, { status: 400 });
    }

    await connectDB();
    const q = await Question.findById(parsed.data.questionId);
    if (!q) {
      return NextResponse.json({ error: "Question not found" }, { status: 404 });
    }

    const created = await QuestionReport.create({
      questionId: q._id,
      reportedBy: user._id,
      issueType: parsed.data.issueType,
      description: parsed.data.description,
      suggestedCorrectKey: parsed.data.suggestedCorrectKey ?? null,
      status: "open",
    });

    // Also flag question for admin attention if not already needs_review
    if (q.reviewStatus !== "needs_review") {
      q.reviewStatus = "needs_review";
      q.reviewNote = `Reported (${parsed.data.issueType}): ${parsed.data.description}`;
      await q.save();
    }

    return NextResponse.json(
      { ok: true, reportId: created._id.toString() },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to submit report" },
      { status: 500 }
    );
  }
}
