import { Headphones, Heart, Lock, Truck } from "lucide-react";

export default function FeaturesSection() {
  const features = [
    {
      icon: Heart,
      title: "100% money-back guarantee",
      description: "14-day buyer protection for all eligible returns.",
    },
    {
      icon: Lock,
      title: "Secure payment",
      description: "All major cards accepted with encrypted checkout.",
    },
    {
      icon: Headphones,
      title: "Online support",
      description: "Customer service available 24h for order and size support.",
    },
    {
      icon: Truck,
      title: "Fast shipping",
      description: "Speed delivery in major cities and priority handling.",
    },
  ];

  return (
    <section className="bg-[#efefef] py-10">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <article key={index} className="flex items-start gap-3">
                <div className="rounded-full bg-[#ffdbe3] p-2.5 text-[#f33552]">
                  <IconComponent size={18} />
                </div>

                <div>
                  <h3 className="font-heading text-[20px] font-bold uppercase italic tracking-tight text-[#13151b]">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-[13px] leading-relaxed text-[#666b77]">{feature.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
