
import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Affiliate Disclosure | WellNest Daily",
  description:
    "Learn how WellNest Daily uses affiliate links, earns commissions, and maintains transparency when sharing products and wellness information.",
  alternates: { canonical: "/affiliate-disclosure/" },
};

export default function Page() {
  return (
    <LegalPage
      title="Affiliate Disclosure"
      summary="Transparency matters to us. Learn how affiliate links work on WellNest Daily and what they mean for our readers."
    >
      <h2>Our Commitment to Transparency</h2>

      <p>
        At WellNest Daily, we believe readers should understand
        how websites may earn revenue from the content and links
        they publish. This Affiliate Disclosure explains how
        affiliate relationships may work on our website and
        how they may affect the links you encounter.
      </p>

      <p>
        Our goal is to provide helpful wellness information
        while being transparent about any potential financial
        relationships involving products, services, or
        third-party websites.
      </p>

      <h2>What Are Affiliate Links?</h2>

      <p>
        Some links published on WellNest Daily may be affiliate
        links. This means that if you click on certain links
        and make a qualifying purchase, we may receive a
        commission from the company or third-party partner.
      </p>

      <p>
        In most cases, using an affiliate link does not increase
        the price you pay for a product or service. The commission
        is paid through the relevant affiliate arrangement and
        does not normally result in an additional charge to you.
      </p>

      <h2>How We May Earn Commissions</h2>

      <p>
        WellNest Daily may participate in affiliate marketing
        programs offered by third-party companies, brands,
        retailers, and service providers.
      </p>

      <p>
        These arrangements may involve links to products or
        services related to topics covered on our website,
        including:
      </p>

      <ul>
        <li>
          Digestive health and gut wellness products
        </li>
        <li>
          Oral care and dental hygiene products
        </li>
        <li>
          Weight management and wellness-related products
        </li>
        <li>
          Foot and nail care products
        </li>
        <li>
          Other products and services related to everyday
          wellness and personal care
        </li>
      </ul>

      <p>
        We may earn a commission when a reader completes an
        eligible purchase or another qualifying action through
        an affiliate link. Not every link on our website is
        necessarily an affiliate link.
      </p>

      <h2>How Affiliate Relationships Affect Our Content</h2>

      <p>
        We aim to keep our informational content useful,
        reader-focused, and transparent. The possibility of
        earning a commission should not be treated as proof
        that a product is effective, suitable, or medically
        recommended.
      </p>

      <p>
        Affiliate relationships do not change the importance
        of presenting health-related information responsibly.
        We do not guarantee that any product, service, or
        recommendation will deliver a particular result.
      </p>

      <p>
        Readers should evaluate products independently and
        consider their individual needs before making
        purchasing decisions.
      </p>

      <h2>Product Information and Third-Party Websites</h2>

      <p>
        When you follow an affiliate link, you may be directed
        to an external website operated by a third party.
        That website may have its own pricing, terms,
        privacy practices, shipping policies, and
        customer service procedures.
      </p>

      <p>
        We do not control third-party websites or their
        business practices. Product descriptions, availability,
        prices, promotional offers, and other details may
        change without notice.
      </p>

      <p>
        Before making a purchase, we encourage readers to
        review the product information and applicable terms
        directly on the seller&apos;s official website.
      </p>

      <h2>Health Products Are Not Medical Recommendations</h2>

      <p>
        WellNest Daily covers general wellness topics such as
        gut health, oral care, blood sugar awareness, weight
        management, ear care, and foot and nail health.
      </p>

      <p>
        Any mention of a product, supplement, brand, or
        service should not be interpreted as a medical
        recommendation, diagnosis, or treatment plan.
      </p>

      <p>
        We cannot guarantee the safety, effectiveness, or
        suitability of any third-party product for every
        individual. Always consult a qualified healthcare
        professional before choosing products or supplements
        for a health-related concern.
      </p>

      <h2>Sponsored Content and Other Partnerships</h2>

      <p>
        From time to time, WellNest Daily may explore
        sponsored content, promotional arrangements, or
        other commercial partnerships.
      </p>

      <p>
        If content involves a material commercial relationship,
        we aim to disclose that relationship clearly so
        readers can understand the nature of the content
        they are viewing.
      </p>

      <h2>Your Purchasing Decisions</h2>

      <p>
        Whether you use an affiliate link or visit a
        third-party website independently, all purchasing
        decisions are yours.
      </p>

      <p>
        We encourage readers to compare products, review
        available information, check seller policies, and
        make choices based on their own requirements.
        Purchasing through an affiliate link is entirely
        optional.
      </p>

      <h2>Updates to This Affiliate Disclosure</h2>

      <p>
        We may update this Affiliate Disclosure from time
        to time to reflect changes in our website, affiliate
        relationships, business practices, or applicable
        requirements.
      </p>

      <p>
        Any updated version will be published on this page.
        We encourage visitors to review this page periodically
        to stay informed about our affiliate practices.
      </p>

      <h2>Contact Us</h2>

      <p>
        If you have questions about this Affiliate Disclosure
        or the affiliate relationships on WellNest Daily,
        please reach out through our{" "}
        <Link href="/contact/">
          Contact Page
        </Link>
        .
      </p>

      <p>
        Thank you for visiting WellNest Daily and taking
        the time to understand how affiliate links work
        on our website.
      </p>
    </LegalPage>
  );
}
