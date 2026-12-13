"use client";

import { useContext, useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AnimatedScenes } from "./Experience";

const StaggeredMenu = dynamic(() => import("./StaggeredMenu"), { ssr: false });

const navItems = [
  { name: "Home", id: "hero" },
  { name: "About", id: "about" },
  { name: "Themes", id: "themes" },
  { name: "Timeline", id: "timeline" },
  { name: "Prizes", id: "prizes" },
  { name: "Rules", id: "rules" },
  { name: "Organizers", id: "organizers" },
  { name: "FAQ", id: "faq" },
];

const staggeredMenuItems = navItems.map((item) => ({
  label: item.name,
  ariaLabel: `Navigate to ${item.name}`,
  link: `#${item.id}`,
}));

const staggeredSocialItems = [
  { label: "Discord", link: "https://discord.gg/tpESQ4z6" },
  { label: "LinkedIn", link: "https://www.linkedin.com/company/hackjnu-4-0/" },
  { label: "Instagram", link: "https://www.instagram.com/hackjnu4.0/?hl=en" },
  { label: "Email", link: "mailto:hackjnu@jnu.ac.in" },
];

function CompactMenu() {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = () => dialog.current?.close();

  return (
    <header className="compact-header">
      <a href="#hero" aria-label="HackJNU 5.0 Home" className="font-dune">
        HackJNU <span>5.0</span>
      </a>
      <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        Menu <Menu size={20} />
      </button>
      <dialog ref={dialog} aria-label="Site navigation">
        <button type="button" onClick={close}>Close <X size={20} /></button>
        <nav aria-label="Main">
          {navItems.map(({ id, name }) => (
            <a key={id} href={`#${id}`} onClick={close}>
              {name} <ArrowUpRight size={20} aria-hidden="true" />
            </a>
          ))}
        </nav>
        <div>
          {staggeredSocialItems.map(({ label, link }) => (
            <a key={label} href={link} target="_blank" rel="noopener noreferrer" onClick={close}>{label}</a>
          ))}
        </div>
      </dialog>
    </header>
  );
}

export default function Navbar() {
  const animated = useContext(AnimatedScenes);
  if (!animated) return <CompactMenu />;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      <StaggeredMenu
        position="right"
        colors={["#1c0f07", "#3b1e0d", "#090604"]}
        items={staggeredMenuItems}
        socialItems={staggeredSocialItems}
        displaySocials={true}
        displayItemNumbering={true}
        menuButtonColor="#f5e6d3"
        openMenuButtonColor="#f59e0b"
        accentColor="#f59e0b"
        isFixed={true}
      />
    </div>
  );
}
