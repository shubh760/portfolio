import { profile } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer-row">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <ul>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={`mailto:${profile.email}`}>Email</a>
          </li>
          <li>
            <a href={profile.phoneHref}>Phone</a>
          </li>
          <li>
            <a href="#top">Back to top</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
