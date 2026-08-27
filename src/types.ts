export type TaskStatus = "candidate" | "verified" | "rejected";

export interface Task {
  id: string;
  sha: string;
  parentSha: string;
  title: string;
  prompt: string;
  authoredAt: string;
  files: string[];
  testFiles: string[];
  sourceFiles: string[];
  status: TaskStatus;
  rejectReason?: string;
}

export interface YardstickConfig {
  testCommand: string;
  agentCommand: string;
  maxTasks: number;
  lookbackDays: number;
  timeoutSec: number;
  workDir: string;
  inputUsdPerMillion: number;
  outputUsdPerMillion: number;
}

export interface TokenUsage {
  input: number;
  output: number;
}

export interface TaskResult {
  taskId: string;
  title: string;
  resolved: boolean;
  skipped: boolean;
  skipReason?: string;
  testsBefore: "fail" | "pass" | "unknown";
  testsAfter: "fail" | "pass" | "unknown";
  tokens: TokenUsage;
  usd: number;
  wallMs: number;
  agentExit: number | null;
  testExit: number | null;
  logPath: string;
}

export interface RunReport {
  repo: string;
  agentCommand: string;
  startedAt: string;
  finishedAt: string;
  results: TaskResult[];
  resolved: number;
  total: number;
  resolveRate: number;
  tokens: TokenUsage;
  usd: number;
  medianWallMs: number;
}

export const DEFAULT_CONFIG: YardstickConfig = {
  testCommand: "",
  agentCommand: "claude -p {prompt}",
  maxTasks: 8,
  lookbackDays: 90,
  timeoutSec: 600,
  workDir: ".yardstick",
  inputUsdPerMillion: 3,
  outputUsdPerMillion: 15
};
