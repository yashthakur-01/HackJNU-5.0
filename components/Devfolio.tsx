"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Script from "next/script";
import { ArrowUpRight } from "lucide-react";
import { devfolioSlug, links } from "@/app/event";

const subscribe = () => () => {};
function supportsEmbed() {
  return location.hostname === "localhost" || location.protocol === "https:";
}

// Mounted once by the root layout. Devfolio does not support HTTP previews
// on 127.0.0.1 or a LAN IP, so those use the direct application link.
export function DevfolioSDK() {
  const enabled = useSyncExternalStore(subscribe, supportsEmbed, () => false);
  return enabled ? <Script strategy="lazyOnload" src="https://apply.devfolio.co/v2/sdk.js" /> : null;
}

export function DevfolioApply() {
  const slot = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!supportsEmbed()) return;
    const abort = new AbortController();
    // The SDK creates its iframe even on an unregistered domain. Its load
    // event alone cannot distinguish a working widget from an empty frame.
    const onMessage = async (event: MessageEvent) => {
      if (event.origin !== "https://apply.devfolio.co" ||
          event.data?.type !== "BUTTON_IFRAME_LOADED" ||
          event.source !== slot.current?.querySelector("iframe")?.contentWindow) return;
      if (location.hostname === "localhost") {
        setReady(true);
        return;
      }
      // Verify this origin is permitted to read the same public event as
      // the SDK before retiring the fallback. Never proxy a denied request.
      try {
        const response = await fetch("https://api.devfolio.co/api/hackathons/" + devfolioSlug,
          { credentials: "omit", signal: abort.signal, referrerPolicy: "no-referrer" });
        if (!response.ok) return;
        const data = await response.json();
        if (data.slug === devfolioSlug && data.uuid && !abort.signal.aborted) setReady(true);
      } catch {
        // A network error or blocked embed leaves the original link usable.
      }
    };
    window.addEventListener("message", onMessage);
    return () => {
      abort.abort();
      window.removeEventListener("message", onMessage);
    };
  }, []);

  return (
    <div ref={slot} className="devfolio-slot" data-ready={ready}>
      <div className="devfolio-widget">
        <div className="apply-button" data-hackathon-slug={devfolioSlug}
          data-button-theme="dark" style={{ height: 44, width: 312 }} />
      </div>
      <a href={links.registration} target="_blank" rel="noopener noreferrer"
        className="dune-btn-solid px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-[0.22em] text-white flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_30px_rgba(245,158,11,0.6)]">
        <span>Apply on Devfolio</span>
        <ArrowUpRight size={16} aria-hidden="true" />
      </a>
    </div>
  );
}
