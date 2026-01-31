import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import WhyUs from "@/components/landing/WhyUs";
import HydroJettingInfo from "@/components/landing/HydroJettingInfo";
import FAQ from "@/components/landing/FAQ";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";

import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Hydro jetting Cheyenne WY | Cheyenne Hydro Jetting Services</title>
        <meta name="description" content="Professional hydro jetting services in Cheyenne, Wyoming. Expert high-pressure pipe cleaning, drain clearing, and preventative maintenance for residential and commercial properties. Licensed plumbers serving Cheyenne metro area. Call (877) 792-1410." />
        <meta name="keywords" content="hydro jetting Cheyenne WY, pipe cleaning Cheyenne, drain clearing Wyoming, high pressure water jetting, sewer line cleaning Cheyenne, commercial hydro jetting Wyoming" />
        <link rel="canonical" href="https://hydro-jetting-cheyenne-wy.com/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Cheyenne Hydro Jetting Services",
            "image": "/hydro_jetting_hero.jpg",
            "telephone": "+1-877-792-1410",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Cheyenne",
              "addressRegion": "WY",
              "postalCode": "82001",
              "addressCountry": "US"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "41.139981",
              "longitude": "-104.820246"
            },
            "openingHours": "Mo-Su 00:00-23:59",
            "serviceArea": {
              "@type": "Place",
              "name": "Cheyenne, Wyoming"
            },
            "priceRange": "$$",
            "description": "Professional hydro jetting services in Cheyenne, Wyoming. We provide expert high-pressure pipe cleaning, drain clearing, and preventative maintenance for residential and commercial properties throughout the Cheyenne metro area."
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Hydro Jetting",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Cheyenne Hydro Jetting Services",
              "telephone": "+1-877-792-1410"
            },
            "areaServed": {
              "@type": "Place",
              "name": "Cheyenne, Wyoming"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Hydro Jetting Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Residential Hydro Jetting"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Commercial Pipe Cleaning"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Sewer Line Hydro Jetting"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Preventative Maintenance"
                  }
                }
              ]
            }
          })}
        </script>

        {/* Open Graph Tags */}
        <meta property="og:title" content="Hydro jetting Cheyenne WY | Cheyenne Hydro Jetting Services" />
        <meta property="og:description" content="Professional hydro jetting services in Cheyenne, Wyoming. Expert high-pressure pipe cleaning and drain clearing solutions." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://hydro-jetting-cheyenne-wy.com/" />
        <meta property="og:image" content="/hydro_jetting_hero.jpg" />

        {/* Twitter Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Hydro jetting Cheyenne WY | Cheyenne Hydro Jetting Services" />
        <meta name="twitter:description" content="Professional hydro jetting services in Cheyenne WY. Expert high-pressure pipe cleaning and drain clearing solutions. Call (877) 792-1410." />
        <meta name="twitter:image" content="/hydro_jetting_hero.jpg" />
      </Helmet>
      <Header />
      <Hero />
      <Services />
      <WhyUs />
      <HydroJettingInfo />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
