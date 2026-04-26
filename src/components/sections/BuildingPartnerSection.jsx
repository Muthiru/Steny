import { ArrowRightIcon } from '@radix-ui/react-icons';

const BuildingPartnerSection = () => (
  <section className="partner-band-section">
    <div className="section-wrap">
      <div className="partner-band reveal reveal-up transition-all duration-500 ease-out">
        <div>
          <h2>Your Building Partner</h2>
          <p>Get in touch with us on Whatsapp now</p>
        </div>

        <a
          href="https://wa.me/254140354543?text=I want to discuss my building project"
          target="_blank"
          rel="noopener noreferrer"
          className="partner-band-btn"
        >
          Contact Us <ArrowRightIcon width={18} height={18} />
        </a>
      </div>
    </div>
  </section>
);

export default BuildingPartnerSection;
