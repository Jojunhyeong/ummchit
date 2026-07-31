import { NextRequest, NextResponse } from "next/server";

import { isSupabaseConfigured } from "@/shared/api/supabase/env";
import { createClient } from "@/shared/api/supabase/server";

const REASONS = new Set(["personal_info", "harassment", "hate", "spam", "other"]);

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> },
) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: { code: "SUPABASE_NOT_CONFIGURED" } }, { status: 503 });
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: { code: "UNAUTHENTICATED" } }, { status: 401 });
  }

  const { id } = await context.params;
  const body: unknown = await request.json().catch(() => null);
  const reason = body && typeof body === "object" && "reason" in body
    ? (body as { reason?: unknown }).reason
    : null;
  if (typeof reason !== "string" || !REASONS.has(reason)) {
    return NextResponse.json({ error: { code: "INVALID_REPORT" } }, { status: 400 });
  }

  const { error } = await supabase.from("fake_delivery_review_reports").upsert(
    { review_id: id, user_id: user.id, reason },
    { onConflict: "review_id,user_id", ignoreDuplicates: true },
  );
  if (error) {
    return NextResponse.json({ error: { code: "REPORT_WRITE_FAILED" } }, { status: 500 });
  }

  const { count } = await supabase
    .from("fake_delivery_review_reports")
    .select("review_id", { count: "exact", head: true })
    .eq("review_id", id);

  return NextResponse.json({ reported: true, hidden: (count ?? 0) >= 3 });
}
