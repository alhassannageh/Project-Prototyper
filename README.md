# Startup Prototyper Agent

> Turn a business idea into a production-ready MVP — with an approved demo video as the source of truth before a single line of code is written.

---

## What It Does

The agent walks your idea through five gated phases:

| Phase                     | Output                                                          |
| ------------------------- | --------------------------------------------------------------- |
| **1 — Product Discovery** | Executive summary, user personas, feature list, MVP scope       |
| **2 — Video Generation**  | Scene storyboard, interactive HTML mockups, PNG screenshots     |
| **2.5 — Video Approval**  | Feature coverage matrix, validation checklist, approval gate    |
| **3 — Architecture**      | Stack selection, system design, DB schema, API design, security |
| **5 — Implementation**    | Production-ready Next.js app, tests, CI/CD pipeline             |

**Hard rules the agent enforces:**

- No code is written until the demo video is approved
- Every MVP feature must appear in a video scene
- Every code component traces back to a video scene

---

## Project Layout

```
Project Prototyper/
├── .github/
│   └── agents/
│       └── startup-prototyper.agent.md   ← the agent definition
├── projects/
│   └── your-project-name/
│       ├── project-metadata.md
│       ├── 1-product-discovery/
│       ├── 2-video-generation/
│       │   └── 05-ui-mockups/            ← HTML mockups + PNG screenshots
│       ├── 2.5-video-approval/
│       ├── 3-architecture/
│       ├── 4-feature-mapping/
│       └── 5-implementation/
│           └── frontend/                 ← Next.js app
└── README.md
```

---

## How to Use the Agent

### GitHub Copilot Chat (VS Code) — Recommended

1. Open VS Code with GitHub Copilot Chat enabled.
2. Use `#file` to include the agent:

```
#file:.github/agents/startup-prototyper.agent.md

I want to build a dog walking marketplace.
```

---

### Claude Code (CLI / Desktop App)

Claude Code natively reads `.github/agents/*.agent.md` files and exposes them as named agents.

**Start a new project:**

```
> use startup-prototyper — I want to build a habit tracker app
```

**Or load it explicitly:**

```
> /agent startup-prototyper
```

**Continue an existing project:**

```
> use startup-prototyper to check phase 2.5 of projects/my-app
```

The agent will create the full folder structure under `projects/` automatically.

---

### VS Code with Claude Extension

1. Install the **Claude** extension from the VS Code marketplace.
2. Open this repository as your workspace root.
3. Open the chat panel (`Ctrl+Shift+P` → _Claude: Open Chat_).
4. Paste the agent definition into the system prompt, or reference it:

```
Use the instructions in .github/agents/startup-prototyper.agent.md.
I want to build: [your idea here]
```

The extension has access to your workspace files, so the agent can read and write project folders directly.

---

### Claude.ai Web Chat

1. Go to [claude.ai](https://claude.ai) and start a new conversation.
2. Open `.github/agents/startup-prototyper.agent.md`, copy the full contents.
3. Paste it as your first message, prefixed with:

```
Act as the following agent for this conversation:

[paste agent file contents here]

My idea: [describe your app]
```

**Tip:** Use a Project in Claude.ai and add the agent file as a Project Instruction so it persists across all conversations in that project.

> Note: Claude.ai cannot write files directly. Copy the generated content into your local folder structure manually, or use Claude Code for full automation.

---

### Cursor

1. Open this repo in Cursor.
2. Use `Cmd+L` to open the chat panel.
3. Reference the agent file with `@`:

```
@.github/agents/startup-prototyper.agent.md

I want to build a SaaS for freelance invoicing.
```

Cursor's codebase context means the agent can read existing project files and continue from any phase.

---

### Windsurf (Codeium)

1. Open this repo in Windsurf.
2. Open the Cascade panel.
3. Add the agent file as context and describe your idea:

```
Use @startup-prototyper.agent.md as your instructions.
Build me: [your idea]
```

---

### Any AI Chat Tool (Generic)

Copy the contents of `.github/agents/startup-prototyper.agent.md` and paste it as the system prompt or first message. Then describe your idea. The agent is self-contained — it will ask for your approval at each gate before proceeding.

---

## Starting a New Project

Regardless of the tool, describe your idea and the agent takes it from there:

```
I want to build a [type of app] that helps [target users] to [solve this problem].
```

**Example prompts:**

- _"I want to build a SaaS for small restaurants to manage reservations and waitlists."_
- _"Build me a simple habit tracker — users log daily habits, see streaks, get reminders."_
- _"I need an MVP for a freelancer invoice tool — create invoices, send by email, track payments."_

The agent will:

1. Suggest a project folder name
2. Ask for confirmation
3. Generate all Phase 1 discovery docs
4. Auto-proceed to video storyboard generation

---

## Approval Gates

The agent stops at two hard gates and waits for your response:

| Gate                      | Trigger                | Your response                                     |
| ------------------------- | ---------------------- | ------------------------------------------------- |
| **Video Approval**        | After Phase 2.5 review | `approve` / `request changes` / `modify features` |
| **Architecture Approval** | After Phase 3 review   | `approved` / `needs changes`                      |

Only after both approvals will the agent write any implementation code.

---

## Working on an Existing Project

Point the agent at a project folder to check its phase or continue:

```
Check phase 2.5 of projects/daily-todos
```

```
Continue the architecture phase for projects/my-app
```

```
Proceed with implementation for projects/invoice-tool
```

---

## Multi-Project Support

The agent manages multiple projects simultaneously under `projects/`. Each project is fully isolated in its own folder. Run them in parallel or switch between them:

```
Start a new project — I want to build a podcast discovery app
```

```
Switch to projects/daily-todos and continue phase 5
```

---

## Requirements

| Tool              | Requirement                                         |
| ----------------- | --------------------------------------------------- |
| VS Code           | Claude or Copilot Chat                              |
| Claude Code       | Claude Code CLI or Desktop App                      |
| Claude.ai         | Pro or Team plan (for Projects feature)             |
| Cursor / Windsurf | Any plan with chat                                  |
| MP4 generation    | ffmpeg installed (`brew install ffmpeg` on macOS)   |
| Screenshots       | Chrome installed (used by Puppeteer for HTML → PNG) |

---

## Tips

- **The video is the source of truth.** Every feature you want coded must appear in an approved video scene. Use the approval gate to add, remove, or revise features before any code is written.
- **Reuse mockups.** The HTML mockups in `2-video-generation/05-ui-mockups/` are interactive — open them in a browser to review before approving.
- **Change your mind early.** Requesting feature changes at Phase 2.5 is free. Changing them in Phase 5 means updating both code and documentation.
- **The implementation matches the mockups.** Colors, typography, and layout in the generated code are derived directly from the approved HTML mockups.

---

## Submission

### Project Description

**Startup Prototyper Agent** solves the problem of wasted engineering effort on ideas that haven't been validated. Most MVPs are built before the product is fully understood — leading to expensive rewrites, feature churn, and misaligned teams. This agent enforces a video-first, approval-gated workflow: no code is written until a demo video is approved, so every line of implementation traces back to a validated design decision.

**Features:**

- Five-phase gated pipeline: Discovery → Video → Approval → Architecture → Implementation
- Auto-generates HTML/PNG UI mockups from a written product idea
- Hard gates enforce that every MVP feature appears in an approved video scene
- Produces a production-ready Next.js app whose layout and components map 1:1 to the approved mockups
- Multi-project support — manage multiple ideas in parallel under `projects/`

**Technologies used:** Claude Code (Anthropic), GitHub Copilot, Next.js, ffmpeg, Puppeteer

### Demo Video

[https://youtu.be/OimqGISSGv4](https://youtu.be/OimqGISSGv4)

[![Watch the video](https://img.youtube.com/vi/VIDEO_ID/0.jpg)](https://youtu.be/OimqGISSGv4)

### Source Code

Public GitHub repository: [https://github.com/alhassannageh/Project-Prototyper](https://github.com/alhassannageh/Project-Prototyper)

### Architecture Diagram

```
User Idea
    │
    ▼
┌─────────────────────────────────────────────────────┐
│              Startup Prototyper Agent               │
│         (.github/agents/startup-prototyper.agent.md)│
└────────────────────┬────────────────────────────────┘
                     │
        ┌────────────▼────────────┐
        │   Phase 1: Discovery    │  ← GitHub Copilot / Claude Code
        │  Personas · Features    │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │  Phase 2: Video Gen     │  ← HTML mockups (Puppeteer → PNG)
        │  Storyboard · Mockups   │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │  Phase 2.5: Approval    │  ← Human gate (approve / revise)
        │  Coverage matrix        │
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │  Phase 3: Architecture  │  ← Stack · DB schema · API design
        └────────────┬────────────┘
                     │
        ┌────────────▼────────────┐
        │  Phase 5: Implementation│  ← Next.js app · Tests · CI/CD
        └─────────────────────────┘
```

**AI tooling:** GitHub Copilot drives code generation at each phase inside VS Code and Claude Code CLI.
