import type { User } from "../auth/types";

export type Collaborator = Omit<
  User,
  "role" | "created_at" | "private_id" | "onboarded"
> & {
  user_role: string;
  project_role: "owner" | "collaborator";
};

// I want to rename "role" to "user_role", and add prop "project_role" and be the same type

export type CollaborationRequest = {
  id: string;
  project_id: string;
  status: "pending" | "accepted" | "rejected";
  created_at: string;
};

export type ReceivedCollaborationRequest = CollaborationRequest & {
  actor_id: string;
  target_id: string;
  project_name: string;
  project_logo: string | null;
  project_statement: string | null;
  owner_id: string;
  owner_name: string;
  owner_avatar: string | null;
  owner_bio: string | null;
  owner_country: string | null;
  owner_role: string | null;
};
