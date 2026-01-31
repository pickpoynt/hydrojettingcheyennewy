import Header from "@/components/landing/Header";
import Hero from "@/components/landing/Hero";
import Services from "@/components/landing/Services";
import WhyUs from "@/components/landing/WhyUs";
import FaucetInstallationInfo from "@/components/landing/FaucetInstallationInfo";
import FAQ from "@/components/landing/FAQ";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";
import RandomLinks from "@/components/landing/RandomLinks";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Faucet installation Sioux Falls SD | Sioux Falls Faucet Installation Pros</title>
        <meta name="description" content="Professional faucet installation services in Sioux Falls, South Dakota. Expert faucet replacement, repair, and installation for kitchens and bathrooms. Licensed plumbers serving Sioux Falls and surrounding areas. Call (877) 792-1410." />
        <meta name="keywords" content="faucet installation Sioux Falls SD, faucet replacement Sioux Falls, kitchen faucet installation South Dakota, bathroom faucet repair Sioux Falls, sink faucet installation Sioux Falls, professional faucet installer Sioux Falls" />
        <link rel="canonical" href="https://faucet-installation-sioux-falls-sd.com/" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Sioux Falls Faucet Installation Pros",
            "image": "/faucet_installation_hero.jpg",
            "telephone": "+1-877-792-1410",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Sioux Falls",
              "addressRegion": "SD",
              "postalCode": "57101",
              "addressCountry": "US"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "43.5460",
              "longitude": "-96.7313"
            },
            "openingHours": "Mo-Su 00:00-23:59",
            "serviceArea": {
              "@type": "Place",
              "name": "Sioux Falls, South Dakota"
            },
            "priceRange": "$$",
            "description": "Professional faucet installation and replacement services in Sioux Falls, South Dakota. We provide expert faucet installation, repair, and maintenance for residential and commercial properties throughout Sioux Falls and surrounding areas."
          })}
        </script>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Faucet Installation",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Sioux Falls Faucet Installation Pros",
              "telephone": "+1-877-792-1410"
            },
            "areaServed": {
              "@type": "Place",
              "name": "Sioux Falls, South Dakota"
            },
            "hasOfferCatalog": {
              "@type": "OfferCatalog",
              "name": "Faucet Installation Services",
              "itemListElement": [
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Kitchen Faucet Installation"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Bathroom Faucet Installation"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Faucet Repair and Replacement"
                  }
                },
                {
                  "@type": "Offer",
                  "itemOffered": {
                    "@type": "Service",
                    "name": "Leaky Faucet Repair"
                  }
                }
              ]
            }
          })}
        </script>

        {/* Open Graph Tags */}
        <meta property="og:title" content="Faucet installation Sioux Falls SD | Sioux Falls Faucet Installation Pros" />
        <meta property="og:description" content="Professional faucet installation services in Sioux Falls, South Dakota. Expert faucet replacement and repair for kitchens and bathrooms." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://faucet-installation-sioux-falls-sd.com/" />
        <meta property="og:image" content="/faucet_installation_hero.jpg" />

        {/* Twitter Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Faucet installation Sioux Falls SD | Sioux Falls Faucet Installation Pros" />
        <meta name="twitter:description" content="Professional faucet installation services in Sioux Falls SD. Expert faucet replacement and repair for kitchens and bathrooms. Call (877) 792-1410." />
        <meta name="twitter:image" content="/faucet_installation_hero.jpg" />
      </Helmet>
      <Header />
      <Hero />
      <Services />
      <WhyUs />
      <FaucetInstallationInfo />
      <FAQ />
      <RandomLinks />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
