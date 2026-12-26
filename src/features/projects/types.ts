export type Project = {
  id: string;
  name: string;
  statement?: string | null;
  theme?: string;
  private?: boolean;
  logo?: string | null;
  owner?: {
    id: string;
    name: string;
    country: string | null;
    role: "owner";
    avatar: string | null;
  };
  role?: string;
  is_owner?: boolean;
  is_collaborator?: boolean;
  is_pending_invite?: boolean;
  collaboration_request_id?: string | null;
};

export type ProjectUpdate = Partial<{
  name: string;
  statement: string | null;
  theme: string;
  private: boolean;
}>;
