"use client";

import { useActionState } from "react";
import { loginAction, type ActionState } from "../actions";

export function LoginForm({
  next,
  labels,
}: {
  next: string;
  labels: {
    password: string;
    signIn: string;
    signingIn: string;
    invalid: string;
    tooMany: string;
  };
}) {
  const [state, formAction, pending] = useActionState<ActionState, FormData>(loginAction, null);

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="next" value={next} />
      <label className="block">
        <span className="mono-label mb-2 block">{labels.password}</span>
        <input
          type="password"
          name="password"
          autoComplete="current-password"
          autoFocus
          required
          className="input"
          placeholder="••••••••••"
        />
      </label>

      {state?.error && (
        <p className="rounded-lg border border-red-400/25 bg-red-400/5 px-3 py-2 text-[12px] text-red-300" role="alert">
          {state.error === "too_many" ? labels.tooMany : labels.invalid}
        </p>
      )}

      <button type="submit" disabled={pending} className="btn btn-primary h-11 w-full">
        {pending ? labels.signingIn : labels.signIn}
      </button>
    </form>
  );
}
