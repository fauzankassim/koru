import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <main className="min-h-screen flex flex-col bg-secondary">
      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-12 text-center gap-6 max-w-md mx-auto md:max-w-lg lg:max-w-xl">
        <div className="w-20 h-20 rounded-2xl bg-primary flex items-center justify-center">
          <span className="text-secondary text-3xl font-bold">Koru</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-primary leading-tight">
          Learning that grows with your child
        </h1>

        <p className="text-base md:text-lg text-foreground/70">
          Koru adapts to your child's pace, aligned to Malaysia's KSSR
          curriculum — so every lesson fits exactly where they are.
        </p>

        <div className="flex flex-col w-full gap-3 mt-4">
          <Button asChild size="lg" className="w-full text-base h-12 rounded-xl">
            <Link href="/signup">Get Started</Link>
          </Button>
          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full text-base h-12 rounded-xl border-primary text-primary"
          >
            <Link href="/login">I already have an account</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}