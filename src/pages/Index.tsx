import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import WhyUs from "@/components/landing/WhyUs";
import SewerLineRepairInfo from "@/components/landing/SewerLineRepairInfo";
import FAQ from "@/components/landing/FAQ";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";

import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Sewer line repair Des Moines IA | Des Moines Sewer Line Repair Experts</title>
        <meta name="description" content="Professional sewer line repair services in Des Moines, Iowa. Expert sewer pipe repair, replacement, and trenchless solutions for residential and commercial properties. Licensed plumbers serving Des Moines metro area. Call (877) 792-1410." />
        <meta name="keywords" content="sewer line repair Des Moines IA, sewer pipe replacement Des Moines, trenchless sewer repair Iowa, underground sewer line repair Des Moines, main sewer line repair Iowa, emergency sewer repair Des Moines" />
        <link rel="canonical" href="https://sewer-line-repair-des-moines-ia.com/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Des Moines Sewer Line Repair Experts",
            "image": "/sewer_line_repair_hero.jpg",
            "telephone": "+1-877-792-1410",
            "address": {
              "@type": "PostalAddress",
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
            "openingHours": "Mo-Su 00:00-23:59",
            "serviceArea": {
              "@type": "Place",
              "name": "Des Moines, Iowa"
            },
            "priceRange": "$$",
            "description": "Professional sewer line repair and replacement services in Des Moines, Iowa. We provide expert sewer pipe repair, trenchless solutions, and emergency sewer services for residential and commercial properties throughout the Des Moines metro area."
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Sewer Line Repair",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Des Moines Sewer Line Repair Experts",
              "telephone": "+1-877-792-1410"
            },
            "areaServed": {
              "@type": "Place",
              "name": "Des Moines, Iowa"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Sewer Line Repair Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Sewer Pipe Replacement"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Trenchless Sewer Repair"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Main Sewer Line Repair"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Emergency Sewer Repair"
                  }
                }
              ]
            }
          })}
        </script>

        {/* Open Graph Tags */}
        <meta property="og:title" content="Sewer line repair Des Moines IA | Des Moines Sewer Line Repair Experts" />
        <meta property="og:description" content="Professional sewer line repair services in Des Moines, Iowa. Expert sewer pipe replacement and trenchless repair solutions." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://sewer-line-repair-des-moines-ia.com/" />
        <meta property="og:image" content="/sewer_line_repair_hero.jpg" />

        {/* Twitter Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sewer line repair Des Moines IA | Des Moines Sewer Line Repair Experts" />
        <meta name="twitter:description" content="Professional sewer line repair services in Des Moines IA. Expert sewer pipe replacement and trenchless repair solutions. Call (877) 792-1410." />
        <meta name="twitter:image" content="/sewer_line_repair_hero.jpg" />
      </Helmet>
      <Header />
      <Hero />
      <Services />
      <WhyUs />
      <SewerLineRepairInfo />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
