import type { Metadata } from "next";
import { ContactCta, PageIntro, ProductsSection } from "@/components/site";
export const metadata: Metadata = { title: "Products", description: "Explore print formats and packaging products offered by AMSG." };
export default function ProductsPage() { return <><PageIntro eyebrow="Print in every form" title={<>Made to make<br /><em>a mark.</em></>} copy="Explore a few of the print formats AMSG can help bring to life. Every project starts with your goals and specifications." /><ProductsSection /><ContactCta /></>; }
