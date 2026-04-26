import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ClipboardCheck,
  DraftingCompass,
  HandCoins,
  Sofa,
} from 'lucide-react';

const performanceItems = [
  { label: 'Architectural Plans & Compliance', percent: 85, icon: DraftingCompass },
  { label: 'Save & Build', percent: 80, icon: HandCoins },
  { label: 'Interior Design', percent: 74, icon: Sofa },
  { label: 'Project Management', percent: 78, icon: ClipboardCheck },
];

const clamp01 = (value) => Math.min(1, Math.max(0, value));

const animateValue = (from, to, progress) => from + (to - from) * progress;

const ServicePerformanceSection = () => {
  const sectionRef = useRef(null);
  const startedRef = useRef(false);
  const [animatedPercents, setAnimatedPercents] = useState(() => performanceItems.map(() => 0));
  const [hasEntered, setHasEntered] = useState(false);

  const targetPercents = useMemo(() => performanceItems.map((item) => item.percent), []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        if (!isVisible || startedRef.current) return;
        startedRef.current = true;
        setHasEntered(true);

        const durationMs = 900;
        const start = globalThis.performance?.now?.() ?? Date.now();

        const tick = (now) => {
          const t = clamp01((now - start) / durationMs);
          const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
          setAnimatedPercents(targetPercents.map((value) => Math.round(animateValue(0, value, eased))));
          if (t < 1) globalThis.requestAnimationFrame(tick);
        };

        globalThis.requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.25, rootMargin: '0px 0px -10% 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [targetPercents]);

  return (
    <section ref={sectionRef} id="service-performance" className="service-performance section-tint">
      <div className="section-wrap service-performance-wrap">
        <div className="service-performance-copy reveal reveal-up">
          <p className="service-performance-kicker reveal reveal-up transition-all duration-500 ease-out">
            Our services
          </p>
          <h2 className="service-performance-title reveal reveal-up transition-all duration-500 ease-out delay-1">
            Service
            <br />
            Performance
          </h2>

          <p className="service-performance-text reveal reveal-up transition-all duration-500 ease-out delay-2">
            Steny delivers licensed construction services from planning approvals to final handover across Kenya. We
            manage site execution, contractor coordination, permits, and weekly reporting so every phase moves on
            approved scope, clear milestones, and accountable project supervision.
          </p>

          <div
            className={`service-performance-bars reveal reveal-up transition-all duration-500 ease-out delay-3 ${hasEntered ? 'is-visible' : ''}`}
          >
            {performanceItems.map((item, idx) => (
              <div key={item.label} className="performance-bar-shell">
                <div
                  className="performance-bar-fill"
                  style={{ '--pct': (animatedPercents[idx] ?? 0) / 100 }}
                  aria-hidden="true"
                />
                <div className="performance-bar-content" aria-label={`${item.label} ${animatedPercents[idx] ?? 0}%`}>
                  <span className="performance-bar-label">{item.label}</span>
                  <span className="performance-bar-value">{animatedPercents[idx] ?? 0}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="service-performance-grid reveal reveal-up delay-1">
          {performanceItems.map(({ label, icon: Icon }, idx) => (
            <article
              key={label}
              className={`service-performance-card reveal reveal-step transition-all duration-500 ease-out delay-${Math.min(idx + 1, 4)}`}
            >
              <div className="service-performance-card-body">
                <span className="service-performance-icon" aria-hidden="true">
                  <Icon size={22} strokeWidth={2.2} />
                </span>
                <h3 className="service-performance-card-title">{label}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicePerformanceSection;
