"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, UsersRound, X } from "lucide-react";
import Image from "next/image";
import ContactLinks from "./ContactLinks";

const sections = ["About", "Tracks", "Timeline", "Prizes", "FAQ"];

export default function Navbar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState("");
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const nodes = [...sections, "Community"].map((s) => document.getElementById(s.toLowerCase())!);
    function update() {
      setSolid(scrollY > 32);
      const current = nodes.filter((el) => el.getBoundingClientRect().top < innerHeight * 0.38);
      setActive(current.at(-1)?.id ?? "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const close = () => dialog.current?.close();
  const items = sections.map((name) => (
    <a
      key={name}
      href={"#" + name.toLowerCase()}
      onClick={close}
      aria-current={active === name.toLowerCase() ? "location" : undefined}
    >
      {name}
    </a>
  ));
  return (
    <header className={solid ? "solid" : ""}>
      <div className="top wrap">
        <a href="#hero" aria-label="HackJNU 5.0 home" className="brand">
          <Image width={62} height={62} loading="eager" src="/emblem.webp" alt="" />
          HackJNU
        </a>
        <nav aria-label="Main">{items}</nav>
        <a className="community-link" href="#community">
          <UsersRound size={17} /> Join Community
        </a>
        <button
          className="menu"
          aria-label="Open navigation"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          <Menu />
        </button>
      </div>
      <dialog ref={dialog} aria-label="Navigation">
        <button aria-label="Close navigation" onClick={close}>
          <X />
        </button>
        <nav aria-label="Mobile">
          {items}
          <a href="#community" onClick={close}>
            Join Community
          </a>
        </nav>
        <ContactLinks compact />
      </dialog>
    </header>
  );
}
