/**
 * Client project case study: CCIC Singapore marine survey platform (owner brief, 27 Nov 2026).
 *
 * Copy comes from "CCIC Singapore Marine Survey - Barrana.ai Web Developer Brief" (pages 3-5), which is based on
 * the supplied three-page case study PDF (also offered as the download). The owner confirmed a real, authenticated
 * project and the use of the client's name. The four numbers are platform scope, not measured results. Do not add
 * savings, ROI, prices, durations, technologies, quotes, ratings, certifications or a CCIC logo without approved
 * evidence, and do not describe CCIC as a Toronto client.
 */
import { ArrowRight, Download, ShieldCheck } from "lucide-react";
import { Link } from "wouter";
import SEOHead from "@/components/SEOHead";
import BreadcrumbNav from "@/components/linking/BreadcrumbNav";
import JsonLd from "@/components/JsonLd";
import { trackEvent } from "@/lib/analytics";
import { ORG_REF, SITE_URL } from "@/lib/schema";

const PATH = "/case-studies/ccic-singapore-marine-survey";
const PAGE_URL = `${SITE_URL}${PATH}`;
const TITLE = "CCIC Singapore Marine Survey Case Study | Barrana.ai";
const DESCRIPTION =
  "See how Barrana.ai built CCIC Singapore a marine survey platform connecting assignments, measurements, calculations, report approval and billing.";
const H1 = "From Vessel Assignment to Certified Survey Report";
const SHARE_IMAGE = `${SITE_URL}/og/ccic-singapore-marine-survey.png`;
const PDF_HREF = "/downloads/ccic-singapore-marine-survey-case-study.pdf";
const PDF_SIZE = "518 KB";
// First publication. Change MODIFIED (and the visible date) only when the content changes.
const PUBLISHED = "2026-11-27";
const MODIFIED = "2026-11-27";
const PUBLISHED_LABEL = "27 November 2026";

const facts = [
  { label: "Client", value: "CCIC Singapore" },
  { label: "Sector", value: "Marine survey and inspection" },
  { label: "Solution", value: "Custom operational platform" },
];

const lifecycle = [
  { title: "Client instruction", body: "The process starts with the client's survey instructions." },
  { title: "Job creation", body: "A central job record carries the work through the platform." },
  { title: "Surveyor assignment", body: "Surveyors are assigned, with warnings for scheduling conflicts." },
  { title: "Field measurement", body: "Measurements are recorded in a guided, structured process." },
  { title: "Automated calculation", body: "Encoded quantity calculation rules are applied to survey data." },
  { title: "Evidence and documents", body: "Field evidence and supporting documents remain with the job." },
  { title: "Management approval", body: "A manager reviews, approves, signs and stamps the report pack." },
  { title: "Delivery and billing", body: "Clients receive the released documents; billing follows the job record." },
];

const outcomes = [
  {
    title: "Shared data across the workflow.",
    body: "Field measurements feed reports, certificates, time logs and invoices, reducing the need to re-enter the same information.",
  },
  { title: "Consistent calculation methods.", body: "The platform applies the same encoded rules across tanks, fuel grades and surveys." },
  {
    title: "Coordinated deployment.",
    body: "Scheduling, assignment notifications and overlap warnings support surveyor coordination as vessel schedules change.",
  },
  { title: "Controlled report release.", body: "Management review and approval remain part of the process before documents reach clients." },
  { title: "Traceable evidence.", body: "Time logs, samples, seal numbers and signatures remain linked to the survey record." },
  {
    title: "Connected administration.",
    body: "Pricing, quotations, invoices and surveyor compensation use information from the same job record.",
  },
];

const scope = [
  { value: "8", label: "stages, one job record" },
  { value: "12", label: "standardised documents" },
  { value: "2", label: "measurement methods" },
  { value: "4", label: "fuel parcels per survey" },
];

const questions = [
  {
    q: "What did Barrana.ai build for CCIC Singapore?",
    a: "Barrana.ai built a marine survey management platform that connects client instructions, surveyor assignment, field measurements, quantity calculations, report approval, document delivery and billing through one central job record.",
  },
  {
    q: "Which measurement methods does the platform support?",
    a: "The platform supports conventional tank gauging and Mass Flow Meter (MFM) delivery verification. It applies encoded petroleum quantity calculation rules across tanks and fuel grades.",
  },
  {
    q: "Does automation release survey reports without human approval?",
    a: "No. The platform assembles the report pack, and a manager reviews, approves, signs and stamps it before release to the client.",
  },
  {
    q: "How does the platform keep survey evidence traceable?",
    a: "Time logs, samples, seal numbers and signatures are attached to the job record, keeping the supporting field evidence connected to the survey and its documents.",
  },
  {
    q: "Can Barrana.ai design a platform for a different operational workflow?",
    a: "Barrana.ai builds operational platforms for work that depends on accuracy, traceability and controlled execution. Describe your workflow so the team can assess the requirements and propose an appropriate scope.",
  },
];

const related = [
  { label: "Custom platforms and full-stack services", href: "/services/full-stack" },
  { label: "Human-in-the-loop AI: where people approve", href: "/human-in-the-loop-ai" },
  { label: "All Case Studies", href: "/case-studies" },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "Article",
  "@id": `${PAGE_URL}#article`,
  headline: H1,
  description: "A marine survey platform for CCIC Singapore, from assignment to report approval and billing.",
  inLanguage: "en",
  mainEntityOfPage: { "@type": "WebPage", "@id": PAGE_URL },
  url: PAGE_URL,
  image: SHARE_IMAGE,
  datePublished: PUBLISHED,
  dateModified: MODIFIED,
  author: ORG_REF,
  publisher: ORG_REF,
};

const ccicEvent = (placement: "hero" | "footer") => () =>
  trackEvent("case_study_cta_click", { case_study: "ccic_singapore", placement });
const trackPdf = () => trackEvent("case_study_pdf_download", { case_study: "ccic_singapore" });

const h2 = "text-2xl lg:text-3xl font-extrabold text-gray-900 mb-4";
const body = "text-slate-700 leading-relaxed";
const textLink = "font-semibold text-[#283891] underline underline-offset-2";

export default function CcicSingaporeMarineSurvey() {
  return (
    <div className="min-h-screen bg-white">
      <SEOHead
        title={TITLE}
        description={DESCRIPTION}
        type="article"
        image={SHARE_IMAGE}
        imageAlt="CCIC Singapore Marine Survey Platform: Barrana.ai client project case study"
      />
      <JsonLd data={schema} />

      {/* 01 Hero + client facts + contact / PDF links */}
      <section className="pt-24 pb-14 lg:pt-28" style={{ backgroundColor: "#F7F8FB" }}>
        <div className="container">
          <BreadcrumbNav
            items={[
              { label: "Home", href: "/" },
              { label: "Case Studies", href: "/case-studies" },
              { label: "CCIC Singapore" },
            ]}
          />
          <div className="max-w-3xl">
            <p className="inline-flex max-w-full items-start gap-2 rounded-lg bg-[#E8F5EE] px-3 py-1.5 font-mono text-[11px] font-semibold uppercase leading-5 tracking-[0.12em] text-[#166534]">
              <ShieldCheck size={14} className="mt-[3px] shrink-0" aria-hidden="true" />
              <span>Client project | Marine survey and inspection | Singapore</span>
            </p>
            <h1 className="mt-5 text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">{H1}</h1>
            <p className="text-lg text-gray-700 leading-relaxed">
              Barrana.ai built CCIC Singapore a marine survey platform that connects surveyor assignment, field measurements,
              quantity calculations, management approval, client reporting and invoicing through one central job record.
            </p>
            <p className="mt-4 text-sm text-slate-600">
              By Barrana.ai · Published <time dateTime={PUBLISHED}>{PUBLISHED_LABEL}</time>
            </p>
            <dl className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="text-xs font-bold uppercase tracking-[0.08em] text-slate-600">{f.label}</dt>
                  <dd className="mt-1 font-semibold text-gray-900">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/contact" className="btn-accent" onClick={ccicEvent("hero")}>
                Discuss Your Requirements <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a
                href={PDF_HREF}
                type="application/pdf"
                className="inline-flex items-center gap-2 font-semibold text-[#283891] underline underline-offset-4"
                onClick={trackPdf}
              >
                <Download size={16} aria-hidden="true" />
                Download the Case Study (PDF, 3 pages, {PDF_SIZE})
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 02 Client + challenge + delivered solution */}
      <section className="py-14">
        <div className="container max-w-3xl">
          <h2 className={h2}>About the client</h2>
          <p className={body}>
            CCIC Singapore performs marine surveys that certify how much fuel has been delivered to a vessel. Accurate quantities and
            traceable field evidence are central to this work, because the resulting certificates support commercial decisions between
            the parties involved.
          </p>

          <h2 className={`${h2} mt-12`}>The operational challenge</h2>
          <p className={body}>
            Survey operations depended on manual coordination and repeated paperwork. Vessel arrival times changed, assignments
            overlapped and work took place at irregular hours. Meanwhile, the same survey information had to be entered into reports,
            certificates, time logs and invoices.
          </p>
          <p className={`${body} mt-4`}>
            Fuel quantity calculations added another layer of complexity. Temperature, density and volume corrections required careful
            handling, and manual calculations created the possibility of differences between surveyors.
          </p>

          <h2 className={`${h2} mt-12`}>One platform built around the survey</h2>
          <p className={body}>
            Barrana.ai designed and delivered a platform in which each stage of a survey contributes to the same central job record. Jobs
            begin with client instructions. Surveyors are assigned with conflict warnings, then capture field measurements in a guided,
            structured process on board.
          </p>
          <p className={`${body} mt-4`}>
            The platform applies encoded petroleum quantity calculation rules across tanks and fuel grades, supporting conventional tank
            gauging and Mass Flow Meter (MFM) delivery verification. Field evidence remains associated with the job as the report pack is
            assembled.
          </p>
          <p className={`${body} mt-4`}>
            Before release, a manager reviews, approves, signs and stamps the report pack. Clients receive their documents through a
            secure portal, and billing uses information from the same job record.
          </p>
        </div>
      </section>

      {/* 03 Eight-stage workflow + outcomes + scope */}
      <section className="py-14" style={{ backgroundColor: "#F7F8FB" }}>
        <div className="container max-w-6xl">
          <h2 className={h2}>The eight-stage survey lifecycle</h2>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {lifecycle.map((stage, i) => (
              <li key={stage.title} className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="font-mono text-sm font-bold text-[#7E0F4A]" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 font-bold text-gray-900">{stage.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-700">{stage.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-14">
        <div className="container max-w-3xl">
          <h2 className={h2}>What changed for CCIC Singapore</h2>
          <ul className="space-y-4">
            {outcomes.map((item) => (
              <li key={item.title} className={body}>
                <strong className="text-gray-900">{item.title}</strong> {item.body}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-14" style={{ backgroundColor: "#F7F8FB" }}>
        <div className="container max-w-5xl">
          <h2 className={h2}>Platform scope</h2>
          <ul className="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 lg:grid-cols-4">
            {scope.map((item) => (
              <li key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5">
                <span className="block text-4xl font-extrabold text-[#283891]">{item.value}</span>
                <span className="mt-1 block text-sm font-semibold text-slate-700">{item.label}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 max-w-3xl text-sm leading-6 text-slate-600">
            These figures describe the platform's scope. The outcomes above are qualitative; this case study does not report measured time
            or financial savings.
          </p>
        </div>
      </section>

      {/* 04 FAQs + contact CTA + related pages */}
      <section className="py-14">
        <div className="container max-w-3xl">
          <h2 className={h2}>Questions about the project</h2>
          <div className="space-y-4">
            {questions.map((item) => (
              <div key={item.q} className="rounded-xl border border-slate-200 p-5">
                <h3 className="font-bold text-gray-900">{item.q}</h3>
                <p className="mt-2 text-slate-700 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16" style={{ backgroundColor: "#283891" }}>
        <div className="container max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Bring your operational workflow to Barrana.ai</h2>
          <p className="text-blue-100 mb-8 leading-relaxed">
            If your team is coordinating assignments, re-entering field data or assembling reports and invoices manually, start with a
            conversation about that workflow. Barrana.ai can help map the process and identify where automation and human approval
            should fit.
          </p>
          <Link href="/contact" className="btn-accent" onClick={ccicEvent("footer")}>
            Discuss Your Requirements <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <p className="mt-3 text-sm text-blue-100">Book a free 15-minute introductory session or describe your workflow.</p>
          <p className="mt-6">
            <Link href="/automation-planner" className="font-semibold text-white underline underline-offset-4">
              Explore the Automation Planner
            </Link>
          </p>
        </div>
      </section>

      <section className="py-12">
        <div className="container max-w-3xl">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Related pages</h2>
          <ul className="space-y-2">
            {related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className={textLink}>
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
