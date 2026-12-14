const ALLOWED_VIEWS = new Set(['v_public_metrics', 'v_order_summary', 'v_support_kb']);
const MUTATING_SQL = /\b(INSERT|UPDATE|DELETE|DROP|ALTER|TRUNCATE|GRANT|REVOKE|EXEC)\b/i;

export function assertSafeReadOnlyQuery(viewName: string, sql: string): void {
  if (!ALLOWED_VIEWS.has(viewName)) {
    throw new Error(`MCP Guardrail blocked non-allowlisted view: ${viewName}`);
  }
  if (MUTATING_SQL.test(sql) || !/^\s*SELECT\b/i.test(sql)) {
    throw new Error('MCP Guardrail blocked non-SELECT or mutating SQL statement.');
  }
}

export function redactSensitiveOutput(raw: string): string {
  return raw
    .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[REDACTED_EMAIL]')
    .replace(/\b(sk_|pk_|whsec_|ghp_)[A-Za-z0-9_\-]{12,}\b/g, '[REDACTED_SECRET]')
    .replace(/\b[A-Z]{5}[0-9]{4}[A-Z]\b/g, '[REDACTED_PAN]');
}
