"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

function NavLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isActive =
    pathname === href ||
    (href !== "/" && pathname?.startsWith(href));

  return (
    <Button
      asChild
      variant={isActive ? "secondary" : "ghost"}
      size="sm"
      className={cn(
        "font-medium",
        isActive && "pointer-events-none"
      )}
    >
      <Link href={href}>{children}</Link>
    </Button>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b  bg-background/80 backdrop-blur ">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="space-y-0.5">
          <Link
            href="/"
            className="text-xl font-bold tracking-tight"
          >
            SwiftCart
          </Link>
          <p className="text-xs text-muted-foreground">
             Fast, reliable deliveries across campus
          </p>
        </div>
        <nav className="flex items-center gap-2">
          <NavLink href="/items">Items</NavLink>
          <NavLink href="/orders">Orders</NavLink>
          <NavLink href="/partners">Partners</NavLink>
        </nav>
      </div>
    </header>
  );
}
