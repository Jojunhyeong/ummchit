import { NextRequest, NextResponse } from "next/server";

import { isSupabaseConfigured } from "@/shared/api/supabase/env";
import { createClient } from "@/shared/api/supabase/server";

const ID_PATTERN = /^[a-z0-9_-]{1,50}$/;
const PERSONAL_INFO_PATTERN = /(01[016789][-.\s]?\d{3,4}[-.\s]?\d{4})|([\w.+-]+@[\w.-]+\.[a-z]{2,})|(https?:\/\/|www\.)/i;
const BLOCKED_LANGUAGE_PATTERN = /(죽어|자살|살해|병신|개새끼|씨발|성폭행)/i;

function toReview(row: {
  id: string;
  store_name: string;
  food_label: string;
  reason: string;
  nickname: string;
  user_id: string;
  created_at: string;
}, reactionCount = 0, reactedByMe = false, reportedByMe = false, currentUserId?: string) {
  return {
    id: row.id,
    storeName: row.store_name,
    foodLabel: row.food_label,
    reason: row.reason,
    nickname: row.nickname,
    createdAt: row.created_at,
    reactionCount,
    reactedByMe,
    reportedByMe,
    authoredByMe: currentUserId === row.user_id,
  };
}

export async function GET() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ reviews: [] });
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const { data, error } = await supabase
    .from("fake_delivery_reviews")
    .select("id, store_name, food_label, reason, nickname, user_id, created_at")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    return NextResponse.json(
      { error: { code: "REVIEW_READ_FAILED" } },
      { status: 500 },
    );
  }

  const { data: reactions } = await supabase
    .from("fake_delivery_review_reactions")
    .select("review_id, user_id");
  const counts = new Map<string, number>();
  const myReactions = new Set<string>();
  reactions?.forEach(({ review_id }) => {
    counts.set(review_id, (counts.get(review_id) ?? 0) + 1);
  });
  reactions?.forEach(({ review_id, user_id }) => {
    if (user?.id === user_id) myReactions.add(review_id);
  });
  const { data: reports } = user
    ? await supabase
        .from("fake_delivery_review_reports")
        .select("review_id, user_id")
    : { data: [] };
  const reportCounts = new Map<string, number>();
  const myReports = new Set<string>();
  reports?.forEach(({ review_id, user_id }) => {
    reportCounts.set(review_id, (reportCounts.get(review_id) ?? 0) + 1);
    if (user?.id === user_id) myReports.add(review_id);
  });

  return NextResponse.json({
    reviews: data
      .filter((row) => (reportCounts.get(row.id) ?? 0) < 3)
      .map((row) =>
        toReview(
          row,
          counts.get(row.id) ?? 0,
          myReactions.has(row.id),
          myReports.has(row.id),
          user?.id,
        ),
      ),
  });
}

export async function POST(request: NextRequest) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: { code: "SUPABASE_NOT_CONFIGURED" } },
      { status: 503 },
    );
  }

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json(
      { error: { code: "UNAUTHENTICATED" } },
      { status: 401 },
    );
  }

  const body: unknown = await request.json().catch(() => null);
  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { error: { code: "INVALID_BODY" } },
      { status: 400 },
    );
  }

  const input = body as Record<string, unknown>;
  const validText = (value: unknown, max: number) =>
    typeof value === "string" &&
    value.trim().length >= 1 &&
    value.trim().length <= max;
  if (
    typeof input.storeId !== "string" ||
    !ID_PATTERN.test(input.storeId) ||
    typeof input.foodId !== "string" ||
    !ID_PATTERN.test(input.foodId) ||
    !validText(input.storeName, 40) ||
    !validText(input.foodLabel, 30) ||
    !validText(input.reason, 180) ||
    input.acceptedCommunityGuidelines !== true
  ) {
    return NextResponse.json(
      { error: { code: "INVALID_REVIEW" } },
      { status: 400 },
    );
  }

  const reviewText = (input.reason as string).trim();
  if (
    PERSONAL_INFO_PATTERN.test(reviewText) ||
    BLOCKED_LANGUAGE_PATTERN.test(reviewText)
  ) {
    return NextResponse.json(
      { error: { code: "REVIEW_BLOCKED" } },
      { status: 400 },
    );
  }

  const nicknameNumber = Number.parseInt(user.id.replace(/-/g, "").slice(-5), 16) % 1000;
  const nickname = `멈춤친구 ${nicknameNumber.toString().padStart(3, "0")}`;
  const { data, error } = await supabase
    .from("fake_delivery_reviews")
    .insert({
      user_id: user.id,
      store_id: input.storeId,
      store_name: (input.storeName as string).trim(),
      food_id: input.foodId,
      food_label: (input.foodLabel as string).trim(),
      reason: reviewText,
      nickname,
    })
    .select("id, store_name, food_label, reason, nickname, user_id, created_at")
    .single();

  if (error) {
    return NextResponse.json(
      { error: { code: "REVIEW_WRITE_FAILED" } },
      { status: 500 },
    );
  }

  return NextResponse.json({ review: toReview(data, 0, false, false, user.id) }, { status: 201 });
}
