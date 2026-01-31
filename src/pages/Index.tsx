import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import WhyUs from "@/components/landing/WhyUs";
import WaterSoftenerInstallationInfo from "@/components/landing/WaterSoftenerInstallationInfo";
import FAQ from "@/components/landing/FAQ";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";

import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Water softener installation Omaha NE | Omaha Water Softener Installation Pros</title>
        <meta name="description" content="Professional water softener installation services in Omaha, Nebraska. Expert water softener installation, repair, and maintenance for residential and commercial properties. Licensed plumbers serving Omaha metro area. Call (877) 792-1410." />
        <meta name="keywords" content="water softener installation Omaha NE, water softener system Omaha, hard water treatment Nebraska, water conditioner installation Omaha, salt-based water softener Omaha, whole house water softener Omaha" />
        <link rel="canonical" href="https://water-softener-installation-omaha-ne.com/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Omaha Water Softener Installation Pros",
            "image": "/water_softener_installation_hero.jpg",
            "telephone": "+1-877-792-1410",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Omaha",
              "addressRegion": "NE",
              "postalCode": "68101",
              "addressCountry": "US"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "41.2565",
              "longitude": "-95.9345"
            },
            "openingHours": "Mo-Su 00:00-23:59",
            "serviceArea": {
              "@type": "Place",
              "name": "Omaha, Nebraska"
            },
            "priceRange": "$$",
            "description": "Professional water softener installation and maintenance services in Omaha, Nebraska. We provide expert water softener installation, repair, and maintenance for residential and commercial properties throughout the Omaha metro area."
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Water Softener Installation",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Omaha Water Softener Installation Pros",
              "telephone": "+1-877-792-1410"
            },
            "areaServed": {
              "@type": "Place",
              "name": "Omaha, Nebraska"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Water Softener Installation Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Salt-Based Water Softener Installation"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Salt-Free Water Conditioner Installation"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Whole House Water Softener Systems"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Water Softener Maintenance"
                  }
                }
              ]
            }
          })}
        </script>

        {/* Open Graph Tags */}
        <meta property="og:title" content="Water softener installation Omaha NE | Omaha Water Softener Installation Pros" />
        <meta property="og:description" content="Professional water softener installation services in Omaha, Nebraska. Expert water softener installation and hard water treatment solutions." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://water-softener-installation-omaha-ne.com/" />
        <meta property="og:image" content="/water_softener_installation_hero.jpg" />

        {/* Twitter Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Water softener installation Omaha NE | Omaha Water Softener Installation Pros" />
        <meta name="twitter:description" content="Professional water softener installation services in Omaha NE. Expert water softener installation and hard water treatment solutions. Call (877) 792-1410." />
        <meta name="twitter:image" content="/water_softener_installation_hero.jpg" />
      </Helmet>
      <Header />
      <Hero />
      <Services />
      <WhyUs />
      <WaterSoftenerInstallationInfo />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
