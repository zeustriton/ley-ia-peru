import { COMPLIANCE_CONTROLS, type ComplianceControl, type RiskLevel } from "../data/leyIaData";

export interface DomainScore {
  domain: ComplianceControl["domain"];
  completed: number;
  total: number;
  percentage: number;
}

export interface RiskSimulationInput {
  socialScoringOrBiometric: boolean;
  affectsCriticalRights: boolean;
  interactsWithPublic: boolean;
  processesPersonalData: boolean;
}

export function classifyRisk(input: RiskSimulationInput): {
  level: RiskLevel;
  title: string;
  reason: string;
} {
  if (input.socialScoringOrBiometric) {
    return {
      level: "prohibited",
      title: "Uso indebido (Prohibido)",
      reason: "Involucra manipulación grave, perfilado social masivo o biometría intrusiva sin base legal tasada.",
    };
  }
  if (input.affectsCriticalRights) {
    return {
      level: "high",
      title: "Alto riesgo",
      reason: "Impacta decisiones sobre crédito, empleo, salud, educación, justicia o infraestructura crítica. Exige evaluación de impacto, supervisión humana y documentación por 3 años.",
    };
  }
  return {
    level: "acceptable",
    title: "Riesgo aceptable (Mínimo)",
    reason: input.interactsWithPublic || input.processesPersonalData
      ? "Impacto bajo, pero requiere aviso visible de uso de IA y cumplimiento de la Ley N.° 29733 si trata datos personales."
      : "Impacto mínimo; se recomiendan buenas prácticas éticas y de seguridad.",
  };
}

export function computeReadiness(checkedIds: readonly string[]): {
  percentage: number;
  completedCount: number;
  totalCount: number;
  domains: DomainScore[];
  maturityLabel: string;
} {
  const checkedSet = new Set(checkedIds);
  const totalWeight = COMPLIANCE_CONTROLS.reduce((sum, c) => sum + c.weight, 0);
  const earnedWeight = COMPLIANCE_CONTROLS.reduce(
    (sum, c) => (checkedSet.has(c.id) ? sum + c.weight : sum),
    0,
  );
  const completedCount = COMPLIANCE_CONTROLS.filter((c) => checkedSet.has(c.id)).length;
  const percentage = totalWeight === 0 ? 0 : Math.round((earnedWeight / totalWeight) * 100);

  const domainNames: ComplianceControl["domain"][] = [
    "Gobernanza",
    "Riesgos y Datos",
    "Transparencia y Supervisión",
    "Seguridad y Trazabilidad",
  ];

  const domains: DomainScore[] = domainNames.map((domain) => {
    const items = COMPLIANCE_CONTROLS.filter((c) => c.domain === domain);
    const completed = items.filter((c) => checkedSet.has(c.id)).length;
    const domainTotalWeight = items.reduce((sum, c) => sum + c.weight, 0);
    const domainEarnedWeight = items.reduce(
      (sum, c) => (checkedSet.has(c.id) ? sum + c.weight : sum),
      0,
    );
    const pct = domainTotalWeight === 0 ? 0 : Math.round((domainEarnedWeight / domainTotalWeight) * 100);
    return { domain, completed, total: items.length, percentage: pct };
  });

  const maturityLabel =
    percentage >= 80 ? "Preparación avanzada" : percentage >= 50 ? "En adecuación" : "Etapa inicial";

  return {
    percentage,
    completedCount,
    totalCount: COMPLIANCE_CONTROLS.length,
    domains,
    maturityLabel,
  };
}
