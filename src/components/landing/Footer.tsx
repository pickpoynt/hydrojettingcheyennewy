import { Phone, MapPin, Mail, Shield, Clock, ExternalLink } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Water softener installation Omaha NE | Omaha Water Softener Installation Pros",
    "image": "/water_softener_installation_hero.jpg",
    "telephone": "8777921410",
    "email": "service@omahawatersoftenerpros.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Main Street",
      "addressLocality": "Omaha",
      "addressRegion": "NE",
      "postalCode": "50301",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "41.257160",
      "longitude": "-95.995102"
    },
    "url": "https://water-softener-installation-omaha-ne.com",
    "priceRange": "$$",
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
        "opens": "00:00",
        "closes": "23:59"
      }
    ],
    "sameAs": [],
    "areaServed": {
      "@type": "City",
      "name": "Omaha",
      "containedInPlace": {
        "@type": "State",
        "name": "Nebraska"
      }
    },
    "description": "Professional water softener installation and maintenance services in Omaha, Nebraska. We provide expert water softener installation, repair, and maintenance for residential and commercial properties throughout the Omaha metro area.",
    "services": [
      "Water softener installation Omaha NE",
      "Water softener repair Omaha",
      "Salt-based water softener systems",
      "Salt-free water conditioning",
      "Whole house water softener installation",
      "Commercial water softening",
      "Water softener maintenance",
      "24/7 emergency water treatment service"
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
                <span className="text-white font-heading font-bold text-lg">OWS</span>
              </div>
              <span className="font-heading font-bold text-lg">Omaha Water Softener Installation Pros</span>
            </div>
            <p className="text-slate-400 mb-4 text-sm leading-relaxed">
              Professional water softener installation services for Omaha and surrounding areas. We provide expert water softener installation, repair, and maintenance solutions to keep your water systems running smoothly.
            </p>
            <div className="flex items-center gap-2 text-blue-500">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">Licensed NE Plumbers</span>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>Salt-Based Water Softener Installation</li>
              <li>Salt-Free Water Conditioner Installation</li>
              <li>Whole House Water Softener Systems</li>
              <li>Water Softener Maintenance</li>
              <li>Commercial Water Softening</li>
              <li>Water Softener Repair</li>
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
                <a href="mailto:service@omahawatersoftenerpros.com" className="hover:text-white transition-colors">service@omahawatersoftenerpros.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-500 mt-0.5" />
                <span>Omaha, Nebraska<br />Douglas County</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-500" />
                <span>24/7 Emergency Service</span>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Service Areas</h3>
            <ul className="space-y-1 text-slate-400 text-sm">
              <li>Omaha, NE</li>
              <li>Bellevue, NE</li>
              <li>La Vista, NE</li>
              <li>Papillion, NE</li>
              <li>Germantown, NE</li>
              <li>Fremont, NE</li>
              <li>Hastings, NE</li>
              <li>Norfolk, NE</li>
            </ul>
          </div>
        </div>

        {/* Related Services Links */}
        <div className="border-t border-slate-800 pt-8 mb-8">
          <h3 className="font-heading font-bold text-lg mb-4 text-center">Related Services</h3>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a href="https://tanklesswaterheaterdescalingbellevu.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-blue-500 hover:bg-slate-800 transition-all duration-300">
              Tankless Water Heater Descaling <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://wellpumpreplacementoverlandparkks.netlify.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-blue-500 hover:bg-slate-800 transition-all duration-300">
              Well Pump Replacement <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://potfillerfaucetinstallationroundroc.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-blue-500 hover:bg-slate-800 transition-all duration-300">
              Potfiller Faucet Installation <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://knobandtubewiringreplacementsavanna.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-blue-500 hover:bg-slate-800 transition-all duration-300">
              Knob and Tube Wiring <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {currentYear} Omaha Water Softener Installation Pros. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Water softener installation Omaha NE</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
