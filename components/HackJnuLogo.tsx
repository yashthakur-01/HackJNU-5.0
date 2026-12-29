"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

export default function HackJnuLogo() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const about = document.getElementById("about");
    if (!about) return;
    const update = () => setVisible(about.getBoundingClientRect().top <= 1);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <a href="#hero" aria-label="HackJNU 5.0 home" className="hackjnu-logo" style={{ visibility: visible ? "visible" : "hidden" }}>
      <Image src="/textures/hackjnu-logo-transparent.webp" width={56} height={56} alt="" loading="eager" unoptimized />
      <span aria-hidden="true" className="font-dune logo-wordmark">HackJNU<span className="logo-edition">5.0</span></span>
    </a>
  );
}
