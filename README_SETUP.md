# Lumina Travel Codex Enhancement Kit — Setup

This kit contains:
- `.agents/skills/lumina-travel-portfolio/SKILL.md`: reusable project skill.
- `MASTER_PROMPT.md`: project-specific enhancement prompt.
- `README_SETUP.md`: these instructions.

## 1. Put the files in your repository

Extract/copy the contents of this kit into the root of your local `Lumina_Travel` repository.

The resulting structure should include:

```text
Lumina_Travel/
├── .agents/
│   └── skills/
│       └── lumina-travel-portfolio/
│           └── SKILL.md
├── MASTER_PROMPT.md
├── README_SETUP.md
├── frontend/
├── backend/
└── ...
```

Do not replace your existing files or folders. If `AGENTS.md` already exists, keep it and ask Codex to reconcile any conflicting instructions rather than overwriting it.

## 2. Open the project in Codex

1. Clone your repository if you have not already:

   ```bash
   git clone https://github.com/KaviduIsura/Lumina_Travel.git
   cd Lumina_Travel
   ```

2. Open the `Lumina_Travel` folder in your Codex-enabled editor or Codex environment.
3. Confirm Codex is working in the repository root.
4. Check that the skill file exists at `.agents/skills/lumina-travel-portfolio/SKILL.md`.

Codex discovers repository skills from `.agents/skills/`. Each skill folder contains a `SKILL.md` with YAML frontmatter and instructions. If the skill does not appear immediately, restart/refresh the Codex session and ask it to list available skills.

## 3. Run the master prompt

Open `MASTER_PROMPT.md`, copy its full contents, and paste them into a new Codex task while the repository is open.

Alternatively, start with this short instruction:

> Read and follow `.agents/skills/lumina-travel-portfolio/SKILL.md`, `MASTER_PROMPT.md`, and the repository's `AGENTS.md` if present. Begin with the repository audit only. Create `PROJECT_AUDIT.md` and a prioritized roadmap. Do not make major code changes until I review the audit.

After reviewing the audit, tell Codex:

> Proceed with the approved roadmap, one phase at a time. Preserve working functionality, run relevant checks after each phase, and update the documentation.

## 4. Recommended safe workflow

Before Codex edits files:

```bash
git status
git switch -c portfolio/lumina-travel-enhancement
```

Commit or back up any existing uncommitted work first. Do not work directly on your main branch for a large redesign.

Review each phase:

1. Audit and roadmap.
2. Design system and UI.
3. Frontend workflows.
4. Backend and data.
5. RAG and chatbot.
6. Testing and security.
7. README and documentation.
8. Final review.

Review diffs before accepting changes:

```bash
git diff
git status
```

Run the project's actual test/build commands. Ask Codex to inspect `package.json`, lockfiles, Python dependency files, and docs for the correct commands rather than assuming them.

## 5. Skills, plugins, and MCP are different

- **Skill:** reusable instructions that teach Codex how to perform a workflow. This kit provides one.
- **MCP server:** connects Codex to an external tool or data source. Configure only if useful and supported by your Codex environment.
- **Plugin/app integration:** connects an external service to ChatGPT or another supported host; it does not automatically install a Codex skill or configure local Codex.

Useful optional tools:
- Playwright for browser automation and end-to-end testing.
- GitHub integration for repository, issue, and pull-request workflows.
- Figma integration if you use Figma designs.

Do not assume a ChatGPT connector is automatically available inside Codex. Follow the official setup instructions for the specific Codex environment and MCP server.

## 6. Important precautions

- Never paste API keys into prompts or commit `.env` files.
- Keep `.env.example` limited to variable names and safe placeholders.
- Do not allow unreviewed destructive migrations or production changes.
- Do not ask Codex to invent testimonials, travel prices, ratings, analytics, or deployment URLs.
- Review code changes and test results before merging or pushing.
