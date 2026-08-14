# Hermes Agent User Guide

**The self-improving AI agent built by Nous Research.**

---

## Table of Contents

1. [Installation](#1-installation)
2. [Quick Start](#2-quick-start)
3. [CLI Interface](#3-cli-interface)
4. [Configuration](#4-configuration)
5. [Tools & Toolsets](#5-tools--toolsets)
6. [Skills System](#6-skills-system)
7. [Memory System](#7-memory-system)
8. [MCP Integration](#8-mcp-integration)
9. [Messaging Gateway](#9-messaging-gateway)
10. [Cron Scheduling](#10-cron-scheduling)
11. [Context Files](#11-context-files)
12. [Security](#12-security)
13. [Architecture](#13-architecture)
14. [FAQ & Troubleshooting](#14-faq--troubleshooting)

---

## 1. Installation

### Windows (Native)
```powershell
iex (irm https://hermes-agent.nousresearch.com/install.ps1)
```

### Linux / macOS / WSL2
```bash
curl -fsSL https://hermes-agent.nousresearch.com/install.sh | bash
```

### With Hermes Desktop (Recommended)
Download the [Hermes Desktop installer](https://hermes-agent.nousresearch.com/) from the website.

### Verify Installation
```bash
hermes --version
hermes doctor
```

---

## 2. Quick Start

### First-Time Setup
```bash
hermes setup --portal    # Fastest path: Nous Portal OAuth (free, covers model + tools)
hermes setup             # Full interactive setup
```

### Run Your First Chat
```bash
hermes                    # Interactive CLI (default)
hermes --tui              # Modern TUI with modal overlays
hermes chat -q "Hello"    # Single query mode
```

### Key Commands
| Command | Description |
|---------|-------------|
| `hermes` | Start interactive chat |
| `hermes model` | Choose model/provider |
| `hermes tools` | Configure enabled tools |
| `hermes setup` | Full setup wizard |
| `hermes doctor` | Diagnose issues |
| `hermes update` | Update to latest version |
| `hermes --continue` | Resume last session |

---

## 3. CLI Interface

### Interface Layout
- **Banner**: Shows model, terminal backend, working directory, tools, skills
- **Status Bar**: Model name, token count, context bar, cost, duration
- **Input Prompt**: Type messages, use slash commands

### Keybindings
| Key | Action |
|-----|--------|
| `Enter` | Send message |
| `Alt+Enter`, `Ctrl+J` | New line (multi-line) |
| `Ctrl+C` | Interrupt agent |
| `Ctrl+D` | Exit |
| `Tab` | Accept autocomplete |
| `!command` | Shell mode (zero cost) |

### Slash Commands
| Command | Description |
|---------|-------------|
| `/help` | Show command help |
| `/model` | Show/change current model |
| `/tools` | List available tools |
| `/skills browse` | Browse skills hub |
| `/background <prompt>` | Run background task |
| `/skin` | Switch CLI theme |
| `/voice on` | Enable voice mode |
| `/status` | Show session info |
| `/context` | Context usage breakdown |
| `/sessions` | Open session picker |

### Background Sessions
```bash
/background Analyze logs in /var/log and summarize errors
```
Spawns an isolated agent session. Results appear as a panel when complete.

---

## 4. Configuration

### Config Files
- `~/.hermes/config.yaml` - Settings (model, tools, preferences)
- `~/.hermes/.env` - API keys and secrets ONLY
- `~/.hermes/SOUL.md` - Agent personality
- `~/.hermes/memories/` - Persistent memory

### Manage Configuration
```bash
hermes config show                    # View current config
hermes config edit                    # Open in editor
hermes config get <KEY>              # Get specific value
hermes config set <KEY> <VALUE>      # Set value
hermes config unset <KEY>            # Remove value
hermes config check                  # Check for missing options
```

### Configuration Precedence
1. CLI arguments (highest priority)
2. `~/.hermes/config.yaml`
3. `~/.hermes/.env`
4. Built-in defaults

### Environment Variable Substitution
```yaml
# In config.yaml
auxiliary:
  vision:
    api_key: ${GOOGLE_API_KEY}
```

---

## 5. Tools & Toolsets

### Core Toolsets
| Toolset | Description |
|---------|-------------|
| `web` | Web search + extraction |
| `terminal` | Shell commands and process management |
| `file` | File read/write/search/patch |
| `browser` | Browser automation |
| `vision` | Image analysis |
| `image_gen` | Image generation |
| `tts` | Text-to-speech |
| `memory` | Persistent memory |
| `session_search` | Search past conversations |
| `delegation` | Subagent task delegation |
| `cronjob` | Scheduled task management |
| `computer_use` | Desktop GUI control |
| `code_execution` | Sandboxed Python execution |

### Managing Tools
```bash
hermes tools                          # Interactive tool manager
hermes tools list                     # List all tools
hermes tools enable <toolset>         # Enable a toolset
hermes tools disable <toolset>        # Disable a toolset
```

### Per-Session Toolsets
```bash
hermes chat --toolsets web,terminal,skills
hermes chat --toolsets all             # Enable all tools
```

---

## 6. Skills System

### What Are Skills?
Skills are reusable knowledge documents the agent can load when needed. They follow progressive disclosure to minimize token usage.

### Managing Skills
```bash
hermes skills list                    # List installed skills
hermes skills browse                  # Browse skills hub
hermes skills install <ID>            # Install from hub
hermes skills search <query>          # Search skills
hermes skills inspect <ID>            # View skill details
```

### Using Skills in Chat
```bash
/gif-search funny cats
/github-pr-workflow create a PR for auth refactor
/excalidraw                           # Just skill name loads instructions
```

### Stacking Multiple Skills
```bash
/github-pr-workflow /test-driven-development fix issue #123 and open PR
```

### Creating Skills
```bash
hermes skills create                  # Interactive skill creator
```

Or manually in `~/.hermes/skills/<name>/SKILL.md`:
```yaml
---
name: my-skill
description: Brief description of what this skill does
version: 1.0.0
platforms: [macos, linux]
metadata:
  hermes:
    tags: [python, automation]
---

# Skill Title

## When to Use
Trigger conditions.

## Procedure
1. Step one
2. Step two

## Pitfalls
- Known failure modes

## Verification
How to confirm it worked.
```

---

## 7. Memory System

### Memory Files
| File | Purpose | Limit |
|------|---------|-------|
| `MEMORY.md` | Agent's personal notes | 2,200 chars |
| `USER.md` | User profile | 1,375 chars |

Both stored in `~/.hermes/memories/` and injected into system prompt.

### Memory Tool Actions
```python
memory(action="add", target="memory", content="User prefers dark mode")
memory(action="add", target="user", content="User is John, prefers concise responses")
memory(action="replace", target="memory", old_text="dark mode", content="User prefers light mode")
memory(action="remove", target="memory", old_text="obsolete fact")
```

### Best Practices
- **Save**: User preferences, environment facts, corrections, conventions
- **Skip**: Trivial info, easily re-discovered facts, raw data dumps, session ephemera
- **Format**: Declarative facts, not imperatives

---

## 8. MCP Integration

### What is MCP?
MCP (Model Context Protocol) lets Hermes connect to external tool servers for GitHub, databases, file systems, and more.

### Quick Setup
```bash
hermes mcp add github --url "https://mcp.github.com"
hermes mcp catalog                    # View Nous-approved MCPs
hermes mcp install linear             # Install from catalog
hermes mcp list                       # List configured servers
hermes mcp test <name>                # Test connection
```

### Configuration
```yaml
mcp_servers:
  filesystem:
    command: "npx"
    args: ["-y", "@modelcontextprotocol/server-filesystem", "/home/user/projects"]
  github:
    url: "https://mcp.github.com"
    headers:
      Authorization: "Bearer ${GITHUB_TOKEN}"
```

### Tool Selection
```bash
hermes mcp configure github           # Select which tools to enable
```

---

## 9. Messaging Gateway

### Supported Platforms
| Platform | Voice | Images | Streaming |
|----------|-------|--------|-----------|
| Telegram | ✅ | ✅ | ✅ |
| Discord | ✅ | ✅ | ✅ |
| Slack | ✅ | ✅ | ✅ |
| WhatsApp | — | ✅ | ✅ |
| Signal | — | ✅ | — |
| Email | — | ✅ | — |
| Teams | — | ✅ | — |
| Matrix | ✅ | ✅ | ✅ |
| Home Assistant | — | — | — |

### Gateway Commands
```bash
hermes gateway run                    # Start in foreground
hermes gateway install                # Install as service
hermes gateway start                  # Start service
hermes gateway stop                   # Stop service
hermes gateway status                 # Check status
hermes gateway setup                  # Interactive setup
```

### Chat Commands (in Messaging)
| Command | Description |
|---------|-------------|
| `/new` or `/reset` | Start fresh conversation |
| `/model [provider:model]` | Change model |
| `/status` | Show session info |
| `/voice on` | Enable voice replies |
| `/sessions` | List past sessions |
| `/help` | Show commands |

---

## 10. Cron Scheduling

### Creating Jobs
```bash
hermes cron create "every 2h" "Check server status"
hermes cron create "0 9 * * *" "Send morning digest" --skill blogwatcher
hermes cron create "every 1h" "Summarize feed" --skill blogwatcher --skill maps
```

### Managing Jobs
```bash
hermes cron list                      # List all jobs
hermes cron pause <id>                # Pause a job
hermes cron resume <id>               # Resume a job
hermes cron run <id>                  # Run immediately
hermes cron remove <id>               # Delete a job
hermes cron edit <id> --schedule "30m" # Edit schedule
```

### Chat Commands
```bash
/cron add "every 2h" "Check server status"
/cron list
/cron pause <id>
```

### Delivery Options
| Option | Description |
|--------|-------------|
| `"origin"` | Back to where job was created (default) |
| `"local"` | Save to `~/.hermes/cron/output/` |
| `"telegram"` | Telegram home channel |
| `"discord:#channel"` | Specific Discord channel |
| `"slack"` | Slack home channel |
| `"email"` | Email delivery |

---

## 11. Context Files

### Supported Files
| File | Purpose | Priority |
|------|---------|----------|
| `.hermes.md` | Project instructions | Highest |
| `AGENTS.md` | Project context/conventions | High |
| `CLAUDE.md` | Claude Code context | Medium |
| `SOUL.md` | Global personality | Always loaded |
| `.cursorrules` | Cursor IDE conventions | Low |

### Location
- **SOUL.md**: `~/.hermes/SOUL.md` (global)
- **Project files**: Working directory and parent directories (git root → CWD)

### Example AGENTS.md
```markdown
# Project Context

This is a Next.js 14 web application with Python FastAPI backend.

## Architecture
- Frontend: Next.js 14 with App Router in `/frontend`
- Backend: FastAPI in `/backend`, uses SQLAlchemy ORM
- Database: PostgreSQL 16

## Conventions
- Use TypeScript strict mode
- Python follows PEP 8 with type hints
- Tests in `__tests__/` (frontend) or `tests/` (backend)
```

---

## 12. Security

### Security Layers
1. **User authorization** — Allowlists, DM pairing
2. **Command approval** — Human-in-the-loop for dangerous ops
3. **File write safety** — Protected paths, optional sandbox
4. **Container isolation** — Docker/Mobile/Singularity sandboxing
5. **MCP credential filtering** — Environment variable isolation
6. **Context file scanning** — Prompt injection detection
7. **Cross-session isolation** — Sessions cannot access each other
8. **Input sanitization** — Working directory validation

### Approval Modes
```yaml
approvals:
  mode: smart           # smart | manual | off
  timeout: 300          # seconds to wait
  cron_mode: deny       # deny | approve
```

### YOLO Mode
```bash
hermes --yolo           # Start with all approvals bypassed
/yolo                   # Toggle during session
```

**Warning:** YOLO mode disables all safety checks except hardline blocklist.

### Hardline Blocklist (Always Active)
- `rm -rf /` and variants
- Fork bombs
- Direct block device writes
- Piping untrusted URLs to `sh`

---

## 13. Architecture

### System Overview
```
┌─────────────────────────────────────────────────────┐
│                    Entry Points                      │
│  CLI  │  Gateway  │  ACP  │  Batch  │  API Server   │
└──────────────────┬──────────────────────────────────┘
                   │
                   ▼
┌─────────────────────────────────────────────────────┐
│                   AIAgent (Core)                     │
│  Prompt Builder │ Provider Resolution │ Tool Dispatch │
└──────────────────┬──────────────────────────────────┘
                   │
        ┌──────────┴──────────┐
        ▼                     ▼
┌──────────────────┐  ┌──────────────────┐
│ Session Storage  │  │   Tool Backends  │
│ (SQLite + FTS5)  │  │ (6 terminal      │
│                  │  │  5 browser       │
│                  │  │  4 web           │
│                  │  │  MCP dynamic)    │
└──────────────────┘  └──────────────────┘
```

### Data Flow (CLI)
```
User input → HermesCLI.process_input()
         → AIAgent.run_conversation()
         → prompt_builder.build_system_prompt()
         → API call (OpenAI/Anthropic/etc.)
         → tool_calls? → model_tools.handle_function_call()
         → final response → display → save to SessionDB
```

### Data Flow (Gateway)
```
Platform event → Adapter.on_message()
             → GatewayRunner._handle_message()
             → authorize user
             → resolve session key
             → create AIAgent with session history
             → AIAgent.run_conversation()
             → deliver response back through adapter
```

---

## 14. FAQ & Troubleshooting

### Common Issues

**Q: Hermes won't start**
```bash
hermes doctor              # Diagnose issues
hermes model               # Verify provider
hermes setup               # Re-run setup wizard
```

**Q: Model not responding**
```bash
hermes config get model    # Check current model
hermes model               # Change provider
hermes config get OPENROUTER_API_KEY  # Verify key
```

**Q: Gateway won't connect to platform**
```bash
hermes gateway status      # Check gateway status
hermes gateway setup       # Reconfigure platform
hermes config get gateway  # Check config
```

**Q: Tools not working**
```bash
hermes tools               # Check enabled tools
hermes tools enable <toolset>  # Enable missing tools
```

**Q: Session won't resume**
```bash
hermes sessions list       # Find session ID
hermes --resume <id>       # Resume by ID
```

### Recovery Toolkit
1. `hermes doctor`
2. `hermes model`
3. `hermes setup`
4. `hermes sessions list`
5. `hermes --continue`
6. `hermes gateway status`

### Useful Commands
```bash
hermes version              # Check version and update status
hermes dump                 # Copy-paste setup summary for debugging
hermes prompt-size          # Show system prompt byte breakdown
hermes backups              # List available backups
hermes logs                 # View gateway/error logs
hermes approvals            # Mine approval history for allowlists
```

---

## Appendix: Quick Reference

### Essential Commands
```bash
# Daily use
hermes                          # Start chat
hermes --tui                    # Start TUI
hermes chat -q "question"       # One-shot query
hermes --continue               # Resume last session

# Setup and configuration
hermes setup                    # Interactive setup
hermes setup --portal           # Quick Portal setup
hermes model                    # Change model/provider
hermes config set <key> <val>   # Set config value
hermes doctor                   # Health check
hermes update                   # Update Hermes

# Tools and skills
hermes tools                    # Tool manager
hermes skills                   # Skill manager
hermes skills install <id>      # Install from hub

# Gateway and messaging
hermes gateway                  # Manage gateway
hermes gateway setup            # Configure platforms
hermes gateway install          # Install as service

# Sessions and memory
hermes sessions                 # Manage sessions
hermes memory                   # Memory management
hermes backup                   # Create backup
```

### Environment Variables
| Variable | Purpose |
|----------|---------|
| `OPENROUTER_API_KEY` | OpenRouter API key |
| `ANTHROPIC_API_KEY` | Anthropic API key |
| `GOOGLE_API_KEY` | Google/Gemini API key |
| `GITHUB_TOKEN` | GitHub MCP access |
| `HERMES_HOME` | Custom Hermes home directory |

---

**Documentation:** https://hermes-agent.nousresearch.com/docs/  
**GitHub:** https://github.com/NousResearch/hermes-agent  
**Discord:** https://discord.gg/NousResearch
