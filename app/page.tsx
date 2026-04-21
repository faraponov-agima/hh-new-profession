import { TransitionRoadmapSection } from "@/components/transition-roadmap-section";
import { Banner10 } from "@/components/shadcncraft/pro-marketing/banners/banner-10";
import { Benefits10 } from "@/components/shadcncraft/pro-marketing/benefits/benefits-10";
import { Benefits12 } from "@/components/shadcncraft/pro-marketing/benefits/benefits-12";
import { Benefits13 } from "@/components/shadcncraft/pro-marketing/benefits/benefits-13";
import { Benefits5 } from "@/components/shadcncraft/pro-marketing/benefits/benefits-5";
import { BlogListing4 } from "@/components/shadcncraft/pro-marketing/blog-listings/blog-listing-4";
import { CTA8 } from "@/components/shadcncraft/pro-marketing/cta/cta-8";
import { Faqs4 } from "@/components/shadcncraft/pro-marketing/faqs/faqs-4";
import { Footer1 } from "@/components/shadcncraft/pro-marketing/footers/footer-1";
import { Hero1 } from "@/components/shadcncraft/pro-marketing/heroes/hero-1";

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero1 />

      <Banner10 />

      <div id="audience">
        <Benefits5 />
      </div>

      <div id="roadmap">
        <TransitionRoadmapSection />
      </div>

      <div id="mistakes">
        <Benefits13 />
      </div>

      <div id="how-hh-helps">
        <Benefits12 />
      </div>

      <div id="directions">
        <BlogListing4 />
      </div>

      <Benefits10 />

      <div id="faq">
        <Faqs4 />
      </div>

      <div id="next-step">
        <CTA8 />
      </div>

      <Footer1 />
    </main>
  );
}
