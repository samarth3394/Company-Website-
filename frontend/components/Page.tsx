import Footer from "./Footer";
import Header from "./Header";
import Motion from "./Motion";
import About from "./sections/About";
import Approach from "./sections/Approach";
import Contact from "./sections/Contact";
import Hero from "./sections/Hero";
import Impact from "./sections/Impact";
import PrinciplesSection from "./sections/PrinciplesSection";
import Projects from "./sections/Projects";
import Services from "./sections/Services";
import Solutions from "./sections/Solutions";

export default function Page() {
  return (
    <>
      <a href="#content" className="skip">Skip to content</a>
      <Header />
      <main id="content" tabIndex={-1}>
        <Hero /><Approach /><Services /><About /><Impact /><Solutions /><Projects /><PrinciplesSection /><Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
