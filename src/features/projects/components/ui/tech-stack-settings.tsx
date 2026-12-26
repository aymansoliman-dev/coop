import { useStackCatalog } from "@/features/stack/hooks/use-stack-catalog";
import { useProjectStack } from "@/features/stack/hooks/use-project-stack";
import Image from "next/image";
import { Button } from "@/shared/components/ui/button";
import { Spinner } from "@/shared/components/ui/spinner";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxItem,
  ComboboxList,
  ComboboxValue,
  useComboboxAnchor,
} from "@/shared/components/ui/combobox";
import { useEffect, useMemo } from "react";
import { Controller, SubmitHandler, useForm, useWatch } from "react-hook-form";
import type {
  ProjectStackItem,
  StackCatalogItem,
} from "@/features/stack/types";
import { useUpdateProjectStack } from "@/features/stack/hooks/use-update-project-stack";

import { TECH_FIRST_ELEMENTS } from "@/features/stack/storage/constants";

type Fields = {
  stack: StackCatalogItem[];
};

const EMPTY_STACK_CATALOG: StackCatalogItem[] = [];
const EMPTY_PROJECT_STACK: ProjectStackItem[] = [];

export default function TechStackSettings() {
  const { data: stackCatalog } = useStackCatalog() as {
    data?: StackCatalogItem[];
  };
  const { data: projectStack } = useProjectStack() as {
    data?: ProjectStackItem[];
  };
  const { mutate, isPending } = useUpdateProjectStack();
  const catalog = stackCatalog ?? EMPTY_STACK_CATALOG;
  const savedStack = projectStack ?? EMPTY_PROJECT_STACK;

  const techFirstCatalog = useMemo(() => {
    const priority = new Map(
      TECH_FIRST_ELEMENTS.map((slug, index) => [slug.trim(), index]),
    );

    return [...catalog].sort((a, b) => {
      const aPriority = priority.get(a.name) ?? Number.MAX_SAFE_INTEGER;
      const bPriority = priority.get(b.name) ?? Number.MAX_SAFE_INTEGER;

      if (aPriority !== bPriority) {
        return aPriority - bPriority;
      }

      return a.name.localeCompare(b.name);
    });
  }, [catalog]);

  const selectedStack = useMemo(
    () =>
      savedStack
        .map((item) =>
          techFirstCatalog.find(
            (catalogItem) => catalogItem.name === item.name,
          ),
        )
        .filter((item): item is StackCatalogItem => item !== undefined),
    [savedStack, techFirstCatalog],
  );

  const anchor = useComboboxAnchor();

  const {
    control,
    formState: { isDirty, isLoading },
    handleSubmit,
    reset,
  } = useForm<Fields>({
    defaultValues: {
      stack: [],
    },
  });
  const currentStack = useWatch({ control, name: "stack" });

  useEffect(() => {
    reset({ stack: selectedStack });
  }, [reset, selectedStack]);

  const onSubmit: SubmitHandler<Fields> = (data) => {
    const updates = data.stack.map(({ id, name }) => ({
      id,
      name,
    }));

    mutate({ updates });
  };

  return (
    <section
      id="tech-stack"
      className="rounded-2xl border bg-card p-5 sm:p-6"
      aria-labelledby="tech-stack-settings-heading"
    >
      <div className="mb-5 border-b pb-5">
        <h4
          id="tech-stack-settings-heading"
          className="text-lg font-semibold tracking-tight"
        >
          Tech stack
        </h4>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          Choose the tools and technologies this project uses.
        </p>
      </div>
      <form
        id="tech-stack-settings-form"
        onSubmit={handleSubmit(onSubmit)}
        className="select-none"
      >
        <Controller
          name="stack"
          control={control}
          render={({ field }) => (
            <Combobox
              multiple
              autoHighlight
              items={techFirstCatalog}
              limit={32}
              value={field.value}
              onValueChange={field.onChange}
              itemToStringLabel={(item) => item.name}
              itemToStringValue={(item) => item.name}
              isItemEqualToValue={(item, value) => item.name === value.name}
            >
              <ComboboxChips
                ref={anchor}
                className="min-h-13 w-full bg-background p-2"
              >
                <ComboboxValue>
                  {(items) => (
                    <>
                      {items.map((item: StackCatalogItem) => (
                        <ComboboxChip key={item.name}>
                          <Image
                            src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${item.name}/${item.name}-original.svg`}
                            alt=""
                            width={16}
                            height={16}
                            loading="lazy"
                            unoptimized
                          />
                          <span>{item.name}</span>
                        </ComboboxChip>
                      ))}
                      <ComboboxChipsInput placeholder="Search technologies..." />
                    </>
                  )}
                </ComboboxValue>
              </ComboboxChips>
              <ComboboxContent anchor={anchor}>
                <ComboboxEmpty>No matching technologies.</ComboboxEmpty>
                <ComboboxList>
                  {(item: StackCatalogItem) => (
                    <ComboboxItem key={item.name} value={item}>
                      <Image
                        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${item.name}/${item.name}-original.svg`}
                        alt=""
                        width={20}
                        height={20}
                        loading="lazy"
                        unoptimized
                      />
                      <span>{item.name}</span>
                    </ComboboxItem>
                  )}
                </ComboboxList>
              </ComboboxContent>
            </Combobox>
          )}
        />
      </form>
      <div className="mt-5 flex items-center justify-between gap-3 border-t pt-4">
        <p className="text-sm text-muted-foreground">
          {currentStack.length}{" "}
          {currentStack.length === 1 ? "technology" : "technologies"} selected
        </p>
        <div className="flex gap-2">
          <Button
            type="reset"
            variant="ghost"
            onClick={() => reset({ stack: selectedStack })}
            disabled={!isDirty || isLoading}
          >
            Reset
          </Button>
          <Button
            type="submit"
            form="tech-stack-settings-form"
            disabled={!isDirty || isLoading || isPending}
          >
            {isPending ? <Spinner /> : <span>Save changes</span>}
          </Button>
        </div>
      </div>
    </section>
  );
}
