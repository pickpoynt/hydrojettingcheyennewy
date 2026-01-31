import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import WhyUs from "@/components/landing/WhyUs";
import LeakDetectionInfo from "@/components/landing/LeakDetectionInfo";
import FAQ from "@/components/landing/FAQ";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";
import RandomLinks from "@/components/landing/RandomLinks";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Leak detection Albuquerque NM | Albuquerque Leak Detection Pros</title>
        <meta name="description" content="Professional leak detection services in Albuquerque, New Mexico. We provide expert water leak detection, pipe inspection, and underground leak locating for residential and commercial properties. Licensed plumbers serving Bernalillo County. Call (877) 792-1410." />
        <meta name="keywords" content="leak detection Albuquerque NM, water leak detection Albuquerque, underground leak detection Albuquerque, pipe leak detection NM, slab leak detection Albuquerque, acoustic leak detection Albuquerque" />
        <link rel="canonical" href="https://leak-detection-albuquerque-nm.com/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Albuquerque Leak Detection Pros",
            "image": "/leak_detection_hero.jpg",
            "telephone": "+1-877-792-1410",
            "address": {
              "@type": "PostalAddress",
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
            "openingHours": "Mo-Su 00:00-23:59",
            "serviceArea": {
              "@type": "Place",
              "name": "Albuquerque, New Mexico"
            },
            "priceRange": "$$",
            "description": "Professional leak detection and water leak services in Albuquerque, New Mexico. We provide expert leak detection, pipe inspection, and underground leak locating for residential and commercial properties in Bernalillo County."
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Leak Detection",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Albuquerque Leak Detection Pros",
              "telephone": "+1-877-792-1410"
            },
            "areaServed": {
              "@type": "Place",
              "name": "Albuquerque, New Mexico"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Leak Detection Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Water Leak Detection"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Underground Leak Detection"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Slab Leak Detection"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Pipe Inspection"
                  }
                }
              ]
            }
          })}
        </script>

        {/* Open Graph Tags */}
        <meta property="og:title" content="Leak detection Albuquerque NM | Albuquerque Leak Detection Pros" />
        <meta property="og:description" content="Professional leak detection services in Albuquerque, New Mexico. Expert water leak detection and pipe inspection." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://leak-detection-albuquerque-nm.com/" />
        <meta property="og:image" content="/leak_detection_hero.jpg" />

        {/* Twitter Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Leak detection Albuquerque NM | Albuquerque Leak Detection Pros" />
        <meta name="twitter:description" content="Professional leak detection services in Albuquerque NM. Expert water leak detection and pipe inspection. Call (877) 792-1410." />
        <meta name="twitter:image" content="/leak_detection_hero.jpg" />
      </Helmet>
      <Header />
      <Hero />
      <Services />
      <WhyUs />
      <LeakDetectionInfo />
      <FAQ />
      <RandomLinks />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
