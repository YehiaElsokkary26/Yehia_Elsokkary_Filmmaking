"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { sections } from "@/content/projects";

/** Sits over the top of every page's hero. On phones the links collapse into an orange full-screen menu. */
export default function SiteHeader() {
  const pathname = usePathname();
  // The menu belongs to the page it was opened on, so navigating closes it without an effect.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (v: boolean) => setOpenOn(v ? pathname : null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const current = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex max-w-[1800px] items-center justify-between gap-6 px-4 py-4 sm:px-10 sm:py-6">
        <Link href="/" className="font-serif text-[22px] font-bold italic sm:text-[26px]">
          Yehia Elsokkary
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-[15px] font-medium lg:flex">
          {sections.map((s) => (
            <Link
              key={s.slug}
              href={`/${s.slug}`}
              aria-current={current(`/${s.slug}`) ? "page" : undefined}
              className={current(`/${s.slug}`) ? "text-burn" : ""}
            >
              {s.name}
            </Link>
          ))}
          <Link href="/about" aria-current={current("/about") ? "page" : undefined} className={current("/about") ? "text-burn" : ""}>
            About
          </Link>
          <Link href="/contact" className="rounded-full bg-burn px-[18px] py-2 font-bold text-black hover:bg-bone hover:text-black">
            Book a shoot
          </Link>
        </nav>

        <button
          type="button"
          className="min-h-11 min-w-11 text-base font-semibold lg:hidden"
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(true)}
        >
          Menu
        </button>
      </div>

      {open && (
        <nav id="menu" aria-label="Main" className="menu-open fixed inset-0 z-50 flex flex-col bg-burn px-4 py-4 text-black lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-serif text-[22px] font-bold italic">Yehia Elsokkary</span>
            <button type="button" className="min-h-11 min-w-11 font-semibold" onClick={() => setOpen(false)}>
              Close
            </button>
          </div>
          <ul className="mt-16 flex flex-col gap-1 font-serif text-[clamp(44px,13vw,72px)] font-black leading-none tracking-tight">
            {sections.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`} className="hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-10 flex flex-col gap-3 text-xl font-semibold">
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/contact" className="hover:text-white">Book a shoot</Link></li>
          </ul>
        </nav>
      )}
    </header>
  );
}
