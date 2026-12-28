import { useCart } from "@/components/CartContext";
import { useState } from "react";
import { Lock } from "lucide-react";
import { waLink } from "@/lib/site";
import { cartEarnsFreePodi, cartDeliveryValue, FREE_PODI_LABEL } from "@/lib/sale";

const inputCls =
  "w-full bg-white border border-[#d2d5d9] rounded-lg px-3.5 py-3 text-sm placeholder:text-[#737373] focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-lg font-semibold text-black mb-4">{children}</h2>
);

const Checkout = () => {
  const { cart } = useCart();
  const [contact, setContact] = useState("");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pin, setPin] = useState("");
  const [phone, setPhone] = useState("");
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const sizeLabel = (size: string) => (size === "1000" ? "1kg" : `${size}g`);

  const orderLines = () =>
    [
      "Hi Palle Ruchulu! I want to place an order.",
      "Items:",
      ...cart.map(
        (i) => `- ${i.name} (${sizeLabel(i.size)}) x ${i.quantity} - Rs ${i.price * i.quantity}`
      ),
      ...(cartEarnsFreePodi(cart) ? [`${FREE_PODI_LABEL} - Rs 0`] : []),
      `Total: Rs ${subtotal} (FREE delivery — you save Rs ${cartDeliveryValue(cart)} · No packing charges)`,
      `Name: ${name.trim()}`,
      address.trim()
        ? `Address: ${address.trim()}, ${city.trim()} ${pin.trim()}, ${state.trim()}`
        : "",
      `Phone: ${phone.trim()}`,
      contact.trim() ? `Contact: ${contact.trim()}` : "",
      "Please confirm my order and payment details.",
    ].filter(Boolean);

  const placeOrder = () => {
    if (cart.length === 0) return;
    if (!name.trim() || !phone.trim()) {
      alert("Please enter your name and phone number so we can confirm your order.");
      return;
    }
    window.open(waLink(orderLines().join("\n")), "_blank");
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <header className="py-5 flex flex-col items-start gap-1">
          <h1 className="text-2xl font-bold text-black">Palle Ruchulu Pickles</h1>
          <p className="text-sm text-[#737373]">Homemade Andhra pickles & karam podis</p>
        </header>
        <nav className="py-5 text-sm text-[#737373] flex items-center gap-2">
          <span className="text-[#737373]">Cart</span>
          <span>›</span>
          <span className="text-black font-medium">Information</span>
          <span>›</span>
          <span className="font-medium text-black">Payment</span>
        </nav>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <section className="mb-8">
              <SectionTitle>Contact</SectionTitle>
              <input type="text" placeholder="Email or mobile phone number" value={contact} onChange={(e) => setContact(e.target.value)} className={inputCls} />
            </section>
            <section className="mb-8">
              <SectionTitle>Delivery address</SectionTitle>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} />
                <input type="tel" placeholder="Phone (WhatsApp)" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} />
                <input type="text" placeholder="Flat / House no. / Street" value={address} onChange={(e) => setAddress(e.target.value)} className={`${inputCls} sm:col-span-2`} />
                <input type="text" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} className={inputCls} />
                <input type="text" placeholder="State" value={state} onChange={(e) => setState(e.target.value)} className={inputCls} />
                <input type="text" placeholder="PIN code" value={pin} onChange={(e) => setPin(e.target.value)} className={inputCls} />
              </div>
            </section>
            <section className="mb-8">
              <SectionTitle>Shipping</SectionTitle>
              <div className="border border-[#d2d5d9] rounded-lg px-4 py-4 text-sm bg-[#fafafa]">Delivery Rs {cartDeliveryValue(cart)} FREE · No packing charges</div>
            </section>
            <section>
              <SectionTitle>Payment</SectionTitle>
              <div className="border border-[#d2d5d9] rounded-lg px-4 py-4 bg-[#f6f9ff]">
                <p className="text-sm font-medium text-black">Order on WhatsApp</p>
                <p className="text-xs text-[#737373] mt-1">Tap the button below and your order opens in WhatsApp. We will confirm your order and share payment details there.</p>
              </div>
              <button onClick={placeOrder} disabled={cart.length === 0} className="w-full mt-4 bg-[#1a73e8] hover:bg-[#1666c5] disabled:opacity-60 text-white font-semibold py-4 flex items-center justify-center gap-2">
                <Lock className="w-4 h-4" />
                Place order on WhatsApp
              </button>
              <p className="mt-3 text-xs leading-relaxed text-[#737373]">Your order opens in WhatsApp for confirmation. Please confirm payment details with us there before paying.</p>
            </section>
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="bg-[#f6f6f7] border border-[#e5e5e5] rounded-xl p-5 lg:sticky lg:top-6">
              <h2 className="text-lg font-semibold text-black mb-4">Order summary</h2>
              {cart.length === 0 ? (
                <p className="text-sm text-[#737373]">Your cart is empty.</p>
              ) : (
                <ul className="space-y-4">
                  {cart.map((item, i) => (
                    <li key={i} className="flex gap-3">
                      <div className="relative shrink-0">
                        <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                        <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#737373] text-white text-[11px] flex items-center justify-center">{item.quantity}</span>
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-black">{item.name}</p>
                        <p className="text-xs text-[#737373]">{sizeLabel(item.size)}</p>
                      </div>
                      <p className="text-sm font-medium text-black">₹{item.price * item.quantity}</p>
                    </li>
                  ))}
                  {cartEarnsFreePodi(cart) && (
                    <li className="flex gap-3 rounded-lg bg-emerald-50 px-3 py-2">
                      <div className="flex-1"><p className="text-sm font-semibold text-emerald-800">{FREE_PODI_LABEL}</p></div>
                      <p className="text-sm font-bold text-emerald-800">Rs 0</p>
                    </li>
                  )}
                </ul>
              )}
              <div className="border-t border-[#e5e5e5] mt-5 pt-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-[#737373]">Subtotal</span><span className="font-medium">Rs {subtotal}</span></div>
                <div className="flex justify-between"><span className="text-[#737373]">Shipping</span><span className="font-semibold text-emerald-700">Delivery Rs {cartDeliveryValue(cart)} FREE · No packing charges</span></div>
                <div className="flex justify-between pt-2"><span className="text-base font-semibold">Total</span><span className="text-xl font-bold text-black">Rs {subtotal}</span></div>
              </div>
            </div>
            <p className="mt-4 text-xs text-[#737373] flex items-center gap-1.5"><Lock className="h-3.5 w-3.5" />Secure checkout · Your order is confirmed on WhatsApp</p>
          </div>
        </div>
        <footer className="border-t border-[#e5e5e5] py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-sm text-[#737373]">
          <div className="flex gap-5">
            <a href="/#returns" className="hover:text-black">Refund policy</a>
            <a href="/#shipping" className="hover:text-black">Shipping policy</a>
            <a href="/#privacy" className="hover:text-black">Privacy policy</a>
            <a href="/#terms" className="hover:text-black">Terms of service</a>
            <a href="/#contact" className="hover:text-black">Contact information</a>
          </div>
          <p>All rights reserved Palle Ruchulu Pickles</p>
        </footer>
      </div>
    </div>
  );
};

export default Checkout;
