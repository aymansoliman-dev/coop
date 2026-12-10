"use client";

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/shared/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { User2Icon, LogOutIcon } from "lucide-react";
import { useMe } from "@/features/auth/hooks/use-me";
import { avatarFallbackText } from "@/shared/lib/utils";
import { UserSkeleton } from "@/features/auth/components/ui/user-skeleton";
import { useLogout } from "@/features/auth/hooks/use-logout";
import Link from "next/link";

export function NavUser() {
  const { mutate: logout } = useLogout();

  const { data: me, isPending } = useMe();
  if (isPending) return <UserSkeleton />;
  if (!me) return null;

  return (
    <div className="h-full aspect-square border-l">
      <DropdownMenu>
        <DropdownMenuTrigger className="p-0 h-full w-full">
          <Avatar className="h-full w-full grayscale">
            {me.avatar ? (
              <AvatarImage src={me.avatar} alt={me.name} />
            ) : (
              <AvatarFallback>{avatarFallbackText(me.name)}</AvatarFallback>
            )}
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          className="min-w-56 p-0 rounded-lg border"
          side="bottom"
          align="end"
          sideOffset={4}
        >
          <DropdownMenuGroup>
            <DropdownMenuLabel className="p-0 font-normal h-10 border-b">
              <div className="flex items-center gap-2 text-left text-sm h-full">
                <Avatar className="h-10 w-10">
                  {me.avatar ? (
                    <AvatarImage src={me.avatar} alt={me.name} />
                  ) : (
                    <AvatarFallback>
                      {avatarFallbackText(me.name)}
                    </AvatarFallback>
                  )}
                </Avatar>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span className="truncate font-medium text-foreground">
                    {me.name}
                  </span>
                  <span className="truncate text-xs text-muted-foreground">
                    {me.email}
                  </span>
                </div>
              </div>
            </DropdownMenuLabel>
          </DropdownMenuGroup>
          <DropdownMenuGroup className="**:cursor-pointer **:flex **:items-center **:gap-2 *:h-10">
            <DropdownMenuItem
              render={
                <Link href={`/profile/${me.id}`}>
                  <User2Icon />
                  Profile
                </Link>
              }
            />
            {/*<DropdownMenuItem>
              <Link href="/billing">
                <CreditCardIcon />
                Billing
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Link href="/requests">
                <BellIcon />
                Notifications
              </Link>
            </DropdownMenuItem>*/}
          </DropdownMenuGroup>
          <DropdownMenuItem onClick={() => logout()} className="h-10 border-t">
            <LogOutIcon />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
