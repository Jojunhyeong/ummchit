import { NextRequest, NextResponse } from "next/server";

import { isSupabaseConfigured } from "@/shared/api/supabase/env";
import { createClient } from "@/shared/api/supabase/server";

const OUTCOMES = new Set(["eat", "passed", "unsure"]);
const FOOD_ID_PATTERN = /^[a-z0-9_-]{1,50}$/;

export async function GET() {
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

  const { data, error } = await supabase
    .from("craving_sessions")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error) {
    return NextResponse.json(
      { error: { code: "SESSION_READ_FAILED", message: error.message } },
      { status: 500 },
    );
  }

  return NextResponse.json({ sessions: data });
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
  const validScore = (value: unknown, optional = false) =>
    (optional && (value === null || value === undefined)) ||
    (typeof value === "number" &&
      Number.isInteger(value) &&
      value >= 0 &&
      value <= 10);
  const validMetric = (value: unknown, max: number) =>
    value === null ||
    value === undefined ||
    (typeof value === "number" &&
      Number.isFinite(value) &&
      value >= 0 &&
      value <= max);

  if (
    typeof input.clientId !== "string" ||
    typeof input.foodId !== "string" ||
    !FOOD_ID_PATTERN.test(input.foodId) ||
    typeof input.foodLabel !== "string" ||
    input.foodLabel.trim().length < 1 ||
    input.foodLabel.trim().length > 30 ||
    !validScore(input.hungerBefore) ||
    !validScore(input.cravingBefore) ||
    !validScore(input.hungerAfter, true) ||
    !validScore(input.cravingAfter, true) ||
    !validMetric(input.interventionSeconds, 21600) ||
    !validMetric(input.missionRounds, 99) ||
    !validMetric(input.orderAmount, 10000000) ||
    !validMetric(input.avoidedAmount, 10000000) ||
    typeof input.outcome !== "string" ||
    !OUTCOMES.has(input.outcome)
  ) {
    return NextResponse.json(
      { error: { code: "INVALID_SESSION" } },
      { status: 400 },
    );
  }

  const hungerBefore = input.hungerBefore as number;
  const cravingBefore = input.cravingBefore as number;
  const hungerAfter =
    typeof input.hungerAfter === "number" ? input.hungerAfter : null;
  const cravingAfter =
    typeof input.cravingAfter === "number" ? input.cravingAfter : null;
  const outcome = input.outcome as "eat" | "passed" | "unsure";
  const interventionSeconds =
    typeof input.interventionSeconds === "number"
      ? Math.min(21600, Math.max(0, Math.round(input.interventionSeconds)))
      : 0;
  const missionRounds =
    typeof input.missionRounds === "number"
      ? Math.min(99, Math.max(0, Math.round(input.missionRounds)))
      : 0;
  const orderAmount =
    typeof input.orderAmount === "number"
      ? Math.round(input.orderAmount)
      : null;
  const avoidedAmount =
    typeof input.avoidedAmount === "number"
      ? Math.round(input.avoidedAmount)
      : null;

  const { data, error } = await supabase
    .from("craving_sessions")
    .upsert(
      {
        client_id: input.clientId,
        user_id: user.id,
        food_id: input.foodId,
        food_label: input.foodLabel.trim(),
        hunger_before: hungerBefore,
        craving_before: cravingBefore,
        hunger_after: hungerAfter,
        craving_after: cravingAfter,
        context:
          typeof input.context === "string" ? input.context : null,
        outcome,
        intervention_seconds: interventionSeconds,
        mission_rounds: missionRounds,
        order_amount: orderAmount,
        avoided_amount: avoidedAmount,
        distortion_preset:
          typeof input.distortionPreset === "string"
            ? input.distortionPreset
            : null,
      },
      { onConflict: "user_id,client_id" },
    )
    .select("*")
    .single();

  if (error) {
    return NextResponse.json(
      { error: { code: "SESSION_WRITE_FAILED", message: error.message } },
      { status: 500 },
    );
  }

  return NextResponse.json({ session: data }, { status: 201 });
}
