export const MainView = {
  Cowork: 'cowork',
  GardyConfig: 'gardyConfig',
  Experts: 'experts',
  Skills: 'skills',
  Connectors: 'mcp',
  ScheduledTasks: 'scheduledTasks',
  Library: 'library',
} as const;
export type MainView = typeof MainView[keyof typeof MainView];
