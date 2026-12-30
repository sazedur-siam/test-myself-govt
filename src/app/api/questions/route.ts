import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getCurrentUser, isAdminRole } from "@/lib/auth";
import { questionInputSchema } from "@/lib/validators";
import { computeQuestionContentHash } from "@/lib/scoring";
import { Question } from "@/models/Question";

export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const { searchParams } = new URL(req.url);
    const subject = searchParams.get("subject");
    const topic = searchParams.get("topic");
    const track = searchParams.get("track");
    const examPattern = searchParams.get("examPattern");
    const sourceCategory = searchParams.get("sourceCategory");
    const reviewStatus = searchParams.get("reviewStatus");
    const difficulty = searchParams.get("difficulty");
    const q = searchParams.get("q")?.trim();
    const page = Math.max(1, Number(searchParams.get("page") || 1));
    const limit = Math.min(100, Math.max(1, Number(searchParams.get("limit") || 25)));

    const filter: Record<string, unknown> = {};
    if (!isAdminRole(user.role)) {
      filter.status = "published";
    } else if (searchParams.get("status")) {
      filter.status = searchParams.get("status");
    }

    if (subject && subject !== "all") filter.subjectSlug = subject;
    if (topic && topic !== "all") filter.topicSlugs = topic;
    if (track && track !== "all") filter.applicableTracks = track;
    if (examPattern && examPattern !== "all") filter.examPattern = examPattern;
    if (sourceCategory && sourceCategory !== "all") filter.sourceCategory = sourceCategory;
    if (reviewStatus && reviewStatus !== "all") filter.reviewStatus = reviewStatus;
    if (difficulty && difficulty !== "all") filter.difficulty = difficulty;
    if (q) {
      filter.$or = [
        { "stem.markdown": { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
        { "explanation.markdown": { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
        { "examTags.raw": { $regex: q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), $options: "i" } },
      ];
    }

    const [items, total] = await Promise.all([
      Question.find(filter)
        .sort({ createdAt: -1 })
        .skip((page - 1) * limit)
        .limit(limit)
        .lean(),
      Question.countDocuments(filter),
    ]);

    return NextResponse.json({
      questions: items.map((item) => ({ ...item, id: item._id.toString() })),
      total,
      page,
      totalPages: Math.max(1, Math.ceil(total / limit)),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch questions" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (!isAdminRole(user.role)) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }

    const body = await req.json();
    const parsed = questionInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid question payload" },
        { status: 400 }
      );
    }

    await connectDB();
    const contentHash = computeQuestionContentHash(
      parsed.data.stem.markdown,
      parsed.data.options
    );

    const existing = await Question.findOne({ contentHash }).lean();
    if (existing) {
      return NextResponse.json(
        { error: "A duplicate question with identical text and options already exists." },
        { status: 409 }
      );
    }

    const created = await Question.create({
      ...parsed.data,
      contentHash,
      createdBy: user._id,
    });

    return NextResponse.json(
      { question: { ...created.toObject(), id: created._id.toString() } },
      { status: 201 }
    );
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create question" },
      { status: 500 }
    );
  }
}
