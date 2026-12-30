import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { getCurrentUser, isAdminRole } from "@/lib/auth";
import { computeQuestionContentHash } from "@/lib/scoring";
import { Question } from "@/models/Question";
import { QuestionReport } from "@/models/QuestionReport";

const resolveSchema = z.object({
  status: z.enum(["resolved", "dismissed", "open"]),
  resolutionNote: z.string().max(1000).optional(),
  questionFix: z
    .object({
      stemMarkdown: z.string().min(3).optional(),
      options: z
        .array(
          z.object({
            key: z.enum(["A", "B", "C", "D"]),
            markdown: z.string().min(1),
          })
        )
        .length(4)
        .optional(),
      correctKey: z.enum(["A", "B", "C", "D"]).optional(),
      explanationMarkdown: z.string().optional(),
      subjectSlug: z.string().min(1).optional(),
    })
    .optional(),
});

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (!isAdminRole(user.role)) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }

    const { id } = await context.params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid report ID" }, { status: 400 });
    }

    const body = await req.json();
    const parsed = resolveSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid payload" },
        { status: 400 }
      );
    }

    await connectDB();
    const report = await QuestionReport.findById(id);
    if (!report) {
      return NextResponse.json({ error: "Report not found" }, { status: 404 });
    }

    if (parsed.data.questionFix) {
      const q = await Question.findById(report.questionId);
      if (q) {
        const fix = parsed.data.questionFix;
        if (fix.stemMarkdown !== undefined) q.stem.markdown = fix.stemMarkdown;
        if (fix.options !== undefined) {
          q.options = fix.options.map((o) => ({
            key: o.key,
            markdown: o.markdown,
            imageUrl: null,
          }));
        }
        if (fix.correctKey !== undefined) q.correctKey = fix.correctKey;
        if (fix.explanationMarkdown !== undefined) {
          q.explanation.markdown = fix.explanationMarkdown;
        }
        if (fix.subjectSlug !== undefined) q.subjectSlug = fix.subjectSlug;
        q.contentHash = computeQuestionContentHash(q.stem.markdown, q.options);
        q.reviewStatus = "verified";
        q.reviewNote = null;
        await q.save();
      }
    }

    report.status = parsed.data.status;
    if (parsed.data.resolutionNote !== undefined) {
      report.resolutionNote = parsed.data.resolutionNote;
    }
    report.resolvedBy = user._id;
    report.resolvedAt = new Date();
    await report.save();

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update report" },
      { status: 500 }
    );
  }
}
