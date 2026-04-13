import { useEffect, useRef, useState } from 'react';

const statsData = [
  { target: 1500, suffix: '+', label: 'Students Enrolled' },
  { target: 120, suffix: '+', label: 'Expert Faculty' },
  { target: 25, suffix: '+', label: 'Years of Excellence' },
  { target: 98, suffix: '%', label: 'Placement Rate' },
];

function AnimatedNumber({ target, suffix }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) setStarted(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    let current = 0;
    const increment = target / 60;
    const step = () => {
      current += increment;
      if (current >= target) {
        setCount(target);
        return;
      }
      setCount(Math.floor(current));
      requestAnimationFrame(step);
    };
    step();
  }, [started, target]);

  return (
    <div className="stat" ref={ref}>
      <div className="stat__number">{count.toLocaleString()}{suffix}</div>
      <div className="stat__label">{statsData.find(s => s.target === target)?.label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="stats" id="stats">
      <div className="container">
        <div className="stats__grid">
          {statsData.map((stat) => (
            <AnimatedNumber key={stat.label} target={stat.target} suffix={stat.suffix} />
          ))}
        </div>
      </div>
    </section>
  );
}
