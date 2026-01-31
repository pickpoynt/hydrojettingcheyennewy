import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How do I know if my sewer line needs professional repair?",
    answer: "Common signs include slow drains throughout your home, gurgling sounds from toilets, sewage backups, foul odors, soggy patches in your yard, or unusually green grass over sewer lines. If you notice any of these issues in your Des Moines property, call us immediately for professional sewer line repair."
  },
  {
    question: "How long does sewer line repair take?",
    answer: "Most sewer line repairs can be completed in 1-3 days depending on complexity. Trenchless repairs take less time than traditional excavation methods. Emergency backups are prioritized and addressed immediately. We work efficiently to restore your sewer system functionality as quickly as possible."
  },
  {
    question: "What causes sewer lines to fail?",
    answer: "Common causes include tree root infiltration, ground shifting, pipe corrosion, joint failures, blockages from debris, and aging infrastructure. Iowa's clay soil conditions and seasonal temperature changes can accelerate sewer line deterioration. Regular maintenance can prevent many of these problems."
  },
  {
    question: "Can sewer line problems wait to be repaired?",
    answer: "No, sewer line issues should never be delayed. Backups pose serious health risks, property damage, and can worsen existing problems. Sewage exposure creates unsanitary conditions and potential legal liabilities. Our Des Moines plumbers provide immediate emergency response services."
  },
  {
    question: "How much does sewer line repair cost in Des Moines?",
    answer: "Basic sewer line repair starts around $3,000-6,000 for localized fixes. Trenchless pipe lining costs $80-250 per foot. Complete sewer line replacement ranges from $5,000-15,000 depending on length and accessibility. We provide free detailed estimates for all sewer projects in Des Moines."
  },
  {
    question: "Do you offer emergency sewer repair services?",
    answer: "Yes, we provide 24/7 emergency sewer repair services throughout Des Moines and Polk County. Sewer backups require immediate attention. Call (877) 792-1410 anytime for emergency service and rapid response to restore your sewer system."
  },
  {
    question: "What sewer repair methods do you use?",
    answer: "We use modern trenchless technology including pipe bursting and cured-in-place pipe lining, plus traditional excavation when necessary. Our Des Moines team selects the most appropriate method based on your specific sewer line conditions and property requirements."
  },
  {
    question: "How long do sewer line repairs typically last?",
    answer: "With proper installation and quality materials, modern sewer line repairs typically last 25-50 years. Trenchless repairs often provide longer-lasting solutions than traditional methods. Factors affecting longevity include soil conditions, maintenance, and proper system usage."
  }
];

const FAQ = () => {
  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
              Sewer Line Repair FAQs
            </h2>
            <p className="text-lg text-slate-600">
              Common questions about sewer line repair services in Des Moines, IA.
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
