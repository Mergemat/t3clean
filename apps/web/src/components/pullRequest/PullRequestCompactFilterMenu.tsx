import { useGT } from "gt-react";
import type { ReactNode } from "react";

import { SidebarHeaderIconButton } from "../sidebar/SidebarThreadHeader";
import { Menu, MenuPopup, MenuRadioGroup, MenuRadioItem, MenuTrigger } from "../ui/menu";
import {
  PullRequestFilterOptionIcon,
  type PullRequestFilterOption,
} from "./PullRequestListFilters";
import { SharedTooltipTrigger } from "../ui/shared-tooltip";

/** A sidebar list's one-choice menu (sort, tracker): an icon in the list's header row. */
export function PullRequestCompactFilterMenu<Value extends string>({
  label,
  triggerIcon,
  value,
  options,
  onChange,
}: {
  label: string;
  triggerIcon: ReactNode;
  value: Value;
  options: ReadonlyArray<PullRequestFilterOption<Value>>;
  onChange: (value: Value) => void;
}) {
  const gt = useGT();
  const current = options.find((option) => option.value === value) ?? options[0];
  if (!current) return null;
  return (
    <Menu>
      <MenuTrigger
        render={
          <SidebarHeaderIconButton
            label={gt("{label}: {value}", { label, value: current.label })}
          />
        }
      >
        {triggerIcon}
      </MenuTrigger>
      <MenuPopup align="start" side="bottom">
        <MenuRadioGroup value={value} onValueChange={(next) => onChange(next as Value)}>
          {options.map((option) => {
            const item = (
              <MenuRadioItem
                key={option.value}
                value={option.value}
                disabled={option.unavailable !== undefined}
                className="data-disabled:pointer-events-auto"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <PullRequestFilterOptionIcon option={option} />
                  {option.label}
                </span>
              </MenuRadioItem>
            );
            return option.unavailable === undefined ? (
              item
            ) : (
              <SharedTooltipTrigger
                key={option.value}
                render={item}
                label={option.unavailable}
                side="right"
              />
            );
          })}
        </MenuRadioGroup>
      </MenuPopup>
    </Menu>
  );
}
