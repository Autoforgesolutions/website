import Header from "@/components/Header";
import Hero from "@/components/Hero";
import IndustrialSection from "@/components/IndustrialSection"
import DealerTypesSection from "@/components/DealerTypesSection";
import EnginesOverviewSection from "@/components/EnginesOverviewSection";
import InventoryLotSection from "@/components/InventoryLotSection";
import HowItWorks from "@/components/HowItWorks";
import BuiltForResults from "@/components/BuiltForResults";
import {
  CapabilitiesIndex,
  DayWithStore,
  DemoRequestSection,
  ROIEstimator,
  SystemStrip,
  ThreeMovesSection,
  TrustSection,
} from "@/components/AdditionalSections";
import LoginDashboardSection, {
  LoginShowcaseSection,
} from "@/components/LoginDashboardSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Header />
      <IndustrialSection/>
      <DealerTypesSection />
      <EnginesOverviewSection />
      <InventoryLotSection />
      <HowItWorks/>
      <DayWithStore />
      <CapabilitiesIndex />
      <BuiltForResults/>
      <ROIEstimator />
      <LoginShowcaseSection />
      <ThreeMovesSection />
      <SystemStrip />
      <TrustSection />
      <DemoRequestSection />
      <LoginDashboardSection />
      <Footer/>
    </>
  );
}
