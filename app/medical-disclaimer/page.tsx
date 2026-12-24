
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Medical Disclaimer | WellNest Daily",
  description:
    "Read the WellNest Daily Medical Disclaimer to understand the limitations of our health and wellness information and the importance of professional medical guidance.",
  alternates: { canonical: "/medical-disclaimer/" },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 md:py-16">

      {/* Page Heading */}
      <h1 className="font-serif text-3xl md:text-4xl">
        Medical Disclaimer
      </h1>

      <p className="mt-4 text-base leading-7 text-ink/75">
        Important information about the health and wellness
        content published on WellNest Daily and how it should
        be understood and used.
      </p>

      {/* General Information */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        General Information Only
      </h2>

      <p>
        WellNest Daily is an informational wellness publication
        that shares general educational content about health,
        nutrition, lifestyle habits, personal care, and everyday
        well-being.
      </p>

      <p className="mt-4">
        Our articles are intended to help readers better understand
        different wellness topics, explore common health concerns,
        and learn about general lifestyle practices. The information
        provided on this website is not intended to replace
        professional medical advice, diagnosis, or treatment.
      </p>

      {/* Not Medical Advice */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        Not a Substitute for Medical Advice
      </h2>

      <p>
        The content available on WellNest Daily should not be
        considered personalized medical guidance. Every individual
        has different health needs, medical history, and
        circumstances. Information that may be relevant to one
        person may not be appropriate for another.
      </p>

      <p className="mt-4">
        Always seek advice from a qualified healthcare professional
        when you have questions about a medical condition,
        symptoms, diagnosis, treatment, or changes to your health.
        Do not rely solely on information published on this website
        when making important healthcare decisions.
      </p>

      {/* Topics Covered */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        Health Topics Covered on This Website
      </h2>

      <p>
        WellNest Daily publishes information across several
        wellness categories. Please keep the following points
        in mind when exploring our content:
      </p>

      <ul className="mt-4 list-disc space-y-3 pl-6">
        <li>
          <strong>Gut Health and Digestion:</strong>{" "}
          Articles about digestive health, gut-friendly foods,
          and everyday digestive habits do not diagnose or
          treat digestive disorders.
        </li>

        <li>
          <strong>Weight Management and Healthy Drinks:</strong>{" "}
          Information about nutrition, hydration, and healthy
          drinks is general in nature and does not guarantee
          weight loss or specific health outcomes.
        </li>

        <li>
          <strong>Oral Health and Teeth Care:</strong>{" "}
          Articles about tooth decay, enamel, gum health, and
          oral hygiene do not replace dental examinations,
          professional cleaning, or dental treatment.
        </li>

        <li>
          <strong>Ear Care:</strong>{" "}
          General information about ear hygiene and common ear
          concerns should not be used to self-diagnose or treat
          ear pain, infections, or hearing problems.
        </li>

        <li>
          <strong>Blood Sugar and Metabolic Wellness:</strong>{" "}
          Lifestyle and nutrition information does not replace
          blood glucose monitoring, prescribed medication,
          medical testing, or professional diabetes care.
        </li>

        <li>
          <strong>Foot and Nail Care:</strong>{" "}
          Information about foot hygiene and nail health does
          not replace professional evaluation or treatment
          for infections and other medical conditions.
        </li>
      </ul>

      {/* Professional Guidance */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        Consult a Qualified Healthcare Professional
      </h2>

      <p>
        Before making changes to your diet, exercise routine,
        medication, supplements, or healthcare practices,
        consider speaking with an appropriately qualified
        healthcare professional.
      </p>

      <p className="mt-4">
        In particular:
      </p>

      <ul className="mt-3 list-disc space-y-3 pl-6">
        <li>
          Seek professional guidance about persistent symptoms
          or existing health conditions.
        </li>

        <li>
          Never start, stop, or change prescribed medication
          based solely on information you find online.
        </li>

        <li>
          Do not use foods, drinks, supplements, or home remedies
          as a replacement for prescribed medical treatment.
        </li>

        <li>
          Consult a healthcare professional before using new
          supplements or making significant dietary changes,
          especially if you have an existing medical condition.
        </li>

        <li>
          Seek appropriate dental, medical, or specialist care
          when symptoms require professional attention.
        </li>
      </ul>

      {/* Emergency */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        Medical Emergencies
      </h2>

      <p>
        WellNest Daily is not an emergency medical service and
        cannot provide urgent medical assistance.
      </p>

      <p className="mt-4">
        If you believe you are experiencing a medical emergency,
        contact your local emergency services immediately or
        seek urgent medical attention. Do not delay or avoid
        professional care because of information you have read
        on this website.
      </p>

      {/* Accuracy */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        Accuracy and Content Updates
      </h2>

      <p>
        We aim to publish useful, understandable, and relevant
        wellness information. However, health information,
        research, recommendations, and general medical knowledge
        can change over time.
      </p>

      <p className="mt-4">
        While we make reasonable efforts to maintain helpful
        content, we cannot guarantee that every article will
        always be complete, current, or applicable to every
        individual situation. Readers should verify important
        health information with qualified professionals and
        reliable sources.
      </p>

      {/* Individual Results */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        Individual Results May Vary
      </h2>

      <p>
        Health and wellness outcomes can differ from person
        to person depending on several factors, including
        individual health conditions, lifestyle, genetics,
        and other circumstances.
      </p>

      <p className="mt-4">
        WellNest Daily does not guarantee specific health
        improvements, treatments, cures, or results from
        following any information, suggestions, or lifestyle
        practices discussed on this website.
      </p>

      {/* External Links */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        External Websites and Third-Party Information
      </h2>

      <p>
        Our articles may occasionally refer to or link to
        third-party websites, products, services, or resources
        for additional information. These external websites
        operate independently and have their own content,
        policies, and practices.
      </p>

      <p className="mt-4">
        We do not control or guarantee the accuracy, availability,
        or reliability of information provided by third parties.
        Readers should review the relevant information and
        policies before using external websites or services.
      </p>

      {/* Affiliate */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        Affiliate and Product Information
      </h2>

      <p>
        Some pages on WellNest Daily may contain affiliate links
        or references to third-party products and services.
        We may earn a commission when readers make qualifying
        purchases through certain links, at no additional cost
        to them.
      </p>

      <p className="mt-4">
        The presence of a product, service, or affiliate link
        does not mean that it is medically recommended,
        appropriate for everyone, or guaranteed to produce
        a particular result.
      </p>

      <p className="mt-4">
        For further details, please read our{" "}
        <Link
          className="underline hover:text-sage-dark"
          href="/affiliate-disclosure/"
        >
          Affiliate Disclosure
        </Link>
        .
      </p>

      {/* Contact */}
      <h2 className="mt-10 mb-3 text-2xl font-serif">
        Questions About This Disclaimer
      </h2>

      <p>
        If you have questions about this Medical Disclaimer
        or the information published on WellNest Daily,
        you can reach out through our{" "}
        <Link
          className="underline hover:text-sage-dark"
          href="/contact/"
        >
          Contact Page
        </Link>
        .
      </p>

      {/* Closing */}
      <p className="mt-8 border-t border-sage-light pt-6 text-sm leading-7 text-ink/75">
        By using WellNest Daily, you acknowledge that the
        information available on this website is provided
        for general educational and informational purposes
        and is not a substitute for professional healthcare.
      </p>

    </main>
  );
}
