import { ArrowLeft, Fish, Search } from "lucide-react";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-navy via-navy-dark to-teal-dark text-white py-24 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto text-center space-y-6 relative z-10">
        <div className="w-24 h-24 rounded-full bg-aqua/15 border border-aqua/30 mx-auto flex items-center justify-center">
          <Fish className="w-12 h-12 text-aqua-glow animate-bounce" />
        </div>
        <p className="text-sm font-semibold uppercase tracking-widest text-aqua-glow">
          Error 404 • Lost in the Deep End
        </p>
        <h1 className="font-heading font-bold text-4xl sm:text-5xl">
          Looks like this fish swam out of the tank!
        </h1>
        <p className="text-white/80 text-base max-w-lg mx-auto">
          The page you are looking for might have moved to a new aquarium or
          is still in quarantine. Let’s swim back to our thriving tanks.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="min-h-[48px] px-6 rounded-xl bg-coral hover:bg-coral-hover text-white font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/shop"
            className="min-h-[48px] px-6 rounded-xl bg-white/10 hover:bg-white/20 border border-white/25 text-white font-semibold inline-flex items-center gap-2 transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Browse All Fish</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
