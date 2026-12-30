import type { GuestbookEntry } from "./types.js";
export function renderEntries(
  entries: GuestbookEntry[],
): void {
  const list =
    document.querySelector<HTMLElement>("#entry-list");
  const count =
    document.querySelector<HTMLElement>("#entry-count");
  const emptyState =
    document.querySelector<HTMLElement>("#empty-state");
  if (!list || !count || !emptyState) {
    throw new Error(
      "Kunde inte hitta elementen för gästboken",
    );
  }
  list.replaceChildren();
  for (const entry of entries) {
    const item = document.createElement("li");
    item.className = "entry";
    const name = document.createElement("h3");
    name.className = "entry-author";
    name.textContent = entry.name;

    const message = document.createElement("p");
    message.className = "entry-message";
    message.textContent = entry.message;

    const date = document.createElement("time");
    date.className = "entry-date";
    date.dateTime = entry.createdAt;
    date.textContent = new Date(
      entry.createdAt,
    ).toLocaleString();

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "button button-danger";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.id = entry.id;

    item.append(name, date, message, deleteButton);
    list.append(item);
  }

  count.textContent = String(entries.length);
  emptyState.hidden = entries.length > 0;
}
