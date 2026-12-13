import { RegisterProvider, useDepth, useRevealObserver } from './components/ui';
import { Comparison, Consequences, Discovery, Gap, Hero, OfferStrip, SevenConsequences } from './sections/Opening';
import { Audience, Curriculum, Different, ReadWatch, Reveal } from './sections/Product';
import { AgricultureBooks, BonusLibrary, WealthBooks } from './sections/Bonuses';
import { Calculator, Founding, LearnLeadEarn, Network } from './sections/Founding';
import { Author, CompletePackage, Faq, FinalCTA, Footer, Invitation, RegisterNow, StickyBar } from './sections/Closing';

export default function App() {
  useRevealObserver();
  useDepth();
  return (
    <RegisterProvider>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Hero />
      <main id="main">
        <OfferStrip />
        <Gap />
        <Comparison />
        <Consequences />
        <SevenConsequences />
        <Discovery />
        <Reveal />
        <ReadWatch />
        <Curriculum />
        <Audience />
        <Different />
        <BonusLibrary />
        <AgricultureBooks />
        <WealthBooks />
        <Founding />
        <Network />
        <LearnLeadEarn />
        <Calculator />
        <Author />
        <CompletePackage />
        <RegisterNow />
        <Invitation />
        <Faq />
        <FinalCTA />
      </main>
      <Footer />
      <StickyBar />
    </RegisterProvider>
  );
}
