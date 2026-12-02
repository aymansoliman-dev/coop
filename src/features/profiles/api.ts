export async function getProfile(userId: string) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/users/profile/${userId}`, {
      method: "GET",
      credentials: "include",
      signal: controller.signal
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
