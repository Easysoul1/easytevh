import { lazy } from "react";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import LazySection from "./components/LazySection";

const Experiences = lazy(() => import("./sections/Experiences"));
const Testimonial = lazy(() => import("./sections/Testimonial"));
const Contact = lazy(() => import("./sections/Contact"));
import Footer from './sections/Footer';

const App = () => {
  return (
    <div className="container mx-auto max-w-7xl">
      <Navbar />
      <Hero />
      <About />
      <LazySection>
        <Experiences />
      </LazySection>
      <LazySection>
        <Testimonial />
      </LazySection>
      <LazySection>
        <Contact />
      </LazySection>
      <Footer/>
    </div>
  );
};

export default App;
