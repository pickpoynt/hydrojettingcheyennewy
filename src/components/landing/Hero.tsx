import { Button } from "@/components/ui/button";
import { Phone, Wrench, Shield, Settings, AlertTriangle } from "lucide-react";
import React from "react";

interface HeroProps {
  title?: React.ReactNode;
  subtitle?: string;
  image?: string;
}

const Hero = ({
  title = (
    <>
      Sewer line repair Des Moines IA
      <span className="block text-orange-400 mt-2">Des Moines Sewer Line Repair Experts: Professional Sewer Solutions.</span>
    </>
  ),
  subtitle = "Professional sewer line repair and replacement services for Des Moines homes and businesses. We provide expert sewer pipe repair, trenchless solutions, and emergency services. Licensed plumbers serving Des Moines metro area.",
  image = "/sewer_line_repair_hero.jpg"
}: HeroProps) => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={image}
          alt="Sewer line repair Des Moines IA"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-orange-900/70" />
      </div>

      {/* Simple Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="animate-fade-in">
            <span className="inline-block px-4 py-2 bg-orange-700/60 border border-orange-400/50 rounded-full text-orange-50 font-bold text-sm mb-6 backdrop-blur-md">
              Des Moines' Trusted Sewer Experts
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 animate-fade-in-up leading-tight drop-shadow-2xl">
            {title}
          </h1>

          <p className="text-lg md:text-xl text-white mb-8 max-w-2xl animate-fade-in-delay-1 leading-relaxed font-medium drop-shadow-lg">
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-delay-2">
            <Button size="lg" className="bg-orange-600 hover:bg-orange-700 text-white border-none h-14 px-8 text-lg font-bold shadow-xl shadow-orange-900/40" asChild>
              <a href="tel:8777921410" className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Call (877) 792-1410
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white animate-fade-in-delay-3 drop-shadow-md">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-orange-400" />
              <span className="font-bold">Licensed Plumbers</span>
            </div>
            <div className="flex items-center gap-2">
              <Wrench className="w-5 h-5 text-orange-400" />
              <span className="font-bold">Sewer Experts</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-orange-600 flex items-center justify-center text-[10px] font-bold text-white">
                IA
              </div>
              <span className="font-bold">Des Moines Local</span>
            </div>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-orange-400" />
              <span className="font-bold">24/7 Emergency</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
