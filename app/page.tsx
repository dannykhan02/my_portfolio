import TopBar from "@/components/TopBar";
import Hero from "@/components/Hero";
import Work from "@/components/Work";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">
        Skip to work
      </a>
      <TopBar />
      <main>
        <Hero />
        <Work />
        <About />
      </main>
      <Footer />
    </>
  );
}
