import type { ProjectUpdate, Project } from "@/features/projects/types";

export async function fetchProjects() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/projects`,
      {
        method: "GET",
        credentials: "include",
        signal: controller.signal,
      },
    );

    clearTimeout(timeoutId);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data?.message || data?.error || "Failed to fetch projects!",
      );
    }

    if (!Array.isArray(data)) {
      console.error("GET /projects returned a non-array:", data);
      throw new Error("Unexpected response from /projects");
    }

    return data as Project[];
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export async function fetchProject(projectId: string) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/projects/${projectId}`,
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

    return data;
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export async function createNewProject({
  name,
  privacy,
  logo,
  statement,
}: {
  name: string;
  privacy: string;
  logo: File | null;
  statement: string | null;
}) {
  if (!name || !["Public", "Private"].includes(privacy)) {
    throw new Error("Project name and privacy are required!");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 10000);

  const body = new FormData();
  body.append("name", name);
  body.append("privacy", privacy);
  if (logo) body.append("logo", logo);
  if (statement) body.append("statement", statement);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/projects/create`,
      {
        method: "POST",
        credentials: "include",
        body,
        signal: controller.signal,
      },
    );
    clearTimeout(timeoutId);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to create project!");
    }
    return data;
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export async function deleteProject(projectId: string) {
  if (!projectId) {
    throw new Error("Project ID is required!");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 10000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/projects/${projectId}`,
      {
        method: "DELETE",
        credentials: "include",
        signal: controller.signal,
      },
    );
    clearTimeout(timeoutId);
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Failed to delete project!");
    }
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export async function updateProject(
  projectId: string,
  updates: ProjectUpdate,
): Promise<{ project: Project }> {
  if (!projectId) {
    throw new Error("Project ID is required!");
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 10000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/projects/${projectId}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(updates),
        signal: controller.signal,
      },
    );

    clearTimeout(timeoutId);

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "Failed to update project!");
    }
    return data as { project: Project };
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}
