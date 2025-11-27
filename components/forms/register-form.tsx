"use client"

import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

const RegisterSchema = z
  .object({
    email: z.string().email("Please enter a valid email"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirm: z.string().min(8, "Confirm your password"),
    terms: z.literal(true, {
      errorMap: () => ({ message: "You must accept the Terms" }),
    }),
  })
  .refine((vals) => vals.password === vals.confirm, {
    path: ["confirm"],
    message: "Passwords do not match",
  })

type RegisterValues = z.infer<typeof RegisterSchema>

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: { email: "", password: "", confirm: "", terms: false },
  })

  function onSubmit(_: RegisterValues) {
    // UI-only demo
    return new Promise((resolve) => setTimeout(resolve, 800))
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate aria-label="Register form" className="space-y-4">
      <div>
        <label htmlFor="reg-email" className="block text-sm mb-1">
          Email
        </label>
        <input
          id="reg-email"
          type="email"
          autoComplete="email"
          className="w-full rounded-xl bg-black/30 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-white/30"
          placeholder="you@example.com"
          {...register("email")}
        />
        {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="reg-password" className="block text-sm mb-1">
            Password
          </label>
          <input
            id="reg-password"
            type="password"
            autoComplete="new-password"
            className="w-full rounded-xl bg-black/30 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-white/30"
            placeholder="Minimum 8 characters"
            {...register("password")}
          />
          {errors.password && <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>}
        </div>
        <div>
          <label htmlFor="reg-confirm" className="block text-sm mb-1">
            Confirm password
          </label>
          <input
            id="reg-confirm"
            type="password"
            autoComplete="new-password"
            className="w-full rounded-xl bg-black/30 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-white/30"
            placeholder="Re-enter password"
            {...register("confirm")}
          />
          {errors.confirm && <p className="mt-1 text-xs text-red-400">{errors.confirm.message}</p>}
        </div>
      </div>

      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" className="mt-1.5" {...register("terms")} />
        <span>
          I agree to the{" "}
          <a className="underline" href="/legal/terms">
            Terms
          </a>{" "}
          and{" "}
          <a className="underline" href="/legal/privacy">
            Privacy
          </a>
          .
        </span>
      </label>
      {errors.terms && <p className="text-xs text-red-400">{errors.terms.message}</p>}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-full bg-white/20 hover:bg-white/25 transition px-4 py-2"
      >
        {isSubmitting ? "Creating account…" : "Create account"}
      </button>
    </form>
  )
}
