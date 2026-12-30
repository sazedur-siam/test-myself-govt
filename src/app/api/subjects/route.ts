import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { Subject } from "@/models/Subject";
import { Question } from "@/models/Question";

export async function GET() {
  try {
    await connectDB();
    const [subjects, counts] = await Promise.all([
      Subject.find({}).sort({ order: 1, nameEn: 1 }).lean(),
      Question.aggregate([
        { $match: { status: "published" } },
        { $group: { _id: "$subjectSlug", count: { $sum: 1 } } },
      ]),
    ]);

    const countMap = new Map<string, number>();
    for (const c of counts) {
      countMap.set(String(c._id), Number(c.count));
    }

    return NextResponse.json({
      subjects: subjects.map((s) => ({
        ...s,
        id: s._id.toString(),
        questionCount: countMap.get(s.slug) ?? 0,
      })),
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to fetch subjects" },
      { status: 500 }
    );
  }
}
