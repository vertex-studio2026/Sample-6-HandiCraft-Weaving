import { useState } from "react";
import { IconChevron } from "./Icons";

export default function Accordion({
  items,
}: {
  items: { title: string; content: React.ReactNode }[];
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="divide-y divide-charcoal/10 border-y border-charcoal/10">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.title}>
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between py-4 text-left cursor-pointer group"
            >
              <span
                className={`text-[14px] uppercase tracking-[0.18em] transition-colors ${
                  isOpen ? "text-terra" : "text-charcoal group-hover:text-terra"
                }`}
              >
                {item.title}
              </span>
              <IconChevron
                width={16}
                height={16}
                className={`transition-transform duration-300 ${isOpen ? "rotate-180 text-terra" : "text-cocoa/50"}`}
              />
            </button>
            <div
              className={`grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="pb-5 text-[14px] leading-relaxed text-cocoa/85">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
