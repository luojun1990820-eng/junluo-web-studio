import type { Metadata } from "next";
import Link from "next/link";
import { pricingPlans } from "@/lib/data";

export const metadata: Metadata = {
  title: "Simple Website Pricing",
  description:
    "Transparent website pricing for local businesses. Starter from £399, Standard from £699, Custom quote available. No hidden fees.",
  alternates: { canonical: "/pricing" },
};

export default function PricingPage() {
  return (
    <>
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="container-main section-padding">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="heading-1">Simple Website Pricing</h1>
            <p className="mt-6 text-lg text-neutral-600">
              Transparent pricing for every stage of your business. No hidden
              fees, no surprises.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="grid gap-6 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-xl border p-8 ${
                  plan.popular
                    ? "border-brand-600 ring-2 ring-brand-600 ring-opacity-50"
                    : "border-neutral-200"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-4 py-1 text-xs font-semibold text-white">
                    Most Popular
                  </span>
                )}
                <h2 className="text-lg font-semibold text-neutral-900">
                  {plan.name}
                </h2>
                <p className="mt-2 text-3xl font-bold text-neutral-900">
                  {plan.price}
                </p>
                <p className="mt-2 text-sm text-neutral-600">
                  {plan.description}
                </p>
                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2">
                      <svg
                        className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-sm text-neutral-700">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link href={plan.ctaHref} className="btn-primary mt-8">
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>

          {/* Note */}
          <div className="mt-12 mx-auto max-w-2xl rounded-xl border border-neutral-200 bg-neutral-50 p-6">
            <p className="text-sm text-neutral-600">
              <strong className="text-neutral-900">Please note:</strong>{" "}
              Prices shown are starting prices and may vary based on your
              specific requirements. Hosting and domain costs are not included
              in the website build price. We do not process online payments on
              this website. Please contact us to discuss your project.
            </p>
          </div>
        </div>
      </section>

      {/* Redesign CTA */}
      <section className="section-padding bg-neutral-900 text-white">
        <div className="container-main">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Already Have a Website?
            </h2>
            <p className="mt-6 text-lg text-neutral-300">
              If your current website looks outdated, loads slowly or does not
              work well on mobile devices, we can redesign it with a cleaner
              and more modern structure.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-neutral-900 transition-colors hover:bg-neutral-100"
              >
                Request a Website Review
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
