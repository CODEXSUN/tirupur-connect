import { ArrowLeftIcon, Globe2Icon, ShieldCheckIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

export function ConnectAuthLayout({ children, title }: { children: ReactNode; title: string }) {
  return (
    <main className="connect-auth-page">
      <motion.section
        aria-label={title}
        className="connect-auth-shell"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link className="connect-auth-back" to="/">
          <ArrowLeftIcon /> Back to marketplace
        </Link>
        <div className="connect-auth-brand">
          <span>TC</span>
          <div>
            <strong>Tirupur Connect</strong>
            <small>Global knitwear network</small>
          </div>
        </div>
        <div className="connect-auth-card">
          <header>
            <span>
              <Globe2Icon />
            </span>
            <h1>Welcome back.</h1>
            <p>Sign in to continue building business without borders.</p>
          </header>
          {children}
          <footer>
            <ShieldCheckIcon />
            <span>Protected business access</span>
          </footer>
        </div>
      </motion.section>
    </main>
  );
}
