import { Phone, MapPin, Mail, Shield, Clock, ExternalLink } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Faucet installation Sioux Falls SD | Sioux Falls Faucet Installation Pros",
    "image": "/faucet_installation_hero.jpg",
    "telephone": "8777921410",
    "email": "service@siouxfallsfaucetpros.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Main Street",
      "addressLocality": "Sioux Falls",
      "addressRegion": "SD",
      "postalCode": "57101",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "43.5460",
      "longitude": "-96.7313"
    },
    "url": "https://faucet-installation-sioux-falls-sd.com",
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "07:00",
        "closes": "19:00"
      }
    ],
    "sameAs": [],
    "areaServed": {
      "@type": "City",
      "name": "Sioux Falls",
      "containedInPlace": {
        "@type": "State",
        "name": "South Dakota"
      }
    },
    "description": "Professional faucet installation and repair services in Sioux Falls, South Dakota. We provide expert faucet installation, replacement, and maintenance for residential and commercial properties throughout Sioux Falls and surrounding areas.",
    "services": [
      "Faucet installation Sioux Falls SD",
      "Faucet replacement Sioux Falls",
      "Kitchen faucet installation South Dakota",
      "Bathroom faucet repair Sioux Falls",
      "Sink faucet installation Sioux Falls",
      "Professional faucet installer Sioux Falls",
      "Leaky faucet repair",
      "Same-day faucet installation"
    ]
  };

  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />

      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center">
                <span className="text-white font-heading font-bold text-lg">SFI</span>
              </div>
              <span className="font-heading font-bold text-lg">Sioux Falls Faucet Installation Pros</span>
            </div>
            <p className="text-slate-400 mb-4 text-sm leading-relaxed">
              Professional faucet installation services for Sioux Falls and surrounding areas. We provide expert faucet installation and repair solutions to keep your water systems running smoothly.
            </p>
            <div className="flex items-center gap-2 text-blue-500">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">Licensed SD Plumbers</span>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>Kitchen Faucet Installation</li>
              <li>Bathroom Faucet Installation</li>
              <li>Faucet Repair & Replacement</li>
              <li>Leaky Faucet Repair</li>
              <li>Commercial Faucet Services</li>
              <li>Same-Day Installation</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-500" />
                <a href="tel:8777921410" className="hover:text-white transition-colors">(877) 792-1410</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500" />
                <a href="mailto:service@siouxfallsfaucetpros.com" className="hover:text-white transition-colors">service@siouxfallsfaucetpros.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-500 mt-0.5" />
                <span>Sioux Falls, South Dakota<br />Minnehaha County</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-500" />
                <span>Mon-Fri: 7AM-7PM<br />Sat: 8AM-5PM</span>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Service Areas</h3>
            <ul className="space-y-1 text-slate-400 text-sm">
              <li>Sioux Falls, SD</li>
              <li>Brandon, SD</li>
              <li>Harrisburg, SD</li>
              <li>Beresford, SD</li>
              <li>Vermillion, SD</li>
              <li>Lennox, SD</li>
              <li>Tea, SD</li>
              <li>Crooks, SD</li>
            </ul>
          </div>
        </div>

        {/* Related Services Links */}
        <div className="border-t border-slate-800 pt-8 mb-8">
          <h3 className="font-heading font-bold text-lg mb-4 text-center">Related Services</h3>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a href="https://tanklesswaterheaterdescalingbellevu.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-blue-500 hover:bg-slate-800 transition-all duration-300">
              Tankless Water Heater <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://wellpumpreplacementoverlandparkks.netlify.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-blue-500 hover:bg-slate-800 transition-all duration-300">
              Well Pump Replacement <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://claypiperepairmodestoca.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-blue-500 hover:bg-slate-800 transition-all duration-300">
              Clay Pipe Repair <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://cheapceilingfaninstallationspokanew.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-blue-500 hover:bg-slate-800 transition-all duration-300">
              Ceiling Fan Installation <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {currentYear} Sioux Falls Faucet Installation Pros. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Faucet installation Sioux Falls SD</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
