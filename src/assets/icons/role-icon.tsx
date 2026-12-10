import * as React from "react";
import { Crown, Users2 } from "lucide-react";

export interface RoleIconProps extends React.ComponentPropsWithoutRef<"svg"> {
  /** Icon size in pixels, or "full" to fill the parent. Defaults to 24. */
  size?: number | string;
  /** Stroke color. Defaults to currentColor. */
  color?: string;
  /** Line thickness. Defaults to 2. */
  strokeWidth?: number | string;
}

/** Project owner. */
export const OwnerIcon = React.forwardRef<SVGSVGElement, RoleIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, ...props }, ref) => (
    <Crown
      ref={ref}
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      {...props}
    />
  ),
);

OwnerIcon.displayName = "OwnerIcon";

/** Project collaborator. */
export const CollaboratorIcon = React.forwardRef<SVGSVGElement, RoleIconProps>(
  ({ size = 24, color = "currentColor", strokeWidth = 2, ...props }, ref) => (
    <Users2
      ref={ref}
      size={size}
      color={color}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      {...props}
    />
  ),
);

CollaboratorIcon.displayName = "CollaboratorIcon";

/* Convenience wrapper */

export type ProjectRole = "owner" | "collaborator";

const roleIcons = {
  owner: OwnerIcon,
  collaborator: CollaboratorIcon,
} satisfies Record<ProjectRole, React.ElementType>;

export function RoleIcon({
  role,
  ...props
}: RoleIconProps & { role?: string | null }) {
  const key = role?.trim().toLowerCase() as ProjectRole | undefined;
  const Icon = key ? roleIcons[key] : undefined;

  if (!Icon) return null;

  return <Icon {...props} />;
}
