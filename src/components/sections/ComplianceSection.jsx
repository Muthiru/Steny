import PropTypes from 'prop-types';
import { CheckIcon } from '@radix-ui/react-icons';

const legalItems = [
  'Steny Realtors Limited — Reg. No. PVT-PJUPPYR',
  'NCA certification — legally qualified contractor status in Kenya',
  'Individual trust accounts — each client saves separately',
  'Trustee Act (Cap 167) — client funds are held on trust and protected from company creditors',
  'Written scope approvals — no phase proceeds without client sign-off',
];

const financialItems = [
  'Line-item spend visibility — every cost is recorded and reported',
  'Phase-by-phase written approval — no spending happens without client authorization',
  'Milestone-based release logic — funds move against verified progress',
  'Withdrawal protection — unspent contributions can be withdrawn with 30 days’ notice',
  'Continuity protection — if operations stop, trust-held client funds remain protected and returnable',
  
];

const ComplianceSection = ({ variant }) => {
  if (variant === 'embedded') {
    return (
      <section id="compliance" className="save-build-compliance">
        <div className="save-build-compliance-head reveal reveal-up transition-all duration-500 ease-out">
          <p className="save-build-guide-kicker">Compliance & Governance</p>
          
        </div>

        <div className="save-build-compliance-grid">
          <article className="save-build-compliance-card reveal reveal-left transition-all duration-500 ease-out">
            <h4>Legal controls</h4>
            <ul>
              {legalItems.map((item) => (
                <li key={item}>
                  <CheckIcon width={14} height={14} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="save-build-compliance-card reveal reveal-right transition-all duration-500 ease-out delay-2">
            <h4>Financial controls</h4>
            <ul>
              {financialItems.map((item) => (
                <li key={item}>
                  <CheckIcon width={14} height={14} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        
      </section>
    );
  }

  return (
    <section id="compliance" className="py-24">
      <div className="section-wrap">
        <div className="section-head reveal reveal-up transition-all duration-500 ease-out">
          <div>
            <p className="section-label">Trust & Governance</p>
            <h2 className="section-title">Governance is embedded in every delivery phase</h2>
          </div>
          <p className="section-text">
            Your project funds are held in trust, released only with written approval per phase, and remain legally
            ring-fenced from company creditors.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <article className="surface-card p-6 reveal reveal-left transition-all duration-500 ease-out">
            <h3 className="text-xl font-semibold">Legal controls</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-gray-600">
              {legalItems.map((item) => (
                <li key={item} className="flex gap-2">
                  <CheckIcon width={14} height={14} className="mt-0.5 text-[#7eb93b]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
          <article className="surface-card p-6 reveal reveal-right transition-all duration-500 ease-out delay-2">
            <h3 className="text-xl font-semibold">Financial controls</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-gray-600">
              {financialItems.map((item) => (
                <li key={item} className="flex gap-2">
                  <CheckIcon width={14} height={14} className="mt-0.5 text-[#7eb93b]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <p className="text-sm text-gray-600 mt-6">
          You save in your own trust account. Funds are legally protected under Trustee Act (Cap 167), cannot be spent
          without your written phase approval, and unspent balances remain withdrawable with notice.
        </p>
      </div>
    </section>
  );
};

ComplianceSection.propTypes = {
  variant: PropTypes.oneOf(['embedded', 'standalone']),
};

ComplianceSection.defaultProps = {
  variant: 'standalone',
};

export default ComplianceSection;
