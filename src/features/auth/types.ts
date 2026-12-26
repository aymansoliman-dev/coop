import type { StackItem } from "../stack/types";

export type User = {
  id: string;
  name: string;
  username: string;
  email: string;
  role: string;
  country: string | null;
  avatar: string | Blob | undefined;
  bio: string | null;
  score: number;
  private: boolean;
  onboarded: boolean;
  created_at: string; // timestamp
  stack: StackItem[];
};
