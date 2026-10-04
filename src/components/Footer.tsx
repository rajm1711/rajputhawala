import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { personalDetails } from "@/data/resumeData";
export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <Link className="wordmark" href="/">
            raj<span className="wordmark-dot">.</span>
            <span className="wordmark-name">puthawala</span>
          </Link>
          <p>Thoughtful interfaces. Solid foundations.</p>
          <a className="text-link" href={`mailto:${personalDetails.email}`}>
            Say hello <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Raj Puthawala</span>
          <div>
            <Link href="/about#experience">For hiring teams</Link>
            <Link href="/case-studies">Case studies</Link>
            <a href={personalDetails.github} target="_blank" rel="noreferrer">
              GitHub <span className="sr-only">(opens in a new tab)</span>
            </a>
            <a href={personalDetails.linkedin} target="_blank" rel="noreferrer">
              LinkedIn <span className="sr-only">(opens in a new tab)</span>
            </a>
          </div>
          <span>Surat, India · Working remotely</span>
        </div>
      </div>
    </footer>
  );
}
