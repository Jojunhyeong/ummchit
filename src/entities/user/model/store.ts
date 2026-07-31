"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import type { FakeDeliveryOrder } from "@/entities/fake-delivery/model/types";
import type { SessionRecord } from "@/entities/session/model/types";

interface UmmchitState {
  hasOnboarded: boolean;
  quietMode: boolean;
  reducedMotion: boolean;
  hapticsEnabled: boolean;
  monthlyBudgets: Record<string, number>;
  records: SessionRecord[];
  fakeDeliveryOrders: FakeDeliveryOrder[];
  completeOnboarding: () => void;
  setQuietMode: (enabled: boolean) => void;
  setReducedMotion: (enabled: boolean) => void;
  setHapticsEnabled: (enabled: boolean) => void;
  setMonthlyBudget: (month: string, amount: number) => void;
  addRecord: (record: SessionRecord) => void;
  addFakeDeliveryOrder: (order: FakeDeliveryOrder) => void;
  markFakeDeliveryOrderReviewed: (id: string) => void;
  clearRecords: () => void;
}

export const useUmmchitStore = create<UmmchitState>()(
  persist(
    (set) => ({
      hasOnboarded: false,
      quietMode: false,
      reducedMotion: false,
      hapticsEnabled: true,
      monthlyBudgets: {},
      records: [],
      fakeDeliveryOrders: [],
      completeOnboarding: () => set({ hasOnboarded: true }),
      setQuietMode: (quietMode) => set({ quietMode }),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
      setHapticsEnabled: (hapticsEnabled) => set({ hapticsEnabled }),
      setMonthlyBudget: (month, amount) =>
        set((state) => ({
          monthlyBudgets: { ...state.monthlyBudgets, [month]: amount },
        })),
      addRecord: (record) =>
        set((state) => ({ records: [record, ...state.records].slice(0, 100) })),
      addFakeDeliveryOrder: (order) =>
        set((state) => ({
          fakeDeliveryOrders: [order, ...state.fakeDeliveryOrders].slice(0, 100),
        })),
      markFakeDeliveryOrderReviewed: (id) =>
        set((state) => ({
          fakeDeliveryOrders: state.fakeDeliveryOrders.map((order) =>
            order.id === id ? { ...order, reviewWritten: true } : order,
          ),
        })),
      clearRecords: () => set({ records: [] }),
    }),
    {
      name: "ummchit-v1",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
