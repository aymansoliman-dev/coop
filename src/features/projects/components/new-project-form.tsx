import { FormProvider, useForm } from "react-hook-form";
import { ProjectStatementField } from "@/features/projects/components/ui/project-statement-field";
import { ProjectPrivacyField } from "@/features/projects/components/ui/project-privacy-field";
import { ProjectNameField } from "@/features/projects/components/ui/project-name-field";
import { ProjectLogoField } from "@/features/projects/components/ui/project-logo-field";
import { SidebarMenuButton } from "@/shared/components/ui/sidebar";
import { useCreateProject } from "@/features/projects/hooks/use-create-project";
import { InfoIcon, PlusSquareIcon } from "lucide-react";
import { useCallback, useRef } from "react";
import { Button } from "@/shared/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerTrigger,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerFooter,
} from "@/shared/components/ui/drawer";
import { useIsMobile } from "@/shared/hooks/use-mobile";
import { KBD } from "@/shared/components/kbd";

type ProjectFormValues = {
  name: string;
  privacy: string;
  statement: string;
  logo: File | null;
};

export function NewProjectForm() {
  const { mutate, isPending } = useCreateProject();
  const isMobile = useIsMobile();
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);
  const drawerTriggerRef = useRef<HTMLButtonElement | null>(null);

  const form = useForm<ProjectFormValues>({
    defaultValues: { name: "", privacy: "Private", statement: "", logo: null },
    mode: "onChange",
  });

  const createNewProject = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      const submittedForm = event.currentTarget as HTMLFormElement;
      const formData = new FormData(submittedForm);
      const logo = formData.get("logo") as File | null;

      const newProject = {
        name: (formData.get("name") as string).trim(),
        privacy: formData.get("privacy") as string,
        logo: logo && logo.size > 0 ? logo : null, // empty picker gives a 0-byte File
        statement: (formData.get("statement") as string).trim() || null,
      };

      mutate(newProject, {
        onSuccess: () => {
          submittedForm.reset();
          form.reset();
          drawerCloseRef.current!.click();
        },
      });
    },
    [form, mutate],
  );

  return (
    <Drawer disablePointerDismissal swipeDirection={isMobile ? "down" : "left"}>
      <DrawerTrigger
        render={
          <SidebarMenuButton
            ref={drawerTriggerRef}
            variant="default"
            className="w-full p-0 gap-0 flex items-center bg-primary text-primary-foreground mt-auto"
            aria-label="Create new project"
            tooltip="Create new project"
          >
            <div className="w-(--header-height) p-4">
              <PlusSquareIcon />
            </div>
            <span className="group-data-[collapsible=icon]:hidden whitespace-nowrap">
              New Project
            </span>
            <KBD
              className="group-data-[collapsible=icon]:hidden hidden md:flex ml-auto mr-4 bg-primary-foreground/20 text-primary-foreground"
              action={() => drawerTriggerRef.current?.click()}
            >
              Alt + Shift + N
            </KBD>
          </SidebarMenuButton>
        }
      />
      <DrawerContent className="bg-background text-foreground data-[swipe-axis=x]:[--drawer-content-width:31rem]">
        <DrawerHeader className="shrink-0 gap-1 px-5 pt-5 sm:px-6 sm:pt-6">
          <DrawerTitle>Create new project</DrawerTitle>
          <DrawerDescription>
            Add new project details to create a new project
          </DrawerDescription>
        </DrawerHeader>
        <FormProvider {...form}>
          <form
            onSubmit={createNewProject}
            className="flex min-h-0 flex-1 flex-col"
          >
            <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 py-4">
              <div className="flex min-w-0">
                <ProjectLogoField />
                <ProjectNameField />
              </div>
              <ProjectPrivacyField />
              <ProjectStatementField />
              <p className="flex items-center gap-2 text-sm text-muted-foreground">
                <InfoIcon size={14} aria-hidden="true" />
                These settings can be changed later
              </p>
            </div>

            <DrawerFooter className="border-t p-5 flex-row *:grow *:rounded-md">
              <Button type="submit" disabled={isPending}>
                Create project
              </Button>
              <DrawerClose
                render={
                  <Button
                    ref={drawerCloseRef}
                    variant="outline"
                    onClick={() => form.reset()}
                    type="button"
                  />
                }
              >
                Discard
              </DrawerClose>
            </DrawerFooter>
          </form>
        </FormProvider>
      </DrawerContent>
    </Drawer>
  );
}
