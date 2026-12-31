import { Link, useSearchParams } from "react-router-dom";
import Shop from "@/components/Shop";
import Reviews from "@/components/Reviews";
import About from "@/components/About";
import Faq from "@/components/Faq";
import ReturnPolicy from "@/components/ReturnPolicy";
import Craft from "@/components/Craft";
import WhyUs from "@/components/WhyUs";
import HowItWorks from "@/components/HowItWorks";
import WhatsappPromo from "@/components/WhatsappPromo";
import { Benefits, ComboPacks, FinalPrice } from "@/components/Sections";
import { vegProducts, nonVegProducts, karamProducts, allProducts } from "@/lib/catalog";
import { usePageMeta } from "@/components/Layout";

const PageHead = ({ title, sub }: { title: string; sub: string }) => (
  <section className="px-4 pt-10 pb-2 text-center">
    <div className="kolam-border kolam-red mb-6 max-w-3xl mx-auto" aria-hidden="true" />
    <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#c8102e]">{title}</h1>
    <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">{sub}</p>
    <p className="mt-2 font-bold text-[#1e7a34]">FREE delivery on every order · No packing charges · Price you see is price you pay</p>
  </section>
);

export const VegPage = () => { usePageMeta("Veg Pickles Online | Andhra Veg Pickles – Palle Ruchulu", "13 homemade Andhra veg pickles — avakaya, gongura, lemon and more from Rs 275 with FREE delivery across India.", "/veg-pickles"); return (<><PageHead title="Veg Pickles" sub="13 family recipes — sun-matured, hand-pounded, packed fresh for your family." /><Benefits /><Shop products={vegProducts} title="Shop Veg Pickles" subtitle="13 veg pickles · 250g, 500g and 1kg packs" /></>); };

export const NonVegPage = () => { usePageMeta("Non-Veg Pickles Online | Chicken, Mutton & Prawns – Palle Ruchulu", "10 homemade Andhra non-veg pickles — chicken, gongura chicken, mutton, prawns and fish with FREE delivery across India.", "/non-veg-pickles"); return (<><PageHead title="Non-Veg Pickles" sub="Chicken, mutton, prawns and fish — marinated overnight, simmered low and slow." /><Benefits /><Shop products={nonVegProducts} title="Shop Non-Veg Pickles" subtitle="10 non-veg pickles · 250g, 500g and 1kg packs" /></>); };

export const KaramPage = () => { usePageMeta("Karam Podi Online | Andhra Spice Powders – Palle Ruchulu", "Order homemade Andhra karam podi online from Palle Ruchulu Pickles. Nalla, Karivepaku, Velluli, Munagaku, Kandhi and Kakarakaya karam from Rs 180 with FREE delivery.", "/karam-podi"); return (<><PageHead title="Karam Podi for rice, idli and dosa" sub="A spoon of karam podi with hot rice and ghee is breakfast, lunch and comfort in one. Our podis are roasted and stone-ground in small batches: Nalla Karam for nutty depth, Karivepaku for curry-leaf aroma, Velluli for garlic lovers, Munagaku for moringa goodness, Kandhi for fiery classic heat, and Kakarakaya for a bittersweet edge." /><Benefits /><Shop products={karamProducts} title="Shop Karam Podi" subtitle="6 stone-ground spice podis · 250g packs" /><section className="container mx-auto px-4 pb-14 max-w-3xl"><p>No packing charges. A free 100g karam podi is included with pickle orders of 500g and above. Delivery takes 7–10 days across India.</p><p className="mt-3">Browse <Link className="underline font-bold" to="/veg-pickles">veg pickles</Link>, <Link className="underline font-bold" to="/non-veg-pickles">non-veg pickles</Link> or read our <Link className="underline font-bold" to="/reviews">customer reviews</Link>.</p></section></>); };

export const CombosPage = () => { usePageMeta("Pickle Combo Packs | January Pongal Offer – Palle Ruchulu", "Combo packs save Rs 101 to Rs 176 plus FREE 100g karam podi and FREE delivery. January Pongal Offer till Jan 14.", "/combos"); return (<><PageHead title="Combo Packs" sub="Family packs with free 100g karam podi and free delivery." /><ComboPacks /><FinalPrice /></>); };

export const ReviewsPage = () => { usePageMeta("Customer Reviews – Palle Ruchulu Pickles", "Real customer reviews of Palle Ruchulu Andhra pickles and karam podis. Write a review — it appears on the website right away.", "/reviews"); return (<><PageHead title="Customer Reviews" sub="Tell us how it was. Your review helps the next family choose." /><Reviews /></>); };

export const StoryPage = () => { usePageMeta("Our Story – Palle Ruchulu Pickles", "Palle Ruchulu means taste of the village. Traditional Andhra family recipes, made fresh in small batches, no preservatives.", "/our-story"); return (<><About /><Craft /><WhyUs /><HowItWorks /></>); };

export const FaqPage = () => { usePageMeta("FAQ & Contact – Palle Ruchulu Pickles", "Ordering, delivery, returns and contact on WhatsApp 98488 03193. Free delivery across India in 7–10 days.", "/faq"); return (<><PageHead title="FAQ & Contact" sub="Order on WhatsApp 98488 03193 — quick and personal." /><HowItWorks /><Faq /><ReturnPolicy /><WhatsappPromo /></>); };

export const SearchPage = () => { const [params] = useSearchParams(); const q = params.get("q") ?? ""; usePageMeta("Search Pickles – Palle Ruchulu", "Search Andhra pickles and karam podis at Palle Ruchulu.", "/search"); return (<><PageHead title="Search" sub="Find your favourite pickle or podi." /><Shop products={allProducts} title={q ? `Results for “${q}”` : "Shop all pickles & podis"} subtitle="29 homemade products · Made fresh in small batches" initialQuery={q} /></>); };
