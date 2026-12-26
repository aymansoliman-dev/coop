import type { NewTask, Task, TaskChanges } from "./types";

export async function fetchTasks(projectId: string): Promise<Task[]> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/projects/${projectId}/tasks`,
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        signal: controller.signal,
      },
    );

    clearTimeout(timeoutId);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to fetch project!");
    }

    return data as Task[];
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export async function addNewTask(
  projectId: string,
  newTaskData: NewTask,
): Promise<Task> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 10000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/projects/${projectId}/tasks`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(newTaskData),
        signal: controller.signal,
      },
    );

    clearTimeout(timeoutId);
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "Failed to add task!");
    }
    return data as Task;
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export async function updateTask({
  taskId,
  changes,
}: {
  taskId: string;
  changes: TaskChanges;
}): Promise<void> {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/tasks/${taskId}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(changes),
    },
  );
  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.error || data.message || "Update failed");
  }
}

export async function deleteTask(taskId: string): Promise<void> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/tasks/${taskId}`,
      {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        signal: controller.signal,
      },
    );

    clearTimeout(timeoutId);
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Failed to delete task!");
    }
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}
