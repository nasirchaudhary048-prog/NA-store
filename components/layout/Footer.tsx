import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-ink py-16 text-neutral-300">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-10 px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-display text-xl font-bold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-ink">N.A</span>
            Store
          </div>
          <p className="mt-4 max-w-xs text-sm">Everything you need, all in one store. Quality products, honest prices, fast delivery.</p>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-gold">About Us</Link></li>
            <li><Link href="/careers" className="hover:text-gold">Careers</Link></li>
            <li><Link href="/blog" className="hover:text-gold">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-gold">Contact Us</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/faq" className="hover:text-gold">FAQ</Link></li>
            <li><Link href="/shipping-policy" className="hover:text-gold">Shipping Policy</Link></li>
            <li><Link href="/return-policy" className="hover:text-gold">Return Policy</Link></li>
            <li><Link href="/privacy-policy" className="hover:text-gold">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-gold">Terms &amp; Conditions</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-bold uppercase tracking-wide text-white">Follow Us</h4>
          <div className="flex gap-3">
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:border-gold hover:text-gold">f</a>
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:border-gold hover:text-gold">ig</a>
            <a href="#" className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 hover:border-gold hover:text-gold">tw</a>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 px-6 pt-6 text-xs text-neutral-500">
        © {new Date().getFullYear()} N.A Store. All rights reserved.
      </div>
    </footer>
  );
}
