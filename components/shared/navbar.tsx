"use client";

import Link from "next/link";
import { Building2, Heart, Menu, MessageSquare, UserRound } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";

const links = [
  { href: "/", label: "Browse Hostels" },
  { href: "/roommates", label: "Find a Roommate" },
  { href: "/favorites", label: "Favorites", icon: Heart },
  { href: "/chat", label: "Messages", icon: MessageSquare }
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-ink">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-primary text-white">
            <Building2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>CampusNEST</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="focus-ring rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <ButtonLink href="/login" variant="ghost">
            Login
          </ButtonLink>
          <ButtonLink href="/register/student">
            Register
          </ButtonLink>
          <Link
            href="/landlord/dashboard"
            aria-label="Landlord dashboard"
            className="focus-ring grid h-10 w-10 place-items-center rounded-full border border-border text-gray-700"
          >
            <UserRound className="h-5 w-5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="focus-ring grid h-10 w-10 place-items-center rounded-lg border border-border md:hidden"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      <div
        className={cn(
          "border-t border-border bg-white md:hidden",
          open ? "block" : "hidden"
        )}
      >
        <nav className="container-page flex flex-col gap-1 py-3">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="grid grid-cols-2 gap-2 pt-2">
            <ButtonLink href="/login" variant="secondary">
              Login
            </ButtonLink>
            <ButtonLink href="/register/student">Register</ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
