import Contact from "./components/Contact";
import ClipGallery from "./components/ClipGallery";
import Experience from "./components/Experience";
import Hero from "./components/Hero";
import HowWeWork from "./components/HowWeWork";
import Offers from "./components/Offers";
import { galleryHeading } from "./data";

export default function Home() {
  return (
    <main id="top" className="mx-auto w-full max-w-[1200px] px-5">
      <Hero />
      <Experience />
      <section className="border-t border-white/10 py-20 md:py-28">
        <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-[#00ede3]">
          {galleryHeading}
        </h2>
        <div className="mt-8">
          <ClipGallery />
        </div>
      </section>
      <HowWeWork />
      <Offers />
      <Contact />
    </main>
  );
}
