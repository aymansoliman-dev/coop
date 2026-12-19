"use client";

import { useEffect } from "react";
import { useAuthUiStore } from "@/features/auth/stores/auth-ui-store";
import { FormProvider, useForm, type SubmitHandler } from "react-hook-form";
import { InfoIcon } from "lucide-react";
import { useOnboard } from "@/features/auth/hooks/use-onboard";
import { useMe } from "@/features/auth/hooks/use-me";
import { FileInput } from "@/features/projects/components/ui/file-input";
import { Button } from "@/shared/components/ui/button";
import { Field, FieldLabel } from "@/shared/components/ui/field";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { RoleField } from "@/features/roles/components/role-field";
import { CountryField } from "@/shared/components/country-field";
import Link from "next/link";
import Image from "next/image";
import coop from "@/../public/coop.svg";

type OnboardingValues = {
  role: string | null;
  country: string | null;
  bio: string | null;
};

const DEFAULT_VALUES: OnboardingValues = {
  role: null,
  country: null,
  bio: "",
};

export default function OnboardingPage() {
  const { data: me } = useMe();
  const { mutate: onboard, isPending } = useOnboard();

  const form = useForm<OnboardingValues>({ defaultValues: DEFAULT_VALUES });
  const { isDirty } = form.formState;

  // The avatar input isn't registered with the form, so track it here
  const hasAvatar = useAuthUiStore((s) => s.hasAvatar);
  const setHasAvatar = useAuthUiStore((s) => s.setHasAvatar);
  useEffect(() => () => useAuthUiStore.getState().reset(), []);

  const onSubmit: SubmitHandler<OnboardingValues> = (values, event) => {
    const { dirtyFields } = form.formState;

    const data = {
      role: dirtyFields.role ? values.role?.trim() || null : null,
      country: dirtyFields.country ? values.country : null,
      bio: dirtyFields.bio ? values.bio?.trim() || null : null,
    };

    // The avatar lives in the FileInput's own <input name="avatar">
    const file = new FormData(event?.target as HTMLFormElement).get("avatar");
    const avatar = file instanceof File && file.size > 0 ? file : null;

    // Nothing changed at all: behave exactly like "Skip for now"
    if (!form.formState.isDirty && !avatar) {
      onboard();
      return;
    }

    const payload = new FormData();
    payload.append("data", JSON.stringify(data));
    if (avatar) payload.append("avatar", avatar);
    onboard(payload);
  };

  return (
    <div className="flex min-h-dvh min-w-dvw flex-col items-center justify-center gap-4 bg-secondary p-8 text-secondary-foreground">
      <div className="flex flex-col items-center justify-center gap-3">
        <Image alt="coop logo" src={coop} width={40} height={40} />

        <h1 className="text-3xl">Your ID Card</h1>

        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <InfoIcon size={12} />
          <p>
            You can add these information later in your{" "}
            <Link href="/profile-settings">profile settings</Link>
          </p>
        </div>
      </div>

      <FormProvider {...form}>
        <form
          method="POST"
          onSubmit={form.handleSubmit(onSubmit)}
          // change events from the file input bubble up to the form
          onChange={(e) => {
            const target = e.target as HTMLFormElement;
            if (target.name === "avatar") {
              setHasAvatar((target.files?.length ?? 0) > 0);
            }
          }}
        >
          <div className="flex w-68 shrink-0 flex-col gap-2 sm:w-160 sm:flex-row">
            <FileInput
              name="avatar"
              className="h-68! w-68! **:data-[slot=file-upload-dropzone]:border-none"
            />

            {/* sm:h-68 matches the avatar height, so this column can never be
                taller than it. Keep the two values in sync. */}
            <div className="flex min-h-0 grow flex-col gap-2 sm:h-68">
              <Field className="flex-row gap-0">
                <FieldLabel
                  htmlFor="name"
                  className="h-10 w-18! shrink-0 rounded-l-md bg-accent px-2"
                >
                  Name
                </FieldLabel>
                <Input
                  id="name"
                  value={me?.name ?? ""}
                  disabled
                  className="rounded-l-none"
                />
              </Field>

              <RoleField />
              <CountryField />

              {/* Fills the space left under the rows above and scrolls
                  instead of growing with its text. */}
              <Field className="hidden min-h-0 grow gap-0 sm:flex">
                <Textarea
                  id="bio"
                  maxLength={256}
                  placeholder="Tell us a bit about yourself"
                  className="min-h-0 grow resize-none overflow-y-auto border-none [field-sizing:fixed]"
                  {...form.register("bio")}
                />
              </Field>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button
              type="submit"
              disabled={isPending || !(isDirty || hasAvatar)}
            >
              Finish
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => onboard()}
              disabled={isPending}
            >
              Skip for now
            </Button>
          </div>
        </form>
      </FormProvider>
    </div>
  );
}
