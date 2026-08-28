import { ActSection } from "@/components/sections/ActSection";
import { CloseSection } from "@/components/sections/CloseSection";
import { DeploySection } from "@/components/sections/DeploySection";
import { Hero } from "@/components/sections/Hero";
import { InvestigateSection } from "@/components/sections/InvestigateSection";
import { OperationsSection } from "@/components/sections/OperationsSection";
import { Reframe } from "@/components/sections/Reframe";
import { RuleBuilder } from "@/components/sections/RuleBuilder";
import { SeeSection } from "@/components/sections/SeeSection";
import { TrustSection } from "@/components/sections/TrustSection";

export default function Home() {
  return (
    <>
      <Hero />
      <Reframe />
      <SeeSection />
      <RuleBuilder />
      <ActSection />
      <TrustSection />
      <OperationsSection />
      <InvestigateSection />
      <DeploySection />
      <CloseSection />
    </>
  );
}
