import { Download } from "lucide-react";
import { profile } from "@/data/portfolio";

const navigation = [
  { label: "Projects", id: "projects" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

export default function Navbar({ home = false }: { home?: boolean }) {
  return (
    <header className="site-header">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-container site-header-inner">
        <a className="brand" href="/" aria-label={`${profile.name}, home`}>
          <span className="brand-mark" aria-hidden="true">VM</span>
          <span>Vamsidhar</span>
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          {navigation.map(({ label, id }) => (
            <a key={id} href={`${home ? "" : "/"}#${id}`}>{label}</a>
          ))}
        </nav>
        <a className="button button-outline header-resume" href={profile.resume} download>
          <Download size={16} aria-hidden="true" /> Résumé
        </a>
      </div>
    </header>
  );
}
