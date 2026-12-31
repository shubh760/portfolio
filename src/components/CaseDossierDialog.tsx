import { useEffect } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { caseStudies } from '../data/portfolio';
import { useModal } from '../utils/useModal';

interface CaseDossierDialogProps {
  index: number | null;
  onChange: (index: number) => void;
  onClose: () => void;
}

export default function CaseDossierDialog({ index, onChange, onClose }: CaseDossierDialogProps) {
  const { ref, onPointerDown, onPointerUp } = useModal(index !== null);
  const study = index === null ? null : caseStudies[index];

  useEffect(() => {
    if (index !== null) ref.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [index, ref]);

  const step = (by: number) => {
    if (index !== null) onChange((index + by + caseStudies.length) % caseStudies.length);
  };

  return (
    <dialog
      ref={ref}
      className="dossier"
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="dossier-title"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onClose={onClose}
    >
      {study && (
        <>
          <div className="dossier-bar">
            <span className="case-index">
              {study.index}/{String(caseStudies.length).padStart(2, '0')}
            </span>
            <div>
              <button
                type="button"
                className="icon-button"
                aria-label="Previous case"
                onClick={() => step(-1)}
              >
                <ArrowLeft size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-button"
                aria-label="Next case"
                onClick={() => step(1)}
              >
                <ArrowRight size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-button"
                aria-label="Close case study"
                onClick={() => ref.current?.close()}
              >
                <X size={20} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="dossier-body">
            <h2 id="dossier-title" className="dossier-title" aria-live="polite">
              {study.name}
              <span className="signal-text">.</span>
            </h2>
            <p className="lede">{study.domain}</p>

            <dl className="dossier-meta">
              <div>
                <dt>Company</dt>
                <dd>{study.company}</dd>
              </div>
              <div>
                <dt>Role</dt>
                <dd>{study.role}</dd>
              </div>
              <div>
                <dt>Period</dt>
                <dd>{study.period}</dd>
              </div>
            </dl>

            <p className="dossier-outcome">{study.outcome}</p>

            <div className="dossier-section">
              <h3>Problem</h3>
              <p>{study.problem}</p>
            </div>
            <div className="dossier-section">
              <h3>Intervention</h3>
              <p>{study.intervention}</p>
            </div>
            <div className="dossier-section">
              <h3>Delivered</h3>
              <ul>
                {study.deliverables.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="dossier-section">
              <h3>Stack</h3>
              <p>{study.stack.join(', ')}</p>
            </div>
            {study.url && (
              <div className="dossier-section">
                <h3>Live</h3>
                <p>
                  <a className="text-link" href={study.url} target="_blank" rel="noreferrer">
                    {study.urlLabel ?? study.url}
                  </a>
                </p>
              </div>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
