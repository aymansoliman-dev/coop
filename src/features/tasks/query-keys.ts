export const taskQueryKeys = {
  projectTasks: (projectId: string) =>
    ["projects", projectId, "tasks"] as const,
  task: (projectId: string, taskId: string) =>
    ["projects", projectId, "tasks", taskId] as const,
};
