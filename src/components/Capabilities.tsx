import { capabilities } from '../data/portfolio';

export default function Capabilities() {
  return (
    <section id="capabilities" className="specs" aria-labelledby="specs-title">
      <div className="shell">
        <h2 id="specs-title" className="section-title">
          Technical specifications<span className="signal-text">.</span>
        </h2>
        <div className="spec-grid">
          {capabilities.map((group, index) => (
            <div key={group.name} className="spec-cell">
              <span className="spec-index" aria-hidden="true">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3>{group.name}</h3>
              <p>{group.line}</p>
              <dl>
                {group.items.map((item) => (
                  <div key={item.tech}>
                    <dt>{item.tech}</dt>
                    <dd>{item.shipped}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
