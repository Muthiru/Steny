import { CheckIcon } from '@radix-ui/react-icons';
import saveAndBuildBg from '../../../photos/save-and-build.jpg';
import ComplianceSection from './ComplianceSection';

const budgetGuide = {
  title: 'How To Create A Budget For Building Your House?',
  body: 'A reliable building budget starts with the plan. During planning, Steny helps define your scope, map milestones, structure the budget, and align approvals before execution begins.',
};

const processGuideSteps = [
  {
    number: '1',
    title: 'Plan',
    intro: 'Turn your idea into a clear action plan, one step at a time.',
    bullets: [
      'Define the project scope and design direction.',
      'Prepare the budget and milestone plan.',
      'Confirm approvals before work begins.',
    ],
  },
  {
    number: '2',
    title: 'Save',
    intro: 'Save steadily and prepare for each phase with confidence.',
    bullets: [
      'Set monthly contributions based on your budget.',
      'Schedule deposits or transfers for each phase.',
      'Release funds only when the next milestone is ready.',
    ],
  },
  {
    number: '3',
    title: 'Build',
    intro: 'Build in phases with clear supervision and visible progress.',
    bullets: [
      'Start work when the planned funds are in place.',
      'Track progress against the approved milestones.',
      'Move forward step by step until completion.',
    ],
  },
];

const SaveBuildSection = () => (
  <section id="pricing" className="py-24 bg-white">
    <div className="section-wrap">
      <div
        className="hero-showcase save-build-showcase reveal reveal-up transition-all duration-500 ease-out"
        style={{ backgroundImage: `url(${saveAndBuildBg})` }}
      >
        <div className="hero-overlay save-build-overlay" />
        <div className="hero-content save-build-content">
          <h2 className="hero-title save-build-title">Save and Build</h2>
          <p className="hero-copy save-build-copy">
            How much does it cost to build a house? The answer depends mostly on your budget. Steny guides you through a
            practical step-by-step Save and Build program that helps you fund and deliver your project with confidence.
          </p>
        </div>
      </div>

      <section className="save-build-intro reveal reveal-up transition-all duration-500 ease-out">
        <div className="save-build-intro-card">
          <h3>{budgetGuide.title}</h3>
          <p>{budgetGuide.body}</p>
        </div>
      </section>

      <section className="save-build-guide">
        <div className="save-build-guide-copy reveal reveal-left transition-all duration-500 ease-out">
          <p className="save-build-guide-kicker">Step By Step Guide</p>
          <h3>How to Save and Build with Steny</h3>
          <p>
            Our Save and Build approach keeps the process simple: define the plan, set the budget, save in phases,
            and build against clear milestones.
          </p>
        </div>

        <div className="save-build-guide-grid">
          {processGuideSteps.map((step, idx) => (
            <article
              key={step.title}
              className={`save-build-step-card floating-card reveal reveal-step transition-all duration-500 ease-out delay-${Math.min(idx + 1, 4)}`}
            >
              <span className="save-build-step-number">{step.number}</span>
              <h4>{step.title}</h4>
              <p>{step.intro}</p>
              <ul>
                {step.bullets.map((bullet) => (
                  <li key={bullet}>
                    <CheckIcon width={14} height={14} />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <ComplianceSection variant="embedded" />
    </div>
  </section>
);

export default SaveBuildSection;
