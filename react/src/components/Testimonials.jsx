import { useState, useEffect, useCallback } from 'react';

const testimonials = [
  {
    quote: "Adhyapana Kalpavriksha transformed my daughter's approach to learning. The teachers don't just teach — they inspire. She went from being hesitant about math to winning the regional Olympiad!",
    initials: 'PS',
    name: 'Priya Sharma',
    role: 'Parent of Grade 8 Student',
  },
  {
    quote: "The best six years of my life were spent here. The faculty mentored me not just for exams, but for life. I'm now pursuing engineering at IIT Delhi, and I owe my foundation to AK.",
    initials: 'RN',
    name: 'Rahul Nair',
    role: 'Alumni, Batch of 2023',
  },
  {
    quote: "What sets AK apart is its balance — my son excels in academics while also being the captain of the cricket team. The school truly believes in all-round development.",
    initials: 'VR',
    name: 'Vijay Raghavan',
    role: 'Parent of Grade 11 Student',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = useCallback(() => {
    setCurrent((prev) => (prev + 1) % testimonials.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(next, 5000);
    return () => clearInterval(interval);
  }, [next]);

  return (
    <section className="testimonials section" id="testimonials">
      <div className="container">
        <div className="section__header">
          <p className="section__subtitle">What People Say</p>
          <h2 className="section__title">Student &amp; Parent Voices</h2>
        </div>
        <div className="testimonials__carousel">
          {testimonials.map((t, i) => (
            <div className={`testimonial ${i === current ? 'active' : ''}`} key={t.name}>
              <div className="testimonial__quote">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" opacity="0.2">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p>&ldquo;{t.quote}&rdquo;</p>
              </div>
              <div className="testimonial__author">
                <div className="testimonial__avatar">{t.initials}</div>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="testimonials__dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`dot ${i === current ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
