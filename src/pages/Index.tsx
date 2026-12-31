import { Link } from "react-router-dom";
import Hero from "@/components/Hero";
import FlashSaleBanner from "@/components/FlashSaleBanner";
import CategoryTiles from "@/components/CategoryTiles";
import Shop from "@/components/Shop";
import Craft from "@/components/Craft";
import WhyUs from "@/components/WhyUs";
import HowItWorks from "@/components/HowItWorks";
import Reviews from "@/components/Reviews";
import { Benefits, OfferStrip, ComboPacks, FinalPrice } from "@/components/Sections";
import { bestsellers } from "@/lib/catalog";
import { usePageMeta } from "@/components/Layout";

const Index = () => {
  usePageMeta("Palle Ruchulu Pickles | Buy Andhra Pickles Online in India – Free Delivery", "Authentic Andhra pickles and karam podis with FREE delivery on every order. Rs 275 means Rs 275, delivered to your home anywhere in India.", "/");
  return (<>
    <FlashSaleBanner />
    <Hero />
    <Benefits />
    <OfferStrip />
    <ComboPacks />
    <CategoryTiles />
    <Shop products={bestsellers} title="Bestsellers" subtitle="Our most loved pickles & podis · Made fresh in small batches" />
    <div className="text-center pb-10 flex flex-wrap justify-center gap-3 px-4">
      <Link to="/veg-pickles" className="rounded-full bg-[#1e7a34] text-white font-extrabold px-6 py-3">Shop Veg Pickles</Link>
      <Link to="/non-veg-pickles" className="rounded-full bg-[#c8102e] text-white font-extrabold px-6 py-3">Shop Non-Veg Pickles</Link>
      <Link to="/karam-podi" className="rounded-full bg-[#f5a800] text-[#3a2200] font-extrabold px-6 py-3">Shop Karam Podi</Link>
    </div>
    <Craft />
    <WhyUs />
    <HowItWorks />
    <Reviews />
    <FinalPrice />
  </>);
};
export default Index;
