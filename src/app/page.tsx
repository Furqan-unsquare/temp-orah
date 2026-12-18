import { Hero } from "@/components/hero/Hero";
import { Services } from "@/components/services/Services";
import { Works } from "@/components/works/Works";
import { About } from "@/components/about/About";
import { Contact } from "@/components/contact/Contact";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Services />
      <Works />
      <About />
      <Contact />
    </main>
  );
}
