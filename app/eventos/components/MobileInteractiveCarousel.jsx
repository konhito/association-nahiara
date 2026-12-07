"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const labels = {
  en: ["Artwork gallery", "Previous artwork", "Next artwork"],
  es: ["Galería de obras", "Obra anterior", "Obra siguiente"],
  de: ["Kunstgalerie", "Vorheriges Werk", "Nächstes Werk"],
  fr: ["Galerie d’œuvres", "Œuvre précédente", "Œuvre suivante"],
  it: ["Galleria delle opere", "Opera precedente", "Opera successiva"],
  zh: ["作品画廊", "上一件作品", "下一件作品"],
};

export default function MobileInteractiveCarousel({
  showcaseClassName = "",
  trackClassName = "",
  children,
  items,
  renderCard,
  locale = "en",
}) {
  const viewportRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [gallery, previous, next] = labels[locale] || labels.en;

  const updateEdges = () => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const start = viewport.scrollLeft <= 2;
    const end = viewport.scrollLeft + viewport.clientWidth >= viewport.scrollWidth - 2;
    setEdges((current) => current.start === start && current.end === end ? current : { start, end });
  };

  useEffect(() => {
    const viewport = viewportRef.current;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(viewport);
    if (viewport.firstElementChild) observer.observe(viewport.firstElementChild);
    return () => observer.disconnect();
  }, []);

  const move = (direction) => {
    const viewport = viewportRef.current;
    const [first, second] = viewport.firstElementChild.children;
    const step = second ? second.offsetLeft - first.offsetLeft : viewport.clientWidth;
    viewport.scrollBy({
      left: direction * step,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  };

  const buttonClass = "flex size-11 items-center justify-center rounded-md border border-[#d6b56d]/60 text-[#f5e6bd] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-35";

  return (
    <div className={showcaseClassName}>
      <div className="mb-3 flex justify-end gap-2 px-4">
        <button type="button" className={buttonClass} aria-label={previous} disabled={edges.start} onClick={() => move(-1)}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" className={buttonClass} aria-label={next} disabled={edges.end} onClick={() => move(1)}>
          <ChevronRight aria-hidden="true" />
        </button>
      </div>
      <div
        ref={viewportRef}
        role="region"
        aria-label={gallery}
        tabIndex={0}
        onScroll={updateEdges}
        className="snap-x snap-proximity scroll-px-4 overflow-x-auto overscroll-x-contain px-4 pb-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#f5e6bd] [scrollbar-color:#b88a32_transparent]"
      >
        <div className={`${trackClassName} [&>*]:snap-start`}>
          {children || items.map((item, index) => (
            <div key={item.key ?? index} className="shrink-0">
              {renderCard(item, index)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
