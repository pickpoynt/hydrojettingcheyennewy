import { Shield, Droplets, Clock, Home, HardHat, DollarSign } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Licensed Plumbers",
    description: "Our leak detection technicians are licensed New Mexico plumbers with specialized training in advanced leak detection technology. We follow strict safety protocols and industry standards for accurate results."
  },
  {
    icon: Droplets,
    title: "Water System Experts",
    description: "We specialize in leak detection for all types of water systems including residential, commercial, and irrigation. Our team understands the critical importance of early leak detection in Albuquerque's unique conditions."
  },
  {
    icon: Home,
    title: "Albuquerque Community Focused",
    description: "We understand Albuquerque's unique plumbing challenges, from desert climate effects to aging infrastructure. Our local expertise ensures solutions tailored to Bernalillo County properties."
  },
  {
    icon: HardHat,
    title: "Emergency Response",
    description: "We provide 24/7 emergency leak detection services because water damage can't wait. Fast response times to locate leaks quickly and minimize property damage."
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description: "We provide detailed written estimates before work begins with no hidden fees. Our competitive pricing includes all equipment use and professional consultation for complete leak detection services."
  },
  {
    icon: Clock,
    title: "Reliable Service",
    description: "We respect your time with punctual appointments and efficient leak detection. Most leak locations can be identified in one visit, with immediate reporting of findings and repair recommendations."
  }
];

const stats = [
  { number: "500+", label: "Leaks Detected" },
  { number: "100%", label: "Licensed Plumbers" },
  { number: "24/7", label: "Emergency Service" },
  { number: "Local", label: "Albuquerque" }
];

const WhyUs = () => {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Why Albuquerque Chooses Our Leak Detection Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Combining leak detection expertise with local knowledge to deliver reliable leak detection services that protect Albuquerque families and businesses from water damage.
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
