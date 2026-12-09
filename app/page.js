import Navbar from '../components/Navbar/Navbar';
import Hero from '../components/Hero/Hero';
import BenefitsStrip from '../components/BenefitsStrip/BenefitsStrip';
import HowItWorks from '../components/HowItWorks/HowItWorks';
import FeaturesGrid from '../components/FeaturesGrid/FeaturesGrid';
import ElectricFleet from '../components/ElectricFleet/ElectricFleet';
import ForBusinesses from '../components/ForBusinesses/ForBusinesses';
import Developers from '../components/Developers/Developers';
import Coverage from '../components/Coverage/Coverage';
import FAQ from '../components/FAQ/FAQ';
import FinalCTA from '../components/FinalCTA/FinalCTA';
import Footer from '../components/Footer/Footer';

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <BenefitsStrip />
        <HowItWorks />
        <FeaturesGrid />
        <ElectricFleet />
        <ForBusinesses />
        <Developers />
        <Coverage id="coverage" />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
