export async function fetchStackCatalog() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(
      `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.json`,
      {
        method: "GET",
        signal: controller.signal,
      },
    );

    if (!response.ok) {
      throw new Error("Failed to fetch stack catalog!");
    }

    clearTimeout(timeoutId);

    const data = (await response.json()) as Array<{
      name: string;
      color?: string;
      versions?: {
        svg?: string[];
      };
    }>;

    return data
      .filter((icon) => icon.versions?.svg?.includes("original"))
      .map((icon) => ({
        name: icon.name,
      }));
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function fetchProjectStack(projectId: string) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/projects/${projectId}/stack`,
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

type StackUpdate = {
  id?: string;
  name: string;
};

export async function updateProjectStack(
  projectId: string,
  stack: StackUpdate[],
): Promise<void> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/stacks/${projectId}/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify(stack.map(({ name }) => ({ name }))),
        signal: controller.signal,
      },
    );

    clearTimeout(timeoutId);
    if (!response.ok) {
      const responseText = await response.text();
      let errorMessage = `Failed to update project stack (${response.status})`;
      if (responseText) {
        try {
          const data = JSON.parse(responseText) as {
            error?: string;
            message?: string;
          };
          errorMessage = data.error || data.message || errorMessage;
        } catch {
          errorMessage = `${errorMessage}: ${responseText.slice(0, 200)}`;
        }
      }
      throw new Error(errorMessage);
    }
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}
