import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Contact() {
  return (
    <section id="contact" className="site-container contact-section" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div>
          <h2 id="contact-title">Get in touch</h2>
          <p>Open to software engineering and applied AI internships.</p>
        </div>
        <div className="action-row contact-actions">
          <a className="button button-primary" href={`mailto:${profile.email}`}>
            <Mail size={17} aria-hidden="true" /> Email me
          </a>
          <a className="button button-outline" href={profile.linkedin}>
            <Linkedin size={17} aria-hidden="true" /> LinkedIn <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <a className="button button-outline" href={profile.github}>
            <Github size={17} aria-hidden="true" /> GitHub <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
