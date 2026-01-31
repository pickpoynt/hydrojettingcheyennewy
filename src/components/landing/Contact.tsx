import { Phone, MapPin, Clock, Mail, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-slate-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Professional Water Softener Installation Service for Omaha
            </h2>
            <p className="text-lg text-slate-300">
              Contact us for professional water softener installation and water treatment maintenance
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-700/60 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-blue-200" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-1">Call Us Now</h3>
                  <a href="tel:8777921410" className="text-blue-400 text-xl font-bold hover:text-blue-300 transition-colors">
                    (877) 792-1410
                  </a>
                  <p className="text-slate-400 text-sm mt-1">Professional Water Softener Installation Service</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-700/60 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-blue-200" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-1">Service Area</h3>
                  <p className="text-slate-300">Omaha, Nebraska</p>
                  <p className="text-slate-400 text-sm mt-1">Douglas County & Surrounding Areas</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-700/60 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-blue-200" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-1">Business Hours</h3>
                  <p className="text-slate-300">Monday - Friday: 7AM - 7PM</p>
                  <p className="text-slate-400 text-sm mt-1">Saturday: 8AM - 5PM | Sunday: Closed</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-blue-700/60 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-blue-200" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-1">Certified & Licensed</h3>
                  <p className="text-slate-300">Nebraska Licensed Plumbers</p>
                  <p className="text-slate-400 text-sm mt-1">Full liability coverage for your protection</p>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div className="bg-gradient-to-br from-blue-700 to-blue-800 rounded-2xl p-8 text-center shadow-2xl border border-blue-600/30">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4">
                Need Professional Water Softener Installation?
              </h3>
              <p className="text-blue-100 mb-6">
                Call now for professional water softener installation service. Omaha's trusted plumbing experts ready to install your new system and ensure perfect water quality.
              </p>
              <Button size="lg" className="w-full bg-white text-blue-700 hover:bg-blue-50 font-bold text-lg h-14 shadow-lg" asChild>
                <a href="tel:8777921410" className="flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5" />
                  (877) 792-1410
                </a>
              </Button>
              <p className="text-blue-200 text-sm mt-4">
                Licensed plumbers • Professional service • Fast installation
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
