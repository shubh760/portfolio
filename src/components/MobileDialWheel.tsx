import { useRef, useState } from 'react';
import type { CaseStudy } from '../data/portfolio';

interface MobileDialWheelProps {
  items: CaseStudy[];
  active: number;
  onChange: (index: number) => void;
}

const STEP_PX = 56; // horizontal distance between numbered stops on the dial
const TICK_COUNT = 5; // subtle minor knurled ticks between stops

/**
 * Mobile-only rotary dialer / lens-wheel control.
 * Supports touch/pointer dragging with inertial detent snap, plus direct tap selection.
 */
export default function MobileDialWheel({ items, active, onChange }: MobileDialWheelProps) {
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startXRef = useRef<number | null>(null);
  const lastDetentRef = useRef(active);
  const movedRef = useRef(false);

  const clampIndex = (val: number) => Math.max(0, Math.min(items.length - 1, val));

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest('button')) return;
    startXRef.current = event.clientX;
    lastDetentRef.current = active;
    movedRef.current = false;
    setDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (startXRef.current === null) return;
    const dx = event.clientX - startXRef.current;
    if (Math.abs(dx) > 4) movedRef.current = true;

    // Gentle rubber-band resistance past the first/last stop
    const rawIndex = active - dx / STEP_PX;
    let clampedDx = dx;
    if (rawIndex < 0) {
      clampedDx = active * STEP_PX + (dx - active * STEP_PX) * 0.25;
    } else if (rawIndex > items.length - 1) {
      const maxDx = (active - (items.length - 1)) * STEP_PX;
      clampedDx = maxDx + (dx - maxDx) * 0.25;
    }

    setDragOffset(clampedDx);

    const nearest = clampIndex(Math.round(active - clampedDx / STEP_PX));
    if (nearest !== lastDetentRef.current) {
      lastDetentRef.current = nearest;
      navigator.vibrate?.(6);
    }
  };

  const finishDrag = () => {
    if (startXRef.current === null) return;
    const target = clampIndex(Math.round(active - dragOffset / STEP_PX));
    startXRef.current = null;
    setDragging(false);
    setDragOffset(0);
    if (target !== active) {
      onChange(target);
    }
  };

  const visualPosition = active - dragOffset / STEP_PX;
  const centerTranslate = -visualPosition * STEP_PX;
  const totalMinorTicks = (items.length - 1) * TICK_COUNT + 1;

  return (
    <div className="dial-wrap" role="group" aria-label="Project dial wheel">
      <div className="dial-caption">
        <span className="dial-name">{items[clampIndex(Math.round(visualPosition))].name}</span>
        <span className="dial-index">
          <span className="signal-text">
            {items[clampIndex(Math.round(visualPosition))].index}
          </span>
          /{String(items.length).padStart(2, '0')}
        </span>
      </div>

      <div
        className="dial-track"
        data-dragging={dragging}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
      >
        {/* Fixed center Nothing-red marker needle */}
        <span className="dial-needle" aria-hidden="true" />

        <div
          className="dial-drum"
          style={{
            transform: `translate3d(calc(50% + ${centerTranslate.toFixed(1)}px), 0, 0)`,
            transition: dragging ? 'none' : 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          {/* Knurled minor ticks */}
          <div className="dial-ticks" aria-hidden="true">
            {Array.from({ length: totalMinorTicks }, (_, i) => {
              const isMajor = i % TICK_COUNT === 0;
              return (
                <span
                  key={i}
                  className={isMajor ? 'dial-tick dial-tick-major' : 'dial-tick'}
                  style={{ left: `${(i / TICK_COUNT) * STEP_PX}px` }}
                />
              );
            })}
          </div>

          {/* Clickable numbered stops curving away on both sides */}
          {items.map((item, idx) => {
            const dist = idx - visualPosition;
            const abs = Math.abs(dist);
            const scale = Math.max(0.72, 1 - abs * 0.14);
            const opacity = Math.max(0.2, 1 - abs * 0.32);
            const dropY = Math.min(10, abs * abs * 2.1);
            const isCurrent = idx === active && !dragging;

            return (
              <button
                key={item.id}
                type="button"
                className="dial-stop"
                aria-pressed={isCurrent}
                aria-label={`${item.index} ${item.name}`}
                style={{
                  left: `${idx * STEP_PX}px`,
                  opacity,
                  transform: `translate3d(-50%, ${dropY.toFixed(1)}px, 0) scale(${scale.toFixed(2)})`,
                  transition: dragging
                    ? 'color 0.2s'
                    : 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.38s, color 0.2s',
                }}
                onClick={() => onChange(idx)}
              >
                {item.index}
              </button>
            );
          })}
        </div>
      </div>

      <p className="dial-hint">Drag dial or tap a number · sample UI data</p>
    </div>
  );
}
