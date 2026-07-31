import { NextRequest, NextResponse } from "next/server";

import { isSupabaseConfigured } from "@/shared/api/supabase/env";
import { createClient } from "@/shared/api/supabase/server";

export async function POST(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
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

  const { id } = await context.params;
  const { data: existing } = await supabase
    .from("fake_delivery_review_reactions")
    .select("review_id")
    .eq("review_id", id)
    .eq("user_id", user.id)
    .maybeSingle();

  if (existing) {
    const { count } = await supabase
      .from("fake_delivery_review_reactions")
      .select("review_id", { count: "exact", head: true })
      .eq("review_id", id);
    return NextResponse.json({ reacted: true, reactionCount: count ?? 0 });
  }

  const { error } = await supabase
    .from("fake_delivery_review_reactions")
    .insert({ review_id: id, user_id: user.id });
  if (error) {
    return NextResponse.json(
      { error: { code: "REACTION_WRITE_FAILED" } },
      { status: 500 },
    );
  }

  const { count } = await supabase
    .from("fake_delivery_review_reactions")
    .select("review_id", { count: "exact", head: true })
    .eq("review_id", id);

  return NextResponse.json({ reacted: true, reactionCount: count ?? 0 });
}
