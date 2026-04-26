import { useMemo } from 'react';

const projectImageModules = import.meta.glob('/photos/*.{png,jpg,jpeg,webp,avif}', {
  eager: true,
  import: 'default',
});

const projectImages = Object.entries(projectImageModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .filter(
    ([path]) =>
      ![
        '/photos/home.png',
        '/photos/save-and-build.jpg',
        '/photos/contact.jpg',
        '/photos/handshake.jpg',
        '/photos/rebecca.png',
        '/photos/joseph.png',
        '/photos/michael.png',
        '/photos/favicon.png',
        '/photos/Steny logo.png',
      ].includes(path)
  )
  .map(([path, url]) => ({ path, url }));

const PortfolioSection = () => {
  const photos = useMemo(
    () =>
      projectImages.map(({ url }, index) => {
        return {
          src: url,
          alt: `Building gallery image ${index + 1}`,
        };
      }),
    []
  );

  return (
    <section id="portfolio" className="py-24 bg-white">
      <div className="section-wrap">
        <div className="section-head reveal reveal-up transition-all duration-500 ease-out">
          <h2 className="gallery-title">Building Journey</h2>
        </div>

        <div
          className="projects-scroll reveal reveal-up transition-all duration-500 ease-out delay-1"
          aria-label="Building gallery"
        >
          {photos.map((photo, idx) => (
            <article
              key={photo.src}
              className={`project-card reveal reveal-zoom transition-all duration-500 ease-out delay-${Math.min((idx % 4) + 1, 4)}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" className="project-image" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioSection;
