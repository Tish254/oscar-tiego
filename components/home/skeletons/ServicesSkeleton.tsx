export default function ServicesSkeleton() {
  return (
    <section className="section my-services" id="serviced">
      <div className="skeleton skeleton-title" style={{ width: '30%', height: '2.5rem' }}></div>
      <div className="services">
        {[1, 2, 3].map((i) => (
          <div key={i} className="service">
            <div
              className="skeleton skeleton-icon"
              style={{ width: '3rem', height: '3rem', marginBottom: '1rem' }}
            ></div>
            <div
              className="skeleton skeleton-text"
              style={{ width: '70%', height: '1.5rem', marginBottom: '0.5rem' }}
            ></div>
            <div className="skeleton skeleton-text" style={{ width: '100%', height: '1rem' }}></div>
            <div className="skeleton skeleton-text" style={{ width: '100%', height: '1rem' }}></div>
            <div className="skeleton skeleton-text" style={{ width: '80%', height: '1rem' }}></div>
          </div>
        ))}
      </div>
      <div
        className="skeleton skeleton-button"
        style={{ width: '150px', height: '2.5rem', marginTop: '2rem' }}
      ></div>
    </section>
  );
}
