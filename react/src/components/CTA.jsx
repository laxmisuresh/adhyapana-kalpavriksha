import useReveal from '../hooks/useReveal';

export default function CTA() {
  const ref = useReveal();

  return (
    <section className="cta">
      <div className="container">
        <div className="cta__content reveal" ref={ref}>
          <h2>Begin Your Child&rsquo;s Journey Today</h2>
          <p>Admissions are now open for the academic year 2026–27. Secure your child&rsquo;s place at Adhyapana Kalpavriksha and watch them grow into confident, capable individuals.</p>
          <div className="cta__buttons">
            <a href="#contact" className="btn btn--white">Apply for Admission</a>
            <a href="#contact" className="btn btn--outline-white">Download Prospectus</a>
          </div>
        </div>
      </div>
    </section>
  );
}
