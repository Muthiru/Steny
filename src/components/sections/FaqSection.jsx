import { useState } from 'react';
import PropTypes from 'prop-types';
import { ChevronDownIcon } from '@radix-ui/react-icons';

const faqs = [
  [
    'Who is Steny Realtors?',
    'Steny Realtors is a construction partner that supports clients with planning, phased building, interior design, project coordination, and site supervision from early decisions to project completion.',
  ],
  [
    'What exactly is the Save and Build program?',
    'Save and Build is Steny’s phased construction approach. Instead of rushing the whole project at once, we help you define the plan, structure the budget, save in phases, and release funds against clear milestones.',
  ],
  [
    'Who can join Save and Build?',
    'The program is suited to clients who want to build in a more controlled way, whether they are starting from scratch, improving an existing property, or planning a phased residential or commercial project.',
  ],
  [
    'Can I join Save and Build if I do not have all the money at once?',
    'Yes. That is one of the main reasons the program exists. Steny helps you break the work into manageable phases so savings and construction decisions stay aligned.',
  ],
  [
    'Does Steny help with architectural plans and approvals?',
    'Yes. Steny supports architectural planning and helps organize the approval and compliance process before site work begins, so projects start on clearer technical and legal ground.',
  ],
  [
    'Can Steny take over a project that has already started?',
    'In many cases, yes. We first review the current stage, the existing work quality, and the documents available, then advise whether the project can continue under a structured plan.',
  ],
  [
    'Do you work with clients in the diaspora?',
    'Yes. Steny works with local and diaspora clients by keeping decisions visible, sharing updates consistently, and coordinating project progress even when the client is not physically on site.',
  ],
  [
    'How do I know what is happening on site if I am away?',
    'We keep progress visible through coordinated reporting, milestone tracking, and clear communication around site activity, contractor coordination, and the next decisions required.',
  ],
  [
    'What kinds of projects does Steny handle?',
    'Steny supports architectural planning, phased residential or commercial builds, finishing works, interior design, and project management for clients who want a more structured delivery process.',
  ],
  [
    'How do I get started with Steny?',
    'The first step is to book a call, schedule a meeting through Calendly, or request a project assessment. From there, we review your goals, understand the site or property context, and define the most practical next phase.',
  ],
];

const FaqSection = () => {
  const [openItems, setOpenItems] = useState(() => new Set([0]));

  const toggleItem = (index) => {
    setOpenItems((current) => {
      const next = new Set(current);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <section className="py-24" id="faq">
      <div className="section-wrap max-w-4xl">
        <div className="faq-page-head">
          <h2 className="faq-page-title">Faqs</h2>
        </div>

        <div className="faq-page-stack">
          {faqs.map(([q, a], i) => {
            const isOpen = openItems.has(i);
            return (
              <article
                key={q}
                className={`faq-page-item ${isOpen ? 'open' : ''}`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(i)}
                  className="faq-page-trigger"
                  aria-expanded={isOpen}
                >
                  <span>{q}</span>
                  <span className={`faq-page-icon ${isOpen ? 'open' : ''}`}>
                    <ChevronDownIcon width={18} height={18} />
                  </span>
                </button>
                {isOpen && (
                  <div className="faq-page-answer open">
                    <p>{a}</p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

FaqSection.propTypes = {
  colors: PropTypes.shape({ navy: PropTypes.string, gold: PropTypes.string }),
};

export default FaqSection;
