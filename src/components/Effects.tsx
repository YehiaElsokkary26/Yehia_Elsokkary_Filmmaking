"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getProject, getSection } from "@/content/projects";

const labelFor = (path: string) => {
  if (path === "/") return "Now showing";
  if (path === "/about") return "About";
  if (path === "/contact") return "Book a shoot";
  if (path.startsWith("/work/")) return getProject(path.slice(6))?.title ?? "";
  return getSection(path.slice(1))?.name ?? "";
};

/**
 * Two site-wide effects:
 * - an orange wipe carrying the page name, on first load and on every route change;
 * - a custom cursor (mouse only) that grows into "Play" or "View" over elements with data-cursor.
 */
export default function Effects() {
  const pathname = usePathname();
  const cursor = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  // No wipe on the first load (it would only delay the page); it plays on every navigation after that.
  const [firstPath] = useState(pathname);
  const [navigated, setNavigated] = useState(false);
  if (!navigated && pathname !== firstPath) setNavigated(true);

  // Cursor: moved through a ref so the mouse never re-renders React. Shown only once html.has-cursor is set.
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || calm) return;
    document.documentElement.classList.add("has-cursor");
    let last = "";
    const move = (e: MouseEvent) => {
      const el = cursor.current;
      if (el) el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      const t = (e.target as Element | null)?.closest?.("[data-cursor]");
      const next = t?.getAttribute("data-cursor") ?? "";
      if (next !== last) {
        last = next;
        setLabel(next);
      }
    };
    const leave = () => {
      if (cursor.current) cursor.current.style.transform = "translate3d(-200px, -200px, 0)";
    };
    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  const big = Boolean(label);

  return (
    <>
      {/* Keyed by the path, so every navigation mounts a fresh wipe that plays once and ends fully collapsed. */}
      {navigated && (
        <div key={pathname} aria-hidden="true" className="wipe pointer-events-none fixed inset-0 z-[90] flex items-center justify-center bg-burn text-black">
          <span className="wipe-t font-serif text-[clamp(56px,10vw,160px)] font-medium italic leading-none tracking-tight">{labelFor(pathname)}</span>
        </div>
      )}
      <div
          ref={cursor}
          aria-hidden="true"
          className="cursor-dot pointer-events-none fixed left-0 top-0 z-[95]"
          style={{ transform: "translate3d(-200px, -200px, 0)" }}
        >
          <div
            className="flex items-center justify-center rounded-full font-bold text-black transition-all duration-200 ease-out"
            style={{
              width: big ? 104 : 14,
              height: big ? 104 : 14,
              marginLeft: big ? -52 : -7,
              marginTop: big ? -52 : -7,
              fontSize: big ? 15 : 0,
              background: big ? "#FF5B14" : "#F2EADD",
              mixBlendMode: big ? "normal" : "difference",
            }}
          >
            {label}
          </div>
        </div>
    </>
  );
}
