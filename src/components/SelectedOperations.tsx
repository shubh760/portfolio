import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { caseStudies } from '../data/portfolio';
import DeviceFrame from './DeviceFrame';
import MobileDialWheel from './MobileDialWheel';

interface SelectedOperationsProps {
  active: number;
  onActiveChange: (index: number) => void;
  onOpen: (index: number) => void;
}

const WHEEL_QUERY = '(min-width: 64rem) and (prefers-reduced-motion: no-preference)';
const TOTAL = caseStudies.length;
const TOTAL_LABEL = String(TOTAL).padStart(2, '0');
const MAX_INDEX = TOTAL - 1;

export default function SelectedOperations({
  active,
  onActiveChange,
  onOpen,
}: SelectedOperationsProps) {
  const [wheelEnabled, setWheelEnabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(WHEEL_QUERY).matches,
  );
  const [mobileTab, setMobileTab] = useState<'info' | 'demo'>('info');
  const [exiting, setExiting] = useState<{ index: number; dir: 1 | -1 } | null>(null);
  const [enterDir, setEnterDir] = useState<1 | -1>(1);
  const [transitionKey, setTransitionKey] = useState(0);

  const trackRef = useRef<HTMLDivElement>(null);
  const markerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeRef = useRef(active);
  const exitTimerRef = useRef<number | undefined>(undefined);
  const dragStartRef = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia(WHEEL_QUERY);
    const sync = () => setWheelEnabled(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => () => window.clearTimeout(exitTimerRef.current), []);

  // Commit a discrete slide change with a full circular-arc enter/exit animation.
  // Slides never rest halfway tilted or clipped between stops.
  const commitSlide = useCallback(
    (next: number) => {
      const clamped = Math.max(0, Math.min(MAX_INDEX, next));
      const prev = activeRef.current;
      if (clamped === prev) return;

      const dir: 1 | -1 = clamped > prev ? 1 : -1;
      activeRef.current = clamped;
      setExiting({ index: prev, dir });
      setEnterDir(dir);
      setTransitionKey((k) => k + 1);
      onActiveChange(clamped);

      window.clearTimeout(exitTimerRef.current);
      exitTimerRef.current = window.setTimeout(() => {
        setExiting(null);
      }, 620);
    },
    [onActiveChange],
  );

  // Sync discrete active index to the snapped marker currently crossing the viewport.
  useEffect(() => {
    if (!wheelEnabled) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = markerRefs.current.indexOf(entry.target as HTMLDivElement);
            if (idx !== -1) commitSlide(idx);
          }
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 },
    );

    for (const marker of markerRefs.current) {
      if (marker) observer.observe(marker);
    }

    return () => observer.disconnect();
  }, [wheelEnabled, commitSlide]);

  const jumpToSlide = (index: number) => {
    const target = Math.max(0, Math.min(MAX_INDEX, index));
    if (!wheelEnabled) {
      commitSlide(target);
      return;
    }
    const marker = markerRefs.current[target];
    if (marker) {
      marker.scrollIntoView({
        behavior: 'smooth',
        block: target === MAX_INDEX ? 'start' : 'center',
      });
    } else {
      commitSlide(target);
    }
  };

  // Drag horizontally on empty stage space to flick one slide at a time
  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('button, a, .device-glass')) return;
    dragStartRef.current = event.clientX;
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const startX = dragStartRef.current;
    dragStartRef.current = null;
    if (startX === null) return;
    const dx = event.clientX - startX;
    if (Math.abs(dx) > 60) {
      jumpToSlide(activeRef.current + (dx < 0 ? 1 : -1));
    }
  };

  const current = caseStudies[active] ?? caseStudies[0];

  if (!wheelEnabled) {
    const mobileInfoScreen = (
      <div className="m-info">
        <p className="m-meta">
          <span className="signal-text">{current.index}</span>/{TOTAL_LABEL} · {current.company}
        </p>
        <p className="m-title">{current.name}</p>
        <p className="m-period">{current.period}</p>
        <p className="m-domain">{current.domain}</p>

        <dl className="m-facts">
          <div>
            <dt>Problem</dt>
            <dd>{current.problem}</dd>
          </div>
          <div>
            <dt>Built</dt>
            <dd>{current.intervention}</dd>
          </div>
          <div className="m-outcome">
            <dt>Outcome</dt>
            <dd>{current.outcome}</dd>
          </div>
        </dl>

        <div className="m-actions">
          <button
            type="button"
            className="screen-action"
            aria-haspopup="dialog"
            onClick={() => onOpen(active)}
          >
            View case study
          </button>
          {current.url && (
            <a className="m-ext-link" href={current.url} target="_blank" rel="noreferrer">
              {current.urlLabel ?? current.url}
              <ArrowUpRight aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    );

    return (
      <section id="work" className="work work-mobile" aria-labelledby="work-title">
        <div className="shell">
          <div className="wheel-head-static">
            <h2 id="work-title" className="section-title">
              Selected work<span className="signal-text">.</span>
            </h2>
          </div>

          <div className="work-compact">
            <div className="work-compact-stage">
              <div className="m-device-wrap">
                <DeviceFrame
                  study={current}
                  screenKey={`${current.id}-${mobileTab}`}
                  customScreen={mobileTab === 'info' ? mobileInfoScreen : undefined}
                />
              </div>

              <div className="m-screen-toggle" role="group" aria-label="Phone view">
                <button
                  type="button"
                  aria-pressed={mobileTab === 'info'}
                  onClick={() => setMobileTab('info')}
                >
                  App info
                </button>
                <button
                  type="button"
                  aria-pressed={mobileTab === 'demo'}
                  onClick={() => setMobileTab('demo')}
                >
                  Live demo
                </button>
              </div>

              <MobileDialWheel
                items={caseStudies}
                active={active}
                onChange={(idx) => {
                  setMobileTab('info');
                  jumpToSlide(idx);
                }}
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  const renderSlideContent = (index: number, interactive: boolean) => {
    const study = caseStudies[index];
    return (
      <>
        <div className="wheel-copy">
          <p className="case-meta">
            <span className="case-index">
              <span className="signal-text">{study.index}</span>
              <span style={{ color: 'var(--ink-2)' }}>/{TOTAL_LABEL}</span>
            </span>
            <span>{study.company}</span>
            <span>{study.period}</span>
          </p>

          <h3 id={interactive ? `case-${study.id}` : undefined} className="case-title">
            <button
              type="button"
              tabIndex={interactive ? 0 : -1}
              aria-haspopup="dialog"
              onClick={() => onOpen(index)}
            >
              {study.name}
            </button>
          </h3>

          <p className="case-domain">{study.domain}</p>

          <dl className="case-facts">
            <div>
              <dt>Problem</dt>
              <dd>{study.problem}</dd>
            </div>
            <div>
              <dt>Intervention</dt>
              <dd>{study.intervention}</dd>
            </div>
            <div className="case-outcome">
              <dt>Outcome</dt>
              <dd>{study.outcome}</dd>
            </div>
          </dl>

          <div className="case-actions">
            <button
              type="button"
              className="text-link case-open"
              tabIndex={interactive ? 0 : -1}
              aria-haspopup="dialog"
              aria-label={`View case study: ${study.name}`}
              onClick={() => onOpen(index)}
            >
              View case study
              <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
            {study.url && (
              <a
                className="text-link"
                tabIndex={interactive ? 0 : -1}
                href={study.url}
                target="_blank"
                rel="noreferrer"
              >
                {study.urlLabel ?? study.url}
                <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="wheel-device">
          <DeviceFrame study={study} />
        </div>
      </>
    );
  };

  const progressRatio = MAX_INDEX > 0 ? active / MAX_INDEX : 0;

  return (
    <section
      id="work"
      className="work work-wheel"
      aria-labelledby="work-title"
      style={{ '--slides': TOTAL } as React.CSSProperties}
    >
      <div ref={trackRef} className="wheel-track">
        <div className="wheel-sticky">
          <div className="shell wheel-head">
            <h2 id="work-title" className="wheel-title">
              Selected work<span className="signal-text">.</span>
            </h2>
            <p className="wheel-counter">
              <span className="signal-text">{current.index}</span>/{TOTAL_LABEL}
            </p>
          </div>

          <div
            className="wheel-viewport"
            onPointerDown={onPointerDown}
            onPointerUp={onPointerUp}
          >
            {/* Outgoing slide animates fully off-stage along the arc */}
            {exiting && (
              <article
                key={`exit-${exiting.index}-${transitionKey}`}
                className={`shell wheel-slide ${
                  exiting.dir === 1 ? 'wheel-exit-left' : 'wheel-exit-right'
                }`}
                aria-hidden="true"
              >
                {renderSlideContent(exiting.index, false)}
              </article>
            )}

            {/* Active slide always lands dead-center, flat, and alone */}
            <article
              key={`enter-${active}-${transitionKey}`}
              className={`shell wheel-slide ${
                transitionKey === 0
                  ? ''
                  : enterDir === 1
                    ? 'wheel-enter-right'
                    : 'wheel-enter-left'
              }`}
              aria-labelledby={`case-${current.id}`}
            >
              {renderSlideContent(active, true)}
            </article>
          </div>

          <div className="shell wheel-rail">
            <div className="wheel-ruler" aria-hidden="true">
              <div className="wheel-ticks">
                {caseStudies.map((study) => (
                  <span key={study.id} />
                ))}
              </div>
              <span
                className="wheel-playhead wheel-playhead-smooth"
                style={{ left: `${(progressRatio * 100).toFixed(3)}%` }}
              />
            </div>

            <div className="wheel-nav">
              <div className="wheel-arrows">
                <button
                  type="button"
                  className="icon-button"
                  disabled={active === 0}
                  aria-label="Previous project"
                  onClick={() => jumpToSlide(active - 1)}
                >
                  <ArrowLeft size={18} strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="icon-button"
                  disabled={active === MAX_INDEX}
                  aria-label="Next project"
                  onClick={() => jumpToSlide(active + 1)}
                >
                  <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <div className="wheel-indices" role="group" aria-label="Jump to project">
                {caseStudies.map((study, index) => (
                  <button
                    key={study.id}
                    type="button"
                    aria-pressed={index === active}
                    aria-label={`${study.index} ${study.name}`}
                    onClick={() => jumpToSlide(index)}
                  >
                    {study.index}
                  </button>
                ))}
              </div>

              <p className="stage-note">Scroll or drag · sample screen data</p>
            </div>
          </div>
        </div>

        {/* Native invisible snap stops: guarantees one crisp stop per slide */}
        <div className="wheel-markers" aria-hidden="true">
          {caseStudies.map((study, index) => (
            <div
              key={study.id}
              ref={(node) => {
                markerRefs.current[index] = node;
              }}
              className={`wheel-marker${index === MAX_INDEX ? ' wheel-marker-last' : ''}`}
            />
          ))}
          {/* Keeps 14V Games pinned underneath while Technical specifications glides over it */}
          <div className="wheel-curtain-space" />
        </div>
      </div>
    </section>
  );
}
