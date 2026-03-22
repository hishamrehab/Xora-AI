import { Link } from "react-router-dom"

const PageEnhancementSections = ({
  sectionLabel = "Execution Framework",
  sectionTitle = "From Strategy to Delivery",
  sectionDescription = "A practical structure to plan, launch, and scale enterprise initiatives.",
  priorities = [],
  roadmap = [],
  actions = [],
}) => {
  return (
    <section className="mt-14">
      <div className="text-center mb-10">
        <p className="caption text-p2">{sectionLabel}</p>
        <h3 className="h3 uppercase italic font-black mb-4">{sectionTitle}</h3>
        <p className="body-3 text-p4 max-w-3xl mx-auto">{sectionDescription}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
        {priorities.map((item, index) => (
          <div
            key={`${item.title}-${index}`}
            className="rounded-3xl border-2 border-s3 bg-g7 p-8 hover:border-p1 transition-all"
          >
            <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">
              Priority 0{index + 1}
            </p>
            <h4 className="h6 text-p5 mb-3">{item.title}</h4>
            <p className="body-3 text-p4">{item.description}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[2.5rem] border-2 border-s3 bg-s2/30 p-8 md:p-12 mb-10">
        <h4 className="h5 uppercase italic font-black mb-6">Implementation Roadmap</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {roadmap.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className="rounded-2xl border border-s3 bg-s1/60 p-6"
            >
              <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-2">
                Phase {index + 1}
              </p>
              <h5 className="base-bold text-p5 mb-2">{item.title}</h5>
              <p className="small-1 text-p4">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {actions.map((action, index) => (
          <Link
            key={`${action.title}-${index}`}
            to={action.to}
            className="rounded-3xl border-2 border-s3 bg-g7 p-7 hover:border-p1 transition-all"
          >
            <p className="small-2 text-p3 uppercase tracking-[0.2em] mb-3">
              Next Step
            </p>
            <h5 className="h6 text-p5 mb-3">{action.title}</h5>
            <p className="body-3 text-p4">{action.description}</p>
          </Link>
        ))}
      </div>
    </section>
  )
}

export default PageEnhancementSections
