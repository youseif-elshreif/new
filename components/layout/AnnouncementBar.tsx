"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FaTimes } from "react-icons/fa";
import { useAnnouncementBar } from "@/hooks/useAnnouncementBar";
import type { AnnouncementBarItem } from "@/types/announcementBar";

export interface AnnouncementBarProps {
  messages?: AnnouncementBarItem[];
  autoRotateInterval?: number;
}

export function AnnouncementBar({
  messages: messagesProp,
  autoRotateInterval = 4000,
}: AnnouncementBarProps) {
  const { messages: fetched, isLoading } = useAnnouncementBar();
  const messages = messagesProp ?? (isLoading ? [] : fetched);

  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  const activeMessages = messages.filter((m) => m.isActive);
  const message = activeMessages[index % Math.max(activeMessages.length, 1)];

  useEffect(() => {
    if (activeMessages.length <= 1) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % activeMessages.length);
    }, autoRotateInterval);
    return () => window.clearInterval(timer);
  }, [activeMessages.length, autoRotateInterval]);

  if (dismissed || activeMessages.length === 0) return null;

  return (
    <div
      role="region"
      aria-label="Announcement bar"
      className="relative flex h-11 items-center justify-center bg-primary px-12 text-primary-foreground"
    >
      <p
        key={message.id}
        className="animate-[fade-in_.4s_ease-out] text-center text-xs font-medium sm:text-sm"
        aria-live="polite"
      >
        {message.link ? (
          <Link href={message.link} className="underline-offset-4 hover:underline">
            {message.message}
          </Link>
        ) : (
          message.message
        )}
      </p>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Hide announcement bar"
        className="absolute end-2 top-1/2 flex size-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-primary-foreground/80 transition-colors hover:bg-primary-foreground/10"
      >
        <FaTimes aria-hidden="true" className="size-3.5" />
      </button>
    </div>
  );
}