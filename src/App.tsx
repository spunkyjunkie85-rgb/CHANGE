import DisclaimerBanner from './components/DisclaimerBanner';
import Header from './components/Header';
import Hero from './components/Hero';
import SocialProofBanner from './components/SocialProofBanner';
import KeyFacts from './components/KeyFacts';
import RegionalMap from './components/RegionalMap';
import Timeline from './components/Timeline';
import Handbook from './components/Handbook';
import FAQ from './components/FAQ';
import Petition from './components/Petition';
import Comments from './components/Comments';
import Resources from './components/Resources';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen">
      <DisclaimerBanner />
      <Header />
      <main>
        <Hero />
        <SocialProofBanner />
        <KeyFacts />
        <RegionalMap />
        <Timeline />
        <Handbook />
        <FAQ />
        <Petition />
        <Comments />
        <Resources />
      </main>
      <Footer />
    </div>
  );
}
