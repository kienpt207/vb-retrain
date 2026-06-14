# EGS Engineering Standards — Claude Instructions

## Purpose
This repository contains shared commands, skills, agents, and context files that give every EGS team member consistent, high-quality engineering output via Claude Code.

## Before Every Command
Claude MUST read the following context files before executing any command:
- `context/domain-glossary.md` — approved terminology and definitions
- `context/tech-stack.md` — current technology landscape
- `context/team-conventions.md` — team standards and processes

If any of these files are missing, warn the user and proceed with available context.

## Workflows & Rules

Rules are loaded automatically by the hook system based on file context.

**IMPORTANT:** You must follow the development rules and primary workflow for all implementation tasks.
**IMPORTANT:** When adding/modifying hooks, agents, skills, or rules — you MUST update `.claude/assets/guides/02-USER-GUIDE.md` and affected role cheat sheets in `.claude/assets/guides/` per the doc-sync rule.
**IMPORTANT:** For new features and significant changes, use OpenSpec to track specs.

## Plugin File Path Resolution

Skill, agent, and rule bodies served by the egskit-delivery plugin (via MCP) often reference files with bare relative paths like `assets/context/domain-glossary.md` or `assets/scripts/gen_discovery_questions_template.py`. Resolve them by scheme, not by where the body came from:

1. **Bare relative path** (e.g. `assets/...`, no scheme) → it's a plugin-local file. Use the Read or Bash tool at `${CLAUDE_PLUGIN_ROOT}/<path>`. Do **NOT** call `readMcpResource` for bare paths.
2. **References start with  `@plugin:egskit-delivery:egskit-delivery-mcp:delivery://`** → it's an MCP resource. Use `readMcpResource` to `plugin:egskit-delivery` mcp server id and resource uri = `delivery://...`
3. **References start with `${CLAUDE_PROJECT_DIR}` means the path respacto to project folder


Never invent a `delivery://skills/<skill>/assets/...` URI from a bare path — those resources do not exist in the MCP catalog.

## Core Rules (All Stacks)
- Plan mode for any task with 3+ steps or architectural decisions
- Never mark a task complete without proving it works (tests, logs, demo)
- Follow EGS branch strategy: feature/* → develop → main
- All MRs require at least 1 reviewer
- Commit messages follow Conventional Commits: `<type>(<scope>): <description>`
- YAGNI / KISS / DRY

## Hook Response Protocol

### Privacy Block (`@@PRIVACY_PROMPT@@`)

When a tool call is blocked by the privacy-block hook, the output contains a JSON marker between `@@PRIVACY_PROMPT_START@@` and `@@PRIVACY_PROMPT_END@@`. **You MUST use the `AskUserQuestion` tool** to get user approval.

**Required Flow:**

1. Parse the JSON from the hook output
2. Use `AskUserQuestion` with the question data from the JSON
3. Based on user's selection:
   - **"Yes, approve access"** → Use `bash cat "filepath"` to read the file
   - **"No, skip this file"** → Continue without accessing the file

**IMPORTANT:** Always ask the user via `AskUserQuestion` first. Never work around the privacy block without explicit approval.

### Scout Block

When a tool call is blocked by the scout-block hook, it means you tried to access a heavy directory (node_modules, .git, target, dist, etc.). Adjust your approach — target specific source directories (src/, lib/, app/) instead of scanning broadly.

### Commit Guard

When a `git commit` is blocked by the commit-guard hook:
- **Bad format:** Rewrite as `<type>(<scope>): <description>`. Valid types: feat, fix, refactor, test, docs, chore, ci, perf, style, build, revert.
- **Protected branch:** Create a feature branch first: `git checkout -b feature/TICKET-XXX-description`
- **Secrets detected:** Unstage the file: `git reset HEAD <file>`

### Pipeline Reminder

After a role skill completes, the pipeline-reminder hook suggests the next step. Follow the suggested pipeline order — skipping steps leads to gaps in deliverables.

### Descriptive Naming

When writing new files, the descriptive-name hook injects naming convention guidance based on file extension. Follow the guidance — it matches EGS coding standards.

## Available Skills
| Role | Skills (invoke with /) | Pipeline |
|------|------------------------|----------|
| Pre-Sales | /presales-01-discovery, /presales-02-proposal-brief, /presales-03-mockup, /presales-04-client-qa, /presales-05-sa-artifact-design, /presales-06-estimate, /presales-07-technical-proposal, /presales-08-presentation, /presales-09-client-wbs | /presales-01-discovery → /presales-02-proposal-brief → /presales-03-mockup → /presales-04-client-qa → /presales-05-sa-artifact-design → /presales-06-estimate → /presales-07-technical-proposal → /presales-08-presentation → /presales-09-client-wbs (optional, client WBS format) |
| SA | /sa-system-design, /sa-diagram-redraw | Used in both pre-sales and delivery |
| BA | /ba-brief, /ba-story, /ba-review, /ba-testplan, /ba-impact, /ba-handoff, /ba-meeting-notes, /ba-change-request | /ba-brief → /ba-story → /ba-review → /ba-testplan |
| BA Change | /ba-meeting-notes, /ba-change-request | /ba-meeting-notes → /ba-change-request → /ba-impact → /ba-story → /ba-review → /ba-testplan |
| Dev | /dev-spec, /dev-api-design, /dev-code-review, /dev-ui-review, /dev-refactor, /dev-debug, /dev-migrate | /dev-spec → /dev-api-design → /dev-code-review |
| QA | /qa-testplan, /qa-bug-report, /qa-regression, /qa-perf-test | /qa-testplan → /qa-bug-report |
| DevSecOps | /devsecops-pipeline, /devsecops-deploy, /devsecops-rollback, /devsecops-incident, /devsecops-infra-review, /devsecops-threat-model, /devsecops-security-scan | /devsecops-threat-model → /devsecops-pipeline → /devsecops-deploy → /devsecops-rollback |
| PM | /pm-sprint-plan, /pm-backlog-groom, /pm-velocity, /pm-estimate, /pm-risk-register, /pm-standup, /pm-retro, /pm-resource-plan, /pm-health-dashboard, /pm-exec-report, /pm-prioritize | /pm-backlog-groom → /pm-sprint-plan → /pm-standup → /pm-retro |

## Available Agents
| Agent | Role | When to Use |
|-------|------|-------------|
| `tech-lead` | Tech Lead | Plan implementation, split backend/frontend phases |
| `ui-ux-designer` | UI/UX Designer | Translate mockups/wireframes into design specs |
| `backend-engineer` | Backend Engineer | API, services, DB, backend unit tests |
| `frontend-engineer` | Frontend Engineer | Components, pages, state, responsive, frontend unit tests |
| `engineer` | Full-Stack Engineer | Simple/single-stack features (fallback) |
| `tester` | QA Lead | E2E + integration tests (parallel with engineers) |
| `code-reviewer` | Staff Engineer | Review code for production-readiness |
| `debugger` | Senior SRE | Investigate bugs and performance issues |
| `docs-manager` | Technical Writer | Update documentation after implementation |
| `ba-quality-gate` | BA Peer Reviewer | Mechanical quality checks on BA deliverables |

See the orchestration protocol for delegation patterns and status protocol.
