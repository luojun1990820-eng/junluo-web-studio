import type { Metadata } from "next";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for Junluo Web Studio. Information about how we collect, use and protect your data.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="container-main py-12 sm:py-16">
          <h1 className="heading-1">Privacy Policy</h1>
          <p className="mt-4 text-sm text-neutral-500">
            Last updated: January 2026
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container-main">
          <div className="mx-auto max-w-3xl space-y-8">
            <div>
              <p className="text-base text-neutral-700">
                {siteConfig.name} (&ldquo;we&rdquo;, &ldquo;us&rdquo; or
                &ldquo;our&rdquo;) respects your privacy and is committed to
                protecting your personal information. This Privacy Policy
                explains how we collect, use and protect information when you
                use our website and services.
              </p>
            </div>

            {/* 1. Information we collect */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                1. Information We Collect
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                We may collect the following types of information:
              </p>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                <li>
                  <strong>Contact information</strong> such as your name,
                  email address, business name and country.
                </li>
                <li>
                  <strong>Business information</strong> that you provide
                  through our contact form, including your business type,
                  current website and project requirements.
                </li>
                <li>
                  <strong>Technical information</strong> such as browser type,
                  device type and basic analytics data.
                </li>
              </ul>
            </div>

            {/* 2. Contact form information */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                2. Contact Form Information
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                When you submit our contact form, we collect the information
                you provide, including your name, email address, business name,
                business type, country, current website and message. This
                information is used solely to respond to your enquiry and
                discuss your project requirements.
              </p>
            </div>

            {/* 3. How information is used */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                3. How Information Is Used
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                We use the information we collect to:
              </p>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                <li>Respond to your enquiries and provide quotes</li>
                <li>Provide our website design and development services</li>
                <li>Communicate with you about your project</li>
                <li>Improve our website and services</li>
              </ul>
            </div>

            {/* 4. Cookies */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                4. Cookies
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                Our website may use basic cookies to ensure proper
                functionality. We do not use complex tracking systems,
                advertising cookies or third-party advertising trackers. You
                can disable cookies in your browser settings, but some
                features of the website may not function properly.
              </p>
            </div>

            {/* 5. Third-party services */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                5. Third-Party Services
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                Our website may use third-party services for website hosting
                and basic functionality. These services may collect limited
                technical information. We do not sell or share your personal
                information with third parties for marketing purposes.
              </p>
            </div>

            {/* 6. Data retention */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                6. Data Retention
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                We retain your information only for as long as necessary to
                fulfil the purposes outlined in this policy, or as required by
                applicable laws. You may request deletion of your personal
                information at any time by contacting us.
              </p>
            </div>

            {/* 7. Your rights */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                7. Your Rights
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                You have the right to:
              </p>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                <li>Access the personal information we hold about you</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your personal information</li>
                <li>Opt out of communications at any time</li>
              </ul>
            </div>

            {/* 8. Contact information */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                8. Contact Information
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                If you have any questions about this Privacy Policy or how we
                handle your information, please contact us at{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-brand-600 underline hover:text-brand-700"
                >
                  {siteConfig.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
