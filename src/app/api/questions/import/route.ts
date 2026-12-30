import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getCurrentUser, isAdminRole } from "@/lib/auth";
import { bulkImportSchema } from "@/lib/validators";
import { computeQuestionContentHash } from "@/lib/scoring";
import { Question } from "@/models/Question";

export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    if (!isAdminRole(user.role)) {
      return NextResponse.json({ error: "Admin access required" }, { status: 403 });
    }

    const body = await req.json();
    const parsed = bulkImportSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Validation failed on import payload",
          details: parsed.error.issues.slice(0, 10),
        },
        { status: 400 }
      );
    }

    await connectDB();

    const prepared = parsed.data.questions.map((q) => ({
      ...q,
      contentHash: computeQuestionContentHash(q.stem.markdown, q.options),
      createdBy: user._id,
    }));

    const hashes = prepared.map((p) => p.contentHash);
    const existingDocs = await Question.find(
      { contentHash: { $in: hashes } },
      { contentHash: 1 }
    ).lean();
    const existingSet = new Set(existingDocs.map((d) => d.contentHash));

    const seenInBatch = new Set<string>();
    const toInsert = [];
    let skippedDuplicates = 0;

    for (const item of prepared) {
      if (existingSet.has(item.contentHash) || seenInBatch.has(item.contentHash)) {
        skippedDuplicates += 1;
        continue;
      }
      seenInBatch.add(item.contentHash);
      toInsert.push(item);
    }

    let inserted = 0;
    if (toInsert.length > 0) {
      const res = await Question.insertMany(toInsert, { ordered: false });
      inserted = res.length;
    }

    return NextResponse.json({
      ok: true,
      received: parsed.data.questions.length,
      inserted,
      skippedDuplicates,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Bulk import failed" },
      { status: 500 }
    );
  }
}
