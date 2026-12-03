import { pageMetadata } from "@/lib/seo.mjs";
import Breadcrumbs from "@/components/Breadcrumbs";
import TrackCTA from "@/components/TrackCTA";
import PortfolioShowcase from "@/components/PortfolioShowcase";

export const metadata = pageMetadata("/work", {
  title: "Work - Ghost AI Solutions",
  description: "Selected client websites, internal product examples, and design concepts from Ghost AI Solutions.",
});

export default function Work() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Breadcrumbs />

        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">Proof</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">Recent Websites And Digital Systems</h1>
          <p className="mt-5 text-slate-300 sm:text-lg">
            Explore selected client website examples. Internal products and design concepts are shown separately below.
          </p>
        </div>

        <div className="mt-10">
          <h2 className="mb-5 text-2xl font-semibold text-white">Client website examples</h2>
          <PortfolioShowcase />
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-semibold text-white">Internal products and design concepts</h2>
          <p className="mb-5 mt-2 text-slate-300">These examples illustrate our approach. They are not client engagements or documented client outcomes.</p>
          <PortfolioShowcase concepts />
        </div>

        <div className="mt-12 rounded-3xl border border-amber-300/20 bg-slate-950/70 p-8 text-center sm:p-10">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Want Your Website To Look And Convert Better?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Start with a free audit. We will look at your current website, your offer, and your next best conversion path.
          </p>
          <TrackCTA
            href="/start"
            event="work_page_start_audit"
            section="work"
            placement="primary"
            label="Get Free Website Audit"
            className="mt-7 inline-flex rounded-xl bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
          >
            Get Free Website Audit
          </TrackCTA>
        </div>
      </div>
    </section>
  );
}
