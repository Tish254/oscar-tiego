export default function AboutSkeleton() {
  return (
    <section className="section about-me" id="about">
      <div className="skeleton skeleton-title" style={{ width: '30%', height: '2.5rem' }}></div>
      <div
        className="skeleton skeleton-subtitle"
        style={{ width: '50%', height: '1.5rem', marginTop: '1rem' }}
      ></div>

      <div className="about-me__body">
        <div className="skeleton skeleton-text" style={{ width: '100%', height: '1rem' }}></div>
        <div className="skeleton skeleton-text" style={{ width: '100%', height: '1rem' }}></div>
        <div className="skeleton skeleton-text" style={{ width: '90%', height: '1rem' }}></div>
        <div
          className="skeleton skeleton-text"
          style={{ width: '100%', height: '1rem', marginTop: '1rem' }}
        ></div>
        <div className="skeleton skeleton-text" style={{ width: '100%', height: '1rem' }}></div>
        <div className="skeleton skeleton-text" style={{ width: '85%', height: '1rem' }}></div>
      </div>

      <div
        className="skeleton skeleton-image"
        style={{ width: '200px', height: '200px', marginTop: '2rem' }}
      ></div>
    </section>
  );
}
