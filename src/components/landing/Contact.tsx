import { Phone, MapPin, Clock, Mail, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-slate-900 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">
              Professional Garbage Disposal Service for Missoula
            </h2>
            <p className="text-lg text-slate-300">
              Contact us for emergency garbage disposal repair and kitchen maintenance
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-orange-700/60 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-orange-200" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-1">Call Us Now</h3>
                  <a href="tel:8777921410" className="text-orange-400 text-xl font-bold hover:text-orange-300 transition-colors">
                    (877) 792-1410
                  </a>
                  <p className="text-slate-400 text-sm mt-1">24/7 Emergency Electrical Service</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-orange-700/60 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-orange-200" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-1">Service Area</h3>
                  <p className="text-slate-300">Missoula, Montana</p>
                  <p className="text-slate-400 text-sm mt-1">Missoula County & Surrounding Areas</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-orange-700/60 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-orange-200" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-1">Business Hours</h3>
                  <p className="text-slate-300">24/7 Emergency Service</p>
                  <p className="text-slate-400 text-sm mt-1">Always available for disposal emergencies</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-orange-700/60 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-orange-200" />
                </div>
                <div>
                  <h3 className="font-heading font-bold text-lg mb-1">Certified & Licensed</h3>
                  <p className="text-slate-300">Montana Licensed Plumbers</p>
                  <p className="text-slate-400 text-sm mt-1">Full liability coverage for your protection</p>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div className="bg-gradient-to-br from-orange-700 to-orange-800 rounded-2xl p-8 text-center shadow-2xl border border-orange-600/30">
              <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center mx-auto mb-6">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-heading font-bold mb-4">
                Need Emergency Disposal Repair?
              </h3>
              <p className="text-green-100 mb-6">
                Call now for emergency garbage disposal service. Missoula's trusted plumbing experts ready to fix your disposal and restore kitchen function.
              </p>
              <Button size="lg" className="w-full bg-white text-green-700 hover:bg-green-50 font-bold text-lg h-14 shadow-lg" asChild>
                <a href="tel:8777921410" className="flex items-center justify-center gap-2">
                  <Phone className="w-5 h-5" />
                  (877) 792-1410
                </a>
              </Button>
              <p className="text-green-200 text-sm mt-4">
                Licensed plumbers • 24/7 emergency • Fast response
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
