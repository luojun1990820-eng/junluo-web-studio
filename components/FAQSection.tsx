"use client";

import { useState } from "react";
import { faqItems } from "@/lib/data";
import Link from "next/link";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section-padding bg-neutral-50">
      <div className="container-main">
        <div className="text-center">
          <h2 className="heading-2">Frequently Asked Questions</h2>
          <p className="mt-4 text-lg text-neutral-600">
            Everything you need to know about our website services.
          </p>
        </div>
        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-neutral-200 bg-white"
            >
              <button
                className="flex w-full items-center justify-between gap-4 px-6 py-4 text-left"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
              >
                <span className="text-base font-semibold text-neutral-900">
                  {item.question}
                </span>
                <svg
                  className={`h-5 w-5 flex-shrink-0 text-neutral-500 transition-transform ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-sm text-neutral-600">{item.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/faq" className="btn-secondary">
            View All FAQ
          </Link>
        </div>
      </div>
    </section>
  );
}
