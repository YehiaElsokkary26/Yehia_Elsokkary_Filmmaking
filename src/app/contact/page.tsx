import type { Metadata } from "next";
import CallSheet from "@/components/CallSheet";
import { EMAIL, INSTAGRAM } from "@/content/projects";

export const metadata: Metadata = { title: "Book a shoot" };

export default function Contact() {
  return (
    <section className="relative overflow-hidden">
      <div className="leak" aria-hidden="true" />
      <div className="relative mx-auto flex max-w-[1800px] flex-wrap gap-x-24 gap-y-14 px-4 pt-32 sm:px-10 sm:pt-40">
        <div className="flex-[1_1_400px]">
          <h1 className="display text-[clamp(88px,12vw,200px)] leading-[0.8] tracking-[-0.04em]">
            <span className="rise">Book a</span>
            <br />
            <span className="rise rise-2 display-i">shoot.</span>
          </h1>
          <p className="mt-9 max-w-[36ch] text-xl">Fill in the call sheet, or skip it and write to me directly.</p>
          <dl className="mt-7 grid grid-cols-[auto_1fr] gap-x-7 gap-y-3 text-lg">
            <dt className="text-dim">Email</dt>
            <dd><a href={`mailto:${EMAIL}`} className="border-b border-burn">{EMAIL}</a></dd>
            <dt className="text-dim">Instagram</dt>
            <dd><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@yehia.elsokkaryy</a></dd>
            <dt className="text-dim">Based in</dt>
            <dd>Cairo, Egypt</dd>
          </dl>
        </div>
        <div className="max-w-[820px] flex-[2_1_560px]">
          <CallSheet />
        </div>
      </div>
    </section>
  );
}
