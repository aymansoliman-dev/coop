"use client";

import { useProject } from "@/features/projects/hooks/use-project";
import { useUpdateProject } from "@/features/projects/hooks/use-update-project";
import { Controller, useForm, SubmitHandler } from "react-hook-form";
import { useEffect } from "react";
import { z } from "zod";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Textarea } from "@/shared/components/ui/textarea";
import { FieldGroup, Field } from "@/shared/components/ui/field";
import { Label } from "@/shared/components/ui/label";
import { Switch } from "@/shared/components/ui/switch";
import { LockIcon, LockOpenIcon } from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/shared/components/ui/tooltip";
import { Spinner } from "@/shared/components/ui/spinner";

const schema = z
  .object({
    name: z.string().min(1, "Required").max(50),
    statement: z.string().max(1000),
    theme: z.string().regex(/^#[0-9A-Fa-f]{8}$/, "Invalid color format"),
    private: z.boolean("Required"),
  })
  .strict();

type Fields = z.infer<typeof schema>;

export default function GeneralSettings() {
  const { data: project } = useProject();
  const { mutate, isPending } = useUpdateProject();

  const {
    control,
    formState: { isDirty, dirtyFields, isLoading },
    handleSubmit,
    register,
    reset,
  } = useForm<Fields>({
    defaultValues: {
      // error: useProject Query is not always working when navigating to the settings
      name: project?.name,
      statement: project?.statement,
      theme: project?.theme,
      private: project?.private ?? false,
    },
  });

  useEffect(() => {
    if (!project) return;

    reset({
      name: project.name,
      statement: project.statement,
      theme: project.theme,
      private: project.private ?? false,
    });
  }, [project, reset]);

  const resetToProjectDefaults = () => {
    if (!project) return;

    reset({
      name: project.name,
      statement: project.statement,
      theme: project.theme,
      private: project.private ?? false,
    });
  };

  const onSubmit: SubmitHandler<Fields> = async (data) => {
    const updates = Object.fromEntries(
      Object.keys(dirtyFields).map((field) => [
        field,
        data[field as keyof Fields],
      ]),
    );

    mutate({ updates });
  };

  return (
    <section
      className="rounded-lg border bg-card p-5 sm:p-6"
      aria-labelledby="general-settings-heading"
    >
      <div className="mb-5 flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h4 id="general-settings-heading" className="text-lg font-semibold tracking-tight">
            General
          </h4>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Update your project identity, visibility, and appearance.
          </p>
        </div>
        <Controller
          name="private"
          control={control}
          render={({ field }) => (
            <div className="flex items-center gap-3 rounded-md border bg-background px-3 py-2">
              <span className="text-sm font-medium">
                {field.value ? "Private project" : "Public project"}
              </span>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <Switch
                      id="private"
                      checked={field.value ?? true}
                      onCheckedChange={field.onChange}
                      aria-label="Project visibility"
                    />
                  }
                />
                <TooltipContent>
                  {field.value ? "Private" : "Public"}
                </TooltipContent>
              </Tooltip>
              <Label htmlFor="private" className="sr-only">
                {field.value ? <LockIcon aria-hidden="true" /> : <LockOpenIcon aria-hidden="true" />}
                Project visibility
              </Label>
            </div>
          )}
        />
      </div>
      <form
        method="POST"
        id="general-settings-form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <FieldGroup className="grid gap-4 sm:grid-cols-2">
          <Field>
            <Label htmlFor="name">Project name</Label>
            <Input
              type="text"
              id="name"
              {...register("name")}
              className="bg-background"
              maxLength={50}
            />
          </Field>
          <Field className="flex-row items-center justify-between rounded-md border bg-background px-3 py-2">
            <div className="flex flex-col gap-1">
              <Label htmlFor="theme">Project color</Label>
              <span className="text-xs text-muted-foreground">Used to identify your project</span>
            </div>
            <Input
              id="theme"
              type="color"
              {...register("theme")}
              className="size-10 cursor-pointer rounded-md border-0 p-1"
              aria-label="Project color"
            />
          </Field>
          <Field className="sm:col-span-2">
            <Label htmlFor="statement">Project statement</Label>
            <Textarea
              id="statement"
              {...register("statement")}
              placeholder="What is this project about?"
              maxLength={1000}
              className="min-h-24 resize-y bg-background"
            />
          </Field>
        </FieldGroup>
      </form>
      <div className="mt-5 flex items-center justify-end gap-2 border-t pt-4">
        <Button
          type="button"
          variant="ghost"
          onClick={resetToProjectDefaults}
          disabled={!isDirty || isLoading}
        >
          Reset changes
        </Button>
        <Button
          type="submit"
          form="general-settings-form"
          disabled={!isDirty || isLoading || isPending}
        >
          {isPending ? <Spinner /> : <span>Save changes</span>}
        </Button>
      </div>
    </section>
  );
}
