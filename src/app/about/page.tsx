import type { Metadata } from "next";
import { AboutSection, ContactCta, PageIntro, WhyChooseUs } from "@/components/site";
export const metadata: Metadata = { title: "About AMSG", description: "Learn about AMSG's quality-focused printing and packaging approach." };
export default function AboutPage() { return <><PageIntro eyebrow="Who we are" title={<>Print with purpose.<br /><em>People with a plan.</em></>} copy="AMSG – All Printing Solutions is focused on delivering professional printing and packaging solutions with quality, precision and consistency." /><AboutSection /><WhyChooseUs /><ContactCta /></>; }
