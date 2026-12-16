"use client";

import { useEffect, useState } from "react";
import { isPromotionActive } from "@/lib/promotion";

/**
 * True while the promotion is running. Checked in the browser after the page
 * loads (pages are pre-built, so the date must be checked on the visitor's side).
 */
export function usePromotion(): boolean {
  const [active, setActive] = useState(false);
  useEffect(() => {
    setActive(isPromotionActive());
  }, []);
  return active;
}
