import { Plus } from 'lucide-react';
import { caseStudies, ledgerStudies, profile } from '../data/portfolio';

interface CareerLedgerProps {
  onOpen: (index: number) => void;
}

export default function CareerLedger({ onOpen }: CareerLedgerProps) {
  return (
    <section id="record" className="record" aria-labelledby="record-title">
      <div className="shell">
        <h2 id="record-title" className="section-title">
          Experience<span className="signal-text">.</span>
        </h2>

        <div className="ledger">
          <div className="ledger-columns ledger-head" aria-hidden="true">
            <span>Period</span>
            <span>Role</span>
            <span>Organization</span>
            <span>System</span>
            <span>Result</span>
          </div>

          {ledgerStudies.map((study) => (
            <details key={study.id} className="ledger-row">
              <summary className="ledger-columns">
                <span className="ledger-period" data-current={study.period === 'Current'}>
                  {study.period}
                </span>
                <span>{study.role}</span>
                <span className="ledger-org">{study.company}</span>
                <span>{study.name}</span>
                <span>{study.result}</span>
                <Plus className="ledger-mark" size={18} strokeWidth={1.5} aria-hidden="true" />
              </summary>
              <div className="ledger-detail">
                <ul>
                  {study.deliverables.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className="text-link"
                  aria-haspopup="dialog"
                  aria-label={`View case study: ${study.name}`}
                  onClick={() => onOpen(caseStudies.indexOf(study))}
                >
                  View case study
                </button>
              </div>
            </details>
          ))}
        </div>

        <p className="education">
          <span>Education</span>
          {profile.education.degree}, {profile.education.school}
        </p>
      </div>
    </section>
  );
}
