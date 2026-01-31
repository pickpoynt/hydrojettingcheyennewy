import { Shield, Wrench, Clock, Home, HardHat, DollarSign } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Licensed Plumbers",
    description: "Our sewer line repair technicians are licensed Iowa plumbers with specialized training in sewer system repair and replacement. We follow strict safety protocols and local building codes for proper installation."
  },
  {
    icon: Wrench,
    title: "Sewer System Experts",
    description: "We specialize in all types of sewer line repairs including residential, commercial, and municipal systems. Our team understands the critical importance of proper sewer function for health and property protection."
  },
  {
    icon: Home,
    title: "Des Moines Community Focused",
    description: "We understand Des Moines' unique sewer challenges, from aging infrastructure to soil conditions. Our local expertise ensures solutions tailored to Des Moines metro properties."
  },
  {
    icon: HardHat,
    title: "Emergency Response",
    description: "We provide 24/7 emergency sewer repair services because sewer backups can't wait. Fast response times to restore your sewer function and prevent property damage and health hazards."
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description: "We provide detailed written estimates before work begins with no hidden fees. Our competitive pricing includes all materials, labor, and permits for complete sewer line repair services."
  },
  {
    icon: Clock,
    title: "Reliable Service",
    description: "We respect your time with punctual appointments and efficient sewer repair services. Most repairs can be completed in one visit, with immediate testing to ensure proper operation."
  }
];

const stats = [
  { number: "300+", label: "Sewer Lines Repaired" },
  { number: "100%", label: "Licensed Plumbers" },
  { number: "24/7", label: "Emergency Service" },
  { number: "Local", label: "Des Moines" }
];

const WhyUs = () => {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Why Des Moines Chooses Our Sewer Line Repair Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Combining sewer expertise with local knowledge to deliver reliable sewer line repair services that keep Des Moines families and businesses waste systems running smoothly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={index}
                className="bg-white border border-slate-100 rounded-xl p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 rounded-lg bg-orange-50 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-orange-600" />
                </div>
                <h3 className="text-xl font-heading font-bold text-slate-900 mb-3">
                  {reason.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 bg-white border border-slate-100 rounded-xl p-8 shadow-sm">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-heading font-bold text-orange-600 mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
