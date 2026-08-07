import { Link } from "@tanstack/react-router";
import { ArrowRightIcon } from "lucide-react";
import { SectionReveal } from "../components/SectionReveal";

export function FinalCTA() {
  return (
    <section className="tc-cta">
      <SectionReveal className="tc-cta-inner">
        <h2>
          Ready to connect with the world&apos;s largest knitwear network?
        </h2>
        <Link className="tc-cta-button" to="/join">
          Enter Marketplace <ArrowRightIcon size={18} />
        </Link>
      </SectionReveal>
    </section>
  );
}
