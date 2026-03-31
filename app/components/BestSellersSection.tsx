import ProductCard from "./ProductCard";

export default function BestSellersSection() {
  const products = [
    {
      category: "Women",
      name: "Air Jordan 1 Mid SE Multi Patent",
      price: "USD 97.09",
      originalPrice: "USD 132.00",
      image: "/assets/best-seller-1.png",
      rating: 5,
      reviewCount: 17,
      saleTag: "Sale",
    },
    {
      category: "Men",
      name: "Air Jordan 1 Mid SE Dark Chocolate",
      price: "USD 170.00",
      originalPrice: "USD 200.00",
      image: "/assets/best-seller-2.png",
      rating: 5,
      reviewCount: 11,
      saleTag: "Sale",
    },
    {
      category: "Kids",
      name: "Air Jordan 1 Retro High OG RS Shattered",
      price: "USD 250.00",
      originalPrice: "USD 290.00",
      image: "/assets/best-seller-3.png",
      rating: 4,
      reviewCount: 9,
    },
    {
      category: "Women",
      name: "Air Jordan 1 Mid SE Monochrome",
      price: "USD 110.00",
      originalPrice: "USD 132.00",
      image: "/assets/best-seller-4.png",
      rating: 5,
      reviewCount: 21,
      saleTag: "Sale",
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-[#fafafa] via-white to-[#f5f5f5] py-24 md:py-32 lg:py-40 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#f33552]/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#f33552]/5 rounded-full blur-3xl -z-10" />

      <div className="mx-auto max-w-7xl px-5">
        {/* Header Section */}
        <div className="mb-20 md:mb-28">
          <div className="inline-flex items-center gap-2 mb-6">
            <div className="h-1 w-8 bg-[#f33552]" />
            <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[#f33552]">
              Top Picks
            </p>
          </div>

          <div className="max-w-3xl">
            <h2 className="font-heading text-[42px] font-extrabold uppercase italic leading-[0.98] tracking-tight text-[#111317] md:text-[56px] lg:text-[64px]">
              Best Sellers
            </h2>
            <p className="mt-6 text-[15px] leading-relaxed text-[#666666] max-w-2xl">
              Discover our most sought-after sneaker collection, handpicked by our community. Premium quality, timeless design, and unbeatable value.
            </p>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-20">
          {products.map((product, index) => (
            <div
              key={product.name}
              className="animate-in fade-in slide-in-from-bottom-4 duration-500"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <ProductCard {...product} />
            </div>
          ))}
        </div>

        {/* Footer CTA Section */}
        <div className="border-t border-[#e8e8e8] pt-16 md:pt-20">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="font-heading text-[24px] font-bold uppercase italic text-[#111317] mb-3">
                More In Stock
              </h3>
              <p className="text-[14px] text-[#666666] leading-relaxed">
                Browse our complete collection of premium sneakers, exclusive releases, and limited editions. New arrivals added weekly.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row justify-start md:justify-end gap-4">
              <button className="group relative inline-flex items-center gap-3 border-2 border-[#111317] bg-transparent text-[#111317] px-8 py-4 text-[12px] font-bold uppercase tracking-[0.16em] transition duration-300 hover:bg-[#111317] hover:text-white active:scale-95">
                <span>View All</span>
                <span className="inline-block transition group-hover:translate-x-1">→</span>
              </button>
              <button className="group relative inline-flex items-center gap-3 bg-[#f33552] text-white px-8 py-4 text-[12px] font-bold uppercase tracking-[0.16em] transition duration-300 hover:bg-[#d92a3f] active:scale-95">
                <span>Shop Now</span>
                <span className="inline-block transition group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
