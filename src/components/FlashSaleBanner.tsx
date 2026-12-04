import flashSaleGif from "@/assets/december-flash-sale-prices.gif";

const FlashSaleBanner = () => {
  return (
    <section className="bg-[#FFF6E5] py-6 sm:py-8">
      <div className="container mx-auto px-4">
        <a href="#shop" aria-label="Shop the December Flash Sale" className="block">
          <img
            src={flashSaleGif}
            alt="December Flash Sale — Rs 100 off every pickle, free delivery, and a free 100g podi with any 500g pickle. Ends Dec 31."
            className="mx-auto w-full max-w-3xl rounded-2xl shadow-warm"
            loading="eager"
          />
        </a>
      </div>
    </section>
  );
};

export default FlashSaleBanner;
