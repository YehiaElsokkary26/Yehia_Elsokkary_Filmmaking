"use client";

import { useState } from "react";
import { EMAIL } from "@/content/projects";

const TYPES = ["Campaign", "Fashion or lookbook", "Creative direction", "Social content", "Music video", "Something else"];

/**
 * The contact form, laid out like a production call sheet.
 * Until an email service is connected, sending opens the visitor's email app with the sheet filled in.
 */
export default function CallSheet() {
  const [type, setType] = useState(TYPES[0]);
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const line = (label: string, key: string) => `${label}: ${(f.get(key) as string) || "-"}`;
    const body = [
      line("Name", "name"),
      line("Email", "email"),
      line("Brand or production", "brand"),
      `Type of shoot: ${type}`,
      line("Shoot date", "date"),
      line("Location", "location"),
      line("Budget", "budget"),
      "",
      (f.get("idea") as string) || "",
    ].join("\n");
    const subject = `Call sheet: ${type}${f.get("brand") ? ` for ${f.get("brand")}` : ""}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div role="status" className="zoom-in pt-5">
        <p className="font-semibold text-burn">Your email app should now be open with the call sheet filled in</p>
        <p className="display mt-3 text-[clamp(72px,9vw,120px)] leading-[0.85]">
          Almost a <span className="display-i">wrap.</span>
        </p>
        <p className="mt-5 max-w-[46ch] text-bone/80">
          Press send there and it goes to {EMAIL}. If nothing opened, email that address directly.
        </p>
        <button type="button" onClick={() => setSent(false)} className="mt-6 min-h-11 font-semibold underline decoration-burn underline-offset-4">
          Back to the call sheet
        </button>
      </div>
    );
  }

  const field = "w-full border-0 bg-transparent py-0.5 font-serif text-[clamp(20px,2vw,26px)] text-bone placeholder:italic placeholder:text-bone/30 focus:shadow-[inset_0_-2px_0_#FF5B14] focus:outline-none";
  const row = "grid grid-cols-1 items-baseline gap-x-6 gap-y-1 border-b border-line py-4 sm:grid-cols-[190px_1fr]";
  const label = "text-[15px] text-dim";

  return (
    <form onSubmit={submit} className="border border-line bg-sheet px-5 pb-9 pt-7 sm:px-8">
      <div className="flex items-baseline justify-between border-b-2 border-burn pb-3.5">
        <span className="font-serif text-[40px] font-semibold italic">Call sheet</span>
        <span className="text-dim">About a minute</span>
      </div>
      <div className={row}><label htmlFor="cs-name" className={label}>Your name</label><input id="cs-name" name="name" required autoComplete="name" className={field} /></div>
      <div className={row}><label htmlFor="cs-email" className={label}>Email</label><input id="cs-email" name="email" type="email" required autoComplete="email" className={field} /></div>
      <div className={row}><label htmlFor="cs-brand" className={label}>Brand or production</label><input id="cs-brand" name="brand" placeholder="Optional" className={field} /></div>
      <fieldset className={row}>
        <legend className={`${label} float-left`}>Type of shoot</legend>
        <div className="flex flex-wrap gap-2">
          {TYPES.map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={type === t}
              onClick={() => setType(t)}
              className={`min-h-11 rounded-full border px-[18px] font-semibold ${type === t ? "border-burn bg-burn text-black" : "border-bone/35 hover:border-bone"}`}
            >
              {t}
            </button>
          ))}
        </div>
      </fieldset>
      <div className={row}><label htmlFor="cs-date" className={label}>Shoot date</label><input id="cs-date" name="date" placeholder="A date, a month, or flexible" className={field} /></div>
      <div className={row}><label htmlFor="cs-loc" className={label}>Location</label><input id="cs-loc" name="location" placeholder="Cairo, Egypt, abroad" className={field} /></div>
      <div className={row}><label htmlFor="cs-budget" className={label}>Budget</label><input id="cs-budget" name="budget" placeholder="Optional" className={field} /></div>
      <div className={row}><label htmlFor="cs-idea" className={label}>The idea</label><textarea id="cs-idea" name="idea" rows={3} className={`${field} resize-y`} /></div>
      <button type="submit" className="group mt-8 inline-flex min-h-16 items-center gap-3.5 rounded-full bg-bone pl-3 pr-8 text-lg font-bold text-black hover:bg-burn">
        <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full bg-burn group-hover:bg-black group-hover:text-burn" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 16 16"><path d="M1 8h12M8 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
        </span>
        Send call sheet
      </button>
    </form>
  );
}
