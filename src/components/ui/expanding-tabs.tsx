"use client";

/**
 * Displays a pill-shaped tab list with icon-only inactive tabs.
 * Selecting a tab expands it to reveal its label with layout animation.
 */

import * as React from "react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bell,
  CalendarBlank,
  EnvelopeSimple,
  MagnifyingGlass,
} from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

const SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 30,
  mass: 0.7,
};

export type ExpandingTabItem = {
  id?: string;
  label: string;
  icon: React.ComponentType<{
    size?: string | number;
    weight?: "thin" | "light" | "regular" | "bold" | "fill" | "duotone";
    "aria-hidden"?: boolean | "true" | "false";
    className?: string;
  }>;
};

export type ExpandingTabsProps = {
  tabs?: ExpandingTabItem[];
  activeTab?: string;
  defaultTab?: string;
  onTabChange?: (tabKey: string) => void;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_TABS: ExpandingTabItem[] = [
  { id: "Inbox", label: "Inbox", icon: EnvelopeSimple },
  { id: "Calendar", label: "Calendar", icon: CalendarBlank },
  { id: "Alerts", label: "Alerts", icon: Bell },
  { id: "Search", label: "Search", icon: MagnifyingGlass },
];

export function ExpandingTabs({
  tabs = DEFAULT_TABS,
  activeTab: controlledActiveTab,
  defaultTab,
  onTabChange,
  ariaLabel = "Navigation tabs",
  className,
}: ExpandingTabsProps) {
  const firstKey = tabs[0]?.id ?? tabs[0]?.label ?? "";
  const [internalActiveTab, setInternalActiveTab] = useState(
    defaultTab ?? firstKey
  );

  const activeTab =
    controlledActiveTab !== undefined ? controlledActiveTab : internalActiveTab;

  const handleSelect = (key: string) => {
    if (controlledActiveTab === undefined) {
      setInternalActiveTab(key);
    }
    onTabChange?.(key);
  };

  return (
    <motion.div
      layout
      transition={SPRING}
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        "flex max-w-[calc(100vw-1.5rem)] items-center gap-2",
        className
      )}
    >
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const tabKey = tab.id ?? tab.label;
        const isActive = activeTab === tabKey;

        return (
          <motion.button
            key={tabKey}
            layout
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={tab.label}
            onClick={() => handleSelect(tabKey)}
            whileHover={isActive ? undefined : { scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            transition={SPRING}
            className={`relative flex h-10 shrink-0 cursor-pointer items-center justify-start overflow-hidden rounded-full pl-2.5 outline-none focus-visible:ring-2 focus-visible:ring-highlight focus-visible:ring-offset-2 focus-visible:ring-offset-primary ${
              isActive
                ? "gap-2 bg-accent pr-4 text-white shadow-[0_7px_18px_rgba(80,200,120,0.3)]"
                : "w-10 bg-transparent text-highlight/80 hover:text-highlight"
            }`}
          >
            <motion.span
              animate={{
                scale: isActive ? 1.03 : 1,
                opacity: isActive ? 1 : 0.85,
              }}
              transition={SPRING}
              className="flex shrink-0 items-center justify-center"
            >
              <Icon size="1.18em" weight="regular" aria-hidden="true" />
            </motion.span>

            <AnimatePresence initial={false}>
              {isActive && (
                <motion.span
                  layout
                  initial={{ opacity: 0, x: -7 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -7 }}
                  transition={SPRING}
                  className="whitespace-nowrap text-sm font-semibold tracking-[0.01em] text-white"
                >
                  {tab.label}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        );
      })}
    </motion.div>
  );
}

export default ExpandingTabs;
