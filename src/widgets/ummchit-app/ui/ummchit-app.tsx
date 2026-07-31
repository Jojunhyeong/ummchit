"use client";

import { AnimatePresence, motion, useReducedMotion as useSystemReducedMotion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";

import { submitFoodRequest } from "@/features/craving-session/api/submit-food-request";
import { syncSessionRecord } from "@/features/craving-session/api/sync-record";
import { FOOD_EXAMPLE_PRICES, DEFAULT_EXAMPLE_PRICE } from "@/entities/food/model/prices";
import { FOOD_NUTRITION } from "@/entities/food/model/nutrition";
import type { FoodOption } from "@/entities/food/model/types";
import type { Outcome, SessionRecord } from "@/entities/session/model/types";
import { useUmmchitStore } from "@/entities/user/model/store";
import { BLUE_DISTORTION, EMPTY_DRAFT, INTERRUPTION_MISSIONS, currentMonthKey, isToday, shuffledInterventionSteps, tapHaptic, type Draft, type InterventionStep, type SessionStep } from "@/features/craving-session/model/session-config";
import { ActionStep, ChallengeStep, EnergyCheckStep, MoneyBurnStep, OrderAmountStep, OutcomeStep, ResultStep } from "@/features/craving-session/ui/outcome-steps";
import { FoodDeconstructionStep, FoodStep, FoodXrayStep, PauseStep } from "@/features/craving-session/ui/sensory-steps";
import { FakeDeliveryCommunity } from "@/features/fake-delivery/ui/fake-delivery-community";
import { Onboarding } from "@/features/onboarding/ui/onboarding";
import { BottomNav, ImmersiveHeader, SessionHeader, type Tab } from "@/shared/ui/app-navigation";
import { HistoryView } from "@/widgets/session-history/ui/history-view";
import { SettingsView } from "@/widgets/settings/ui/settings-view";
import { TodayView } from "@/widgets/today-dashboard/ui/today-view";

export function UmmchitApp() {
  const [tab, setTab] = useState<Tab>("today");
  const [sessionOpen, setSessionOpen] = useState(false);
  const [step, setStep] = useState<SessionStep>("food");
  const [interventionOrder, setInterventionOrder] = useState<
    InterventionStep[]
  >([]);
  const [draft, setDraft] = useState<Draft>(EMPTY_DRAFT);
  const [foodSuggestion, setFoodSuggestion] = useState("");
  const [foodRequestState, setFoodRequestState] = useState<
    "idle" | "sending" | "sent" | "error"
  >("idle");
  const [secondsLeft, setSecondsLeft] = useState(90);
  const [challengeSecondsLeft, setChallengeSecondsLeft] = useState(300);
  const [missionRound, setMissionRound] = useState(1);
  const [missionIndex, setMissionIndex] = useState(0);
  const [totalDelaySeconds, setTotalDelaySeconds] = useState(0);

  const systemReducedMotion = useSystemReducedMotion();
  const {
    hasOnboarded,
    completeOnboarding,
    records,
    addRecord,
    quietMode,
    setQuietMode,
    reducedMotion,
    setReducedMotion,
    hapticsEnabled,
    setHapticsEnabled,
    monthlyBudgets,
    setMonthlyBudget,
    clearRecords,
  } = useUmmchitStore();

  const shouldReduceMotion = Boolean(systemReducedMotion || reducedMotion);
  const selectedNutrition = draft.foodId
    ? FOOD_NUTRITION[draft.foodId]
    : undefined;
  const isImmersiveStep = interventionOrder.includes(
    step as InterventionStep,
  );

  useEffect(() => {
    if (!sessionOpen || step !== "pause") return;
    if (secondsLeft <= 0) return;

    const timeout = window.setTimeout(() => {
      if (secondsLeft === 1) {
        setSecondsLeft(0);
        setTotalDelaySeconds((current) => current + 1);
        const pauseIndex = interventionOrder.indexOf("pause");
        setStep(interventionOrder[pauseIndex + 1] ?? "result");
        tapHaptic(hapticsEnabled);
        return;
      }
      const nextSeconds = secondsLeft - 1;
      setSecondsLeft(nextSeconds);
      setTotalDelaySeconds((current) => current + 1);
    }, 1000);
    return () => window.clearTimeout(timeout);
  }, [hapticsEnabled, interventionOrder, secondsLeft, sessionOpen, step]);

  useEffect(() => {
    if (!sessionOpen || step !== "challenge") return;
    if (challengeSecondsLeft <= 0) return;

    const timeout = window.setTimeout(() => {
      if (challengeSecondsLeft === 1) {
        setChallengeSecondsLeft(0);
        setTotalDelaySeconds((current) => current + 1);
        const challengeIndex = interventionOrder.indexOf("challenge");
        setStep(interventionOrder[challengeIndex + 1] ?? "result");
        tapHaptic(hapticsEnabled);
        return;
      }

      setChallengeSecondsLeft(challengeSecondsLeft - 1);
      setTotalDelaySeconds((current) => current + 1);
    }, 1000);

    return () => window.clearTimeout(timeout);
  }, [
    challengeSecondsLeft,
    hapticsEnabled,
    interventionOrder,
    sessionOpen,
    step,
  ]);

  const todayRecords = useMemo(
    () => records.filter((record) => isToday(record.createdAt)),
    [records],
  );

  function startSession() {
    setDraft(EMPTY_DRAFT);
    setFoodSuggestion("");
    setFoodRequestState("idle");
    setInterventionOrder([]);
    setStep("food");
    setSecondsLeft(90);
    setChallengeSecondsLeft(300);
    setMissionRound(1);
    setMissionIndex(
      Math.floor(Math.random() * INTERRUPTION_MISSIONS.length),
    );
    setTotalDelaySeconds(0);
    setSessionOpen(true);
    tapHaptic(hapticsEnabled);
  }

  function closeSession() {
    setSessionOpen(false);
    setStep("food");
    setInterventionOrder([]);
  }

  function selectFood(food: FoodOption) {
    setDraft((current) => ({
      ...current,
      foodId: food.id,
      foodLabel: food.label,
    }));
    tapHaptic(hapticsEnabled);
  }

  function startInterventions() {
    if (!draft.foodId) return;
    const order = shuffledInterventionSteps(Boolean(selectedNutrition));
    setInterventionOrder(order);
    setSecondsLeft(90);
    setChallengeSecondsLeft(300);
    setStep(order[0]);
    tapHaptic(hapticsEnabled);
  }

  function advanceIntervention(currentStep: InterventionStep) {
    const currentIndex = interventionOrder.indexOf(currentStep);
    const nextStep = interventionOrder[currentIndex + 1];
    setStep(nextStep ?? "result");
  }

  async function requestFood() {
    const suggestion = foodSuggestion.trim();
    if (!suggestion || foodRequestState === "sending") return;

    setFoodRequestState("sending");
    try {
      await submitFoodRequest(suggestion);
      setFoodSuggestion("");
      setFoodRequestState("sent");
    } catch {
      setFoodRequestState("error");
    }
  }

  function chooseOutcome(outcome: Outcome) {
    if (outcome === "eat") {
      setStep("amount");
      return;
    }

    if (outcome === "passed") {
      finishSession(outcome);
      return;
    }

    setMissionRound((current) => current + 1);
    setMissionIndex(
      (current) =>
        (current +
          1 +
          Math.floor(Math.random() * (INTERRUPTION_MISSIONS.length - 1))) %
        INTERRUPTION_MISSIONS.length,
    );
    const order = shuffledInterventionSteps(Boolean(selectedNutrition));
    setInterventionOrder(order);
    setSecondsLeft(90);
    setChallengeSecondsLeft(300);
    setDraft((current) => ({
      ...current,
      hungerAfter: 0,
      cravingAfter: 0,
    }));
    setStep(order[0]);
    tapHaptic(hapticsEnabled);
  }

  function finishBecauseOkay() {
    if (!draft.foodId) {
      closeSession();
      return;
    }

    finishSession("passed");
  }

  function exitBecauseHungry() {
    if (!draft.foodId) {
      closeSession();
      return;
    }
    finishSession("eat");
  }

  function finishSession(outcome: Outcome, orderAmount?: number) {
    const now = new Date().toISOString();
    const record: SessionRecord = {
      id:
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : `${Date.now()}`,
      foodId: draft.foodId ?? "other",
      foodLabel: draft.foodLabel || "음식",
      hungerBefore: draft.hungerBefore,
      cravingBefore: draft.cravingBefore,
      hungerAfter: draft.hungerAfter || undefined,
      cravingAfter: draft.cravingAfter || undefined,
      context: draft.context || undefined,
      interventionSeconds: totalDelaySeconds,
      missionRounds: missionRound,
      orderAmount: outcome === "eat" ? orderAmount : undefined,
      avoidedAmount:
        outcome === "passed"
          ? (draft.foodId ? FOOD_EXAMPLE_PRICES[draft.foodId] : undefined) ??
            DEFAULT_EXAMPLE_PRICE
          : undefined,
      outcome,
      createdAt: now,
    };

    addRecord(record);
    void syncSessionRecord(record).catch(() => {
      // Local-first: a future background sync can retry this record.
    });
    setDraft((current) => ({ ...current, outcome }));
    setStep("result");
    tapHaptic(hapticsEnabled);
  }

  if (!hasOnboarded) {
    return (
      <Onboarding
        onComplete={() => {
          completeOnboarding();
          tapHaptic(hapticsEnabled);
        }}
        reduceMotion={shouldReduceMotion}
      />
    );
  }

  return (
    <main className="app-shell dark-shell relative">
      <AnimatePresence mode="wait">
        {sessionOpen ? (
          <motion.section
            key="session"
            initial={shouldReduceMotion ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, x: -12 }}
            transition={{ duration: 0.24 }}
            className="min-h-[inherit]"
          >
            {isImmersiveStep ? (
              <ImmersiveHeader
                progress={
                  (interventionOrder.indexOf(step as InterventionStep) + 1) /
                  interventionOrder.length
                }
                onClose={closeSession}
                onHungry={exitBecauseHungry}
              />
            ) : (
              <SessionHeader
                progress={step === "food" ? 0.12 : step === "amount" ? 0.94 : 1}
                onClose={closeSession}
                onHungry={exitBecauseHungry}
                onOkay={() => {
                  if (draft.outcome !== null) {
                    closeSession();
                    return;
                  }
                  finishBecauseOkay();
                }}
              />
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                {step === "food" && (
                  <FoodStep
                    selected={draft.foodId}
                    foodSuggestion={foodSuggestion}
                    requestState={foodRequestState}
                    onFoodSuggestionChange={(value) => {
                      setFoodSuggestion(value);
                      if (foodRequestState !== "idle") {
                        setFoodRequestState("idle");
                      }
                    }}
                    onSelect={selectFood}
                    onRequestFood={requestFood}
                    onContinue={startInterventions}
                  />
                )}

                {step === "pause" && (
                  <PauseStep
                    foodId={draft.foodId}
                    foodLabel={draft.foodLabel}
                    secondsLeft={secondsLeft}
                    distortion={BLUE_DISTORTION}
                    quietMode={quietMode}
                    reduceMotion={shouldReduceMotion}
                    onOkay={finishBecauseOkay}
                    onSkip={() => advanceIntervention("pause")}
                  />
                )}

                {step === "deconstruct" && (
                  <FoodDeconstructionStep
                    foodId={draft.foodId}
                    foodLabel={draft.foodLabel}
                    reduceMotion={shouldReduceMotion}
                    onOkay={finishBecauseOkay}
                    onContinue={() => advanceIntervention("deconstruct")}
                  />
                )}

                {step === "xray" && (
                  <FoodXrayStep
                    foodId={draft.foodId}
                    foodLabel={draft.foodLabel}
                    reduceMotion={shouldReduceMotion}
                    onOkay={finishBecauseOkay}
                    onContinue={() => advanceIntervention("xray")}
                  />
                )}

                {step === "money" && (
                  <MoneyBurnStep
                    foodId={draft.foodId}
                    foodLabel={draft.foodLabel}
                    reduceMotion={shouldReduceMotion}
                    onOkay={finishBecauseOkay}
                    onContinue={() => advanceIntervention("money")}
                  />
                )}

                {step === "energy" && selectedNutrition && (
                  <EnergyCheckStep
                    foodLabel={draft.foodLabel}
                    nutrition={selectedNutrition}
                    reduceMotion={shouldReduceMotion}
                    onContinue={() => advanceIntervention("energy")}
                  />
                )}

                {step === "challenge" && (
                  <ChallengeStep
                    secondsLeft={challengeSecondsLeft}
                    reduceMotion={shouldReduceMotion}
                    onOkay={() => finishSession("passed")}
                    onSkip={() => advanceIntervention("challenge")}
                  />
                )}

                {step === "action" && (
                  <ActionStep
                    mission={INTERRUPTION_MISSIONS[missionIndex]}
                    reduceMotion={shouldReduceMotion}
                    onOkay={() => finishSession("passed")}
                    onContinue={() => advanceIntervention("action")}
                  />
                )}

                {step === "amount" && (
                  <OrderAmountStep
                    foodId={draft.foodId}
                    foodLabel={draft.foodLabel}
                    onSubmit={(amount) => finishSession("eat", amount)}
                  />
                )}

                {step === "result" && draft.outcome === null && (
                  <OutcomeStep
                    onChoose={chooseOutcome}
                  />
                )}

                {step === "result" && draft.outcome !== null && (
                  <ResultStep
                    outcome={draft.outcome}
                    foodLabel={draft.foodLabel}
                    onDone={closeSession}
                    onRestart={startSession}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </motion.section>
        ) : (
          <motion.section
            key="app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-[inherit] pb-24"
          >
            {tab === "today" && (
              <TodayView
                records={todayRecords}
                allRecords={records}
                monthlyBudget={monthlyBudgets[currentMonthKey()]}
                onMonthlyBudget={(amount) =>
                  setMonthlyBudget(currentMonthKey(), amount)
                }
                onStart={startSession}
                onFakeDelivery={() => setTab("fake")}
                onHistory={() => setTab("history")}
              />
            )}
            {tab === "fake" && (
              <FakeDeliveryCommunity
                reduceMotion={shouldReduceMotion}
                onClose={() => setTab("today")}
              />
            )}
            {tab === "history" && <HistoryView records={records} />}
            {tab === "settings" && (
              <SettingsView
                quietMode={quietMode}
                reducedMotion={reducedMotion}
                hapticsEnabled={hapticsEnabled}
                onQuietMode={setQuietMode}
                onReducedMotion={setReducedMotion}
                onHaptics={setHapticsEnabled}
                onClear={clearRecords}
              />
            )}
            <BottomNav tab={tab} onChange={setTab} />
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
