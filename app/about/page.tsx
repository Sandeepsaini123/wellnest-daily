
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | WellNest Daily",
  description:
    "Discover WellNest Daily, your everyday source for practical wellness information, healthy lifestyle insights, digestive health, oral care, and everyday well-being.",
  alternates: { canonical: "/about/" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 md:py-16">

      {/* Page Heading */}
      <h1 className="font-serif text-3xl md:text-4xl">
        About WellNest Daily
      </h1>

      <p className="mt-4 text-base leading-7 text-ink/75">
        Making everyday wellness information easier to understand,
        explore, and apply to daily life.
      </p>

      {/* Welcome Section */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        Welcome to WellNest Daily
      </h2>

      <p>
        Welcome to WellNest Daily, a place dedicated to making
        everyday wellness information more accessible and easier
        to understand. We believe that learning about your health
        and building healthier habits should not feel complicated
        or overwhelming.
      </p>

      <p className="mt-4">
        Our goal is to bring together helpful articles, practical
        insights, and easy-to-follow information covering different
        aspects of everyday well-being. Whether you are exploring
        ways to support your digestive health, learning about oral
        hygiene, or looking for better everyday lifestyle habits,
        WellNest Daily aims to help you become a more informed reader.
      </p>

      {/* Topics Section */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        What You Will Find on WellNest Daily
      </h2>

      <p>
        We cover a range of wellness topics to help readers explore
        different areas of health and everyday self-care.
        Our content includes:
      </p>

      <ul className="mt-4 list-disc space-y-3 pl-6">
        <li>
          <strong>Gut Health & Digestive Wellness:</strong>{" "}
          Information about digestion, gut-friendly foods,
          digestive habits, and everyday ways to support
          digestive well-being.
        </li>

        <li>
          <strong>Weight Management & Healthy Drinks:</strong>{" "}
          Articles exploring balanced lifestyle habits,
          nutritious drink ideas, hydration, and general
          approaches to maintaining a healthy weight.
        </li>

        <li>
          <strong>Oral Health & Teeth Care:</strong>{" "}
          Helpful information about dental hygiene, tooth decay,
          enamel care, gum health, and maintaining a healthy smile.
        </li>

        <li>
          <strong>Ear Care:</strong>{" "}
          General information about ear hygiene, common ear
          concerns, and understanding everyday ear health.
        </li>

        <li>
          <strong>Blood Sugar & Metabolic Wellness:</strong>{" "}
          Educational content about blood sugar awareness,
          nutrition, lifestyle habits, and metabolic health.
        </li>

        <li>
          <strong>Foot & Nail Care:</strong>{" "}
          Information about foot hygiene, nail health, common
          nail concerns, and everyday foot care practices.
        </li>
      </ul>

      {/* Content Approach */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        Our Approach to Wellness Content
      </h2>

      <p>
        We believe useful wellness information should be clear,
        practical, and easy to follow. That is why we aim to
        present our content in straightforward language, breaking
        down topics into understandable sections rather than
        relying on complicated medical terminology.
      </p>

      <p className="mt-4">
        Our articles are designed to help readers understand
        different wellness topics, learn about common health
        concerns, explore everyday lifestyle practices, and
        discover questions they may want to discuss with
        qualified healthcare professionals.
      </p>

      {/* Principles */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        What Matters to Us
      </h2>

      <ul className="list-disc space-y-3 pl-6">
        <li>
          <strong>Clarity:</strong>{" "}
          We aim to explain wellness topics in simple,
          reader-friendly language.
        </li>

        <li>
          <strong>Practical Information:</strong>{" "}
          We focus on useful insights and everyday habits
          that readers can better understand and explore.
        </li>

        <li>
          <strong>Responsible Communication:</strong>{" "}
          We avoid presenting unproven treatments, guaranteed
          outcomes, or unrealistic health promises as facts.
        </li>

        <li>
          <strong>Reader Awareness:</strong>{" "}
          We encourage readers to understand their health
          concerns and make informed decisions.
        </li>

        <li>
          <strong>Transparency:</strong>{" "}
          We aim to be clear about the nature of our content
          and any relevant affiliate relationships.
        </li>
      </ul>

      {/* Informed Choices */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        Helping You Make More Informed Choices
      </h2>

      <p>
        There is a lot of health and wellness information available
        online, and it can sometimes be difficult to understand
        what is relevant, practical, or worth exploring further.
        WellNest Daily aims to make that experience simpler by
        organizing information around topics that matter in
        everyday life.
      </p>

      <p className="mt-4">
        From understanding everyday oral care to exploring
        digestive wellness and healthier lifestyle routines,
        we want our readers to have a helpful starting point
        when learning about different aspects of well-being.
      </p>

      {/* Health Information */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        Important Health Information
      </h2>

      <p>
        WellNest Daily is an informational wellness publication.
        The content shared on this website is intended for general
        educational and informational purposes only. It should not
        be considered medical advice, a diagnosis, or a substitute
        for professional healthcare.
      </p>

      <p className="mt-4">
        Individual health needs and circumstances can vary.
        Always consult a qualified healthcare professional
        regarding medical symptoms, health conditions,
        treatment decisions, or concerns about your well-being.
      </p>

      <p className="mt-4">
        For more information, please review our{" "}
        <Link className="underline hover:text-sage-dark" href="/medical-disclaimer/">
          Medical Disclaimer
        </Link>
        ,{" "}
        <Link className="underline hover:text-sage-dark" href="/privacy-policy/">
          Privacy Policy
        </Link>
        , and{" "}
        <Link className="underline hover:text-sage-dark" href="/affiliate-disclosure/">
          Affiliate Disclosure
        </Link>
        .
      </p>

      {/* Closing */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        Thank You for Visiting
      </h2>

      <p>
        Thank you for being part of WellNest Daily. We are glad
        you are here and hope our articles help you explore
        wellness topics, learn something useful, and make
        more informed choices in your everyday life.
      </p>

    </main>
  );
}
