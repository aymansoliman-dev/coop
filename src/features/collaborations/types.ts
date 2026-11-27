import type { User } from "../auth/types"

export type Collaborator = Omit<User,
  "role" |
  "created_at" |
  "private_id" |
  "onboarded"
  > & {
  "user_role": string
  "project_role": "owner" | "collaborator"
  }

// I want to rename "role" to "user_role", and add prop "project_role" and be the same type
