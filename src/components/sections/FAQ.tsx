import React from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from '@/components/ui/badge';

const faqs = [
  {
    q: "How to prepare for ISSB?",
    a: "Preparation at The Forces Academy involves psychological screening, personality assessment, leadership outdoor tasks (GTO), and individual interviews conducted by retired officers to ensure you're board-ready."
  },
  {
    q: "What is the fee structure?",
    a: "Our fee varies based on the course duration and program (Initial Test vs ISSB Full Course). Please contact our admission office via WhatsApp for the latest fee schedule."
  },
  {
    q: "Is hostel facility available?",
    a: "Yes, we provide premium hostel facilities for students coming from outside the city, including secure accommodation and healthy meals."
  },
  {
    q: "What is the duration of the course?",
    a: "Standard ISSB courses typically last 2-3 weeks, while Initial Test preparation can range from 1 to 2 months depending on the candidate's proficiency."
  },
  {
    q: "Are online classes available?",
    a: "Yes, we offer specialized online modules for initial academic test preparation, though physical training and mock ISSB tasks are recommended to be done on-site."
  }
];

export const FAQ = () => {
  return (
    <section className="py-24 bg-secondary/20">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <Badge variant="outline" className="border-accent text-accent">SUPPORT</Badge>
          <h2 className="text-4xl font-black">Frequently Asked Questions</h2>
        </div>

        <Accordion type="single" collapsible className="w-full space-y-4">
          {faqs.map((faq, idx) => (
            <AccordionItem key={idx} value={`item-${idx}`} className="border border-white/10 rounded-lg px-6 bg-background/40">
              <AccordionTrigger className="text-left font-bold text-lg hover:no-underline hover:text-accent transition-colors">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};