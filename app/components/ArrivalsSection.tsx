import ProductCard from "./ProductCard";

export default function ArrivalsSection() {
  const products = [
    {
      category: "Men",
      name: "Air Jordan 1 High Retro OG Pollen",
      price: "USD 140.00",
      originalPrice: "USD 170.00",
      image: "/assets/new-arrivals-1.png",
      rating: 5,
      reviewCount: 13,
      saleTag: "Sale",
    },
    {
      category: "Men",
      name: "Air Jordan 1 Mid SE Signal Blue",
      price: "USD 144.00",
      originalPrice: "USD 174.00",
      image: "/assets/new-arrivals-2.png",
      rating: 5,
      reviewCount: 12,
    },
    {
      category: "Unisex",
      name: "Air Jordan 1 High OG X-Ray",
      price: "USD 90.00",
      originalPrice: "USD 140.00",
      image: "/assets/new-arrivals-3.png",
      rating: 4,
      reviewCount: 10,
      saleTag: "Sale",
    },
    {
      category: "Kids",
      name: "Air Jordan 1 Retro High OG RS Shattered",
      price: "USD 250.00",
      originalPrice: "USD 290.00",
      image: "/assets/new-arrivals-4.png",
      rating: 4,
      reviewCount: 7,
    },
  ];

  return (
    <section className="bg-[#e8e8e8] py-14">
      <div className="mx-auto max-w-7xl px-5">
        <h2 className="text-center font-heading text-[44px] font-extrabold uppercase italic tracking-tight text-[#111317]">
          #Shop New Arrivals
        </h2>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>

        <div className="mt-9 text-center">
          <a
            href="#"
            className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5a5a5a] transition hover:text-[#f33552]"
          >
            View all new arrivals &gt;
          </a>
        </div>
      </div>
    </section>
  );
}
