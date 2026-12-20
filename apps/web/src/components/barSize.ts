export function barControlSize(bar: "panel" | "frame") {
  return bar === "frame"
    ? ({ text: "sm", icon: "icon-sm", badge: "control-sm" } as const)
    : ({ text: "xs", icon: "icon-xs", badge: "control" } as const);
}
