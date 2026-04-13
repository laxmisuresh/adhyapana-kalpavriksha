import useReveal from '../hooks/useReveal';

const facilities = [
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" /><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" /></svg>,
    title: 'Modern Library',
    desc: 'Over 20,000 books, digital resources, and quiet study zones for focused learning.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="3" width="20" height="14" rx="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" /></svg>,
    title: 'Computer Labs',
    desc: 'State-of-the-art computing facilities with high-speed internet and latest software.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>,
    title: 'Science Laboratories',
    desc: 'Fully-equipped Physics, Chemistry, and Biology labs for hands-on experimentation.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="10" /><polygon points="10 8 16 12 10 16 10 8" /></svg>,
    title: 'Sports Complex',
    desc: 'Indoor and outdoor sports facilities including a swimming pool, courts, and gymnasium.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 18V5l12-2v13" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg>,
    title: 'Performing Arts Center',
    desc: 'A 500-seat auditorium for music, drama, dance performances, and cultural events.',
  },
  {
    icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>,
    title: 'Smart Classrooms',
    desc: 'Interactive digital boards, projectors, and collaborative learning spaces in every room.',
  },
];

function FacilityCard({ facility }) {
  const ref = useReveal();
  return (
    <div className="facility reveal" ref={ref}>
      <div className="facility__icon">{facility.icon}</div>
      <h3>{facility.title}</h3>
      <p>{facility.desc}</p>
    </div>
  );
}

export default function Facilities() {
  return (
    <section className="facilities section" id="facilities">
      <div className="container">
        <div className="section__header">
          <p className="section__subtitle">Our Campus</p>
          <h2 className="section__title">World-Class Facilities</h2>
          <p className="section__description">Our campus is designed to inspire learning and foster growth at every corner.</p>
        </div>
        <div className="facilities__grid">
          {facilities.map((f) => <FacilityCard key={f.title} facility={f} />)}
        </div>
      </div>
    </section>
  );
}
