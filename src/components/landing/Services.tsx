import { Wrench, Home, Settings, Shield, AlertTriangle, Clock, DollarSign, RotateCcw } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Sewer Pipe Replacement",
    description: "Complete sewer pipe replacement services using modern materials and techniques. We handle all types of sewer line installations and ensure proper system function in your Des Moines property.",
    link: "#sewer-info"
  },
  {
    icon: Shield,
    title: "Trenchless Sewer Repair",
    description: "Advanced trenchless technology for sewer line repair without extensive excavation. Minimal property disruption while restoring full sewer system functionality for Des Moines homes.",
    link: "#sewer-info"
  },
  {
    icon: Settings,
    title: "Main Sewer Line Repair",
    description: "Expert repair services for main sewer lines including root removal, pipe lining, and complete system restoration. Professional solutions for major sewer infrastructure issues.",
    link: "#sewer-info"
  },
  {
    icon: AlertTriangle,
    title: "Emergency Sewer Repair",
    description: "24/7 emergency sewer repair services for urgent backups, blockages, and system failures. Immediate response to restore your sewer system functionality and prevent property damage.",
    link: "#sewer-info"
  },
  {
    icon: Home,
    title: "Commercial Sewer Services",
    description: "Specialized sewer line repair services for Des Moines businesses, restaurants, and commercial facilities. Handle high-volume sewer needs and commercial-grade infrastructure.",
    link: "#sewer-info"
  },
  {
    icon: RotateCcw,
    title: "Sewer System Maintenance",
    description: "Preventive maintenance services to keep your sewer system functioning optimally. Regular inspections and cleaning to prevent costly emergency repairs in Des Moines properties.",
    link: "#sewer-info"
  },
  {
    icon: Clock,
    title: "Same-Day Emergency Service",
    description: "Reliable same-day emergency sewer repair services for urgent situations. Fast response and professional repair to minimize disruption to your daily routine.",
    link: "#sewer-info"
  },
  {
    icon: DollarSign,
    title: "Free Cost Estimates",
    description: "Detailed written estimates for all sewer line repair projects. Transparent pricing with no hidden fees. Competitive rates for Des Moines homeowners and businesses.",
    link: "#sewer-info"
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Sewer Line Repair Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Professional sewer line repair and replacement services for Des Moines homes and businesses. Expert sewer solutions for reliable waste management.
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
                  <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center mb-4 group-hover:bg-orange-600 transition-colors">
                    <Icon className="w-6 h-6 text-orange-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-lg font-heading font-bold text-slate-900 mb-2 group-hover:text-orange-600 transition-colors">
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
