"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useScrolled } from "@/hooks/useScrolled";
import { NAV_LINKS } from "@/lib/data";
import styles from "./Nav.module.css";

export function Nav() {
  const pathname = usePathname();
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}>
      <div className={styles.bar}>
        <Link href="/" className={styles.brand} onClick={() => setOpen(false)}>
          <span className={styles.brandDot} />
          <span className={styles.brandName}>SurveillanceAI</span>
        </Link>
        <nav className={styles.links}>
          {NAV_LINKS.map((l) => {
            const active = pathname === l.href || pathname?.startsWith(`${l.href}/`);
            return (
              <Link key={l.href} href={l.href} className={active ? styles.linkActive : undefined}>
                {l.label}
              </Link>
            );
          })}
        </nav>
        <div className={styles.actions}>
          <Link href="/#deploy" className={styles.cta}>
            Start with 4 cameras
          </Link>
          <button
            type="button"
            className={styles.menuBtn}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`${styles.menuIcon} ${open ? styles.menuIconOpen : ""}`} />
          </button>
        </div>
      </div>

      <div className={`${styles.mobilePanel} ${open ? styles.mobilePanelOpen : ""}`}>
        <nav className={styles.mobileLinks}>
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
        <Link href="/#deploy" className={styles.mobileCta} onClick={() => setOpen(false)}>
          Start with 4 cameras
        </Link>
      </div>
    </header>
  );
}
