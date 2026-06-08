"use client";

import { FormEvent, useState } from "react";

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!FORMSPREE_ENDPOINT) {
      setErrorMessage(
        "Form endpoint is missing. Add NEXT_PUBLIC_FORMSPREE_ENDPOINT.",
      );
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    setIsSuccess(false);

    const formElement = event.currentTarget;
    const formData = new FormData(formElement);

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error("Unable to send message right now.");
      }

      setIsSuccess(true);
      formElement.reset();
    } catch {
      setErrorMessage("Message not sent. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-2xl p-6 lg:p-8 border border-gray-300 dark:border-gray-600 shadow-sm"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label
            htmlFor="firstName"
            className="text-sm font-semibold text-theme"
          >
            First name
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            placeholder="John"
            className="w-full rounded-xl border border-black px-2 py-3 outline-none focus:ring-2 focus:ring-amber-500/40"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="lastName"
            className="text-sm font-semibold text-theme"
          >
            Last name
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            placeholder="Carter"
            className="w-full rounded-xl border border-black px-2 py-3 outline-none focus:ring-2 focus:ring-amber-500/40"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-semibold text-theme">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            placeholder="contact@email.com"
            className="w-full rounded-xl border border-black px-2 py-3 outline-none focus:ring-2 focus:ring-amber-500/40"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-semibold text-theme">
            Phone number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            placeholder="(+234) 000-000-0000"
            className="w-full rounded-xl border border-black px-2 py-3 outline-none focus:ring-2 focus:ring-amber-500/40"
          />
        </div>
      </div>

      <div className="mt-4 space-y-2">
        <label htmlFor="message" className="text-sm font-semibold text-theme">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Please write your message..."
          className="w-full rounded-xl border border-black px-2 py-3 resize-none outline-none focus:ring-2 focus:ring-amber-500/40"
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-6 w-full rounded-xl bg-amber-500 text-white px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-90 disabled:opacity-50"
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-3">
            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending...
          </span>
        ) : (
          "Send Message"
        )}
      </button>

      {isSuccess && (
        <p className="mt-4 text-sm font-medium text-green-600">
          Message sent successfully.
        </p>
      )}

      {errorMessage && (
        <p className="mt-4 text-sm font-medium text-red-500">{errorMessage}</p>
      )}
    </form>
  );
}
