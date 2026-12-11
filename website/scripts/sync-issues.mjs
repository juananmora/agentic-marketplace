import fs from "node:fs";
import path from "node:path";

const outputPath = path.resolve(process.cwd(), "public", "data", "issues.json");
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
const apiUrl = process.env.GITHUB_API_URL;
const repository = process.env.GITHUB_REPOSITORY;

if (!token || !apiUrl || !repository) {
  if (!fs.existsSync(outputPath)) {
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(
      outputPath,
      `${JSON.stringify({ syncedAt: null, repository: repository ?? null, items: [] }, null, 2)}\n`
    );
    console.log("Created empty issue data: GitHub API environment is unavailable.");
  } else {
    console.log("Issue sync skipped: GitHub API environment is unavailable.");
  }
  process.exit(0);
}

async function fetchIssues() {
  const issues = [];
  let page = 1;

  while (true) {
    const response = await fetchWithRetry(
      `${apiUrl}/repos/${repository}/issues?state=all&sort=updated&direction=desc&per_page=100&page=${page}`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Bearer ${token}`,
          "X-GitHub-Api-Version": "2022-11-28",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`GitHub issue sync failed: ${response.status} ${response.statusText}`);
    }

    const batch = await response.json();
    issues.push(...batch.filter((item) => !item.pull_request));
    if (batch.length < 100) break;
    page += 1;
  }

  return issues;
}

async function fetchWithRetry(url, options, attempts = 3) {
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await fetch(url, options);
    } catch (error) {
      lastError = error;
      if (attempt < attempts) {
        await new Promise((resolve) => setTimeout(resolve, attempt * 1000));
      }
    }
  }
  throw lastError;
}

try {
  const issues = await fetchIssues();
  const payload = {
    syncedAt: new Date().toISOString(),
    repository,
    items: issues.map((issue) => ({
      number: issue.number,
      title: issue.title,
      state: issue.state,
      stateReason: issue.state_reason ?? null,
      url: issue.html_url,
      createdAt: issue.created_at,
      updatedAt: issue.updated_at,
      closedAt: issue.closed_at,
      comments: issue.comments,
      author: issue.user
        ? { login: issue.user.login, url: issue.user.html_url, avatarUrl: issue.user.avatar_url }
        : null,
      assignees: (issue.assignees ?? []).map((assignee) => ({
        login: assignee.login,
        url: assignee.html_url,
        avatarUrl: assignee.avatar_url,
      })),
      labels: (issue.labels ?? []).map((label) =>
        typeof label === "string"
          ? { name: label, color: "6e7781", description: null }
          : { name: label.name, color: label.color, description: label.description ?? null }
      ),
      milestone: issue.milestone
        ? { title: issue.milestone.title, url: issue.milestone.html_url }
        : null,
    })),
  };

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, `${JSON.stringify(payload, null, 2)}\n`);
  console.log(`Synced ${payload.items.length} issues from ${repository}.`);
} catch (error) {
  console.error(`Issue sync failed after retries: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
