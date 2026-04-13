import useReveal from '../hooks/useReveal';

const faculty = [
  { initials: 'DR', color: '#2d6a4f', name: 'Dr. Ramesh Iyer', role: 'Principal & Head of Sciences', bio: 'Ph.D. in Physics, IIT Madras. 20+ years in education with a focus on innovative teaching methods.' },
  { initials: 'SP', color: '#40916c', name: 'Prof. Sunita Patil', role: 'Head of Mathematics', bio: 'M.Sc. Mathematics, JNU. National award-winning educator with expertise in competitive exam preparation.' },
  { initials: 'AK', color: '#52b788', name: 'Mr. Arvind Kumar', role: 'Head of English & Humanities', bio: 'M.A. English Literature, DU. Published author and champion of creative expression in education.' },
  { initials: 'ML', color: '#74c69d', name: 'Dr. Meera Lakshmi', role: 'Head of Computer Science', bio: 'Ph.D. in AI & Machine Learning, IISC. Former industry researcher bringing cutting-edge tech to classrooms.' },
];

function FacultyCard({ member }) {
  const ref = useReveal();
  return (
    <div className="faculty-card reveal" ref={ref}>
      <div className="faculty-card__avatar">
        <svg viewBox="0 0 100 100">
          <circle cx="50" cy="35" r="20" fill={member.color} />
          <ellipse cx="50" cy="85" rx="35" ry="25" fill={member.color} opacity="0.7" />
          <text x="50" y="42" textAnchor="middle" fill="white" fontSize="16" fontFamily="Inter">{member.initials}</text>
        </svg>
      </div>
      <h3>{member.name}</h3>
      <p className="faculty-card__role">{member.role}</p>
      <p className="faculty-card__bio">{member.bio}</p>
    </div>
  );
}

export default function Faculty() {
  return (
    <section className="faculty section" id="faculty">
      <div className="container">
        <div className="section__header">
          <p className="section__subtitle">Our Team</p>
          <h2 className="section__title">Distinguished Faculty</h2>
          <p className="section__description">Our educators are passionate mentors with deep expertise and a commitment to student success.</p>
        </div>
        <div className="faculty__grid">
          {faculty.map((m) => <FacultyCard key={m.name} member={m} />)}
        </div>
      </div>
    </section>
  );
}
