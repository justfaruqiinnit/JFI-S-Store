"use client";

import { Link } from "@/components/site/Link";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";


const faqs = [
  { q: "How do JFI pieces fit?", a: <>Our hoodies, sweatshirts and tees have a relaxed fit. If you're between sizes or prefer a closer fit, size down. See our <Link to="/size-guide">size guide</Link>.</> },
  { q: "Where do you deliver?", a: <>We currently deliver within the United Kingdom. See <Link to="/delivery">delivery information</Link>.</> },
  { q: "Can I return my order?", a: <>Yes — you can return unworn items within 14 days of delivery. See <Link to="/returns">returns and refunds</Link>.</> },
  { q: "Do I need an account to shop?", a: <>An account lets you save items to your wishlist and see your order history. <Link to="/auth">Create one here</Link>.</> },
  { q: "How do I care for my JFI clothing?", a: "Wash at 30°C inside out with similar colours, don't tumble dry, and iron on the reverse avoiding prints." },
  { q: "How can I contact you?", a: <>Send us a message through our <Link to="/contact">contact page</Link> and we'll get back to you.</> },
];

export default function Faq() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <p className="text-xs font-bold uppercase tracking-[0.4em] text-brand">Help</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight md:text-5xl">Frequently asked questions</h1>
      <Accordion type="single" collapsible className="mt-10">
        {faqs.map((f) => (
          <AccordionItem key={f.q} value={f.q}>
            <AccordionTrigger className="text-left text-base font-bold">{f.q}</AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground [&_a]:font-semibold [&_a]:text-brand">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
