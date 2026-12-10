import { useProfile } from "../hooks/use-profile";

export function UserStats() {
  const { data: profile, isPending } = useProfile();

  if (isPending || !profile) return null;

  const stats = [
    {
      label: "Score",
      value: profile.score,
      edges: "border-b sm:border-r xl:border-b-0",
    },
    {
      label: "Rating",
      value: profile.rating.average,
      edges: "border-b lg:border-r xl:border-b-0",
    },
    {
      label: "Projects",
      value: profile.projects.length,
      edges:
        "border-b sm:border-r sm:border-b-0 lg:border-r-0 lg:border-b xl:border-r xl:border-b-0",
    },
    {
      label: "Tasks completed",
      value: profile.tasksCompleted,
      edges: "lg:col-span-3 xl:col-span-1",
    },
  ];

  return (
    <div className="grid select-none grid-cols-1 border sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 rounded-2xl">
      {stats.map(({ label, value, edges }) => (
        <div key={label} className={`flex items-baseline gap-1 p-4 ${edges}`}>
          <span className="text-2xl font-bold">{value}</span>
          <span className="text-sm text-muted-foreground">{label}</span>
        </div>
      ))}
    </div>
  );
}
