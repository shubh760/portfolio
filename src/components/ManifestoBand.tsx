import { proof } from '../data/portfolio';

export default function ManifestoBand() {
  return (
    <section id="doctrine" className="paper" aria-labelledby="doctrine-title">
      <div className="shell">
        <h2 id="doctrine-title" className="statement">
          <span className="statement-problem">Every team has a crash nobody wants to open.</span>{' '}
          <span className="statement-shift">
            I open it<span className="signal-text">.</span>
          </span>
        </h2>

        <div className="doctrine-body">
          <p>
            Clean architecture from day one. Careful surgery when legacy code falls behind. Every
            release watched past launch, not tossed over a wall.
          </p>
          <p>
            Client products, independent apps, and my own platform Magiquip. I own the work end to
            end — so what stays behind is software your team can rely on.
          </p>
        </div>

        <dl className="proof">
          {proof.map((item) => (
            <div key={item.label} className="proof-item">
              <dt>
                {item.label}
                <span>{item.source}</span>
              </dt>
              <dd>
                {item.value === '0' ? <span className="signal-text">{item.value}</span> : item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
