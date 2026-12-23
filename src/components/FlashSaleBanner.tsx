import flashSaleGif from "@/assets/december-flash-sale-prices.gif";

const FlashSaleBanner = () => {
  return (
    <section className="bg-[#FFF6E5] py-6 sm:py-8">
      <div className="container mx-auto px-4">
        <a href="#shop" aria-label="Shop delivered prices. Delivery FREE: 250g Rs 75 · 500g Rs 150 · 1kg Rs 250 · No packing charges" className="block">
          <img
            src={flashSaleGif}
            alt="Rs 275 means Rs 275. Delivered to your home. Delivery FREE: 250g Rs 75 · 500g Rs 150 · 1kg Rs 250 · No packing charges"
            className="mx-auto w-full max-w-5xl rounded-2xl shadow-warm"
            loading="eager"
          />
        </a>
      </div>
    </section>
  );
};

export default FlashSaleBanner;
