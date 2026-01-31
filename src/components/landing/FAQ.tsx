import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I know if my home needs a water softener?",
    answer: "Common signs include soap scum buildup, spots on dishes and glassware, stiff laundry, dry skin and hair, and reduced effectiveness of soaps and detergents. You may also notice scale buildup in pipes, water heaters, and appliances. If you notice these issues in your Omaha home, call us for professional water softener installation."
  },
  {
    question: "How long does water softener installation take?",
    answer: "Most water softener installations can be completed in 2-4 hours depending on complexity. Basic systems take less time, while whole-house systems or custom installations may take longer. We work efficiently to minimize disruption to your daily routine."
  },
  {
    question: "What types of water softeners do you install?",
    answer: "We install various systems including traditional salt-based ion exchange softeners, salt-free water conditioners, magnetic systems, and reverse osmosis options. Our Omaha team helps you select the best solution based on your water hardness, usage, and preferences."
  },
  {
    question: "Can I install a water softener myself?",
    answer: "While DIY installation is possible, professional installation ensures proper sizing, correct plumbing connections, and optimal performance. Improper installation can lead to leaks, poor performance, and voided warranties. Our Omaha plumbers guarantee quality installation."
  },
  {
    question: "How much does water softener installation cost in Omaha?",
    answer: "Basic water softener installation starts around $400-800 for standard systems. Premium or high-capacity systems range from $1,000-2,500. Commercial installations typically cost $2,000-5,000. We provide free detailed estimates for all water softener projects in Omaha."
  },
  {
    question: "Do you offer water softener maintenance services?",
    answer: "Yes, we provide regular maintenance services throughout Omaha and Douglas County. Proper maintenance extends system life and maintains performance. Call (877) 792-1410 for scheduled maintenance and professional service."
  },
  {
    question: "How often should I add salt to my water softener?",
    answer: "Salt addition frequency depends on system capacity, water usage, and hardness levels. Most systems need salt added every 6-8 weeks for average family use. Our Omaha team provides specific guidance based on your system and water conditions."
  },
  {
    question: "How long do water softeners typically last?",
    answer: "With proper maintenance, quality water softeners typically last 10-15 years. Salt-based systems often last longer than alternative systems. Factors affecting lifespan include water chemistry, usage frequency, and regular maintenance."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
              Water Softener Installation FAQs
            </h2>
            <p className="text-lg text-slate-600">
              Common questions about water softener installation services in Omaha, NE.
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
