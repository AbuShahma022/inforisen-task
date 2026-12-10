"use client";

import * as React from "react";
import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { Minus, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

export interface FeatureAccordionItem {
  /** Unique value used by the accordion to track open state */
  id: string;
  title: React.ReactNode;
  description: React.ReactNode;
}

export interface FeatureAccordionProps {
  items: FeatureAccordionItem[];
  /** Id of the item that is open on first render. Pass "" to start collapsed. Defaults to the first item. */
  defaultValue?: string;
  /** Controlled mode (optional) */
  value?: string;
  onValueChange?: (value: string) => void;
  /** Allow closing the open item by clicking it again (default: true) */
  collapsible?: boolean;
  className?: string;
  itemClassName?: string;
  triggerClassName?: string;
  contentClassName?: string;
}

export function FeatureAccordion({
  items,
  defaultValue,
  value,
  onValueChange,
  collapsible = true,
  className,
  itemClassName,
  triggerClassName,
  contentClassName,
}: FeatureAccordionProps) {
  const controlled =
    value !== undefined
      ? { value, onValueChange }
      : { defaultValue: defaultValue ?? items[0]?.id };

  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible={collapsible}
      className={cn("w-full", className)}
      {...controlled}
    >
      {items.map((item) => (
        <AccordionPrimitive.Item
          key={item.id}
          value={item.id}
          className={cn(
            "group border-b border-orange-500/40 transition-[background,box-shadow] duration-300",
            "data-[state=open]:rounded-2xl data-[state=open]:border-transparent",
            "data-[state=open]:bg-gradient-to-br data-[state=open]:from-orange-400 data-[state=open]:via-orange-600 data-[state=open]:to-orange-700",
            "data-[state=open]:shadow-[0_0_40px_rgba(249,115,22,0.25)]",
            itemClassName
          )}
        >
          <AccordionPrimitive.Header className="flex">
            <AccordionPrimitive.Trigger
              className={cn(
                "flex flex-1 items-center justify-between gap-4 px-4 py-4 text-left text-sm font-medium text-white outline-none",
                "focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 focus-visible:ring-offset-black",
                "group-data-[state=open]:rounded-t-2xl",
                triggerClassName
              )}
            >
              <span>{item.title}</span>
              <span
                aria-hidden
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-[5px] bg-orange-500 text-white transition-colors",
                  "group-data-[state=open]:bg-white/25"
                )}
              >
                <Plus className="size-3.5 group-data-[state=open]:hidden" />
                <Minus className="hidden size-3.5 group-data-[state=open]:block" />
              </span>
            </AccordionPrimitive.Trigger>
          </AccordionPrimitive.Header>

          <AccordionPrimitive.Content
            className={cn(
              "overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
              contentClassName
            )}
          >
            <div className="px-4 pb-5 text-xs leading-relaxed text-white/90">
              {item.description}
            </div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}