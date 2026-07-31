"use client";

import { isSupabaseConfigured } from "@/shared/api/supabase/env";

export async function submitFoodRequest(foodName: string) {
  if (!isSupabaseConfigured()) {
    throw new Error("Supabase가 설정되지 않았습니다.");
  }

  const authResponse = await fetch("/api/v1/auth/anonymous", {
    method: "POST",
  });

  if (!authResponse.ok) {
    throw new Error("익명 Supabase 세션을 만들 수 없습니다.");
  }

  const response = await fetch("/api/v1/food-requests", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ foodName }),
  });

  if (!response.ok) {
    throw new Error("음식 추가 요청을 저장할 수 없습니다.");
  }
}
