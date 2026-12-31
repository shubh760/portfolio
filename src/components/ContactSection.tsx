import { useState } from 'react';
import type { FormEvent } from 'react';
import { profile, resumeFilename, resumeUrl } from '../data/portfolio';
import { useCopy } from '../utils/useCopy';

const copyLabel = { idle: 'Copy address', copied: 'Copied', failed: 'Copy blocked, select it instead' };

export default function ContactSection() {
  const { state, copy } = useCopy(profile.email);
  const [draft, setDraft] = useState<string | null>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name')).trim();
    const email = String(data.get('email')).trim();
    const brief = String(data.get('brief')).trim();
    const subject = encodeURIComponent(`Brief from ${name}`);
    const body = encodeURIComponent(`${brief}\r\n\r\n${name}\r\n${email}`);
    const href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setDraft(href);
    window.location.href = href;
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="shell">
        <h2 id="contact-title" className="closer">
          Just one
          <span>
            text away<span className="signal-text">.</span>
          </span>
        </h2>

        <div className="contact-grid">
          <div className="contact-direct">
            <p className="lede">Tell me what needs to ship.</p>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button type="button" className="text-link" onClick={copy}>
              <span aria-live="polite">{copyLabel[state]}</span>
            </button>
            <ul className="contact-lines">
              <li>
                <span>Phone</span>
                <a href={profile.phoneHref}>{profile.phone}</a>
              </li>
              <li>
                <span>LinkedIn</span>
                <a href={profile.linkedin} target="_blank" rel="noreferrer">
                  shubham-dutta-27570120a
                </a>
              </li>
              <li>
                <span>Resume</span>
                <a href={resumeUrl} download={resumeFilename}>
                  Download PDF
                </a>
              </li>
            </ul>
          </div>

          <form className="brief" onSubmit={submit}>
            <label>
              Name
              <input name="name" type="text" autoComplete="name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required />
            </label>
            <label>
              What are we building or fixing?
              <textarea name="brief" rows={4} required />
            </label>
            <button type="submit" className="button-solid">
              Open as email
            </button>
            <p className="brief-status" role="status">
              {draft && (
                <>
                  Your mail app should now hold the draft. It is sent when you press send there.{' '}
                  <a className="text-link" href={draft}>
                    Open it again
                  </a>
                </>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
