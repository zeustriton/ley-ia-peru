import { describe, expect, it } from "vitest";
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

  it("fails closed when schema validation fails", () => {
    const fakeStorage = {
      getItem: () => JSON.stringify({ version: 99, checkedControls: "bad" }),
    };
    expect(loadAppState(fakeStorage)).toEqual(DEFAULT_STATE);
  });
});
