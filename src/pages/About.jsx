// import AboutHero from "../components/about/AboutHero";
// import StorySection from "../components/about/StorySection";
// import MissionVision from "../components/about/MissionVision";
// import WhyDevYatra from "../components/about/WhyDevYatra";
// import StatsSection from "../components/about/StatsSection";
// import TimelineSection from "../components/about/TimelineSection";
// import RegionsSection from "../components/about/RegionsSection";
// import GallerySection from "../components/about/GallerySection";
// import QuoteSection from "../components/about/QuoteSection";
// import AboutCTA from "../components/about/AboutCTA";

import AboutCTA from "./about/AboutCTA";
import AboutHero from "./about/AboutHero";
import GallerySection from "./about/GallerySection";
import QuoteSection from "./about/QuoteSection";
import SacredVision from "./about/SacredVision";
import StatsSection from "./about/StatsSection";
import TimelineSection from "./about/TimelineSection";
import WhyDevYatra from "./about/WhyDevYatra";

const About = () => {
  return (
    <main className="bg-[#050816] text-white overflow-x-hidden">
      {/* <AboutHero />

      <StorySection />

      <MissionVision />

      <WhyDevYatra />

      <StatsSection />

      <TimelineSection />

      <RegionsSection />

      <GallerySection />

      <QuoteSection />

      <AboutCTA /> */}

      <AboutHero/>

      <SacredVision/>

      <WhyDevYatra/>

      <StatsSection/>

      <TimelineSection/>

      <GallerySection/>

      <QuoteSection/>

      <AboutCTA/>



    </main>
  );
};

export default About;