import { Shield, Wrench, Clock, Home, HardHat, DollarSign } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Licensed Plumbers",
    description: "Our hydro jetting technicians are licensed Wyoming plumbers with specialized training in high-pressure water systems. We follow strict safety protocols and local building codes for proper pipe cleaning."
  },
  {
    icon: Wrench,
    title: "Pipe Cleaning Experts",
    description: "We specialize in all types of hydro jetting services including residential, commercial, and sewer line cleaning. Our team understands the critical importance of proper high-pressure cleaning techniques."
  },
  {
    icon: Home,
    title: "Cheyenne Community Focused",
    description: "We understand Cheyenne's unique plumbing challenges, from mineral buildup to freezing conditions. Our local expertise ensures solutions tailored to Wyoming's harsh environment."
  },
  {
    icon: HardHat,
    title: "Advanced Equipment",
    description: "State-of-the-art hydro jetting equipment using up to 4000 PSI water pressure for effective pipe cleaning. Our technology ensures thorough clearing of even the toughest blockages."
  },
  {
    icon: DollarSign,
    title: "Transparent Pricing",
    description: "We provide detailed written estimates before work begins with no hidden fees. Our competitive pricing includes all materials, labor, and permits for complete hydro jetting services."
  },
  {
    icon: Clock,
    title: "Reliable Service",
    description: "We respect your time with punctual appointments and efficient hydro jetting services. Most jobs can be completed in one visit, with immediate testing to ensure proper operation."
  }
];

const stats = [
  { number: "1000+", label: "Pipes Cleaned" },
  { number: "100%", label: "Licensed Plumbers" },
  { number: "Same-Day", label: "Service Available" },
  { number: "Local", label: "Cheyenne" }
];

const WhyUs = () => {
  return (
    <section id="about" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
            Why Cheyenne Chooses Our Hydro Jetting Services
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Combining high-pressure cleaning expertise with local knowledge to deliver reliable hydro jetting services that keep Cheyenne families and businesses plumbing systems running smoothly.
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
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-blue-600" />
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
              <div className="text-3xl md:text-4xl font-heading font-bold text-blue-600 mb-2">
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
