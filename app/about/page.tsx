import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Junluo Web Studio",
  description:
    "Junluo Web Studio is run by Jun Luo, a web designer and developer with 10 years of digital marketing experience in the healthcare industry. We build simple, modern, mobile-friendly websites for small and local businesses.",
  alternates: { canonical: "/about" },
};

const values = [
  {
    title: "Honest, clear communication",
    description:
      "No jargon, no surprise costs. You will always know what is being built, what it costs and when it will be ready.",
  },
  {
    title: "Simple over complicated",
    description:
      "A website should help customers find you, understand your services and get in touch — not win design awards. I keep things clean and focused.",
  },
  {
    title: "Built for real people",
    description:
      "Most of your customers will visit on a phone, often in a hurry. Every site I build is designed mobile-first and loads fast.",
  },
  {
    title: "You own everything",
    description:
      "When the project is finished, the website is yours — code, content and domain. No lock-in, no monthly hostage fees.",
  },
];

const workSteps = [
  {
    title: "Free consultation",
    description:
      "We chat about your business, your customers and what you need your website to do. No technical knowledge required.",
  },
  {
    title: "Free demo first",
    description:
      "Before you pay anything, I build a demo homepage for your business so you can see the style and quality for yourself.",
  },
  {
    title: "Build & refine",
    description:
      "We work through the pages together. You give feedback, I make changes — until it feels right for your business.",
  },
  {
    title: "Launch & handover",
    description:
      "I deploy the website, connect your domain and walk you through how everything works. Support continues after launch.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="container-main section-padding">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="heading-1">About Junluo Web Studio</h1>
            <p className="mt-6 text-lg text-neutral-600">
              Website design and development for small and local businesses —
              backed by 10 years of digital marketing experience.
            </p>
          </div>
        </div>
      </section>

      {/* Personal intro */}
      <section className="section-padding">
        <div className="container-main">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div className="space-y-6">
              <p className="text-lg font-medium text-neutral-900">
                Hi, I&rsquo;m Jun Luo — the person behind {siteConfig.name}.
              </p>
              <p className="text-base text-neutral-600">
                I&rsquo;ve spent the past 10 years working in digital
                marketing in the healthcare industry — helping clinics and
                medical teams attract patients, communicate clearly and grow
                their practices online. That experience taught me something
                I now apply to every project: a website is not a brochure,
                it&rsquo;s your hardest-working employee. It either turns
                visitors into customers, or it doesn&rsquo;t.
              </p>
              <p className="text-base text-neutral-600">
                Over the years I saw the same pattern everywhere: great local
                businesses — restaurants, salons, clinics, repair shops —
                stuck with websites that were slow, unreadable on a phone, or
                simply out of date, often while paying far too much for them.
                So I started {siteConfig.name} to bring what I learned in a
                demanding, results-driven industry to independent
                businesses: clear messaging, mobile-first design, fast pages
                and honest pricing.
              </p>
              <p className="text-base text-neutral-600">
                When you work with me, you work with me directly. I handle
                the design, the development, the deployment and the details.
                You get straightforward answers, honest timelines and a
                website that works hard for your business.
              </p>

              <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-6">
                <h2 className="text-lg font-semibold text-neutral-900">
                  What I Do
                </h2>
                <ul className="mt-4 space-y-3">
                  <li className="flex items-start gap-2">
                    <svg
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-neutral-700">
                      New website design and development
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-neutral-700">
                      Modern redesigns of outdated websites
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-neutral-700">
                      Mobile-friendly, fast-loading pages
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <svg
                      className="mt-0.5 h-5 w-5 flex-shrink-0 text-brand-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm text-neutral-700">
                      Deployment, domain setup and launch support
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Images */}
            <div className="lg:sticky lg:top-24">
              <div className="overflow-hidden rounded-2xl border border-neutral-200 shadow-lg">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/about-studio.jpg"
                  alt="Web design workspace"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="overflow-hidden rounded-xl border border-neutral-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/about-dev.jpg"
                    alt="Website development"
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="overflow-hidden rounded-xl border border-neutral-200">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/about-mobile.jpg"
                    alt="Mobile-friendly design"
                    className="aspect-[4/3] w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-t border-neutral-200 bg-neutral-50 section-padding">
        <div className="container-main">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="heading-2">How I Work</h2>
            <p className="mt-4 text-lg text-neutral-600">
              A few principles that shape every project I take on.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2">
            {values.map((v) => (
              <div
                key={v.title}
                className="rounded-xl border border-neutral-200 bg-white p-6"
              >
                <h3 className="text-base font-semibold text-neutral-900">
                  {v.title}
                </h3>
                <p className="mt-3 text-sm text-neutral-600">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding">
        <div className="container-main">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="heading-2">From First Chat to Launch</h2>
            <p className="mt-4 text-lg text-neutral-600">
              Working with a freelancer should be simple. Here is exactly what
              it looks like.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {workSteps.map((step, i) => (
              <div key={step.title} className="relative">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="mt-4 text-base font-semibold text-neutral-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-neutral-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/contact" className="btn-primary">
              Get a Free Demo
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
