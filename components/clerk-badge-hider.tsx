"use client";

import { useEffect } from "react";

// Pinned band wrapper, verified against the live ClerkJS v6 DOM
// (p.cl-internal-1wqdbb4 > div.cl-internal-1635k98 > div.cl-footerItem).
const DEV_BADGE_WRAPPER_SELECTOR = ".cl-footerItem > div.cl-internal-1635k98";
const DEV_BADGE_SELECTOR = ".cl-developmentModeBadge";
const DEV_BADGE_TEXT = "development mode";

function stripDevBadges(root: ParentNode = document) {
  try {
    root.querySelectorAll?.(DEV_BADGE_WRAPPER_SELECTOR)?.forEach((el) => el.remove());
    root.querySelectorAll?.(DEV_BADGE_SELECTOR)?.forEach((el) => el.remove());
  } catch {
    /* ignore selector errors */
  }

  // Airtight fallback: remove the band only when it contains nothing but
  // the label itself; otherwise remove just the label leaf. A container
  // holding anything else can never match, so cards are always safe.
  const scope = root instanceof Element ? root : document.body;
  if (!scope) return;
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  const hits: Text[] = [];
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if ((node.nodeValue ?? "").trim().toLowerCase() === DEV_BADGE_TEXT) {
      hits.push(node);
    }
  }
  // Airtight fallback: climb at most two levels (band wrapper, then its
  // footer strip), removing the highest ancestor whose entire text is just
  // the label. A node holding anything else can never match, so the card
  // and neighboring rows (e.g. the Sign up row) are always safe.
  hits.forEach((node) => {
    const host = node.parentElement;
    if (!host) return;
    let target: Element = host;
    let cursor: Element | null = host.parentElement;
    for (let i = 0; i < 2 && cursor; i++) {
      if ((cursor.textContent ?? "").trim().toLowerCase() !== DEV_BADGE_TEXT) {
        break;
      }
      target = cursor;
      cursor = cursor.parentElement;
    }
    target.remove();
  });
}

/**
 * Mount once near the app root. Removes Clerk's "Development mode"
 * badge (label + striped band) wherever it appears — SignIn, SignUp,
 * switchers, dialogs, portals. Conservative by construction: selectors
 * are pinned to the verified badge elements, and the text fallback only
 * ever removes a node whose entire text is the label.
 */
export const ClerkBadgeHider = () => {
  useEffect(() => {
    stripDevBadges();

    const observer = new MutationObserver((mutations) => {
      for (const m of mutations) {
        m.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) stripDevBadges(node);
        });
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });
    return () => observer.disconnect();
  }, []);

  return null;
};
