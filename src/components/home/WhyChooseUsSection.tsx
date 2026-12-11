import { Award, Droplets, HeartHandshake, ShieldCheck } from "lucide-react";
import { FadeInUp } from "@/components/ui/MotionPrimitives";

const PILLARS = [
  {
    icon: Droplets,
    title: "Healthy Quarantined Stock",
    desc: "Every batch undergoes a strict 14-day quarantine, parasite screening, and prepared-food conditioning before going on sale.",
  },
  {
    icon: Award,
    title: "Tank Setup Help",
    desc: "Starting your first planted or marine display? Our aquascapers help you pick compatible fish, lighting, and filtration.",
  },
  {
    icon: ShieldCheck,
    title: "Live Arrival Guarantee",
    desc: "Double-bagged with pure medical-grade oxygen, thermal liners, and cushioned boxes. Guaranteed vibrant arrival at your door.",
  },
  {
    icon: HeartHandshake,
    title: "Expert Advice Anytime",
    desc: "Message us on WhatsApp with water test strips or tank photos—we guide beginners and seasoned collectors alike.",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section className="py-14 sm:py-16 bg-gradient-to-br from-navy via-navy-dark to-teal-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <FadeInUp className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-aqua-glow">
            The BlueFin Standard
          </span>
          <h2 className="font-heading font-bold text-2xl sm:text-3xl mt-1">
            Why Hobbyists Trust Us
          </h2>
          <p className="text-sm sm:text-base text-white/75 mt-2">
            We care for ornamental fish like living art—never rushing uncycled
            or stressed stock out the door.
          </p>
        </FadeInUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <FadeInUp
                key={pillar.title}
                className="rounded-3xl bg-white/10 border border-white/15 backdrop-blur-sm p-6 hover:bg-white/15 transition-colors"
              >
                <div className="w-12 h-12 rounded-2xl bg-aqua/20 text-aqua-glow flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-heading font-bold text-lg text-white">
                  {pillar.title}
                </h3>
                <p className="text-sm text-white/75 mt-2 leading-relaxed">
                  {pillar.desc}
                </p>
              </FadeInUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
