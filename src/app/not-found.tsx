import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return <section className="not-found container"><span className="not-found-code">404 <i>—</i> THAT PAGE ISN’T ON PRESS</span><h1>Looks like this<br /><em>print went astray.</em></h1><p>The page you’re looking for may have moved or no longer exists.</p><div><Link href="/" className="button button-dark"><ArrowLeft size={15} /> Back to home</Link><Link href="/contact" className="button button-text">Talk to us <ArrowUpRight size={15} /></Link></div></section>;
}
