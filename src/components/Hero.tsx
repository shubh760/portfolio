import { useState } from 'react';

export default function Hero() {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      {!imageFailed && (
        <div className="hero-media">
          <img
            src="/chill-otter-hero.jpg"
            alt="Monochrome sea otter floating calmly in dark water"
            fetchPriority="high"
            onError={() => setImageFailed(true)}
          />
        </div>
      )}

      <div className="shell hero-body">
        <h1 id="hero-title" className="hero-title">
          <span className="hero-line hero-line-before">
            <span>The ease of</span>
          </span>{' '}
          <span className="hero-line hero-line-after">
            <span>
              reliability<span className="signal-text">.</span>
            </span>
          </span>
        </h1>

        <div className="hero-foot">
          <p className="lede">
            I’m Shubham Dutta. I architect, build and stabilize mobile products — from first release
            to high-scale production. Hand me the brief, consider it handled.
          </p>
          <div className="hero-actions">
            <a className="button-solid" href="#work">
              Inspect selected work
            </a>
            <a className="text-link" href="#contact">
              Direct line
            </a>
          </div>
        </div>
      </div>

      <div className="shell">
        <ul className="hero-status">
          <li>
            <span className="signal-dot" aria-hidden="true" />
            Available · Senior mobile architect
          </li>
          <li>4+ yrs</li>
          <li>
            <a href="https://magiquip.com" target="_blank" rel="noreferrer">
              Owner · magiquip.com
            </a>
          </li>
          <li>India</li>
          <li>
            <a href="#doctrine">Scroll</a>
          </li>
        </ul>
      </div>
    </section>
  );
}
