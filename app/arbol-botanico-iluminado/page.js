import Exhibit from "./Exhibit";
import "./exhibit.css";

export const metadata = {
  title: "The Illuminated Botanical Tree",
  description: "An interactive botanical installation from Universo Nahiara.",
  robots: { index: false, follow: false },
};

export default function BotanicalTreePage() {
  return <Exhibit />;
}
