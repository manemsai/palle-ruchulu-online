import { useCart } from "@/components/CartContext";
import { useEffect, useState } from "react";
import { Check, Copy, Lock } from "lucide-react";
import { WHATSAPP_DISPLAY, waLink } from "@/lib/site";
import { cartEarnsFreePodi, FREE_PODI_LABEL } from "@/lib/sale";
import upiQr from "@/assets/upi-qr.png";

const inputCls =
  "w-full bg-white border border-[#d2d5d9] rounded-lg px-3.5 py-3 text-sm placeholder:text-[#737373] focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-lg font-semibold text-black mb-4">{children}</h2>
);

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if ((window as any).Razorpay) return resolve(true);
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

const Checkout = () => {
  const { cart } = useCart();
  const [contact, setContact] = useState("");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [pin, setPin] = useState("");
  const [phone, setPhone] = useState("");
  const [payMethod, setPayMethod] = useState<"razorpay" | "upi" | "later">("upi");
  const [upiRef, setUpiRef] = useState("");

  const subtotal = cart.reduce((n, i) => n + i.price * i.quantity, 0);

  const [rzpOn, setRzpOn] = useState(false);
  const [rzpErr, setRzpErr] = useState("");

  useEffect(() => {
    let cancelled = false;
    fetch("/api/create-order.js")
      .then((r) => r.json())
      .then((d) => {
        if (!cancelled && d?.razorpay) {
          setRzpOn(true);
          setPayMethod("razorpay");
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Validate checkout form before allowing Pay
  const isFormValid = Boolean(
    contact.trim() && name.trim() && address.trim() && city.trim() && state.trim() && pin.trim() && phone.trim()
  );

  const sizeLabel = (size: string) => (size === "1000" ? "1kg" : `${size}g`);

  const orderLines = (paymentLine: string) =>
    [
      "Hi! I'd like to place an order from Palle Ruchulu Pickles.",
      "",
      ...cart.map(
        (i) => `• ${i.name} (${sizeLabel(i.size)}) x ${i.quantity} — ₹${i.price * i.quantity}`
      ),
      ...(cartEarnsFreePodi(cart) ? [`${FREE_PODI_LABEL} - Rs 0`] : []),
      `Total: ₹${subtotal}`,
      `Payment: ${paymentLine}`,
      `Name: ${name}`,
      `Contact: ${contact}`,
      `Phone: ${phone}`,
      `Address: ${address}, ${city}, ${state} - ${pin}`,
    ].join("\n");

  // Pay with Razorpay — creates an order on the server then opens Razorpay checkout
  const payWithRazorpay = async () => {
    if (!isFormValid || subtotal <= 0) return;
    setRzpErr("");
    const ok = await loadRazorpayScript();
    if (!ok || !(window as any).Razorpay) {
      setRzpErr("Razorpay failed to load. Please try UPI or Pay Later.");
      return;
    }
    try {
      const res = await fetch("/api/create-order.js", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: Math.round(subtotal * 100) }),
      });
      const data = await res.json();
      if (!res.ok || !data?.orderId) {
        setRzpErr(data?.error || "Could not start Razorpay. Please try UPI or Pay Later.");
        return;
      }
      const options = {
        key: data.keyId,
        amount: data.amount,
        currency: data.currency || "INR",
        name: "Palle Ruchulu Pickles",
        description: "Pickles order",
        order_id: data.orderId,
        prefill: { name, contact },
        theme: { color: "#b45309" },
        handler: () => {
          // Payment succeeded — hand the order to WhatsApp for confirmation
          window.open(waLink(orderLines("Razorpay (online, paid)")), "_blank");
        },
        modal: {
          ondismiss: () => {
            setRzpErr("Payment was cancelled. You can retry or choose UPI / Pay Later.");
          },
        },
      };
      new (window as any).Razorpay(options).open();
    } catch {
      setRzpErr("Could not reach the payment server. Please try UPI or Pay Later.");
    }
  };

  const sendWhatsAppOrder = () => {
    if (!isFormValid || subtotal <= 0) return;
    if (payMethod === "razorpay") {
      payWithRazorpay();
      return;
    }
    const paymentLine =
      payMethod === "upi"
        ? `UPI (paid ₹${subtotal}${upiRef ? `, UTR: ${upiRef}` : ""})`
        : "Pay after confirmation — on WhatsApp";
    window.open(waLink(orderLines(paymentLine)), "_blank");
  };

  const placeOrder = () => {
    if (!isFormValid || subtotal <= 0) return;
    if (payMethod === "razorpay") {
      payWithRazorpay();
      return;
    }
    sendWhatsAppOrder();
  };

  const copyUpiNumber = async () => {
    const num = "9848803193";
    try {
      await navigator.clipboard.writeText(num);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = num;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[13px] text-[#737373] mb-8">
          <a href="/" className="hover:text-black">Cart</a>
          <span className="text-[#bdbdbd]">›</span>
          <span className="text-black font-medium">Information</span>
          <span className="text-[#bdbdbd]">›</span>
          <span className="hover:text-black">Payment</span>
        </nav>

        <div className="grid lg:grid-cols-[1fr_380px] gap-10">
          <div>
            {/* Contact */}
            <section className="mb-10">
              <SectionTitle>Contact</SectionTitle>
              <input
                type="text"
                placeholder="Email or mobile phone number"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className={inputCls}
                autoComplete="email"
              />
            </section>

            {/* Delivery */}
            <section className="mb-10">
              <SectionTitle>Delivery</SectionTitle>
              <div className="space-y-3">
                <input type="text" placeholder="First name" value={name} onChange={(e) => setName(e.target.value)} className={inputCls} autoComplete="given-name" />
                <input type="tel" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} className={inputCls} autoComplete="tel" />
                <input type="text" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} className={inputCls} autoComplete="street-address" />
                <input type="text" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} className={inputCls} autoComplete="address-level2" />
                <input type="text" placeholder="State" value={state} onChange={(e) => setState(e.target.value)} className={inputCls} autoComplete="address-level1" />
                <input type="text" placeholder="PIN code" value={pin} onChange={(e) => setPin(e.target.value)} className={inputCls} autoComplete="postal-code" />
              </div>
            </section>

            {/* Shipping method */}
            <section className="mb-10">
              <SectionTitle>Shipping method</SectionTitle>
              <div className="border border-[#d2d5d9] rounded-lg px-4 py-4 text-sm bg-[#fafafa]">
                FREE - December Flash Sale
              </div>
            </section>

            {/* Payment */}
            <section>
              <SectionTitle>Payment</SectionTitle>
              <p className="text-sm text-[#737373] mb-4">All transactions are secure and encrypted.</p>

              {/* Payment method radio list */}
              <div className="border border-[#d2d5d9] rounded-lg overflow-hidden divide-y divide-[#e5e5e5]">
                {/* Razorpay (only when server keys are configured) */}
                {rzpOn && (
                  <label className="flex items-start gap-3 px-4 py-4 cursor-pointer hover:bg-[#fafafa]">
                    <input
                      type="radio"
                      name="payMethod"
                      checked={payMethod === "razorpay"}
                      onChange={() => setPayMethod("razorpay")}
                      className="mt-1 accent-black"
                    />
                    <span className="flex-1">
                      <span className="flex items-center gap-2 text-sm font-medium text-black">
                        Pay securely online
                        <span className="text-[11px] font-semibold bg-green-100 text-green-800 px-2 py-0.5 rounded-full">Recommended</span>
                      </span>
                      <span className="block text-xs text-[#737373] mt-1">UPI, cards, netbanking &amp; wallets via Razorpay.</span>
                    </span>
                  </label>
                )}

                {/* UPI */}
                <label className="flex items-start gap-3 px-4 py-4 cursor-pointer hover:bg-[#fafafa]">
                  <input
                    type="radio"
                    name="payMethod"
                    checked={payMethod === "upi"}
                    onChange={() => setPayMethod("upi")}
                    className="mt-1 accent-black"
                  />
                  <span className="flex-1">
                    <span className="text-sm font-medium text-black">UPI</span>
                    <span className="block text-xs text-[#737373] mt-1">GPay, PhonePe, Paytm — pay by scanning the QR or using the UPI number.</span>

                    {payMethod === "upi" && (
                      <span className="mt-3 block">
                        <span className="grid grid-cols-[110px_1fr] gap-4 items-start">
                          <span className="block border border-[#e5e5e5] rounded-lg overflow-hidden">
                            <img src={upiQr} alt="UPI QR code for Palle Ruchulu" className="w-full aspect-square object-cover" />
                          </span>
                          <span className="block text-sm">
                            <span className="block font-semibold text-black">Pay to UPI number</span>
                            <span className="mt-1 flex items-center gap-2">
                              <span className="font-mono font-semibold">+91 98488 03193</span>
                              <button
                                type="button"
                                onClick={copyUpiNumber}
                                className="inline-flex items-center gap-1 text-xs font-medium text-black border border-[#d2d5d9] rounded-full px-2.5 py-1 hover:bg-[#f5f5f5]"
                              >
                                <Copy className="h-3.5 w-3.5" /> Copy
                              </button>
                            </span>
                            <span className="mt-2 block text-xs text-[#737373]">
                              Amount to pay: <span className="font-semibold text-black">₹{subtotal}</span>
                            </span>
                          </span>
                        </span>

                        <span className="mt-3 block">
                          <label className="block text-xs font-medium text-black mb-1">UPI Transaction ID / UTR <span className="font-normal text-[#737373]">(optional)</span></label>
                          <input
                            type="text"
                            placeholder="e.g. 123456789012"
                            value={upiRef}
                            onChange={(e) => setUpiRef(e.target.value)}
                            className={inputCls}
                          />
                        </span>
                      </span>
                    )}
                  </span>
                </label>

                {/* Pay later */}
                <label className="flex items-start gap-3 px-4 py-4 cursor-pointer hover:bg-[#fafafa]">
                  <input
                    type="radio"
                    name="payMethod"
                    checked={payMethod === "later"}
                    onChange={() => setPayMethod("later")}
                    className="mt-1 accent-black"
                  />
                  <span className="flex-1">
                    <span className="text-sm font-medium text-black">Pay after confirmation — on WhatsApp</span>
                    <span className="block text-xs text-[#737373] mt-1">We confirm your order on WhatsApp first, then you pay.</span>
                  </span>
                </label>
              </div>

              {rzpErr && (
                <p className="mt-3 text-sm text-red-600">{rzpErr}</p>
              )}

              {/* Pay now */}
              <button
                onClick={placeOrder}
                disabled={!isFormValid || subtotal <= 0}
                className="mt-6 w-full rounded-lg bg-black py-4 text-white font-semibold hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {payMethod === "razorpay" ? "Pay now" : "Pay now"}
              </button>
              <p className="mt-3 text-xs leading-relaxed text-[#737373] text-center">
                {payMethod === "razorpay"
                  ? "You will be redirected to secure Razorpay to complete your payment."
                  : payMethod === "upi"
                    ? "Pay in your UPI app first, then tap Pay now — your order opens in WhatsApp for confirmation. Delivery is FREE during the December Flash Sale."
                    : "Your order opens in WhatsApp — we confirm it with you there. Delivery is FREE during the December Flash Sale."}
              </p>

              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[#737373]">
                <Lock className="h-3.5 w-3.5 mt-0.5 shrink-0" />
                <span>
                  <span className="font-semibold text-black">Your data is protected.</span> We never store card or UPI details. Orders are confirmed with you on WhatsApp before dispatch — the order is packed fresh after confirmation.
                </span>
              </p>
            </section>
          </div>

          {/* Order summary */}
          <aside className="lg:sticky lg:top-6 h-fit">
            <div className="border border-[#e5e5e5] rounded-xl p-5 bg-[#fafafa]">
              <h2 className="text-base font-semibold text-black mb-4">Order summary</h2>
              {cart.length === 0 ? (
                <p className="text-sm text-[#737373]">Your cart is empty.</p>
              ) : (
                <ul className="space-y-3">
                  {cart.map((item, i) => (
                    <li key={i} className="flex gap-3 items-start">
                      <img src={item.image} alt={item.name} className="w-12 h-12 rounded-lg object-cover" />
                      <div className="flex-1 text-sm">
                        <p className="font-medium text-black leading-snug">{item.name}</p>
                        <p className="text-xs text-[#737373]">{sizeLabel(item.size)} × {item.quantity}</p>
                      </div>
                      <span className="text-sm font-medium text-black">₹{item.price * item.quantity}</span>
                    </li>
                  ))}
                  {cartEarnsFreePodi(cart) && (
                    <li className="flex gap-3 items-start rounded-lg bg-emerald-50 px-3 py-2">
                      <div className="flex-1 text-sm">
                        <p className="font-semibold text-emerald-800 leading-snug">{FREE_PODI_LABEL}</p>
                      </div>
                      <span className="text-sm font-bold text-emerald-800">Rs 0</span>
                    </li>
                  )}
                </ul>
              )}
              <div className="border-t border-[#e5e5e5] mt-4 pt-4 space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-[#737373]">Subtotal</span><span>₹{subtotal}</span></div>
                <div className="flex justify-between"><span className="text-[#737373]">Shipping</span><span className="font-semibold text-emerald-700">FREE - December Flash Sale</span></div>
                <div className="flex justify-between font-bold text-black text-base pt-1"><span>Total</span><span>₹{subtotal}</span></div>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm text-[#737373]">
              <Check className="h-4 w-4 text-green-700" />
              <span>Need help? WhatsApp us at {WHATSAPP_DISPLAY}</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
