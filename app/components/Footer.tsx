export default function Footer() {
  const aboutLinks = ["About Us", "Delivery Information", "Contact Us", "Returns", "FAQ", "Site Map"];
  const accountLinks = ["Sign in", "View Cart", "My Wishlist", "Track My Order"];

  return (
    <footer className="bg-[#111218] text-[#d2d5dd]">
      <div className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-5">
          <div>
            <p className="font-heading text-[36px] font-extrabold uppercase italic leading-none text-white">Bogor</p>
            <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#9ca4b8]">Sneakers</p>

            <h3 className="mt-7 text-[13px] font-semibold uppercase tracking-[0.16em] text-white">Contact</h3>
            <p className="mt-3 text-[13px] leading-relaxed text-[#a9afbd]">
              46 Lighthouse St, Riverdale
              <br />
              TN 37919
              <br />
              +1 (312) 472 4591
              <br />
              support@bogor-sneakers.com
              <br />
              10:00 - 19:00 Mon - Sat
            </p>

            <div className="mt-6 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em]">
              {[
                "Fb",
                "In",
                "Tk",
                "Yt",
                "Tw",
                "Pn",
              ].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="rounded-full border border-white/20 px-2 py-1 text-[#c9cedc] transition hover:border-[#f33552] hover:text-[#f33552]"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-white">About</h3>
            <ul className="mt-4 space-y-2 text-[13px] text-[#a9afbd]">
              {aboutLinks.map((item) => (
                <li key={item}>
                  <a href="#" className="transition hover:text-[#f33552]">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-white">My account</h3>
            <ul className="mt-4 space-y-2 text-[13px] text-[#a9afbd]">
              {accountLinks.map((item) => (
                <li key={item}>
                  <a href="#" className="transition hover:text-[#f33552]">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-white">Customer service</h3>
            <ul className="mt-4 space-y-2 text-[13px] text-[#a9afbd]">
              <li>
                <a href="#" className="transition hover:text-[#f33552]">
                  Shipping Information
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-[#f33552]">
                  Return Policy
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-[#f33552]">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="transition hover:text-[#f33552]">
                  Terms and Privacy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.16em] text-white">Newsletter</h3>
            <p className="mt-4 text-[13px] leading-relaxed text-[#a9afbd]">
              Sign up to receive updates and exclusive campaign drops every month.
            </p>

            <form className="mt-4 border-b border-white/25 pb-2">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="your@email.com"
                className="w-full bg-transparent text-[13px] text-white placeholder:text-[#80879a] focus:outline-none"
              />
            </form>

            <p className="mt-3 text-[11px] leading-relaxed text-[#858da1]">
              By joining, you agree with our privacy policy and campaign terms.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.14em] text-[#80879a] md:flex-row md:items-center md:justify-between">
          <p>Copyright 2026 Bogor-Sneakers. All rights reserved.</p>

          <div className="flex flex-wrap items-center gap-2 text-[10px]">
            {[
              "Paypal",
              "Amazon",
              "Skrill",
              "Visa",
              "Master",
            ].map((method) => (
              <span
                key={method}
                className="rounded-sm border border-white/15 px-2 py-1 text-[#c9cedc]"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
