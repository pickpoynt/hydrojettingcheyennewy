import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I know if my pipes need hydro jetting?",
    answer: "Common signs include slow drains, gurgling sounds, frequent clogs, sewage backups, and foul odors. If you notice these issues in your Cheyenne home, call us for professional hydro jetting services to clear your pipes effectively."
  },
  {
    question: "How long does hydro jetting take?",
    answer: "Most hydro jetting jobs can be completed in 1-3 hours depending on complexity. Basic residential jobs take less time, while commercial or severe blockage cases may take longer. We work efficiently to minimize disruption to your daily routine."
  },
  {
    question: "What types of blockages can hydro jetting clear?",
    answer: "Hydro jetting effectively removes grease, mineral buildup, tree roots, sediment, soap scum, and organic matter from pipes. Our high-pressure water systems can handle even the toughest blockages in Cheyenne's plumbing systems."
  },
  {
    question: "Is hydro jetting safe for my pipes?",
    answer: "Yes, when performed by licensed professionals, hydro jetting is safe for most pipe materials including PVC, copper, and cast iron. Our Cheyenne team uses appropriate pressure settings and techniques for your specific plumbing system."
  },
  {
    question: "How much does hydro jetting cost in Cheyenne?",
    answer: "Basic residential hydro jetting starts around $300-600 for standard jobs. Commercial or complex jobs range from $800-2,000. Sewer line cleaning typically costs $500-1,500. We provide free detailed estimates for all hydro jetting projects in Cheyenne."
  },
  {
    question: "Do you offer preventative maintenance services?",
    answer: "Yes, we provide regular maintenance services throughout Cheyenne and Laramie County. Proper maintenance prevents major clogs and extends plumbing system life. Call (877) 792-1410 for scheduled maintenance and professional service."
  },
  {
    question: "How often should I schedule hydro jetting?",
    answer: "Frequency depends on usage and conditions. Most residential properties benefit from annual hydro jetting. Commercial properties may need quarterly or monthly service. Our Cheyenne team provides specific recommendations based on your plumbing system."
  },
  {
    question: "What makes your hydro jetting equipment different?",
    answer: "We use state-of-the-art equipment with up to 4000 PSI pressure and specialized nozzles for different applications. Our advanced technology ensures thorough cleaning while being safe for your pipes. Cheyenne's harsh conditions require professional-grade equipment."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
              Hydro Jetting FAQs
            </h2>
            <p className="text-lg text-slate-600">
              Common questions about hydro jetting services in Cheyenne, WY.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-slate-200">
                <AccordionTrigger className="text-left font-heading font-semibold text-slate-900 hover:text-blue-600 py-4">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-600 pb-4 leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
