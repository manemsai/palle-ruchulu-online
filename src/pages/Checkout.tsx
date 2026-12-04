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
  const [copied, setCopied] = useState(false);
  const [gatewayReady, setGatewayReady] = useState(false);
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState("");
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const sizeLabel = (size: string) => (size === "1000" ? "1kg" : `${size}g`);

  // Ping the server: it reports { razorpay: true } only when RAZORPAY_KEY_ID / SECRET exist in env.
  useEffect(() => {
    fetch("/api/create-order")
      .then((r) => (r.ok ? r.json() : { razorpay: false }))
      .then((d) => {
        if (d?.razorpay) setGatewayReady(true);
      })
      .catch(() => {});
  }, []);

  const copyUpiNumber = async () => {
    const num = WHATSAPP_DISPLAY.replace(/\s/g, "");
    await navigator.clipboard.writeText(num);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const orderLines = (paymentLine: string) =>
    [
      "Hi! I'd like to place an order from Palle Ruchulu Pickles.",
      "",
      ...cart.map(
        (i) => `• ${i.name} (${sizeLabel(i.size)}) x ${i.quantity} — ₹${i.price * i.quantity}`
      ),
      ...(cartEarnsFreePodi(cart) ? [`${FREE_PODI_LABEL} - Rs 0`] : []),
      `Total: ₹${subtotal}`,
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      address.trim()
        ? `Address: ${address.trim()}, ${city.trim()} ${pin.trim()}, ${state.trim()}`
        : "",
      contact.trim() ? `Contact: ${contact.trim()}` : "",
      paymentLine,
    ].filter(Boolean);

  const sendWhatsAppOrder = (paymentLine: string) =>
    window.open(waLink(orderLines(paymentLine).join("\n")), "_blank");

  const payWithRazorpay = async () => {
    setPayError("");
    setPaying(true);
    try {
      const loaded = await loadRazorpayScript();
      if (!loaded || !(window as any).Razorpay) {
        throw new Error("Razorpay failed to load");
      }
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: subtotal * 100 }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Could not create Razorpay order");
      const rzp = new (window as any).Razorpay({
        key: data.keyId,
        amount: data.amount,
        currency: data.currency || "INR",
        name: "Palle Ruchulu Pickles",
        description: "Pickle order",
        order_id: data.orderId,
        prefill: {
          name: name.trim(),
          contact: phone.trim(),
        },
        theme: { color: "#9c221a" },
        handler: (r: any) => {
          setPaying(false);
          sendWhatsAppOrder(
            `Payment: Paid online via Razorpay (Payment ID: ${r.razorpay_payment_id}). Please verify and confirm.`
          );
        },
      });
      rzp.on("payment.failed", (r: any) => {
        setPaying(false);
        setPayError(
          `Payment failed: ${r?.error?.description || "please try again or use UPI"}`
        );
      });
      rzp.open();
    } catch (e) {
      setPaying(false);
      setPayError(
        `Payment failed: ${(e as any)?.message || "please try again or use UPI"}`
      );
    }
  };

  const placeOrder = () => {
    if (cart.length === 0) return;
    if (!name.trim() || !phone.trim()) {
      alert("Please enter your name and phone number so we can confirm your order.");
      return;
    }
    if (payMethod === "razorpay") {
      payWithRazorpay();
      return;
    }
    sendWhatsAppOrder(
      payMethod === "upi"
        ? `Payment: Paid via UPI to ${WHATSAPP_DISPLAY}${upiRef.trim() ? ` (Ref: ${upiRef.trim()})` : ""}`
        : "Payment: Will pay after confirmation"
    );
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Store header */}
        <header className="py-5 flex flex-col items-start gap-1">
          <h1 className="text-2xl font-bold text-black">Palle Ruchulu Pickles</h1>
          <p className="text-sm text-[#737373]">Homemade Andhra pickles & karam podis</p>
        </header>

        {/* Breadcrumb */}
        <nav className="py-5 text-sm text-[#737373] flex items-center gap-2">
          <span className="text-[#737373]">Cart</span>
          <span>›</span>
          <span className="text-black font-medium">Information</span>
          <span>›</span>
          <span className="font-medium text-black">Payment</span>
        </nav>

        {/* Main layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16">
          {/* LEFT */}
          <div className="lg:col-span-7 order-2 lg:order-1">
            {/* Contact */}
            <section className="mb-8">
              <SectionTitle>Contact</SectionTitle>
              <input
                type="text"
                placeholder="Email or mobile phone number"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                className={inputCls}
              />
            </section>

            {/* Delivery */}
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

            {/* Shipping */}
            <section className="mb-8">
              <SectionTitle>Shipping</SectionTitle>
              <div className="border border-[#d2d5d9] rounded-lg px-4 py-4 text-sm bg-[#fafafa]">
                FREE - December Flash Sale
              </div>
            </section>

            {/* Payment */}
            <section>
              <SectionTitle>Payment</SectionTitle>
              <p className="text-sm text-[#737373] mb-4">All transactions are secure and encrypted.</p>

              {/* Razorpay (only when server keys are configured) */}
              <div className="border border-[#d2d5d9] rounded-lg overflow-hidden divide-y divide-[#e5e5e5]">
                {gatewayReady && (
                  <div
                    onClick={() => setPayMethod("razorpay")}
                    className={`flex items-center gap-3 px-4 py-4 ${payMethod === "razorpay" ? "bg-[#f6f9ff]" : "bg-white"}`}
                  >
                    <input
                      type="radio"
                      name="payMethod"
                      checked={payMethod === "razorpay"}
                      onChange={() => setPayMethod("razorpay")}
                      className="accent-[#1a73e8]"
                    />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-black">Razorpay Secure — UPI, Cards, Netbanking</p>
                      <div className="mt-2 flex gap-1.5">
                        <span className="text-[11px] font-semibold bg-[#f0f0f0] px-2 py-0.5 rounded">UPI</span>
                        <span className="text-[11px] font-semibold bg-[#f0f0f0] px-2 py-0.5 rounded">Visa</span>
                        <span className="text-[11px] font-semibold bg-[#f0f0f0] px-2 py-0.5 rounded">MC</span>
                        <span className="text-[11px] font-semibold bg-[#f0f0f0] px-2 py-0.5 rounded">+more</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* UPI (manual) */}
                <div
                  onClick={() => setPayMethod("upi")}
                  className={`flex items-center gap-3 px-4 py-4 ${payMethod === "upi" ? "bg-[#f6f9ff]" : "bg-white"}`}
                >
                  <input
                    type="radio"
                    name="payMethod"
                    checked={payMethod === "upi"}
                    onChange={() => setPayMethod("upi")}
                    className="accent-[#1a73e8]"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-black">UPI — Pay via QR / UPI number</p>
                    <p className="text-xs text-[#737373]">Pay to our number, then share the transaction ID below</p>

                    {payMethod === "upi" && (
                      <div className="mt-4">
                        <div className="flex flex-col sm:flex-row items-start gap-4">
                          <img
                            src={upiQr}
                            alt="UPI QR"
                            className="w-36 h-36 border border-[#e5e5e5] rounded-lg object-contain bg-white"
                          />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-black">Scan the QR with any UPI app</p>
                            <p className="text-xs text-[#737373] mt-1">Or pay directly to our UPI number:</p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-sm font-semibold text-black">{WHATSAPP_DISPLAY}</span>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  copyUpiNumber();
                                }}
                                className="flex items-center gap-1 text-xs text-[#1a73e8] font-medium"
                              >
                                <Copy className="w-3.5 h-3.5" />
                                {copied ? "Copied" : "Copy"}
                              </button>
                            </div>
                            <p className="text-sm font-semibold mt-2 text-black">Amount to pay: ₹{subtotal}</p>
                          </div>
                        </div>

                        <input
                          type="text"
                          value={upiRef}
                          onChange={(e) => setUpiRef(e.target.value)}
                          placeholder="UPI transaction / UTR number (optional)"
                          className="w-full bg-white border border-[#d2d5d9] rounded-lg px-3.5 py-3 mt-4 text-sm placeholder:text-[#737373] focus:outline-none focus:border-black focus:ring-2 focus:ring-black/10"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Pay later */}
                <div
                  onClick={() => setPayMethod("later")}
                  className={`flex items-center gap-3 px-4 py-4 ${payMethod === "later" ? "bg-[#f6f9ff]" : "bg-white"}`}
                >
                  <input
                    type="radio"
                    name="payMethod"
                    checked={payMethod === "later"}
                    onChange={() => setPayMethod("later")}
                    className="accent-[#1a73e8]"
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-black">Pay after confirmation — on WhatsApp</p>
                    <p className="text-xs text-[#737373]">We confirm your order first — pay only after we confirm.</p>
                  </div>
                </div>
              </div>

              {payMethod === "razorpay" && gatewayReady && (
                <div className="mt-4 text-sm text-[#737373] bg-[#f6f9ff] border border-[#dbeafe] rounded-lg px-4 py-3">
                  After tapping Pay now, a secure Razorpay window opens — you can pay by UPI, card, netbanking, or wallet.
                </div>
              )}

              {payError && <p className="mt-4 text-sm text-red-600">{payError}</p>}

              {/* Pay now */}
              <button
                onClick={placeOrder}
                disabled={paying || cart.length === 0}
                className="w-full bg-[#1a73e8] hover:bg-[#1666c5] disabled:opacity-60 text-white font-semibold py-4 flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                {paying ? "Opening secure payment…" : "Pay now"}
              </button>
              <p className="mt-3 text-xs leading-relaxed text-[#737373]">
                {payMethod === "upi"
                  ? "Pay in your UPI app first, then tap Pay now — your order opens in WhatsApp for confirmation."
                  : payMethod === "later"
                    ? "No payment now. Tap Pay now and your order opens in WhatsApp for confirmation."
                    : "You will be redirected to secure Razorpay to complete your payment."}
              </p>
            </section>
          </div>

          {/* RIGHT — order summary */}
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
                        <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-[#737373] text-white text-[11px] flex items-center justify-center">
                          {item.quantity}
                        </span>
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
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-emerald-800">{FREE_PODI_LABEL}</p>
                      </div>
                      <p className="text-sm font-bold text-emerald-800">Rs 0</p>
                    </li>
                  )}
                </ul>
              )}

              <div className="border-t border-[#e5e5e5] mt-5 pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#737373]">Subtotal</span>
                  <span className="font-medium">₹{subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#737373]">Shipping</span>
                  <span className="font-semibold text-emerald-700">FREE - December Flash Sale</span>
                </div>
                <div className="flex justify-between pt-2">
                  <span className="text-base font-semibold">Total</span>
                  <span className="text-xl font-bold text-black">₹{subtotal}</span>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs text-[#737373] flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5" />
              Secure checkout · Your order is confirmed on WhatsApp
            </p>
          </div>
        </div>

        {/* Footer links */}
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
