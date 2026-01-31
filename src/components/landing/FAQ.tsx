import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I know if I have a hidden water leak?",
    answer: "Common signs include unexpectedly high water bills, damp spots on walls or floors, mold growth, musty odors, the sound of running water when all fixtures are off, and unusually green patches in your yard. If you notice any of these signs in your Albuquerque property, call us immediately for professional leak detection."
  },
  {
    question: "How long does leak detection take?",
    answer: "Most leak detection services can be completed in 2-4 hours. The exact time depends on the complexity of the leak location and the detection methods required. Underground leaks or slab leaks may take longer but our advanced equipment provides accurate results efficiently."
  },
  {
    question: "What methods do you use for leak detection?",
    answer: "We use advanced technology including acoustic listening devices, thermal imaging cameras, pressure testing equipment, and electronic leak locators. Our methods are non-invasive and can pinpoint leaks behind walls, under slabs, or underground without causing property damage."
  },
  {
    question: "Can you detect leaks without breaking walls or floors?",
    answer: "Yes, our advanced leak detection technology allows us to locate most leaks without damaging your property. We use acoustic sensors, thermal imaging, and electronic equipment to pinpoint exact leak locations. When excavation is necessary, we minimize disruption and restore affected areas."
  },
  {
    question: "How much does leak detection cost in Albuquerque?",
    answer: "Basic leak detection starts around $150-300 for initial assessment. Advanced detection including comprehensive system analysis ranges from $300-600. Emergency service calls have a $100 trip fee. We provide free estimates and detailed reporting of all findings."
  },
  {
    question: "Do you offer emergency leak detection services?",
    answer: "Yes, we provide 24/7 emergency leak detection services throughout Albuquerque and Bernalillo County. Water leaks can cause significant damage quickly. Call (877) 792-1410 anytime for immediate emergency response."
  },
  {
    question: "What types of leaks can you detect?",
    answer: "We detect all types of water leaks including underground supply line leaks, slab foundation leaks, irrigation system leaks, pipe joint failures, fixture leaks, and commercial plumbing leaks. Our equipment works on various pipe materials including copper, PVC, PEX, and galvanized steel."
  },
  {
    question: "Do you help with insurance claims for water damage?",
    answer: "Yes, we provide professional documentation including detailed leak reports, photographic evidence, and repair cost estimates for insurance claims. Our certified reports help streamline the claims process and ensure proper compensation for water damage repairs."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
              Leak Detection FAQs
            </h2>
            <p className="text-lg text-slate-600">
              Common questions about leak detection services in Albuquerque, NM.
            </p>
          </div>

          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-slate-200">
                <AccordionTrigger className="text-left font-heading font-semibold text-slate-900 hover:text-orange-600 py-4">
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
