import Image from "next/image";

export default function CollectionSection() {
  const collections = [
    {
      name: "Low",
      image: "/assets/collection-1.png",
    },
    {
      name: "Mid",
      image: "/assets/collection-2.png",
    },
    {
      name: "High",
      image: "/assets/collection-3.png",
    },
  ];

  return (
    <section className="bg-[#050607] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5">
        <div className="mb-16 grid gap-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <h2 className="font-heading text-[40px] font-extrabold uppercase italic leading-[0.95] tracking-tight text-white lg:text-[54px]">
              Check out our winter collections
            </h2>

            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-[#a9afbd]">
              Winter collections - new modern design. We gathered the latest sneaker sets for a bold seasonal wardrobe refresh.
            </p>

            <button className="mt-8 border border-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition hover:border-[#f33552] hover:bg-[#f33552]">
              View All Collections
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 md:col-span-7">
            {collections.map((collection, index) => (
              <article
                key={index}
                className="group relative overflow-hidden border border-white/10 bg-[#11141b] transition hover:border-[#f33552]/50"
              >
                <div className="relative h-80 overflow-hidden md:h-96">
                  <Image
                    src={collection.image}
                    alt={collection.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover grayscale transition duration-500 group-hover:scale-110 group-hover:grayscale-0"
                  />

                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent" />
                </div>

                <div className="absolute inset-0 flex flex-col justify-between p-4">
                  <div>
                    <p className="font-heading text-[18px] font-bold uppercase italic tracking-[0.08em] text-white">
                      {collection.name}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-[12px] text-white/60 transition group-hover:text-white">Explore range</p>
                    <a
                      href="#"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-[12px] font-semibold uppercase text-white transition hover:border-[#f33552] hover:bg-[#f33552]"
                    >
                      →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
