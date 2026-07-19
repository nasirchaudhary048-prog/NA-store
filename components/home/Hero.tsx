import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative flex min-h-[86vh] items-center overflow-hidden bg-ink text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-40"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=80')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/20" />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.3em] text-gold">
          <span className="h-px w-8 bg-gold" /> Everything, All in One Store
        </span>
        <h1 className="mt-6 max-w-2xl font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
          Shop the <span className="text-gold">Extraordinary</span>, Every Day.
        </h1>
        <p className="mt-6 max-w-lg text-lg text-neutral-300">
          Electronics, fashion, beauty, home & more — quality products, honest prices, delivered fast across Pakistan.
        </p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/shop"><Button size="lg">Shop Now</Button></Link>
          <Link href="/shop?tag=flash-sale">
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-ink">
              Today&apos;s Flash Sale
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
