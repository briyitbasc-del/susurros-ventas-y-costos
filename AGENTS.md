# Project architecture
- Use TanStack Start with the existing file-based router; workspace modules share the root page and URL search state because they are sections of one business workspace.
- Store private business records in Lovable Cloud with owner-scoped RLS; never persist business data in browser storage.
- Use a security-invoker SQL aggregate for business reports so totals include all matching records and preserve owner access.
- Sales snapshot the material cost when recorded so later material edits do not change historical profit.
