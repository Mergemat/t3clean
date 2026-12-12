import { T } from "gt-react";
import { createContext, type ReactNode, use, useState } from "react";

import { Collapsible, CollapsiblePanel } from "../ui/collapsible";
import { SettingsFoldTrigger } from "./FoldedSettingsSection";
import { useSettingsSearchTargetId } from "./settingsLayout";

const AdvancedSettingsOpenContext = createContext(true);

/** False inside a collapsed fold that keeps its rows mounted, so a row can pause background work. */
export const useAdvancedSettingsOpen = () => use(AdvancedSettingsOpenContext);

/**
 * Folds power-user rows at the end of a section. `targetIds` names the search targets inside, so a
 * search jump opens the fold before its row mounts.
 */
export function AdvancedSettings({
  targetIds,
  keepsState = false,
  children,
}: {
  readonly targetIds: ReadonlyArray<string>;
  /** Keeps the rows mounted once opened, for a fold holding work in progress such as a recording. */
  readonly keepsState?: boolean;
  readonly children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [opened, setOpened] = useState(false);
  if (open && !opened) setOpened(true);
  const searchTargetId = useSettingsSearchTargetId();
  const [seenSearchTargetId, setSeenSearchTargetId] = useState<string | null>(null);
  if (seenSearchTargetId !== searchTargetId) {
    setSeenSearchTargetId(searchTargetId);
    if (searchTargetId !== null && targetIds.includes(searchTargetId)) setOpen(true);
  }

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <div className="flex min-h-8 items-center px-2">
        <SettingsFoldTrigger>
          <T>Advanced</T>
        </SettingsFoldTrigger>
      </div>
      <CollapsiblePanel keepMounted={keepsState && opened}>
        <AdvancedSettingsOpenContext value={open}>{children}</AdvancedSettingsOpenContext>
      </CollapsiblePanel>
    </Collapsible>
  );
}
