import { Phone, MapPin, Mail, Shield, Clock, ExternalLink } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Leak detection Albuquerque NM | Albuquerque Leak Detection Pros",
    "image": "/leak_detection_hero.jpg",
    "telephone": "8777921410",
    "email": "service@albuquerqueleakdetectionpros.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Main Street",
      "addressLocality": "Albuquerque",
      "addressRegion": "NM",
      "postalCode": "87101",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "35.0844",
      "longitude": "-106.6504"
    },
    "url": "https://leak-detection-albuquerque-nm.com",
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
      "name": "Albuquerque",
      "containedInPlace": {
        "@type": "State",
        "name": "New Mexico"
      }
    },
    "description": "Professional leak detection and water leak services in Albuquerque, New Mexico. We provide expert leak detection, pipe inspection, and underground leak locating for residential and commercial properties in Bernalillo County.",
    "services": [
      "Leak detection Albuquerque NM",
      "Water leak detection Albuquerque",
      "Underground leak detection Albuquerque",
      "Slab leak detection Albuquerque",
      "Pipe inspection services",
      "Emergency leak response",
      "Commercial leak detection",
      "24/7 emergency leak service"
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
                <span className="text-white font-heading font-bold text-lg">ALD</span>
              </div>
              <span className="font-heading font-bold text-lg">Albuquerque Leak Detection Pros</span>
            </div>
            <p className="text-slate-400 mb-4 text-sm leading-relaxed">
              Professional leak detection services for Albuquerque and Bernalillo County. We provide expert water leak detection and pipe inspection solutions to protect your property from water damage.
            </p>
            <div className="flex items-center gap-2 text-blue-500">
              <Shield className="w-4 h-4" />
              <span className="text-sm font-medium">Licensed NM Plumbers</span>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-4">Our Services</h3>
            <ul className="space-y-2 text-slate-400 text-sm">
              <li>Water Leak Detection</li>
              <li>Underground Leak Detection</li>
              <li>Slab Leak Detection</li>
              <li>Pipe Inspection Services</li>
              <li>Emergency Leak Response</li>
              <li>Commercial Leak Detection</li>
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
                <Mail className="w-4 h-4 text-blue-500" />
                <a href="mailto:service@albuquerqueleakdetectionpros.com" className="hover:text-white transition-colors">service@albuquerqueleakdetectionpros.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-500 mt-0.5" />
                <span>Albuquerque, New Mexico<br />Bernalillo County</span>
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
              <li>Albuquerque, NM</li>
              <li>Rio Rancho, NM</li>
              <li>Bernalillo, NM</li>
              <li>Corrales, NM</li>
              <li>Los Lunas, NM</li>
              <li>Bosque Farms, NM</li>
              <li>Bernalillo County</li>
              <li>Sandoval County</li>
            </ul>
          </div>
        </div>

        {/* Related Services Links */}
        <div className="border-t border-slate-800 pt-8 mb-8">
          <h3 className="font-heading font-bold text-lg mb-4 text-center">Related Services</h3>
          <div className="flex flex-wrap justify-center gap-4 text-sm">
            <a href="https://emergencyslableakdetectionnapervill.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-blue-500 hover:bg-slate-800 transition-all duration-300">
              Emergency Slab Leak <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://galvanized-pipe-replacement-akron.lovable.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-blue-500 hover:bg-slate-800 transition-all duration-300">
              Galvanized Pipe Replacement <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://tanklesswaterheaterdescalingbellevu.vercel.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-blue-500 hover:bg-slate-800 transition-all duration-300">
              Tankless Descaling <ExternalLink className="w-3 h-3" />
            </a>
            <a href="https://wellpumpreplacementoverlandparkks.netlify.app/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-4 py-2 bg-slate-900 border border-slate-800 rounded-full text-slate-400 hover:text-white hover:border-blue-500 hover:bg-slate-800 transition-all duration-300">
              Well Pump Replacement <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {currentYear} Albuquerque Leak Detection Pros. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Leak detection Albuquerque NM</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
