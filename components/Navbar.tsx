"use client";

import React from "react";
import StaggeredMenu from "./StaggeredMenu";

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

export default function Navbar() {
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
