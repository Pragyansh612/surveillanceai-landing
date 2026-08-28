import Link from "next/link";
import { LiveDot } from "@/components/ui/LiveDot";
import { Reveal } from "@/components/ui/Reveal";
import styles from "./Footer.module.css";

const COLUMNS: { title: string; links: { href: string; label: string }[] }[] = [
  {
    title: "PRODUCT",
    links: [
      { href: "/product#detection", label: "Detection & recognition" },
      { href: "/product#rules", label: "Zones & rules" },
      { href: "/product#alerts", label: "Alerts & incidents" },
      { href: "/product#attendance", label: "Attendance" },
      { href: "/product#assistant", label: "AI assistant" },
    ],
  },
  {
    title: "SOLUTIONS",
    links: [
      { href: "/solutions#schools", label: "Schools & campuses" },
      { href: "/solutions#factory", label: "Factories & warehouses" },
      { href: "/solutions#residential", label: "Residential" },
      { href: "/solutions#retail", label: "Retail & malls" },
      { href: "/solutions#gate", label: "Gates & perimeter" },
    ],
  },
  {
    title: "SECURITY",
    links: [
      { href: "/security#access", label: "Access control" },
      { href: "/security#encryption", label: "Encryption at rest" },
      { href: "/security#audit", label: "Audit & evidence" },
      { href: "/security#compliance", label: "Compliance" },
    ],
  },
  {
    title: "RESOURCES",
    links: [
      { href: "/how-it-works", label: "How it works" },
      { href: "/how-it-works#deploy", label: "Deployment" },
      { href: "/#see", label: "Live demo view" },
      { href: "/#deploy", label: "Free tier" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="wrap">
        <div className={styles.top}>
          <Reveal className={styles.brandCol}>
            <Link href="/" className={styles.brand}>
              <span className={styles.brandDot} />
              <span className={styles.brandName}>SurveillanceAI</span>
            </Link>
            <p className={styles.tagline}>
              On-premise video intelligence. Detection, rules and incidents running on
              infrastructure you own.
            </p>
            <a href="mailto:hello@surveillanceai.io" className={styles.contact}>
              hello@surveillanceai.io
            </a>
          </Reveal>

          {COLUMNS.map((col, i) => (
            <Reveal key={col.title} delay={(i + 1) * 60} className={styles.col}>
              <div className={styles.colTitle}>{col.title}</div>
              <div className={styles.colLinks}>
                {col.links.map((l) => (
                  <Link key={l.href} href={l.href}>
                    {l.label}
                  </Link>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <div className={styles.bottom}>
          <span className={styles.copy}>
            © {year} SurveillanceAI. All rights reserved.
          </span>
          <div className={styles.bottomRight}>
            <LiveDot label="ALL SYSTEMS NOMINAL" />
            <span className={styles.tag}>SELF-HOSTED · RTSP / ONVIF</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
