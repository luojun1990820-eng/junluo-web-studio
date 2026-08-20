import type { Metadata } from "next";
import Link from "next/link";
import { faqItems } from "@/lib/data";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about our website design and development services for small and local businesses.",
  alternates: { canonical: "/faq" },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqItems.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function FAQPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="container-main section-padding">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="heading-1">Frequently Asked Questions</h1>
            <p className="mt-6 text-lg text-neutral-600">
              Everything you need to know about our website design and
              development services for local businesses.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="mx-auto max-w-3xl space-y-4">
            {faqItems.map((item, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-neutral-200 bg-white"
              >
                <div className="px-6 py-5">
                  <h2 className="text-base font-semibold text-neutral-900">
                    {item.question}
                  </h2>
                  <p className="mt-3 text-sm text-neutral-600">
                    {item.answer}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-lg text-neutral-600">
              Still have questions?
            </p>
            <div className="mt-4">
              <Link href="/contact" className="btn-primary">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
