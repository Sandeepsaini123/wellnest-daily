
"use client";

import { useState, type FormEvent } from "react";

const WEB3FORMS_ACCESS_KEY = "5cc327a8-5103-4265-ab37-d30383a94c52";

type FormStatus = "idle" | "sending" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<FormStatus>("idle");
  const [message, setMessage] = useState("");

  const inputClass =
    "min-h-[48px] w-full rounded-xl border border-black/10 bg-white px-4 text-sm outline-none transition focus:border-sage-dark focus:ring-2 focus:ring-sage-dark/10";

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const form = e.currentTarget;
    setStatus("sending");
    setMessage("");

    try {
      const formData = new FormData(form);

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json",
          },
        }
      );

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setMessage(
          "Thank you for contacting WellNest Daily! Your message has been sent successfully. We appreciate you reaching out."
        );

        form.reset();
      } else {
        setStatus("error");
        setMessage(
          result.message ||
            "Unable to send your message. Please try again."
        );
      }
    } catch {
      setStatus("error");
      setMessage(
        "Something went wrong. Please check your internet connection and try again."
      );
    }
  }

  return (
    <div>
      {status === "success" && (
        <div
          role="status"
          className="mb-6 rounded-xl border border-green-200 bg-green-50 p-4 text-sm leading-6 text-green-800"
        >
          <p className="font-semibold">
            Message Sent Successfully!
          </p>
          <p className="mt-1">{message}</p>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setMessage("");
            }}
            className="mt-3 font-semibold underline"
          >
            Send Another Message
          </button>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm leading-6 text-red-700"
        >
          {message}
        </div>
      )}

      {status !== "success" && (
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Web3Forms Configuration */}
          <input
            type="hidden"
            name="access_key"
            value={WEB3FORMS_ACCESS_KEY}
          />

          <input
            type="hidden"
            name="subject"
            value="New Contact Message - WellNest Daily"
          />

          <input
            type="hidden"
            name="from_name"
            value="WellNest Daily Website"
          />

          {/* Spam Protection */}
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            tabIndex={-1}
            aria-hidden="true"
          />

          {/* Name */}
          <div>
            <label
              htmlFor="name"
              className="mb-2 block text-sm font-medium text-ink"
            >
              Full Name *
            </label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your full name"
              autoComplete="name"
              required
              maxLength={100}
              className={inputClass}
              disabled={status === "sending"}
            />
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-ink"
            >
              Email Address *
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              required
              maxLength={254}
              className={inputClass}
              disabled={status === "sending"}
            />
          </div>

          {/* Subject */}
          <div>
            <label
              htmlFor="subject"
              className="mb-2 block text-sm font-medium text-ink"
            >
              Subject *
            </label>

            <input
              id="subject"
              name="inquiry_subject"
              type="text"
              placeholder="What would you like to discuss?"
              required
              maxLength={150}
              className={inputClass}
              disabled={status === "sending"}
            />
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="mb-2 block text-sm font-medium text-ink"
            >
              Your Message *
            </label>

            <textarea
              id="message"
              name="message"
              placeholder="Write your message here..."
              rows={6}
              required
              maxLength={5000}
              className={`${inputClass} min-h-[150px] resize-y py-3`}
              disabled={status === "sending"}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={status === "sending"}
            className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-sage-dark px-6 py-3 font-semibold text-white transition hover:bg-ink disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === "sending" ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                Sending Message...
              </>
            ) : (
              "Send Message"
            )}
          </button>

        </form>
      )}
    </div>
  );
}
