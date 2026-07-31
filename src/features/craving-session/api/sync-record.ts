"use client";

import { isSupabaseConfigured } from "@/shared/api/supabase/env";

import type { SessionRecord } from "@/entities/session/model/types";

export async function syncSessionRecord(record: SessionRecord) {
  if (!isSupabaseConfigured()) return { synced: false as const };

  const authResponse = await fetch("/api/v1/auth/anonymous", {
    method: "POST",
  });

  if (!authResponse.ok) {
    throw new Error("익명 Supabase 세션을 만들 수 없습니다.");
  }

  const response = await fetch("/api/v1/sessions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      clientId: record.id,
      foodId: record.foodId,
      foodLabel: record.foodLabel,
      hungerBefore: record.hungerBefore,
      cravingBefore: record.cravingBefore,
      hungerAfter: record.hungerAfter,
      cravingAfter: record.cravingAfter,
      context: record.context,
      outcome: record.outcome,
      interventionSeconds: record.interventionSeconds ?? 0,
      missionRounds: record.missionRounds ?? 0,
      orderAmount: record.orderAmount,
      avoidedAmount: record.avoidedAmount,
    }),
  });

  if (!response.ok) {
    throw new Error("세션을 Supabase에 동기화할 수 없습니다.");
  }

  return { synced: true as const };
}
