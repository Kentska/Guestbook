import type { GuestbookEntry } from "./types.js";

export const guestbookEntries: GuestbookEntry[] = [];

export function createGuestbookEntry(
  name: string,
  message: string,
): GuestbookEntry {
  return {
    id: crypto.randomUUID(),
    name,
    message,
    createdAt: new Date().toISOString(),
  };
}

export function addGuestbookEntry(
  entry: GuestbookEntry,
): void {
  guestbookEntries.push(entry);
}

export function removeGuestbookEntry(id: string): void {
  const index = guestbookEntries.findIndex(
    (entry) => entry.id === id,
  );
  if (index !== -1) {
    guestbookEntries.splice(index, 1);
  }
}
