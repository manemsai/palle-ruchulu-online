import { Button } from "@/components/ui/button";
import { Flame, Leaf, Phone, Truck } from "lucide-react";
import heroImage from "@/assets/hero-banner.jpg";
import { waLink } from "@/lib/site";

const trustItems = [
  { icon: Leaf, label: "No preservatives" },
  { icon: Flame, label: "Traditional recipes" },
  { icon: Truck, label: "Pan-India delivery" },
];

const Hero = () => {
  const scrollToShop = () => {
    document.getElementById("shop")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative px-3 sm:px-4 pt-4 sm:pt-6 bg-background">
      <div className="relative overflow-hidden rounded-[2rem] shadow-warm max-w-7xl mx-auto">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Traditional Andhra pickles in jars with fresh chilies and mangoes"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#14532d]/95 via-[#1e7a34]/85 to-[#1e7a34]/35" />
          <div className="absolute inset-0 texture-dots" />
        </div>

        <div className="relative z-10 px-5 sm:px-10 py-12 sm:py-20 lg:py-24">
          <div className="kolam-border kolam-turmeric mb-6 max-w-md" aria-hidden="true" />
          <div className="max-w-2xl text-white text-center sm:text-left mx-auto sm:mx-0">
            <p className="eyebrow !text-amber-300 mb-4 justify-center sm:justify-start">
              Palle Ruchulu Pickles · Homemade in India · Small batches
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] mb-5 drop-shadow-xl">
              Rs 275 means Rs 275.
              <span className="block italic text-amber-200">Delivered to your home.</span>
            </h1>
            <p className="text-lg sm:text-2xl font-extrabold text-emerald-100 mb-4">
              FREE delivery on every order<br />
              You save Rs 75 on 250g · Rs 150 on 500g · Rs 250 on 1kg<br />
              No packing charges. Price you see is price you pay.
            </p>
            <p className="text-base sm:text-lg text-white/90 mb-4 max-w-xl leading-relaxed">
              Authentic Andhra pickles and karam podis — sun-matured, hand-pounded,
              and packed fresh for your family. No preservatives, no shortcuts.
            </p>
            <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-amber-200/90 mb-8">
              29 family recipes · Veg, non-veg &amp; powders
            </p>

            <div className="flex flex-wrap justify-center sm:justify-start gap-3 mb-9">
              <Button
                size="lg"
                onClick={scrollToShop}
                className="bg-[#c8102e] hover:bg-[#a50d26] text-white text-base font-extrabold px-8 py-6 rounded-full shadow-warm"
              >
                SHOP PICKLES →
              </Button>
              <Button
                size="lg"
                onClick={() => window.open(waLink(), "_blank")}
                className="bg-[#25D366] hover:bg-[#1eb85a] text-white text-base font-extrabold px-8 py-6 rounded-full"
              >
                <Phone className="w-5 h-5 mr-2" /> WhatsApp Us
              </Button>
            </div>

            <div className="flex flex-wrap justify-center sm:justify-start gap-x-7 gap-y-3">
              {trustItems.map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-2 text-sm font-semibold text-white/90">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 backdrop-blur-sm">
                    <Icon className="h-4 w-4 text-amber-300" />
                  </span>
                  {label}
                </span>
              ))}
            </div>
          </div>
          <div className="kolam-border kolam-turmeric mt-8 max-w-md mx-auto sm:mx-0" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
