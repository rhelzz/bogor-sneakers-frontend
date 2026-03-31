import Image from "next/image";

export default function GenderCollections() {
  const topCards = [
    { title: "Shop Men", image: "/assets/gender-2.png" },
    { title: "Shop Women", image: "/assets/gender-3.png" },
  ];

  const bottomCards = [
    { title: "Shop Kids", image: "/assets/gender-4.png" },
    { title: "Shop Pairs", image: "/assets/gender-5.png" },
    { title: "Shop Unisex", image: "/assets/gender-6.png" },
  ];

  return (
    <section className="bg-[#050607] py-10">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-5 md:grid-cols-12">
        <article className="group relative h-128 overflow-hidden border border-white/10 md:col-span-6 md:row-span-2">
          <Image
            src="/assets/gender-1.png"
            alt="Gender collection feature"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-linear-to-t from-black/75 via-black/25 to-transparent" />
          <div className="absolute bottom-9 left-6">
            <h3 className="font-heading text-[58px] font-extrabold italic leading-[0.9] text-white lg:text-[78px]">
              Gender
              <br />
              Collections
            </h3>
            <p className="mt-3 text-[12px] uppercase tracking-[0.18em] text-white/80">Built for all styles</p>
          </div>
        </article>

        {topCards.map((card) => (
          <article key={card.title} className="group relative h-64 overflow-hidden border border-white/10 md:col-span-3">
            <Image
              src={card.image}
              alt={card.title}
              fill
              sizes="(max-width: 768px) 100vw, 25vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/25" />
            <p className="absolute bottom-3 left-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
              {card.title}
            </p>
          </article>
        ))}

        {bottomCards.map((card) => (
          <article key={card.title} className="group relative h-64 overflow-hidden border border-white/10 md:col-span-2">
            <Image
              src={card.image}
              alt={card.title}
              fill
              sizes="(max-width: 768px) 100vw, 16vw"
              className="object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-black/30" />
            <p className="absolute bottom-3 left-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white">
              {card.title}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
