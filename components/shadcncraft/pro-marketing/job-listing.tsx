import * as React from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

function JobListing({
  variant = "default",
  className,
  ...props
}: React.ComponentProps<"div"> & {
  variant?: "default" | "card";
}) {
  return (
    <div
      data-variant={variant}
      className={cn(
        "group/job-listing flex max-w-3xl flex-col gap-3 lg:gap-4",
        variant === "default" && "border-t pt-5 lg:pt-9",
        variant === "card" && "rounded-xl border bg-card p-5 shadow-sm lg:p-6",
        className
      )}
      {...props}
    />
  );
}

function JobListingHeader({ className, ...props }: React.ComponentProps<"header">) {
  return (
    <header
      data-slot="job-listing-header"
      className={cn(
        "group/header grid auto-rows-min grid-rows-[auto_auto] items-start gap-x-5 not-has-data-[slot=job-listing-badge]:grid-rows-1 not-has-data-[slot=job-listing-badge]:items-center has-data-[slot=job-listing-action]:grid-cols-[1fr_auto] has-data-[slot=job-listing-badge]:grid-cols-[1fr_auto] lg:gap-x-9",
        className
      )}
      {...props}
    />
  );
}

function JobListingTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="job-listing-title"
      className={cn(
        "pb-2 font-sans text-base font-medium text-foreground group-not-has-data-[slot=job-listing-action]/header:col-span-full",
        className
      )}
      {...props}
    />
  );
}

function JobListingDescription({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <p
      data-slot="job-listing-description"
      className={cn("col-span-full text-base text-muted-foreground", className)}
      {...props}
    />
  );
}

function JobListingBadge({ className, ...props }: React.ComponentProps<typeof Badge>) {
  return (
    <Badge
      data-slot="job-listing-badge"
      variant="secondary"
      className={cn(
        "row-span-1 row-start-1 mb-2 self-start justify-self-start group-not-has-data-[slot=job-listing-action]/header:col-span-full",
        className
      )}
      {...props}
    />
  );
}

function JobListingAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="job-listing-action"
      className={cn(
        "col-start-2 row-span-full row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  );
}

function JobListingContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="job-listing-content"
      className={cn("font-sans text-sm font-normal text-pretty", className)}
      {...props}
    />
  );
}

function JobListingFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="job-listing-footer"
      className={cn(
        "mt-auto flex items-center has-data-[slot=job-listing-action]:justify-between has-data-[slot=job-listing-action]:gap-x-5 lg:has-data-[slot=job-listing-action]:gap-x-9",
        className
      )}
      {...props}
    />
  );
}

export {
  JobListing,
  JobListingAction,
  JobListingBadge,
  JobListingContent,
  JobListingDescription,
  JobListingFooter,
  JobListingHeader,
  JobListingTitle,
};
