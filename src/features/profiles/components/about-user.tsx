import { useProfile } from "../hooks/use-profile";

export function AboutUser() {
  const { data: profile, isPending } = useProfile();

  return (
    <div className="empty:hidden">
      {profile.bio && (
        <p className="text-muted-foreground text-sm">{profile.bio}</p>
      )}
      {profile.social_links && <div>{/* social links */}</div>}
    </div>
  );
}
