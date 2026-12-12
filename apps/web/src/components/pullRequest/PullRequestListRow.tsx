import type {
  PullRequestActor,
  PullRequestMergeability,
  PullRequestState,
} from "@t3tools/contracts";
import type { ReactNode } from "react";

import { cn } from "~/lib/utils";
import { textDirection } from "~/textDirection";
import { RelativeTime } from "~/components/RelativeTime";

import { MiddleTruncate } from "../ui/middle-truncate";
import {
  PullRequestActorAvatar,
  PullRequestConflictGlyph,
  PullRequestStateGlyph,
} from "./pullRequestPresentation";
import { SharedTooltipTrigger } from "../ui/shared-tooltip";

export const PULL_REQUEST_ROW_CLASS =
  "group/pr-row flex w-full items-center gap-2 rounded-row py-1 pr-1 text-left";

export const PULL_REQUEST_ROW_NUMBER_CLASS = "shrink-0 font-mono text-meta tabular-nums text-ink-2";

export function PullRequestRowGlyph({
  state,
  isDraft,
  mergeability,
  baseBranch,
  below,
  className,
}: {
  state: PullRequestState;
  isDraft: boolean;
  mergeability?: PullRequestMergeability | undefined;
  baseBranch?: string | undefined;
  below?: ReactNode;
  className?: string;
}) {
  return (
    <span className={cn("flex w-4 shrink-0 flex-col items-center", className)}>
      <span className="relative inline-flex">
        <PullRequestStateGlyph state={state} isDraft={isDraft} />
        {/* Offset the wrapper to keep the badge-sized tooltip trigger anchored. */}
        <span className="absolute -right-1 -bottom-1 inline-flex">
          <PullRequestConflictGlyph
            state={state}
            isDraft={isDraft}
            {...(mergeability === undefined ? {} : { mergeability })}
            {...(baseBranch === undefined ? {} : { baseBranch })}
            className="size-3 fill-background stroke-3"
          />
        </span>
      </span>
      {below ? <span className="inline-flex text-meta">{below}</span> : null}
    </span>
  );
}

export function PullRequestRowLines({
  number,
  title,
  status,
  signals,
  meta,
  metaClassName,
  updatedAt,
}: {
  number: ReactNode;
  title: string;
  status?: ReactNode;
  signals?: ReactNode;
  meta?: ReactNode;
  metaClassName?: string;
  updatedAt?: string | null | undefined;
}) {
  return (
    // Narrow (the sidebar, the details card), the title takes its own line under the number and
    // status, like a thread card; wide, it sits between them.
    <span className="@container/row-lines block min-w-0 flex-1">
      <span className="flex min-w-0 flex-wrap items-center gap-x-2 @xs/row-lines:flex-nowrap">
        {number}
        <span
          className="min-w-0 truncate text-body @max-xs/row-lines:order-last @max-xs/row-lines:basis-full"
          dir={textDirection(title)}
        >
          {title}
        </span>
        {signals ? (
          <span className="flex shrink-0 items-center gap-1 text-meta">{signals}</span>
        ) : null}
        {status ? (
          <span className="ml-auto flex shrink-0 items-center gap-2 text-meta">{status}</span>
        ) : null}
      </span>
      <span
        className={cn(
          "flex min-w-0 items-center gap-2 overflow-hidden text-meta text-ink-2",
          metaClassName,
        )}
      >
        {meta}
        {updatedAt ? (
          <span className="ml-auto shrink-0 whitespace-nowrap tabular-nums">
            <RelativeTime timestamp={updatedAt} />
          </span>
        ) : null}
      </span>
    </span>
  );
}

export function PullRequestRowAuthor({
  actor,
  className,
  labelClassName,
}: {
  actor: PullRequestActor | null;
  className?: string;
  labelClassName?: string;
}) {
  const login = actor?.login ?? "ghost";
  return (
    <SharedTooltipTrigger
      render={<span className={cn("inline-flex min-w-0 items-center gap-1", className)} />}
      label={actor?.name && actor.name !== login ? `${actor.name} (@${login})` : login}
    >
      <PullRequestActorAvatar actor={actor} className="size-4" />
      <span className={cn("truncate", labelClassName)}>{login}</span>
    </SharedTooltipTrigger>
  );
}

export function PullRequestRowBranches({ head, base }: { head: string; base: string }) {
  return (
    <span className="flex min-w-0 items-center gap-1 font-mono">
      <MiddleTruncate value={head} />
      <span className="shrink-0">→</span>
      <MiddleTruncate value={base} className="max-w-9/20 shrink-0" />
    </span>
  );
}
