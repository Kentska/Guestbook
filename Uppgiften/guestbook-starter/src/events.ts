import {
  createGuestbookEntry,
  addGuestbookEntry,
  guestbookEntries,
} from "./guestbook.js";

import { renderEntries } from "./render.js";

export function setupEvents(): void {
  const form = document.querySelector<HTMLFormElement>(
    "#guestbook-form",
  );
  const error =
    document.querySelector<HTMLElement>("#form-error");
  if (!form || !error) {
    throw new Error("Kunde inte hitta formuläret");
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = formData.get("name");
    const message = formData.get("message");
    if (
      typeof name !== "string" ||
      typeof message !== "string"
    ) {
      throw new Error("Name and message must be strings");
    }
    if (name.trim() === "" || message.trim() === "") {
      error.textContent =
        "Name and message cannot be empty";
      return;
    }

    error.textContent = "";

    const entry = createGuestbookEntry(
      name.trim(),
      message.trim(),
    );
    console.log({ entry });
    addGuestbookEntry(entry);
    renderEntries(guestbookEntries);
    form.reset();
  });
}
