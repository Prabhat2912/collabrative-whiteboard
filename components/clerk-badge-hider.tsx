"use client";

import { useEffect } from "react";

const DEV_BADGE_SELECTOR = ".cl-developmentModeBadge";

function stripDevBadges(root: ParentNode = document) {
  // Only the official stable badge class — never guessed hashed classes,
  // never text-content climbing. Those matched large Clerk containers
  // and hid entire cards.
  try {
    root.querySelectorAll?.(DEV_BADGE_SELECTOR)?.forEach((el) => el.remove());
  } catch {
    /* ignore selector errors */
  }
}

/**
 * Mount once near the app root. Removes Clerk's "Development mode"
 * badge label where it appears. Deliberately conservative: it only
 * removes the badge element itself, never parents, so Clerk cards,
 * dialogs, and portals are always left intact.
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
