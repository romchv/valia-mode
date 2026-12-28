"use client";

import { useActionState } from "react";
import { login, type LoginState } from "./actions";

const initial: LoginState = { error: false };

export function LoginForm() {
  const [state, action, pending] = useActionState(login, initial);

  return (
    <form action={action} className="flex flex-col gap-5">
      <label className="field-label">
        Password
        <input
          type="password"
          name="password"
          required
          autoFocus
          autoComplete="current-password"
          aria-invalid={state.error || undefined}
          aria-describedby={state.error ? "admin-password-error" : undefined}
          className="field-input"
        />
        {state.error && (
          <span id="admin-password-error" className="text-[14px] tracking-normal text-[#8a3b1e] normal-case">
            Wrong password.
          </span>
        )}
      </label>
      <button type="submit" disabled={pending} className="btn-pill p-4 disabled:opacity-70">
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}
