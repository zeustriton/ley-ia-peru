import { describe, expect, it } from "vitest";
import { PRINCIPLES, QUIZ_QUESTIONS } from "../data/leyIaData";
import { classifyRisk, computeReadiness } from "./metrics";
import { DEFAULT_STATE, loadAppState, STORAGE_KEY } from "./storage";

describe("classifyRisk", () => {
  it("classifies prohibited use cases first", () => {
    const result = classifyRisk({
      socialScoringOrBiometric: true,
      affectsCriticalRights: true,
      interactsWithPublic: true,
      processesPersonalData: true,
    });
    expect(result.level).toBe("prohibited");
  });

  it("classifies critical rights impact as high risk", () => {
    const result = classifyRisk({
      socialScoringOrBiometric: false,
      affectsCriticalRights: true,
      interactsWithPublic: false,
      processesPersonalData: true,
    });
    expect(result.level).toBe("high");
  });

  it("classifies low-impact chatbots as acceptable risk", () => {
    const result = classifyRisk({
      socialScoringOrBiometric: false,
      affectsCriticalRights: false,
      interactsWithPublic: true,
      processesPersonalData: false,
    });
    expect(result.level).toBe("acceptable");
  });
});

describe("computeReadiness", () => {
  it("returns 0% when no controls are checked", () => {
    const r = computeReadiness([]);
    expect(r.percentage).toBe(0);
    expect(r.maturityLabel).toBe("Etapa inicial");
  });

  it("returns 100% when every control is checked", () => {
    const r = computeReadiness([
      "gov-1", "gov-2", "gov-3",
      "risk-1", "risk-2", "risk-3",
      "trans-1", "trans-2", "trans-3",
      "sec-1", "sec-2", "sec-3",
    ]);
    expect(r.percentage).toBe(100);
    expect(r.maturityLabel).toBe("Preparación avanzada");
  });
});

describe("loadAppState", () => {
  it("fails closed to DEFAULT_STATE when localStorage contains corrupted JSON", () => {
    const fakeStorage = {
      getItem: (key: string) => (key === STORAGE_KEY ? "{invalid-json" : null),
    };
    expect(loadAppState(fakeStorage)).toEqual(DEFAULT_STATE);
  });

  it("exposes all 12 official guiding principles from Art. 7 D.S. 115-2025-PCM", () => {
    expect(PRINCIPLES).toHaveLength(12);
  });

  it("starts a new user at 0% with no pre-seeded controls", () => {
    expect(DEFAULT_STATE.checkedControls).toEqual([]);
    expect(computeReadiness(DEFAULT_STATE.checkedControls).percentage).toBe(0);
  });

  it("exposes 10 quiz questions matching spec.md", () => {
    expect(QUIZ_QUESTIONS).toHaveLength(10);
  });

  it("computes weighted domain percentages consistently", () => {
    // Gobernanza weights: gov-1=10, gov-2=8, gov-3=8 (total 26)
    const r = computeReadiness(["gov-1"]);
    const gov = r.domains.find((d) => d.domain === "Gobernanza");
    expect(gov?.percentage).toBe(Math.round((10 / 26) * 100));
  });

  it("fails closed when schema validation fails", () => {
    const fakeStorage = {
      getItem: () => JSON.stringify({ version: 99, checkedControls: "bad" }),
    };
    expect(loadAppState(fakeStorage)).toEqual(DEFAULT_STATE);
  });
});
