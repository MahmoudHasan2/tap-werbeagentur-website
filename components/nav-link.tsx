import * as React from "react";
import Link from "next/link";

/** Pages served by the server itself (Tap-Link) need a normal page load. */
export function NavLink({ href, ...props }: React.ComponentProps<"a"> & { href: string }) {
  if (href.startsWith("/tap-link")) return <a href={href} {...props} />;
  return <Link href={href} {...props} />;
}
