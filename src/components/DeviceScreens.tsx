import { useEffect, useRef, useState } from 'react';
import { Check, MessageSquare, Mic, MicOff, Minus, Plus, RotateCcw, Video } from 'lucide-react';

const inr = (value: number) => `₹${value.toLocaleString('en-IN')}`;

/* 01 — Magiquip: release gate & binary rollout monitor. Sample build values. */

const initialChecks = [
  { id: 'smoke', label: 'Smoke test on Android + iOS', done: true },
  { id: 'auth', label: 'Login & token refresh verified', done: true },
  { id: 'blocker', label: 'Zero P0 crash blockers', done: false },
];

export function MagiquipScreen() {
  const [checks, setChecks] = useState(initialChecks);
  const [platform, setPlatform] = useState<'AAB' | 'IPA'>('AAB');
  const [shipped, setShipped] = useState(false);

  const ready = checks.every((item) => item.done);

  const toggle = (id: string) => {
    setShipped(false);
    setChecks((all) => all.map((c) => (c.id === id ? { ...c, done: !c.done } : c)));
  };

  return (
    <>
      <div className="screen-head">
        <p className="screen-title">Release</p>
        <span className={ready ? 'mq-ready' : 'mq-frozen'}>{ready ? 'READY' : 'FROZEN'}</span>
      </div>

      <div className="screen-tabs" role="group" aria-label="Build target">
        {(['AAB', 'IPA'] as const).map((target) => (
          <button
            key={target}
            type="button"
            aria-pressed={platform === target}
            onClick={() => {
              setPlatform(target);
              setShipped(false);
            }}
          >
            {target}
          </button>
        ))}
      </div>

      <div className="mq-build">
        <span>{platform === 'AAB' ? 'android-prod.aab' : 'ios-prod.ipa'}</span>
        <strong>v2.4.1</strong>
        <span>Graph: main → qa-gate</span>
      </div>

      <div className="mq-checks" role="group" aria-label="QA checklist">
        {checks.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.done}
            onClick={() => toggle(item.id)}
          >
            <span className="mq-box" aria-hidden="true">
              {item.done && <Check />}
            </span>
            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className="screen-action"
        disabled={!ready}
        onClick={() => setShipped(true)}
      >
        {shipped ? 'Alerted Slack & Discord' : ready ? 'Promote to testers' : 'Clear QA gate first'}
      </button>
    </>
  );
}

/* 02 — Loyalty: each brand carries its own earning rule. Values are samples. */

const brands = [
  { name: 'Casio', unit: 'Invoice', earn: 120, start: 2480 },
  { name: 'Hamdard', unit: 'Carton', earn: 45, start: 1315 },
  { name: 'Everest', unit: 'Case', earn: 60, start: 3720 },
];

export function KounterScreen() {
  const [brandIndex, setBrandIndex] = useState(0);
  const [logged, setLogged] = useState([0, 0, 0]);
  const brand = brands[brandIndex];
  const count = logged[brandIndex];

  return (
    <>
      <p className="screen-title">Rewards</p>
      <div className="screen-tabs" role="group" aria-label="Brand">
        {brands.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={index === brandIndex}
            onClick={() => setBrandIndex(index)}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className="loyalty-balance">
        <span>Points balance</span>
        <strong aria-live="polite">{(brand.start + count * brand.earn).toLocaleString('en-IN')}</strong>
        <span>
          {brand.unit} earns {brand.earn}
        </span>
      </div>

      <div className="screen-block">
        <p className="screen-label">Load time, relative</p>
        <div className="load-row">
          <span>Before</span>
          <i className="load-bar load-bar-before" />
          <span>100</span>
        </div>
        <div className="load-row">
          <span>After</span>
          <i className="load-bar load-bar-after" />
          <span>50</span>
        </div>
      </div>

      <div className="screen-row">
        <span>Logged this session</span>
        <strong>{count}</strong>
      </div>

      <button
        type="button"
        className="screen-action"
        onClick={() => setLogged((all) => all.map((n, i) => (i === brandIndex ? n + 1 : n)))}
      >
        Log {brand.unit.toLowerCase()}
      </button>
    </>
  );
}

/* 03 — Clinical room: eleven people, one speaker, chat scoped by role. */

const callers = [
  'Consultant',
  'Patient',
  'Cardiology',
  'Nurse lead',
  'Radiology',
  'Pharmacy',
  'Resident',
  'Dietitian',
  'Interpreter',
  'Care desk',
  'Family',
];

const messages = [
  { from: 'Consultant', text: 'Scan is up. Radiology, please confirm.' },
  { from: 'Radiology', text: 'Confirmed. Nothing acute.' },
  { from: 'Pharmacy', text: 'Revised dose is ready to sign.' },
];

const initials = (role: string) =>
  role
    .split(' ')
    .map((word) => word[0].toUpperCase())
    .join('')
    .padEnd(2, role[1])
    .slice(0, 2);

export function OmnivaScreen() {
  const [speaker, setSpeaker] = useState(0);
  const [muted, setMuted] = useState(false);
  const [chat, setChat] = useState(false);

  return (
    <>
      <div className="screen-head">
        <p className="screen-title">Case review</p>
        <span>{callers.length} on call</span>
      </div>

      <div className="call-speaker">
        <b aria-hidden="true">{initials(callers[speaker])}</b>
        <span aria-live="polite">{callers[speaker]}</span>
      </div>

      {chat ? (
        <ul className="call-chat">
          {messages.map((message) => (
            <li key={message.from}>
              <span>{message.from}</span>
              {message.text}
            </li>
          ))}
        </ul>
      ) : (
        <div className="call-grid" role="group" aria-label="Participants">
          {callers.map((role, index) =>
            index === speaker ? null : (
              <button
                key={role}
                type="button"
                aria-label={`Spotlight ${role}`}
                onClick={() => setSpeaker(index)}
              >
                {initials(role)}
              </button>
            ),
          )}
        </div>
      )}

      <div className="call-controls">
        <button
          type="button"
          aria-pressed={muted}
          aria-label="Mute microphone"
          onClick={() => setMuted((value) => !value)}
        >
          {muted ? <MicOff aria-hidden="true" /> : <Mic aria-hidden="true" />}
        </button>
        <button
          type="button"
          aria-pressed={!chat}
          aria-label="Show participants"
          onClick={() => setChat(false)}
        >
          <Video aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-pressed={chat}
          aria-label="Show care team chat"
          onClick={() => setChat(true)}
        >
          <MessageSquare aria-hidden="true" />
        </button>
      </div>
    </>
  );
}

/* 04 — Eligibility: many plots, many crops, one limit. Rates are samples. */

const crops = [
  { name: 'Wheat', rate: 32000 },
  { name: 'Paddy', rate: 38000 },
  { name: 'Mustard', rate: 27000 },
];

export function EKissanScreen() {
  const [plots, setPlots] = useState([
    { crop: 0, acres: 3 },
    { crop: 1, acres: 2 },
  ]);

  const total = plots.reduce((sum, plot) => sum + crops[plot.crop].rate * plot.acres, 0);

  const update = (index: number, change: Partial<{ crop: number; acres: number }>) =>
    setPlots((all) => all.map((plot, i) => (i === index ? { ...plot, ...change } : plot)));

  return (
    <>
      <p className="screen-title">Eligibility</p>
      <ul className="kyc">
        <li>
          <Check aria-hidden="true" /> Aadhaar
        </li>
        <li>
          <Check aria-hidden="true" /> Land record
        </li>
      </ul>

      {plots.map((plot, index) => (
        <div key={index} className="plot">
          <div className="plot-head">
            <span>Plot {index + 1}</span>
            <button
              type="button"
              aria-label={`Plot ${index + 1} crop: ${crops[plot.crop].name}. Change crop`}
              onClick={() => update(index, { crop: (plot.crop + 1) % crops.length })}
            >
              {crops[plot.crop].name}
            </button>
          </div>
          <div className="plot-stepper">
            <button
              type="button"
              aria-label={`Plot ${index + 1}: one acre less`}
              disabled={plot.acres === 1}
              onClick={() => update(index, { acres: plot.acres - 1 })}
            >
              <Minus aria-hidden="true" />
            </button>
            <span>
              {plot.acres} {plot.acres === 1 ? 'acre' : 'acres'}
            </span>
            <button
              type="button"
              aria-label={`Plot ${index + 1}: one acre more`}
              disabled={plot.acres === 12}
              onClick={() => update(index, { acres: plot.acres + 1 })}
            >
              <Plus aria-hidden="true" />
            </button>
          </div>
        </div>
      ))}

      <div className="loan-total">
        <span>Eligible limit</span>
        <strong aria-live="polite">{inr(total)}</strong>
      </div>
      <button
        type="button"
        className="screen-action"
        disabled={plots.length === 3}
        onClick={() => setPlots((all) => [...all, { crop: 2, acres: 1 }])}
      >
        {plots.length === 3 ? 'All plots added' : 'Add a plot'}
      </button>
    </>
  );
}

/* 05 — Checkout: price and tax follow the service. Prices are samples. */

const services = [
  { name: 'Grooming', price: 900 },
  { name: 'Vet visit', price: 700 },
  { name: 'Day care', price: 1200 },
];
const slots = ['10:00', '12:30', '16:00'];

export function PetMojoScreen() {
  const [service, setService] = useState(0);
  const [slot, setSlot] = useState(1);
  const [booked, setBooked] = useState(false);
  const { name, price } = services[service];
  const tax = Math.round(price * 0.18);

  if (booked) {
    return (
      <div className="booked">
        <Check aria-hidden="true" />
        <p className="screen-title">Booked</p>
        <p>
          {name}, today at {slots[slot]}
        </p>
        <button type="button" className="screen-action" onClick={() => setBooked(false)}>
          Change booking
        </button>
      </div>
    );
  }

  return (
    <>
      <p className="screen-title">Book a service</p>
      <div className="service-list" role="group" aria-label="Service">
        {services.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-pressed={index === service}
            onClick={() => setService(index)}
          >
            <span>{item.name}</span>
            <span>{inr(item.price)}</span>
          </button>
        ))}
      </div>

      <p className="screen-label">Today</p>
      <div className="screen-tabs" role="group" aria-label="Time">
        {slots.map((time, index) => (
          <button
            key={time}
            type="button"
            aria-pressed={index === slot}
            onClick={() => setSlot(index)}
          >
            {time}
          </button>
        ))}
      </div>

      <div className="screen-row">
        <span>Tax, 18%</span>
        <span>{inr(tax)}</span>
      </div>
      <div className="screen-row screen-row-total">
        <span>Total</span>
        <strong aria-live="polite">{inr(price + tax)}</strong>
      </div>
      <button type="button" className="screen-action" onClick={() => setBooked(true)}>
        Pay {inr(price + tax)}
      </button>
    </>
  );
}

/* 06 — Moqa Brew: café menu, milk option and pickup order. Sample prices. */

const cafeMenu = [
  { name: 'Cortado', price: 210, note: 'Double shot' },
  { name: 'Flat white', price: 240, note: 'Velvet microfoam' },
  { name: 'Cold brew', price: 260, note: '18h steep' },
];
const milks = ['Whole', 'Oat', 'Almond'];

export function MoqaBrewScreen() {
  const [itemIndex, setItemIndex] = useState(0);
  const [milkIndex, setMilkIndex] = useState(1);
  const [ordered, setOrdered] = useState(false);

  const item = cafeMenu[itemIndex];
  const milkExtra = milkIndex === 0 ? 0 : 30;
  const total = item.price + milkExtra;

  if (ordered) {
    return (
      <div className="booked">
        <Check aria-hidden="true" />
        <p className="screen-title">Brewing</p>
        <p>
          {item.name} · {milks[milkIndex]} milk
        </p>
        <p>Ready for pickup in 6 min</p>
        <button type="button" className="screen-action" onClick={() => setOrdered(false)}>
          New order
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="screen-head">
        <p className="screen-title">Moqa Brew</p>
        <span>Pickup</span>
      </div>

      <div className="service-list" role="group" aria-label="Menu">
        {cafeMenu.map((drink, index) => (
          <button
            key={drink.name}
            type="button"
            aria-pressed={index === itemIndex}
            onClick={() => setItemIndex(index)}
          >
            <span>
              {drink.name}
              <small className="screen-sub">{drink.note}</small>
            </span>
            <span>{inr(drink.price)}</span>
          </button>
        ))}
      </div>

      <p className="screen-label">Milk</p>
      <div className="screen-tabs" role="group" aria-label="Milk">
        {milks.map((milk, index) => (
          <button
            key={milk}
            type="button"
            aria-pressed={index === milkIndex}
            onClick={() => setMilkIndex(index)}
          >
            {milk}
          </button>
        ))}
      </div>

      <div className="screen-row screen-row-total">
        <span>Total</span>
        <strong aria-live="polite">{inr(total)}</strong>
      </div>
      <button type="button" className="screen-action" onClick={() => setOrdered(true)}>
        Order · {inr(total)}
      </button>
    </>
  );
}

/* 07 — 14V Games: multi-game hub with two quick playable modes. */

export function FourteenVScreen() {
  const [mode, setMode] = useState<'grid' | 'reflex'>('grid');
  const [target, setTarget] = useState(4);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'wait' | 'go' | 'done'>('idle');
  const [ms, setMs] = useState<number | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const startedAt = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const hitCell = (idx: number) => {
    if (idx !== target) return;
    setScore((s) => s + 1);
    setTarget((prev) => (prev + ((idx * 3 + 5) % 8) + 1) % 9);
  };

  const startReflex = () => {
    window.clearTimeout(timer.current);
    setPhase('wait');
    setMs(null);
    timer.current = window.setTimeout(() => {
      startedAt.current = performance.now();
      setPhase('go');
    }, 1100);
  };

  const tapReflex = () => {
    if (phase === 'go') {
      setMs(Math.round(performance.now() - startedAt.current));
      setPhase('done');
    } else if (phase === 'wait') {
      window.clearTimeout(timer.current);
      setPhase('idle');
    }
  };

  return (
    <>
      <div className="screen-head">
        <p className="screen-title">14V</p>
        <span>{mode === 'grid' ? `${score} hits` : ms ? `${ms} ms` : 'Hub'}</span>
      </div>

      <div className="screen-tabs" role="group" aria-label="Game">
        <button type="button" aria-pressed={mode === 'grid'} onClick={() => setMode('grid')}>
          Tap Grid
        </button>
        <button type="button" aria-pressed={mode === 'reflex'} onClick={() => setMode('reflex')}>
          Reflex
        </button>
      </div>

      {mode === 'grid' ? (
        <>
          <div className="game-grid" role="group" aria-label="Tap the lit tile">
            {Array.from({ length: 9 }, (_, i) => (
              <button
                key={i}
                type="button"
                className="game-cell"
                aria-pressed={i === target}
                aria-label={i === target ? 'Active target' : 'Tile'}
                onClick={() => hitCell(i)}
              />
            ))}
          </div>
          <button type="button" className="screen-action" onClick={() => setScore(0)}>
            <RotateCcw aria-hidden="true" style={{ display: 'inline', marginRight: '0.35em' }} />
            Reset score
          </button>
        </>
      ) : (
        <>
          <button
            type="button"
            className="reflex-pad"
            data-phase={phase}
            onClick={phase === 'idle' || phase === 'done' ? startReflex : tapReflex}
          >
            {phase === 'idle' && 'Start reflex test'}
            {phase === 'wait' && 'Wait for red…'}
            {phase === 'go' && 'TAP NOW'}
            {phase === 'done' && `${ms} ms · Again`}
          </button>
          <p className="screen-label" style={{ textAlign: 'center' }}>
            2 playable demos · more in build
          </p>
        </>
      )}
    </>
  );
}
