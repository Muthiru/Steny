import PropTypes from 'prop-types';

const features = [
  [
    '01 New builds and ground-up construction',
    'Steny manages site clearing, foundation, structure, roofing, and finishes. Full build delivery under one licensed team.',
  ],
  [
    '02 Renovation and upgrades',
    'Structural and cosmetic renovations for residential and commercial properties. Scope stays managed with phased, quality-controlled execution.',
  ],
  [
    '03 Finishing and interior works',
    'Tiling, plastering, joinery, painting, and fit-out are managed to defined scope. Work is tracked against agreed timelines and approvals.',
  ],
  [
    '04 Procurement management',
    'Steny sources, approves, and controls delivery of project materials. Clients do not chase suppliers or delivery schedules.',
  ],
  [
    '05 Permits and compliance',
    'Submission workflows are managed with county and national authorities. Follow-up continues until approval is issued.',
  ],
  [
    '06 Supervision and reporting',
    'On-site supervision runs through every phase of execution. Weekly reports include cost reconciliation and photographic progress records.',
  ],
];

const SolutionSection = () => (
  <section id="services" className="py-24 section-tint">
    <div className="section-wrap">
      <div className="section-head reveal reveal-left transition-all duration-500 ease-out">
        <div>
          <p className="section-label">Core Offering</p>
          <h2 className="section-title">One team handling full construction scope</h2>
        </div>
        <p className="section-text">
          Steny does not split responsibility across disconnected vendors. As a licensed contractor, Steny executes
          construction directly and manages end-to-end delivery across Kenya.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {features.map(([title, desc], i) => (
          <article
            key={title}
            className={`surface-card p-6 reveal transition-all duration-500 ease-out ${i % 2 === 0 ? 'reveal-left' : 'reveal-right'} delay-${Math.min(i + 1, 4)}`}
          >
            <h3 className="mt-1 text-lg font-semibold text-gray-900">{title}</h3>
            <p className="mt-2 text-sm text-gray-600 leading-relaxed">{desc}</p>
          </article>
        ))}
      </div>

      <p className="mt-8 text-sm text-gray-600">All service lines are delivered countrywide across Kenya.</p>
    </div>
  </section>
);

SolutionSection.propTypes = {
  colors: PropTypes.shape({ navy: PropTypes.string, gold: PropTypes.string }),
};

export default SolutionSection;
