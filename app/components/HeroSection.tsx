"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type HeroSlide = {
  id: string;
  image: string;
  label: string;
  title: string;
  description: string;
};

const slides: HeroSlide[] = [
  {
    id: "01",
    image: "/assets/shoes-1.jpg",
    label: "Elevated new build",
    title: "Air - Mid Se",
    description:
      "Hit the street with modern comfort and classic basketball DNA. Built for everyday style.",
  },
  {
    id: "02",
    image: "/assets/shoes-2.jpg",
    label: "Seasonal spotlight",
    title: "Air - Max Street",
    description:
      "Layered cushioning and bold color blocking for a confident look from day to night.",
  },
  {
    id: "03",
    image: "/assets/shoes-3.jpg",
    label: "Drop this week",
    title: "Jordan - High OG",
    description:
      "Premium upper materials with heritage silhouette to complete your collection lineup.",
  },
];

export default function HeroSection() {
  const socials = [
    { name: "Facebook", icon: "bi-facebook" },
    { name: "Instagram", icon: "bi-instagram" },
    { name: "Twitter", icon: "bi-twitter-x" },
    { name: "YouTube", icon: "bi-youtube" },
    { name: "LinkedIn", icon: "bi-linkedin" },
  ];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(slider);
  }, []);

  const goToSlide = (index: number) => {
    setActiveIndex(index);
  };

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#06070b]">
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <Image
            key={slide.id}
            src={slide.image}
            alt={`${slide.title} background`}
            fill
            sizes="100vw"
            className={`object-cover transition-opacity duration-700 ${
              index === activeIndex ? "opacity-70" : "opacity-0"
            }`}
            preload={index === 0}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-linear-to-r from-[#050608]/75 via-[#050608]/60 to-[#050608]/25" />
      <div className="absolute inset-0 bg-linear-to-t from-[#040507]/70 via-transparent to-transparent" />

      <div className="absolute -right-36 top-0 hidden h-full w-[45%] bg-linear-to-r from-transparent via-[#5f2e28]/35 to-[#9f4a2d]/45 lg:block" />

      <div className="absolute left-0 top-0 hidden h-full w-12 border-r border-white/10 lg:flex lg:flex-col lg:items-center lg:justify-center lg:gap-6">
        {socials.map((social) => (
          <a
            key={social.name}
            href="#"
            aria-label={social.name}
            className="inline-flex items-center justify-center text-white/75 transition hover:text-[#f33552]"
          >
            <i className={`bi ${social.icon} text-xl`}></i>
          </a>
        ))}
      </div>

      <div className="relative mx-auto h-full max-w-7xl items-center gap-10 px-5 pb-12 pt-14 md:grid-cols-12 md:pt-20 md:flex md:items-center">
        <div className="space-y-6 md:col-span-6 lg:col-span-5">
          <p className="font-heading text-[18px] font-semibold uppercase italic tracking-[0.14em] text-[#f33552]">
            {slides[activeIndex].label}
          </p>

          <h1 className="font-heading text-[54px] font-extrabold uppercase leading-[0.92] tracking-tight text-white md:text-[78px]">
            {slides[activeIndex].title}
          </h1>

          <p className="max-w-lg text-[15px] leading-relaxed text-[#c2c8d6]">
            {slides[activeIndex].description}
          </p>

          <div className="flex items-center gap-4">
            <button
              type="button"
              className="border border-white px-8 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white transition hover:border-[#f33552] hover:bg-[#f33552]"
            >
              Buy Yours
            </button>

            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
              Slide {activeIndex + 1} / {slides.length}
            </p>
          </div>

          <div className="flex items-center gap-2 pt-2">
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => goToSlide(index)}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  activeIndex === index ? "bg-[#f33552]" : "bg-white/35 hover:bg-white/60"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="relative flex justify-center md:col-span-6 lg:col-span-7 lg:justify-end">
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/15" />
    </section>
  );
}
