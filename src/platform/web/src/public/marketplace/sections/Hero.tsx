import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRightIcon } from "lucide-react";
import { TextileSculpture } from "../components/TextileSculpture";

export function Hero() {
  return (
    <section className="tc-hero">
      <div className="tc-hero-content">
        <motion.span
          className="tc-kicker"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          The World&apos;s Trusted Knitwear Marketplace
        </motion.span>
        <motion.h1
          className="tc-hero-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          THE WORLD&apos;S
          <br />
          KNITWEAR
          <br />
          <span className="tc-text-accent">NETWORK.</span>
        </motion.h1>
        <motion.p
          className="tc-hero-sub"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
        >
          One trusted platform connecting buyers, manufacturers and innovation
          across Tirupur.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
        >
          <Link className="tc-hero-cta" to="/join">
            Enter Marketplace <ArrowRightIcon size={18} />
          </Link>
        </motion.div>
      </div>
      <div className="tc-hero-sculpture">
        <div className="tc-sculpture-canvas">
          <div className="tc-sculpture-glow" />
          <TextileSculpture />
        </div>
      </div>
    </section>
  );
}
