import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { enterprisePages } from "../constants/enterprisePages"
import PageEnhancementSections from "../components/PageEnhancementSections"
import PageProofSection from "../components/PageProofSection"

const EnterpriseHub = () => {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("All")

  const categories = useMemo(
    () => ["All", ...new Set(enterprisePages.map((page) => page.category))],
    [],
  )

  const filteredPages = useMemo(() => {
    return enterprisePages.filter((page) => {
      const categoryMatches =
        categoryFilter === "All" || page.category === categoryFilter
      const searchMatches =
        page.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        page.description.toLowerCase().includes(searchQuery.toLowerCase())

      return categoryMatches && searchMatches
    })
  }, [categoryFilter, searchQuery])

  return (
    <section className="relative pt-40 pb-20 min-h-screen bg-s1">
      <div className="pointer-events-none absolute inset-0 bg-[url('/images/bg-outlines.svg')] bg-cover opacity-10" />
      <div className="container">
        <div className="text-center mb-16 relative z-2">
          <p className="caption text-p2">Enterprise SaaS Platform</p>
          <h1 className="h1 mb-6 text-p4 uppercase max-lg:h2 max-md:text-5xl max-md:leading-12">
            30 Enterprise Solution Pages
          </h1>
          <p className="body-2 text-p4 max-w-3xl mx-auto">
            A complete enterprise app structure with readable naming, reusable
            templates, and route-driven content.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-4 mb-10 relative z-2">
          <input
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search enterprise pages..."
            className="lg:col-span-3 w-full p-5 rounded-2xl border-2 border-s3 bg-s2/40 text-p5 outline-none focus:border-p1"
          />
          <select
            value={categoryFilter}
            onChange={(event) => setCategoryFilter(event.target.value)}
            className="w-full p-5 rounded-2xl border-2 border-s3 bg-s2/40 text-p5 outline-none focus:border-p1"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 relative z-2">
          {filteredPages.map((page) => (
            <Link
              key={page.id}
              to={`/enterprise/${page.slug}`}
              className="group border-2 border-s3 rounded-3xl p-8 bg-g7 hover:border-p1 transition-all duration-500 hover:-translate-y-1"
            >
              <p className="small-2 text-p3 mb-3 tracking-[0.2em] uppercase">
                {page.category}
              </p>
              <h2 className="h6 mb-4 text-p5 group-hover:text-p1 transition-colors">
                {page.title}
              </h2>
              <p className="body-3 text-p4 mb-6">{page.description}</p>
              <span className="base-bold text-p1 uppercase">Open page</span>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 relative z-2">
          <Link to="/dashboard" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
            <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Navigator</p>
            <h3 className="h6 text-p5 mb-3">Open Command Center</h3>
            <p className="body-3 text-p4">See performance metrics and operational activity across enterprise workloads.</p>
          </Link>
          <Link to="/resources" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
            <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Navigator</p>
            <h3 className="h6 text-p5 mb-3">Implementation Resources</h3>
            <p className="body-3 text-p4">Use docs and playbooks to turn these pages into a practical delivery roadmap.</p>
          </Link>
          <Link to="/contact" className="p-8 rounded-3xl border-2 border-s3 bg-g7 hover:border-p1 transition-all">
            <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Navigator</p>
            <h3 className="h6 text-p5 mb-3">Plan Your Rollout</h3>
            <p className="body-3 text-p4">Connect with the team to align modules, priorities, and phased adoption.</p>
          </Link>
        </div>

        {!filteredPages.length && (
          <div className="relative z-2 border-2 border-s3 rounded-3xl p-10 bg-g7 text-center mt-6">
            <h3 className="h6 text-p5 mb-3">No matching pages</h3>
            <p className="body-3 text-p4 mb-5">
              Try a different keyword or category filter.
            </p>
            <button
              onClick={() => {
                setSearchQuery("")
                setCategoryFilter("All")
              }}
              className="base-bold text-p1 uppercase"
            >
              Reset filters
            </button>
          </div>
        )}

        <PageEnhancementSections
          sectionLabel="Portfolio Navigation"
          sectionTitle="Design Your Enterprise Rollout"
          sectionDescription="Use this hub as a planning surface for phased delivery across departments."
          priorities={[
            { title: "Domain Prioritization", description: "Rank modules by business impact and organizational readiness." },
            { title: "Dependency Mapping", description: "Identify data, team, and governance dependencies before launch." },
            { title: "Adoption Planning", description: "Sequence releases with enablement and stakeholder alignment." },
          ]}
          roadmap={[
            { title: "Scope", description: "Pick phase-one modules and define expected business outcomes." },
            { title: "Pilot", description: "Launch controlled deployments and collect performance signals." },
            { title: "Expand", description: "Scale successful patterns to additional functions and regions." },
          ]}
          actions={[
            { to: "/pricing", title: "Align Scope to Plan", description: "Match module breadth with your pricing strategy." },
            { to: "/resources", title: "Use Implementation Guides", description: "Accelerate rollout with practical templates and docs." },
            { to: "/contact", title: "Get Rollout Support", description: "Build a phased implementation plan with advisory help." },
          ]}
        />

        <PageProofSection
          label="Portfolio Maturity"
          title="Enterprise Hub as a Delivery Engine"
          description="This hub organizes capabilities into a clear, navigable system for practical execution."
          metrics={[
            { value: "30", label: "Domain-specific pages" },
            { value: "8", label: "Business categories" },
            { value: "100%", label: "Route-connected modules" },
            { value: "3x", label: "Faster planning cycles" },
          ]}
          useCases={[
            { title: "Department Rollout Planning", description: "Coordinate releases across leadership, operations, and security workstreams." },
            { title: "Capability Gap Analysis", description: "Quickly identify missing workflows and prioritize next implementation waves." },
          ]}
          primaryAction={{ to: "/dashboard", label: "Track rollout progress" }}
          secondaryAction={{ to: "/contact", label: "Request rollout advisory" }}
        />
      </div>
    </section>
  )
}

export default EnterpriseHub
