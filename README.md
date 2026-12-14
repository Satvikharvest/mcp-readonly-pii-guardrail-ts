# mcp-readonly-pii-guardrail-ts
# Read-Only MCP Tool Guardrail & PII Redactor (TypeScript)

Lightweight defense-in-depth wrapper for Model Context Protocol (MCP) tool servers:
- Blocks mutating SQL/command verbs (`DROP`, `DELETE`, `UPDATE`, `INSERT`, `ALTER`)
- Enforces an explicit allowlist of read-only views/tools
- Redacts emails, API keys, phone numbers, and tax IDs before tool results enter LLM context

## Usage
Import `guardReadOnlyQuery` and `redactSensitiveOutput` inside your MCP tool handler before returning results to the agent loop.

---

### Building production multi-agent systems?
Extracted from the **[Autonomous AI Agent Architectures Vault](https://store.hcodel.in)** by Harvest Code Labs — includes 4 architecture handbooks, bounded Python supervisor graph, TypeScript MCP sandbox, automated eval harness, and 4-week client delivery SOP ($199 one-time commercial license).
