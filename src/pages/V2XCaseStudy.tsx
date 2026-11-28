import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { v2xProject } from "@/data/portfolio";

const workflow = ["Detect an incident", "Score ambulances at the edge", "Dispatch and broadcast", "Reroute traffic"];

export default function V2XCaseStudy() {
  return (
    <div className="portfolio" id="top">
      <Navbar />
      <main id="main-content" className="site-container case-study" tabIndex={-1}>
        <a className="text-link case-back" href="/#projects">
          <ArrowLeft size={17} aria-hidden="true" /> Back to projects
        </a>
        <header className="case-intro">
          <p className="eyebrow">Edge Computing · Team Project</p>
          <h1>{v2xProject.title}</h1>
          <p className="intro-summary">Selecting an ambulance and clearing traffic after a simulated road incident.</p>
          <ul className="tech-list" aria-label="Technologies">
            {v2xProject.stack.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <a className="button button-outline" href={v2xProject.github}>
            <Github size={17} aria-hidden="true" /> View source <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </header>
        <div className="case-body">
          <section aria-labelledby="case-problem">
            <h2 id="case-problem">The problem</h2>
            <p>The ambulance closest to an incident may be stuck in traffic or unavailable. The team built a SUMO prototype to explore how a roadside edge node could choose a responder and notify surrounding traffic.</p>
          </section>
          <section aria-labelledby="case-contribution">
            <h2 id="case-contribution">My contribution</h2>
            <p>I implemented the ambulance selection module. Its fitness function scores candidates using readiness, distance to the incident, fuzzy congestion estimates, and proximity within the road network. A genetic algorithm uses these scores to select a responder.</p>
          </section>
          <section aria-labelledby="case-workflow">
            <h2 id="case-workflow">How the system works</h2>
            <ol className="case-flow">
              {workflow.map((step, index) => (
                <li key={step}>
                  {step}
                  {index < workflow.length - 1 && <ArrowRight size={16} aria-hidden="true" />}
                </li>
              ))}
            </ol>
            <p>SUMO models traffic and incidents. TraCI gives the Python controller access to vehicle locations and routes. After an incident, the simulation dispatches the selected ambulance, broadcasts the alert, and reroutes affected traffic.</p>
          </section>
          <section aria-labelledby="case-evaluation">
            <h2 id="case-evaluation">SUMO evaluation</h2>
            <p>The team used a four-block road network to check incident detection, ambulance selection, and rerouting. The project report shows a run where the system dispatched an ambulance and reassigned routes for vehicles affected by the incident.</p>
            <figure className="case-figure">
              <img src={v2xProject.image} alt={v2xProject.imageAlt} width="1061" height="770" loading="lazy" />
              <figcaption>Traffic network captured in SUMO for the team project report.</figcaption>
            </figure>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
