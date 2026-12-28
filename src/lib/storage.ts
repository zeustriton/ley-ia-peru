import { z } from "zod";

export const QuizAttemptSchema = z.object({
  id: z.string(),
  dateIso: z.string(),
  score: z.number().int().min(0),
  total: z.number().int().min(1),
  percentage: z.number().min(0).max(100),
});

export const AppStateSchema = z.object({
  version: z.literal(1),
  checkedControls: z.array(z.string()),
  quizHistory: z.array(QuizAttemptSchema),
});

export type QuizAttempt = z.infer<typeof QuizAttemptSchema>;
export type AppState = z.infer<typeof AppStateSchema>;

export const STORAGE_KEY = "observatorio-ley-ia-peru:v1";

export const DEFAULT_STATE: AppState = {
  version: 1,
  checkedControls: ["gov-1", "trans-1"],
  quizHistory: [],
};

export function loadAppState(storage: Pick<Storage, "getItem"> = window.localStorage): AppState {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as unknown;
    const result = AppStateSchema.safeParse(parsed);
    return result.success ? result.data : DEFAULT_STATE;
  } catch {
    return DEFAULT_STATE;
  }
}

export function saveAppState(
  state: AppState,
  storage: Pick<Storage, "setItem"> = window.localStorage,
): void {
  try {
    const validated = AppStateSchema.parse(state);
    storage.setItem(STORAGE_KEY, JSON.stringify(validated));
  } catch {
    // Fail safely when storage is unavailable or restricted.
  }
}
