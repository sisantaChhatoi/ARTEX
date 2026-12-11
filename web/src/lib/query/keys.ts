export const queryKeys = {
  agents: () => ["agents"] as const,
  mcpServers: () => ["mcpServers"] as const,
  mcpTools: (id: number) => ["mcpTools", id] as const,
  resourceVisibilityOf: (kind: string) => ["resourceVisibility", kind] as const,
  resourceVisibility: (kind: string, id: number) => ["resourceVisibility", kind, id] as const,
  settings: () => ["settings"] as const,
  tools: () => ["tools"] as const,
  llmProfiles: () => ["llmProfiles"] as const,
  companies: () => ["companies"] as const,
  conversations: () => ["conversations"] as const,
  conversationTokens: () => ["conversationTokens"] as const,
  interceptPending: () => ["interceptPending"] as const,
  tasks: (companyId: number | null = null) => ["tasks", companyId] as const,
  findings: (task?: string, company?: string) => ["findings", task, company] as const,
  stats: (task?: string) => ["stats", task] as const,
  activity: (task?: string, opts?: { intent?: string; since?: number; limit?: number }) =>
    ["activity", task, opts] as const,
  assetCounts: (taskId = "") => ["assetCounts", taskId] as const,
  usageStats: (days: number) => ["usageStats", days] as const,
  health: () => ["health"] as const,
  traffic: (
    page: number,
    size: number,
    q?: {
      host: string;
      method: string;
      q: string;
      body?: string;
      path?: string;
      status?: string;
      rewritten?: string;
      respMin?: string;
      respMax?: string;
      since?: string;
      until?: string;
      sort?: string;
      order?: string;
      company?: number | null;
    },
  ) => ["traffic", page, size, q] as const,
};
