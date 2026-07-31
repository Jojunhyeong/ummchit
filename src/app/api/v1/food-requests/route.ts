import { NextRequest, NextResponse } from "next/server";

import { isSupabaseConfigured } from "@/shared/api/supabase/env";
import { createClient } from "@/shared/api/supabase/server";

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
  const foodName =
    body && typeof body === "object" && "foodName" in body
      ? (body as { foodName?: unknown }).foodName
      : null;

  if (
    typeof foodName !== "string" ||
    foodName.trim().length < 1 ||
    foodName.trim().length > 30
  ) {
    return NextResponse.json(
      { error: { code: "INVALID_FOOD_NAME" } },
      { status: 400 },
    );
  }

  const { data, error } = await supabase
    .from("food_requests")
    .insert({
      user_id: user.id,
      food_name: foodName.trim(),
    })
    .select("id, food_name, status, created_at")
    .single();

  if (error) {
    return NextResponse.json(
      { error: { code: "FOOD_REQUEST_WRITE_FAILED", message: error.message } },
      { status: 500 },
    );
  }

  return NextResponse.json({ request: data }, { status: 201 });
}
