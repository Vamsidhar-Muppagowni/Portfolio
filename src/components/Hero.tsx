import { ArrowDown, Download } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section className="intro-band" aria-labelledby="intro-title">
      <div className="site-container intro">
        <div className="intro-copy">
          <p className="eyebrow intro-eyebrow">B.Tech Computer Science & Engineering</p>
          <h1 id="intro-title">{profile.name}</h1>
          <p className="intro-summary">I build full-stack applications and applied AI systems.</p>
          <p className="intro-school">Amrita Vishwa Vidyapeetham, Coimbatore</p>
          <div className="action-row intro-actions">
            <a className="button button-primary" href="#projects">
              View Projects <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a className="button button-outline" href={profile.resume} download>
              <Download size={17} aria-hidden="true" /> Download Résumé
            </a>
          </div>
        </div>
        <div className="portrait-frame">
          <img src="/photo.jpg" alt={profile.name} width="1226" height="1600" />
        </div>
      </div>
    </section>
  );
}
