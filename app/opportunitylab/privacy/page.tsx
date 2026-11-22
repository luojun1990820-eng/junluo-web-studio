import type { Metadata } from "next";
import { siteConfig } from "@/lib/data";

export const metadata: Metadata = {
  title: "OpportunityLab Privacy Policy",
  description: "How OpportunityLab accesses, uses, stores and shares Google Ads data, and how to request deletion.",
  alternates: { canonical: "/opportunitylab/privacy" },
};

export default function OpportunityLabPrivacyPage() {
  return (
    <article className="container-main py-12 sm:py-16">
      <div className="mx-auto max-w-3xl space-y-8 text-neutral-700 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-neutral-900 [&_p]:leading-relaxed">
        <header>
          <h1 className="heading-1">OpportunityLab Privacy Policy</h1>
          <p className="mt-4">
            Junluo Web Studio operates OpportunityLab, a private workspace for researching search demand and evaluating ideas for online tools. This policy explains how its Google Ads integration handles data when enabled and used.
          </p>
        </header>

        <section>
          <h2>Data we access</h2>
          <p>
            When an authorized workspace operator requests historical keyword metrics, our server exchanges a stored OAuth refresh token with Google for a temporary access token. It sends Google Ads the configured customer ID, the manager account ID if configured, the requested keywords and the query settings for U.S. English Google Search. The integration reads historical keyword metrics, including Google’s matched keywords and close variants, average monthly searches and monthly search counts. This feature does not read Gmail, Drive files, or Google Ads campaigns, and does not create or edit ads.
          </p>
        </section>

        <section>
          <h2>How we use the data</h2>
          <p>
            OpportunityLab displays the metrics with the query period and source so authorized workspace users can compare keyword demand, review trends and trace the results to the original response. The app may reuse a recent saved result to avoid repeating a query. We do not sell Google user data or use it for targeted advertising or to train general-purpose AI models.
          </p>
        </section>

        <section>
          <h2>Storage, access and sharing</h2>
          <p>
            OAuth credentials are held in the server’s configuration. The temporary access token is used on the server for the Google Ads request. OpportunityLab runs on Vercel and stores the original keyword metrics response in private Supabase storage, with derived metrics and source details in its workspace database. Requests to Google use HTTPS. Workspace authentication and access controls restrict access to saved records. Vercel and Supabase process data to provide hosting and storage for the application.
          </p>
          <p className="mt-3">
            When an operator explicitly requests optional DeepSeek analysis, OpportunityLab sends the research keyword and selected evidence summaries to DeepSeek to generate that analysis. Google OAuth credentials and the original Google Ads response file are not part of the analysis request.
          </p>
        </section>

        <section>
          <h2>Retention, deletion and revoking access</h2>
          <p>
            Saved metrics and original responses remain in the workspace as research records. To request deletion of data associated with your workspace, email <a className="underline underline-offset-4" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> with the subject “OpportunityLab data deletion” and identify the workspace and records you want removed. We may verify your authority to make the request before processing it. You can revoke Google access in your <a className="underline underline-offset-4" href="https://myaccount.google.com/connections">Google Account connections</a>. To remove copies already saved in OpportunityLab, send a deletion request as well.
          </p>
        </section>
      </div>
    </article>
  );
}
