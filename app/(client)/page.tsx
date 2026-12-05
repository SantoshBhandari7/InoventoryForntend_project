import About from "@/components/client/landing/about/page";
import Hero from "@/components/client/landing/hero";
import FeatureProduct from "@/components/client/landing/product";

export default function Home() {
  return (
    <main className="bg-white">
      <section>
        <Hero />
      </section>
      <About />
      <FeatureProduct />
    </main>
  );
}
