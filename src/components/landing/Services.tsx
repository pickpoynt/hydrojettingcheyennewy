import { Wrench, Home, Settings, Shield, AlertTriangle, Clock, DollarSign, RotateCcw } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Garbage Disposal Repair",
    description: "Expert repair services for jammed, noisy, or malfunctioning garbage disposals in Missoula homes. Fast diagnosis and reliable fixes to restore your kitchen's functionality.",
    link: "#disposal-info"
  },
  {
    icon: Shield,
    title: "New Disposal Installation",
    description: "Professional garbage disposal installation with proper plumbing and electrical connections. We handle all permits and ensure code compliance for your Missoula kitchen.",
    link: "#disposal-info"
  },
  {
    icon: Settings,
    title: "Disposal Replacement",
    description: "Complete disposal replacement services including removal of old units and installation of new, energy-efficient models. Upgrade to quieter, more powerful disposal units.",
    link: "#disposal-info"
  },
  {
    icon: AlertTriangle,
    title: "Emergency Disposal Service",
    description: "24/7 emergency garbage disposal repair for urgent situations. Fast response to clear jams, fix leaks, and restore your kitchen's functionality immediately.",
    link: "#disposal-info"
  },
  {
    icon: Home,
    title: "Commercial Disposal Services",
    description: "Specialized garbage disposal services for Missoula restaurants, offices, and commercial facilities. Handle high-volume disposal needs and commercial-grade equipment.",
    link: "#disposal-info"
  },
  {
    icon: RotateCcw,
    title: "Disposal Maintenance",
    description: "Regular maintenance services to keep your garbage disposal running smoothly. Preventive care extends equipment life and prevents costly emergency repairs.",
    link: "#disposal-info"
  },
  {
    icon: Clock,
    title: "Clogged Disposal Service",
    description: "Expert unclogging services for severely jammed or blocked garbage disposals. Safe removal of debris without damaging your unit or plumbing system.",
    link: "#disposal-info"
  },
  {
    icon: DollarSign,
    title: "Free Cost Estimates",
    description: "Detailed written estimates for all garbage disposal projects. Transparent pricing with no hidden fees. Competitive rates for Missoula homeowners and businesses.",
    link: "#disposal-info"
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Garbage Disposal Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Professional garbage disposal repair and installation services for Missoula homes and businesses. Expert disposal solutions for reliable kitchen functionality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 justify-center">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-slate-50 border border-slate-100 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <a href={service.link}>
                  <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center mb-4 group-hover:bg-green-600 transition-colors">
                    <Icon className="w-6 h-6 text-green-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-slate-900 mb-2 group-hover:text-green-600 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
