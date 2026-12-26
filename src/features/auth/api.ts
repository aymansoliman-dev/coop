import type { User } from "@/features/auth/types";

export type SignupData = {
  name: string;
  email: string;
  password: string;
};

export async function signup(data: SignupData): Promise<User> {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 10000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/signup`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
        signal: controller.signal,
      },
    );

    clearTimeout(timeoutId);
    const responseData = await response.json();
    if (!response.ok) {
      throw new Error(responseData.error || "Signup failed!");
    }

    return responseData as User;
  } finally {
    clearTimeout(timeoutId);
  }
}

type UsernameCheckResponse = {
  available: boolean;
};

let usernameCheckTimer: ReturnType<typeof setTimeout> | undefined;
let pendingUsernameCheck: ((result: UsernameCheckResponse) => void) | undefined;

export function checkUsername(
  username: string,
): Promise<UsernameCheckResponse> {
  if (usernameCheckTimer) clearTimeout(usernameCheckTimer);
  pendingUsernameCheck?.({ available: true });

  return new Promise((resolve, reject) => {
    pendingUsernameCheck = resolve;
    usernameCheckTimer = setTimeout(async () => {
      pendingUsernameCheck = undefined;

      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/usernames/verify?username=${encodeURIComponent(username)}`,
          {
            method: "GET",
          },
        );
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to verify username");
        }

        resolve(data as UsernameCheckResponse);
      } catch (error) {
        reject(error);
      }
    }, 400);
  });
}

export async function login({
  email,
  password,
}: {
  email: string;
  password: string;
}) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 10000);

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
        signal: controller.signal,
      },
    );

    clearTimeout(timeoutId);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Failed to login! Please try again");
    }

    return data;
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export async function logout() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/logout`, {
    method: "POST",
    credentials: "include", // required so the browser sends and updates the cookie
  });
  if (!res.ok) throw new Error("Logout failed");
}

export async function fetchLoggedInUser() {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 10000);

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`, {
      method: "GET",
      credentials: "include",
    });

    clearTimeout(timeoutId);
    const data = await response.json();

    if (!response.ok) throw new Error(data.error || "Failed to fetch user!");

    return data;
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

export async function completeOnboarding(payload?: FormData) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/onboard`, {
    method: "PATCH",
    credentials: "include",
    body: payload,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || "Failed to complete onboarding");
  return data;
}
