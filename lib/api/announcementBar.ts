import { mockAnnouncementMessages } from "@/data/mock";
import type { AnnouncementBarItem } from "@/types/announcementBar";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * TODO: Replace with a real call through apiClient once the GET
 * /announcement-bar endpoint contract is confirmed. Returns mock data for now.
 */
export async function fetchAnnouncementBar(): Promise<AnnouncementBarItem[]> {
  await delay(300);
  return mockAnnouncementMessages;
}