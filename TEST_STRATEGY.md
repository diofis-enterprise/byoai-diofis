# Handoff and testing

## Independent cold start

Give the receiving agent only a checkout containing these files and the short prompt in KICKSTART_AGENT.md. With no prior chat, ask it to identify the active task, affected files, acceptance criteria and stop point. Compare its answer with TASKS.md. Record model, checkout SHA, mismatches and follow-up questions. If the first task is ambiguous, fix the documentation before claiming portability.

## Local baseline

Use Linux, Bash, curl, Git and Node 24. Run from a clean trusted checkout with port 3901 free. Use npm ci, then bash test.sh. Require exit 0 and two OK lines. The suite checks Studio reproducibility, compilation, MCP prompts, owner isolation and task flow. Use git diff --check and git diff --cached --check on the patch. Browser work has separate checks in KICKSTART_AGENT.md.

## P2-01 collision rehearsal

After building, run this Bash block from the repository root. It intentionally diagnoses the current behavior. The timeout bounds a server that incorrectly starts. The diagnostic itself is not an automated assertion.

```bash
set -eu
root=$PWD
scratch=$(mktemp -d)
trap 'rm -rf "$scratch"' EXIT
mkdir -p "$scratch/skills/probe"
printf '%s\n' '---' 'name: probe' 'description: Synthetic fixture' '---' 'Example' > "$scratch/skills/probe/SKILL.md"
printf '%s\n' '{"improve_module":"Example"}' > "$scratch/skills/probe/prompts.json"
for variant in absent present; do
  if [ "$variant" = present ]; then cp -r skills/module-author "$scratch/skills/"; fi
  code=0
  (cd "$scratch" && PORT=0 DATA_DIR="$scratch/data" timeout 3s node "$root/dist/server.js") > "$scratch/log" 2>&1 || code=$?
  printf '%s exit=%s\n' "$variant" "$code"
  grep -F 'Invalid or duplicate prompt improve_module' "$scratch/log" || true
done
```

Before the fix, exit 124 indicates the service stayed running. After the fix require a prompt-specific error and nonzero exit other than timeout in both variants. Reject unrelated crashes, including missing dependencies. For a positive control, replace the fixture key with probe_workflow and verify it appears in prompts/list using the MCP client on a disposable port. Clean up the process and temporary data. Do not use a timeout alone as proof of success.

## Product-level acceptance

Use the five cases in [ROADMAP.md](ROADMAP.md). For each case start separate fresh chats for the original and revised guide, keep model and answers fixed within a pair, and record actual settings. Score each required decision as confirmed, explicitly open, overlooked or invented. Count repeated questions, total turns and token usage where available. Mark unavailable metrics as unknown. Do not claim improvement from one run. Repeat across two clients and two models before public release.

Require reviewer confirmation of all critical decisions, explicit handling of unresolved conflicts, testable acceptance conditions and no unexplained regressions. Record a sanitized result summary per version. A second model successfully editing the repo proves only the tested handoff. It does not validate the quality of generated PRDs.
