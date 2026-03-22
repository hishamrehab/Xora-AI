import { Link } from "react-router-dom"

const PageProofSection = ({
  label = "Business Proof",
  title = "Measured Impact Across Teams",
  description = "Real operational gains from structured rollout and governance.",
  metrics = [],
  useCases = [],
  primaryAction = { to: "/contact", label: "Start rollout" },
  secondaryAction = { to: "/resources", label: "View assets" },
}) => {
  return (
    <section className="mt-14">
      <div className="text-center mb-8">
        <p className="caption text-p2">{label}</p>
        <h3 className="h3 uppercase italic font-black mb-4">{title}</h3>
        <p className="body-3 text-p4 max-w-3xl mx-auto">{description}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-8">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="rounded-2xl border-2 border-s3 bg-g7 p-6 text-center"
          >
            <p className="h5 text-p1 mb-2">{metric.value}</p>
            <p className="small-1 text-p4">{metric.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {useCases.map((item) => (
          <div key={item.title} className="rounded-3xl border-2 border-s3 bg-g7 p-8">
            <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">Use Case</p>
            <h4 className="h6 text-p5 mb-3">{item.title}</h4>
            <p className="body-3 text-p4">{item.description}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[2.5rem] border-2 border-p1 bg-g7 p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
        <div>
          <h4 className="h6 text-p5 mb-2">Take the next step</h4>
          <p className="body-3 text-p4">Move from exploration to delivery with a practical action plan.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link to={primaryAction.to} className="px-6 py-3 rounded-2xl bg-p1 text-s5 base-bold uppercase">
            {primaryAction.label}
          </Link>
          <Link to={secondaryAction.to} className="px-6 py-3 rounded-2xl border-2 border-p1 text-p1 base-bold uppercase">
            {secondaryAction.label}
          </Link>
        </div>
      </div>
    </section>
  )
}

export default PageProofSection
