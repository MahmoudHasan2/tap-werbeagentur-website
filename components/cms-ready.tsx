"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

/** Tells the dashboard runtime (/cms.php) that React has finished, and again after every page change. */
export function CmsReady() {
  const pathname = usePathname();
  React.useEffect(() => {
    const w = window as { __cmsReady?: boolean; __cmsRefresh?: () => void };
    w.__cmsReady = true;
    w.__cmsRefresh?.();
  }, [pathname]);
  return null;
}
