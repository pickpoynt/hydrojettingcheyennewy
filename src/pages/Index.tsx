import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import WhyUs from "@/components/landing/WhyUs";
import GarbageDisposalInfo from "@/components/landing/GarbageDisposalInfo";
import FAQ from "@/components/landing/FAQ";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";
import RandomLinks from "@/components/landing/RandomLinks";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Garbage disposal repair Missoula MT | Missoula Garbage Disposal Experts</title>
        <meta name="description" content="Professional garbage disposal repair services in Missoula, Montana. We provide expert garbage disposal installation, repair, and replacement for residential and commercial properties. Licensed plumbers serving Missoula County. Call (877) 792-1410." />
        <meta name="keywords" content="garbage disposal repair Missoula MT, garbage disposal installation Missoula, kitchen sink disposal repair Montana, garbage disposal replacement Missoula, clogged garbage disposal Missoula, broken garbage disposal Missoula" />
        <link rel="canonical" href="https://garbage-disposal-repair-missoula-mt.com/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Missoula Garbage Disposal Experts",
            "image": "/garbage_disposal_hero.jpg",
            "telephone": "+1-877-792-1410",
            "address": {
              "@type": "PostalAddress",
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
            "openingHours": "Mo-Su 00:00-23:59",
            "serviceArea": {
              "@type": "Place",
              "name": "Missoula, Montana"
            },
            "priceRange": "$$",
            "description": "Professional garbage disposal repair and installation services in Missoula, Montana. We provide expert garbage disposal repair, replacement, and maintenance for residential and commercial properties in Missoula County."
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Garbage Disposal Repair",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Missoula Garbage Disposal Experts",
              "telephone": "+1-877-792-1410"
            },
            "areaServed": {
              "@type": "Place",
              "name": "Missoula, Montana"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Garbage Disposal Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Garbage Disposal Repair"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Garbage Disposal Installation"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Garbage Disposal Replacement"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Clogged Disposal Service"
                  }
                }
              ]
            }
          })}
        </script>

        {/* Open Graph Tags */}
        <meta property="og:title" content="Garbage disposal repair Missoula MT | Missoula Garbage Disposal Experts" />
        <meta property="og:description" content="Professional garbage disposal repair services in Missoula, Montana. Expert garbage disposal installation and repair." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://garbage-disposal-repair-missoula-mt.com/" />
        <meta property="og:image" content="/garbage_disposal_hero.jpg" />

        {/* Twitter Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Garbage disposal repair Missoula MT | Missoula Garbage Disposal Experts" />
        <meta name="twitter:description" content="Professional garbage disposal repair services in Missoula MT. Expert garbage disposal installation and repair. Call (877) 792-1410." />
        <meta name="twitter:image" content="/garbage_disposal_hero.jpg" />
      </Helmet>
      <Header />
      <Hero />
      <Services />
      <WhyUs />
      <GarbageDisposalInfo />
      <FAQ />
      <RandomLinks />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
