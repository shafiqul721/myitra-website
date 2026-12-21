"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Search, ShoppingCart, User, X } from "lucide-react";
import { useCart } from "@/lib/cart";
import Logo from "./Logo";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/why-choose-us", label: "Why Choose Us" },
  { href: "/stories", label: "Stories" },
  { href: "/catalog", label: "Catalog" },
  { href: "/contact", label: "Contact Us" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { count } = useCart();

  return (
    <header className="bg-forest font-nav text-cream">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link href="/" aria-label="MYITRA home">
          <Logo />
        </Link>
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <div className="bg-cream/30">
        <div className="mx-auto flex max-w-7xl flex-col px-6 md:flex-row md:items-center md:justify-between">
          <ul className={`${open ? "flex" : "hidden"} flex-col gap-2 py-3 md:flex md:flex-row md:gap-5 lg:gap-10`}>
            {links.map(({ href, label }) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`text-base underline-offset-8 lg:text-xl hover:underline ${active ? "underline" : ""}`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-5 py-3">
            <Link href="/cart" aria-label={`Cart, ${count} item${count === 1 ? "" : "s"}`} className="relative">
              <ShoppingCart size={26} />
              {count > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-leaf px-1 text-xs font-bold text-white">
                  {count}
                </span>
              )}
            </Link>
            <Link href="/catalog" aria-label="Search"><Search size={26} /></Link>
            <Link href="/login" aria-label="Account"><User size={26} /></Link>
          </div>
        </div>
      </div>
    </header>
  );
}
