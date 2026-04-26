import {
  ClipboardCheck,
  DraftingCompass,
  HandCoins,
  Sofa,
} from 'lucide-react';

const services = [
  {
    title: 'Architectural Plans & Compliance',
    description:
      'We prepare build-ready plans, support approval workflows, and organize the documents needed so your project starts on a clear legal and technical footing.',
    icon: DraftingCompass,
  },
  {
    title: 'Save and Build',
    description:
      'We help you break the project into practical phases, align savings to real milestones, and release funds with more control instead of rushing into one large build cost.',
    icon: HandCoins,
  },
  {
    title: 'Interior Design',
    description:
      'We shape interiors around how the space will actually be used, balancing finish choices, layout flow, and a look that feels complete rather than improvised.',
    icon: Sofa,
  },
  {
    title: 'Project Management',
    description:
      'We coordinate the moving parts on site, track progress against the agreed scope, and keep decisions visible so the project stays accountable from phase to phase.',
    icon: ClipboardCheck,
  },
];

const ServicesSection = () => (
  <section id="services-page" className="py-24 bg-white">
    <div className="section-wrap">
      <div className="services-page-head reveal reveal-up transition-all duration-500 ease-out">
        <h1 className="services-page-title">What We Offer</h1>
      </div>

      <div className="services-page-grid">
        {services.map(({ title, description, icon: Icon }, idx) => (
          <article
            key={title}
            className={`services-page-card floating-card reveal reveal-step transition-all duration-500 ease-out delay-${Math.min(idx + 1, 4)}`}
          >
            <span className="services-page-icon">
              <Icon size={24} strokeWidth={2.2} />
            </span>
            <h2>{title}</h2>
            <p>{description}</p>
          </article>
        ))}
      </div>

      <div className="services-page-band reveal reveal-zoom transition-all duration-500 ease-out">
        <p>To know about our services</p>
        <a
          href="https://wa.me/254140354543?text=I%20want%20to%20know%20more%20about%20your%20services"
          target="_blank"
          rel="noopener noreferrer"
          className="services-page-band-btn"
        >
          Book a Call
        </a>
      </div>
    </div>
  </section>
);

export default ServicesSection;
