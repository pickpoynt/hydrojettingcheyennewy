import { Wrench, Home, Settings, Shield, AlertTriangle, Clock, DollarSign, RotateCcw, Zap } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Residential Hydro Jetting",
    description: "High-pressure water jetting services for residential properties in Cheyenne. Clear clogs, buildup, and blockages from your home's plumbing system.",
    link: "#hydro-jetting-info"
  },
  {
    icon: Shield,
    title: "Commercial Pipe Cleaning",
    description: "Professional hydro jetting services for businesses, restaurants, and commercial facilities throughout Cheyenne and Wyoming.",
    link: "#hydro-jetting-info"
  },
  {
    icon: Settings,
    title: "Sewer Line Hydro Jetting",
    description: "Advanced sewer line cleaning using high-pressure water jetting to remove roots, buildup, and blockages from main sewer lines.",
    link: "#hydro-jetting-info"
  },
  {
    icon: Zap,
    title: "Preventative Maintenance",
    description: "Regular hydro jetting maintenance to prevent major clogs and extend the life of your plumbing system in Wyoming's challenging conditions.",
    link: "#hydro-jetting-info"
  },
  {
    icon: Home,
    title: "Emergency Drain Clearing",
    description: "24/7 emergency hydro jetting services for urgent drain and sewer line blockages in the Cheyenne area.",
    link: "#hydro-jetting-info"
  },
  {
    icon: AlertTriangle,
    title: "Root Intrusion Removal",
    description: "Specialized hydro jetting techniques to remove tree roots and organic buildup that commonly affect Wyoming properties.",
    link: "#hydro-jetting-info"
  },
  {
    icon: Clock,
    title: "Same-Day Service",
    description: "Reliable same-day hydro jetting services for urgent situations. Fast scheduling and professional service to minimize disruption to your daily routine.",
    link: "#hydro-jetting-info"
  },
  {
    icon: DollarSign,
    title: "Free Cost Estimates",
    description: "Detailed written estimates for all hydro jetting projects. Transparent pricing with no hidden fees. Competitive rates for Cheyenne homeowners and businesses.",
    link: "#hydro-jetting-info"
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Hydro Jetting Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Professional hydro jetting and high-pressure pipe cleaning services for Cheyenne homes and businesses. Expert drain clearing and preventative maintenance solutions.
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
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-600 transition-colors">
                    <Icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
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
