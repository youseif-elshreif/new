"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchAnnouncementBar } from "@/lib/api/announcementBar";
import type { AnnouncementBarItem } from "@/types/announcementBar";

export interface UseAnnouncementBarResult {
  messages: AnnouncementBarItem[];
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

export function useAnnouncementBar(): UseAnnouncementBarResult {
  const [messages, setMessages] = useState<AnnouncementBarItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    setIsLoading(true);
    setError(null);

    fetchAnnouncementBar()
      .then((data) => {
        if (!cancelled) setMessages(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to load announcement bar",
          );
        }
      })
      .finally(() => {
        if (!cancelled) setIsLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [reloadKey]);

  const retry = useCallback(() => setReloadKey((key) => key + 1), []);

  return { messages, isLoading, error, retry };
}