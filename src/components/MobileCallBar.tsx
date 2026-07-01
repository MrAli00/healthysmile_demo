import { business, waLink } from "@/lib/business";

export default function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex border-t border-stone-light bg-paper shadow-[0_-4px_16px_rgba(30,36,32,0.08)] md:hidden">
      <a
        href={business.phoneHref}
        className="flex flex-1 items-center justify-center gap-2 bg-terracotta py-3 text-sm font-semibold text-paper"
      >
        Call Now
      </a>
      <a
        href={waLink("Hi, I have a dental emergency and need help.")}
        className="flex flex-1 items-center justify-center gap-2 bg-patina py-3 text-sm font-semibold text-paper"
      >
        WhatsApp
      </a>
    </div>
  );
}
