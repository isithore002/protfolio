import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import GitHubStats from "@/components/GitHubStats";
import FeaturedProjects from "@/components/FeaturedProjects";
import GitHubRepos from "@/components/GitHubRepos";
import TechStack from "@/components/TechStack";
import Timeline from "@/components/Timeline";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <GitHubStats />
      <FeaturedProjects />
      <GitHubRepos />
      <TechStack />
      <Timeline />
      <Footer />
    </div>
  );
};

export default Index;
