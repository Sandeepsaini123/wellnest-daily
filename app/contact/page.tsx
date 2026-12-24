
import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us | WellNest Daily",
  description:
    "Get in touch with WellNest Daily. Share your questions, feedback, suggestions, or general inquiries. We would love to hear from you.",
  alternates: { canonical: "/contact/" },
};

export default function Contact() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <div className="mx-auto max-w-2xl">

        {/* Page Heading */}
        <div className="mb-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-sage-dark">
            We&apos;d Love to Hear From You
          </p>

          <h1 className="mt-3 font-serif text-4xl md:text-5xl">
            Get in Touch
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-ink/75">
            Have a question, suggestion, or feedback about
            WellNest Daily? Whether you have questions about
            our articles, website content, or general inquiries,
            feel free to send us a message. We would be happy
            to hear from you.
          </p>
        </div>

        {/* Contact Form */}
        <div className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-8">
          <h2 className="font-serif text-2xl">
            Send Us a Message
          </h2>

          <p className="mb-7 mt-2 text-sm leading-6 text-ink/65">
            Fill out the form below and we will receive your
            message directly through our contact email.
          </p>

          <ContactForm />
        </div>

      </div>
    </main>
  );
}
