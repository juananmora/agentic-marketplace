import fs from "node:fs";
import path from "node:path";

export interface SkillSecurityFinding {
  ruleId: string;
  title: string;
  severity: string;
  description: string;
  message: string;
  path: string;
  startLine?: number;
  endLine?: number;
}

export interface SkillSecurityReport {
  skillId: string;
  path: string;
  name: string;
  status: string;
  scanner: string;
  codeScanningCategory: string;
  codeScanningUrl: string | null;
  riskScore: number;
  catalogScore: number;
  severity: string;
  findingCount: number;
  findingsBySeverity: Record<string, number>;
  findings: SkillSecurityFinding[];
}

interface SkillSecurityData {
  version: number;
  scanner: string;
  codeScanningCategory: string;
  codeScanningUrl: string | null;
  skills: SkillSecurityReport[];
}

export function readSkillSecurityReport(
  skillId: string
): SkillSecurityReport | null {
  if (!/^[a-z0-9][a-z0-9._-]*$/i.test(skillId)) return null;

  const reportPath = path.join(
    process.cwd(),
    "data",
    "skill-security.json"
  );
  if (!fs.existsSync(reportPath)) return null;

  try {
    const data = JSON.parse(
      fs.readFileSync(reportPath, "utf-8")
    ) as SkillSecurityData;
    const report = data.skills?.find((skill) => skill.skillId === skillId);
    if (!report || report.status !== "ok" || !Array.isArray(report.findings)) {
      return null;
    }
    return {
      ...report,
      scanner: data.scanner,
      codeScanningCategory: data.codeScanningCategory,
      codeScanningUrl: data.codeScanningUrl,
    } as SkillSecurityReport;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.warn(`[skill-security] Invalid report for "${skillId}": ${message}`);
    return null;
  }
}