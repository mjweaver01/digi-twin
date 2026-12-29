# digi-twin

**My central repo for notes, skills, work tooling, fitness, homilies, and more.** I'm Mike Weaver, and this is where the things I want to keep, reuse or build on live, as plain markdown in one place.

It does three jobs:

1. **Knowledge vault.** I write and browse it in [Obsidian](https://obsidian.md): notes, project plans, training logs, chess study and homilies.
2. **Context for AI agents.** It teaches Cursor, Claude Code or any MCP-capable client who I am, how I code and how I train, so I don't repeat myself in every project.
3. **Repo database.** Other projects read their data straight from the markdown here. I push a change, and the sites that use it pick it up.

**Find your way around:** [What lives here](#what-lives-here) · [What reads from it](#what-reads-from-it) · [AI agents](#ai-agents) · [Setup](#setup) · [Adapting this for yourself](#adapting-this-for-yourself)

## What lives here

| Area | What's in it |
|------|--------------|
| **Work and coding** | |
| [Context/](Context/) | Bio, career, skills |
| [Preferences/](Preferences/) | How I code, test and review, and how AI should behave |
| [Stacks/](Stacks/) | Conventions by tech stack, picked from the open project's `package.json` |
| [Patterns/](Patterns/) | Architecture patterns that cut across stacks |
| [Karpathy/](Karpathy/) | AI behavior reference, vendored from [upstream](https://github.com/forrestchang/andrej-karpathy-skills) |
| **Notes and plans** | |
| [Notes/](Notes/) | Guides for this vault, plus reference notes such as the local LLMs I run |
| [Plans/](Plans/) | Project plans and briefs |
| **Personal** | |
| [Fitness/](Fitness/) | Training program, workout and meal logs, PRs and progress |
| [Homilies/](Homilies/) | Homilies I've put together, most of them distilled from [Philosophizer](https://github.com/mjweaver01/philosophizer) conversations |
| [Chess/](Chess/) | Study notes, from the basics to openings |
| **Tooling** | |
| [skills/](skills/) | Agent skills: [`mike-digital-twin`](skills/mike-digital-twin/SKILL.md) for coding, [`mike-fitness`](skills/mike-fitness/SKILL.md) for training and logging |
| [scripts/](scripts/) | Setup for the Obsidian MCP bridge and my Claude Code status line |

[Home.md](Home.md) is the same map for Obsidian. [CLAUDE.md](CLAUDE.md) has the conventions for editing the vault itself.

## What reads from it

```mermaid
flowchart LR
    Edits["Me in Obsidian,<br/>or an AI agent"]
    Phil["Philosophizer<br/>conversations"]

    subgraph Twin["digi-twin (markdown on master)"]
        Fit["Fitness/"]
        Hom["Homilies/"]
        Code["Context · Preferences<br/>Stacks · Patterns"]
    end

    Dash["fitness-dashboard"]
    Site["homilies site"]
    Agents["AI agents in<br/>my other repos"]

    Edits --> Twin
    Phil --> Hom
    Fit -->|"read from GitHub"| Dash
    Hom -->|"read from GitHub"| Site
    Code -->|"Obsidian MCP"| Agents
```

| Project | Reads | How |
|---------|-------|-----|
| [fitness-dashboard](https://github.com/mjweaver01/fitness-dashboard) ([live](https://mjweaver01.github.io/fitness-dashboard/)) | The logs in `Fitness/` | The browser fetches the markdown from GitHub and parses it on every visit. Run locally, it reads the vault from disk |
| [homilies](https://github.com/mjweaver01/homilies) ([live](https://mjweaver01.github.io/homilies/)) | `Homilies/` | Built from the folder, then checks GitHub for anything newer each time it's opened |

There's no database, sync job or redeploy in between. A push to `master` shows up on both sites within about five minutes.

A homily can also grow into its own project. [where-every-line-crosses](https://github.com/mjweaver01/where-every-line-crosses) ([live](https://mjweaver01.github.io/where-every-line-crosses/)) is a 3D walk through [one of them](Homilies/2026-12-28-where-every-line-crosses.md), and [the-road-ends-in-a-garden](https://github.com/mjweaver01/the-road-ends-in-a-garden) ([live](https://mjweaver01.github.io/the-road-ends-in-a-garden/)) walks the way of the cross with [another](Homilies/2026-12-29-the-road-ends-in-a-garden.md). They have their own text, so they don't update from here.

**The file layout is the schema.** These projects depend on it, so before changing it:

- Don't rename or move the logs in `Fitness/`, and keep their headings and tables in the format set out in [`mike-fitness`](skills/mike-fitness/SKILL.md).
- Name homilies `YYYY-MM-DD-name.md`. Adding `status: draft` to the frontmatter keeps one off the site.
- Both sites read the `master` branch of this repo, which has to stay public.

## AI agents

Two skills tell an agent what to load, and they keep to their own areas:

| Skill | Use it for | Loads |
|-------|------------|-------|
| [`mike-digital-twin`](skills/mike-digital-twin/SKILL.md) | Any coding work | `Preferences/`, `Patterns/` and the matching `Stacks/` profile, with `Context/` and `Karpathy/` for reference |
| [`mike-fitness`](skills/mike-fitness/SKILL.md) | Programming workouts, logging training, meals and weight | `Fitness/` only |

`Fitness/`, `Chess/` and `Homilies/` are **never loaded for coding tasks**, and `Plans/` only when I name one.

### How context reaches a coding agent

```mermaid
flowchart BT
    Vault["digi-twin<br/>(open in Obsidian)"]
    Bridge["Local REST API + MCP Tools"]
    MCP["MCP client config"]
    Policy["Skill or few-shot prompt"]
    Agent["AI agent<br/>Cursor · Claude Code · …"]
    Project["Open project repo"]

    Vault <--> Bridge
    Bridge --> MCP
    MCP --> Agent
    Policy --> Agent
    Project -->|"stack detection<br/>(package.json)"| Agent
```

I keep digi-twin open in Obsidian while I code in other repos. The agent fetches notes over MCP, or from disk if MCP is down, in three layers:

1. **How AI should behave:** [AI Behavior](Preferences/AI%20Behavior.md) and [Code Review with AI](Preferences/Code%20Review%20with%20AI.md), backed by [Karpathy/CLAUDE](Karpathy/CLAUDE.md)
2. **How I code:** the rest of `Preferences/`, plus `Patterns/`
3. **What shape this project is:** the `Stacks/` profile that matches the open project

### Stack detection

There's no catalog of repos. The agent reads the open project's `package.json` and lockfile and matches them against [Stacks/Index](Stacks/Index.md), first match wins. If `ai` or `@ai-sdk/*` is present, it also loads [AI Agent App](Stacks/AI%20Agent%20App.md).

Project-local config (`.prettierrc`, `eslint.config.*`, `tsconfig.json`) always wins over stack defaults.

**Day-to-day guide:** [How to Use the Digital Twin](Notes/How%20to%20Use%20the%20Digital%20Twin.md)

## Setup

The Obsidian script is for macOS. The paths in the skills and the setup note are mine, so change them if your clone lives elsewhere.

```bash
git clone https://github.com/mjweaver01/digi-twin.git ~/Websites/digi-twin
cd ~/Websites/digi-twin

# Obsidian plugins + MCP server binary
./scripts/setup-obsidian-mcp.sh

# Optional: my Claude Code status line (needs jq)
bash scripts/setup-claude-statusline.sh
```

Then:

1. Open the vault in Obsidian and enable **Local REST API** and **MCP Tools**
2. Add the MCP server to your AI client (see [Obsidian MCP Setup](Notes/Obsidian%20MCP%20Setup.md))
3. Give the client a skill, or paste a few-shot prompt instead

| Client | MCP config | Skill |
|--------|------------|-------|
| **Cursor** | `~/.cursor/mcp.json`, see [the example](Notes/Obsidian%20MCP%20Setup.md#cursor) | Copy to `~/.cursor/skills/mike-digital-twin/SKILL.md` |
| **Claude Code** | Project or user MCP settings, same server command and API key | Point it at `skills/mike-digital-twin/SKILL.md`, or paste a few-shot prompt |
| **Other MCP clients** | Equivalent MCP server entry | Same skill file or prompt text |

`mike-fitness` installs the same way. `.obsidian/` is gitignored (local plugins and workspace state).

## Adapting this for yourself

It's built for me, but the pattern is generic:

1. **Clone the folder layout:** `Context/`, `Preferences/`, `Stacks/`, `Patterns/`, plus whatever personal areas you want to keep
2. **Replace the personal content:** start with `Context/About Me.md` and the preference notes
3. **Wire up MCP:** same Obsidian plugins, with your client's MCP config pointed at the vault server
4. **Give the agent a policy:** copy and rename `skills/mike-digital-twin/SKILL.md`, or paste a few-shot prompt at session start:

   > Follow my digital twin vault. Before non-trivial work, search Preferences and Stacks via MCP, detect stack from the open project's package.json, and match project-local config over stack defaults.

5. **Iterate from real sessions:** when the agent gets something wrong, patch the matching note instead of repeating the correction
6. **Build on the data:** if a folder has a steady format, a small site can read it straight from GitHub, the way mine do

## Credits

Behavioral guidelines adapted from [andrej-karpathy-skills](https://github.com/forrestchang/andrej-karpathy-skills) by Forrest Chang, derived from [Andrej Karpathy's observations](https://x.com/karpathy/status/2015883857489522876) on LLM coding pitfalls.

`Karpathy/` is vendored from that upstream repo (snapshot ~2026-05; only `CLAUDE.md` and `EXAMPLES.md` are load-bearing here, and install docs and translations are not carried). Don't edit vendored files; re-copy from upstream to update.
