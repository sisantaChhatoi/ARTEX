export const queryKeys = {
  agents: () => ["agents"] as const,
  mcpServers: () => ["mcpServers"] as const,
  mcpTools: (id: number) => ["mcpTools", id] as const,
  resourceVisibilityOf: (kind: string) => ["resourceVisibility", kind] as const,
  resourceVisibility: (kind: string, id: number) => ["resourceVisibility", kind, id] as const,
  settings: () => ["settings"] as const,
  companies: () => ["companies"] as const,
  assetsAll: () => ["assets"] as const,
  assets: (type: string, limit: number, offset: number, companyId: number | null) =>
    ["assets", type, limit, offset, companyId] as const,
  searchAssetsAll: () => ["searchAssets"] as const,
  searchAssets: (dsl: string, type: string, limit: number, offset: number, companyId: number | null) =>
    ["searchAssets", type, limit, offset, companyId, dsl] as const,
  assetCounts: (taskId = "") => ["assetCounts", taskId] as const,
  commandStats: (q: { task?: string; q?: string }) => ["commandStats", q] as const,
  commands: (q: { task?: string; q?: string; page: number; size: number }) => ["commands", q] as const,
  llmRecordsAll: () => ["llmRecords"] as const,
  llmRecords: (q: { model?: string; session?: string; task?: string; page: number; size: number }) =>
    ["llmRecords", q] as const,
  llmRecordDetailAll: () => ["llmRecordDetail"] as const,
  llmRecordDetail: (id: number) => ["llmRecordDetail", id] as const,
  llmTasks: () => ["llmTasks"] as const,
  ssStatus: () => ["ssStatus"] as const,
  ssProjectsAll: () => ["ssProjects"] as const,
  ssProjects: (page: number, size: number, search: string, source: string) =>
    ["ssProjects", source, page, size, search] as const,
  ssTasksAll: () => ["ssTasks"] as const,
  ssTasks: (page: number, size: number, search: string, source: string) =>
    ["ssTasks", source, page, size, search] as const,
  workspaceList: (path = "") => ["workspaceList", path] as const,
  workspaceTail: (path: string, maxBytes: number) => ["workspaceTail", path, maxBytes] as const,
};
