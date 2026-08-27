import { spawnSync } from "node:child_process";

export class GitError extends Error {
  stderr: string;
  constructor(message: string, stderr = "") {
    super(message);
    this.stderr = stderr;
  }
}

export function git(cwd: string, args: string[], allowFail = false): string {
  const result = spawnSync("git", args, {
    cwd,
    encoding: "utf8",
    maxBuffer: 20 * 1024 * 1024
  });
  if (result.status !== 0 && !allowFail) {
    throw new GitError(
      `git ${args.join(" ")} failed (${result.status})`,
      result.stderr?.trim() ?? ""
    );
  }
  return (result.stdout ?? "").trim();
}

export function isGitRepo(cwd: string): boolean {
  const result = spawnSync("git", ["rev-parse", "--is-inside-work-tree"], {
    cwd,
    encoding: "utf8"
  });
  return result.status === 0 && result.stdout.trim() === "true";
}

export function repoRoot(cwd: string): string {
  return git(cwd, ["rev-parse", "--show-toplevel"]);
}

export function shortSha(sha: string): string {
  return sha.slice(0, 8);
}

export interface CommitMeta {
  sha: string;
  parentSha: string;
  title: string;
  body: string;
  authoredAt: string;
  files: string[];
}

export function listCommits(cwd: string, sinceDays: number, limit = 200): CommitMeta[] {
  const log = git(cwd, [
    "log",
    `--since=${sinceDays}.days`,
    `--max-count=${limit}`,
    "--pretty=format:===%H%x09%P%x09%s%x09%aI",
    "--name-only"
  ]);
  if (!log) return [];

  const commits: CommitMeta[] = [];
  let current: CommitMeta | null = null;
  for (const rawLine of log.split("\n")) {
    const line = rawLine.trim();
    if (!line) continue;
    if (line.startsWith("===")) {
      if (current?.parentSha) commits.push(current);
      const [sha, parents, title, authoredAt] = line.slice(3).split("\t");
      current = {
        sha: sha ?? "",
        parentSha: (parents ?? "").split(" ")[0] ?? "",
        title: title ?? (sha ?? "").slice(0, 8),
        body: "",
        authoredAt: authoredAt ?? "",
        files: []
      };
      continue;
    }
    current?.files.push(line);
  }
  if (current?.parentSha) commits.push(current);

  for (const commit of commits) {
    commit.body = git(cwd, ["log", "-1", "--pretty=%b", commit.sha], true);
  }
  return commits;
}

export function addWorktree(cwd: string, path: string, sha: string): void {
  git(cwd, ["worktree", "add", "--detach", "--force", path, sha]);
}

export function removeWorktree(cwd: string, path: string): void {
  git(cwd, ["worktree", "remove", "--force", path], true);
  git(cwd, ["worktree", "prune"], true);
}
