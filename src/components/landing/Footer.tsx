import { Phone, MapPin, Mail, Shield, Clock, ExternalLink } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Hydro jetting Cheyenne WY | Cheyenne Hydro Jetting Services",
    "image": "/hydro_jetting_hero.jpg",
    "telephone": "8777921410",
    "email": "service@cheyennehydrojetting.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Main Street",
      "addressLocality": "Cheyenne",
      "addressRegion": "WY",
      "postalCode": "50301",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "41.139981",
      "longitude": "-104.820246"
    },
    "url": "https://hydro-jetting-cheyenne-wy.com",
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
      "name": "Cheyenne",
      "containedInPlace": {
        "@type": "State",
        "name": "Wyoming"
      }
    },
    "description": "Professional hydro jetting services in Cheyenne, Wyoming. We provide expert high-pressure pipe cleaning, drain clearing, and preventative maintenance for residential and commercial properties throughout the Cheyenne metro area.",
    "services": [
      "Hydro jetting Cheyenne WY",
      "Pipe cleaning Cheyenne",
      "Drain clearing Wyoming",
      "Sewer line cleaning Cheyenne",
      "Commercial hydro jetting Wyoming",
      "Root intrusion removal",
      "Preventative maintenance",
      "24/7 emergency pipe cleaning service"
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
              <span className="font-heading font-bold text-lg">Cheyenne Hydro Jetting Services</span>
            </div>
            <p className="text-slate-400 mb-4 text-sm leading-relaxed">
              Professional hydro jetting services for Cheyenne and surrounding areas. We provide expert high-pressure pipe cleaning, drain clearing, and maintenance solutions to keep your plumbing systems running smoothly.
            </p>
            <div className="flex items-center gap-2 text-blue-500">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">Licensed WY Plumbers</span>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>Residential Hydro Jetting</li>
              <li>Commercial Pipe Cleaning</li>
              <li>Sewer Line Hydro Jetting</li>
              <li>Preventative Maintenance</li>
              <li>Emergency Drain Clearing</li>
              <li>Root Intrusion Removal</li>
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
                <a href="mailto:service@cheyennehydrojetting.com" className="hover:text-white transition-colors">service@cheyennehydrojetting.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-500 mt-0.5" />
                <span>Cheyenne, Wyoming<br />Laramie County</span>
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
              <li>Cheyenne, WY</li>
              <li>Laramie, WY</li>
              <li>Casper, WY</li>
              <li>Gillette, WY</li>
              <li>Rock Springs, WY</li>
              <li>Sheridan, WY</li>
              <li>Green River, WY</li>
              <li>Evanston, WY</li>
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
          <p>© {currentYear} Cheyenne Hydro Jetting Services. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Hydro jetting Cheyenne WY</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
