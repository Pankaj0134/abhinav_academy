import Hero from "../components/Hero";
import StatsBar from "../components/StatsBar";
import DirectorMessage from "../components/DirectorMessage";
import WhyChoose from "../components/WhyChoose";
import StagesTimeline from "../components/StagesTimeline";
import HomeGalleryPreview from "../components/HomeGalleryPreview";
import FacilitiesGrid from "../components/FacilitiesGrid";
import AdmissionsCTA from "../components/AdmissionsCTA";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <DirectorMessage />
      <WhyChoose />
      <div id="academics">
        <StagesTimeline />
      </div>
      <HomeGalleryPreview />
      <FacilitiesGrid />
      <AdmissionsCTA />
    </>
  );
}
