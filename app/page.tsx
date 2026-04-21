import { TransitionRoadmapSection } from "@/components/transition-roadmap-section";
import { Benefits10 } from "@/components/shadcncraft/pro-marketing/benefits/benefits-10";
import { Benefits13 } from "@/components/shadcncraft/pro-marketing/benefits/benefits-13";
import { Benefits5 } from "@/components/shadcncraft/pro-marketing/benefits/benefits-5";
import { Careers5 } from "@/components/shadcncraft/pro-marketing/careers/careers-5";
import { CTA3 } from "@/components/shadcncraft/pro-marketing/cta/cta-3";
import { Faqs4 } from "@/components/shadcncraft/pro-marketing/faqs/faqs-4";
import { Footer1 } from "@/components/shadcncraft/pro-marketing/footers/footer-1";
import { Hero2 } from "@/components/shadcncraft/pro-marketing/heroes/hero-2";
import { Testimonials10 } from "@/components/shadcncraft/pro-marketing/testimonials/testimonials-10";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero2 />

      <div id="audience">
        <Benefits5 />
      </div>

      <div id="roadmap">
        <TransitionRoadmapSection />
      </div>

      <div id="mistakes">
        <Benefits13 />
      </div>

      <div id="roles">
        <Careers5 />
      </div>

      <div id="stories">
        <Testimonials10 />
      </div>

      <Benefits10 />

      <div id="faq">
        <Faqs4 />
      </div>

      <div id="next-step">
        <CTA3 />
      </div>

      <Footer1 />
    </main>
  );
}
