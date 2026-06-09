import { Chrome } from "@/components/Chrome";
import { Backdrop } from "@/components/three/Backdrop";
import { GutterRail } from "@/components/GutterRail";
import { Hero } from "@/components/sections/Hero";
import { Work } from "@/components/sections/Work";
import { Stack } from "@/components/sections/Stack";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";

export default function Page() {
  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-10 focus:z-[110] focus:rounded-md focus:border focus:border-line focus:bg-surface focus:px-3 focus:py-2 focus:text-sm focus:text-fg"
      >
        Skip to content
      </a>

      <Chrome />
      <Backdrop />

      <main className="relative z-10 mx-auto max-w-content px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[11rem_1fr] lg:gap-16">
          <GutterRail />
          <div className="min-w-0">
            <Hero />
            <Work />
            <Stack />
            <About />
            <Contact />
            <Footer />
          </div>
        </div>
      </main>
    </>
  );
}
