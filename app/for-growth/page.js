import { pageMetadata } from "@/lib/seo.mjs";
import TrackCTA from "@/components/TrackCTA";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = pageMetadata("/for-growth", {
  title: "Local SEO Services in Tyler, TX | Ghost Growth",
  description:
    "Local SEO for Tyler and East Texas service businesses: website search optimization, Google Business Profile support, lead capture and performance reporting.",
});

const growthOutcomes = [
  {
    title: "Remove Operational Bottlenecks",
    description:
      "Automate repetitive execution and reduce dependency on manual handoffs across teams.",
  },
  {
    title: "Increase Efficiency",
    description:
      "Improve workflow throughput, reduce cycle times, and free leadership bandwidth for strategic work.",
  },
  {
    title: "Improve Visibility",
    description:
      "Consolidate fragmented systems into executive-ready reporting and decision surfaces.",
  },
];

const systemExamples = [
  "Revenue operations and sales workflow automation",
  "Cross-functional routing and approvals",
  "Internal dashboards and KPI intelligence",
  "Lifecycle automation across CRM, support, and fulfillment",
  "Data pipelines for real-time operational reporting",
  "Custom systems that replace brittle spreadsheet processes",
];

export default function ForGrowthPage() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs />

        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">Ghost Growth · Local Business Growth</p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-6xl">Local SEO for Tyler & East Texas Businesses</h1>
          <p className="mt-5 text-lg text-slate-300">
            Ghost Growth helps local service businesses improve how customers find them on Google and turn that interest into calls and quote requests. We work with businesses in Tyler and across East Texas, with remote support available nationwide. Start with a website audit to identify the gaps.
          </p>
        </div>

        <div className="mt-12 rounded-3xl border border-amber-300/30 bg-slate-950/70 p-6 sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-200">The Growth approach</p>
          <h2 className="mt-3 text-3xl font-bold text-white">A repeatable monthly improvement cycle</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {[
              ["Find the gaps", "Review your website, Google Search Console, eligible Google Business Profile, listing consistency and inquiry paths where access allows."],
              ["Prioritize improvements", "Prioritize service-page titles and content, relevant local searches, business listing accuracy and customer inquiry paths; agree on a realistic scope."],
              ["Implement and monitor", "Work through the agreed improvements using AI-assisted analysis and human oversight."],
              ["Report what matters", "Separate visibility metrics from actual calls, forms and qualified inquiries whenever measurement is available."],
            ].map(([title, description]) => (
              <article key={title} className="rounded-xl border border-white/10 p-5">
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <p className="mt-2 text-slate-300">{description}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 text-slate-300">No ranking or lead-volume guarantees. Your recommendations and ongoing scope depend on your business, market, access and starting baseline.</p>
          <TrackCTA href="/start" event="ghost_growth_audit_click" section="for_growth" placement="growth_offer" label="Request a free website audit" className="mt-6 inline-flex rounded-xl bg-amber-300 px-6 py-3 font-semibold text-slate-950 hover:bg-amber-200">
            Request a free website audit
          </TrackCTA>
        </div>

        <h2 className="mt-14 text-2xl font-semibold text-white">For businesses ready for broader operational improvements</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {growthOutcomes.map((item) => (
            <article key={item.title} className="rounded-2xl border border-amber-300/20 bg-slate-950/70 p-6">
              <h2 className="text-xl font-semibold text-white">{item.title}</h2>
              <p className="mt-3 text-sm text-slate-300">{item.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-3xl border border-white/10 bg-slate-950/60 p-8 sm:p-10">
          <h2 className="text-2xl font-semibold text-white">High-Impact Build Areas</h2>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {systemExamples.map((item) => (
              <div key={item} className="rounded-xl border border-white/10 bg-slate-900/70 p-4 text-sm text-slate-200">
                {item}
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <TrackCTA
              href="/start"
              event="growth_page_book_strategy_call"
              section="for_growth"
              placement="primary"
              label="Discuss Your Growth Project"
              className="inline-flex rounded-xl bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
            >
              Discuss Your Growth Project
            </TrackCTA>
          </div>
        </div>
      </div>
    </section>
  );
}
