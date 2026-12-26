"use client";

import { cn } from "cn";
import { Button } from "@/shared/components/ui/button";
import {
  Field,
  FieldGroup,
  FieldDescription,
  FieldLabel,
  FieldSeparator,
} from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { Spinner } from "@/shared/components/ui/spinner";
import { type ComponentProps, useEffect } from "react";
import { useSignup } from "@/features/auth/hooks/use-signup";
import {
  CheckCircle2,
  EyeClosedIcon,
  EyeIcon,
  XCircle,
} from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import type { SignupData } from "@/features/auth/api";
import { GitHubIcon } from "@/assets/icons";
import { useAuthUiStore } from "@/features/auth/stores/auth-ui-store";

type SignupFormData = SignupData & {
  confirmPassword: string;
};

export function SignupForm({ className, ...props }: ComponentProps<"div">) {
  const passwordIsVisible = useAuthUiStore((s) => s.signupPasswordVisible);
  const togglePasswordVisible = useAuthUiStore(
    (s) => s.toggleSignupPasswordVisible,
  );

  // Never leave the password revealed when coming back to the form.
  useEffect(() => () => useAuthUiStore.getState().reset(), []);
  const {
    register,
    handleSubmit,
    getValues,
    trigger,
    watch,
    formState: { errors },
  } = useForm<SignupFormData>({
    mode: "onChange",
  });
  const password = watch("password", "");
  const confirmPassword = watch("confirmPassword", "");
  const passwordsMatch =
    password.length > 0 &&
    confirmPassword.length > 0 &&
    password === confirmPassword;

  useEffect(() => {
    if (getValues("confirmPassword")) {
      void trigger("confirmPassword");
    }
  }, [getValues, password, trigger]);

  const { mutate, isPending } = useSignup();

  function onSubmit(data: SignupFormData) {
    mutate({
      name: data.name,
      email: data.email,
      password: data.password,
    });
  }

  return (
    <div className={cn("flex flex-col gap-4", className)} {...props}>
      <form
        method="POST"
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col gap-3"
      >
        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-landing-purple">
            Let&apos;s make something
          </span>
          <h1 className="text-balance text-4xl font-medium tracking-tight">
            Get started.
          </h1>
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/login"
              className="dark:text-landing-lavender! text-landing-purple!"
            >
              Log in
            </Link>
          </p>
        </div>
        <FieldGroup>
          <Field className="flex-row">
            <FieldLabel
              htmlFor="name"
              className="w-21! shrink-0 px-2 text-muted-foreground bg-muted rounded-md text-nowrap"
            >
              Name
            </FieldLabel>
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              className={cn(
                "border-none",
                errors.name && "border-destructive ring-2 ring-destructive/20",
              )}
              aria-invalid={!!errors.name}
              disabled={isPending}
              minLength={2}
              maxLength={100}
              required
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 2,
                  message: "Name must be at least 2 characters",
                },
                maxLength: {
                  value: 100,
                  message: "Name must be 100 characters or fewer",
                },
              })}
            />
          </Field>
        </FieldGroup>
        <FieldGroup className="gap-3">
          <Field className="flex-row">
            <FieldLabel
              htmlFor="email"
              className="w-21! shrink-0 px-2 bg-muted rounded-md text-muted-foreground"
            >
              Email
            </FieldLabel>
            <Input
              id="email"
              type="email"
              placeholder="m@example.com"
              className={cn(
                "border-none",
                errors.email && "border-destructive ring-2 ring-destructive/20",
              )}
              aria-invalid={!!errors.email}
              disabled={isPending}
              required
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />
          </Field>
          <Field className="flex-row">
            <FieldLabel
              htmlFor="password"
              className="w-21! shrink-0 text-muted-foreground px-2 bg-muted rounded-md"
            >
              Password
            </FieldLabel>
            <div className="flex gap-2">
              <Input
                id="password"
                type={passwordIsVisible ? "text" : "password"}
                placeholder="8 characters min."
                className={cn(
                  "z-10",
                  errors.password &&
                    "border-destructive ring-2 ring-destructive/20",
                )}
                disabled={isPending}
                required
                aria-invalid={!!errors.password}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 8,
                    message: "Password must be at least 8 characters",
                  },
                })}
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
          <Field className="flex-row">
            <FieldLabel
              htmlFor="confirmPassword"
              className="w-21! shrink-0 text-muted-foreground px-2 bg-muted rounded-md"
            >
              Re-enter
            </FieldLabel>
            <div className="flex gap-2">
              <Input
                id="confirmPassword"
                type={passwordIsVisible ? "text" : "password"}
                placeholder="Confirm password"
                className={cn(
                  "z-10",
                  errors.confirmPassword &&
                    "border-destructive ring-2 ring-destructive/20",
                )}
                disabled={isPending}
                required
                aria-invalid={!!errors.confirmPassword}
                {...register("confirmPassword", {
                  required: "Please re-enter your password",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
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
          {confirmPassword ? (
            <FieldDescription
              role="status"
              aria-live="polite"
              className={cn(
                "pl-2 text-xs",
                passwordsMatch ? "text-green-600" : "text-destructive",
              )}
            >
              {passwordsMatch ? (
                <>
                  <CheckCircle2 className="mr-1 inline size-3.5" />
                  Passwords match
                </>
              ) : (
                <>
                  <XCircle className="mr-1 inline size-3.5" />
                  Passwords do not match
                </>
              )}
            </FieldDescription>
          ) : errors.confirmPassword ? (
            <FieldDescription className="pl-2 text-xs text-destructive">
              {errors.confirmPassword.message}
            </FieldDescription>
          ) : null}
        </FieldGroup>
        <FieldGroup className="gap-4">
          <Field>
            <Button type="submit" disabled={isPending} className="h-10">
              {isPending ? <Spinner /> : <span>Sign up</span>}
            </Button>
          </Field>
          <FieldSeparator>Or</FieldSeparator>
          <div className="flex flex-col gap-3 min-[380px]:flex-row">
            <Field className="min-w-0">
              <Button
                variant="outline"
                type="button"
                disabled={isPending}
                className="border px-2 text-xs sm:text-sm"
              >
                <GitHubIcon className="size-5" />
                Continue with GitHub
              </Button>
            </Field>
            <Field className="min-w-0">
              <Button
                variant="outline"
                type="button"
                disabled={isPending}
                className="border px-2 text-xs sm:text-sm"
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
          </div>
        </FieldGroup>
      </form>
      <p className="px-6 text-center text-muted-foreground text-xs">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </p>
    </div>
  );
}
