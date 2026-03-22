import { Link, useParams } from "react-router-dom"
import {
  enterprisePages,
  getEnterprisePageBySlug,
} from "../constants/enterprisePages"
import PageEnhancementSections from "../components/PageEnhancementSections"
import PageProofSection from "../components/PageProofSection"

const EnterprisePage = () => {
  const { slug } = useParams()
  const page = getEnterprisePageBySlug(slug)

  if (!page) {
    return (
      <section className="pt-40 pb-20 min-h-screen bg-s1">
        <div className="container text-center">
          <h1 className="h3 mb-6 text-p4 uppercase">Enterprise page not found</h1>
          <p className="body-2 text-p4 mb-8">
            The requested enterprise page does not exist.
          </p>
          <Link to="/enterprise" className="base-bold text-p1">
            Back to Enterprise Hub
          </Link>
        </div>
      </section>
    )
  }

  const pageIndex = enterprisePages.findIndex((item) => item.slug === slug)
  const nextPage = enterprisePages[(pageIndex + 1) % enterprisePages.length]

  return (
    <section className="relative pt-40 pb-20 min-h-screen bg-s1">
      <div className="pointer-events-none absolute inset-0 bg-[url('/images/bg-outlines.svg')] bg-cover opacity-10" />
      <div className="container relative z-2">
        <p className="caption text-p2">{page.category}</p>
        <h1 className="h1 mb-6 text-p4 uppercase max-lg:h2 max-md:text-5xl max-md:leading-12">
          {page.title}
        </h1>
        <p className="body-2 text-p4 max-w-3xl mb-12 leading-relaxed">{page.description}</p>

        <div className="grid lg:grid-cols-3 gap-6 mb-10">
          <div className="group border-2 border-s3 rounded-3xl p-8 bg-g7 hover:border-p1 transition-all duration-500">
            <p className="small-2 text-p3 mb-3 tracking-[0.2em] uppercase">Business Impact</p>
            <h2 className="h6 mb-4 text-p5">Operational Efficiency</h2>
            <p className="body-3 text-p4">
              Reduce manual operations with workflow automation and live insights
              tuned for large enterprise teams.
            </p>
          </div>
          <div className="group border-2 border-s3 rounded-3xl p-8 bg-g7 hover:border-p1 transition-all duration-500">
            <p className="small-2 text-p3 mb-3 tracking-[0.2em] uppercase">Platform Strength</p>
            <h2 className="h6 mb-4 text-p5">Secure By Design</h2>
            <p className="body-3 text-p4">
              Policy-aware controls, role-based access, and enterprise-grade
              reliability across mission-critical workloads.
            </p>
          </div>
          <div className="group border-2 border-s3 rounded-3xl p-8 bg-g7 hover:border-p1 transition-all duration-500">
            <p className="small-2 text-p3 mb-3 tracking-[0.2em] uppercase">Scale</p>
            <h2 className="h6 mb-4 text-p5">Global Rollout Ready</h2>
            <p className="body-3 text-p4">
              Standardized implementations for multi-region adoption with
              performance and compliance maintained end-to-end.
            </p>
          </div>
        </div>

        <div className="border-2 border-s3 rounded-3xl p-8 bg-g7 mb-10">
          <h3 className="h6 mb-4 text-p5 uppercase">Implementation Snapshot</h3>
          <p className="body-3 text-p4 max-w-4xl">
            This page follows the same design tokens as the home experience:
            reusable typography classes, gradient surfaces, rounded enterprise cards,
            and route-safe navigation so it stays consistent in your system.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="border-2 border-s3 rounded-3xl p-8 bg-g7">
            <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">KPI Target</p>
            <h3 className="h6 text-p5 mb-3">+18% Team Productivity</h3>
            <p className="body-3 text-p4">Drive measurable gains through workflow standardization and process automation.</p>
          </div>
          <div className="border-2 border-s3 rounded-3xl p-8 bg-g7">
            <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">KPI Target</p>
            <h3 className="h6 text-p5 mb-3">-22% Manual Operations</h3>
            <p className="body-3 text-p4">Reduce repetitive tasks and free teams for strategic, high-value initiatives.</p>
          </div>
          <div className="border-2 border-s3 rounded-3xl p-8 bg-g7">
            <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">KPI Target</p>
            <h3 className="h6 text-p5 mb-3">+30% Delivery Speed</h3>
            <p className="body-3 text-p4">Accelerate cross-functional execution with shared metrics and governance controls.</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <Link to="/enterprise" className="base-bold text-p1 uppercase">
            Back to enterprise hub
          </Link>
          <Link to={`/enterprise/${nextPage.slug}`} className="base-bold text-p2 uppercase">
            Next: {nextPage.title}
          </Link>
          <Link to="/contact" className="base-bold text-p3 uppercase">
            Request implementation support
          </Link>
        </div>

        <PageEnhancementSections
          sectionLabel="Module Delivery Plan"
          sectionTitle={`${page.title} Operational Blueprint`}
          sectionDescription="Translate this module from concept into measurable operational impact."
          priorities={[
            { title: "Process Standardization", description: "Document target workflows and assign clear ownership." },
            { title: "Control Integration", description: "Apply governance, security, and audit requirements from day one." },
            { title: "Outcome Measurement", description: "Track adoption, cycle-time, and business impact with shared KPIs." },
          ]}
          roadmap={[
            { title: "Design Phase", description: "Define workflows, data dependencies, and policy constraints." },
            { title: "Activation Phase", description: "Launch with guided onboarding and role-based enablement." },
            { title: "Optimization Phase", description: "Refine with real usage insights and performance feedback loops." },
          ]}
          actions={[
            { to: `/enterprise/${nextPage.slug}`, title: "Continue Module Journey", description: `Move next into ${nextPage.title} and extend your roadmap.` },
            { to: "/dashboard", title: "Track Live Metrics", description: "Monitor this module's outcomes inside the command center." },
            { to: "/contact", title: "Get Expert Validation", description: "Review architecture and rollout strategy with specialists." },
          ]}
        />

        <PageProofSection
          label="Module Effectiveness"
          title={`${page.title}: Operational Results`}
          description="This module is designed to produce measurable improvements in execution quality and speed."
          metrics={[
            { value: "+18%", label: "Productivity improvement target" },
            { value: "-22%", label: "Manual effort reduction target" },
            { value: "+30%", label: "Delivery speed target" },
            { value: "99.9%", label: "Operational reliability goal" },
          ]}
          useCases={[
            { title: "Department Implementation", description: "Deploy this module with role-based workflows and governance checkpoints." },
            { title: "Cross-Functional Visibility", description: "Connect module KPIs into shared dashboards for aligned decision-making." },
          ]}
          primaryAction={{ to: `/enterprise/${nextPage.slug}`, label: `Open ${nextPage.title}` }}
          secondaryAction={{ to: "/dashboard", label: "Monitor outcomes" }}
        />
      </div>
    </section>
  )
}

export default EnterprisePage
