import type { Metadata } from "next";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of service for Junluo Web Studio. Website design, development, redesign and deployment services for local businesses.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="container-main py-12 sm:py-16">
          <h1 className="heading-1">Terms of Service</h1>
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
                These Terms of Service (&ldquo;Terms&rdquo;) govern the
                website design, development, redesign and deployment services
                provided by {siteConfig.name} (&ldquo;we&rdquo;,
                &ldquo;us&rdquo; or &ldquo;our&rdquo;). By using our services,
                you agree to these Terms.
              </p>
            </div>

            {/* 1. Service scope */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                1. Service Scope
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                We provide the following services:
              </p>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                <li>Website Design</li>
                <li>Website Development</li>
                <li>Website Redesign</li>
                <li>Website Deployment</li>
              </ul>
              <p className="mt-3 text-sm text-neutral-600">
                The specific scope of each project will be agreed upon before
                work begins. Any work outside the agreed scope may incur
                additional charges.
              </p>
            </div>

            {/* 2. Project requirements */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                2. Project Requirements
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                Before starting a project, we will discuss and agree on the
                project requirements, including page structure, features,
                design direction and timeline. Both parties must agree to any
                changes to the project scope in writing.
              </p>
            </div>

            {/* 3. Client responsibilities */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                3. Client Responsibilities
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                The client is responsible for:
              </p>
              <ul className="mt-3 space-y-2 text-sm text-neutral-600">
                <li>Providing accurate business information</li>
                <li>Providing logos, photos and other content in a timely manner</li>
                <li>Reviewing design concepts and providing feedback</li>
                <li>Approving the final design before deployment</li>
              </ul>
            </div>

            {/* 4. Payments */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                4. Payments
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                Project pricing will be agreed upon before work begins. A
                deposit may be required before work starts. The remaining
                balance is due upon project completion. Payment methods and
                schedule will be specified in the project agreement. We do not
                process online payments through this website.
              </p>
            </div>

            {/* 5. Revisions */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                5. Revisions
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                Each project includes a reasonable number of revision rounds
                as specified in the project agreement. Additional revisions
                beyond the agreed number may incur additional charges.
              </p>
            </div>

            {/* 6. Client-provided content */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                6. Client-Provided Content
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                The client is responsible for ensuring that all content
                provided to us, including text, images, logos and other
                materials, does not infringe on any third-party rights. The
                client grants us a licence to use such content for the
                purpose of building and deploying their website.
              </p>
            </div>

            {/* 7. Intellectual property */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                7. Intellectual Property
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                Upon full payment, the client owns the final website design
                and content. We retain the right to display the website as
                part of our portfolio, unless otherwise agreed in writing.
              </p>
            </div>

            {/* 8. Hosting and domains */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                8. Hosting and Domains
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                Hosting and domain registration options can be discussed
                based on the client&rsquo;s requirements. The client is
                responsible for ongoing hosting and domain renewal fees unless
                otherwise agreed.
              </p>
            </div>

            {/* 9. Third-party services */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                9. Third-Party Services
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                We may use third-party tools, libraries or services in building
                your website. We are not responsible for the functionality or
                availability of these third-party services. The client is
                responsible for any fees associated with third-party services
                they choose to use.
              </p>
            </div>

            {/* 10. Cancellation */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                10. Cancellation
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                Either party may cancel a project with written notice. If a
                project is cancelled, the client is responsible for payment
                of work completed up to the cancellation date. Deposits are
                non-refundable once work has begun.
              </p>
            </div>

            {/* 11. Limitation of liability */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                11. Limitation of Liability
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                We are not liable for any indirect, incidental or
                consequential damages arising from the use of our services.
                Our total liability is limited to the amount paid for the
                specific project giving rise to the claim.
              </p>
            </div>

            {/* 12. Contact */}
            <div>
              <h2 className="text-xl font-bold text-neutral-900">
                12. Contact
              </h2>
              <p className="mt-3 text-sm text-neutral-600">
                If you have any questions about these Terms, please contact us
                at{" "}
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
