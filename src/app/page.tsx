import { SiteFooter } from '@/components/layout/SiteFooter';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { ApplicationSection } from '@/features/application/ApplicationSection';
import { DiningPrivileges } from '@/features/dining/DiningPrivileges';
import { About } from '@/features/home/About';
import { FactsBar } from '@/features/home/FactsBar';
import { Hero } from '@/features/home/Hero';
import { PhotoBand } from '@/features/home/PhotoBand';
import { Restaurants } from '@/features/home/Restaurants';
import { MembershipPlans } from '@/features/membership/MembershipPlans';
import { PlanSelectionProvider } from '@/features/membership/PlanSelection';
import { VoucherBooklet } from '@/features/vouchers/VoucherBooklet';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <FactsBar />
        <About />
        <PhotoBand />
        <PlanSelectionProvider>
          <MembershipPlans />
          <DiningPrivileges />
          <VoucherBooklet />
          <Restaurants />
          <ApplicationSection />
        </PlanSelectionProvider>
      </main>
      <SiteFooter />
    </>
  );
}
