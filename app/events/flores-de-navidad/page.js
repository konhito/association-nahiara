import Link from "next/link";
import spanish from "../../../messages/es.json";
import ChristmasFlowersAnnouncement from "../../components/ChristmasFlowersAnnouncement";

export const metadata = {
  title: "Las Flores de la Navidad en el Mundo | Asociación Nahiara",
  description: "Exposición botánica y Árbol Botánico Iluminado en Plaza de Balos, el 18 y el 23 de diciembre de 2026.",
};

export default function ChristmasFlowersEventPage() {
  return (
    <main lang="es" className="min-h-screen bg-[#1a3a2f] text-[#fff9eb]">
      <nav aria-label="Eventos" className="mx-auto max-w-6xl px-5 pt-6 sm:px-8">
        <Link href="/events" className="text-[#f4d58c] underline underline-offset-4">
          Volver a eventos y talleres
        </Link>
      </nav>
      <ChristmasFlowersAnnouncement locale="es" content={spanish.christmasFlowers} heading="h1" />
    </main>
  );
}
