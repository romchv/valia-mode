"use client";

import { useFormStatus } from "react-dom";
import { deleteRsvp } from "./actions";

function Submit({ name }: { name: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={`Delete the RSVP from ${name}`}
      className="cursor-pointer rounded border border-line-strong bg-paper px-3 py-1.5 text-[13px] text-[#8a3b1e] hover:border-[#8a3b1e] disabled:opacity-60"
    >
      {pending ? "Deleting…" : "Delete"}
    </button>
  );
}

export function DeleteButton({ id, name }: { id: string; name: string }) {
  return (
    <form
      action={deleteRsvp}
      onSubmit={(e) => {
        if (!confirm(`Delete the RSVP from ${name}? This can't be undone.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <Submit name={name} />
    </form>
  );
}
