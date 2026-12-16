import { EMAIL, INSTAGRAM } from "@/content/projects";

export default function SiteFooter() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="mx-auto flex max-w-[1800px] flex-wrap justify-between gap-x-8 gap-y-4 px-4 py-8 text-dim sm:px-10 sm:pb-12">
        <a href={`mailto:${EMAIL}`} className="text-bone">
          {EMAIL}
        </a>
        <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
          Instagram
        </a>
        <span>Cairo, Egypt</span>
      </div>
    </footer>
  );
}
