import { MessageCircle, Phone } from "lucide-react";
import { WHATSAPP_DISPLAY, waLink } from "@/lib/site";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const shopLinks = [
  { label: "Veg Pickles", to: "/veg-pickles" },
  { label: "Non-Veg Pickles", to: "/non-veg-pickles" },
  { label: "Karam Powders", to: "/karam-podi" },
  { label: "Combos", to: "/combos" },
];

const helpLinks = [
  { label: "How ordering works", to: "/faq" },
  { label: "Our story", to: "/our-story" },
  { label: "FAQs", to: "/faq" },
  { label: "Reviews", to: "/reviews" },
  { label: "Returns & refunds", to: "/faq" },
];

const Footer = () => {

  return (
    <footer className="bg-[#2A120C] text-[#F5E9D6] pt-14 pb-8 relative overflow-hidden">
      <div className="absolute inset-0 texture-dots opacity-60" />
      <div className="relative container mx-auto px-4">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-10 mb-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <img
                src={logo}
                alt="Palle Ruchulu Pickles logo"
                className="h-11 w-11 rounded-xl object-cover"
              />
              <span className="leading-tight">
                <span className="block font-display text-xl font-bold">
                  Palle Ruchulu
                </span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.28em] text-amber-300">
                  Pickles
                </span>
              </span>
            </div>
            <p className="text-sm text-[#F5E9D6]/75 leading-relaxed max-w-sm">
              Authentic Andhra-style homemade pickles and karam powders — made
              fresh in small batches with traditional family recipes. No
              preservatives, just pure village taste.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-amber-300 text-sm uppercase tracking-[0.18em]">
              Shop
            </h4>
            <ul className="space-y-2.5 text-sm">
              {shopLinks.map((l) => (
                <li key={l.label}>
<Link to={l.to} className="text-[#F5E9D6]/80 hover:text-amber-300 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-amber-300 text-sm uppercase tracking-[0.18em]">
              Help
            </h4>
            <ul className="space-y-2.5 text-sm">
              {helpLinks.map((l) => (
                <li key={l.label}>
<Link to={l.to} className="text-[#F5E9D6]/80 hover:text-amber-300 transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-amber-300 text-sm uppercase tracking-[0.18em]">
              Contact
            </h4>
            <div className="space-y-3 text-sm">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#F5E9D6]/80 hover:text-amber-300 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp us
              </a>
              <a
                href={`tel:+${"919848803193"}`}
                className="flex items-center gap-2 text-[#F5E9D6]/80 hover:text-amber-300 transition-colors"
              >
                <Phone className="w-4 h-4" />
                {WHATSAPP_DISPLAY}
              </a>
              <p className="text-[#F5E9D6]/60 text-xs leading-relaxed">
                Delivery across India in 7–10 days.
                <br />
                FREE delivery on every order<br />You save Rs 75 on 250g · Rs 150 on 500g · Rs 250 on 1kg<br />No packing charges. Price you see is price you pay.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F5E9D6]/60">
          <p>© {new Date().getFullYear()} Palle Ruchulu Pickles. All rights reserved.</p>
          <p>Made with love, salt & sunshine.</p>
        </div>
      </div>
    <nav aria-label="Popular pages" className="relative container mx-auto px-4 pb-6 text-sm flex flex-wrap gap-x-4 gap-y-2"><a href="/andhra-pickles-online">Andhra pickles online</a><a href="/avakaya-pickle">Avakaya pickle</a><a href="/gongura-chicken-pickle">Gongura chicken pickle</a><a href="/prawns-pickle">Prawns pickle</a><a href="/chicken-pickle">Chicken pickle</a><a href="/mutton-pickle">Mutton pickle</a><a href="/karam-podi">Karam podi</a></nav></footer>
  );
};

export default Footer;
