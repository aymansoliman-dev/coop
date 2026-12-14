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
    <div id="general">
      <h4>General</h4>
      <form
        method="POST"
        id="general-settings-form"
        onSubmit={handleSubmit(onSubmit)}
      >
        <FieldGroup>
          <Field>
            <Controller
              name="private"
              control={control}
              render={({ field }) => (
                <>
                  <Tooltip>
                    <TooltipTrigger
                      render={
                        <Switch
                          id="private"
                          checked={field.value ?? true}
                          onCheckedChange={field.onChange}
                        />
                      }
                    />
                    <TooltipContent>
                      {field.value ? "Private" : "Public"}
                    </TooltipContent>
                  </Tooltip>
                  <Label htmlFor="private">
                    {field.value ? (
                      <LockIcon size={20} />
                    ) : (
                      <LockOpenIcon size={20} />
                    )}
                  </Label>
                </>
              )}
            />
          </Field>
          <Field>
            <Label htmlFor="name">Name</Label>
            <Input
              type="text"
              id="name"
              {...register("name")}
              className="border-none"
            />
          </Field>
          <Field className="flex-row">
            <Label htmlFor="theme">Theme</Label>
            <Input
              id="theme"
              type="color"
              {...register("theme")}
              className="w-(--header-height)! p-0 cursor-pointer"
            />
          </Field>
          <Field>
            <Label htmlFor="statement">Statement</Label>
            <Textarea
              id="statement"
              {...register("statement")}
              className="border-none text-sm text-muted-foreground focus-within:text-foreground"
            />
          </Field>
        </FieldGroup>
      </form>
      <div>
        <Button
          type="button"
          variant="secondary"
          onClick={resetToProjectDefaults}
          disabled={!isDirty || isLoading}
        >
          Reset
        </Button>
        <Button
          type="submit"
          form="general-settings-form"
          disabled={!isDirty || isLoading || isPending}
        >
          {isPending ? <Spinner /> : <span>Save</span>}
        </Button>
      </div>
    </div>
  );
}
