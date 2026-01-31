import { Link } from "lucide-react";

const RandomLinks = () => {
  // Randomly selected 4 links from the provided list
  const links = [
    {
      name: "Freeze Proof Outdoor Faucet Replacement OH",
      url: "https://freezeproofoutdoorfaucetreplacementoh.netlify.app/"
    },
    {
      name: "Balcony Drain Leak Detection Service AU",
      url: "https://balconydrainleakdetectionservicesau.vercel.app/"
    },
    {
      name: "Pot Filler Faucet Installation Round Rock",
      url: "https://potfillerfaucetinstallationroundroc.vercel.app/"
    },
    {
      name: "Knob and Tube Wiring Replacement Savanna",
      url: "https://knobandtubewiringreplacementsavanna.vercel.app/"
    }
  ];

  return (
    <section className="py-12 bg-slate-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-heading font-bold text-slate-900 mb-2">
            Related Services
          </h3>
          <p className="text-slate-600">
            Explore our network of specialized plumbing and electrical services
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-lg hover:shadow-md hover:border-orange-300 transition-all duration-200 text-slate-700 hover:text-orange-600 font-medium"
            >
              <Link className="w-4 h-4" />
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RandomLinks;