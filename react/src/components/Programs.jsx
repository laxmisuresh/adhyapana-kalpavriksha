import useReveal from '../hooks/useReveal';

const programs = [
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
        <line x1="8" y1="7" x2="16" y2="7" /><line x1="8" y1="11" x2="13" y2="11" />
      </svg>
    ),
    title: 'Primary Education',
    subtitle: 'Grades 1 – 5',
    description: 'A strong foundation built through experiential learning, storytelling, and activity-based pedagogy that ignites curiosity in young minds.',
    features: ['Activity-based learning', 'Language & communication skills', 'Creative arts integration'],
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
    title: 'Secondary Education',
    subtitle: 'Grades 6 – 10',
    description: 'Comprehensive academic program with emphasis on STEM, humanities, and practical skills. Students develop analytical thinking and self-discipline.',
    features: ['STEM-focused curriculum', 'Competitive exam preparation', 'Leadership & life skills'],
    featured: true,
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
    title: 'Higher Secondary',
    subtitle: 'Grades 11 – 12',
    description: 'Specialized streams in Science, Commerce, and Arts with dedicated mentoring for university entrance and career readiness.',
    features: ['Stream specialization', 'University prep & counseling', 'Research projects'],
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: 'Skill Development',
    subtitle: 'Certificate Programs',
    description: 'Industry-aligned certificate courses in technology, arts, and vocational skills for students and working professionals.',
    features: ['Digital literacy & coding', 'Vocational training', 'Soft skills workshops'],
  },
];

function ProgramCard({ program }) {
  const ref = useReveal();

  return (
    <div className={`program-card reveal ${program.featured ? 'featured' : ''}`} ref={ref}>
      {program.featured && <div className="program-card__badge">Most Popular</div>}
      <div className="program-card__icon">{program.icon}</div>
      <h3 className="program-card__title">{program.title}</h3>
      <p className="program-card__subtitle">{program.subtitle}</p>
      <p className="program-card__description">{program.description}</p>
      <ul className="program-card__features">
        {program.features.map((f) => <li key={f}>{f}</li>)}
      </ul>
      <a href="#contact" className="program-card__link">Learn More &rarr;</a>
    </div>
  );
}

export default function Programs() {
  return (
    <section className="programs section" id="programs">
      <div className="container">
        <div className="section__header">
          <p className="section__subtitle">What We Offer</p>
          <h2 className="section__title">Our Programs</h2>
          <p className="section__description">Comprehensive programs designed to unlock potential at every stage of the learning journey.</p>
        </div>
        <div className="programs__grid">
          {programs.map((p) => <ProgramCard key={p.title} program={p} />)}
        </div>
      </div>
    </section>
  );
}
