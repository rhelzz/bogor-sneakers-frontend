import Image from "next/image";

interface ProductCardProps {
  image: string;
  category: string;
  name: string;
  price: string;
  originalPrice?: string;
  rating?: number;
  reviewCount?: number;
  saleTag?: string;
}

export default function ProductCard({
  image,
  category,
  name,
  price,
  originalPrice,
  rating = 0,
  reviewCount = 0,
  saleTag,
}: ProductCardProps) {
  const stars = Array.from({ length: 5 }, (_, index) => (index < rating ? "*" : "."));

  return (
    <article className="group border border-[#d8d8d8] bg-white shadow-[0_6px_14px_rgba(12,14,18,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_30px_rgba(12,14,18,0.14)]">
      <div className="relative overflow-hidden bg-[#f3f3f3] aspect-square">
        {saleTag ? (
          <span className="absolute left-2 top-2 z-10 bg-[#f33552] px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white">
            {saleTag}
          </span>
        ) : null}

        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition duration-300 group-hover:scale-110"
        />
      </div>

      <div className="space-y-2 p-3">
        <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#646464]">{category}</p>

        <h3 className="font-heading text-[14px] font-bold uppercase leading-tight tracking-[0.03em] text-[#111318]">
          {name}
        </h3>

        <div className="flex items-center gap-2 text-[10px] text-[#777]">
          <span className="tracking-[0.08em] text-[#8f8f8f]">{stars.join(" ")}</span>
          <span>({reviewCount})</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[13px] font-bold uppercase tracking-[0.03em] text-[#f33552]">{price}</span>
          {originalPrice && (
            <span className="text-[11px] text-[#8f8f8f] line-through">{originalPrice}</span>
          )}
        </div>
      </div>
    </article>
  );
}
