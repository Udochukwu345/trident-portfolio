import CustomCursor from "./portfolio/CustomCursor";
import Navigation from "./portfolio/Navigation";
import HeroSection from "./portfolio/HeroSection";
import AboutSection from "./portfolio/AboutSection";
import ProjectsSection from "./portfolio/ProjectsSection";
import StackSection from "./portfolio/StackSection";
import ContactSection from "./portfolio/ContactSection";

function Home() {
  return (
    <div
      className="min-h-screen w-full"
      style={{ background: "#0E0E0E", color: "#F0EDE6" }}
    >
      {/* Grain texture overlay */}
      <div className="grain-overlay" />

      {/* Custom cursor */}
      <CustomCursor />

      {/* Navigation */}
      <Navigation />

      {/* Sections */}
      <HeroSection />
      <AboutSection />
      <ProjectsSection />
      <StackSection />
      <ContactSection />
    </div>
  );
}

export default Home;
