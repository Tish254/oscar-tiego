export default function HeroSkeleton() {
  return (
    <section className="section intro" id="home">
      <div className="skeleton skeleton-title" style={{ width: '60%', height: '3rem' }}></div>
      <div
        className="skeleton skeleton-subtitle"
        style={{ width: '40%', height: '1.5rem', marginTop: '1rem' }}
      ></div>
      <div
        className="skeleton skeleton-image"
        style={{ width: '250px', height: '250px', marginTop: '2rem' }}
      ></div>
    </section>
  );
}
