import type { ScopedThreadRef } from "@t3tools/contracts";
import { contextMenuSourceOf } from "../../contextMenuSource";
import { sourceControlClients } from "@t3tools/client-runtime/source-control-clients";
import { type M, useMessages, T, useGT, select } from "gt-react";
import { ArrowLeftIcon, ExternalLinkIcon } from "lucide-react";
import type { MouseEvent as ReactMouseEvent } from "react";

import { useOpenLink } from "~/browser/useOpenLink";
import { cn } from "~/lib/utils";
import { textDirection } from "~/textDirection";
import { Button } from "../ui/button";
import { SharedTooltipTrigger } from "../ui/shared-tooltip";
import { openOnHostLabel, showPullRequestLinkContextMenu } from "./pullRequestLinkContextMenu";

import { changeRequestTermKind } from "./changeRequestTerm";

interface CrumbsPullRequest {
  readonly url: string;
  readonly provider: string;
  readonly number: number;
  readonly repository: string;
  readonly title: string;
}

const openNumberContextMenu = (event: ReactMouseEvent, detail: CrumbsPullRequest, m: M): void => {
  event.preventDefault();
  event.stopPropagation();
  void showPullRequestLinkContextMenu({
    url: detail.url,
    openLabel: openOnHostLabel(sourceControlClients.get(detail.provider), m),
    position: { x: event.clientX, y: event.clientY },
    source: contextMenuSourceOf(event),
  });
};

const ROW_CLASS_NAME =
  "col-start-1 row-start-1 flex min-w-0 items-center gap-1 text-body text-ink-2 transition ease-out motion-reduce:transform-none motion-reduce:transition-none sm:text-meta";

function BackButton({ onBack, focusable }: { onBack: () => void; focusable: boolean }) {
  const gt = useGT();
  return (
    <SharedTooltipTrigger
      render={
        <Button
          size="icon-xs"
          variant="ghost-muted"
          {...(focusable ? {} : { tabIndex: -1 })}
          onClick={onBack}
          className="-ml-2"
          aria-label={gt`Back to this thread's pull requests`}
        >
          <ArrowLeftIcon aria-hidden className="size-4" />
        </Button>
      }
      label={<T>Back to pull requests</T>}
    />
  );
}

function NumberLink({
  detail,
  threadRef,
  toneClassName,
  openOnHostText,
  focusable,
}: {
  detail: CrumbsPullRequest;
  threadRef: ScopedThreadRef | null;
  toneClassName: string;
  openOnHostText: string;
  focusable: boolean;
}) {
  const m = useMessages();
  const gt = useGT();
  const openLink = useOpenLink(threadRef);
  return (
    <SharedTooltipTrigger
      render={
        <button
          type="button"
          {...(focusable ? {} : { tabIndex: -1 })}
          onClick={(event) => void openLink(detail.url, { event }).catch(console.error)}
          onAuxClick={(event) => {
            if (event.button === 1) void openLink(detail.url, { event }).catch(console.error);
          }}
          onContextMenu={(event) => openNumberContextMenu(event, detail, m)}
          className={cn(
            "inline-flex shrink-0 cursor-pointer items-center font-medium underline-offset-2 hover:underline",
            toneClassName,
          )}
          aria-label={gt`Open ${select(
            {
              term: changeRequestTermKind(sourceControlClients.get(detail.provider).changeRequest),
            },
            {
              mr: "merge request",
              cr: "change request",
              other: "pull request",
            },
          )} #${{ number: detail.number }} on host`}
        >
          #{detail.number}
          <ExternalLinkIcon aria-hidden className="size-3" />
        </button>
      }
      label={openOnHostText}
    />
  );
}

/**
 * The repository and number above the title, swapped for the number and title once the reader has
 * scrolled the title away.
 */
export function PullRequestDetailCrumbs({
  detail,
  threadRef,
  toneClassName,
  condensed,
  repositoryUrl,
  openOnHostText,
  onBack,
  frame = false,
}: {
  detail: CrumbsPullRequest | null;
  threadRef: ScopedThreadRef | null;
  toneClassName: string | null;
  condensed: boolean;
  repositoryUrl: string | null;
  openOnHostText: string;
  onBack: (() => void) | undefined;
  /** In the frame header they read as its breadcrumb: its size and spacing, its inset. */
  frame?: boolean;
}) {
  const gt = useGT();
  const openLink = useOpenLink(threadRef);
  const ready = detail !== null && toneClassName !== null;
  return (
    <div className={cn("grid h-6 min-w-0 items-center overflow-hidden", !frame && "pl-4")}>
      <div
        aria-hidden={condensed}
        inert={condensed}
        data-workspace-scroll-swap
        className={cn(
          ROW_CLASS_NAME,
          frame && "gap-2 sm:text-body",
          condensed
            ? "pointer-events-none -translate-y-1 opacity-0 duration-100"
            : "translate-y-0 opacity-100 delay-50 duration-150",
        )}
      >
        {ready ? (
          <>
            {onBack ? <BackButton onBack={onBack} focusable /> : null}
            <SharedTooltipTrigger
              render={
                repositoryUrl ? (
                  <button
                    type="button"
                    onClick={(event) =>
                      void openLink(repositoryUrl, { event }).catch(console.error)
                    }
                    onAuxClick={(event) => {
                      if (event.button === 1)
                        void openLink(repositoryUrl, { event }).catch(console.error);
                    }}
                    className="min-w-0 cursor-pointer truncate text-left font-medium text-ink-2 underline-offset-2 hover:text-ink-1 hover:underline"
                  >
                    {detail.repository}
                  </button>
                ) : (
                  <span className="min-w-0 truncate font-medium text-ink-2">
                    {detail.repository}
                  </span>
                )
              }
              label={
                repositoryUrl
                  ? gt`Open ${{ repository: detail.repository }} repository`
                  : detail.repository
              }
            />
            <NumberLink
              detail={detail}
              threadRef={threadRef}
              toneClassName={toneClassName}
              openOnHostText={openOnHostText}
              focusable
            />
          </>
        ) : null}
      </div>
      <div
        aria-hidden={!condensed}
        inert={!condensed}
        data-workspace-scroll-swap
        className={cn(
          ROW_CLASS_NAME,
          frame && "gap-2 sm:text-body",
          condensed
            ? "translate-y-0 opacity-100 delay-50 duration-150"
            : "pointer-events-none translate-y-1 opacity-0 duration-100",
        )}
      >
        {ready ? (
          <>
            {onBack ? <BackButton onBack={onBack} focusable={condensed} /> : null}
            <NumberLink
              detail={detail}
              threadRef={threadRef}
              toneClassName={toneClassName}
              openOnHostText={openOnHostText}
              focusable={condensed}
            />
            <SharedTooltipTrigger
              render={
                <span
                  className="min-w-0 truncate font-medium text-ink-1"
                  dir={textDirection(detail.title)}
                >
                  {detail.title}
                </span>
              }
              label={detail.title}
            />
          </>
        ) : null}
      </div>
    </div>
  );
}
