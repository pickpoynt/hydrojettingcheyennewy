import { Phone, MapPin, Mail, Shield, Clock, ExternalLink } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Garbage disposal repair Missoula MT | Missoula Garbage Disposal Experts",
    "image": "/garbage_disposal_hero.jpg",
    "telephone": "8777921410",
    "email": "service@missoulagarbagedisposalexperts.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Main Street",
      "addressLocality": "Missoula",
      "addressRegion": "MT",
      "postalCode": "59801",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "46.8721",
      "longitude": "-114.0010"
    },
    "url": "https://garbage-disposal-repair-missoula-mt.com",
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
      "name": "Missoula",
      "containedInPlace": {
        "@type": "State",
        "name": "Montana"
      }
    },
    "description": "Professional garbage disposal repair and installation services in Missoula, Montana. We provide expert garbage disposal repair, replacement, and maintenance for residential and commercial properties in Missoula County.",
    "services": [
      "Garbage disposal repair Missoula MT",
      "Garbage disposal installation Missoula",
      "Kitchen sink disposal repair Montana",
      "Garbage disposal replacement Missoula",
      "Clogged garbage disposal Missoula",
      "Broken garbage disposal Missoula",
      "Emergency disposal service",
      "24/7 emergency disposal repair"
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
              <div className="w-10 h-10 rounded-lg bg-green-600 flex items-center justify-center">
                <span className="text-white font-heading font-bold text-lg">MGD</span>
              </div>
              <span className="font-heading font-bold text-lg">Missoula Garbage Disposal Experts</span>
            </div>
            <p className="text-slate-400 mb-4 text-sm leading-relaxed">
              Professional garbage disposal services for Missoula and Missoula County. We provide expert garbage disposal repair and installation solutions to keep your kitchen running smoothly.
            </p>
            <div className="flex items-center gap-2 text-green-500">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">Licensed MT Plumbers</span>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>Garbage Disposal Repair</li>
              <li>New Disposal Installation</li>
              <li>Disposal Replacement</li>
              <li>Clogged Disposal Service</li>
              <li>Emergency Disposal Service</li>
              <li>Commercial Disposal Services</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-orange-500" />
                <a href="tel:8777921410" className="hover:text-white transition-colors">(877) 792-1410</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-green-500" />
                <a href="mailto:service@missoulagarbagedisposalexperts.com" className="hover:text-white transition-colors">service@missoulagarbagedisposalexperts.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-green-500 mt-0.5" />
                <span>Missoula, Montana<br />Missoula County</span>
              </li>
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-500" />
                <span>24/7 Emergency Service</span>
              </li>
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Service Areas</h3>
            <ul className="space-y-1 text-slate-400 text-sm">
              <li>Missoula, MT</li>
              <li>Hamilton, MT</li>
              <li>Stevensville, MT</li>
              <li>Alberton, MT</li>
              <li>Florence, MT</li>
              <li>Lolo, MT</li>
              <li>Missoula County</li>
              <li>Ravalli County</li>
            </ul>
          </div>
        </div>

        {/* Related Services Links */}
        <div className="border-t border-slate-800 pt-8 mb-8">
          <h3 className="font-heading font-bold text-lg mb-4 text-center">Related Services</h3>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a href="https://freezeproofoutdoorfaucetreplacementoh.netlify.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-green-500 hover:bg-slate-800 transition-all duration-300">
              Freeze Proof Faucet <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://balconydrainleakdetectionservicesau.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-green-500 hover:bg-slate-800 transition-all duration-300">
              Balcony Drain Leak <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://potfillerfaucetinstallationroundroc.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-green-500 hover:bg-slate-800 transition-all duration-300">
              Pot Filler Faucet <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://knobandtubewiringreplacementsavanna.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-green-500 hover:bg-slate-800 transition-all duration-300">
              Knob and Tube Wiring <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {currentYear} Missoula Garbage Disposal Experts. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Garbage disposal repair Missoula MT</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
