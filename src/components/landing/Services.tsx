import { Droplets, Home, Wrench, Shield, Settings, AlertTriangle, Clock, DollarSign } from "lucide-react";

const services = [
  {
    icon: Droplets,
    title: "Water Leak Detection",
    description: "Advanced leak detection using acoustic listening devices, thermal imaging, and pressure testing to locate hidden water leaks in Albuquerque properties without damaging walls or floors.",
    link: "#leak-info"
  },
  {
    icon: Shield,
    title: "Underground Leak Detection",
    description: "Specialized equipment to detect leaks in buried water lines, irrigation systems, and underground plumbing. Pinpoint accuracy minimizes excavation and property damage.",
    link: "#leak-info"
  },
  {
    icon: Settings,
    title: "Slab Leak Detection",
    description: "Expert detection of leaks beneath concrete slabs using advanced technology. We locate exact leak positions to minimize foundation drilling and repair costs.",
    link: "#leak-info"
  },
  {
    icon: Wrench,
    title: "Pipe Inspection Services",
    description: "Comprehensive pipe condition assessment using video inspection cameras and pressure testing. Identify weak spots and potential failure points before major leaks occur.",
    link: "#leak-info"
  },
  {
    icon: AlertTriangle,
    title: "Emergency Leak Response",
    description: "24/7 emergency leak detection services for urgent situations. Fast response to minimize water damage and prevent further property destruction.",
    link: "#leak-info"
  },
  {
    icon: Home,
    title: "Commercial Leak Detection",
    description: "Specialized leak detection services for Albuquerque businesses, restaurants, and industrial facilities. Minimize operational disruption and protect valuable equipment.",
    link: "#leak-info"
  },
  {
    icon: Clock,
    title: "Preventive Leak Assessment",
    description: "Annual leak detection inspections for older properties and high-risk systems. Catch small problems before they become expensive disasters.",
    link: "#leak-info"
  },
  {
    icon: DollarSign,
    title: "Insurance Claim Assistance",
    description: "Professional documentation and reporting for insurance claims. Detailed leak reports with photographic evidence and repair cost estimates.",
    link: "#leak-info"
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Leak Detection Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Professional leak detection and water leak services for Albuquerque homes and businesses. Expert leak detection solutions using advanced technology for accurate results.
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
