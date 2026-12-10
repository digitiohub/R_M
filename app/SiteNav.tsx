"use client";

import { useState } from "react";

/** Shared by every page. `home` makes the anchors in-page links. */
export default function SiteNav({ home = false }: { home?: boolean }) {
  const [menu, setMenu] = useState(false);
  const prefix = home ? "" : "/";
  return (
    <nav className="nav shell">
      <a className="logo" href={home ? "#top" : "/"} aria-label="RetentionMax home"><img src="/retentionmax-logo.png" alt="RetentionMax" width="404" height="176" /></a>
      <button className="menu" onClick={() => setMenu(!menu)} aria-label="Toggle navigation" aria-expanded={menu}>MENU</button>
      <div className={`links ${menu ? "open" : ""}`}>
        <a href="/services">Services</a><a href="/about">About</a><a href={`${prefix}#process`}>Process</a><a href="/blog">Blog</a>
      </div>
      <a href={home ? "#audit" : "/free-retention-audit"} className="nav-cta">Free retention audit <span aria-hidden="true">↗</span></a>
    </nav>
  );
}
