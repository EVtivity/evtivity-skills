Generated from https://www.evtivity.com/docs/getting-started/agent-skills. Do not edit.

# Agent Skills

Install the EVtivity Agent Skills, so your coding agent can set up, operate and troubleshoot EVtivity.

This page shows you how to give your coding agent the EVtivity Agent Skills. The agent can then install, configure, operate and troubleshoot EVtivity for you.

## Before You Start

- Node.js, which includes `npx`.
- A coding agent that reads the [Agent Skills](https://agentskills.io) format, such as Claude Code, OpenAI Codex, GitHub Copilot, Gemini CLI or Cursor.

## Install the Skills

Run this command in your project folder:

```bash
npx skills add EVtivity/evtivity-skills
```

The command asks which agents to install for. These options change it:

| Option | What it does |
|---|---|
| `-a <agent>` | Selects an agent, for example `claude-code`, `codex`, `github-copilot`, `gemini-cli` or `cursor`. Repeat it for more agents |
| `-g` | Installs for your user instead of the project |
| `-y` | Skips the questions |
| `--skill <name>` | Installs one skill, for example `evtivity-getting-started` |

Example: install every skill for Claude Code and Codex, for your user and without questions:

```bash
npx skills add EVtivity/evtivity-skills -a claude-code -a codex -g -y
```

To update the skills later, run `npx skills update`.

### What You'll See

The command ends with **Installation complete** and the list of 13 skills. Start your agent again and ask it, for example: "Stand up EVtivity locally with Docker."

> **Warning:**
>
> Skills run with the permissions of your agent. Read the commands your agent proposes before you approve them, above all on a system with real data.

## Next Steps

- [Skills repository](https://github.com/EVtivity/evtivity-skills): every skill, the other ways to install, and how to pin a version.
- [Quick Start](https://www.evtivity.com/docs/getting-started/quick-start): the same setup by hand.
- [MCP Server](https://www.evtivity.com/docs/integrations/mcp-server): connect an AI agent to a running CSMS.
