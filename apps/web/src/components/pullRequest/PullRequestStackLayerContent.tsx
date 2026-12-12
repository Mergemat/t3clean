import type { PullRequestStack } from "@t3tools/contracts";
import { useMessages } from "gt-react";
import { cn } from "~/lib/utils";
import { textDirection } from "~/textDirection";
import { resolvePullRequestState } from "./pullRequestPresentation";

export function PullRequestStackLayerContent({
  layer,
  compact = false,
}: {
  layer: PullRequestStack["layers"][number];
  compact?: boolean;
}) {
  const messages = useMessages();
  const state = resolvePullRequestState(
    {
      state: layer.state,
      isDraft: layer.isDraft ?? false,
    },
    messages,
  );
  return (
    <>
      <state.Icon aria-hidden className={cn("size-4 shrink-0", state.toneClassName)} />
      <span className="min-w-0 flex-1">
        <span className="block truncate" dir={layer.title ? textDirection(layer.title) : undefined}>
          {layer.title || layer.headBranch}
        </span>
        <span className="block truncate text-meta font-normal text-ink-2">
          #{layer.number} · {compact ? null : `${layer.headBranch} · `}
          {state.label}
        </span>
      </span>
    </>
  );
}
