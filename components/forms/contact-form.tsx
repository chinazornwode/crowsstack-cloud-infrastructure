"use client"

import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

const ContactSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  message: z.string().min(10, "Message must be at least 10 characters"),
})

type ContactValues = z.infer<typeof ContactSchema>

export default function ContactForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<ContactValues>({
    resolver: zodResolver(ContactSchema),
    defaultValues: { name: "", email: "", message: "" },
  })

  async function onSubmit(_: ContactValues) {
    // UI-only: simulate sending
    await new Promise((r) => setTimeout(r, 900))
    reset()
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Contact form"
      className="rounded-2xl border border-white/10 bg-white/5 p-6"
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="ct-name" className="block text-sm mb-1">
            Name
          </label>
          <input
            id="ct-name"
            className="w-full rounded-xl bg-black/30 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-white/30"
            placeholder="Ada Lovelace"
            {...register("name")}
          />
          {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor="ct-email" className="block text-sm mb-1">
            Email
          </label>
          <input
            id="ct-email"
            type="email"
            className="w-full rounded-xl bg-black/30 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-white/30"
            placeholder="you@example.com"
            {...register("email")}
          />
          {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="ct-message" className="block text-sm mb-1">
          Message
        </label>
        <textarea
          id="ct-message"
          rows={5}
          className="w-full rounded-xl bg-black/30 border border-white/15 px-3 py-2 outline-none focus:ring-2 focus:ring-white/30"
          placeholder="Tell us about your use case…"
          {...register("message")}
        />
        {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-4 rounded-full bg-white/20 hover:bg-white/25 transition px-5 py-2"
      >
        {isSubmitting ? "Sending…" : "Send message"}
      </button>

      {isSubmitSuccessful && (
        <p className="mt-3 text-xs text-emerald-300">Thanks! We&apos;ll get back to you shortly.</p>
      )}
    </form>
  )
}
