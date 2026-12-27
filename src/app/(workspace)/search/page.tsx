"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import { useQueries } from "@tanstack/react-query";
import {
  ArrowUpRightIcon,
  FolderKanbanIcon,
  ListTodoIcon,
  SearchIcon,
  SearchXIcon,
  XIcon,
} from "lucide-react";

import { fetchTasks } from "@/features/tasks/api";
import { taskQueryKeys } from "@/features/tasks/query-keys";
import type { Task } from "@/features/tasks/types";
import { useProjects } from "@/features/projects/hooks/use-projects";
import type { Project } from "@/features/projects/types";
import {
  SearchResultsSkeleton,
  SearchTasksGroupSkeleton,
} from "@/features/search/components/search-results-skeleton";
import { DataEmptyState } from "@/shared/components/data-empty-state";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/shared/components/ui/input-group";

const TASK_SEARCH_MIN_LENGTH = 2;

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLocaleLowerCase();
  const {
    data: projects,
    isPending: projectsPending,
    isError: projectsError,
  } = useProjects();
  const searchableProjects =
    normalizedQuery.length >= TASK_SEARCH_MIN_LENGTH ? (projects ?? []) : [];
  const taskQueries = useQueries({
    queries: searchableProjects.map((project) => ({
      queryKey: taskQueryKeys.projectTasks(project.id),
      queryFn: () => fetchTasks(project.id),
      staleTime: Infinity,
      gcTime: 1000 * 60 * 60,
      retry: false,
    })),
  });

  const projectMatches = useMemo(() => {
    if (normalizedQuery.length < TASK_SEARCH_MIN_LENGTH || !projects) return [];
    return projects.filter((project) =>
      `${project.name} ${project.statement ?? ""}`
        .toLocaleLowerCase()
        .includes(normalizedQuery),
    );
  }, [normalizedQuery, projects]);

  const taskMatches = useMemo(() => {
    if (normalizedQuery.length < TASK_SEARCH_MIN_LENGTH || !projects) return [];

    return taskQueries.flatMap((result, index) => {
      const project = searchableProjects[index];
      const tasks = (result.data ?? []) as Task[];
      if (!project) return [];

      return tasks
        .filter((task) =>
          `${task.title} ${task.description ?? ""}`
            .toLocaleLowerCase()
            .includes(normalizedQuery),
        )
        .map((task) => ({ task, project }));
    });
  }, [normalizedQuery, projects, searchableProjects, taskQueries]);

  const searchingTasks =
    normalizedQuery.length >= TASK_SEARCH_MIN_LENGTH &&
    taskQueries.some((result) => result.isPending);
  const taskSearchError = taskQueries.some((result) => result.isError);
  const hasResults = projectMatches.length > 0 || taskMatches.length > 0;

  return (
    <main className="relative z-20 flex h-full min-h-0 flex-col overflow-y-auto px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <header className="flex flex-col gap-2">
          <h1 className="text-2xl font-semibold tracking-tight text-balance">
            Search
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Find projects and tasks by name or description.
          </p>
        </header>

        <InputGroup className="h-12 rounded-xl border bg-card shadow-sm">
          <InputGroupAddon className="pl-4">
            <SearchIcon aria-hidden="true" className="size-5" />
          </InputGroupAddon>
          <InputGroupInput
            autoFocus
            aria-label="Search projects and tasks"
            autoComplete="off"
            className="text-base"
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects and tasks..."
            value={query}
          />
          {query && (
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                aria-label="Clear search"
                onClick={() => setQuery("")}
                size="icon-xs"
              >
                <XIcon aria-hidden="true" />
              </InputGroupButton>
            </InputGroupAddon>
          )}
        </InputGroup>

        {normalizedQuery.length < TASK_SEARCH_MIN_LENGTH ? (
          <div className="rounded-xl border bg-card p-6 text-sm leading-relaxed text-muted-foreground">
            {normalizedQuery
              ? "Enter one more character to search your projects and tasks."
              : "Enter at least two characters to search your projects and tasks."}
          </div>
        ) : projectsPending ? (
          <SearchResultsSkeleton />
        ) : projectsError ? (
          <div
            className="rounded-xl border border-destructive/30 bg-destructive/5 p-5 text-sm text-destructive"
            role="alert"
          >
            Search is unavailable right now. Please try again.
          </div>
        ) : (
          <section
            aria-live="polite"
            aria-label="Search results"
            className="flex flex-col gap-6"
          >
            <p className="text-sm text-muted-foreground">
              {searchingTasks
                ? "Searching…"
                : `${projectMatches.length + taskMatches.length} ${projectMatches.length + taskMatches.length === 1 ? "result" : "results"}`}
            </p>

            {taskSearchError && (
              <p className="text-sm text-muted-foreground" role="status">
                Some task results could not be loaded. Project matches are still
                available.
              </p>
            )}

            {projectMatches.length > 0 && (
              <ResultGroup heading="Projects" icon="project">
                {projectMatches.map((project) => (
                  <ProjectResult key={project.id} project={project} />
                ))}
              </ResultGroup>
            )}

            {searchingTasks && <SearchTasksGroupSkeleton />}

            {!searchingTasks && taskMatches.length > 0 && (
              <ResultGroup heading="Tasks" icon="task">
                {taskMatches.map(({ task, project }) => (
                  <Link
                    key={`${project.id}-${task.id}`}
                    className="group flex min-w-0 items-start gap-3 rounded-xl border bg-card p-4 transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    href={`/project/${project.id}`}
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
                      <ListTodoIcon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      <span className="break-words font-medium">
                        {task.title}
                      </span>
                      <span className="text-sm text-muted-foreground">
                        {project.name}
                      </span>
                      {task.description && (
                        <span className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                          {task.description}
                        </span>
                      )}
                    </span>
                    <ArrowUpRightIcon
                      aria-hidden="true"
                      className="mt-1 size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                  </Link>
                ))}
              </ResultGroup>
            )}

            {!hasResults && !searchingTasks && (
              <DataEmptyState
                icon={SearchXIcon}
                title={`No matches for “${query.trim()}”`}
                description="Try a different project or task name, or check the spelling."
                className="min-h-56"
              />
            )}
          </section>
        )}
      </div>
    </main>
  );
}

function ProjectResult({ project }: { project: Project }) {
  return (
    <Link
      className="group flex min-w-0 items-start gap-3 rounded-xl border bg-card p-4 transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      href={`/project/${project.id}`}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-muted-foreground">
        <FolderKanbanIcon aria-hidden="true" className="size-4" />
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="break-words font-medium">{project.name}</span>
        {project.statement && (
          <span className="line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {project.statement}
          </span>
        )}
      </span>
      <ArrowUpRightIcon
        aria-hidden="true"
        className="mt-1 size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
      />
    </Link>
  );
}

function ResultGroup({
  heading,
  icon,
  children,
}: {
  heading: string;
  icon: "project" | "task";
  children: ReactNode;
}) {
  const Icon = icon === "project" ? FolderKanbanIcon : ListTodoIcon;
  return (
    <div className="flex flex-col gap-3">
      <h2 className="flex items-center gap-2 text-sm font-medium">
        <Icon aria-hidden="true" className="size-4 text-muted-foreground" />
        {heading}
      </h2>
      <div className="flex flex-col gap-2">{children}</div>
    </div>
  );
}
