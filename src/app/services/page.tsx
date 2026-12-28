import type { Metadata } from "next";
import { PageIntro, ServicesSection, ContactCta } from "@/components/site";
export const metadata: Metadata = { title: "Services", description: "Explore AMSG printing and packaging service categories." };
export default function ServicesPage() { return <><PageIntro eyebrow="What we do" title={<>Print solutions for<br /><em>every impression.</em></>} copy="A selection of printing and packaging services AMSG can help you explore. Bring your brief and we’ll talk through the right fit." /><ServicesSection /><ContactCta /></>; }
