import type {
  CollaborationRequest,
  ReceivedCollaborationRequest,
} from "@/features/collaborations/types";

export async function fetchCollaborators(projectId: string) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/projects/${projectId}/collaborators`,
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

export async function fetchSentCollaborationRequests(
  targetId: string,
): Promise<CollaborationRequest[]> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/collaboration-requests/sent/${targetId}/`,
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
      throw new Error(data.error || "Failed to fetch collaboration requests!");
    }

    return data;
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export async function fetchReceivedCollaborationRequests(): Promise<
  ReceivedCollaborationRequest[]
> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/collaboration-requests/received/`,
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
      throw new Error(data.error || "Failed to fetch collaboration requests!");
    }

    return data;
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export async function sendCollaborationRequest(
  projectId: string,
  targetId: string,
): Promise<CollaborationRequest> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/collaboration-requests/`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ projectId, targetId }),
        credentials: "include",
        signal: controller.signal,
      },
    );

    clearTimeout(timeoutId);
    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.error || "Failed to send collaboration request!");
    }
    return data as CollaborationRequest;
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export async function cancelCollaborationRequest(
  requestId: string,
): Promise<void> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/collaboration-requests/${requestId}/`,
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
      throw new Error(data.error || "Failed to delete collaboration request!");
    }
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export async function acceptCollaborationRequest(
  requestId: string,
): Promise<void> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/collaboration-requests`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ requestId, status: "accepted" }),
        credentials: "include",
        signal: controller.signal,
      },
    );

    clearTimeout(timeoutId);
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Failed to accept collaboration request!");
    }
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export async function rejectCollaborationRequest(
  requestId: string,
): Promise<void> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/collaboration-requests`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ requestId, status: "rejected" }),
        credentials: "include",
        signal: controller.signal,
      },
    );

    clearTimeout(timeoutId);
    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Failed to reject collaboration request!");
    }
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export async function kickCollaborator(
  collaboratorId: string,
  projectId: string,
) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 5000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/projects/${projectId}/collaborators/${collaboratorId}`,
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
      const contentType = response.headers.get("content-type") ?? "";
      if (contentType.includes("json")) {
        const data: unknown = await response.json();
        if (
          typeof data === "object" &&
          data !== null &&
          "error" in data &&
          typeof data.error === "string"
        ) {
          throw new Error(data.error);
        }
      }

      throw new Error(
        `Failed to remove collaborator (HTTP ${response.status}).`,
      );
    }
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}