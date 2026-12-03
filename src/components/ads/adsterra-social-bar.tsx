"use client";

import { useEffect } from "react";
import { ADSTERRA } from "@/constants/ads";

/**
 * Adsterra Social Bar — deferred until idle so it does not compete with LCP.
 */
export function AdsterraSocialBar() {
  useEffect(() => {
    const src = ADSTERRA.socialBar.scriptSrc;
    if (document.querySelector(`script[src="${src}"]`)) return;

    let cancelled = false;
    let idleId = 0;
    let timer = 0;

    const inject = () => {
      if (cancelled || document.querySelector(`script[src="${src}"]`)) return;
      const el = document.createElement("script");
      el.async = true;
      el.dataset.cfasync = "false";
      el.src = src;
      el.dataset.adNetwork = "adsterra";
      el.dataset.adFormat = "social-bar";
      document.body.appendChild(el);
    };

    const schedule = () => {
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(inject, { timeout: 4000 });
      } else {
        timer = window.setTimeout(inject, 2500);
      }
    };

    if (document.readyState === "complete") {
      schedule();
    } else {
      window.addEventListener("load", schedule, { once: true });
    }

    return () => {
      cancelled = true;
      window.removeEventListener("load", schedule);
      if (idleId && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return null;
}
