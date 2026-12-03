import type { Metadata } from "next";
import { CuriosityMap } from "@/components/home/curiosity-map";
import { DimensionsSection } from "@/components/home/dimensions-section";
import { FieldNotes } from "@/components/home/field-notes";
import { Hero } from "@/components/home/hero";
import { LabSection } from "@/components/home/lab-section";
import { NowSection } from "@/components/home/now-section";

const description =
  "Work, experiments, field notes and a living snapshot. Mauritz Erick, Melbourne.";

export const metadata: Metadata = {
  title: { absolute: "Mauritz Erick" },
  description,
  openGraph: {
    title: "Mauritz Erick",
    description,
    url: "/",
    siteName: "Mauritz Erick",
    locale: "en_AU",
    type: "website",
  },
};

export default function HomePage() {
  return (
    <div className="home">
      <Hero />
      <DimensionsSection />
      <LabSection />
      <CuriosityMap />
      <FieldNotes />
      <NowSection />
    </div>
  );
}
