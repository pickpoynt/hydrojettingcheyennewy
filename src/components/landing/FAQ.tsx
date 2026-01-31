import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I know if my garbage disposal needs repair?",
    answer: "Common signs include grinding or humming noises, foul odors, failure to turn on, jammed blades, water leaks around the unit, or complete failure to operate. If you notice any of these issues in your Missoula kitchen, call us immediately for professional disposal repair."
  },
  {
    question: "How long does garbage disposal repair take?",
    answer: "Most garbage disposal repairs can be completed in 1-2 hours. Simple jam clearing or adjustment takes less time, while motor replacement or complex repairs may take longer. We work efficiently to restore your kitchen's functionality as quickly as possible."
  },
  {
    question: "What causes garbage disposals to fail?",
    answer: "Common causes include jammed blades from improper items, motor burnout from overuse, worn-out components, electrical issues, and plumbing connections that loosen over time. Regular maintenance can prevent many of these problems."
  },
  {
    question: "Can I use my sink while the disposal is broken?",
    answer: "Yes, you can still use your sink for washing dishes and general use, but avoid putting food waste down the drain until your disposal is repaired. Food particles can accumulate and cause clogs in your plumbing system."
  },
  {
    question: "How much does garbage disposal repair cost in Missoula?",
    answer: "Basic disposal repair starts around $125-250 for simple fixes like jam clearing. Motor replacement or complex repairs range from $250-400. New disposal installation costs $300-500 including all materials and permits. We provide free detailed estimates."
  },
  {
    question: "Do you offer emergency garbage disposal repair?",
    answer: "Yes, we provide 24/7 emergency garbage disposal repair services throughout Missoula and Missoula County. Kitchen disruptions require immediate attention. Call (877) 792-1410 anytime for emergency service."
  },
  {
    question: "What shouldn't I put in my garbage disposal?",
    answer: "Avoid putting fibrous materials like corn husks, celery, or onion skins, grease, coffee grounds, eggshells, bones, or metal objects in your disposal. These items can damage blades, clog the system, or cause mechanical failure."
  },
  {
    question: "How long do garbage disposals last?",
    answer: "With proper maintenance, garbage disposals typically last 8-12 years. Factors affecting lifespan include usage frequency, types of food processed, and regular cleaning. If your Missoula disposal is over 8 years old and having frequent issues, replacement may be more cost-effective."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
              Garbage Disposal FAQs
            </h2>
            <p className="text-lg text-slate-600">
              Common questions about garbage disposal repair services in Missoula, MT.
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
