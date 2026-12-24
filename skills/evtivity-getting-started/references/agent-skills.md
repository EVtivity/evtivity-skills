Generated from https://www.evtivity.com/docs/getting-started/agent-skills. Do not edit.

# Agent Skills

Install the EVtivity Agent Skills, so your coding agent can set up, operate and troubleshoot EVtivity.

This page shows you how to give your coding agent the EVtivity Agent Skills. The agent can then install, configure, operate and troubleshoot EVtivity for you.

## Before You Start

- Node.js, which includes `npx`.
- A coding agent that reads the [Agent Skills](https://agentskills.io) format, such as Claude Code, OpenAI Codex, GitHub Copilot, Gemini CLI or Cursor.

## Install the Skills

1. Open a terminal in your project folder.
2. Run this command:

   ```bash
   npx skills add EVtivity/evtivity-skills
   ```

3. Answer the questions. The command asks which agents to install for.
4. Start your agent again, so it loads the skills.

These options change the command:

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

The command ends with **Installation complete** and the list of installed skills. Ask your agent, for example: "Stand up EVtivity locally with Docker."

> **Warning:**
>
> Skills run with the permissions of your agent. Read the commands your agent proposes before you approve them, above all on a system with real data.

## Next Steps

- [Skills repository](https://github.com/EVtivity/evtivity-skills): every skill, the other ways to install, and how to pin a version.
- [Quick Start](https://www.evtivity.com/docs/getting-started/quick-start): the same setup by hand.
- [MCP Server](https://www.evtivity.com/docs/integrations/mcp-server): connect an AI agent to a running CSMS.
