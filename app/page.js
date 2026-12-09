import { pageMetadata } from "@/lib/seo.mjs";
import Link from "next/link";
import HeroSection from "@/components/HeroSection";
import SectionWrapper from "@/components/SectionWrapper";
import CTASection from "@/components/CTASection";
import PortfolioShowcase from "@/components/PortfolioShowcase";
import ScrollDepthTracker from "@/components/ScrollDepthTracker";
import SectionViewTracker from "@/components/SectionViewTracker";
import TrackCTA from "@/components/TrackCTA";

export const metadata = pageMetadata("/", {
  title: "Ghost AI Solutions | Local SEO & Website Design in Tyler, TX",
  description:
    "Ghost AI Solutions helps Tyler and East Texas businesses improve local search visibility, build better websites, and capture qualified inquiries. Custom automation is available when needed.",
});

const homepageFaqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does Ghost AI Solutions build?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ghost AI Solutions builds custom websites, lead funnels, workflow automation, AI agents, and operational systems for businesses that need clearer growth and execution workflows.",
      },
    },
    {
      "@type": "Question",
      name: "Who is Ghost AI Solutions best for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ghost AI Solutions is best for growing businesses with repeatable workflows, lead capture needs, operational complexity, or teams outgrowing disconnected tools and spreadsheets.",
      },
    },
    {
      "@type": "Question",
      name: "How does a project start?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A project starts with discovery, strategy, and a clear read on the website or workflow before Ghost AI Solutions designs the right website, automation, or AI build path.",
      },
    },
  ],
};

const stageSolutions = [
  {
    title: "Ghost Growth",
    audience: "Flagship / Ongoing Growth",
    description: "Ongoing local SEO for service businesses: Google search visibility, website conversion, lead capture, and performance reporting.",
    href: "/for-growth",
    cta: "Explore Ghost Growth",
  },
  {
    title: "Ghost Launch",
    audience: "Website Launch / Redesign",
    description: "Build a stronger online presence and inquiry path with a website that is ready for ongoing growth.",
    href: "/start",
    cta: "Start Website Intake",
  },
  {
    title: "Ghost Advisor",
    audience: "Business Strategy / Advisory",
    description: "Identify operational bottlenecks, prioritize improvements, and determine where automation or AI can create measurable value.",
    href: "/start",
    cta: "Discuss Advisory Needs",
  },
];

const capabilityCategories = [
  {
    title: "Growth & Revenue Systems",
    value: "Capture more qualified leads from the website and move them into the right follow-up path.",
    technology: "Landing pages, lead forms, booking flows, CRM routing, and conversion intelligence.",
  },
  {
    title: "Operational Automation",
    value: "Eliminate execution bottlenecks and reduce labor-heavy handoffs across teams.",
    technology: "Workflow engines, approvals, routing logic, integrations, and auditability.",
  },
  {
    title: "Executive Intelligence",
    value: "Give leadership real-time visibility into performance, risk, and opportunity.",
    technology: "Unified reporting layers, data pipelines, KPI dashboards, and predictive surfaces.",
  },
  {
    title: "Customer Experience Systems",
    value: "Make it easier for customers to ask questions, book, request quotes, or get routed quickly.",
    technology: "Chat, voice, messaging workflows, qualification logic, and human handoff controls.",
  },
  {
    title: "Custom AI Platforms",
    value: "Build durable, business-specific infrastructure instead of stitching together generic tools.",
    technology: "Full-stack application engineering, secure architecture, and AI-native product components.",
  },
];

const engagementExamples = [
  {
    title: "Lead capture & follow-up",
    challenge: "Inquiries scattered across inboxes, forms and calls.",
    approach: "Map the intake and qualification steps, then route inquiries to the appropriate follow-up.",
  },
  {
    title: "Repeatable workflows",
    challenge: "Manual processes and inconsistent task handoffs.",
    approach: "Define lifecycle stages, triggers and exception handling before automating a workflow.",
  },
  {
    title: "Business reporting",
    challenge: "Operational information spread across disconnected tools.",
    approach: "Identify relevant inputs and reporting needs, then design a unified view around business decisions.",
  },
];

const bestFit = [
  "Local service businesses that want more qualified website inquiries and a stronger search presence",
  "Teams outgrowing spreadsheets or disconnected SaaS tools",
  "Companies pursuing measurable AI transformation and automation",
  "Businesses with repeatable workflows and KPI-driven decision cycles",
];

const notIdealFit = [
  "Businesses seeking instant ranking guarantees or generic, one-size-fits-all websites",
  "Tiny one-off automation requests without strategic business impact",
  "Teams without process ownership or operational maturity",
];

const processSteps = [
  { title: "Discovery & Strategy", description: "We map business priorities, workflow constraints, and measurable KPIs before architecture begins." },
  { title: "Architecture & Planning", description: "Design a custom solution blueprint with integrations, governance controls, and rollout sequencing." },
  { title: "Build & Deployment", description: "Engineer and deploy production-ready systems aligned to your operational environment." },
  { title: "Optimize & Scale", description: "Iterate based on data, expand proven workflows, and continuously improve system performance." },
];

export default function Page() {
  return (
    <>
      <ScrollDepthTracker />
      <SectionViewTracker />
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageFaqJsonLd) }}
      />
      <HeroSection />

      <SectionWrapper
        id="recent-builds"
        eyebrow="Recent Builds"
        title="Selected Client Website Work"
        description="Explore public examples of client website work across technology services, home services and e-commerce."
      >
        <PortfolioShowcase limit={4} compact />
      </SectionWrapper>

      <SectionWrapper
        id="segmentation"
        eyebrow="Where To Start"
        title="Three Ways To Grow With Ghost"
        description="Start with Ghost Growth for ongoing visibility and conversion improvements, Ghost Launch if you need a website, or Ghost Advisor for strategic guidance."
      >
        <div className="grid gap-5 lg:grid-cols-3">
          {stageSolutions.map((item) => (
            <article key={item.title} className="rounded-2xl border border-amber-300/25 bg-slate-950/70 p-6 shadow-[0_20px_70px_rgba(217,119,6,0.12)]">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-200">{item.audience}</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{item.description}</p>
              <TrackCTA
                href={item.href}
                event="homepage_stage_solution_click"
                section="segmentation"
                placement={item.audience}
                label={item.cta}
                className="mt-5 inline-flex rounded-xl border border-amber-300/35 px-4 py-2 text-sm font-semibold text-amber-100 transition hover:bg-amber-300/10"
              >
                {item.cta}
              </TrackCTA>
            </article>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper
        id="capabilities"
        eyebrow="Capabilities"
        title="Websites, Automation, And AI Under One Roof"
        description="We lead with the business outcome first, then build the digital system that makes it easier to get leads, serve customers, and operate."
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {capabilityCategories.map((item) => (
            <article key={item.title} className="rounded-2xl border border-white/15 bg-slate-950/60 p-6">
              <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              <p className="mt-3 text-sm text-slate-200">{item.value}</p>
              <p className="mt-3 text-sm text-slate-400"><span className="font-semibold text-amber-200">How we deliver:</span> {item.technology}</p>
            </article>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper
        id="founder"
        eyebrow="Founder"
        title="Built By Engineers. Designed For Operators."
      >
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
          <article className="rounded-2xl border border-white/15 bg-slate-950/65 p-7">
            <h3 className="text-2xl font-semibold text-white">Stephen Burch</h3>
            <p className="mt-2 text-sm uppercase tracking-[0.16em] text-amber-200">Senior Software Engineer / AI Architect</p>
            <p className="mt-4 text-slate-300">
              Founder of Ghost AI Solutions. Stephen has designed and shipped enterprise systems, custom platforms, and automation stacks for teams
              that need reliable infrastructure aligned to real operations.
            </p>
            <p className="mt-3 text-slate-300">
              Ghost operates as a mission-driven boutique consultancy: senior engineering, strategic collaboration, and fully custom builds that compound business value.
            </p>
          </article>
          <article className="rounded-2xl border border-amber-300/20 bg-amber-300/5 p-7">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-200">Authority Signals</p>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              <li>Enterprise systems architecture and integration experience</li>
              <li>Builder of custom AI platforms and operational automation systems</li>
              <li>Hands-on engineering leadership from strategy through deployment</li>
              <li>Boutique delivery model with direct founder involvement</li>
            </ul>
          </article>
        </div>
      </SectionWrapper>

      <SectionWrapper
        id="proof"
        eyebrow="Practical Applications"
        title="What We Help You Improve"
        description="Illustrative examples of the problems we help businesses solve. These are not client case studies or measured results."
      >
        <div className="grid gap-5 md:grid-cols-3">
          {engagementExamples.map((item) => (
            <article key={item.title} className="rounded-2xl border border-white/10 bg-slate-950/55 p-6 text-slate-200">
              <h3 className="text-lg font-semibold text-amber-200">{item.title}</h3>
              <p className="mt-4 text-sm"><span className="font-semibold text-white">Challenge:</span> {item.challenge}</p>
              <p className="mt-2 text-sm"><span className="font-semibold text-white">Approach:</span> {item.approach}</p>
            </article>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper
        id="fit"
        eyebrow="Qualification"
        title="Who We Work Best With"
        description="We are best aligned with businesses that want their website and systems to create trust, capture leads, and reduce manual work."
      >
        <div className="grid gap-5 md:grid-cols-2">
          <article className="rounded-2xl border border-emerald-300/20 bg-emerald-300/5 p-6">
            <h3 className="text-xl font-semibold text-white">Best Fit</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-200">
              {bestFit.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
          <article className="rounded-2xl border border-amber-300/20 bg-slate-950/55 p-6">
            <h3 className="text-xl font-semibold text-white">Not Ideal Fit</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              {notIdealFit.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </SectionWrapper>

      <SectionWrapper
        id="process"
        eyebrow="Process"
        title="A Structured Engagement Model For Custom Delivery"
      >
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((step, index) => (
            <article key={step.title} className="rounded-2xl border border-white/15 bg-slate-950/65 p-6">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-200">Step {index + 1}</p>
              <h3 className="mt-2 text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm text-slate-300">{step.description}</p>
            </article>
          ))}
        </div>
      </SectionWrapper>

      <SectionWrapper
        id="next-step"
        eyebrow="Next Step"
        title="Want A Clear Read On Your Website First?"
        description="Start with a free website audit. If there is a fit, we will map the right website, automation, or AI build path from there."
      >
        <div className="flex flex-wrap justify-center gap-4">
          <TrackCTA
            href="/start"
            event="homepage_start_audit"
            section="next_step"
            placement="primary"
            label="Get Free Website Audit"
            className="inline-flex rounded-xl bg-amber-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-amber-200"
          >
            Get Free Website Audit
          </TrackCTA>
          <Link
            href="/services"
            className="inline-flex rounded-xl border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-amber-300/60 hover:bg-amber-300/10"
          >
            Explore Solutions
          </Link>
        </div>
      </SectionWrapper>

      <CTASection />
    </>
  );
}
