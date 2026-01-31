import { Wrench, Home, Settings, Shield, AlertTriangle, Clock, DollarSign, RotateCcw } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Kitchen Faucet Installation",
    description: "Professional kitchen faucet installation with proper plumbing connections. We handle all types of kitchen faucets and ensure leak-free performance in your Sioux Falls home.",
    link: "#faucet-info"
  },
  {
    icon: Shield,
    title: "Bathroom Faucet Installation",
    description: "Expert bathroom faucet installation for sinks, showers, and bathtubs. Professional installation with proper sealing and water pressure optimization for Sioux Falls homes.",
    link: "#faucet-info"
  },
  {
    icon: Settings,
    title: "Faucet Repair & Replacement",
    description: "Complete faucet repair and replacement services including removal of old fixtures and installation of new, modern models. Upgrade to water-efficient faucet systems.",
    link: "#faucet-info"
  },
  {
    icon: AlertTriangle,
    title: "Leaky Faucet Repair",
    description: "Fast repair services for dripping, leaking, or malfunctioning faucets. Quick diagnosis and reliable fixes to stop water waste and prevent damage in Sioux Falls homes.",
    link: "#faucet-info"
  },
  {
    icon: Home,
    title: "Commercial Faucet Services",
    description: "Specialized faucet installation services for Sioux Falls businesses, restaurants, and commercial facilities. Handle high-traffic faucet needs and commercial-grade fixtures.",
    link: "#faucet-info"
  },
  {
    icon: RotateCcw,
    title: "Faucet Maintenance",
    description: "Regular maintenance services to keep your faucets functioning optimally. Preventive care extends fixture life and prevents costly emergency repairs in Sioux Falls properties.",
    link: "#faucet-info"
  },
  {
    icon: Clock,
    title: "Same-Day Installation",
    description: "Reliable same-day faucet installation services for urgent situations. Fast scheduling and professional installation to minimize disruption to your daily routine.",
    link: "#faucet-info"
  },
  {
    icon: DollarSign,
    title: "Free Cost Estimates",
    description: "Detailed written estimates for all faucet installation projects. Transparent pricing with no hidden fees. Competitive rates for Sioux Falls homeowners and businesses.",
    link: "#faucet-info"
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Faucet Installation Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Professional faucet installation and repair services for Sioux Falls homes and businesses. Expert faucet solutions for reliable water delivery.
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
