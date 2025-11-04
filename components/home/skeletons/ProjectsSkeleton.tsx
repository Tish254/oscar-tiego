export default function ProjectsSkeleton() {
  return (
    <section className="section my-work" id="work">
      <div className="skeleton skeleton-title" style={{ width: '30%', height: '2.5rem' }}></div>
      <div
        className="skeleton skeleton-subtitle"
        style={{ width: '40%', height: '1.5rem', marginTop: '1rem' }}
      ></div>

      <div className="portfolios">
        {[1, 2, 3].map((i) => (
          <div key={i} className="portfolio-item">
            <div className="skeleton skeleton-image" style={{ width: '100%', height: '300px' }} />
          </div>
        ))}
      </div>
    </section>
  );
}
