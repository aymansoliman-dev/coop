export type UserRole =
  | "Project Manager"
  | "UI/UX Designer"
  | "Frontend Developer"
  | "Backend Developer"
  | "Full-Stack Developer"
  | "Mobile Developer"
  | "DevOps Engineer"
  | "Data Engineer"
  | "QA Engineer"
  | "Security Engineer"
  | "other";

export type CollaboratorRole = "owner" | "collaborator";

export type SocialPlatform =
  "gitHub" | "linkedIn" | "blueSky" | "portfolio" | "x" | "medium";

export interface ProfileStack {
  id: string;
  name: string;
}

export interface ProfileSocialLink {
  platform: SocialPlatform;
  url: string;
}

export interface ProfileRating {
  average: string;
  count: number;
}

export interface ProfileProject {
  id: string;
  name: string;
  logo: string | null;
  private: boolean;
  statement: string | null;
  created_at: string;
  role: CollaboratorRole;
  stars: number;
}

export interface PrivateProfile {
  id: string;
  name: string;
  username: string;
  avatar: string | null;
  country: string | null;
  role: UserRole | null;
  private: true;
}

export interface FullProfile {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  country: string | null;
  avatar: string | null;
  bio: string | null;
  score: number;
  private: boolean;
  created_at: string;
  email: string | null;
  isMe: boolean;
  stacks: ProfileStack[];
  socialLinks: ProfileSocialLink[];
  rating: ProfileRating;
  projects: ProfileProject[];
  tasksCompleted: number;
}

export type Profile = FullProfile | PrivateProfile;
