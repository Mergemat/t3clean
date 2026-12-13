import type { ProjectScript, ResolvedKeybindingsConfig } from "@t3tools/contracts";
import { T, useGT } from "gt-react";
import { SettingsIcon } from "lucide-react";
import { shortcutLabelForCommand } from "../../keybindings";
import { commandForProjectScript } from "../../projectScripts";
import { textDirection } from "../../textDirection";
import { ScriptIcon } from "../projectScriptEditor";
import { Button } from "../ui/button";
import { SettingsRow } from "./settingsLayout";

export function ProjectActionsList({
  scripts,
  keybindings,
  disabled,
  onEdit,
}: {
  scripts: readonly ProjectScript[];
  keybindings: ResolvedKeybindingsConfig;
  disabled: boolean;
  onEdit: (script: ProjectScript) => void;
}) {
  const gt = useGT();
  if (scripts.length === 0)
    return (
      <p className="px-4 py-2 text-base text-ink-2 sm:text-body">
        <T>No actions configured.</T>
      </p>
    );
  return scripts.map((script) => {
    const shortcutLabel = shortcutLabelForCommand(keybindings, commandForProjectScript(script.id));
    return (
      <SettingsRow
        key={script.id}
        className="group py-2"
        title={
          <span className="flex min-w-0 items-center gap-2">
            <ScriptIcon icon={script.icon} className="size-4 shrink-0 text-ink-2" />
            <span dir={textDirection(script.name)} className="min-w-0 truncate">
              {script.name}
            </span>
            {script.runOnWorktreeCreate ? (
              <span className="shrink-0 rounded-row border border-border/60 px-2 py-px text-meta font-normal text-ink-2">
                {gt({ context: "badge, action runs when a worktree is created" })`setup`}
              </span>
            ) : null}
            {script.runOnSettle ? (
              <span className="shrink-0 rounded-row border border-border/60 px-2 py-px text-meta font-normal text-ink-2">
                <T>on settle</T>
              </span>
            ) : null}
            {script.previewUrl ? (
              <span className="shrink-0 rounded-row border border-border/60 px-2 py-px text-meta font-normal text-ink-2 max-sm:hidden">
                <T>preview · desktop only</T>
              </span>
            ) : null}
          </span>
        }
        description={<code className="block max-w-full truncate font-mono">{script.command}</code>}
        control={
          <>
            {shortcutLabel ? <span className="text-meta text-ink-2">{shortcutLabel}</span> : null}
            <span className="flex shrink-0 opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 pointer-coarse:opacity-100">
              <Button
                size="icon-xs"
                variant="ghost-muted"
                aria-label={gt`Edit ${{ name: script.name }}`}
                disabled={disabled}
                onClick={() => onEdit(script)}
              >
                <SettingsIcon className="size-4" />
              </Button>
            </span>
          </>
        }
      />
    );
  });
}
