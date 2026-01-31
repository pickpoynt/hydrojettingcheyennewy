import { Phone, MapPin, Mail, Shield, Clock, ExternalLink } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Sewer line repair Des Moines IA | Des Moines Sewer Line Repair Experts",
    "image": "/sewer_line_repair_hero.jpg",
    "telephone": "8777921410",
    "email": "service@desmoinessewerexperts.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Main Street",
      "addressLocality": "Des Moines",
      "addressRegion": "IA",
      "postalCode": "50301",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "41.6005",
      "longitude": "-93.6091"
    },
    "url": "https://sewer-line-repair-des-moines-ia.com",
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
      "name": "Des Moines",
      "containedInPlace": {
        "@type": "State",
        "name": "Iowa"
      }
    },
    "description": "Professional sewer line repair and replacement services in Des Moines, Iowa. We provide expert sewer pipe repair, trenchless solutions, and emergency sewer services for residential and commercial properties throughout the Des Moines metro area.",
    "services": [
      "Sewer line repair Des Moines IA",
      "Sewer pipe replacement Des Moines",
      "Trenchless sewer repair Iowa",
      "Underground sewer line repair Des Moines",
      "Main sewer line repair Iowa",
      "Emergency sewer repair Des Moines",
      "Sewer camera inspection",
      "24/7 emergency sewer service"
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
              <div className="w-10 h-10 rounded-lg bg-orange-600 flex items-center justify-center">
                <span className="text-white font-heading font-bold text-lg">DSR</span>
              </div>
              <span className="font-heading font-bold text-lg">Des Moines Sewer Line Repair Experts</span>
            </div>
            <p className="text-slate-400 mb-4 text-sm leading-relaxed">
              Professional sewer line repair services for Des Moines and surrounding areas. We provide expert sewer repair and replacement solutions to keep your waste systems running smoothly.
            </p>
            <div className="flex items-center gap-2 text-orange-500">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">Licensed IA Plumbers</span>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>Sewer Pipe Replacement</li>
              <li>Trenchless Sewer Repair</li>
              <li>Main Sewer Line Repair</li>
              <li>Emergency Sewer Repair</li>
              <li>Commercial Sewer Services</li>
              <li>Sewer System Maintenance</li>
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
                <Mail className="w-4 h-4 text-orange-500" />
                <a href="mailto:service@desmoinessewerexperts.com" className="hover:text-white transition-colors">service@desmoinessewerexperts.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-orange-500 mt-0.5" />
                <span>Des Moines, Iowa<br />Polk County</span>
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
              <li>Des Moines, IA</li>
              <li>West Des Moines, IA</li>
              <li>Urbandale, IA</li>
              <li>Johnston, IA</li>
              <li>Clive, IA</li>
              <li>Ankeny, IA</li>
              <li>Pleasant Hill, IA</li>
              <li>Altoona, IA</li>
            </ul>
          </div>
        </div>

        {/* Related Services Links */}
        <div className="border-t border-slate-800 pt-8 mb-8">
          <h3 className="font-heading font-bold text-lg mb-4 text-center">Related Services</h3>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a href="https://emergencyslableakdetectionnapervill.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-orange-500 hover:bg-slate-800 transition-all duration-300">
              Emergency Slab Leak <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://galvanized-pipe-replacement-akron.lovable.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-orange-500 hover:bg-slate-800 transition-all duration-300">
              Galvanized Pipe Replacement <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://toiletflangerepairtallahassee.netlify.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-orange-500 hover:bg-slate-800 transition-all duration-300">
              Toilet Flange Repair <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://trenchlesspiperelininghuntsville.netlify.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-orange-500 hover:bg-slate-800 transition-all duration-300">
              Trenchless Pipe Relining <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {currentYear} Des Moines Sewer Line Repair Experts. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Sewer line repair Des Moines IA</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
