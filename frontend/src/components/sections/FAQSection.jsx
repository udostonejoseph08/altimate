import React from 'react';
import { ChevronDown } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../ui/accordion';
import { faqs } from '../../data/mock';

const FAQSection = () => {
  return (
    <section id="faq" className="py-24 bg-[#0B0D13] relative">
      <div className="container-ts relative z-10">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-[#007AFF]/10 text-[#007AFF] text-sm font-medium mb-4">
            Got Questions?
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Frequently Asked <span className="gradient-text">Questions</span>
          </h2>
          <p className="text-[#A0A0A0] text-lg max-w-2xl mx-auto">
            Everything you need to know about ToolSuite.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq) => (
              <AccordionItem
                key={faq.id}
                value={`item-${faq.id}`}
                className="bg-[#1A1D24] border border-[#2A2D35] rounded-xl px-6 overflow-hidden data-[state=open]:border-[#007AFF]/30"
              >
                <AccordionTrigger className="text-white text-left font-medium hover:no-underline py-5 [&[data-state=open]>svg]:rotate-180">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-[#A0A0A0] pb-5 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Contact CTA */}
        <div className="mt-12 text-center">
          <p className="text-[#6B7280] text-sm mb-4">
            Still have questions? We're here to help.
          </p>
          <a
            href="mailto:support@toolsuite.com"
            className="inline-flex items-center gap-2 text-[#007AFF] hover:text-[#61DAFB] transition-colors font-medium"
          >
            Contact Support
            <ChevronDown className="w-4 h-4 rotate-[-90deg]" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
