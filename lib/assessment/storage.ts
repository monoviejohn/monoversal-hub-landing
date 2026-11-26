import type { AssessmentAnswers } from "@/types/assessment";

const KEY = "mh_assessment_v3";

export interface StoredState {
  answers: Partial<AssessmentAnswers>;
  stepIndex: number;
  updatedAt: number;
}

export function loadState(): StoredState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredState;
  } catch {
    return null;
  }
}

export function saveState(state: StoredState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...state, updatedAt: Date.now() }));
  } catch {
    // ignore quota errors
  }
}

export function clearState(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(KEY);
}
