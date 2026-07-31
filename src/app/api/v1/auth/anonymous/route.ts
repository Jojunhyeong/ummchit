import { NextResponse } from "next/server";

import { isSupabaseConfigured } from "@/shared/api/supabase/env";
import { createClient } from "@/shared/api/supabase/server";

export async function POST() {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: { code: "SUPABASE_NOT_CONFIGURED" } },
      { status: 503 },
    );
  }

  const supabase = await createClient();
  const {
    data: { user: currentUser },
  } = await supabase.auth.getUser();

  if (currentUser) {
    return NextResponse.json({ userId: currentUser.id });
  }

  const { data, error } = await supabase.auth.signInAnonymously();

  if (error || !data.user) {
    return NextResponse.json(
      {
        error: {
          code: "ANONYMOUS_SIGN_IN_FAILED",
          message: error?.message ?? "익명 세션을 만들 수 없습니다.",
        },
      },
      { status: 400 },
    );
  }

  return NextResponse.json({ userId: data.user.id }, { status: 201 });
}
