import Link from "next/link";
import { pricingPlans } from "@/lib/data";

export default function PricingPreview() {
  return (
    <section className="section-padding">
      <div className="container-main">
        <div className="text-center">
          <h2 className="heading-2">Simple Website Pricing</h2>
          <p className="mt-4 text-lg text-neutral-600">
            Transparent pricing for every stage of your business.
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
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
              <h3 className="text-lg font-semibold text-neutral-900">
                {plan.name}
              </h3>
              <p className="mt-2 text-2xl font-bold text-neutral-900">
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
                    <span className="text-sm text-neutral-700">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link href={plan.ctaHref} className="btn-primary mt-8">
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
