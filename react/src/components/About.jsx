import useReveal from '../hooks/useReveal';

const values = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
    title: 'Academic Rigor',
    desc: 'Research-driven curriculum designed for deep understanding and critical thinking.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" />
      </svg>
    ),
    title: 'Holistic Development',
    desc: 'Balanced emphasis on academics, arts, sports, and life skills.',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    title: 'Inclusive Community',
    desc: 'A welcoming environment celebrating diversity and fostering belonging.',
  },
];

export default function About() {
  const ref = useReveal();

  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="section__header">
          <p className="section__subtitle">Who We Are</p>
          <h2 className="section__title">About Adhyapana Kalpavriksha</h2>
        </div>
        <div className="about__grid reveal" ref={ref}>
          <div className="about__image">
            <div className="about__image-placeholder">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <circle cx="100" cy="80" r="35" fill="#2d6a4f" opacity="0.8" />
                <path d="M100 115 C60 115 30 145 30 175 L170 175 C170 145 140 115 100 115Z" fill="#2d6a4f" opacity="0.6" />
                <circle cx="60" cy="60" r="8" fill="#95d5b2" opacity="0.5" />
                <circle cx="150" cy="50" r="12" fill="#95d5b2" opacity="0.4" />
                <path d="M80 30 Q100 5 120 30" stroke="#52b788" fill="none" strokeWidth="3" />
              </svg>
              <span>Campus Life</span>
            </div>
          </div>
          <div className="about__content">
            <h3>A Legacy of Learning &amp; Growth</h3>
            <p>
              <strong>Adhyapana Kalpavriksha</strong> — the &ldquo;Wish-Fulfilling Tree of Education&rdquo; — stands as a beacon of academic excellence and holistic development. Founded on the belief that education is the most powerful tool for transformation, our institution nurtures minds, builds character, and shapes the leaders of tomorrow.
            </p>
            <p>
              Our philosophy integrates time-honored Indian educational values with modern pedagogical approaches, creating an environment where curiosity thrives, creativity blossoms, and every learner discovers their unique potential.
            </p>
            <div className="about__values">
              {values.map((v) => (
                <div className="value" key={v.title}>
                  <div className="value__icon">{v.icon}</div>
                  <div>
                    <h4>{v.title}</h4>
                    <p>{v.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
