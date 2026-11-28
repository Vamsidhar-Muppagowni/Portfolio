import { ArrowUpRight } from "lucide-react";
import { certification, skills } from "@/data/portfolio";

export default function About() {
  return (
    <section id="about" className="site-container page-section about-section" aria-labelledby="about-title">
      <div className="section-heading">
        <h2 id="about-title">About me</h2>
      </div>
      <div className="about-grid">
        <div>
          <p className="about-summary">
            I’m a computer science student interested in turning models and algorithms into tools people can use.
            My projects have taken me from training and evaluating computer vision models to building web and mobile interfaces.
          </p>
          <div className="about-detail">
            <h3>Education</h3>
            <p><strong>Amrita Vishwa Vidyapeetham</strong></p>
            <p>B.Tech in Computer Science & Engineering</p>
            <p>Coimbatore · 2023–Present · CGPA 6.85</p>
          </div>
          <div className="about-detail">
            <h3>Certification</h3>
            <p><a className="text-link" href={certification.url}>{certification.title} <ArrowUpRight size={15} aria-hidden="true" /></a></p>
            <p>{certification.issuer}</p>
          </div>
        </div>
        <div className="skills-panel">
          <h3>Technical skills</h3>
          <dl>
            {skills.map(({ group, items }) => (
              <div className="skill-row" key={group}>
                <dt>{group}</dt>
                <dd>{items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
