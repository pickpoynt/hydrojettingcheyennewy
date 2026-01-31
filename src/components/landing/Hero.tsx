import { Button } from "@/components/ui/button";
import { Phone, Wrench, Shield, Settings, AlertTriangle, Zap } from "lucide-react";
import React from "react";

interface HeroProps {
  title?: React.ReactNode;
  subtitle?: string;
  image?: string;
}

const Hero = ({
  title = (
    <>
      Hydro jetting Cheyenne WY
      <span className="block text-blue-400 mt-2">Cheyenne Hydro Jetting Services: Professional High-Pressure Pipe Cleaning.</span>
    </>
  ),
  subtitle = "Professional hydro jetting and high-pressure pipe cleaning services for Cheyenne homes and businesses. We provide expert drain clearing, sewer line cleaning, and preventative maintenance. Licensed plumbers serving Cheyenne metro area.",
  image = "/hydro_jetting_hero.jpg"
}: HeroProps) => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={image}
          alt="Hydro jetting Cheyenne WY"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 to-blue-700/60" />
      </div>

      {/* Simple Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="animate-fade-in">
            <span className="inline-block px-4 py-2 bg-blue-700/60 border border-blue-400/50 rounded-full text-blue-50 font-bold text-sm mb-6 backdrop-blur-md">
              Cheyenne's Trusted Pipe Cleaning Experts
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white mb-6 animate-fade-in-up leading-tight drop-shadow-2xl">
            {title}
          </h1>

          <p className="text-lg md:text-xl text-white mb-8 max-w-2xl animate-fade-in-delay-1 leading-relaxed font-medium drop-shadow-lg">
            {subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12 animate-fade-in-delay-2">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white border-none h-14 px-8 text-lg font-bold shadow-xl shadow-blue-900/40" asChild>
              <a href="tel:8777921410" className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                Call (877) 792-1410
              </a>
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-white animate-fade-in-delay-3 drop-shadow-md">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-blue-400" />
              <span className="font-bold">Licensed Plumbers</span>
            </div>
            <div className="flex items-center gap-2">
              <Wrench className="w-5 h-5 text-blue-400" />
              <span className="font-bold">Pipe Cleaning Experts</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white">
                WY
              </div>
              <span className="font-bold">Cheyenne Local</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-blue-400" />
              <span className="font-bold">High-Pressure Cleaning</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
