import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I know if my faucet needs professional installation?",
    answer: "Common signs include persistent leaks, low water pressure, difficulty turning handles, mineral buildup, or outdated fixtures that no longer function properly. If you notice any of these issues in your Sioux Falls home, call us immediately for professional faucet installation."
  },
  {
    question: "How long does faucet installation take?",
    answer: "Most faucet installations can be completed in 1-3 hours depending on complexity. Simple kitchen faucet replacements take less time, while bathroom renovations or custom installations may take longer. We work efficiently to minimize disruption to your daily routine."
  },
  {
    question: "What causes faucets to develop problems?",
    answer: "Common causes include worn-out washers and seals, mineral buildup from hard water, loose connections, damaged cartridges, and general wear from frequent use. Regular maintenance can prevent many of these common faucet issues."
  },
  {
    question: "Can I replace my own faucet?",
    answer: "While DIY faucet replacement is possible, professional installation ensures proper sealing, correct water pressure, and code compliance. Improper installation can lead to leaks, water damage, and voided warranties. Our Sioux Falls plumbers guarantee quality installation."
  },
  {
    question: "How much does faucet installation cost in Sioux Falls?",
    answer: "Basic faucet installation starts around $150-300 for standard fixtures. Premium or specialty faucets range from $300-500. Bathroom installations typically cost $200-400. We provide free detailed estimates for all faucet projects in Sioux Falls."
  },
  {
    question: "Do you offer same-day faucet installation?",
    answer: "Yes, we provide same-day faucet installation services throughout Sioux Falls and Minnehaha County. Plumbing needs can be urgent. Call (877) 792-1410 for fast scheduling and professional service."
  },
  {
    question: "What types of faucets do you install?",
    answer: "We install all types including kitchen faucets, bathroom sink faucets, shower fixtures, bathtub spouts, and commercial fixtures. From basic models to high-end designer faucets, our Sioux Falls team handles every installation professionally."
  },
  {
    question: "How long do faucets typically last?",
    answer: "With proper maintenance, quality faucets typically last 15-20 years. Factors affecting lifespan include water quality, usage frequency, and regular cleaning. If your Sioux Falls faucet is over 15 years old and experiencing frequent issues, replacement may be more cost-effective."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
              Faucet Installation FAQs
            </h2>
            <p className="text-lg text-slate-600">
              Common questions about faucet installation services in Sioux Falls, SD.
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
