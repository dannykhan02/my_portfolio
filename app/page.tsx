import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Departures from "@/components/Departures";
import { About, Contact, Experience, Footer, Skills } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Departures />
        <About />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
