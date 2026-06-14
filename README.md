# egskit-delivery

EGS master Claude Code template for engineering teams. 10 agents, 11 hooks, 78 skills, 25 guide knowledge packs — giving every team member consistent, high-quality output across all roles.

## How it works

The kit installs as a **devDependency**. Heavy directories (skills, agents, hooks, rules — 170+ files) stay inside `node_modules` and are **symlinked** into `.claude/`. User-facing docs (guides, context, plans) are copied as real files you can read and edit.

This means your project stays clean — you only see your own files, not 200+ kit internals.

## Installation

### One-time setup: configure GitLab npm registry

```bash
npm config set @eastgate-software:registry https://code.eastgatesoftware.com/api/v4/packages/npm/
npm config set //code.eastgatesoftware.com/api/v4/packages/npm/:_authToken YOUR_PERSONAL_ACCESS_TOKEN
```

> Create a personal access token at GitLab with `read_api` scope.

### Install into a project

```bash
cd /path/to/your-project
npm install --save-dev @eastgate-software/egskit-delivery
```

That's it. The `postinstall` script automatically:
- Creates symlinks for `.claude/agents/`, `.claude/hooks/`, `.claude/skills/`, `.claude/rules/`
- Copies guides, context templates, plans, CLAUDE.md, AGENTS.md
- Updates `.gitignore` to exclude symlinked dirs

### For projects without package.json

```bash
cd /path/to/your-project
npx @eastgate-software/egskit-delivery init
```

This creates `package.json`, installs the kit, and runs setup.

### Update to latest version

```bash
npm update @eastgate-software/egskit-delivery
```

The `postinstall` re-runs automatically: symlinks are refreshed, kit-managed files are updated, and user-owned files are preserved.

### Check status

```bash
npx egskit-delivery status
```

### Customizing skills or workflows (lock/unlock)

After install, you may want to override a specific skill, agent, or rule. When you lock a file inside a symlinked directory, the kit **materializes** that directory (replaces the symlink with real files) so you can edit it:

```bash
# Lock a skill — the .claude/skills/ symlink becomes a real directory
npx egskit-delivery lock .claude/skills/ba-brief/SKILL.md

# Lock multiple files
npx egskit-delivery lock .claude/rules/java.md .claude/agents/engineer.md
```

To revert to the upstream version:

```bash
# Unlock — if no more locked files in that dir, symlink is restored
npx egskit-delivery unlock .claude/skills/ba-brief/SKILL.md
```

### CLI reference

| Command | Effect |
|---------|--------|
| `egskit-delivery init` | Install kit (adds devDep, creates symlinks, copies files) |
| `egskit-delivery update` | Refresh symlinks and kit-managed files |
| `egskit-delivery lock <path> [...]` | Protect file(s) from update (materializes symlinked dir) |
| `egskit-delivery unlock <path> [...]` | Remove protection (restores symlink if no more locks) |
| `egskit-delivery status` | Show symlinks, files, and locked status |
| `egskit-delivery board <subcommand>` | Interact with project board (Azure DevOps / GitLab) |
| `egskit-delivery guide` | Quick role-based workflow reference |
| `egskit-delivery release` | Auto-bump version from commits, tag, and push |
| `egskit-delivery release --dry-run` | Preview what release would do |

| Flag | Works with | Effect |
|------|-----------|--------|
| `--force` | `init`, `update` | Replace real dirs with symlinks, overwrite locked files |
| `--dry-run` | `init`, `update` | Show what would happen without writing |

## IT Setup (for non-dev staff)

For BD, marketing, or other non-dev team members, IT can run a single command:

```bash
cd /path/to/their-project
curl -fsSL https://code.eastgatesoftware.com/eastgate-software/engineering-standards/EGS-Engineering-Kit/-/raw/development/setup.sh | bash
```

## Quick Start (after install)

> **You MUST customize these files before using the kit.** The session-init hook will warn on every startup if defaults are still in place.

### Step 1: Configure Your Project

| # | File | What to Configure | Why It Matters |
|---|------|-------------------|----------------|
| 1 | `.claude/project.json` | Set `project.name` and `project.team` | Session init displays this; notifications and reports reference it |
| 2 | `context/domain-glossary.md` | Add your project's approved terminology | Every skill uses these terms — synonyms get flagged |
| 3 | `context/tech-stack.md` | List your actual stack (frameworks, DBs, hosting) | Skills reference this for implementation suggestions |
| 4 | `context/team-conventions.md` | Adjust story format, sizing guide, DoR/DoD if needed | BA and dev skills enforce these standards |
| 5 | `openspec/config.yaml` | Update `context:` with project name, stack, purpose | OpenSpec specs use this for requirement tracking |
| 6 | `.claude/.env` | Copy from `.claude/.env.example`, add credentials | Teams webhooks, board PAT — secrets stay local and gitignored |

### Step 2: Optional Integrations

**Teams Notifications** (the old Incoming Webhook connector was retired Dec 31, 2025 — use Workflows instead):
1. Open the target Teams channel → click **"+"** (Apps) at the top → search **"webhook"**
2. Under **Workflows**, select **"Post to a channel when a webhook request is received"**
3. Name the workflow, confirm the channel, click **"Add workflow"**
4. Copy the generated webhook URL → paste in `.claude/.env` as `TEAMS_WEBHOOK_URL=...`
5. In `.claude/project.json`, set `"notifications": { "enabled": true }`
   > **Note:** Workflows webhooks do not support Private channels — use Standard channels only.

**Board Integration (Azure DevOps / GitLab):**
1. In `.claude/project.json`, set the `board` section:
   - Azure DevOps: `"provider": "azure-devops"`, `"org": "your-org"`, `"project": "your-project"`
   - GitLab: `"provider": "gitlab"`, `"projectId": "123"` (and optionally `"host"` for self-hosted)
2. Add `BOARD_PAT=your-token` to `.claude/.env`
3. Test: `npx egskit-delivery board list`

**OpenSpec CLI:**
```bash
npm install -g @fission-ai/openspec@latest
```

### Step 3: Launch and Try It

```bash
claude
```

Type `/` to see all available skills organized by role, then try the recommended first workflow for your role below.

## Recommended First Workflow by Role

Pick your role and follow the starter workflow. Each builds confidence with real output before diving deeper.

### BA (Business Analyst)
```
/ba-brief Users want to export their dashboard as PDF
```
Then follow the pipeline prompts: `/ba-story` → `/ba-review` → `/ba-testplan` → `/ba-handoff`.
Each skill reads the previous output automatically. After the pipeline, try delegating to the `ba-quality-gate` agent for an automated peer review.

**If requirements change after a client meeting:**
```
/ba-meeting-notes [paste meeting transcript]
/ba-change-request
```

### Dev (Developer)
Tell Claude about a feature and let the agent pipeline handle it:
```
I need to implement the CSV export feature from plans/260414-PROJ-88-csv-export/ba-handoff.md.
Delegate to the tech-lead agent to create an implementation plan.
```
The tech-lead creates a plan with phases, then you delegate to `backend-engineer`, `frontend-engineer`, and `tester` agents in parallel.

**For quick tasks** (single-stack, no planning needed):
```
/dev-spec Add a rate limiter to the /api/v1/export endpoint
```

### PM (Project Manager)
```
/pm-backlog-groom [paste your backlog items or link to board]
```
Then: `/pm-sprint-plan` → `/pm-standup` (daily) → `/pm-retro` (end of sprint).

**Board integration** (after configuring board in project.json):
```bash
npx egskit-delivery board sprint "Sprint 12"
```
PM skills auto-detect board config and pull live data (sprint items, velocity, team members). No extra flags needed.

**Enterprise PM skills:**
- `/pm-health-dashboard` — sprint health with RAG scoring (GREEN/AMBER/RED)
- `/pm-exec-report` — board-ready executive summary for stakeholders
- `/pm-prioritize` — rank backlog using WSJF, RICE, ICE, or MoSCoW
- `/pm-resource-plan` — team capacity planning with skill matrix and allocation

### QA (Quality Assurance)
```
/qa-testplan [paste the user story or feature description]
```
Then: `/qa-bug-report` for defects found → `/qa-regression` for affected areas.
Or delegate to the `tester` agent for automated E2E + integration test generation.

### DevSecOps
```
/devsecops-threat-model [describe the system or feature]
```
Then: `/devsecops-pipeline` → `/devsecops-deploy` → `/devsecops-rollback` (if needed).

### Pre-Sales / SA
```
/presales-01-discovery [paste client brief or meeting notes]
```
Then follow the 8-step pipeline:
`/presales-02-proposal-brief` → `/presales-03-mockup` → `/presales-04-client-qa` → `/presales-05-sa-artifact-design` → `/presales-06-estimate` → `/presales-07-technical-proposal` → `/presales-08-presentation`

Human review gates are required after steps 2 (proposal brief), 3 (mockup), 4 (client walkthrough), and 5 (architecture).

## Key Agents to Know

| When You Need... | Delegate To | What It Does |
|------------------|-------------|--------------|
| An implementation plan | `tech-lead` | Splits work into backend/frontend phases with file ownership |
| Backend code | `backend-engineer` | API endpoints, services, DB migrations, unit tests (TDD) |
| Frontend code | `frontend-engineer` | React components, pages, state, responsive design, unit tests |
| Simple/single-stack feature | `engineer` | Full-stack implementation when backend/frontend split is unnecessary |
| E2E + integration tests | `tester` | Playwright E2E + integration tests from BA test plan |
| Code review | `code-reviewer` | Security, performance, EGS standards review |
| Bug investigation | `debugger` | Root cause analysis with evidence chain |
| UI/UX design spec | `ui-ux-designer` | Component hierarchy, design tokens, responsive breakpoints |
| BA quality checks | `ba-quality-gate` | Mechanical review of BA deliverables (banned words, AC format, DoR) |
| Documentation updates | `docs-manager` | Updates API docs, architecture, context files after implementation |

To delegate: just describe the task and mention the agent name. Example:
```
Delegate to the code-reviewer agent to review the changes on this branch.
```

## Onboarding — Read in This Order

| # | Document | What You'll Learn | Time |
|---|----------|-------------------|------|
| **1** | [01-SKILLS-VS-AGENTS.md](guides/01-SKILLS-VS-AGENTS.md) | When to type `/skill` vs delegate to an agent. Decision flowchart, per-role tables, concrete examples. | 5 min |
| **2** | Your role's cheat sheet | What commands and pipelines you have. Quick-start examples, tips, what happens automatically. | 3 min |
| **3** | [02-USER-GUIDE.md](guides/02-USER-GUIDE.md) | What happens under the hood. Hook call stacks, flow diagrams per role, what gets loaded at each step. | 15 min |
| **4** | [CLAUDE.md](CLAUDE.md) | System rules. Core rules, hook response protocol, full skill and agent tables. | 5 min |
| **5** | [AGENTS.md](AGENTS.md) | Full inventory. All agents, hooks, skills, guides, rules, and EGS conventions in one place. | 5 min |

**Cheat sheets by role** (in [`guides/`](guides/)):

| Role | Cheat Sheet |
|------|------------|
| BA | [BA-Cheat-Sheet.md](guides/BA-Cheat-Sheet.md) |
| Dev | [Dev-Cheat-Sheet.md](guides/Dev-Cheat-Sheet.md) |
| QA | [QA-Cheat-Sheet.md](guides/QA-Cheat-Sheet.md) |
| DevSecOps | [DevSecOps-Cheat-Sheet.md](guides/DevSecOps-Cheat-Sheet.md) |
| PM | [PM-Cheat-Sheet.md](guides/PM-Cheat-Sheet.md) |
| Pre-Sales / SA | [PreSales-SA-Cheat-Sheet.md](guides/PreSales-SA-Cheat-Sheet.md) |

## Project Structure (after install)

```
your-project/
├── .claude/
│   ├── agents/        -> node_modules/.../agents  (symlink, gitignored)
│   ├── hooks/         -> node_modules/.../hooks   (symlink, gitignored)
│   ├── skills/        -> node_modules/.../skills  (symlink, gitignored)
│   ├── rules/         -> node_modules/.../rules   (symlink, gitignored)
│   ├── session-state/    (runtime, gitignored)
│   ├── settings.json     (kit-managed)
│   ├── statusline.cjs    (kit-managed)
│   ├── project.json      <- EDIT (project config)
│   └── .env              <- EDIT (Teams webhook, gitignored)
├── context/              <- EDIT (domain glossary, tech stack, conventions)
├── openspec/
│   ├── config.yaml       <- EDIT (project context for specs)
│   ├── specs/            (living specs)
│   └── changes/          (active proposals)
├── guides/               (cheat sheets, user guide — copied, readable)
├── plans/                (templates, reports)
├── CLAUDE.md             (Claude Code system instructions)
├── AGENTS.md             (project knowledge base)
└── node_modules/@eastgate-software/egskit-delivery/
    └── (170+ kit files hidden here)
```

## Releasing a new version

```bash
egskit-delivery release           # auto-detect bump from conventional commits
egskit-delivery release --dry-run # preview without changes
egskit-delivery release patch     # force a specific bump type
```

## Customization

**User-owned files** (never overwritten):
- `context/domain-glossary.md`, `context/tech-stack.md`, `context/team-conventions.md`, `context/company-profile.md`
- `openspec/config.yaml`
- `.claude/project.json`, `.claude/.env`

**Kit-managed files** (overwritten on update unless locked):
- `.claude/settings.json`, `.claude/statusline.cjs`, `CLAUDE.md`, `AGENTS.md`, `guides/*`, `plans/templates/*`

**Symlinked directories** (auto-managed, hidden in node_modules):
- `.claude/agents/`, `.claude/hooks/`, `.claude/skills/`, `.claude/rules/`

To customize a kit-managed file: edit it then run `egskit-delivery lock <path>`.
To customize a file inside a symlinked dir: lock it — the dir gets materialized automatically.
