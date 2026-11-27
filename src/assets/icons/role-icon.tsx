import * as React from "react";

export interface RoleIconProps extends React.ComponentPropsWithoutRef<"svg"> {
  /** Icon size in pixels, or "full" to fill the parent. Defaults to 24. */
  size?: number | string;
  /** Stroke color. Defaults to currentColor. */
  color?: string;
  /** Line thickness. Defaults to 2. */
  strokeWidth?: number | string;
}

function createRoleIcon(name: string, children: React.ReactNode) {
  const Icon = React.forwardRef<SVGSVGElement, RoleIconProps>(
    (
      {
        size = 24,
        color = "currentColor",
        strokeWidth = 2,
        className,
        ...props
      },
      ref,
    ) => {
      const dimension = size === "full" ? "100%" : size;

      return (
        <svg
          ref={ref}
          xmlns="http://www.w3.org/2000/svg"
          width={dimension}
          height={dimension}
          viewBox="0 0 24 24"
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="butt"
          strokeLinejoin="miter"
          strokeMiterlimit={10}
          aria-hidden="true"
          className={["role-icon", `role-${name.toLowerCase()}`, className]
            .filter(Boolean)
            .join(" ")}
          {...props}
        >
          {children}
        </svg>
      );
    },
  );
  Icon.displayName = `${name}Icon`;
  return Icon;
}

/** Crown: the project owner. */
export const OwnerIcon = createRoleIcon(
  "Owner",
  <>
    <path d="M3 7L8.5 12L12 5L15.5 12L21 7L19 18H5Z" />
    <path d="M5 21H19" />
  </>,
);

/** Two people: a collaborator. */
export const CollaboratorIcon = createRoleIcon(
  "Collaborator",
  <>
    <circle cx="8" cy="8" r="3.5" />
    <path d="M1 21V16H15V21" />
    <circle cx="18" cy="9" r="2.5" />
    <path d="M18 14H23V21" />
  </>,
);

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
