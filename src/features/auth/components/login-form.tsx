"use client";

import { cn } from "cn";
import { Button } from "@/shared/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { Spinner } from "@/shared/components/ui/spinner";
import { type ComponentProps, useEffect } from "react";
import { useLogin } from "@/features/auth/hooks/use-login";
import { useAuthUiStore } from "@/features/auth/stores/auth-ui-store";
import { EyeClosedIcon, EyeIcon } from "lucide-react";
import Link from "next/link";
import { GitHubIcon } from "@/assets/icons";

export function LoginForm({ className, ...props }: ComponentProps<"div">) {
  const passwordIsVisible = useAuthUiStore((s) => s.loginPasswordVisible);
  const togglePasswordVisible = useAuthUiStore(
    (s) => s.toggleLoginPasswordVisible,
  );

  // Never leave the password revealed when coming back to the form.
  useEffect(() => () => useAuthUiStore.getState().reset(), []);

  const { mutate, isPending } = useLogin();

  function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    mutate({ email, password });
  }

  return (
    <div className={cn("flex flex-col gap-4", className)} {...props}>
      <form method="POST" onSubmit={handleSubmit}>
        <FieldGroup className="gap-4">
          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest text-landing-purple">
              Your workspace awaits
            </span>
            <h1 className="text-balance text-4xl font-medium tracking-tight">
              Welcome back.
            </h1>
            <FieldDescription>
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="dark:text-landing-lavender! text-landing-purple!"
              >
                Sign up
              </Link>
            </FieldDescription>
          </div>
          <Field className="flex-row">
            <FieldLabel
              htmlFor="email"
              className="w-24! px-2 text-muted-foreground bg-muted rounded-md"
            >
              Email
            </FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="m@example.com"
              className="border-none"
              disabled={isPending}
              autoComplete="email"
              required
            />
          </Field>
          <Field className="flex-row">
            <FieldLabel
              htmlFor="password"
              className="w-24! text-muted-foreground px-2 bg-muted rounded-md"
            >
              Password
            </FieldLabel>
            <div className="flex gap-2">
              <Input
                id="password"
                name="password"
                type={passwordIsVisible ? "text" : "password"}
                placeholder="password"
                className="border-none z-10"
                disabled={isPending}
                autoComplete="password"
                required
              />
              <Button
                type="button"
                aria-label={
                  passwordIsVisible ? "Hide password" : "Show password"
                }
                variant="secondary"
                onClick={togglePasswordVisible}
                className="border-none h-full aspect-square py-[.7rem]"
                disabled={isPending}
              >
                {passwordIsVisible ? <EyeIcon /> : <EyeClosedIcon />}
              </Button>
            </div>
          </Field>
          <Field>
            <Button type="submit" disabled={isPending} className="h-10">
              {isPending ? <Spinner /> : <span>Log in</span>}
            </Button>
          </Field>
          <FieldSeparator>Or</FieldSeparator>
          <Field className="grid gap-4 sm:grid-cols-2">
            <Button
              variant="outline"
              type="button"
              disabled={isPending}
              className="border"
            >
              <GitHubIcon className="size-5" />
              Continue with GitHub
            </Button>
            <Button
              variant="outline"
              type="button"
              disabled={isPending}
              className="border"
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path
                  d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                  fill="currentColor"
                />
              </svg>
              Continue with Google
            </Button>
          </Field>
        </FieldGroup>
      </form>
      <FieldDescription className="px-6 text-center text-xs">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  );
}
