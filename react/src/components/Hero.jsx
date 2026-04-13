import { useEffect } from 'react';

export default function Hero() {
  useEffect(() => {
    const container = document.getElementById('particles');
    if (!container) return;
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.classList.add('particle');
      const size = Math.random() * 6 + 2;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 15 + 10) + 's';
      particle.style.animationDelay = (Math.random() * 10) + 's';
      container.appendChild(particle);
    }
    return () => { container.innerHTML = ''; };
  }, []);

  return (
    <section className="hero" id="home">
      <div className="hero__overlay"></div>
      <div className="hero__particles" id="particles"></div>
      <div className="hero__content container">
        <p className="hero__subtitle">Welcome to</p>
        <h1 className="hero__title">Adhyapana<br />Kalpavriksha</h1>
        <p className="hero__description">
          Where every student is a seed of potential, and we are the nurturing tree that helps them flourish into their fullest bloom.
        </p>
        <div className="hero__buttons">
          <a href="#programs" className="btn btn--primary">Explore Programs</a>
          <a href="#about" className="btn btn--outline">Learn More</a>
        </div>
      </div>
      <div className="hero__scroll">
        <a href="#stats">
          <span>Scroll Down</span>
          <div className="scroll-arrow"></div>
        </a>
      </div>
    </section>
  );
}
