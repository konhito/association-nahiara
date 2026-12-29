import Image from "next/image";
import { X } from "lucide-react";

const artwork = "/botanical-tree/december-2026";
const credit = (card) => card.name + ", " + card.label;

export default function DecemberSheets({
  locale, rings, selectedAge, chooseRing, gallery, viewer, sheet, openSheet, closeGallery, closeSheet,
}) {
  const spanish = locale === "es";
  const ringLabel = (age) => spanish ? age + " años" : "Age " + age;
  const ring = rings.find(({ ages }) => ages.includes(selectedAge));
  const cards = ring.cards.filter(({ age }) => age === selectedAge || age === null);
  const close = spanish ? "Cerrar" : "Close";

  return (
    <>
      <dialog ref={gallery} className="botanical-dialog botanical-guide december-gallery" aria-labelledby="december-title"
        onClose={closeGallery}>
        <header>
          <h2 id="december-title">{spanish ? "Láminas de diciembre" : "December colouring sheets"}</h2>
          <button type="button" className="botanical-control december-close" onClick={() => gallery.current.close()} aria-label={close}>
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        <label>
          {spanish ? "Buscar por edad" : "Find by age"}
          <select value={selectedAge} onChange={(event) => chooseRing(Number(event.target.value))}>
            {rings.flatMap(({ ages }) => ages.map((age) => (
              <option key={age} value={age}>{ringLabel(age)}</option>
            )))}
          </select>
        </label>
        <div className="december-cards">
          {cards.map((card) => (
            <button type="button" key={card.id} onClick={() => openSheet(card)} aria-haspopup="dialog">
              <Image src={artwork + "/" + card.id + ".webp"} width={200} height={190} alt="" unoptimized />
              <span>{credit(card)}</span>
            </button>
          ))}
        </div>
      </dialog>
      <dialog ref={viewer} className="botanical-dialog december-viewer" aria-labelledby="december-credit" onClose={closeSheet}>
        <header>
          <p id="december-credit">{sheet && credit(sheet)}</p>
          <button type="button" className="botanical-control december-close" onClick={() => viewer.current.close()} aria-label={close}>
            <X size={20} aria-hidden="true" />
          </button>
        </header>
        {sheet && (
          <div className="december-full-sheet">
            <Image src={artwork + "/" + sheet.id + ".jpg"} alt={credit(sheet)} fill unoptimized loading="eager" />
          </div>
        )}
      </dialog>
    </>
  );
}
