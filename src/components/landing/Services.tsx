import { Wrench, Home, Settings, Shield, AlertTriangle, Clock, DollarSign, RotateCcw, Droplets } from "lucide-react";

const services = [
  {
    icon: Wrench,
    title: "Salt-Based Water Softener Installation",
    description: "Traditional ion-exchange systems that effectively remove calcium and magnesium ions from your water supply. Ideal for homes with very hard water in the Omaha area.",
    link: "#water-softener-info"
  },
  {
    icon: Shield,
    title: "Salt-Free Water Conditioner Installation",
    description: "Alternative conditioning systems that don't add sodium to your water. Perfect for health-conscious homeowners who still want hard water treatment benefits.",
    link: "#water-softener-info"
  },
  {
    icon: Settings,
    title: "Whole House Water Softener Systems",
    description: "Complete home water softening solutions that treat water at the point of entry. Protect all fixtures and appliances from hard water damage in Omaha homes.",
    link: "#water-softener-info"
  },
  {
    icon: Droplets,
    title: "Water Softener Maintenance",
    description: "Regular maintenance services to keep your water softener operating at peak efficiency. Extend system life and maintain optimal performance with scheduled care.",
    link: "#water-softener-info"
  },
  {
    icon: Home,
    title: "Commercial Water Softening",
    description: "Specialized water softening systems for Omaha businesses, restaurants, and commercial facilities. Protect equipment and improve efficiency in commercial operations.",
    link: "#water-softener-info"
  },
  {
    icon: RotateCcw,
    title: "Water Softener Repair",
    description: "Expert repair services for all makes and models of water softeners. Troubleshooting and fixing common issues to restore optimal system performance.",
    link: "#water-softener-info"
  },
  {
    icon: Clock,
    title: "Same-Day Installation",
    description: "Reliable same-day water softener installation services for urgent situations. Fast scheduling and professional installation to minimize disruption to your daily routine.",
    link: "#water-softener-info"
  },
  {
    icon: DollarSign,
    title: "Free Cost Estimates",
    description: "Detailed written estimates for all water softener installation projects. Transparent pricing with no hidden fees. Competitive rates for Omaha homeowners and businesses.",
    link: "#water-softener-info"
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Water Softener Installation Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Professional water softener installation and maintenance services for Omaha homes and businesses. Expert water treatment solutions for hard water problems.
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
