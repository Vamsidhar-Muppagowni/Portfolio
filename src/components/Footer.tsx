import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="site-container site-footer">
      <span>{profile.name}</span>
      <a className="text-link" href="#top">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
    </footer>
  );
}
